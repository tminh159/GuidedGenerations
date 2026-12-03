export interface KeyboardStateLike {
  visible: boolean;
  insetBottom: number;
  viewportHeight?: number;
}

export interface KeyboardEventsLike {
  getKeyboardState?(): KeyboardStateLike;
  onKeyboardChange?(cb: (state: KeyboardStateLike) => void): () => void;
}

export interface MobileFocusGuardOptions {
  root: HTMLElement;
  scrollContainer: HTMLElement;
  outerScrollParent?: HTMLElement | null;
  keyboardEvents?: KeyboardEventsLike;
}

const NON_TEXT_INPUT_TYPES = new Set([
  "checkbox",
  "radio",
  "button",
  "submit",
  "reset",
  "file",
  "range",
  "color",
  "hidden",
]);

const TAP_SLOP_PX = 10;
const TAP_SLOP_SQ = TAP_SLOP_PX * TAP_SLOP_PX;
const VISUAL_VIEWPORT_KEYBOARD_THRESHOLD_PX = 80;

type EditableField = HTMLInputElement | HTMLTextAreaElement;

interface ActiveTouchState {
  identifier: number;
  startX: number;
  startY: number;
  target: EditableField;
  moved: boolean;
}

/** Returns true when the current environment reports a coarse primary pointer. */
export function isCoarsePointer(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  try {
    return Boolean(window.matchMedia("(pointer: coarse)")?.matches);
  } catch {
    return false;
  }
}

function resolveEditableTarget(
  target: EventTarget | null,
  root: HTMLElement,
): EditableField | null {
  if (!target || typeof target !== "object") return null;
  const node = target as Node;
  if (node.nodeType !== 1) return null;
  const el = target as HTMLElement;
  if (!root.contains(el)) return null;

  if (el.tagName === "TEXTAREA") {
    const ta = el as HTMLTextAreaElement;
    return !ta.disabled && !ta.readOnly ? ta : null;
  }

  if (el.tagName === "INPUT") {
    const input = el as HTMLInputElement;
    const type = (
      input.getAttribute("type") ??
      input.type ??
      "text"
    ).toLowerCase();
    if (NON_TEXT_INPUT_TYPES.has(type)) {
      return null;
    }
    return !input.disabled && !input.readOnly ? input : null;
  }

  return null;
}

function findTouchById(
  list: TouchList | ArrayLike<Touch> | undefined,
  identifier: number,
): Touch | null {
  if (!list) return null;
  for (let i = 0; i < list.length; i += 1) {
    const touch = list[i];
    if (touch && touch.identifier === identifier) {
      return touch;
    }
  }
  return null;
}

/**
 * Installs mobile touch-focus, keyboard inset CSS variable tracking, and
 * scroll containment guards on an extension container.
 */
export function installMobileFocusGuard(
  options: MobileFocusGuardOptions,
): () => void {
  const { root, scrollContainer, outerScrollParent, keyboardEvents } = options;
  const doc = root.ownerDocument ?? document;
  const win =
    (typeof window !== "undefined" ? window : null) ?? doc.defaultView;

  let disposed = false;
  let activeTouch: ActiveTouchState | null = null;
  let kbState: KeyboardStateLike | null =
    keyboardEvents?.getKeyboardState?.() ?? null;
  let pendingRafId: number | null = null;
  let pendingTimeoutId: ReturnType<typeof setTimeout> | null = null;

  const isPwaResizesContent = (): boolean => {
    const docEl = doc.documentElement;
    return Boolean(
      docEl &&
        docEl.hasAttribute("data-pwa") &&
        docEl.hasAttribute("data-resizes-content"),
    );
  };

  const getVisualViewportDelta = (): number => {
    const vv = win?.visualViewport;
    if (!vv || typeof vv.height !== "number") return 0;
    const layoutHeight =
      win?.innerHeight || doc.documentElement?.clientHeight || 0;
    if (layoutHeight <= 0) return 0;
    const offsetTop = typeof vv.offsetTop === "number" ? vv.offsetTop : 0;
    return Math.max(0, layoutHeight - (vv.height + offsetTop));
  };

  const applyKeyboardInset = (leavingElement?: EventTarget | null): void => {
    if (disposed) return;

    if (isPwaResizesContent()) {
      root.style.setProperty("--gg-keyboard-inset-bottom", "0px");
      return;
    }

    let insetBottom = 0;
    if (kbState && kbState.visible && kbState.insetBottom > 0) {
      insetBottom = kbState.insetBottom;
    } else {
      const vvDelta = getVisualViewportDelta();
      if (vvDelta >= VISUAL_VIEWPORT_KEYBOARD_THRESHOLD_PX) {
        const active = doc.activeElement;
        const activeEditable =
          active && active !== leavingElement
            ? resolveEditableTarget(active, root)
            : null;
        if (activeEditable) {
          insetBottom = vvDelta;
        }
      }
    }

    root.style.setProperty(
      "--gg-keyboard-inset-bottom",
      insetBottom > 0 ? `${Math.round(insetBottom)}px` : "0px",
    );
  };

  const resetAncestralScroll = (): void => {
    if (outerScrollParent && outerScrollParent.scrollTop !== 0) {
      outerScrollParent.scrollTop = 0;
    }
    if (
      isCoarsePointer() &&
      typeof window !== "undefined" &&
      window.scrollY !== 0 &&
      Math.abs((window.visualViewport?.scale ?? 1) - 1) <= 0.01
    ) {
      window.scrollTo?.({
        left: 0,
        top: 0,
        behavior: "instant" as ScrollBehavior,
      });
    }
  };

  const cancelPendingRaf = (): void => {
    if (pendingRafId !== null) {
      const cancelRaf =
        win && typeof win.cancelAnimationFrame === "function"
          ? win.cancelAnimationFrame.bind(win)
          : typeof cancelAnimationFrame === "function"
            ? cancelAnimationFrame
            : null;
      cancelRaf?.(pendingRafId);
      pendingRafId = null;
    }
    if (pendingTimeoutId !== null) {
      clearTimeout(pendingTimeoutId);
      pendingTimeoutId = null;
    }
  };

  const adjustScrollContainer = (): void => {
    if (disposed || !root.isConnected || !scrollContainer.isConnected) return;

    const active = resolveEditableTarget(doc.activeElement, root);
    if (!active || !scrollContainer.contains(active)) return;

    if (outerScrollParent && outerScrollParent.scrollTop !== 0) {
      outerScrollParent.scrollTop = 0;
    }

    const layoutHeight =
      win?.innerHeight || doc.documentElement?.clientHeight || 0;
    const vv = win?.visualViewport;
    const vvTop = vv && typeof vv.offsetTop === "number" ? vv.offsetTop : 0;
    let effectiveBottom =
      vv && typeof vv.height === "number" && vv.height > 0
        ? vvTop + vv.height
        : layoutHeight;

    if (kbState?.visible) {
      if (
        typeof kbState.viewportHeight === "number" &&
        kbState.viewportHeight > 0
      ) {
        effectiveBottom =
          effectiveBottom > 0
            ? Math.min(effectiveBottom, kbState.viewportHeight)
            : kbState.viewportHeight;
      } else if (
        kbState.insetBottom > 0 &&
        layoutHeight > 0 &&
        !isPwaResizesContent()
      ) {
        const kbBottom = Math.max(0, layoutHeight - kbState.insetBottom);
        effectiveBottom =
          effectiveBottom > 0
            ? Math.min(effectiveBottom, kbBottom)
            : kbBottom;
      }
    }

    const containerRect = scrollContainer.getBoundingClientRect();
    const targetRect = active.getBoundingClientRect();
    if (containerRect.height <= 0 || targetRect.height <= 0) return;

    const visibleTop = Math.max(containerRect.top, vvTop);
    const visibleBottom =
      effectiveBottom > 0
        ? Math.min(containerRect.bottom, effectiveBottom)
        : containerRect.bottom;
    const visibleHeight = visibleBottom - visibleTop;
    if (visibleHeight <= 0) return;

    // Skip tall textareas so focus does not jump the viewport to the bottom.
    if (active.tagName === "TEXTAREA" && targetRect.height > visibleHeight) {
      return;
    }

    const padTop = Math.min(12, visibleHeight / 4);
    const padBottom = Math.min(16, visibleHeight / 4);
    const comfortableTop = visibleTop + padTop;
    const comfortableBottom = visibleBottom - padBottom;

    if (targetRect.bottom > comfortableBottom) {
      const needed = targetRect.bottom - comfortableBottom;
      const maxShift = Math.max(0, targetRect.top - visibleTop);
      const delta = Math.min(needed, maxShift);
      if (delta > 0) {
        scrollContainer.scrollTop += delta;
      }
    } else if (targetRect.top < comfortableTop) {
      const delta = comfortableTop - targetRect.top;
      scrollContainer.scrollTop = Math.max(
        0,
        scrollContainer.scrollTop - delta,
      );
    }
  };

  const scheduleScrollAdjustment = (): void => {
    if (disposed) return;
    cancelPendingRaf();
    const raf =
      win && typeof win.requestAnimationFrame === "function"
        ? win.requestAnimationFrame.bind(win)
        : typeof requestAnimationFrame === "function"
          ? requestAnimationFrame
          : null;
    if (!raf) {
      pendingTimeoutId = setTimeout(() => {
        pendingTimeoutId = null;
        adjustScrollContainer();
      }, 0);
      return;
    }
    pendingRafId = raf(() => {
      pendingRafId = null;
      adjustScrollContainer();
    });
  };

  const onTouchStart = (event: TouchEvent): void => {
    if (disposed) return;
    const touches = event.touches;
    if (!touches || touches.length !== 1) {
      activeTouch = null;
      return;
    }
    const touch = touches[0];
    if (!touch) {
      activeTouch = null;
      return;
    }
    const target = resolveEditableTarget(event.target, root);
    if (!target || doc.activeElement === target) {
      activeTouch = null;
      return;
    }
    activeTouch = {
      identifier: touch.identifier ?? 0,
      startX: touch.clientX,
      startY: touch.clientY,
      target,
      moved: false,
    };
  };

  const onTouchMove = (event: TouchEvent): void => {
    if (!activeTouch) return;
    if (!event.touches || event.touches.length !== 1) {
      activeTouch = null;
      return;
    }
    const touch = findTouchById(event.touches, activeTouch.identifier);
    if (!touch) return;
    const dx = touch.clientX - activeTouch.startX;
    const dy = touch.clientY - activeTouch.startY;
    if (dx * dx + dy * dy > TAP_SLOP_SQ) {
      activeTouch.moved = true;
      activeTouch = null;
    }
  };

  const onTouchCancel = (): void => {
    activeTouch = null;
  };

  const onTouchEnd = (event: TouchEvent): void => {
    if (disposed || !activeTouch) return;
    if (event.touches && event.touches.length > 0) {
      activeTouch = null;
      return;
    }
    const touch =
      findTouchById(event.changedTouches, activeTouch.identifier) ??
      (event.changedTouches?.length === 1
        ? (event.changedTouches[0] ?? null)
        : null);
    const current = activeTouch;
    activeTouch = null;

    if (current.moved) return;
    if (touch) {
      const dx = touch.clientX - current.startX;
      const dy = touch.clientY - current.startY;
      if (dx * dx + dy * dy > TAP_SLOP_SQ) return;
    }

    const { target } = current;
    if (
      !target.isConnected ||
      !root.contains(target) ||
      target.disabled ||
      target.readOnly
    ) {
      return;
    }
    if (doc.activeElement === target) return;

    if (event.cancelable && !event.defaultPrevented) {
      event.preventDefault();
      target.focus({ preventScroll: true });
    }
  };

  const onFocusIn = (event: FocusEvent): void => {
    if (disposed) return;
    const target = resolveEditableTarget(event.target, root);
    if (!target) return;
    applyKeyboardInset();
    resetAncestralScroll();
    scheduleScrollAdjustment();
  };

  const onFocusOut = (event: FocusEvent): void => {
    if (disposed) return;
    const nextTarget = event.relatedTarget ?? null;
    if (nextTarget && resolveEditableTarget(nextTarget, root)) {
      return;
    }
    applyKeyboardInset(event.target);
  };

  const onVisualViewportResize = (): void => {
    if (disposed) return;
    applyKeyboardInset();
    resetAncestralScroll();
    scheduleScrollAdjustment();
  };

  root.addEventListener("touchstart", onTouchStart, { passive: true });
  root.addEventListener("touchmove", onTouchMove, { passive: true });
  root.addEventListener("touchend", onTouchEnd, { passive: false });
  root.addEventListener("touchcancel", onTouchCancel, { passive: true });
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("focusout", onFocusOut);

  const unsubKeyboard = keyboardEvents?.onKeyboardChange?.((nextState) => {
    if (disposed) return;
    kbState = nextState;
    applyKeyboardInset();
    resetAncestralScroll();
    scheduleScrollAdjustment();
  });

  const vv = win?.visualViewport;
  if (vv && typeof vv.addEventListener === "function") {
    vv.addEventListener("resize", onVisualViewportResize);
  }

  applyKeyboardInset();

  return () => {
    if (disposed) return;
    disposed = true;
    activeTouch = null;
    cancelPendingRaf();

    root.removeEventListener("touchstart", onTouchStart);
    root.removeEventListener("touchmove", onTouchMove);
    root.removeEventListener("touchend", onTouchEnd);
    root.removeEventListener("touchcancel", onTouchCancel);
    root.removeEventListener("focusin", onFocusIn);
    root.removeEventListener("focusout", onFocusOut);

    if (vv && typeof vv.removeEventListener === "function") {
      vv.removeEventListener("resize", onVisualViewportResize);
    }

    try {
      unsubKeyboard?.();
    } catch {
      // Ignore unsubscribe errors
    }

    root.style.removeProperty("--gg-keyboard-inset-bottom");
  };
}
