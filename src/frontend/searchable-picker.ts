export interface SearchablePickerOption {
  value: string;
  label: string;
  sublabel?: string;
  disabled?: boolean;
}

export interface SearchablePickerOptions {
  options: readonly SearchablePickerOption[];
  value: string;
  placeholder?: string;
  searchPlaceholder?: string;
  searchThreshold?: number;
  forceSearch?: boolean;
  allowCustomValue?: boolean;
  customValueLabel?: (query: string) => string;
  emptyMessage?: string;
  noResultsMessage?: string;
  loading?: boolean;
  loadingMessage?: string;
  showRefresh?: boolean;
  refreshTitle?: string;
  ariaLabel: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onOpen?: () => void;
  onOpenChange?: (open: boolean) => void;
  onRefresh?: () => void;
}

export interface SearchablePickerHandle {
  getValue(): string;
  update(patch: Partial<SearchablePickerOptions>): void;
  open(): void;
  close(): void;
  isOpen(): boolean;
  destroy(): void;
}

interface RenderedItem {
  value: string;
  disabled: boolean;
  isCustom: boolean;
  el: HTMLDivElement;
}

const DEFAULT_SEARCH_THRESHOLD = 8;
const TOUCH_SLOP_PX = 10;
const VISUAL_VIEWPORT_DISMISS_GRACE_MS = 350;

const CHEVRON_DOWN_SVG =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

const REFRESH_ICON_SVG =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>';

let nextPickerId = 1;

function defaultCustomValueLabel(query: string): string {
  return `Use custom model: "${query}"`;
}

function getWindowRef(): Window | null {
  if (typeof window !== "undefined") return window;
  if (typeof document !== "undefined") return document.defaultView;
  return null;
}

function getUiScale(): number {
  const win = getWindowRef();
  const getStyle =
    typeof getComputedStyle === "function"
      ? getComputedStyle
      : win?.getComputedStyle?.bind(win);
  if (!getStyle || typeof document === "undefined") return 1;

  const readScaleVar = (el: Element | null): number => {
    if (!el) return NaN;
    const style = getStyle(el);
    if (!style || typeof style.getPropertyValue !== "function") return NaN;
    const raw = parseFloat(style.getPropertyValue("--lumiverse-ui-scale"));
    return Number.isFinite(raw) && raw > 0 ? raw : NaN;
  };

  const docScale = readScaleVar(document.documentElement);
  if (Number.isFinite(docScale) && docScale !== 1) return docScale;

  const bodyScale = readScaleVar(document.body);
  if (Number.isFinite(bodyScale) && bodyScale !== 1) return bodyScale;

  const bodyStyle = document.body ? getStyle(document.body) : null;
  const zoomVal = bodyStyle ? parseFloat(bodyStyle.zoom) : NaN;
  if (Number.isFinite(zoomVal) && zoomVal > 0 && zoomVal !== 1) return zoomVal;

  const scaleProp =
    bodyStyle && typeof bodyStyle.getPropertyValue === "function"
      ? parseFloat(bodyStyle.getPropertyValue("scale"))
      : NaN;
  if (Number.isFinite(scaleProp) && scaleProp > 0 && scaleProp !== 1) return scaleProp;

  return 1;
}

function focusNoScroll(el: HTMLElement | null | undefined): void {
  if (!el || typeof el.focus !== "function") return;
  try {
    el.focus({ preventScroll: true });
  } catch {
    el.focus();
  }
}

function scrollOptionIntoView(listEl: HTMLElement, optionEl: HTMLElement): void {
  const optTop = optionEl.offsetTop;
  const optBottom = optTop + optionEl.offsetHeight;
  const viewTop = listEl.scrollTop;
  const viewBottom = viewTop + listEl.clientHeight;
  if (optTop < viewTop) {
    listEl.scrollTop = optTop;
  } else if (optBottom > viewBottom) {
    listEl.scrollTop = Math.max(0, optBottom - listEl.clientHeight);
  }
}

function isSyntheticRootTarget(target: EventTarget): boolean {
  if (typeof window !== "undefined" && target === window) return true;
  if (typeof document === "undefined") return false;
  return (
    target === document ||
    target === document.documentElement ||
    target === document.body
  );
}

export function mountSearchablePicker(
  target: HTMLElement,
  initialOptions: SearchablePickerOptions,
): SearchablePickerHandle {
  const pickerId = `gg-picker-${nextPickerId++}`;
  const listId = `${pickerId}-list`;

  let opts: SearchablePickerOptions = { ...initialOptions };
  let destroyed = false;
  let openState = false;
  let searchQuery = "";
  let activeIndex = -1;
  let renderedItems: RenderedItem[] = [];
  let lastVisualViewportResizeAt = 0;

  let popoverEl: HTMLDivElement | null = null;
  let searchRowEl: HTMLDivElement | null = null;
  let searchInputEl: HTMLInputElement | null = null;
  let listEl: HTMLDivElement | null = null;
  let cleanupPopoverListeners: (() => void) | null = null;

  const wrapEl = document.createElement("div");
  wrapEl.className = "gg-picker-wrap";

  const rowEl = document.createElement("div");
  rowEl.className = "gg-picker-row";

  const triggerBtn = document.createElement("button");
  triggerBtn.type = "button";
  triggerBtn.className = "gg-picker-trigger";
  triggerBtn.setAttribute("role", "combobox");
  triggerBtn.setAttribute("aria-haspopup", "listbox");
  triggerBtn.setAttribute("aria-expanded", "false");

  const triggerLabelEl = document.createElement("span");
  triggerLabelEl.className = "gg-picker-trigger-label";

  const chevronEl = document.createElement("span");
  chevronEl.className = "gg-picker-chevron";
  chevronEl.setAttribute("aria-hidden", "true");
  chevronEl.innerHTML = CHEVRON_DOWN_SVG;

  triggerBtn.append(triggerLabelEl, chevronEl);
  rowEl.append(triggerBtn);
  wrapEl.append(rowEl);

  let refreshBtn: HTMLButtonElement | null = null;

  const onRefreshClick = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
    if (destroyed || opts.disabled || opts.loading) return;
    opts.onRefresh?.();
  };

  const syncTriggerAndRefresh = () => {
    triggerBtn.disabled = Boolean(opts.disabled);
    triggerBtn.setAttribute("aria-label", opts.ariaLabel);
    triggerBtn.setAttribute("aria-expanded", openState ? "true" : "false");

    const selected = opts.options.find((opt) => opt.value === opts.value);
    if (selected) {
      triggerLabelEl.textContent = selected.label;
      triggerLabelEl.classList.remove("gg-picker-trigger-placeholder");
      triggerBtn.title = selected.sublabel
        ? `${selected.label} — ${selected.sublabel}`
        : selected.label;
    } else if (opts.value !== "") {
      triggerLabelEl.textContent = opts.value;
      triggerLabelEl.classList.remove("gg-picker-trigger-placeholder");
      triggerBtn.title = opts.value;
    } else {
      triggerLabelEl.textContent = opts.placeholder ?? "Select...";
      triggerLabelEl.classList.add("gg-picker-trigger-placeholder");
      triggerBtn.title = opts.placeholder ?? "";
    }

    if (opts.showRefresh) {
      if (!refreshBtn) {
        refreshBtn = document.createElement("button");
        refreshBtn.type = "button";
        refreshBtn.className = "gg-picker-refresh-btn";
        refreshBtn.innerHTML = REFRESH_ICON_SVG;
        refreshBtn.addEventListener("click", onRefreshClick);
        rowEl.append(refreshBtn);
      }
      const refreshLabel = opts.refreshTitle ?? "Refresh options";
      refreshBtn.title = refreshLabel;
      refreshBtn.setAttribute("aria-label", refreshLabel);
      refreshBtn.disabled = Boolean(opts.disabled || opts.loading);
      refreshBtn.classList.toggle("is-loading", Boolean(opts.loading));
    } else if (refreshBtn) {
      refreshBtn.removeEventListener("click", onRefreshClick);
      refreshBtn.remove();
      refreshBtn = null;
    }
  };

  const shouldShowSearch = (): boolean => {
    const threshold = opts.searchThreshold ?? DEFAULT_SEARCH_THRESHOLD;
    return (
      Boolean(opts.forceSearch) ||
      opts.options.length > threshold ||
      searchQuery.length > 0
    );
  };

  const syncActiveHighlight = (scrollIntoView = false) => {
    let activeId: string | null = null;
    for (let i = 0; i < renderedItems.length; i += 1) {
      const item = renderedItems[i]!;
      const isActive = i === activeIndex && !item.disabled;
      item.el.classList.toggle("is-active", isActive);
      if (isActive) {
        activeId = item.el.id;
        if (scrollIntoView && listEl) {
          scrollOptionIntoView(listEl, item.el);
        }
      }
    }
    if (searchInputEl) {
      if (activeId) {
        searchInputEl.setAttribute("aria-activedescendant", activeId);
      } else {
        searchInputEl.removeAttribute("aria-activedescendant");
      }
    }
  };

  const findNextEnabledIndex = (fromIndex: number, step: 1 | -1): number => {
    const count = renderedItems.length;
    if (count === 0) return -1;
    let idx = fromIndex;
    for (let tried = 0; tried < count; tried += 1) {
      idx = (idx + step + count) % count;
      if (!renderedItems[idx]?.disabled) return idx;
    }
    return -1;
  };

  const findBoundaryEnabledIndex = (fromEnd: boolean): number => {
    const count = renderedItems.length;
    if (count === 0) return -1;
    if (!fromEnd) {
      for (let i = 0; i < count; i += 1) {
        if (!renderedItems[i]?.disabled) return i;
      }
    } else {
      for (let i = count - 1; i >= 0; i -= 1) {
        if (!renderedItems[i]?.disabled) return i;
      }
    }
    return -1;
  };

  const selectValue = (nextValue: string) => {
    const changed = opts.value !== nextValue;
    opts.value = nextValue;
    syncTriggerAndRefresh();
    closeInternal({ restoreFocus: true });
    if (changed) {
      opts.onChange(nextValue);
    }
  };

  const positionPopover = () => {
    if (!openState || !popoverEl || !listEl || !triggerBtn.isConnected) return;
    if (popoverEl.style.maxHeight) popoverEl.style.maxHeight = "";
    if (listEl.style.maxHeight) listEl.style.maxHeight = "";

    const rect = triggerBtn.getBoundingClientRect();
    const uiScale = getUiScale();
    const win = getWindowRef();
    const rawVw =
      win && typeof win.innerWidth === "number"
        ? win.innerWidth
        : document.documentElement?.clientWidth || 1024;
    const rawVh =
      win && typeof win.innerHeight === "number"
        ? win.innerHeight
        : document.documentElement?.clientHeight || 768;
    const visualVp = win?.visualViewport;
    const vpLeft = visualVp && Number.isFinite(visualVp.offsetLeft) ? visualVp.offsetLeft : 0;
    const vpTop = visualVp && Number.isFinite(visualVp.offsetTop) ? visualVp.offsetTop : 0;
    const vw =
      visualVp && Number.isFinite(visualVp.width) && visualVp.width > 0
        ? visualVp.width
        : rawVw;
    const vh =
      visualVp && Number.isFinite(visualVp.height) && visualVp.height > 0
        ? visualVp.height
        : rawVh;

    if (rect.width > 0) {
      const targetMinWidthCss = Math.max(180, Math.ceil(rect.width / uiScale));
      popoverEl.style.minWidth = `${targetMinWidthCss}px`;
    } else {
      popoverEl.style.minWidth = "";
    }

    const rawWidth = popoverEl.offsetWidth || 220;
    const rawHeight = popoverEl.offsetHeight || 200;
    const popoverWidth = rawWidth * uiScale;
    const popoverHeight = rawHeight * uiScale;

    const gapPx = 4;
    const edgePadding = 8;

    const maxLeft = Math.max(vpLeft + edgePadding, vpLeft + vw - popoverWidth - edgePadding);
    const clampedLeft = Math.max(vpLeft + edgePadding, Math.min(rect.left, maxLeft));

    const spaceBelow = vpTop + vh - rect.bottom;
    const spaceAbove = rect.top - vpTop;
    const neededHeight = Math.min(popoverHeight, 320 * uiScale) + gapPx * uiScale + edgePadding;
    const flipAbove = spaceBelow < neededHeight && spaceAbove > spaceBelow;

    let topCss = "";
    let bottomCss = "";
    let availableViewportPx: number;
    if (flipAbove) {
      bottomCss = `${(rawVh - rect.top) / uiScale + gapPx}px`;
      availableViewportPx = Math.max(80, spaceAbove - gapPx * uiScale - edgePadding);
    } else {
      const topVal = Math.max(
        (vpTop + edgePadding) / uiScale,
        rect.bottom / uiScale + gapPx,
      );
      topCss = `${topVal}px`;
      availableViewportPx = Math.max(80, vpTop + vh - topVal * uiScale - edgePadding);
    }

    const maxPopoverCss = Math.max(110, Math.floor(availableViewportPx / uiScale));
    const searchRowHeight = searchRowEl ? searchRowEl.offsetHeight : 0;
    const listMaxCss = Math.min(260, Math.max(72, maxPopoverCss - searchRowHeight - 10));

    popoverEl.style.left = `${clampedLeft / uiScale}px`;
    popoverEl.style.top = topCss;
    popoverEl.style.bottom = bottomCss;
    popoverEl.style.maxHeight = `${maxPopoverCss}px`;
    listEl.style.maxHeight = `${listMaxCss}px`;
  };

  const renderSearchRow = () => {
    if (!popoverEl) return;
    const show = shouldShowSearch();
    if (show && !searchRowEl) {
      searchRowEl = document.createElement("div");
      searchRowEl.className = "gg-picker-search-row";

      searchInputEl = document.createElement("input");
      searchInputEl.type = "search";
      searchInputEl.className = "gg-picker-search-input";
      searchInputEl.autocomplete = "off";
      searchInputEl.setAttribute("autocorrect", "off");
      searchInputEl.setAttribute("autocapitalize", "off");
      searchInputEl.setAttribute("spellcheck", "false");
      searchInputEl.setAttribute("aria-controls", listId);
      searchInputEl.value = searchQuery;

      let touchTracking: { id: number; x: number; y: number; moved: boolean } | null = null;

      searchInputEl.addEventListener("touchstart", (event: TouchEvent) => {
        if (!searchInputEl || searchInputEl.disabled) {
          touchTracking = null;
          return;
        }
        if (document.activeElement === searchInputEl) {
          touchTracking = null;
          return;
        }
        if (event.touches.length !== 1) {
          touchTracking = null;
          return;
        }
        const touch = event.touches[0];
        if (!touch) return;
        touchTracking = {
          id: touch.identifier,
          x: touch.clientX,
          y: touch.clientY,
          moved: false,
        };
      });

      searchInputEl.addEventListener("touchmove", (event: TouchEvent) => {
        if (!touchTracking) return;
        for (let i = 0; i < event.changedTouches.length; i += 1) {
          const touch = event.changedTouches[i];
          if (touch && touch.identifier === touchTracking.id) {
            if (Math.hypot(touch.clientX - touchTracking.x, touch.clientY - touchTracking.y) > TOUCH_SLOP_PX) {
              touchTracking.moved = true;
            }
            break;
          }
        }
      });

      searchInputEl.addEventListener("touchend", (event: TouchEvent) => {
        const tracked = touchTracking;
        touchTracking = null;
        if (!tracked || tracked.moved || !searchInputEl || searchInputEl.disabled) return;
        if (event.touches.length > 0) return;
        let matchedTouch: Touch | null = null;
        for (let i = 0; i < event.changedTouches.length; i += 1) {
          const touch = event.changedTouches[i];
          if (touch && touch.identifier === tracked.id) {
            matchedTouch = touch;
            break;
          }
        }
        if (!matchedTouch) return;
        if (Math.hypot(matchedTouch.clientX - tracked.x, matchedTouch.clientY - tracked.y) > TOUCH_SLOP_PX) {
          return;
        }
        if (document.activeElement !== searchInputEl) {
          if (event.cancelable && !event.defaultPrevented) {
            event.preventDefault();
          }
          focusNoScroll(searchInputEl);
        }
      });

      searchInputEl.addEventListener("touchcancel", () => {
        touchTracking = null;
      });

      searchInputEl.addEventListener("input", () => {
        if (!searchInputEl) return;
        searchQuery = searchInputEl.value;
        renderList();
        positionPopover();
      });

      searchRowEl.append(searchInputEl);
      popoverEl.prepend(searchRowEl);
    } else if (!show && searchRowEl) {
      searchRowEl.remove();
      searchRowEl = null;
      searchInputEl = null;
    }

    if (searchInputEl) {
      const placeholderText = opts.searchPlaceholder ?? "Search...";
      searchInputEl.placeholder = placeholderText;
      searchInputEl.setAttribute("aria-label", opts.searchPlaceholder ?? `Search ${opts.ariaLabel}`);
      if (searchInputEl.value !== searchQuery) {
        searchInputEl.value = searchQuery;
      }
    }
  };

  const renderList = () => {
    if (!listEl) return;
    const prevActiveValue =
      activeIndex >= 0 && renderedItems[activeIndex]
        ? renderedItems[activeIndex]!.value
        : null;

    listEl.innerHTML = "";
    renderedItems = [];

    const trimmedQuery = searchQuery.trim();
    const lowerQuery = trimmedQuery.toLowerCase();
    const filtered = lowerQuery
      ? opts.options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(lowerQuery) ||
            opt.value.toLowerCase().includes(lowerQuery) ||
            (opt.sublabel?.toLowerCase().includes(lowerQuery) ?? false),
        )
      : opts.options;

    const exactValueMatch =
      trimmedQuery.length > 0 && opts.options.some((opt) => opt.value === trimmedQuery);
    const showCustomOption =
      Boolean(opts.allowCustomValue) && trimmedQuery.length > 0 && !exactValueMatch;

    if (opts.loading) {
      const loadingEl = document.createElement("div");
      loadingEl.className = "gg-picker-empty";
      loadingEl.textContent = opts.loadingMessage ?? "Loading...";
      listEl.append(loadingEl);
    }

    const appendOptionEl = (
      opt: SearchablePickerOption,
      index: number,
      isCustom: boolean,
    ) => {
      const el = document.createElement("div");
      el.className = "gg-picker-option";
      if (isCustom) {
        el.classList.add("is-custom");
        el.setAttribute("data-gg-picker-custom", "true");
      }
      if (opt.disabled) {
        el.classList.add("is-disabled");
        el.setAttribute("aria-disabled", "true");
      }
      const isSelected = !isCustom && opt.value === opts.value;
      if (isSelected) {
        el.classList.add("is-selected");
      }
      el.id = `${listId}-opt-${index}`;
      el.setAttribute("role", "option");
      el.setAttribute("tabindex", "-1");
      el.setAttribute("aria-selected", isSelected ? "true" : "false");
      el.setAttribute("data-value", opt.value);

      const labelEl = document.createElement("span");
      labelEl.className = "gg-picker-option-label";
      labelEl.textContent = opt.label;
      el.append(labelEl);

      if (opt.sublabel) {
        const sublabelEl = document.createElement("span");
        sublabelEl.className = "gg-picker-option-sublabel";
        sublabelEl.textContent = opt.sublabel;
        el.append(sublabelEl);
      }

      el.addEventListener("mouseenter", () => {
        if (opt.disabled) return;
        activeIndex = index;
        syncActiveHighlight(false);
      });

      el.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (opt.disabled) return;
        selectValue(opt.value);
      });

      listEl!.append(el);
      renderedItems.push({
        value: opt.value,
        disabled: Boolean(opt.disabled),
        isCustom,
        el,
      });
    };

    for (const opt of filtered) {
      appendOptionEl(opt, renderedItems.length, false);
    }

    if (showCustomOption) {
      const labelFn = opts.customValueLabel ?? defaultCustomValueLabel;
      appendOptionEl(
        {
          value: trimmedQuery,
          label: labelFn(trimmedQuery),
        },
        renderedItems.length,
        true,
      );
    }

    if (renderedItems.length === 0 && !opts.loading) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "gg-picker-empty";
      emptyEl.textContent =
        opts.options.length === 0
          ? opts.emptyMessage ?? "No options available"
          : opts.noResultsMessage ?? "No matching results";
      listEl.append(emptyEl);
    }

    // Restore or compute activeIndex
    let nextActive = -1;
    if (prevActiveValue !== null) {
      nextActive = renderedItems.findIndex(
        (item) => !item.disabled && item.value === prevActiveValue,
      );
    }
    if (nextActive === -1) {
      nextActive = renderedItems.findIndex(
        (item) => !item.disabled && !item.isCustom && item.value === opts.value,
      );
    }
    if (nextActive === -1) {
      nextActive = renderedItems.findIndex((item) => !item.disabled);
    }
    activeIndex = nextActive;
    syncActiveHighlight(false);
  };

  const closeInternal = (options: { restoreFocus: boolean }) => {
    if (!openState) return;
    openState = false;
    searchQuery = "";
    activeIndex = -1;
    renderedItems = [];

    if (cleanupPopoverListeners) {
      cleanupPopoverListeners();
      cleanupPopoverListeners = null;
    }

    if (popoverEl) {
      popoverEl.remove();
      popoverEl = null;
    }
    searchRowEl = null;
    searchInputEl = null;
    listEl = null;

    triggerBtn.setAttribute("aria-expanded", "false");
    triggerBtn.removeAttribute("aria-controls");

    if (options.restoreFocus && triggerBtn.isConnected && !triggerBtn.disabled) {
      focusNoScroll(triggerBtn);
    }

    opts.onOpenChange?.(false);
  };

  const handleEscape = (event: KeyboardEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (searchQuery.length > 0) {
      searchQuery = "";
      if (searchInputEl) {
        searchInputEl.value = "";
      }
      renderSearchRow();
      renderList();
      positionPopover();
      return;
    }
    closeInternal({ restoreFocus: true });
  };

  const openInternal = () => {
    if (destroyed || opts.disabled || openState) return;
    if (typeof document === "undefined" || !document.body) return;

    openState = true;
    searchQuery = "";
    activeIndex = -1;

    popoverEl = document.createElement("div");
    popoverEl.className = "gg-picker-popover";
    popoverEl.setAttribute("data-gg-picker-portal", "true");

    listEl = document.createElement("div");
    listEl.className = "gg-picker-list";
    listEl.id = listId;
    listEl.setAttribute("role", "listbox");
    listEl.setAttribute("tabindex", "-1");
    listEl.setAttribute("aria-label", opts.ariaLabel);

    popoverEl.append(listEl);
    renderSearchRow();
    renderList();

    document.body.append(popoverEl);
    triggerBtn.setAttribute("aria-expanded", "true");
    triggerBtn.setAttribute("aria-controls", listId);

    positionPopover();

    // Move focus to the active [role="option"] or the [role="listbox"] container; NEVER auto-focus search input
    const activeItem = activeIndex >= 0 ? renderedItems[activeIndex] : undefined;
    if (activeItem && !activeItem.disabled) {
      if (listEl) scrollOptionIntoView(listEl, activeItem.el);
      focusNoScroll(activeItem.el);
    } else {
      focusNoScroll(listEl);
    }

    const win = getWindowRef();
    const visualVp = win?.visualViewport ?? null;
    let repositionRafId: number | null = null;

    const scheduleReposition = () => {
      if (typeof requestAnimationFrame === "function") {
        if (repositionRafId !== null) return;
        repositionRafId = requestAnimationFrame(() => {
          repositionRafId = null;
          if (!openState || destroyed) return;
          if (!triggerBtn.isConnected || opts.disabled) {
            closeInternal({ restoreFocus: false });
            return;
          }
          positionPopover();
        });
      } else {
        if (!triggerBtn.isConnected || opts.disabled) {
          closeInternal({ restoreFocus: false });
          return;
        }
        positionPopover();
      }
    };

    const onWindowResize = () => {
      scheduleReposition();
    };

    const onVisualViewportResize = () => {
      lastVisualViewportResizeAt = Date.now();
      scheduleReposition();
    };

    const onVisualViewportScroll = () => {
      scheduleReposition();
    };

    const onDocumentScroll = (event: Event) => {
      const targetNode = event.target;
      if (
        popoverEl &&
        targetNode &&
        typeof (targetNode as Node).nodeType === "number" &&
        popoverEl.contains(targetNode as Node)
      ) {
        return;
      }
      scheduleReposition();
    };

    const onDocumentPointerDown = (event: Event) => {
      const targetNode = event.target;
      if (!targetNode) return;
      if (isSyntheticRootTarget(targetNode)) return;
      if (
        typeof (targetNode as Node).nodeType === "number" &&
        ((popoverEl && popoverEl.contains(targetNode as Node)) ||
          targetNode === triggerBtn ||
          triggerBtn.contains(targetNode as Node))
      ) {
        return;
      }
      if (Date.now() - lastVisualViewportResizeAt < VISUAL_VIEWPORT_DISMISS_GRACE_MS) {
        return;
      }
      closeInternal({ restoreFocus: false });
    };

    const onPopoverKeyDown = (event: KeyboardEvent) => {
      const isInSearch = searchInputEl !== null && event.target === searchInputEl;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        const nextIdx = findNextEnabledIndex(activeIndex, 1);
        if (nextIdx === -1) return;
        activeIndex = nextIdx;
        syncActiveHighlight(true);
        if (!isInSearch) {
          focusNoScroll(renderedItems[nextIdx]?.el);
        }
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        const nextIdx = findNextEnabledIndex(
          activeIndex === -1 ? 0 : activeIndex,
          -1,
        );
        if (nextIdx === -1) return;
        activeIndex = nextIdx;
        syncActiveHighlight(true);
        if (!isInSearch) {
          focusNoScroll(renderedItems[nextIdx]?.el);
        }
        return;
      }
      if (event.key === "Home") {
        if (isInSearch && searchQuery.length > 0) return;
        event.preventDefault();
        event.stopPropagation();
        const nextIdx = findBoundaryEnabledIndex(false);
        if (nextIdx === -1) return;
        activeIndex = nextIdx;
        syncActiveHighlight(true);
        if (!isInSearch) {
          focusNoScroll(renderedItems[nextIdx]?.el);
        }
        return;
      }
      if (event.key === "End") {
        if (isInSearch && searchQuery.length > 0) return;
        event.preventDefault();
        event.stopPropagation();
        const nextIdx = findBoundaryEnabledIndex(true);
        if (nextIdx === -1) return;
        activeIndex = nextIdx;
        syncActiveHighlight(true);
        if (!isInSearch) {
          focusNoScroll(renderedItems[nextIdx]?.el);
        }
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        const current = activeIndex >= 0 ? renderedItems[activeIndex] : undefined;
        if (current && !current.disabled) {
          selectValue(current.value);
          return;
        }
        const trimmed = searchQuery.trim();
        if (
          opts.allowCustomValue &&
          trimmed.length > 0 &&
          !opts.options.some((opt) => opt.value === trimmed)
        ) {
          selectValue(trimmed);
        }
        return;
      }
      if (event.key === "Escape") {
        handleEscape(event);
        return;
      }
      if (event.key === "Tab") {
        closeInternal({ restoreFocus: false });
      }
    };

    const onDocumentKeyDown = (event: KeyboardEvent) => {
      if (!openState) return;
      if (event.key === "Escape") {
        handleEscape(event);
      }
    };

    popoverEl.addEventListener("keydown", onPopoverKeyDown);
    document.addEventListener("keydown", onDocumentKeyDown, true);
    document.addEventListener("pointerdown", onDocumentPointerDown, true);
    document.addEventListener("scroll", onDocumentScroll, { capture: true, passive: true });
    win?.addEventListener("resize", onWindowResize);
    visualVp?.addEventListener("resize", onVisualViewportResize);
    visualVp?.addEventListener("scroll", onVisualViewportScroll);

    cleanupPopoverListeners = () => {
      if (repositionRafId !== null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(repositionRafId);
        repositionRafId = null;
      }
      popoverEl?.removeEventListener("keydown", onPopoverKeyDown);
      document.removeEventListener("keydown", onDocumentKeyDown, true);
      document.removeEventListener("pointerdown", onDocumentPointerDown, true);
      document.removeEventListener("scroll", onDocumentScroll, { capture: true });
      win?.removeEventListener("resize", onWindowResize);
      visualVp?.removeEventListener("resize", onVisualViewportResize);
      visualVp?.removeEventListener("scroll", onVisualViewportScroll);
    };

    opts.onOpen?.();
    opts.onOpenChange?.(true);
  };

  const onTriggerClick = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
    if (destroyed || opts.disabled) return;
    if (openState) {
      closeInternal({ restoreFocus: true });
    } else {
      openInternal();
    }
  };

  const onTriggerKeyDown = (event: KeyboardEvent) => {
    if (destroyed || opts.disabled) return;
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      event.stopPropagation();
      if (!openState) {
        openInternal();
      }
    } else if (event.key === "Escape" && openState) {
      handleEscape(event);
    }
  };

  triggerBtn.addEventListener("click", onTriggerClick);
  triggerBtn.addEventListener("keydown", onTriggerKeyDown);

  syncTriggerAndRefresh();
  target.append(wrapEl);

  return {
    getValue(): string {
      return opts.value;
    },
    update(patch: Partial<SearchablePickerOptions>): void {
      if (destroyed) return;
      opts = { ...opts, ...patch };
      syncTriggerAndRefresh();
      if (opts.disabled && openState) {
        closeInternal({ restoreFocus: false });
        return;
      }
      if (openState && popoverEl && listEl) {
        const wasSearchFocused =
          searchInputEl !== null && document.activeElement === searchInputEl;
        const wasListOrOptionFocused =
          !wasSearchFocused &&
          document.activeElement !== null &&
          popoverEl.contains(document.activeElement);

        renderSearchRow();
        renderList();
        positionPopover();

        if (wasSearchFocused && searchInputEl?.isConnected) {
          focusNoScroll(searchInputEl);
        } else if (wasListOrOptionFocused) {
          const activeItem = activeIndex >= 0 ? renderedItems[activeIndex] : undefined;
          if (activeItem && !activeItem.disabled) {
            focusNoScroll(activeItem.el);
          } else {
            focusNoScroll(listEl);
          }
        }
      }
    },
    open(): void {
      openInternal();
    },
    close(): void {
      closeInternal({ restoreFocus: false });
    },
    isOpen(): boolean {
      return openState;
    },
    destroy(): void {
      if (destroyed) return;
      closeInternal({ restoreFocus: false });
      destroyed = true;
      triggerBtn.removeEventListener("click", onTriggerClick);
      triggerBtn.removeEventListener("keydown", onTriggerKeyDown);
      if (refreshBtn) {
        refreshBtn.removeEventListener("click", onRefreshClick);
        refreshBtn = null;
      }
      wrapEl.remove();
    },
  };
}
