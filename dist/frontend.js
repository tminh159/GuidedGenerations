var _t=["guided_response","guided_continue","guided_regenerate","guided_swipe","guided_impersonate"];var Wt=0,Xt=!0,qt=[{value:"before_post_history",label:"Before Post-History (after chat history)",shortLabel:"Before Post-History",sublabel:"Places guidance right after chat history and before post-history preset blocks."},{value:"in_history",label:"In History (at depth)",shortLabel:"In History",sublabel:"Splices guidance inside chat history N messages back from the end."},{value:"pre_history",label:"Pre-History (before chat history)",shortLabel:"Pre-History",sublabel:"Places guidance after pre-history system prompts and before the first chat turn."},{value:"post_history",label:"Post-History (end of prompt)",shortLabel:"Post-History",sublabel:"Appends guidance at the very end of the assembled prompt (before any trailing prefill)."}];function Yt(e,t="before_post_history"){if(e==="before_post_history"||e==="in_history"||e==="pre_history"||e==="post_history")return e;return t}function Lt(e,t=0){if(typeof e==="number"&&Number.isFinite(e))return Math.max(0,Math.min(999,Math.floor(e)));return Math.max(0,Math.min(999,Math.floor(t)))}var Zt=[..._t,"guided_scene","input_recovery"],ft=[{value:"after_native",label:"Inline (after native buttons)",shortLabel:"Inline",sublabel:"Sits directly next to Home, Regenerate, Continue, etc."},{value:"before_native",label:"Left side (before native buttons)",shortLabel:"Left",sublabel:"Placed at the start of the composer top action bar"},{value:"right",label:"Right side (top bar)",shortLabel:"Right",sublabel:"Aligned to the right side of the composer top action bar"},{value:"below_bar",label:"Separate row (below native buttons)",shortLabel:"New row",sublabel:"Shown on the dedicated extension toolbar row underneath"}];function yi(e){return typeof e==="string"&&_t.includes(e)}function xi(e){return e==="input_recovery"||e==="guided_scene"||yi(e)}function vt(e){if(e==="after_native"||e==="before_native"||e==="right"||e==="below_bar")return e;return"after_native"}function Pt(e){let t=[],n=new Set;if(Array.isArray(e))for(let r of e){if(!xi(r)||n.has(r))continue;n.add(r),t.push(r)}for(let r of Zt)if(!n.has(r))n.add(r),t.push(r);return t}var Me={guided_response:{id:"guided_response",label:"Guided Response",shortLabel:"Response",description:"Steer the next AI reply using your composer text as temporary guidance without adding a user message.",tooltip:"Guided Response — steer next AI reply without sending a user message"},guided_continue:{id:"guided_continue",label:"Guided Continue",shortLabel:"Continue",description:"Continue the last AI message using optional guidance text and this option's profile & preset.",tooltip:"Guided Continue — continue last AI message (guided if input present)"},guided_regenerate:{id:"guided_regenerate",label:"Guided Regenerate",shortLabel:"Regenerate",description:"Replace the last AI message with a fresh regenerated reply using optional guidance text and this option's profile & preset.",tooltip:"Guided Regenerate — regenerate last AI reply (guided if input present)"},guided_swipe:{id:"guided_swipe",label:"Guided Swipe",shortLabel:"Swipe",description:"Generate a new swipe on the last AI message steered by your guidance text.",tooltip:"Guided Swipe — create a steered new swipe on the last AI message"},guided_impersonate:{id:"guided_impersonate",label:"Impersonation",shortLabel:"Impersonate",description:"Generate a user reply into the composer input box using your configured preset and optional outline.",tooltip:"Impersonate — draft user message into input box"}};var je={id:"guided_scene",label:"Guided Scene",shortLabel:"Scene",description:"Jump or steer mid-chat into any character/group greeting or custom scene with optional adaptation and media preservation.",tooltip:"Guided Scene — open Scene workbench (hold when armed for quick actions)"},Nn={guided_response:Me.guided_response.label,guided_continue:Me.guided_continue.label,guided_regenerate:Me.guided_regenerate.label,guided_swipe:Me.guided_swipe.label,guided_impersonate:Me.guided_impersonate.label,guided_scene:je.label,input_recovery:"Input Recovery"},Hn=[...qt,{value:"append_last_user",label:"Append to Last User Message (OOC)",shortLabel:"Append Last User",sublabel:"Appends an OOC note to the latest user message in chat history (falls back to Before Post-History if the last turn is not a user message)."}];var Bn=[{value:"lightweight",label:"Lightweight (Character + Persona + Recent Turns)",shortLabel:"Lightweight",sublabel:"Fast, faithful scene adaptation without preset jailbreaks pushing past the opening."},{value:"full_preset",label:"Full Preset Assembly (Lorebooks + Preset + History)",shortLabel:"Full Preset",sublabel:"Assembles the full configured preset stack, lorebooks, and chat history."}],bt=20,rt="scene-ready",Jt=`[OOC Scene Direction: Steer the roleplay naturally toward the upcoming scene setup below without quoting, copying, or preemptively playing out the scene itself.
{{pacing_instruction}}
{{delivery_instruction}}{{transition_note}}
Upcoming scene premise (for direction only — do not spoil or reproduce):
{{target_scene}}
{{readiness_instruction}}]`,Qt=`Adapt the target scene opening below so it follows seamlessly from the ongoing conversation while preserving its voice, tone, formatting, and core beats. Resolve continuity with prior events naturally without repeating what just happened.{{delivery_guidance}}{{custom_direction}}{{media_instructions}}
Output ONLY the adapted scene prose with no meta-commentary.`,en=`Use the target scene below as a premise and structural inspiration to write a fresh scene entry grounded deeply in the current conversation, character dynamics, and established history. Do not feel bound to its exact phrasing, but fulfill its core situation and mood.{{delivery_guidance}}{{custom_direction}}{{media_instructions}}
Output ONLY the new scene prose with no meta-commentary.`,tn=`Write ONLY a brief, atmospheric transition (1 to 3 sentences) bridging the end of the current conversation into the upcoming scene opening below. Do NOT rewrite, quote, or continue past the upcoming scene—it will appear verbatim immediately after your bridge.{{delivery_guidance}}{{custom_direction}}
Output ONLY the short bridge prose with no meta-commentary or scene divider.`,st={enabled:!0,connectionId:null,model:null,presetId:null,contextMode:"lightweight",contextTurns:bt,injectionRole:"system",guidancePosition:"before_post_history",guidanceDepth:0,keepMediaIntact:!0,applyRegex:!0,pacing:"drop_now",delivery:"time_skip",adjustmentMode:"verbatim",dropTarget:"new_message",steeringTemplate:Jt,adaptTemplate:Qt,summaryTemplate:en,bridgeTemplate:tn,readinessTag:rt};function Dt(e,t="before_post_history"){if(e==="before_post_history"||e==="in_history"||e==="pre_history"||e==="post_history"||e==="append_last_user")return e;return t}function yt(e,t=st.pacing){if(e==="drop_now"||e==="next_turn"||e==="multi_turn")return e;return t}function at(e,t=st.delivery){if(e==="cut"||e==="time_skip"||e==="bridge")return e;return t}function ot(e,t=st.adjustmentMode){if(e==="verbatim"||e==="context_adapt"||e==="summary_rewrite")return e;return t}function xt(e,t=st.dropTarget){if(e==="new_message"||e==="new_swipe")return e;return t}function Nt(e,t=st.contextMode){if(e==="lightweight"||e==="full_preset")return e;return t}function nn(e,t=bt){if(typeof e==="number"&&Number.isFinite(e))return Math.max(1,Math.min(200,Math.floor(e)));return Math.max(1,Math.min(200,Math.floor(t)))}var Dn=/^[a-zA-Z][a-zA-Z0-9_-]{0,47}$/;function Ht(e,t=rt){if(typeof e==="string"){let n=e.trim().replace(/^<\/?\s*/,"").replace(/\s*\/?>$/,"").trim();if(Dn.test(n))return n}return Dn.test(t)?t:rt}function St(e,t=st){let n=e&&typeof e==="object"&&!Array.isArray(e)?e:{},r=(s)=>typeof s==="string"&&s.trim().length>0?s.trim():null,i=(s,o)=>s==="system"||s==="user"||s==="assistant"?s:o;return{enabled:typeof n.enabled==="boolean"?n.enabled:t.enabled,connectionId:"connectionId"in n?r(n.connectionId):t.connectionId,model:"model"in n?r(n.model):t.model,presetId:"presetId"in n?r(n.presetId):t.presetId,contextMode:Nt(n.contextMode,t.contextMode),contextTurns:nn(n.contextTurns,t.contextTurns),injectionRole:i(n.injectionRole,t.injectionRole),guidancePosition:Dt(n.guidancePosition,t.guidancePosition),guidanceDepth:Lt(n.guidanceDepth,t.guidanceDepth),keepMediaIntact:typeof n.keepMediaIntact==="boolean"?n.keepMediaIntact:t.keepMediaIntact,applyRegex:typeof n.applyRegex==="boolean"?n.applyRegex:t.applyRegex,pacing:yt(n.pacing,t.pacing),delivery:at(n.delivery,t.delivery),adjustmentMode:ot(n.adjustmentMode,t.adjustmentMode),dropTarget:xt(n.dropTarget,t.dropTarget),steeringTemplate:typeof n.steeringTemplate==="string"?n.steeringTemplate:t.steeringTemplate,adaptTemplate:typeof n.adaptTemplate==="string"?n.adaptTemplate:t.adaptTemplate,summaryTemplate:typeof n.summaryTemplate==="string"?n.summaryTemplate:t.summaryTemplate,bridgeTemplate:typeof n.bridgeTemplate==="string"?n.bridgeTemplate:t.bridgeTemplate,readinessTag:Ht(n.readinessTag,t.readinessTag)}}var On={xPct:94,yPct:22};function Et(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)}function Je(e,t,n){if(!Number.isFinite(e))return t;if(t>n)return(t+n)/2;return Math.max(t,Math.min(n,e))}function Bt(e,t=2,n=98){return Je(e,t,n)}function Si(e){return Boolean(e)&&(typeof e==="object"||typeof e==="function")&&typeof e.then==="function"}function wi(e){if(!Et(e))return null;if(typeof e.chatId==="string"&&e.chatId)return e.chatId;if(typeof e.id==="string"&&e.id)return e.id;if(Et(e.chat)&&typeof e.chat.id==="string"&&e.chat.id)return e.chat.id;return null}function Gn(e){let t=e.trim();if(!t)return"GG";let n=t.split(/[\s_-]+/).filter(Boolean);if(n.length>=2)return`${n[0][0]??""}${n[1][0]??""}`.toUpperCase();return t.slice(0,2).toUpperCase()}function rn(e){return`/api/v1/characters/${encodeURIComponent(e)}/avatar?thumb=1`}function wt(e){if(typeof e!=="string")return;let t=e.trim();if(!t)return;if(t.startsWith("/")&&!t.startsWith("//"))return t;if(/^data:image\/[a-z0-9.+-]+(?:;[^,]*)?,/i.test(t))return t;try{let n=new URL(t);if(n.protocol==="http:"||n.protocol==="https:")return t}catch{}return}function Ei(e,t,n=0){return!(e.right+n<=t.left||e.left>=t.right+n||e.bottom+n<=t.top||e.top>=t.bottom+n)}class sn{ctx;heads=new Map;headItemRefs=new Map;characterCache=new Map;pendingCharacterFetches=new Set;disposers=[];rootEl=null;resizeCleanup=null;dragCleanup=null;suppressClickTimer=null;suppressNextClick=!1;isDragging=!1;pos;destroyed=!1;constructor(e){this.ctx=e;if(this.pos=this.loadPosition(),typeof this.ctx.events?.on==="function")try{this.disposers.push(this.ctx.events.on("CHAT_DELETED",(t)=>{this.onChatDeleted(wi(t))}))}catch{}}syncRuns(e,t){if(this.destroyed)return;let n=t!==void 0?t:this.safeGetActiveChatId();if(n){if(this.heads.get(n)?.status==="completed")this.heads.delete(n)}let r=new Map;for(let i of e){let s=i;if(s&&typeof s.chatId==="string"&&s.chatId.length>0)r.set(s.chatId,s)}for(let[i,s]of[...this.heads.entries()]){if(s.status==="completed")continue;if(!r.has(i))this.heads.delete(i)}for(let[,i]of r.entries())this.upsertFromActiveRun(i,n);this.render(n)}handleStatusEvent(e,t){if(this.destroyed)return;let n=t!==void 0?t:this.safeGetActiveChatId(),r=typeof e.chatId==="string"&&e.chatId.length>0?e.chatId:void 0,i=e.run??null,s=Boolean(e.done)||Boolean(e.aborted)||Boolean(e.error);if(r&&(s||!i||i.chatId!==r))this.finalizeChatRun(r,{aborted:Boolean(e.aborted),hasError:Boolean(e.error)},n);let o=r===void 0&&s&&Boolean(e.error);if(i&&typeof i.chatId==="string"&&i.chatId.length>0){if(!s||o||r!==void 0&&i.chatId!==r)this.upsertFromActiveRun(i,n);else if(!r&&s)this.finalizeChatRun(i.chatId,{aborted:Boolean(e.aborted),hasError:Boolean(e.error)},n)}else if(!r&&!o){for(let[p,a]of[...this.heads.entries()])if(a.status==="running"||a.status==="streaming")this.finalizeChatRun(p,{aborted:Boolean(e.aborted),hasError:Boolean(e.error)},n)}this.render(n)}onChatChanged(e){if(this.destroyed)return;let t=e!==void 0?e:this.safeGetActiveChatId();if(t){if(this.heads.get(t)?.status==="completed")this.heads.delete(t)}this.render(t)}onChatDeleted(e){if(this.destroyed||!e)return;if(this.heads.delete(e))this.render()}destroy(){if(this.destroyed)return;this.destroyed=!0,this.clearDragSession(),this.clearResizeListener(),this.clearSuppressClickTimer(),this.suppressNextClick=!1;for(let e of this.disposers)try{e()}catch{}if(this.disposers.length=0,this.heads.clear(),this.headItemRefs.clear(),this.characterCache.clear(),this.pendingCharacterFetches.clear(),this.rootEl)this.rootEl.remove(),this.rootEl=null}getCachedCharacter(e){let t=this.characterCache.get(e);if(t!==void 0)this.characterCache.delete(e),this.characterCache.set(e,t);return t}setCachedCharacter(e,t){if(this.characterCache.has(e))this.characterCache.delete(e);else if(this.characterCache.size>=200){let n=this.characterCache.keys().next().value;if(n!==void 0)this.characterCache.delete(n)}this.characterCache.set(e,t)}upsertFromActiveRun(e,t){let n=this.heads.get(e.chatId),r=t===e.chatId?this.safeGetActiveChat():null,i=(typeof e.characterId==="string"&&e.characterId.length>0?e.characterId:void 0)??n?.characterId??(typeof r?.characterId==="string"&&r.characterId.length>0?r.characterId:void 0),s=i?this.getCachedCharacter(i):void 0,o=(typeof e.characterName==="string"&&e.characterName.trim().length>0?e.characterName.trim():void 0)??n?.characterName??s?.name,p=wt(e.avatarUrl)??wt(n?.avatarUrl)??wt(s?.avatarUrl)??(i?rn(i):void 0),a=e.hasContentOutput?"streaming":"running",h={chatId:e.chatId,runId:e.runId,status:a,startedAt:e.startedAt,...i?{characterId:i}:{},...o?{characterName:o}:{},...p?{avatarUrl:p}:{},...n?.avatarFailed&&n.avatarUrl===p?{avatarFailed:!0}:{}};if(this.heads.set(e.chatId,h),i&&!o&&!this.characterCache.has(i))this.resolveCharacterMeta(i)}finalizeChatRun(e,t,n){let r=this.heads.get(e);if(t.aborted||t.hasError||n===e){this.heads.delete(e);return}if(r)this.heads.set(e,{...r,status:"completed"});else this.heads.set(e,{chatId:e,runId:`gg-completed-${e}`,status:"completed",startedAt:Date.now()})}async resolveCharacterMeta(e){if(this.destroyed||!e)return;if(this.pendingCharacterFetches.has(e)||this.characterCache.has(e))return;let t=this.ctx.characters;if(typeof t?.get!=="function")return;this.pendingCharacterFetches.add(e);try{let n=await Promise.resolve(t.get(e));if(this.destroyed)return;if(!Et(n)){this.setCachedCharacter(e,{});return}let r=typeof n.name==="string"&&n.name.trim().length>0?n.name.trim():void 0,i=rn(e),s=wt(n.avatarUrl)??wt(n.avatar_url),o=s??i;this.setCachedCharacter(e,{...r?{name:r}:{},avatarUrl:o});let p=!1;for(let a of this.heads.values()){if(a.characterId!==e)continue;if(r&&!a.characterName)a.characterName=r,p=!0;if(s&&(!a.avatarUrl||a.avatarUrl===i)){if(a.avatarUrl!==s)a.avatarUrl=s,delete a.avatarFailed,p=!0}else if(o&&!a.avatarUrl)a.avatarUrl=o,p=!0}if(p)this.render()}catch{if(!this.destroyed)this.setCachedCharacter(e,{})}finally{this.pendingCharacterFetches.delete(e)}}render(e){if(this.destroyed)return;if(typeof document>"u"||!document.body)return;let t=e!==void 0?e:this.safeGetActiveChatId(),{nativeChatIds:n,nativeContainer:r}=this.heads.size>0?this.scanNativeChatHeads():{nativeChatIds:new Set,nativeContainer:null},i=[];for(let h of this.heads.values()){if(h.chatId===t)continue;if(n.has(h.chatId))continue;i.push(h)}if(i.length===0){if(this.clearDragSession(),this.clearResizeListener(),this.headItemRefs.clear(),this.rootEl)this.rootEl.remove(),this.rootEl=null;return}let s=!this.isDragging,o=this.getViewportSize(),p=s&&r?this.resolveNativeBounds(r,o.vw,o.vh):null;if(!this.rootEl)this.rootEl=document.createElement("div"),this.rootEl.className="gg-chat-heads-root",this.rootEl.setAttribute("data-gg-chat-heads-root","true"),this.attachDragHandlers(this.rootEl),this.ensureResizeListener();let a=new Set(i.map((h)=>h.chatId));for(let[h,u]of[...this.headItemRefs.entries()])if(!a.has(h))u.item.remove(),this.headItemRefs.delete(h);for(let h=0;h<i.length;h+=1){let u=i[h],g=this.headItemRefs.get(u.chatId);if(g)this.updateHeadItem(g,u);else g=this.buildHeadItem(u),this.headItemRefs.set(u.chatId,g);if(this.rootEl.children[h]!==g.item)this.rootEl.insertBefore(g.item,this.rootEl.children[h]??null)}if(this.applyRootPosition(this.rootEl,i.length,{avoidNative:s,nativeBox:p,viewport:o}),!this.rootEl.isConnected)document.body.append(this.rootEl)}buildHeadItem(e){let t=e.chatId,n=document.createElement("div");n.className="gg-chat-head-item";let r=document.createElement("button");r.type="button",r.className="gg-chat-head",r.setAttribute("data-gg-chat-head","true"),r.setAttribute("data-chat-id",t);let i=document.createElement("span");i.className="gg-chat-head-badge",i.setAttribute("aria-hidden","true"),r.append(i),r.addEventListener("contextmenu",(o)=>{if(o.preventDefault(),o.stopPropagation(),!this.isDragging&&this.heads.get(t)?.status==="completed")this.dismissCompletedHead(t)}),r.addEventListener("click",(o)=>{if(o.preventDefault(),o.stopPropagation(),this.suppressNextClick){this.suppressNextClick=!1,this.clearSuppressClickTimer();return}this.navigateToChat(t,()=>{if(this.destroyed)return;if(this.heads.get(t)?.status==="completed")this.heads.delete(t),this.render()})}),n.append(r);let s={item:n,btn:r,badge:i,img:null,initials:null,pip:null,dismissBtn:null};return this.updateHeadItem(s,e),s}updateHeadItem(e,t){let{item:n,btn:r,badge:i}=e;if(e.lastStatus!==t.status)r.classList.toggle("is-running",t.status==="running"||t.status==="streaming"),r.classList.toggle("is-streaming",t.status==="streaming"),r.classList.toggle("is-completed",t.status==="completed"),r.setAttribute("data-status",t.status);let s=t.characterName||t.chatId,o=t.status==="completed"?"Generation completed — click to open chat":t.status==="streaming"?"Streaming response in background — click to open chat":"Generating response in background — click to open chat",p=`${s}: ${o}`;if(e.lastLabel!==p)r.setAttribute("aria-label",p),r.title=p,e.lastLabel=p;let a=t.avatarUrl??(t.characterId?rn(t.characterId):void 0),h=Boolean(t.avatarFailed);if(e.lastAvatarUrl!==a||e.lastAvatarFailed!==h||e.lastDisplayName!==s||!e.img&&!e.initials){if(a&&!h){if(e.initials)e.initials.remove(),e.initials=null;if(e.img){if(e.img.getAttribute("src")!==a)e.img.src=a;e.img.alt=s}else{let u=document.createElement("img");u.className="gg-chat-head-avatar",u.src=a,u.alt=s,u.draggable=!1,u.addEventListener("error",()=>{if(this.destroyed)return;let g=this.heads.get(t.chatId);if(g)g.avatarFailed=!0;if(u.isConnected){let y=this.heads.get(t.chatId)?.characterName||t.chatId,c=document.createElement("span");c.className="gg-chat-head-initials",c.textContent=Gn(y),u.replaceWith(c);let d=this.headItemRefs.get(t.chatId);if(d&&d.img===u)d.img=null,d.initials=c,d.lastAvatarFailed=!0}}),r.insertBefore(u,i),e.img=u}}else{if(e.img)e.img.remove(),e.img=null;let u=Gn(s);if(e.initials)e.initials.textContent=u;else{let g=document.createElement("span");g.className="gg-chat-head-initials",g.textContent=u,r.insertBefore(g,i),e.initials=g}}e.lastAvatarUrl=a,e.lastAvatarFailed=h}if(t.status==="completed"){if(!e.pip){let u=document.createElement("span");u.className="gg-chat-head-pip",u.setAttribute("aria-hidden","true"),r.append(u),e.pip=u}}else if(e.pip)e.pip.remove(),e.pip=null;if(t.status==="completed")if(e.dismissBtn){if(e.lastDisplayName!==s)e.dismissBtn.setAttribute("aria-label",`Dismiss ${s}`)}else{let u=document.createElement("button");u.type="button",u.className="gg-chat-head-dismiss",u.setAttribute("data-gg-chat-head-dismiss","true"),u.setAttribute("aria-label",`Dismiss ${s}`),u.title="Dismiss",u.textContent="×",u.addEventListener("click",(g)=>{g.preventDefault(),g.stopPropagation(),this.dismissCompletedHead(t.chatId)}),n.append(u),e.dismissBtn=u}else if(e.dismissBtn)e.dismissBtn.remove(),e.dismissBtn=null;e.lastStatus=t.status,e.lastDisplayName=s}dismissCompletedHead(e){if(this.destroyed)return;if(this.heads.get(e)?.status==="completed")this.heads.delete(e),this.render()}scanNativeChatHeads(){let e=new Set,t=null;if(typeof document>"u"||!document.body)return{nativeChatIds:e,nativeContainer:t};let n=document.body.querySelectorAll("[data-head-idx][data-chat-id]:not([data-gg-chat-head]), [data-chat-head][data-chat-id]:not([data-gg-chat-head]), body > * > [data-chat-id]:not([data-gg-chat-head])"),r=new Map;for(let i of n){if(i.hasAttribute("data-gg-chat-head"))continue;if(this.rootEl?.contains(i)||i.closest("[data-gg-chat-heads-root]"))continue;let s=i.getAttribute("data-chat-id");if(!s)continue;if(i.hasAttribute("data-head-idx")||i.hasAttribute("data-chat-head")){if(e.add(s),!t){let a=i.parentElement;t=!a||a===document.body?i:a}continue}let p=i.parentElement;if(p&&p.parentElement===document.body){let a=r.get(p);if(a===void 0){let h=typeof p.className==="string"?p.className:"";a=/ChatHeads/i.test(h)||p.querySelector("[data-head-idx]")!==null,r.set(p,a)}if(a)e.add(s)}}return{nativeChatIds:e,nativeContainer:t}}findNativeChatHeadsContainer(){return this.scanNativeChatHeads().nativeContainer}getViewportSize(){let e=typeof window<"u"?window:typeof document<"u"?document.defaultView:null,t=e&&typeof e.innerWidth==="number"&&e.innerWidth>0?e.innerWidth:(typeof document<"u"?document.documentElement?.clientWidth:0)||1024,n=e&&typeof e.innerHeight==="number"&&e.innerHeight>0?e.innerHeight:(typeof document<"u"?document.documentElement?.clientHeight:0)||768;return{vw:t,vh:n}}getStackDimensions(e,t){let n=Math.max(1,e),r=60,i=n*48+Math.max(0,n-1)*10+12,s=Math.max(60,t-24);return{width:60,height:Math.min(i,s)}}clampCenterPos(e,t,n){let{vw:r,vh:i}=n??this.getViewportSize(),{width:s,height:o}=this.getStackDimensions(t,i),p=12+s/2,a=r-12-s/2,h=12+o/2,u=i-12-o/2,g=Je(e.xPct/100*r,p,a),y=Je(e.yPct/100*i,h,u);return{xPct:g/r*100,yPct:y/i*100}}resolveNativeBounds(e,t,n){try{let c=e.getBoundingClientRect?.();if(c&&c.width>0&&c.height>0)return{left:c.left,top:c.top,right:c.right,bottom:c.bottom}}catch{}let r=e.querySelectorAll("[data-head-idx], [data-chat-head]"),i=Math.max(1,r.length),s=e.style?.flexDirection==="row",o=s?i*48+Math.max(0,i-1)*8+12:60,p=s?60:i*48+Math.max(0,i-1)*8+12,a=parseFloat(e.style?.left??""),h=parseFloat(e.style?.top??"");if(Number.isFinite(a)&&Number.isFinite(h)&&a>=0&&h>=0)return{left:a,top:h,right:a+o,bottom:h+p};let u=this.readNativeStoredPosition();if(u){let c,d;if(u.xPct<0||u.yPct<0)c=t-o-12,d=Math.round((n-p)/2);else if(u.xPct<=1&&u.yPct<=1)c=Je(u.xPct*t,12,t-o-12),d=Je(u.yPct*n,12,n-p-12);else c=Je(u.xPct/100*t,12,t-o-12),d=Je(u.yPct/100*n,12,n-p-12);return{left:c,top:d,right:c+o,bottom:d+p}}let g=t-o-12,y=Math.round((n-p)/2);return{left:g,top:y,right:g+o,bottom:y+p}}readNativeStoredPosition(){try{let t=this.getStorage()?.getItem("lumiverse:chatHeadsPos");if(!t)return null;let n=JSON.parse(t);if(Et(n)&&typeof n.xPct==="number"&&Number.isFinite(n.xPct)&&typeof n.yPct==="number"&&Number.isFinite(n.yPct))return{xPct:n.xPct,yPct:n.yPct}}catch{}return null}attachDragHandlers(e){e.addEventListener("click",()=>{if(this.suppressNextClick)this.suppressNextClick=!1,this.clearSuppressClickTimer()}),e.addEventListener("pointerdown",(t)=>{if(this.destroyed)return;if(t.pointerType==="mouse"&&t.button!==0)return;if(typeof document>"u")return;let n=t.target;if(n?.closest?.("[data-gg-chat-head-dismiss]"))return;if(this.isDragging)return;this.clearSuppressClickTimer(),this.suppressNextClick=!1,this.clearDragSession();let{pointerId:r,clientX:i,clientY:s}=t,o=this.getViewportSize(),p=this.rootEl?.children.length||this.heads.size||1,a=parseFloat(e.style.left),h=parseFloat(e.style.top),u=Number.isFinite(a)&&Number.isFinite(h)?{xPct:a,yPct:h}:this.clampCenterPos(this.pos,p,o),g=!1,y=!1,c=null,d=null,x=0,S=0,w=!1,T=()=>{if(c!==null)clearTimeout(c),c=null},P=()=>{if(d!==null){if(typeof cancelAnimationFrame==="function")cancelAnimationFrame(d);d=null}},E=()=>{if(!w||this.destroyed)return;if(w=!1,this.pos=this.clampCenterPos({xPct:u.xPct+x/o.vw*100,yPct:u.yPct+S/o.vh*100},p,o),this.rootEl)this.applyRootPosition(this.rootEl,p,{avoidNative:!1,viewport:o})},D=(k)=>{if(k.pointerId!==r)return;let K=k.clientX-i,j=k.clientY-s;if(!g&&Math.hypot(K,j)>6){g=!0,T(),this.isDragging=!0,this.suppressNextClick=!0,e.classList.add("is-dragging");try{e.setPointerCapture?.(r)}catch{}}if(!g)return;if(x=K,S=j,w=!0,typeof requestAnimationFrame==="function"){if(d===null)d=requestAnimationFrame(()=>{if(d=null,y||this.destroyed)return;E()})}else E()},N=()=>{if(y)return;if(y=!0,T(),P(),g&&w)E();this.clearDragSession(),e.classList.remove("is-dragging");try{if(e.hasPointerCapture?.(r))e.releasePointerCapture?.(r)}catch{}if(g){if(this.savePosition(this.pos),this.rootEl){let k=this.rootEl.children.length||this.heads.size||1;this.applyRootPosition(this.rootEl,k)}this.clearSuppressClickTimer(),this.suppressClickTimer=setTimeout(()=>{this.suppressClickTimer=null,this.suppressNextClick=!1},350)}},v=n?.closest?.("[data-gg-chat-head]")?.getAttribute("data-chat-id")??null;if(t.pointerType==="touch"&&v&&this.heads.get(v)?.status==="completed")c=setTimeout(()=>{if(c=null,g||y||this.destroyed)return;if(this.heads.get(v)?.status!=="completed")return;this.suppressNextClick=!0,this.clearSuppressClickTimer(),this.suppressClickTimer=setTimeout(()=>{this.suppressClickTimer=null,this.suppressNextClick=!1},350),N(),this.dismissCompletedHead(v)},450);let L=(k)=>{if(k.pointerId!==r)return;N()},z=(k)=>{if(k.pointerId!==r)return;if(k.target!==e)return;N()},B=()=>{N()},I=(k)=>{if(g&&k.cancelable)k.preventDefault()},C=typeof window<"u"?window:document.defaultView;if(document.addEventListener("pointermove",D,!0),document.addEventListener("pointerup",L,!0),document.addEventListener("pointercancel",L,!0),t.pointerType==="touch")document.addEventListener("touchmove",I,{capture:!0,passive:!1});e.addEventListener("lostpointercapture",z),C?.addEventListener("blur",B),this.dragCleanup=()=>{if(T(),P(),document.removeEventListener("pointermove",D,!0),document.removeEventListener("pointerup",L,!0),document.removeEventListener("pointercancel",L,!0),t.pointerType==="touch")document.removeEventListener("touchmove",I,!0);e.removeEventListener("lostpointercapture",z),C?.removeEventListener("blur",B)}})}clearDragSession(){if(this.isDragging=!1,this.rootEl?.classList.remove("is-dragging"),this.dragCleanup){let e=this.dragCleanup;this.dragCleanup=null,e()}}clearSuppressClickTimer(){if(this.suppressClickTimer!==null)clearTimeout(this.suppressClickTimer),this.suppressClickTimer=null}ensureResizeListener(){if(this.resizeCleanup)return;let e=typeof window<"u"?window:typeof document<"u"?document.defaultView:null;if(!e)return;let t=null,n=()=>{if(this.destroyed||!this.rootEl)return;let i=this.rootEl.children.length||this.heads.size||1;this.applyRootPosition(this.rootEl,i,{avoidNative:!this.isDragging})},r=()=>{if(this.destroyed||!this.rootEl)return;if(typeof requestAnimationFrame==="function"){if(t!==null)return;t=requestAnimationFrame(()=>{t=null,n()})}else n()};e.addEventListener("resize",r),this.resizeCleanup=()=>{if(t!==null){if(typeof cancelAnimationFrame==="function")cancelAnimationFrame(t);t=null}e.removeEventListener("resize",r)}}clearResizeListener(){if(this.resizeCleanup){let e=this.resizeCleanup;this.resizeCleanup=null,e()}}applyRootPosition(e,t=this.heads.size||1,n={}){let r=n.viewport??this.getViewportSize(),{vw:i,vh:s}=r,{width:o,height:p}=this.getStackDimensions(t,s),a=this.clampCenterPos(this.pos,t,r),h=a.xPct/100*i,u=a.yPct/100*s;if(n.avoidNative!==!1){let c=n.nativeBox!==void 0?n.nativeBox:(()=>{let d=this.findNativeChatHeadsContainer();return d?this.resolveNativeBounds(d,i,s):null})();if(c){let d=12+o/2,x=i-12-o/2,S=12+p/2,w=s-12-p/2,T={left:h-o/2,top:u-p/2,right:h+o/2,bottom:u+p/2};if(Ei(T,c,8)){let P=c.bottom+8+p/2,E=c.top-8-p/2,D=c.left-8-o/2,N=c.right+8+o/2;if(P>=S&&P<=w)u=P;else if(E>=S&&E<=w)u=E;else if(D>=d&&D<=x)h=D;else if(N>=d&&N<=x)h=N}}}let g=Bt(h/i*100,0,100),y=Bt(u/s*100,0,100);e.style.left=`${g}%`,e.style.top=`${y}%`}getStorage(){try{return typeof localStorage<"u"?localStorage:typeof window<"u"?window.localStorage:null}catch{return null}}loadPosition(){try{let e=this.getStorage()?.getItem("gg:chatHeadsPos");if(!e)return{...On};let t=JSON.parse(e);if(Et(t)&&typeof t.xPct==="number"&&Number.isFinite(t.xPct)&&typeof t.yPct==="number"&&Number.isFinite(t.yPct))return{xPct:Bt(t.xPct),yPct:Bt(t.yPct)}}catch{}return{...On}}savePosition(e){try{this.getStorage()?.setItem("gg:chatHeadsPos",JSON.stringify(e))}catch{}}navigateToChat(e,t){try{let n=this.ctx.host?.surfaces;if(n&&typeof n.invoke==="function"){let r=n.invoke({kind:"route",id:"/chat/:chatId"},{chatId:e});if(Si(r)){Promise.resolve(r).then(()=>{t?.()},()=>{if(this.fallbackHistoryNavigate(e))t?.()});return}t?.();return}}catch{}if(this.fallbackHistoryNavigate(e))t?.()}fallbackHistoryNavigate(e){try{let t=typeof window<"u"?window:typeof document<"u"?document.defaultView:null;if(t?.history&&typeof t.history.pushState==="function"){t.history.pushState(null,"",`/chat/${encodeURIComponent(e)}`);let n=t.PopStateEvent??(typeof PopStateEvent<"u"?PopStateEvent:Event);return t.dispatchEvent(new n("popstate")),!0}}catch{}return!1}safeGetActiveChat(){try{return this.ctx.getActiveChat?.()??null}catch{return null}}safeGetActiveChatId(){return this.safeGetActiveChat()?.chatId??null}}function fe(e,t="1.85"){return`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}var Fn=fe('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),Vn='<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M4 10h16"/><path d="m10 4-2 6"/><path d="m16 4-2 6"/>',Un=fe('<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',"1.8"),lt={basic:fe('<line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="10" cy="18" r="2"/>',"1.8"),advanced:fe('<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',"1.8"),scene:fe(Vn,"1.8")},an='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',dt={guided_response:fe('<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/>'),guided_continue:fe('<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>'),guided_regenerate:Fn,guided_swipe:fe('<path d="m9 18 6-6-6-6"/>'),guided_impersonate:fe('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),guided_scene:fe(Vn),input_recovery:fe('<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>')},on={remove_last_continue:fe('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/>'),regenerate_last_continue:Fn},ln={history:fe('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>'),clear_history:fe('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>')},ct={drop_next_turn:fe('<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>'),drop_now:fe('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),pause:fe('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'),resume:fe('<polygon points="6 4 20 12 6 20 6 4"/>'),cancel:fe('<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>')};function ut(e,t=68){let n=Number.isFinite(t)?Math.max(4,Math.floor(t)):60,r=e.replace(/\s+/g," ").trim();if(r.length<=n)return r;return`${r.slice(0,n-1)}…`}function Kn(e,t){if(e.length===0)return null;if(t)return e.find((n)=>n.id===t)??e[0]??null;return e[0]??null}function jn(e){return e[0]?.text?` ("${e[0].text.replace(/\s+/g," ").trim().slice(0,48)}")`:""}function Ci(e){let t=vt(e.settings.toolbarPlacement),n=Pt(e.settings.buttonOrder),r=0;if(e.settings.actions.guided_response?.enabled)r|=1;if(e.settings.actions.guided_continue?.enabled)r|=2;if(e.settings.actions.guided_regenerate?.enabled)r|=4;if(e.settings.actions.guided_swipe?.enabled)r|=8;if(e.settings.actions.guided_impersonate?.enabled)r|=16;if(e.settings.inputRecovery.enabled)r|=32;if(e.settings.guidedScene?.enabled)r|=64;let s=Boolean(e.settings.inputRecovery.enabled)&&e.recovery.length>0;return{placement:t,order:n,enabledMask:r,hasActiveChat:Boolean(e.hasActiveChat),hasActiveRun:Boolean(e.activeRun),isBusy:Boolean(e.isBusy||e.activeRun),activeRunId:e.activeRun?.runId??null,activeRunActionId:e.activeRun?.actionId??null,armedSceneStatus:e.armedScene?.status??null,armedScenePacing:e.armedScene?.pacing??null,hasRecovery:s,latestRecoveryPreview:s?jn(e.recovery):""}}function Wn(e,t){if(e.placement!==t.placement||e.enabledMask!==t.enabledMask||e.hasActiveChat!==t.hasActiveChat||e.hasActiveRun!==t.hasActiveRun||e.isBusy!==t.isBusy||e.activeRunId!==t.activeRunId||e.activeRunActionId!==t.activeRunActionId||e.armedSceneStatus!==t.armedSceneStatus||e.armedScenePacing!==t.armedScenePacing||e.order.length!==t.order.length)return!1;for(let n=0;n<e.order.length;n+=1)if(e.order[n]!==t.order[n])return!1;return!0}function Ii(e,t){return Wn(e,t)&&e.hasRecovery===t.hasRecovery&&e.latestRecoveryPreview===t.latestRecoveryPreview}var dn=["gg-actions-host","gg-actions-host--row","is-before-native","is-right"],Ti=450,Ai=10,zn=150,$n=3000,Ri=0,ki=250;class cn{ctx;handlers;actionsMountRoot;toolbarMountRoot=null;toolbarEl;buttons=[];buttonPool=new Map;latestState=null;activeActionId=null;activeHoldCancel=null;suppressNextHoldClick=!1;suppressHoldClickActionId=null;suppressHoldClickUntil=0;clearSuppressHoldClickTimer=null;holdReleaseCleanup=null;postHoldCleanup=null;continueMenu=null;latestRecovery=[];lastRenderSignature=null;lastChatId=void 0;destroyed=!1;onKeyDown;onFocusIn;constructor(e,t){this.ctx=e;this.handlers=t;this.actionsMountRoot=e.ui.mount("chat_actions"),this.actionsMountRoot.classList.add("gg-actions-host"),this.toolbarEl=document.createElement("div"),this.toolbarEl.className="gg-toolbar",this.toolbarEl.setAttribute("role","toolbar"),this.toolbarEl.setAttribute("aria-label","Guided Generations actions"),this.onKeyDown=(n)=>{this.handleToolbarKeyDown(n)},this.onFocusIn=(n)=>{let r=n.target;if(!r||r.tagName!=="BUTTON"||r.disabled)return;let i=r.getAttribute("data-gg-action");if(i)this.activeActionId=i,this.applyRovingTabIndex()},this.toolbarEl.addEventListener("keydown",this.onKeyDown),this.toolbarEl.addEventListener("focusin",this.onFocusIn),this.actionsMountRoot.replaceChildren(this.toolbarEl)}render(e){if(this.destroyed)return;this.latestState=e;let t=e.chatId!==void 0&&this.lastChatId!==void 0&&e.chatId!==this.lastChatId;if(e.chatId!==void 0)this.lastChatId=e.chatId;let n=Ci(e),r=n.placement==="below_bar"?this.toolbarMountRoot:this.actionsMountRoot,i=r!==null&&this.toolbarEl.parentElement===r&&this.toolbarEl.childElementCount===this.buttons.length;if(this.lastRenderSignature!==null&&i&&Ii(this.lastRenderSignature,n)){if(this.latestRecovery=e.recovery,t)this.closeContinueMenu({restoreFocus:!1}),this.clearActiveHold();else if(this.continueMenu?.kind==="recovery")this.continueMenu.refreshRecovery?.();return}let s=!t&&this.continueMenu?.kind==="recovery"&&this.lastRenderSignature!==null&&i&&Wn(this.lastRenderSignature,n);if(!s)this.closeContinueMenu({restoreFocus:!1}),this.clearActiveHold();this.latestRecovery=e.recovery;let o=[];for(let c of n.order)if(c==="input_recovery"?Boolean(e.settings.inputRecovery.enabled):c==="guided_scene"?Boolean(e.settings.guidedScene?.enabled):Boolean(e.settings.actions[c]?.enabled))o.push(c);if(this.buttons.length===o.length&&this.toolbarEl.childElementCount===o.length&&this.buttons.every((c,d)=>c.getAttribute("data-gg-action")===o[d])){for(let c of o){let d=this.buttonPool.get(c);if(d)this.syncOptionButton(d,c,e)}if(this.applyRovingTabIndex(),this.applyPlacement(n.placement,o.length>0),this.lastRenderSignature=n,s)this.continueMenu?.refreshRecovery?.();return}if(s)this.closeContinueMenu({restoreFocus:!1}),this.clearActiveHold();let a=typeof document<"u"?document.activeElement:null,h=a&&this.toolbarEl.contains(a)?a.getAttribute?.("data-gg-action"):null,u=[];for(let c of o){let d=this.getOrCreateOptionButton(c);this.syncOptionButton(d,c,e),u.push(d.btn)}this.buttons=u,this.toolbarEl.replaceChildren(...u);let g=h?this.buttons.find((c)=>!c.disabled&&c.getAttribute("data-gg-action")===h):void 0;if(g&&h)this.activeActionId=h;this.applyRovingTabIndex();let y=u.length>0;if(this.applyPlacement(n.placement,y),this.lastRenderSignature=n,g)g.focus()}applyRovingTabIndex(){let e=this.buttons.filter((n)=>!n.disabled);if(e.length===0){for(let n of this.buttons)n.tabIndex=-1;return}let t=(this.activeActionId?e.find((n)=>n.getAttribute("data-gg-action")===this.activeActionId):void 0)??e[0];this.activeActionId=t.getAttribute("data-gg-action")??null;for(let n of this.buttons)n.tabIndex=n===t?0:-1}handleToolbarKeyDown(e){if(e.altKey||e.ctrlKey||e.metaKey)return;let t=e.key;if(t!=="ArrowRight"&&t!=="ArrowLeft"&&t!=="ArrowDown"&&t!=="ArrowUp"&&t!=="Home"&&t!=="End")return;let n=this.buttons.filter((p)=>!p.disabled);if(n.length===0)return;let r=typeof document<"u"?document.activeElement:null,i=n.findIndex((p)=>p===r);if(i===-1)i=n.findIndex((p)=>p.tabIndex===0);if(i===-1)i=0;let s=i;if(t==="ArrowRight"||t==="ArrowDown")s=(i+1)%n.length;else if(t==="ArrowLeft"||t==="ArrowUp")s=(i-1+n.length)%n.length;else if(t==="Home")s=0;else if(t==="End")s=n.length-1;let o=n[s];e.preventDefault(),this.activeActionId=o.getAttribute("data-gg-action")??null,this.applyRovingTabIndex(),o.focus()}getOrCreateOptionButton(e){let t=this.buttonPool.get(e);if(t)return t;let n=document.createElement("button");n.type="button",n.className="gg-btn",n.setAttribute("data-gg-action",e);let r={btn:n,iconKey:""};if(e==="input_recovery")r.iconKey="input_recovery",n.innerHTML=dt.input_recovery,this.attachRecoveryHoldHandlers(n);else if(e==="guided_scene")this.attachSceneHoldHandlers(n);else if(e==="guided_swipe")this.attachSwipeHoldHandlers(n);else if(e==="guided_continue")this.attachContinueHoldHandlers(n);else n.addEventListener("click",(i)=>{i.preventDefault(),i.stopPropagation();let s=this.latestState?.activeRun;if(s?.actionId===e)this.handlers.onAbortAction(s.runId);else this.handlers.onTriggerAction(e)});return this.buttonPool.set(e,r),r}syncOptionButton(e,t,n){if(t==="input_recovery"){this.syncRecoveryButton(e,n);return}if(t==="guided_scene"){this.syncSceneButton(e,n);return}this.syncActionButton(e,t,n)}syncSceneButton(e,t){let{btn:n}=e,r=t.activeRun?.actionId==="guided_scene",i=Boolean(t.activeRun)&&!r,s=Boolean(t.isBusy)&&!t.activeRun,o=i||s,p=t.armedScene??null,a=!r&&Boolean(p),h=a&&p?.status==="paused",u=this.continueMenu?.kind==="scene"&&this.continueMenu.anchorBtn===n;if(n.classList.toggle("is-running",r),n.classList.toggle("is-armed",a),n.classList.toggle("is-paused",h),n.classList.toggle("is-dimmed",o),n.disabled=o,r)n.setAttribute("aria-label",`Stop ${je.label}`),n.title=`Stop ${je.label}`,n.removeAttribute("aria-haspopup"),n.removeAttribute("aria-expanded"),n.removeAttribute("aria-keyshortcuts");else if(a){let y=p?.greetingLabel||(p?.greetingSource==="custom"?"Custom Scene":"Greeting"),c=h?`Guided Scene paused (${y})`:`Guided Scene steering (${y})`;n.setAttribute("aria-label",c),n.title=`${c} — click to open Guided Scene, hold for steering controls`,n.setAttribute("aria-haspopup","menu"),n.setAttribute("aria-expanded",u?"true":"false"),n.setAttribute("aria-keyshortcuts","Shift+F10 Alt+ArrowUp Control+Enter Meta+Enter")}else n.setAttribute("aria-label",je.label),n.title=je.tooltip,n.removeAttribute("aria-haspopup"),n.removeAttribute("aria-expanded"),n.removeAttribute("aria-keyshortcuts");let g=r?"stop":"guided_scene";if(e.iconKey!==g)e.iconKey=g,n.innerHTML=r?an:dt.guided_scene}syncActionButton(e,t,n){let{btn:r}=e,i=Me[t],s=n.activeRun?.actionId===t,o=Boolean(n.activeRun)&&!s,p=Boolean(n.isBusy)&&!n.activeRun,a=!n.hasActiveChat||o||p;if(r.classList.toggle("is-running",s),r.classList.toggle("is-dimmed",a),r.disabled=a,r.setAttribute("aria-label",s?`Stop ${i.label}`:i.label),t==="guided_swipe"&&!s)r.setAttribute("aria-keyshortcuts","Control+Enter Meta+Enter"),r.removeAttribute("aria-haspopup"),r.removeAttribute("aria-expanded"),r.title="Guided Swipe — click to swipe, hold (or Ctrl+Click) to swipe in background";else if(t==="guided_continue"&&!s)r.setAttribute("aria-haspopup","menu"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-keyshortcuts","Shift+F10 Alt+ArrowUp Control+Enter Meta+Enter"),r.title="Guided Continue — click to continue, hold for continue options";else r.removeAttribute("aria-keyshortcuts"),r.removeAttribute("aria-haspopup"),r.removeAttribute("aria-expanded"),r.title=s?`Stop ${i.label}`:i.tooltip;let h=s?"stop":t;if(e.iconKey!==h)e.iconKey=h,r.innerHTML=s?an:dt[t]}clearActiveHold(){if(this.activeHoldCancel){let e=this.activeHoldCancel;this.activeHoldCancel=null,e()}}clearPostHoldClickSuppression(){if(this.suppressNextHoldClick=!1,this.suppressHoldClickActionId=null,this.suppressHoldClickUntil=0,this.clearSuppressHoldClickTimer!==null)clearTimeout(this.clearSuppressHoldClickTimer),this.clearSuppressHoldClickTimer=null;if(this.holdReleaseCleanup){let e=this.holdReleaseCleanup;this.holdReleaseCleanup=null,e()}if(this.postHoldCleanup){let e=this.postHoldCleanup;this.postHoldCleanup=null,e()}}isHoldClickSuppressed(e){if(!this.suppressNextHoldClick)return!1;if(this.suppressHoldClickUntil>0&&Date.now()>this.suppressHoldClickUntil)return this.clearPostHoldClickSuppression(),!1;if(e&&this.suppressHoldClickActionId!==null){if(e.getAttribute("data-gg-action")!==this.suppressHoldClickActionId)return!1}return!0}armPostHoldClickSuppression(e,t){if(this.clearPostHoldClickSuppression(),this.suppressNextHoldClick=!0,this.suppressHoldClickActionId=e.getAttribute("data-gg-action"),this.suppressHoldClickUntil=Date.now()+$n,this.postHoldCleanup=t??null,typeof document>"u")return;let n=typeof window<"u"?window:document.defaultView,r=()=>{if(document.removeEventListener("pointerup",o,!0),document.removeEventListener("pointercancel",o,!0),document.removeEventListener("visibilitychange",s),n?.removeEventListener("blur",i),this.holdReleaseCleanup===r)this.holdReleaseCleanup=null},i=()=>{this.clearPostHoldClickSuppression()},s=()=>{if(document.visibilityState==="hidden")this.clearPostHoldClickSuppression()},o=(p)=>{if(r(),this.clearSuppressHoldClickTimer!==null)clearTimeout(this.clearSuppressHoldClickTimer);let a=p.type==="pointercancel"||p.pointerType==="mouse"?Ri:ki;this.suppressHoldClickUntil=Date.now()+a,this.clearSuppressHoldClickTimer=setTimeout(()=>{this.clearSuppressHoldClickTimer=null,this.clearPostHoldClickSuppression()},a)};this.holdReleaseCleanup=r,document.addEventListener("pointerup",o,!0),document.addEventListener("pointercancel",o,!0),document.addEventListener("visibilitychange",s),n?.addEventListener("blur",i),this.clearSuppressHoldClickTimer=setTimeout(()=>{this.clearSuppressHoldClickTimer=null,this.clearPostHoldClickSuppression()},$n)}attachLongPressHandlers(e,t,n){let r={timer:void 0,x:0,y:0,fired:!1},i=typeof document<"u"?document:null,s=typeof window<"u"?window:i?.defaultView??null,o=!1,p=()=>{if(!o)return;o=!1,s?.removeEventListener("blur",h),i?.removeEventListener("visibilitychange",h)},a=()=>{if(o)return;o=!0,s?.addEventListener("blur",h),i?.addEventListener("visibilitychange",h)},h=()=>{if(p(),r.timer!==void 0)clearTimeout(r.timer),r.timer=void 0;if(e.classList.remove("is-holding"),this.activeHoldCancel===h)this.activeHoldCancel=null};e.addEventListener("pointerdown",(u)=>{if(e.disabled||this.latestState?.activeRun||this.latestState?.isBusy)return;if(n.canHold&&!n.canHold())return;if(!u.isPrimary)return;if(u.pointerType==="mouse"&&u.button!==0)return;this.clearActiveHold(),this.clearPostHoldClickSuppression(),h(),r.fired=!1,r.x=u.clientX,r.y=u.clientY,e.classList.add("is-holding"),this.activeHoldCancel=h,a(),r.timer=setTimeout(()=>{if(r.timer=void 0,p(),e.classList.remove("is-holding"),this.activeHoldCancel===h)this.activeHoldCancel=null;if(n.canHold&&!n.canHold())return;r.fired=!0,this.armPostHoldClickSuppression(e,()=>{r.fired=!1}),n.onHold()},Ti)}),e.addEventListener("pointermove",(u)=>{if(r.timer===void 0)return;let g=u.clientX-r.x,y=u.clientY-r.y;if(Math.hypot(g,y)>Ai)h()}),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("pointerleave",(u)=>{if(u.pointerType==="touch")return;h()}),e.addEventListener("contextmenu",(u)=>{if(r.timer!==void 0||r.fired||this.isHoldClickSuppressed(e))u.preventDefault(),u.stopPropagation()}),e.addEventListener("click",(u)=>{if(r.fired||this.isHoldClickSuppressed(e)){r.fired=!1,this.clearPostHoldClickSuppression(),u.preventDefault(),u.stopPropagation();return}u.preventDefault(),u.stopPropagation();let g=this.latestState?.activeRun;if(t!=="input_recovery"&&g?.actionId===t)this.handlers.onAbortAction(g.runId);else n.onClick(u)}),e.addEventListener("keydown",(u)=>{if(e.disabled||this.latestState?.activeRun||this.latestState?.isBusy)return;if(n.onShortcutKeyDown(u))u.preventDefault(),u.stopPropagation()})}attachSceneHoldHandlers(e){let t=()=>Boolean(this.latestState?.armedScene);this.attachLongPressHandlers(e,"guided_scene",{canHold:t,onClick:(n)=>{if(this.continueMenu!==null&&this.continueMenu.anchorBtn===e){this.closeContinueMenu({restoreFocus:!0});return}if(this.closeContinueMenu({restoreFocus:!1}),(n.ctrlKey||n.metaKey)&&t()){this.openSceneMenu(e);return}this.handlers.onToggleSceneDrawer?.()},onHold:()=>{if(t())this.openSceneMenu(e)},onShortcutKeyDown:(n)=>{if(!t())return!1;if(n.shiftKey&&n.key==="F10"||n.altKey&&n.key==="ArrowUp"||(n.ctrlKey||n.metaKey)&&n.key==="Enter")return this.openSceneMenu(e),!0;return!1}})}openSceneMenu(e){if(this.destroyed||typeof document>"u"||!document.body)return;let t=this.latestState?.armedScene;if(!t)return;this.closeContinueMenu({restoreFocus:!1});let n=t.status==="paused",r=document.createElement("div");r.className="gg-dropup-menu",r.setAttribute("role","menu"),r.setAttribute("aria-label","Guided Scene steering controls");let i=!n&&t.pacing==="next_turn",s=[{id:"drop_next_turn",label:"Drop Next Turn",icon:ct.drop_next_turn,danger:!1,disabled:i,onSelect:()=>this.handlers.onSceneDropNextTurn?.()},{id:"drop_now",label:"Drop Now",icon:ct.drop_now,danger:!1,disabled:!1,onSelect:()=>this.handlers.onSceneDropNow?.()},{id:"toggle_pause",label:n?"Resume Steering":"Pause Steering",icon:n?ct.resume:ct.pause,danger:!1,disabled:!1,onSelect:()=>this.handlers.onSceneTogglePause?.()},{id:"cancel_steering",label:"Cancel Steering",icon:ct.cancel,danger:!0,disabled:!1,onSelect:()=>this.handlers.onSceneCancelSteering?.()}],o=[];for(let h of s){let u=document.createElement("button");if(u.type="button",u.className=`gg-dropup-item${h.danger?" is-danger":""}`,u.setAttribute("role","menuitem"),u.setAttribute("data-gg-menu-action",h.id),u.disabled=h.disabled,h.disabled)u.setAttribute("aria-disabled","true");u.tabIndex=-1,u.innerHTML=`${h.icon}<span>${h.label}</span>`,u.addEventListener("click",(g)=>{if(u.disabled)return;g.preventDefault(),g.stopPropagation(),this.closeContinueMenu({restoreFocus:!1}),h.onSelect()}),o.push(u),r.append(u)}document.body.append(r),e.setAttribute("aria-expanded","true");let p=this.positionContinueMenu(r,e),a=this.attachDropupMenuLifecycle({menuEl:r,anchorBtn:e,items:o,initialAnchorRect:p});this.continueMenu={kind:"scene",menuEl:r,anchorBtn:e,items:o,cleanup:a},(o.find((h)=>!h.disabled)??o[0])?.focus()}attachSwipeHoldHandlers(e){this.attachLongPressHandlers(e,"guided_swipe",{onClick:(t)=>{this.handlers.onTriggerAction("guided_swipe",{backgroundSwipe:Boolean(t.ctrlKey||t.metaKey)})},onHold:()=>{this.handlers.onTriggerAction("guided_swipe",{backgroundSwipe:!0})},onShortcutKeyDown:(t)=>{if((t.ctrlKey||t.metaKey)&&(t.key==="Enter"||t.key===" "))return this.handlers.onTriggerAction("guided_swipe",{backgroundSwipe:!0}),!0;return!1}})}attachContinueHoldHandlers(e){this.attachLongPressHandlers(e,"guided_continue",{onClick:(t)=>{if(this.continueMenu!==null&&this.continueMenu.anchorBtn===e){this.closeContinueMenu({restoreFocus:!0});return}if(this.closeContinueMenu({restoreFocus:!1}),t.ctrlKey||t.metaKey){this.openContinueMenu(e);return}this.handlers.onTriggerAction("guided_continue")},onHold:()=>{this.openContinueMenu(e)},onShortcutKeyDown:(t)=>{if(t.shiftKey&&t.key==="F10"||t.altKey&&t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&t.key==="Enter")return this.openContinueMenu(e),!0;return!1}})}openContinueMenu(e){if(this.destroyed||typeof document>"u"||!document.body)return;this.closeContinueMenu({restoreFocus:!1});let t=document.createElement("div");t.className="gg-dropup-menu",t.setAttribute("role","menu"),t.setAttribute("aria-label","Guided Continue options");let n=[{id:"remove_last_continue",label:"Remove the last continue",icon:on.remove_last_continue,onSelect:()=>this.handlers.onRemoveLastContinue()},{id:"regenerate_last_continue",label:"Regenerate last continue",icon:on.regenerate_last_continue,onSelect:()=>this.handlers.onRegenerateLastContinue()}],r=[];for(let o of n){let p=document.createElement("button");p.type="button",p.className="gg-dropup-item",p.setAttribute("role","menuitem"),p.setAttribute("data-gg-menu-action",o.id),p.tabIndex=-1,p.innerHTML=`${o.icon}<span>${o.label}</span>`,p.addEventListener("click",(a)=>{a.preventDefault(),a.stopPropagation(),this.closeContinueMenu({restoreFocus:!1}),o.onSelect()}),r.push(p),t.append(p)}document.body.append(t),e.setAttribute("aria-expanded","true");let i=this.positionContinueMenu(t,e),s=this.attachDropupMenuLifecycle({menuEl:t,anchorBtn:e,items:r,initialAnchorRect:i});this.continueMenu={kind:"continue",menuEl:t,anchorBtn:e,items:r,cleanup:s},r[0]?.focus()}attachDropupMenuLifecycle(e){let{menuEl:t,anchorBtn:n,items:r,initialAnchorRect:i,onBackKey:s}=e,o=Date.now(),p=(_)=>{let v=r.filter((z)=>!z.disabled),L=v.indexOf(document.activeElement);if(_.key==="ArrowDown"){if(_.preventDefault(),_.stopPropagation(),v.length===0)return;let z=L===-1?0:(L+1)%v.length;v[z]?.focus()}else if(_.key==="ArrowUp"){if(_.preventDefault(),_.stopPropagation(),v.length===0)return;let z=L<=0?v.length-1:L-1;v[z]?.focus()}else if(_.key==="Home")_.preventDefault(),_.stopPropagation(),v[0]?.focus();else if(_.key==="End")_.preventDefault(),_.stopPropagation(),v[v.length-1]?.focus();else if(s&&(_.key==="ArrowLeft"||_.key==="Backspace")&&s())_.preventDefault(),_.stopPropagation();else if(_.key==="Escape"||_.key==="Tab")_.preventDefault(),_.stopPropagation(),this.closeContinueMenu({restoreFocus:!0})},a=(_)=>{if(_.key==="Escape")_.preventDefault(),_.stopPropagation(),this.closeContinueMenu({restoreFocus:!0})},h=(_)=>{if(Date.now()-o<zn)return;let v=_.target;if(v&&(t.contains(v)||v===n||n.contains(v)))return;this.closeContinueMenu({restoreFocus:!1})},u=(_)=>{if(this.isHoldClickSuppressed(n))return;if(Date.now()-o<zn)return;let v=_.target;if(v&&(t.contains(v)||v===n||n.contains(v)))return;this.closeContinueMenu({restoreFocus:!1})},g=typeof window<"u"?window:document.defaultView,y=g?.visualViewport??null,c=g?.innerWidth,d=g?.innerHeight,x=i,S=null,w=()=>{if(!n.isConnected)return!0;let _=n.getBoundingClientRect();return Math.abs(_.left-x.left)>0.5||Math.abs(_.top-x.top)>0.5||Math.abs(_.right-x.right)>0.5||Math.abs(_.bottom-x.bottom)>0.5},T=()=>{if(typeof requestAnimationFrame==="function"){if(S!==null)return;S=requestAnimationFrame(()=>{if(S=null,this.destroyed||!n.isConnected||n.disabled||!t.isConnected)return;x=this.positionContinueMenu(t,n)})}else x=this.positionContinueMenu(t,n)},P=(_)=>{if(!n.isConnected||n.disabled||!t.isConnected){this.closeContinueMenu({restoreFocus:!1});return}let v=g?.innerWidth,L=g?.innerHeight,z=v!==c||L!==d;if(c=v,d=L,!_&&!y&&!z){this.closeContinueMenu({restoreFocus:!1});return}T()},E=()=>{P(!1)},D=()=>{P(!0)},N=(_)=>{let v=_.target;if(v&&typeof v.nodeType==="number"&&t.contains(v))return;let L=v===null||v===document||v===g||v===document.documentElement||v===document.body,z=v!==null&&typeof v.contains==="function"&&v.contains(n);if(!L&&!z&&!w())return;this.closeContinueMenu({restoreFocus:!1})};return t.addEventListener("keydown",p),document.addEventListener("keydown",a,!0),document.addEventListener("pointerdown",h,!0),document.addEventListener("click",u,!0),document.addEventListener("scroll",N,{capture:!0,passive:!0}),g?.addEventListener("resize",E),y?.addEventListener("resize",D),()=>{if(S!==null){if(typeof cancelAnimationFrame==="function")cancelAnimationFrame(S);S=null}t.removeEventListener("keydown",p),document.removeEventListener("keydown",a,!0),document.removeEventListener("pointerdown",h,!0),document.removeEventListener("click",u,!0),document.removeEventListener("scroll",N,{capture:!0}),g?.removeEventListener("resize",E),y?.removeEventListener("resize",D),t.remove()}}positionContinueMenu(e,t){let n=e.querySelector(".gg-dropup-history-list"),r=n?e.querySelector(".gg-dropup-header"):null;if(e.style.maxHeight)e.style.maxHeight="";if(e.style.overflowY)e.style.overflowY="";if(n&&n.style.maxHeight)n.style.maxHeight="";let i=t.getBoundingClientRect(),s=typeof window<"u"?window:document.defaultView,o=typeof getComputedStyle==="function"?getComputedStyle:s?.getComputedStyle?.bind(s),p=o&&document.body?o(document.body):null,a=p?parseFloat(p.zoom):NaN,h=p&&typeof p.getPropertyValue==="function"?parseFloat(p.getPropertyValue("scale")):NaN,u=p&&typeof p.getPropertyValue==="function"?parseFloat(p.getPropertyValue("--lumiverse-ui-scale")):NaN,g=Number.isFinite(a)&&a>0&&a!==1?a:Number.isFinite(h)&&h>0&&h!==1?h:Number.isFinite(u)&&u>0&&u!==1?u:1,y=s&&typeof s.innerWidth==="number"?s.innerWidth:document.documentElement?.clientWidth||1024,c=s&&typeof s.innerHeight==="number"?s.innerHeight:document.documentElement?.clientHeight||768,d=s?.visualViewport,x=d&&typeof d.width==="number"&&Number.isFinite(d.width)&&d.width>0&&d.width<y?d.width:y,S=d&&typeof d.height==="number"&&Number.isFinite(d.height)&&d.height>0&&d.height<c?d.height:c,{offsetWidth:w,offsetHeight:T}=e,P=n?n.offsetHeight:0,E=r?r.offsetHeight:0,D=w*g,N=T*g,_=6,v=8,L=Math.max(v,x-D-v),z=Math.max(v,Math.min(i.left,L)),B=i.top,I=S-i.bottom,C=N+_*g+v,k=B<C&&I>B,K="",j="",ae;if(k){let he=Math.max(v/g,i.bottom/g+_);K=`${he}px`,ae=Math.max(0,S-he*g-v)}else j=`${(S-i.top)/g+_}px`,ae=Math.max(0,B-_*g-v);let q=Math.max(0,Math.floor(ae/g)),pe=null;if(n){let he=P>0&&T>=P?T-P:(E||32)+12;pe=Math.min(220,Math.max(0,q-he))}if(e.style.left=`${z/g}px`,e.style.top=K,e.style.bottom=j,e.style.maxHeight=`${q}px`,e.style.overflowY="auto",n&&pe!==null)n.style.maxHeight=`${pe}px`;return i}closeContinueMenu(e){let t=this.continueMenu;if(!t)return;if(this.continueMenu=null,t.anchorBtn.setAttribute("aria-expanded","false"),t.cleanup(),e.restoreFocus&&t.anchorBtn.isConnected&&!t.anchorBtn.disabled)t.anchorBtn.focus()}syncRecoveryButton(e,t){let{btn:n}=e,r=t.recovery.length>0,i=Boolean(t.activeRun||t.isBusy),s=jn(t.recovery),o=this.continueMenu?.kind==="recovery"&&this.continueMenu.anchorBtn===n;if(n.classList.toggle("is-dimmed",i),n.disabled=i,n.setAttribute("aria-label",r?"Restore last input":"Clear current input"),!i)n.setAttribute("aria-haspopup","menu"),n.setAttribute("aria-expanded",o?"true":"false"),n.setAttribute("aria-keyshortcuts","Shift+F10 Alt+ArrowUp Control+Enter Meta+Enter");else n.removeAttribute("aria-haspopup"),n.removeAttribute("aria-expanded"),n.removeAttribute("aria-keyshortcuts");n.title=r?`Restore last cleared input${s}`:"Input Recovery — clear current input"}attachRecoveryHoldHandlers(e){this.attachLongPressHandlers(e,"input_recovery",{onClick:(t)=>{if(this.continueMenu!==null&&this.continueMenu.anchorBtn===e){this.closeContinueMenu({restoreFocus:!0});return}if(this.closeContinueMenu({restoreFocus:!1}),t.ctrlKey||t.metaKey){this.openRecoveryMenu(e);return}this.handlers.onRestoreLatest()},onHold:()=>{this.openRecoveryMenu(e)},onShortcutKeyDown:(t)=>{if(t.shiftKey&&t.key==="F10"||t.altKey&&t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&t.key==="Enter")return this.openRecoveryMenu(e),!0;return!1}})}openRecoveryMenu(e){if(this.destroyed||typeof document>"u"||!document.body)return;this.closeContinueMenu({restoreFocus:!1});let t=document.createElement("div");t.className="gg-dropup-menu",t.setAttribute("role","menu"),t.setAttribute("aria-label","Input Recovery options");let n=[],r=!1,i=()=>this.latestRecovery.map((y)=>({id:y.id,text:y.text,actionId:y.actionId})),s=i(),o=()=>{if(s.length!==this.latestRecovery.length)return!0;for(let y=0;y<s.length;y+=1){let c=s[y],d=this.latestRecovery[y];if(c.id!==d.id||c.text!==d.text||c.actionId!==d.actionId)return!0}return!1},p=(y=!0)=>{r=!1,s=i(),n.length=0,t.replaceChildren(),t.setAttribute("aria-label","Input Recovery options");let c=this.latestRecovery.length===0,d=[{id:"history",label:"History",icon:ln.history,disabled:!1,onSelect:()=>{a()}},{id:"clear_history",label:"Clear History",icon:ln.clear_history,disabled:c,onSelect:()=>{if(this.latestRecovery.length===0)return;this.closeContinueMenu({restoreFocus:!1}),this.handlers.onClearRecovery?.()}}];for(let x of d){let S=document.createElement("button");if(S.type="button",S.className="gg-dropup-item",S.setAttribute("role","menuitem"),S.setAttribute("data-gg-menu-action",x.id),S.tabIndex=-1,x.disabled)S.disabled=!0,S.setAttribute("aria-disabled","true"),S.style.opacity="0.45",S.style.cursor="not-allowed";S.innerHTML=`${x.icon}<span>${x.label}</span>`,S.addEventListener("click",(w)=>{if(w.preventDefault(),w.stopPropagation(),x.disabled)return;x.onSelect()}),n.push(S),t.append(S)}if(t.isConnected){if(this.positionContinueMenu(t,e),y)n[0]?.focus()}},a=(y=!0)=>{r=!0,s=i(),n.length=0,t.replaceChildren(),t.setAttribute("aria-label","Input Recovery History");let c=document.createElement("div");c.className="gg-dropup-header",c.style.flexShrink="0";let d=document.createElement("button");d.type="button",d.className="gg-dropup-back",d.setAttribute("data-gg-menu-action","back"),d.setAttribute("aria-label","Back to Input Recovery options"),d.setAttribute("aria-keyshortcuts","ArrowLeft Backspace"),d.tabIndex=-1,d.textContent="← Back",d.addEventListener("click",(w)=>{w.preventDefault(),w.stopPropagation(),p()});let x=document.createElement("span");x.className="gg-dropup-title",x.textContent=`History (${this.latestRecovery.length})`,c.append(d,x),t.append(c),n.push(d);let S=document.createElement("div");if(S.className="gg-dropup-history-list",S.style.minHeight="0",this.latestRecovery.length===0){let w=document.createElement("div");w.className="gg-dropup-empty",w.setAttribute("role","status"),w.textContent="No saved inputs yet.",S.append(w),t.append(S)}else{for(let w of this.latestRecovery){let T=Me[w.actionId]?.label??w.actionId,P=ut(w.text,56),E=document.createElement("button");E.type="button",E.className="gg-dropup-item gg-dropup-history-item",E.setAttribute("role","menuitem"),E.setAttribute("data-gg-menu-action","restore_recovery_entry"),E.setAttribute("data-gg-recovery-id",w.id),E.setAttribute("aria-label",`Restore ${T} draft: ${ut(w.text,40)}`),E.title=w.text,E.tabIndex=-1;let D=document.createElement("span");D.className="gg-dropup-history-tag",D.textContent=T;let N=document.createElement("span");N.className="gg-dropup-history-snippet",N.textContent=P,E.append(D,N),E.addEventListener("click",(_)=>{if(_.preventDefault(),_.stopPropagation(),this.closeContinueMenu({restoreFocus:!1}),this.handlers.onRestoreEntry)this.handlers.onRestoreEntry(w);else this.handlers.onRestoreLatest()}),n.push(E),S.append(E)}t.append(S)}if(t.isConnected){if(this.positionContinueMenu(t,e),y)(this.latestRecovery.length>0?n[1]??n[0]:n[0])?.focus()}},h=()=>{if(!o())return;let y=typeof document<"u"?document.activeElement:null,c=Boolean(y&&t.contains(y)),d=c?y.getAttribute?.("data-gg-recovery-id"):null,x=c?y.getAttribute?.("data-gg-menu-action"):null;if(r)a(!1);else p(!1);if(c)((d?n.find((w)=>!w.disabled&&w.getAttribute("data-gg-recovery-id")===d):void 0)??(x?n.find((w)=>!w.disabled&&w.getAttribute("data-gg-menu-action")===x):void 0)??n.find((w)=>!w.disabled))?.focus()};p(),document.body.append(t),e.setAttribute("aria-expanded","true");let u=this.positionContinueMenu(t,e),g=this.attachDropupMenuLifecycle({menuEl:t,anchorBtn:e,items:n,initialAnchorRect:u,onBackKey:()=>{if(!r)return!1;return p(),!0}});this.continueMenu={kind:"recovery",menuEl:t,anchorBtn:e,items:n,cleanup:g,refreshRecovery:h},n[0]?.focus()}applyPlacement(e,t){if(this.toolbarEl.style.display=t?"inline-flex":"none",e==="below_bar"){if(!this.toolbarMountRoot)this.toolbarMountRoot=this.ctx.ui.mount("chat_toolbar");if(this.resetHostElement(this.actionsMountRoot,!0),this.toolbarMountRoot.classList.remove(...dn),this.toolbarMountRoot.classList.add("gg-actions-host--row"),this.toolbarMountRoot.style.display=t?"flex":"none",this.toolbarEl.parentElement!==this.toolbarMountRoot)this.toolbarMountRoot.replaceChildren(this.toolbarEl);return}if(this.toolbarMountRoot)this.resetHostElement(this.toolbarMountRoot,!0);if(this.actionsMountRoot.classList.remove(...dn),this.actionsMountRoot.classList.add("gg-actions-host"),e==="before_native")this.actionsMountRoot.classList.add("is-before-native");else if(e==="right")this.actionsMountRoot.classList.add("is-right");if(this.actionsMountRoot.style.display=t?"inline-flex":"none",this.toolbarEl.parentElement!==this.actionsMountRoot)this.actionsMountRoot.replaceChildren(this.toolbarEl)}resetHostElement(e,t){if(e.classList.remove(...dn),e.style.display="none",t)e.replaceChildren()}destroy(){if(this.destroyed)return;if(this.destroyed=!0,this.closeContinueMenu({restoreFocus:!1}),this.clearActiveHold(),this.clearPostHoldClickSuppression(),this.toolbarEl.removeEventListener("keydown",this.onKeyDown),this.toolbarEl.removeEventListener("focusin",this.onFocusIn),this.buttons=[],this.buttonPool.clear(),this.latestState=null,this.activeActionId=null,this.lastRenderSignature=null,this.lastChatId=void 0,this.toolbarEl.replaceChildren(),this.resetHostElement(this.actionsMountRoot,!0),this.toolbarMountRoot)this.resetHostElement(this.toolbarMountRoot,!0)}}var Xn=[0,50,150];function Ie(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)}function Mi(e){if(!Ie(e)||typeof e.id!=="string")return null;let t={id:e.id};if(typeof e.chat_id==="string")t.chat_id=e.chat_id;if(typeof e.swipe_id==="number")t.swipe_id=e.swipe_id;if(Ie(e.extra))t.extra=e.extra;return t}function _i(e,t,n){return Boolean(e&&e.id===n&&(typeof e.chat_id!=="string"||e.chat_id===t)&&typeof e.swipe_id==="number"&&Ie(e.extra)&&Object.keys(e.extra).length>0)}function qn(e){let t=Array.isArray(e)?e:Ie(e)&&Array.isArray(e.data)?e.data:Ie(e)&&Array.isArray(e.items)?e.items:[],n=[];for(let r of t)if(Ie(r)&&typeof r.id==="string")n.push(r);return n}function Yn(e,t,n){if(t>=n)return!0;if(Ie(e)&&typeof e.total==="number"&&e.total>t)return!0;return!1}function Li(e){let n=(e instanceof Error?e.message:typeof e==="string"?e:"").toUpperCase();return n.includes("PERMISSION_DENIED")||n.includes("SPINDLE_FRONTEND_INACTIVE")||n.includes("STALE_GENERATION")||n.includes("NOT FOUND")||n.includes("404")||n.includes("403")||n.includes("401")}class un{ctx;pending=new Map;scheduledKeys=new Set;inFlightByMessage=new Map;inFlightTailReads=new Map;retryTimers=new Map;nextRevision=0;destroyed=!1;constructor(e){this.ctx=e}makeKey(e,t,n){return`${e}:${t}:${n}`}setPendingEntry(e,t){if(this.pending.has(e))this.pending.delete(e);else if(this.pending.size>=100){let n=this.pending.keys().next().value;if(n!==void 0)this.pending.delete(n),this.scheduledKeys.delete(n),this.clearRetryTimer(n)}this.pending.set(e,t)}handleMetricsEvent(e){if(this.destroyed)return;if(typeof e.chatId!=="string"||!e.chatId||typeof e.messageId!=="string"||!e.messageId||typeof e.swipeId!=="number"||!Number.isInteger(e.swipeId)||e.swipeId<0)return;if(e.tokenCount===void 0&&e.generationMetrics===void 0)return;let t=this.makeKey(e.chatId,e.messageId,e.swipeId),n=this.pending.get(t),r={key:t,chatId:e.chatId,messageId:e.messageId,swipeId:e.swipeId,tokenCount:e.tokenCount!==void 0?e.tokenCount:n?.tokenCount,generationMetrics:e.generationMetrics!==void 0?e.generationMetrics:n?.generationMetrics,lastKnownSwipeId:n?.lastKnownSwipeId,pendingFallback:n?.pendingFallback??null,revision:++this.nextRevision,attempts:0};this.setPendingEntry(t,r),this.clearRetryTimer(t),this.enqueueFlush(t)}onMessageEvent(e){if(this.destroyed||this.pending.size===0)return;let t=Ie(e)?e:null,n=t&&Ie(t.message)?t.message:null,r=typeof n?.id==="string"?n.id:typeof t?.messageId==="string"?t.messageId:null;if(!r)return;let i=typeof t?.chatId==="string"?t.chatId:typeof n?.chat_id==="string"?n.chat_id:null,s=typeof t?.action==="string"?t.action:null,o=s==="deleted"&&typeof t?.swipeId==="number"?t.swipeId:null,p=typeof n?.swipe_id==="number"?n.swipe_id:s!=="deleted"&&typeof t?.swipeId==="number"?t.swipeId:void 0,a=Mi(n);if(o!==null){let h=[];for(let[u,g]of[...this.pending.entries()]){if(g.messageId!==r)continue;if(i&&g.chatId!==i)continue;if(g.swipeId===o)this.pending.delete(u),this.scheduledKeys.delete(u),this.clearRetryTimer(u);else if(g.swipeId>o){this.pending.delete(u),this.scheduledKeys.delete(u),this.clearRetryTimer(u);let y=g.swipeId-1;h.push({...g,swipeId:y,lastKnownSwipeId:void 0,pendingFallback:null,key:this.makeKey(g.chatId,g.messageId,y),revision:++this.nextRevision})}}for(let u of h){let g=this.pending.get(u.key);if(!g||u.revision>g.revision)this.scheduledKeys.delete(u.key),this.clearRetryTimer(u.key),this.setPendingEntry(u.key,u)}}for(let[h,u]of[...this.pending.entries()]){if(u.messageId!==r)continue;if(i&&u.chatId!==i)continue;if(p!==void 0&&p!==u.swipeId){u.lastKnownSwipeId=p,u.pendingFallback=null;continue}if(p===u.swipeId)u.lastKnownSwipeId=p;u.attempts=0,this.enqueueFlush(h,a)}}onChatChanged(e){if(this.destroyed||this.pending.size===0)return;let t=typeof e==="string"&&e.length>0?e:this.safeGetActiveChatId();if(!t)return;for(let[n,r]of[...this.pending.entries()]){if(r.chatId!==t)continue;if(r.lastKnownSwipeId!==void 0&&r.lastKnownSwipeId!==r.swipeId)continue;r.attempts=0,this.enqueueFlush(n)}}onChatDeleted(e){if(this.destroyed||!e||this.pending.size===0)return;for(let[t,n]of[...this.pending.entries()]){if(n.chatId!==e)continue;this.pending.delete(t),this.scheduledKeys.delete(t),this.clearRetryTimer(t)}}onMessageDeleted(e){if(this.destroyed||this.pending.size===0)return;let t=Ie(e)?e:null,n=t&&Ie(t.message)?t.message:null,r=typeof n?.id==="string"?n.id:typeof t?.messageId==="string"?t.messageId:typeof t?.id==="string"?t.id:null;if(!r)return;let i=typeof t?.chatId==="string"?t.chatId:typeof t?.chat_id==="string"?t.chat_id:typeof n?.chat_id==="string"?n.chat_id:null;for(let[s,o]of[...this.pending.entries()]){if(o.messageId!==r)continue;if(i&&o.chatId!==i)continue;this.pending.delete(s),this.scheduledKeys.delete(s),this.clearRetryTimer(s)}}destroy(){if(this.destroyed)return;this.destroyed=!0,this.pending.clear(),this.scheduledKeys.clear(),this.inFlightByMessage.clear(),this.inFlightTailReads.clear();for(let e of this.retryTimers.values())clearTimeout(e);this.retryTimers.clear()}enqueueFlush(e,t=null){if(this.destroyed)return;let n=this.pending.get(e);if(!n)return;if(t!==null)n.pendingFallback=t;if(this.scheduledKeys.has(e))return;this.scheduledKeys.add(e);let r=`${n.chatId}:${n.messageId}`,s=(this.inFlightByMessage.get(r)??Promise.resolve()).catch(()=>{return}).then(async()=>{if(this.scheduledKeys.delete(e),this.destroyed)return;await this.flushKey(e,t)}).catch(()=>{return}).finally(()=>{if(this.inFlightByMessage.get(r)===s)this.inFlightByMessage.delete(r)});this.inFlightByMessage.set(r,s)}fetchTailPage(e,t,n){let r=`${t}:${n}`,i=this.inFlightTailReads.get(r);if(i)return i;let s;try{s=Promise.resolve(e(t,{limit:n,tail:!0}))}catch(p){return Promise.reject(p)}let o=s.finally(()=>{if(this.inFlightTailReads.get(r)===o)this.inFlightTailReads.delete(r)});return this.inFlightTailReads.set(r,o),o}async flushKey(e,t){if(this.destroyed)return;let n=this.pending.get(e);if(!n)return;let r=n.pendingFallback??t;n.pendingFallback=null;let i={...n},s=this.resolveUpdateMessage();if(!s){this.deleteIfSameRevision(e,i.revision);return}let o=null;if(_i(r,i.chatId,i.messageId))o=r;let p=o?null:this.resolveGetSingleMessage(),a=o?null:this.resolveGetMessages();if(!o&&p)try{let g=await p(i.messageId);if(this.destroyed)return;if(Ie(g)&&typeof g.id==="string"&&g.id===i.messageId&&(typeof g.chat_id!=="string"||g.chat_id===i.chatId))o=g}catch(g){if(this.destroyed)return;if(!a){this.handleFlushFailure(e,i,g);return}}if(!o&&a){let g;try{g=await this.fetchTailPage(a,i.chatId,50)}catch(c){if(this.destroyed)return;this.handleFlushFailure(e,i,c);return}if(this.destroyed)return;let y=qn(g);if(o=y.find((c)=>c.id===i.messageId)??null,!o){if(!Yn(g,y.length,50)){this.deleteIfSameRevision(e,i.revision);return}try{let d=await this.fetchTailPage(a,i.chatId,200);if(this.destroyed)return;let x=qn(d);if(o=x.find((S)=>S.id===i.messageId)??null,!o&&!Yn(d,x.length,200)){this.deleteIfSameRevision(e,i.revision);return}}catch(d){if(this.destroyed)return;this.handleFlushFailure(e,i,d);return}if(!o)return}}else if(!o&&r&&r.id===i.messageId&&(typeof r.chat_id!=="string"||r.chat_id===i.chatId))o=r;if(!o)return;let h=this.pending.get(e);if(!h||h.revision!==i.revision)return;if(typeof o.swipe_id!=="number")return;if(o.swipe_id!==i.swipeId){h.lastKnownSwipeId=o.swipe_id;return}let u={...Ie(o.extra)?o.extra:{}};if(i.tokenCount!==void 0)u.tokenCount=i.tokenCount;if(i.generationMetrics!==void 0)u.generationMetrics=i.generationMetrics;try{await s(i.chatId,i.messageId,{extra:u})}catch(g){if(this.destroyed)return;this.handleFlushFailure(e,i,g);return}if(this.destroyed)return;this.deleteIfSameRevision(e,i.revision)}handleFlushFailure(e,t,n){let r=this.pending.get(e);if(!r||r.revision!==t.revision)return;if(Li(n)||t.attempts>=Xn.length){this.pending.delete(e);return}let i=Xn[t.attempts]??150;r.attempts=t.attempts+1,this.scheduleRetry(e,i)}deleteIfSameRevision(e,t){let n=this.pending.get(e);if(n&&n.revision===t)this.pending.delete(e)}scheduleRetry(e,t){if(this.destroyed||this.retryTimers.has(e))return;let n=setTimeout(()=>{if(this.retryTimers.delete(e),this.destroyed)return;this.enqueueFlush(e)},t);this.retryTimers.set(e,n)}clearRetryTimer(e){let t=this.retryTimers.get(e);if(t!==void 0)clearTimeout(t),this.retryTimers.delete(e)}resolveGetMessages(){try{let e=this.ctx.domain?.chats;if(typeof e?.getMessages==="function")return e.getMessages.bind(e);let t=this.ctx.chats;if(typeof t?.getMessages==="function")return t.getMessages.bind(t)}catch{}return null}resolveGetSingleMessage(){try{let e=this.ctx.messages;if(typeof e?.get==="function")return e.get.bind(e)}catch{}return null}resolveUpdateMessage(){try{let e=this.ctx.chats;if(typeof e?.updateMessage==="function")return e.updateMessage.bind(e)}catch{}return null}safeGetActiveChatId(){try{return this.ctx.getActiveChat?.().chatId??null}catch{return null}}}var Pi=new Set(["checkbox","radio","button","submit","reset","file","range","color","hidden"]);function pn(){if(typeof window>"u"||typeof window.matchMedia!=="function")return!1;try{return Boolean(window.matchMedia("(pointer: coarse)")?.matches)}catch{return!1}}function Ct(e,t){if(!e||typeof e!=="object")return null;if(e.nodeType!==1)return null;let r=e;if(!t.contains(r))return null;if(r.tagName==="TEXTAREA"){let i=r;return!i.disabled&&!i.readOnly?i:null}if(r.tagName==="INPUT"){let i=r,s=(i.getAttribute("type")??i.type??"text").toLowerCase();if(Pi.has(s))return null;return!i.disabled&&!i.readOnly?i:null}return null}function Zn(e,t){if(!e)return null;for(let n=0;n<e.length;n+=1){let r=e[n];if(r&&r.identifier===t)return r}return null}function Ot(e){let{root:t,scrollContainer:n,outerScrollParent:r,keyboardEvents:i}=e,s=t.ownerDocument??document,o=(typeof window<"u"?window:null)??s.defaultView,p=!1,a=null,h=i?.getKeyboardState?.()??null,u=null,g=null,y=()=>{let I=s.documentElement;return Boolean(I&&I.hasAttribute("data-pwa")&&I.hasAttribute("data-resizes-content"))},c=()=>{let I=o?.visualViewport;if(!I||typeof I.height!=="number")return 0;let C=o?.innerHeight||s.documentElement?.clientHeight||0;if(C<=0)return 0;let k=typeof I.offsetTop==="number"?I.offsetTop:0;return Math.max(0,C-(I.height+k))},d=(I)=>{if(p)return;if(y()){t.style.setProperty("--gg-keyboard-inset-bottom","0px");return}let C=0;if(h&&h.visible&&h.insetBottom>0)C=h.insetBottom;else{let k=c();if(k>=80){let K=s.activeElement;if(K&&K!==I?Ct(K,t):null)C=k}}t.style.setProperty("--gg-keyboard-inset-bottom",C>0?`${Math.round(C)}px`:"0px")},x=()=>{if(r&&r.scrollTop!==0)r.scrollTop=0;if(pn()&&typeof window<"u"&&window.scrollY!==0&&Math.abs((window.visualViewport?.scale??1)-1)<=0.01)window.scrollTo?.({left:0,top:0,behavior:"instant"})},S=()=>{if(u!==null)(o&&typeof o.cancelAnimationFrame==="function"?o.cancelAnimationFrame.bind(o):typeof cancelAnimationFrame==="function"?cancelAnimationFrame:null)?.(u),u=null;if(g!==null)clearTimeout(g),g=null},w=()=>{if(p||!t.isConnected||!n.isConnected)return;let I=Ct(s.activeElement,t);if(!I||!n.contains(I))return;if(r&&r.scrollTop!==0)r.scrollTop=0;let C=o?.innerHeight||s.documentElement?.clientHeight||0,k=o?.visualViewport,K=k&&typeof k.offsetTop==="number"?k.offsetTop:0,j=k&&typeof k.height==="number"&&k.height>0?K+k.height:C;if(h?.visible){if(typeof h.viewportHeight==="number"&&h.viewportHeight>0)j=j>0?Math.min(j,h.viewportHeight):h.viewportHeight;else if(h.insetBottom>0&&C>0&&!y()){let M=Math.max(0,C-h.insetBottom);j=j>0?Math.min(j,M):M}}let ae=n.getBoundingClientRect(),q=I.getBoundingClientRect();if(ae.height<=0||q.height<=0)return;let pe=Math.max(ae.top,K),he=j>0?Math.min(ae.bottom,j):ae.bottom,R=he-pe;if(R<=0)return;if(I.tagName==="TEXTAREA"&&q.height>R)return;let A=Math.min(12,R/4),H=Math.min(16,R/4),U=pe+A,Z=he-H;if(q.bottom>Z){let M=q.bottom-Z,J=Math.max(0,q.top-pe),de=Math.min(M,J);if(de>0)n.scrollTop+=de}else if(q.top<U){let M=U-q.top;n.scrollTop=Math.max(0,n.scrollTop-M)}},T=()=>{if(p)return;S();let I=o&&typeof o.requestAnimationFrame==="function"?o.requestAnimationFrame.bind(o):typeof requestAnimationFrame==="function"?requestAnimationFrame:null;if(!I){g=setTimeout(()=>{g=null,w()},0);return}u=I(()=>{u=null,w()})},P=(I)=>{if(p)return;let C=I.touches;if(!C||C.length!==1){a=null;return}let k=C[0];if(!k){a=null;return}let K=Ct(I.target,t);if(!K||s.activeElement===K){a=null;return}a={identifier:k.identifier??0,startX:k.clientX,startY:k.clientY,target:K,moved:!1}},E=(I)=>{if(!a)return;if(!I.touches||I.touches.length!==1){a=null;return}let C=Zn(I.touches,a.identifier);if(!C)return;let k=C.clientX-a.startX,K=C.clientY-a.startY;if(k*k+K*K>100)a.moved=!0,a=null},D=()=>{a=null},N=(I)=>{if(p||!a)return;if(I.touches&&I.touches.length>0){a=null;return}let C=Zn(I.changedTouches,a.identifier)??(I.changedTouches?.length===1?I.changedTouches[0]??null:null),k=a;if(a=null,k.moved)return;if(C){let j=C.clientX-k.startX,ae=C.clientY-k.startY;if(j*j+ae*ae>100)return}let{target:K}=k;if(!K.isConnected||!t.contains(K)||K.disabled||K.readOnly)return;if(s.activeElement===K)return;if(I.cancelable&&!I.defaultPrevented)I.preventDefault(),K.focus({preventScroll:!0})},_=(I)=>{if(p)return;if(!Ct(I.target,t))return;d(),x(),T()},v=(I)=>{if(p)return;let C=I.relatedTarget??null;if(C&&Ct(C,t))return;d(I.target)},L=()=>{if(p)return;d(),x(),T()};t.addEventListener("touchstart",P,{passive:!0}),t.addEventListener("touchmove",E,{passive:!0}),t.addEventListener("touchend",N,{passive:!1}),t.addEventListener("touchcancel",D,{passive:!0}),t.addEventListener("focusin",_),t.addEventListener("focusout",v);let z=i?.onKeyboardChange?.((I)=>{if(p)return;h=I,d(),x(),T()}),B=o?.visualViewport;if(B&&typeof B.addEventListener==="function")B.addEventListener("resize",L);return d(),()=>{if(p)return;if(p=!0,a=null,S(),t.removeEventListener("touchstart",P),t.removeEventListener("touchmove",E),t.removeEventListener("touchend",N),t.removeEventListener("touchcancel",D),t.removeEventListener("focusin",_),t.removeEventListener("focusout",v),B&&typeof B.removeEventListener==="function")B.removeEventListener("resize",L);try{z?.()}catch{}t.style.removeProperty("--gg-keyboard-inset-bottom")}}var Di='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',Ni='button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';function Hi(e){let t=e.length,n=e.trim(),r=n?n.split(/\s+/).length:0;return`${t} ${t===1?"char":"chars"} · ${r} ${r===1?"word":"words"}`}function Bi(e,t){let n=document.createElement("div");n.className="gg-modal-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label",e);let r=document.createElement("div");r.className="gg-modal-dialog";let i=document.createElement("div");i.className="gg-modal-header";let s=document.createElement("h3");s.className="gg-modal-title",s.textContent=e;let o=document.createElement("button");o.type="button",o.className="gg-icon-btn-sm",o.setAttribute("aria-label","Close modal"),o.textContent="×",i.append(s,o);let p=document.createElement("div");if(p.className="gg-modal-content",r.append(i,p),n.append(r),typeof document<"u"&&document.body)document.body.append(n);let a=Ot({root:r,scrollContainer:p,keyboardEvents:t}),h=!1,u=new Set,g=(c)=>{if(c.key==="Escape"){c.preventDefault(),c.stopPropagation(),y();return}if(c.key==="Tab"){let d=Array.from(r.querySelectorAll(Ni)).filter((T)=>T.style.display!=="none");if(d.length===0)return;let x=d[0],S=d[d.length-1],w=document.activeElement;if(c.shiftKey){if(!w||w===x||!r.contains(w))c.preventDefault(),S.focus()}else if(!w||w===S||!r.contains(w))c.preventDefault(),x.focus()}},y=()=>{if(h)return;if(h=!0,a(),typeof document<"u")document.removeEventListener("keydown",g,!0);n.remove();for(let c of[...u])try{c()}catch{}u.clear()};if(o.addEventListener("click",y),n.addEventListener("click",(c)=>{if(c.target===n)y()}),typeof document<"u")document.addEventListener("keydown",g,!0);return{root:p,modalId:"gg-fallback-expandable-modal",dismiss:y,setTitle:(c)=>{s.textContent=c,n.setAttribute("aria-label",c)},onDismiss:(c)=>(u.add(c),()=>u.delete(c))}}function It(e,t,n){let r=n.value??"",i=n.placeholder??"",s=Boolean(n.disabled),o=null,p=null,a=null,h=!1,u=document.createElement("div");u.className="gg-expandable-ta";let g=document.createElement("div");g.className="gg-expandable-ta-slot";let y=document.createElement("button");y.type="button",y.className="gg-ta-expand-btn",y.setAttribute("aria-label",`Expand ${n.expandTitle}`),y.title=`Expand ${n.expandTitle}`,y.disabled=s,y.innerHTML=Di,u.append(g,y),t.replaceChildren(u);let c=null,d=null,x=()=>{if(d)return d;return g.querySelector("textarea")},S=()=>{let v=x();if(!v)return;if(typeof v.selectionStart==="number")o=v.selectionStart,p=typeof v.selectionEnd==="number"?v.selectionEnd:v.selectionStart},w=()=>{if(!a)return;a.countsEl.textContent=Hi(r);let v=n.getStatusBadge?.()??null;if(v&&v.text)a.statusRow.style.display="",a.statusBadge.className=v.className,a.statusBadge.textContent=v.text;else a.statusRow.style.display="none",a.statusBadge.textContent="";let L=n.getExtraActions?.()??[],z=new Set;for(let B of L){z.add(B.id);let I=a.extraActionButtons.get(B.id);if(!I){let C=document.createElement("button");C.type="button",C.className="gg-btn-sm",C.dataset.ggExpandedAction=B.id;let k={btn:C,onClick:B.onClick};C.addEventListener("click",()=>{k.onClick()}),a.extraActionButtons.set(B.id,k),a.extraActionsHost.append(C),I=k}else I.onClick=B.onClick;if(I.btn.style.display=B.hidden?"none":"",I.btn.disabled=Boolean(B.disabled),B.html!==void 0){if(I.lastHtml!==B.html)I.btn.innerHTML=B.html,I.lastHtml=B.html,I.lastLabel=void 0}else if(I.lastLabel!==B.label||I.lastHtml!==void 0)I.btn.textContent=B.label,I.lastLabel=B.label,I.lastHtml=void 0}for(let[B,I]of[...a.extraActionButtons.entries()])if(!z.has(B))I.btn.remove(),a.extraActionButtons.delete(B)},T=(v)=>{if(r=v,S(),a&&a.textarea.value!==v)a.textarea.value=v;w(),n.onChange?.(v)};if(typeof e.components?.mountTextArea==="function")c=e.components.mountTextArea(g,{value:r,rows:n.rows,placeholder:n.placeholder,disabled:s,className:n.className,ariaLabel:n.ariaLabel,onChange:T});else{let v=document.createElement("textarea");if(v.className=n.className?`gg-expandable-ta-fallback ${n.className}`:"gg-expandable-ta-fallback",n.rows!==void 0)v.rows=n.rows;if(n.placeholder!==void 0)v.placeholder=n.placeholder;if(v.disabled=s,n.ariaLabel)v.setAttribute("aria-label",n.ariaLabel);v.value=r,v.addEventListener("input",()=>{T(v.value)}),d=v,g.replaceChildren(v)}let P=()=>S();g.addEventListener("keyup",P,!0),g.addEventListener("mouseup",P,!0),g.addEventListener("select",P,!0);let E=()=>{S()};y.addEventListener("pointerdown",E),y.addEventListener("mousedown",E);let D=()=>{let v=a;if(!v)return;a=null,v.removeEscapeListener();try{v.unsubDismiss()}catch{}try{v.handle.dismiss()}catch{}n.onModalStateChange?.(!1)},N=()=>{if(h||s)return;if(a){a.textarea.focus({preventScroll:!0});return}r=c?c.getValue():d?.value??r;let L=typeof e.ui?.showModal==="function"?e.ui.showModal({title:n.expandTitle,width:860,maxHeight:720}):Bi(n.expandTitle,e.ui?.events),z=document.createElement("div");z.className="gg-expanded-editor";let B=document.createElement("div");B.className="gg-expanded-editor-status",B.style.display="none";let I=document.createElement("span");I.className="gg-badge",I.dataset.ggExpandedStatus="badge",B.append(I);let C=document.createElement("textarea");C.className="gg-expanded-editor-ta",C.rows=16,C.placeholder=i,C.disabled=s,C.value=r,C.setAttribute("aria-label",n.expandTitle),C.dataset.ggExpandedEditor="true",C.addEventListener("input",()=>{let A=C.value;if(r=A,typeof C.selectionStart==="number")o=C.selectionStart,p=typeof C.selectionEnd==="number"?C.selectionEnd:C.selectionStart;if(c){if(c.getValue()!==A)c.update({value:A})}else if(d&&d.value!==A)d.value=A;w(),n.onChange?.(A)});let k=document.createElement("div");k.className="gg-expanded-editor-footer";let K=document.createElement("div");K.className="gg-expanded-editor-footer-left";let j=document.createElement("span");j.className="gg-muted gg-expanded-editor-counts",j.dataset.ggExpandedCounts="true";let ae=document.createElement("div");ae.className="gg-expanded-editor-actions",K.append(ae,j);let q=document.createElement("button");q.type="button",q.className="gg-btn-sm is-primary",q.dataset.ggExpandedAction="done",q.textContent="Done",q.addEventListener("click",()=>{if(typeof C.selectionStart==="number")o=C.selectionStart,p=typeof C.selectionEnd==="number"?C.selectionEnd:C.selectionStart;L.dismiss()}),k.append(K,q),z.append(B,C,k),L.root.replaceChildren(z);let pe=(A)=>{if(A.key!=="Escape")return;if(a?.handle!==L)return;if(A.preventDefault(),A.stopPropagation(),typeof C.selectionStart==="number")o=C.selectionStart,p=typeof C.selectionEnd==="number"?C.selectionEnd:C.selectionStart;L.dismiss()};if(typeof document<"u")document.addEventListener("keydown",pe,!0);let he=()=>{if(typeof document<"u")document.removeEventListener("keydown",pe,!0)},R=L.onDismiss(()=>{if(he(),a?.handle===L){if(typeof C.selectionStart==="number")o=C.selectionStart,p=typeof C.selectionEnd==="number"?C.selectionEnd:C.selectionStart;if(a=null,n.onModalStateChange?.(!1),!h&&g.isConnected&&!pn()){let A=x();if(A&&!A.disabled){if(A.focus({preventScroll:!0}),o!==null){let H=Math.min(o,A.value.length),U=p!==null?Math.min(p,A.value.length):H;try{A.setSelectionRange(H,U)}catch{}}}}}});if(a={handle:L,unsubDismiss:R,removeEscapeListener:he,textarea:C,statusRow:B,statusBadge:I,countsEl:j,extraActionsHost:ae,extraActionButtons:new Map},w(),n.onModalStateChange?.(!0),C.focus({preventScroll:!0}),o!==null){let A=Math.min(o,C.value.length),H=p!==null?Math.min(p,C.value.length):A;try{C.setSelectionRange(A,H)}catch{}}};return y.addEventListener("click",(v)=>{v.preventDefault(),v.stopPropagation(),N()}),{getValue:()=>{if(a)return a.textarea.value;if(c)return c.getValue();return d?.value??r},update(v){if(h)return;if(v.value!==void 0)r=v.value;if(v.placeholder!==void 0)i=v.placeholder;if(v.disabled!==void 0)s=Boolean(v.disabled),y.disabled=s;if(c)c.update(v);else if(d){if(v.value!==void 0&&d.value!==v.value)d.value=v.value;if(v.placeholder!==void 0)d.placeholder=v.placeholder;if(v.disabled!==void 0)d.disabled=Boolean(v.disabled);if(v.rows!==void 0)d.rows=v.rows}if(a){if(v.value!==void 0&&a.textarea.value!==v.value)a.textarea.value=v.value;if(v.placeholder!==void 0)a.textarea.placeholder=v.placeholder;if(v.disabled!==void 0)a.textarea.disabled=Boolean(v.disabled);w()}},focus(){if(h)return;if(a)a.textarea.focus();else if(c&&typeof c.focus==="function")c.focus();else x()?.focus()},blur(){if(h)return;if(a)a.textarea.blur();else if(c&&typeof c.blur==="function")c.blur();else x()?.blur()},isFocused(){let v=typeof document<"u"?document.activeElement:null;if(!v)return!1;if(a&&v===a.textarea)return!0;if(d&&v===d)return!0;return g.contains(v)},isModalOpen(){return a!==null},openModal:N,dismissModal:D,syncChrome(){w()},destroy(){if(h)return;h=!0,D(),g.removeEventListener("keyup",P,!0),g.removeEventListener("mouseup",P,!0),g.removeEventListener("select",P,!0),y.removeEventListener("pointerdown",E),y.removeEventListener("mousedown",E),c?.destroy(),c=null,d=null,u.remove()}}}var Gt="__gg_custom_empty__",Oi=[{value:"drop_now",label:"Drop Now",sublabel:"Insert scene immediately"},{value:"next_turn",label:"Next Turn",sublabel:"Bridge & drop on next turn"},{value:"multi_turn",label:"Multi-Turn",sublabel:"Steer across turns until ready"}],Gi=[{value:"cut",label:"Hard Cut",sublabel:"Jump directly into the scene"},{value:"time_skip",label:"Time Skip",sublabel:"Brief time-skip lead-in"},{value:"bridge",label:"In-Scene Bridge",sublabel:"Smooth narrative bridge"}],Fi=[{value:"verbatim",label:"Verbatim",sublabel:"Use text as-is"},{value:"context_adapt",label:"Context Adapt",sublabel:"Adapt details to chat history"},{value:"summary_rewrite",label:"Summary Rewrite",sublabel:"Rewrite around current arc"}];function Vi(e){return[{value:"new_message",label:"New Message"},{value:"new_swipe",label:"New Swipe",disabled:!e,sublabel:e?"Swipe on last assistant message":"Last message is not assistant"}]}function Ui(e,t=56){let n=e.replace(/\s+/g," ").trim();if(!n)return"(empty)";return n.length>t?`${n.slice(0,t-1)}…`:n}function Ki(e){let t=e.greetings.map((n)=>{let r=e.isGroup?`${n.characterName} · Greeting #${n.greetingIndex+1}`:`Greeting #${n.greetingIndex+1}`,i=[];if(n.isOpening)i.push("Opened chat");if(n.hasMedia)i.push("Media");return i.push(n.preview||Ui(n.text,52)),{value:n.key,label:r,sublabel:i.join(" · "),...e.isGroup?{group:n.characterName}:{}}});return t.push({value:Gt,label:"Custom",sublabel:"Write or paste a custom scene in the preview box"}),t}function zi(e){return e.members.map((t)=>({value:t.id,label:t.name}))}function $i(e,t){if(e.greetingLabel?.trim())return e.greetingLabel.trim();if(e.greetingSource==="custom")return"Custom Scene";let n=t?.greetings.find((r)=>r.key===e.selectedGreetingKey);if(n)return t?.isGroup?`${n.characterName} #${n.greetingIndex+1}`:`Greeting #${n.greetingIndex+1}`;return"Greeting"}function Tt(e,t){let n=document.createElement("div");n.className=t?`gg-field ${t}`:"gg-field";let r=document.createElement("span");r.className="gg-scene-compact-label",r.textContent=e;let i=document.createElement("div");return n.append(r,i),{wrap:n,slot:i}}class hn{ctx;callbacks;root;context=null;settings=null;activeRun=null;isOtherBusy=!1;loading=!1;busyChatIds=new Set;previewBusy=!1;previewSeq=0;localError=null;destroyed=!1;hydratedChatId=null;hydratedArmedAt=null;greetingSource="card";selectedGreetingKey="";customText="";speakerCharacterId=null;pacing="drop_now";dropTarget="new_message";delivery="time_skip";transitionNote="";adjustmentMode="verbatim";customDirection="";keepMediaIntact=!0;previewText="";draftLocked=!1;bannerEl;bannerTitleText;bannerBadgeEl;bannerPauseBtn;bannerDropNextBtn;bannerDropNowBtn;bannerCancelBtn;errorEl;emptyEl;emptyTextEl;workbenchEl;greetingSelectSlot;greetingSelectHandle=null;lastGreetingOptionsSig="";greetingBadgesEl;speakerRowEl;speakerSelectSlot;speakerSelectHandle=null;lastSpeakerOptionsSig="";pacingSelectSlot;pacingSelectHandle=null;deliverySelectSlot;deliverySelectHandle=null;adjustmentFieldWrap;adjustmentSelectSlot;adjustmentSelectHandle=null;dropTargetFieldWrap;dropTargetSelectSlot;dropTargetSelectHandle=null;lastDropTargetCanSwipe=null;transitionNoteInput;customDirectionRowEl;customDirectionInput;keepMediaCheckbox;previewStatusBadge;previewDraftBtn;previewResetBtn;previewSlot;previewTextAreaHandle=null;lastPreviewPlaceholder="";lastPreviewDisabled=!1;primaryBtn;stopBtn;refreshBtn;constructor(e,t){this.ctx=e;this.callbacks=t;this.root=document.createElement("div"),this.root.className="gg-scene-panel",this.bannerEl=document.createElement("div"),this.bannerEl.className="gg-armed-banner",this.bannerEl.style.display="none",this.bannerEl.setAttribute("role","status"),this.bannerEl.setAttribute("aria-live","polite");let n=document.createElement("div");n.className="gg-armed-banner-top";let r=document.createElement("span");r.className="gg-armed-banner-title";let i=document.createElement("span");i.className="gg-armed-dot",i.setAttribute("aria-hidden","true"),this.bannerTitleText=document.createElement("span"),r.append(i,this.bannerTitleText),this.bannerBadgeEl=document.createElement("span"),this.bannerBadgeEl.className="gg-badge is-info",n.append(r,this.bannerBadgeEl);let s=document.createElement("div");s.className="gg-armed-banner-actions",this.bannerPauseBtn=document.createElement("button"),this.bannerPauseBtn.type="button",this.bannerPauseBtn.className="gg-btn-sm is-xs",this.bannerPauseBtn.dataset.ggSceneBanner="toggle-pause",this.bannerPauseBtn.textContent="Pause",this.bannerPauseBtn.addEventListener("click",()=>{this.handleTogglePause()}),this.bannerDropNextBtn=document.createElement("button"),this.bannerDropNextBtn.type="button",this.bannerDropNextBtn.className="gg-btn-sm is-xs",this.bannerDropNextBtn.dataset.ggSceneBanner="drop-next",this.bannerDropNextBtn.textContent="Drop Next",this.bannerDropNextBtn.addEventListener("click",()=>{this.handleDropNextTurn()}),this.bannerDropNowBtn=document.createElement("button"),this.bannerDropNowBtn.type="button",this.bannerDropNowBtn.className="gg-btn-sm is-xs is-primary",this.bannerDropNowBtn.dataset.ggSceneBanner="drop-now",this.bannerDropNowBtn.textContent="Drop Now",this.bannerDropNowBtn.addEventListener("click",()=>{this.handleBannerDropNow()}),this.bannerCancelBtn=document.createElement("button"),this.bannerCancelBtn.type="button",this.bannerCancelBtn.className="gg-btn-sm is-xs is-danger",this.bannerCancelBtn.dataset.ggSceneBanner="cancel",this.bannerCancelBtn.textContent="Cancel",this.bannerCancelBtn.addEventListener("click",()=>{this.handleCancelSteering()}),s.append(this.bannerPauseBtn,this.bannerDropNextBtn,this.bannerDropNowBtn,this.bannerCancelBtn),this.bannerEl.append(n,s),this.errorEl=document.createElement("div"),this.errorEl.className="gg-notice is-error",this.errorEl.setAttribute("role","alert"),this.emptyEl=document.createElement("div"),this.emptyEl.className="gg-scene-empty";let o=document.createElement("div");o.className="gg-scene-empty-icon",o.setAttribute("aria-hidden","true"),o.innerHTML=lt.scene,this.emptyTextEl=document.createElement("div"),this.emptyTextEl.textContent="Open a character or group chat to stage or steer a Guided Scene.",this.emptyEl.append(o,this.emptyTextEl),this.workbenchEl=document.createElement("div"),this.workbenchEl.className="gg-drawer-view",this.workbenchEl.style.display="none";let p=document.createElement("section");p.className="gg-section",p.dataset.ggSceneSection="greeting";let a=document.createElement("div");a.className="gg-section-title";let h=document.createElement("div");h.className="gg-scene-header-badges";let u=document.createElement("span");u.textContent="Greeting",this.greetingBadgesEl=document.createElement("div"),this.greetingBadgesEl.className="gg-scene-header-badges",h.append(u,this.greetingBadgesEl),this.refreshBtn=document.createElement("button"),this.refreshBtn.type="button",this.refreshBtn.className="gg-btn-sm is-xs",this.refreshBtn.dataset.ggSceneAction="refresh",this.refreshBtn.textContent="Refresh",this.refreshBtn.addEventListener("click",()=>{this.callbacks.onRefreshContext()}),a.append(h,this.refreshBtn),this.greetingSelectSlot=document.createElement("div");let g=Tt("Speaker");this.speakerRowEl=g.wrap,this.speakerRowEl.style.display="none",this.speakerSelectSlot=g.slot,p.append(a,this.greetingSelectSlot,this.speakerRowEl);let y=document.createElement("section");y.className="gg-section",y.dataset.ggSceneSection="options";let c=document.createElement("div");c.className="gg-scene-grid-2";let d=Tt("Pacing");this.pacingSelectSlot=d.slot;let x=Tt("Delivery");this.deliverySelectSlot=x.slot;let S=Tt("Adjustment");this.adjustmentFieldWrap=S.wrap,this.adjustmentSelectSlot=S.slot;let w=Tt("Drop As");this.dropTargetFieldWrap=w.wrap,this.dropTargetSelectSlot=w.slot,c.append(d.wrap,x.wrap,S.wrap,w.wrap),this.transitionNoteInput=document.createElement("input"),this.transitionNoteInput.type="text",this.transitionNoteInput.className="gg-input-sm",this.transitionNoteInput.placeholder="Transition note (optional)",this.transitionNoteInput.setAttribute("aria-label","Transition note"),this.transitionNoteInput.dataset.ggSceneField="transition-note",this.transitionNoteInput.addEventListener("input",()=>{this.transitionNote=this.transitionNoteInput.value}),this.customDirectionRowEl=document.createElement("div"),this.customDirectionRowEl.className="gg-field",this.customDirectionInput=document.createElement("input"),this.customDirectionInput.type="text",this.customDirectionInput.className="gg-input-sm",this.customDirectionInput.placeholder="Custom direction (optional)",this.customDirectionInput.setAttribute("aria-label","Custom direction"),this.customDirectionInput.dataset.ggSceneField="custom-direction",this.customDirectionInput.addEventListener("input",()=>{this.customDirection=this.customDirectionInput.value}),this.customDirectionRowEl.append(this.customDirectionInput),y.append(c,this.transitionNoteInput,this.customDirectionRowEl);let T=document.createElement("section");T.className="gg-section",T.dataset.ggSceneSection="preview";let P=document.createElement("div");P.className="gg-checkbox-row is-compact";let E=document.createElement("label");E.className="gg-checkbox-label",this.keepMediaCheckbox=document.createElement("input"),this.keepMediaCheckbox.type="checkbox",this.keepMediaCheckbox.className="gg-checkbox",this.keepMediaCheckbox.checked=this.keepMediaIntact,this.keepMediaCheckbox.setAttribute("aria-label","Keep media intact in Guided Scene"),this.keepMediaCheckbox.addEventListener("change",()=>{this.keepMediaIntact=this.keepMediaCheckbox.checked,this.callbacks.onSaveSceneConfigPatch({keepMediaIntact:this.keepMediaIntact})});let D=document.createElement("span");D.textContent="Keep media intact",E.append(this.keepMediaCheckbox,D),P.append(E);let N=document.createElement("div");N.className="gg-scene-preview-bar";let _=document.createElement("div");_.className="gg-scene-preview-title-group";let v=document.createElement("span");v.className="gg-field-label",v.textContent="Staging Preview",this.previewStatusBadge=document.createElement("span"),this.previewStatusBadge.className="gg-badge",this.previewStatusBadge.dataset.ggSceneStatus="preview",_.append(v,this.previewStatusBadge);let L=document.createElement("div");L.className="gg-scene-preview-actions",this.previewDraftBtn=document.createElement("button"),this.previewDraftBtn.type="button",this.previewDraftBtn.className="gg-btn-sm is-xs",this.previewDraftBtn.dataset.ggSceneAction="preview-draft",this.previewDraftBtn.textContent="Preview Draft",this.previewDraftBtn.addEventListener("click",()=>{this.handlePreviewDraft()}),this.previewResetBtn=document.createElement("button"),this.previewResetBtn.type="button",this.previewResetBtn.className="gg-btn-sm is-xs",this.previewResetBtn.dataset.ggSceneAction="reset-preview",this.previewResetBtn.textContent="Reset",this.previewResetBtn.addEventListener("click",()=>{this.handleResetPreview()}),L.append(this.previewDraftBtn,this.previewResetBtn),N.append(_,L),this.previewSlot=document.createElement("div"),this.previewSlot.dataset.ggSceneField="preview-slot",T.append(P,N,this.previewSlot);let z=document.createElement("div");z.className="gg-scene-footer",this.primaryBtn=document.createElement("button"),this.primaryBtn.type="button",this.primaryBtn.className="gg-scene-primary-btn",this.primaryBtn.dataset.ggSceneAction="primary",this.primaryBtn.addEventListener("click",()=>{this.handlePrimaryAction()}),this.stopBtn=document.createElement("button"),this.stopBtn.type="button",this.stopBtn.className="gg-scene-stop-btn",this.stopBtn.dataset.ggSceneAction="stop",this.stopBtn.textContent="Stop Guided Scene",this.stopBtn.style.display="none",this.stopBtn.addEventListener("click",()=>{if(this.activeRun?.actionId==="guided_scene")this.callbacks.onAbortRun(this.activeRun.runId)}),z.append(this.primaryBtn,this.stopBtn),this.workbenchEl.append(p,y,T,z),this.root.append(this.bannerEl,this.emptyEl,this.workbenchEl),this.mountOptionSelects(),this.mountPreviewTextArea()}mountPreviewTextArea(){this.lastPreviewPlaceholder="Select a greeting to stage…",this.lastPreviewDisabled=!1,this.previewTextAreaHandle=It(this.ctx,this.previewSlot,{value:this.previewText,rows:5,placeholder:"Select a greeting to stage…",ariaLabel:"Scene staging preview",className:"gg-scene-preview-ta",disabled:!1,expandTitle:"Staging Preview",onChange:(t)=>{this.applyPreviewInput(t)},getStatusBadge:()=>({text:this.previewStatusBadge.textContent??"",className:this.previewStatusBadge.className}),getExtraActions:()=>{let t=this.adjustmentMode!=="verbatim",n=this.getEffectiveSourceText().trim().length>0,r=this.activeRun?.actionId==="guided_scene",i=this.isActionBusyFor(),s=!n||i||r||this.isOtherBusy,o=t?"Unlock dynamic adapt":"Reset";return[{id:"preview-draft",label:"Preview Draft",...this.previewBusy?{html:'<span class="gg-spinner" aria-hidden="true"></span><span>Cancel Preview</span>'}:{},disabled:this.previewBusy?!1:s,hidden:!t,onClick:()=>{this.handlePreviewDraft()}},{id:"reset-preview",label:o,disabled:this.previewBusy||i,hidden:!this.draftLocked,onClick:()=>{this.handleResetPreview()}}]}})}mountOptionSelects(){if(typeof this.ctx.components?.mountSelect!=="function")return;this.pacingSelectHandle=this.ctx.components.mountSelect(this.pacingSelectSlot,{options:Oi,value:this.pacing,ariaLabel:"Scene Pacing",onChange:(e)=>{let t=yt(e);if(t===this.pacing)return;this.pacing=t,this.syncUi(),this.callbacks.onSaveSceneConfigPatch({pacing:t})}}),this.deliverySelectHandle=this.ctx.components.mountSelect(this.deliverySelectSlot,{options:Gi,value:this.delivery,ariaLabel:"Scene Delivery",onChange:(e)=>{let t=at(e);if(t===this.delivery)return;this.delivery=t,this.syncUi(),this.callbacks.onSaveSceneConfigPatch({delivery:t})}}),this.adjustmentSelectHandle=this.ctx.components.mountSelect(this.adjustmentSelectSlot,{options:Fi,value:this.adjustmentMode,ariaLabel:"Scene Final Adjustment",onChange:(e)=>{let t=ot(e);if(t===this.adjustmentMode)return;if(this.adjustmentMode=t,t==="verbatim"&&!this.draftLocked)this.syncPreviewFromSource(!0);this.syncUi(),this.callbacks.onSaveSceneConfigPatch({adjustmentMode:t})}})}syncDropTargetSelect(e){if(typeof this.ctx.components?.mountSelect!=="function")return;if(!e&&this.dropTarget==="new_swipe")this.dropTarget="new_message";let t=Vi(e);if(!this.dropTargetSelectHandle){this.lastDropTargetCanSwipe=e,this.dropTargetSelectHandle=this.ctx.components.mountSelect(this.dropTargetSelectSlot,{options:t,value:this.dropTarget,ariaLabel:"Scene Drop Target",onChange:(n)=>{let r=xt(n);if(r==="new_swipe"&&this.context?.canSwipeLastAssistant===!1){this.dropTarget="new_message",this.dropTargetSelectHandle?.update({value:"new_message"});return}if(r===this.dropTarget)return;this.dropTarget=r,this.syncUi(),this.callbacks.onSaveSceneConfigPatch({dropTarget:r})}});return}if(this.lastDropTargetCanSwipe!==e)this.lastDropTargetCanSwipe=e,this.dropTargetSelectHandle.update({options:t,value:this.dropTarget});else this.dropTargetSelectHandle.update({value:this.dropTarget})}applyPreviewInput(e){if(this.greetingSource==="custom")if(this.draftLocked)this.previewText=e;else this.customText=e,this.previewText=e;else{this.previewText=e;let t=this.getSelectedGreeting()?.text??"";this.draftLocked=this.adjustmentMode!=="verbatim"?!0:e!==t}this.syncPreviewStatusAndButtons(),this.syncPrimaryFooter()}isActionBusyFor(e=this.context?.chatId){return Boolean(e&&this.busyChatIds.has(e))}getElement(){return this.root}setLoading(e){if(this.destroyed)return;this.loading=e,this.syncUi()}setSettings(e){if(this.destroyed)return;this.settings=e;let t=e.guidedScene;if(t){if(!this.context?.armedScene){if(this.keepMediaIntact=Boolean(t.keepMediaIntact),this.keepMediaCheckbox.checked=this.keepMediaIntact,this.hydratedChatId===null)this.pacing=yt(t.pacing),this.delivery=at(t.delivery),this.adjustmentMode=ot(t.adjustmentMode),this.dropTarget=xt(t.dropTarget)}}this.syncUi()}setActiveRun(e,t=!1){if(this.destroyed)return;this.activeRun=e,this.isOtherBusy=t||Boolean(e&&e.actionId!=="guided_scene"),this.syncUi()}setArmedState(e,t){if(this.destroyed||!this.context||this.context.chatId!==e)return;let n=this.context.armedScene?.armedAt??null;if(this.context={...this.context,armedScene:t},t&&!this.isEditingField())if(t.armedAt!==n)this.hydrateFromArmed(t);else this.pacing=t.pacing;else if(!t)this.hydratedArmedAt=null;this.syncUi()}setContext(e,t){if(this.destroyed)return;this.loading=!1,this.localError=t?.error??null;let n=this.hydratedChatId,r=e?.chatId??null;if(this.context=e,!e||!r){this.previewTextAreaHandle?.dismissModal(),this.previewBusy=!1,this.previewSeq+=1,this.hydratedChatId=null,this.hydratedArmedAt=null,this.syncUi();return}if(n!==r)this.previewTextAreaHandle?.dismissModal(),this.hydratedChatId=r,this.hydratedArmedAt=null,this.previewBusy=!1,this.previewSeq+=1,this.hydrateForChat(e);else if(e.armedScene&&e.armedScene.armedAt!==this.hydratedArmedAt&&!this.isEditingField())this.hydrateFromArmed(e.armedScene);else if(this.greetingSource==="card"&&!e.greetings.some((s)=>s.key===this.selectedGreetingKey))if(e.greetings.length>0){if(this.selectedGreetingKey=this.pickDefaultGreetingKey(e),!this.draftLocked)this.syncPreviewFromSelectedGreeting()}else this.greetingSource="custom",this.selectedGreetingKey="";this.syncUi()}hydrateForChat(e){if(e.armedScene){this.hydrateFromArmed(e.armedScene);return}let t=this.settings?.guidedScene;this.pacing=yt(t?.pacing,"drop_now"),this.delivery=at(t?.delivery,"time_skip"),this.adjustmentMode=ot(t?.adjustmentMode,"verbatim"),this.dropTarget=xt(t?.dropTarget,"new_message"),this.keepMediaIntact=Boolean(t?.keepMediaIntact??!0),this.greetingSource=e.greetings.length>0?"card":"custom",this.selectedGreetingKey=this.pickDefaultGreetingKey(e);let n=this.getSelectedGreeting();this.customText="",this.speakerCharacterId=n?.characterId??e.members[0]?.id??e.primaryCharacterId??null,this.transitionNote="",this.customDirection="",this.draftLocked=!1,this.previewText=n?.text??"",this.syncInputValuesIfUnfocused(!0)}hydrateFromArmed(e){if(this.hydratedArmedAt=e.armedAt,this.greetingSource=e.greetingSource==="custom"?"custom":"card",this.greetingSource==="card"&&this.context){let t=this.context.greetings.find((n)=>n.key===e.selectedGreetingKey);this.selectedGreetingKey=t?.key??this.pickDefaultGreetingKey(this.context)}else this.selectedGreetingKey="";this.customText=this.greetingSource==="custom"?e.rawGreetingText??"":"",this.speakerCharacterId=e.speakerCharacterId??this.context?.primaryCharacterId??null,this.pacing=e.pacing,this.delivery=at(e.delivery,"time_skip"),this.transitionNote=e.transitionNote??"",this.adjustmentMode=ot(e.adjustmentMode,"verbatim"),this.customDirection=e.customDirection??"",this.keepMediaIntact=e.keepMediaIntact??Boolean(this.settings?.guidedScene?.keepMediaIntact??!0),this.draftLocked=Boolean(e.draftLocked),this.previewText=e.draftLocked&&e.lockedDraftText?e.lockedDraftText:this.greetingSource==="custom"?this.customText:e.rawGreetingText||this.getSelectedGreeting()?.text||"",this.syncInputValuesIfUnfocused(!1)}pickDefaultGreetingKey(e){if(e.greetings.length===0)return"";return(e.greetings.find((n)=>!n.isOpening)??e.greetings[0]).key}getSelectedGreeting(){if(!this.context||this.context.greetings.length===0)return null;return this.context.greetings.find((e)=>e.key===this.selectedGreetingKey)??this.context.greetings[0]??null}isPreviewFocused(){return Boolean(this.previewTextAreaHandle?.isFocused())}isEditingField(){let e=typeof document<"u"?document.activeElement:null;return this.isPreviewFocused()||Boolean(this.previewTextAreaHandle?.isModalOpen())||e===this.transitionNoteInput||e===this.customDirectionInput}syncInputValuesIfUnfocused(e){let t=typeof document<"u"?document.activeElement:null;if(e||t!==this.transitionNoteInput)this.transitionNoteInput.value=this.transitionNote;if(e||t!==this.customDirectionInput)this.customDirectionInput.value=this.customDirection;this.syncPreviewTextareaValue(this.getDisplayPreviewText(),e)}syncPreviewTextareaValue(e,t=!1){if(!t&&this.isPreviewFocused())return;if(this.previewTextAreaHandle&&this.previewTextAreaHandle.getValue()!==e)this.previewTextAreaHandle.update({value:e})}syncPreviewFromSelectedGreeting(){let e=this.getSelectedGreeting();this.previewText=e?.text??"",this.syncPreviewTextareaValue(this.previewText,!0)}syncPreviewFromSource(e=!1){if(this.greetingSource==="custom")this.previewText=this.customText,this.syncPreviewTextareaValue(this.customText,e);else{let t=this.getSelectedGreeting();this.previewText=t?.text??"",this.syncPreviewTextareaValue(this.previewText,e)}}getDisplayPreviewText(){if(this.draftLocked)return this.previewText;if(this.greetingSource==="custom")return this.customText;return this.getSelectedGreeting()?.text??this.previewText}getEffectiveSourceText(){if(this.greetingSource==="custom")return this.customText;return this.getSelectedGreeting()?.text??""}buildDraftBase(){let e=this.getSelectedGreeting(),t=this.greetingSource==="card",n=this.context?.isGroup?this.speakerCharacterId??e?.characterId??this.context?.primaryCharacterId??null:this.context?.primaryCharacterId??null,r=this.context?.members.find((s)=>s.id===n)?.name??e?.characterName??this.context?.primaryCharacterName??null,i=t?e?this.context?.isGroup?`${e.characterName} · Greeting #${e.greetingIndex+1}`:`Greeting #${e.greetingIndex+1}`:"Greeting":"Custom Scene";return{chatId:this.context?.chatId??null,activeConnectionId:this.callbacks.getActiveConnectionId(),delivery:this.delivery,adjustmentMode:this.adjustmentMode,greetingSource:this.greetingSource,selectedGreetingKey:t?e?.key??null:null,greetingLabel:i,rawGreetingText:t?e?.text??"":this.customText,speakerCharacterId:n,speakerCharacterName:r,transitionNote:this.transitionNote.trim(),customDirection:this.customDirection.trim(),keepMediaIntact:this.keepMediaIntact}}syncUi(){if(this.destroyed)return;if(this.localError){if(this.errorEl.textContent=this.localError,this.errorEl.parentElement!==this.root)this.bannerEl.after(this.errorEl)}else this.errorEl.textContent="",this.errorEl.remove();let e=this.context;if(!e||!e.chatId){this.bannerEl.style.display="none",this.workbenchEl.style.display="none",this.emptyEl.style.display="",this.emptyTextEl.textContent=this.loading?"Loading scene context…":"Open a character or group chat to stage or steer a Guided Scene.";return}this.emptyEl.style.display="none",this.workbenchEl.style.display="";let t=e.armedScene,n=this.activeRun?.actionId==="guided_scene",r=Boolean(e.chatId&&this.busyChatIds.has(e.chatId)),i=r||n||this.isOtherBusy;if(t){let h=t.status==="paused",u=$i(t,e);this.bannerEl.style.display="",this.bannerEl.classList.toggle("is-paused",h),this.bannerTitleText.textContent=h?`Paused · ${u}`:`Steering → ${u}`,this.bannerBadgeEl.className=`gg-badge ${h?"is-warn":"is-info"}`,this.bannerBadgeEl.textContent=t.pacing==="next_turn"?"Next Turn":t.turnsSteered&&t.turnsSteered>0?`Turn ${t.turnsSteered}`:"Multi-Turn",this.bannerPauseBtn.textContent=h?"Resume":"Pause",this.bannerPauseBtn.disabled=i,this.bannerDropNextBtn.disabled=i||!h&&t.pacing==="next_turn",this.bannerDropNowBtn.disabled=i,this.bannerCancelBtn.disabled=i}else this.bannerEl.style.display="none";this.refreshBtn.disabled=this.loading||r,this.syncGreetingSelect(e),this.syncGreetingBadges(),this.syncSpeakerSelect(e),this.pacingSelectHandle?.update({value:this.pacing}),this.deliverySelectHandle?.update({value:this.delivery}),this.adjustmentSelectHandle?.update({value:this.adjustmentMode});let s=this.pacing==="drop_now";this.dropTargetFieldWrap.style.display=s?"":"none",this.adjustmentFieldWrap.classList.toggle("is-span-2",!s);let o=e.canSwipeLastAssistant!==!1;this.syncDropTargetSelect(o),this.customDirectionRowEl.style.display=this.adjustmentMode==="verbatim"?"none":"",this.keepMediaCheckbox.checked=this.keepMediaIntact;let p=this.greetingSource==="custom"?"Write or paste your custom scene opening here…":"Select a greeting to stage…",a=this.previewBusy||r||n;if(p!==this.lastPreviewPlaceholder||a!==this.lastPreviewDisabled)this.lastPreviewPlaceholder=p,this.lastPreviewDisabled=a,this.previewTextAreaHandle?.update({placeholder:p,disabled:a});this.syncPreviewTextareaValue(this.getDisplayPreviewText(),!1),this.syncPreviewStatusAndButtons(),this.syncPrimaryFooter()}syncGreetingSelect(e){let t=Ki(e),n=t.map((i)=>`${i.value}\x00${i.label}\x00${i.sublabel??""}\x00${i.group??""}`).join(`
`),r=this.greetingSource==="custom"?Gt:this.selectedGreetingKey||Gt;if(!this.greetingSelectHandle&&typeof this.ctx.components?.mountSelect==="function"){this.lastGreetingOptionsSig=n,this.greetingSelectHandle=this.ctx.components.mountSelect(this.greetingSelectSlot,{options:t,value:r,ariaLabel:"Scene Greeting",onChange:(i)=>{if(i===Gt){this.greetingSource="custom",this.selectedGreetingKey="",this.customText="",this.previewText="",this.draftLocked=!1,this.syncPreviewTextareaValue("",!0),this.syncUi();return}this.greetingSource="card",this.selectedGreetingKey=i;let s=this.getSelectedGreeting();if(this.context?.isGroup&&s)this.speakerCharacterId=s.characterId,this.speakerSelectHandle?.update({value:s.characterId});this.draftLocked=!1,this.syncPreviewFromSelectedGreeting(),this.syncUi()}});return}if(this.greetingSelectHandle)if(n!==this.lastGreetingOptionsSig)this.lastGreetingOptionsSig=n,this.greetingSelectHandle.update({options:t,value:r});else this.greetingSelectHandle.update({value:r})}syncGreetingBadges(){if(this.greetingBadgesEl.replaceChildren(),this.greetingSource!=="card")return;let e=this.getSelectedGreeting();if(!e)return;if(e.isOpening){let t=document.createElement("span");t.className="gg-badge is-info",t.textContent="Opened chat",this.greetingBadgesEl.append(t)}if(e.hasMedia){let t=document.createElement("span");t.className="gg-badge",t.textContent="Has media",this.greetingBadgesEl.append(t)}}syncSpeakerSelect(e){let t=e.isGroup&&e.members.length>0;if(this.speakerRowEl.style.display=t?"":"none",!t)return;let n=zi(e),r=n.map((s)=>`${s.value}\x00${s.label}`).join(`
`),i=this.speakerCharacterId??e.members[0]?.id??"";if(!this.speakerSelectHandle&&typeof this.ctx.components?.mountSelect==="function"){this.lastSpeakerOptionsSig=r,this.speakerSelectHandle=this.ctx.components.mountSelect(this.speakerSelectSlot,{options:n,value:i,ariaLabel:"Scene Speaker",onChange:(s)=>{this.speakerCharacterId=s||null}});return}if(this.speakerSelectHandle)if(r!==this.lastSpeakerOptionsSig)this.lastSpeakerOptionsSig=r,this.speakerSelectHandle.update({options:n,value:i});else this.speakerSelectHandle.update({value:i})}syncPreviewStatusAndButtons(){let e=this.adjustmentMode!=="verbatim",t=this.getEffectiveSourceText().trim().length>0,n=this.activeRun?.actionId==="guided_scene",r="gg-badge",i="Verbatim";if(!e)r=this.draftLocked?"gg-badge is-info":"gg-badge",i=this.draftLocked?"Edited verbatim":"Verbatim";else if(this.draftLocked)r="gg-badge is-info",i="Locked draft";else if(this.pacing!=="drop_now")r="gg-badge is-success",i="Adapts at drop time";else r="gg-badge",i="Adapts on drop";this.previewStatusBadge.className=r,this.previewStatusBadge.textContent=i;let s=this.isActionBusyFor(),o=!t||s||n||this.isOtherBusy,p=this.draftLocked,a=e?"Unlock dynamic adapt":"Reset",h=this.previewBusy||s;if(this.previewDraftBtn.style.display=e?"":"none",this.previewBusy)this.previewDraftBtn.disabled=!1,this.previewDraftBtn.innerHTML='<span class="gg-spinner" aria-hidden="true"></span><span>Cancel Preview</span>';else this.previewDraftBtn.disabled=o,this.previewDraftBtn.textContent="Preview Draft";this.previewResetBtn.style.display=p?"":"none",this.previewResetBtn.textContent=a,this.previewResetBtn.disabled=h,this.previewTextAreaHandle?.syncChrome()}syncPrimaryFooter(){if(this.activeRun?.actionId==="guided_scene"){this.primaryBtn.style.display="none",this.stopBtn.style.display="";return}this.stopBtn.style.display="none",this.primaryBtn.style.display="";let t=this.context?.armedScene??null;if(this.pacing==="drop_now")this.primaryBtn.textContent="Drop Scene";else if(t)this.primaryBtn.textContent="Update Steering";else if(this.pacing==="next_turn")this.primaryBtn.textContent="Arm Next-Turn";else this.primaryBtn.textContent="Start Steering";let n=this.draftLocked?this.previewText.trim():this.getEffectiveSourceText().trim(),r=this.isActionBusyFor();this.primaryBtn.disabled=!this.context?.chatId||!n||r||this.previewBusy||this.isOtherBusy}async handlePreviewDraft(){let e=this.context?.chatId;if(this.destroyed||!e)return;if(this.previewBusy){this.previewSeq+=1,this.previewBusy=!1,this.syncUi(),this.callbacks.onCancelPreview?.(e);return}let t=++this.previewSeq;this.previewBusy=!0,this.localError=null,this.syncUi();try{let n=await this.callbacks.onPreviewDraft(this.buildDraftBase());if(this.destroyed||t!==this.previewSeq)return;if(this.previewBusy=!1,!n.aborted&&typeof n.text==="string")this.previewText=n.text,this.draftLocked=!0,this.syncPreviewTextareaValue(n.text,!0);this.syncUi()}catch(n){if(this.destroyed||t!==this.previewSeq)return;this.previewBusy=!1,this.localError=n instanceof Error?n.message:String(n),this.syncUi()}}handleResetPreview(){this.draftLocked=!1,this.syncPreviewFromSource(!0),this.syncUi()}async handlePrimaryAction(){let e=this.context?.chatId;if(this.destroyed||!e||this.busyChatIds.has(e))return;this.busyChatIds.add(e),this.localError=null,this.syncUi();try{let t=this.buildDraftBase(),n=this.draftLocked?this.previewText:null;if(this.pacing==="drop_now"){let r=this.context.canSwipeLastAssistant!==!1,i=this.dropTarget==="new_swipe"&&r?"new_swipe":"new_message";await this.callbacks.onDropSceneNow({...t,dropTarget:i,lockedDraftText:n,previewText:n,draftLocked:this.draftLocked})}else if(this.context.armedScene){let r=await this.callbacks.onUpdateArmedScene({...t,pacing:this.pacing,lockedDraftText:n,previewText:n,draftLocked:this.draftLocked});if(!this.destroyed&&this.context?.chatId===e)this.context={...this.context,armedScene:r},this.hydratedArmedAt=r?.armedAt??null}else{let r=await this.callbacks.onArmScene({...t,pacing:this.pacing,lockedDraftText:n,previewText:n,draftLocked:this.draftLocked});if(!this.destroyed&&this.context?.chatId===e)this.context={...this.context,armedScene:r},this.hydratedArmedAt=r?.armedAt??null}}catch(t){if(!this.destroyed&&this.context?.chatId===e)this.localError=t instanceof Error?t.message:String(t)}finally{if(this.busyChatIds.delete(e),!this.destroyed)this.syncUi()}}async handleTogglePause(){let e=this.context?.chatId,t=this.context?.armedScene??null;if(this.destroyed||!e||!t||this.busyChatIds.has(e))return;this.busyChatIds.add(e),this.localError=null,this.syncUi();try{let n=t.status==="paused"?await this.callbacks.onResumeScene(e):await this.callbacks.onPauseScene(e);if(!this.destroyed&&this.context?.chatId===e)this.context={...this.context,armedScene:n}}catch(n){if(!this.destroyed&&this.context?.chatId===e)this.localError=n instanceof Error?n.message:String(n)}finally{if(this.busyChatIds.delete(e),!this.destroyed)this.syncUi()}}async handleDropNextTurn(){let e=this.context?.chatId,t=this.context?.armedScene??null;if(this.destroyed||!e||!t||this.busyChatIds.has(e))return;this.busyChatIds.add(e),this.localError=null,this.syncUi();try{let n=await this.callbacks.onDropNextTurn(e);if(!this.destroyed&&this.context?.chatId===e){if(this.context={...this.context,armedScene:n},n)this.pacing=n.pacing}}catch(n){if(!this.destroyed&&this.context?.chatId===e)this.localError=n instanceof Error?n.message:String(n)}finally{if(this.busyChatIds.delete(e),!this.destroyed)this.syncUi()}}async handleBannerDropNow(){let e=this.context?.chatId,t=this.context?.armedScene??null;if(this.destroyed||!e||!t||this.busyChatIds.has(e))return;this.busyChatIds.add(e),this.localError=null,this.syncUi();try{await this.callbacks.onDropSceneNow({chatId:e,greetingSource:t.greetingSource,selectedGreetingKey:t.selectedGreetingKey??null,greetingLabel:t.greetingLabel,rawGreetingText:t.rawGreetingText,speakerCharacterId:t.speakerCharacterId??null,speakerCharacterName:t.speakerCharacterName??null,delivery:t.delivery,transitionNote:t.transitionNote,adjustmentMode:t.adjustmentMode,customDirection:t.customDirection,keepMediaIntact:t.keepMediaIntact??this.settings?.guidedScene?.keepMediaIntact??!0,draftLocked:t.draftLocked,lockedDraftText:t.lockedDraftText,previewText:t.lockedDraftText??void 0,dropTarget:"new_message",activeConnectionId:this.callbacks.getActiveConnectionId()})}catch(n){if(!this.destroyed&&this.context?.chatId===e)this.localError=n instanceof Error?n.message:String(n)}finally{if(this.busyChatIds.delete(e),!this.destroyed)this.syncUi()}}async handleCancelSteering(){let e=this.context?.chatId;if(this.destroyed||!e||this.busyChatIds.has(e))return;this.busyChatIds.add(e),this.localError=null,this.syncUi();try{if(await this.callbacks.onCancelScene(e),!this.destroyed&&this.context?.chatId===e)this.context={...this.context,armedScene:null},this.hydratedArmedAt=null}catch(t){if(!this.destroyed&&this.context?.chatId===e)this.localError=t instanceof Error?t.message:String(t)}finally{if(this.busyChatIds.delete(e),!this.destroyed)this.syncUi()}}destroy(){if(this.destroyed)return;this.destroyed=!0,this.busyChatIds.clear(),this.previewSeq+=1,this.previewTextAreaHandle?.destroy(),this.previewTextAreaHandle=null,this.greetingSelectHandle?.destroy(),this.greetingSelectHandle=null,this.speakerSelectHandle?.destroy(),this.speakerSelectHandle=null,this.pacingSelectHandle?.destroy(),this.pacingSelectHandle=null,this.deliverySelectHandle?.destroy(),this.deliverySelectHandle=null,this.adjustmentSelectHandle?.destroy(),this.adjustmentSelectHandle=null,this.dropTargetSelectHandle?.destroy(),this.dropTargetSelectHandle=null,this.root.remove()}}var ji=1;function Wi(e){return`Use custom model: "${e}"`}function gn(){if(typeof window<"u")return window;if(typeof document<"u")return document.defaultView;return null}function Xi(){let e=gn(),t=typeof getComputedStyle==="function"?getComputedStyle:e?.getComputedStyle?.bind(e);if(!t||typeof document>"u")return 1;let n=(a)=>{if(!a)return NaN;let h=t(a);if(!h||typeof h.getPropertyValue!=="function")return NaN;let u=parseFloat(h.getPropertyValue("--lumiverse-ui-scale"));return Number.isFinite(u)&&u>0?u:NaN},r=n(document.documentElement);if(Number.isFinite(r)&&r!==1)return r;let i=n(document.body);if(Number.isFinite(i)&&i!==1)return i;let s=document.body?t(document.body):null,o=s?parseFloat(s.zoom):NaN;if(Number.isFinite(o)&&o>0&&o!==1)return o;let p=s&&typeof s.getPropertyValue==="function"?parseFloat(s.getPropertyValue("scale")):NaN;if(Number.isFinite(p)&&p>0&&p!==1)return p;return 1}function _e(e){if(!e||typeof e.focus!=="function")return;try{e.focus({preventScroll:!0})}catch{e.focus()}}function Jn(e,t){let n=t.offsetTop,r=n+t.offsetHeight,i=e.scrollTop,s=i+e.clientHeight;if(n<i)e.scrollTop=n;else if(r>s)e.scrollTop=Math.max(0,r-e.clientHeight)}function qi(e){if(typeof window<"u"&&e===window)return!0;if(typeof document>"u")return!1;return e===document||e===document.documentElement||e===document.body}function Ft(e,t){let r=`${`gg-picker-${ji++}`}-list`,i={...t},s=!1,o=!1,p="",a=-1,h=[],u=0,g=null,y=null,c=null,d=null,x=null,S=document.createElement("div");S.className="gg-picker-wrap";let w=document.createElement("div");w.className="gg-picker-row";let T=document.createElement("button");T.type="button",T.className="gg-picker-trigger",T.setAttribute("role","combobox"),T.setAttribute("aria-haspopup","listbox"),T.setAttribute("aria-expanded","false");let P=document.createElement("span");P.className="gg-picker-trigger-label";let E=document.createElement("span");E.className="gg-picker-chevron",E.setAttribute("aria-hidden","true"),E.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',T.append(P,E),w.append(T),S.append(w);let D=null,N=(R)=>{if(R.preventDefault(),R.stopPropagation(),s||i.disabled||i.loading)return;i.onRefresh?.()},_=()=>{T.disabled=Boolean(i.disabled),T.setAttribute("aria-label",i.ariaLabel),T.setAttribute("aria-expanded",o?"true":"false");let R=i.options.find((A)=>A.value===i.value);if(R)P.textContent=R.label,P.classList.remove("gg-picker-trigger-placeholder"),T.title=R.sublabel?`${R.label} — ${R.sublabel}`:R.label;else if(i.value!=="")P.textContent=i.value,P.classList.remove("gg-picker-trigger-placeholder"),T.title=i.value;else P.textContent=i.placeholder??"Select...",P.classList.add("gg-picker-trigger-placeholder"),T.title=i.placeholder??"";if(i.showRefresh){if(!D)D=document.createElement("button"),D.type="button",D.className="gg-picker-refresh-btn",D.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',D.addEventListener("click",N),w.append(D);let A=i.refreshTitle??"Refresh options";D.title=A,D.setAttribute("aria-label",A),D.disabled=Boolean(i.disabled||i.loading),D.classList.toggle("is-loading",Boolean(i.loading))}else if(D)D.removeEventListener("click",N),D.remove(),D=null},v=()=>{let R=i.searchThreshold??8;return Boolean(i.forceSearch)||i.options.length>R||p.length>0},L=(R=!1)=>{let A=null;for(let H=0;H<h.length;H+=1){let U=h[H],Z=H===a&&!U.disabled;if(U.el.classList.toggle("is-active",Z),Z){if(A=U.el.id,R&&d)Jn(d,U.el)}}if(c)if(A)c.setAttribute("aria-activedescendant",A);else c.removeAttribute("aria-activedescendant")},z=(R,A)=>{let H=h.length;if(H===0)return-1;let U=R;for(let Z=0;Z<H;Z+=1)if(U=(U+A+H)%H,!h[U]?.disabled)return U;return-1},B=(R)=>{let A=h.length;if(A===0)return-1;if(!R){for(let H=0;H<A;H+=1)if(!h[H]?.disabled)return H}else for(let H=A-1;H>=0;H-=1)if(!h[H]?.disabled)return H;return-1},I=(R)=>{let A=i.value!==R;if(i.value=R,_(),j({restoreFocus:!0}),A)i.onChange(R)},C=()=>{if(!o||!g||!d||!T.isConnected)return;if(g.style.maxHeight)g.style.maxHeight="";if(d.style.maxHeight)d.style.maxHeight="";let R=T.getBoundingClientRect(),A=Xi(),H=gn(),U=H&&typeof H.innerWidth==="number"?H.innerWidth:document.documentElement?.clientWidth||1024,Z=H&&typeof H.innerHeight==="number"?H.innerHeight:document.documentElement?.clientHeight||768,M=H?.visualViewport,J=M&&Number.isFinite(M.offsetLeft)?M.offsetLeft:0,de=M&&Number.isFinite(M.offsetTop)?M.offsetTop:0,F=M&&Number.isFinite(M.width)&&M.width>0?M.width:U,we=M&&Number.isFinite(M.height)&&M.height>0?M.height:Z;if(R.width>0){let Fe=Math.max(180,Math.ceil(R.width/A));g.style.minWidth=`${Fe}px`}else g.style.minWidth="";let W=g.offsetWidth||220,le=g.offsetHeight||200,te=W*A,re=le*A,Y=4,Ce=8,ye=Math.max(J+Ce,J+F-te-Ce),ht=Math.max(J+Ce,Math.min(R.left,ye)),Ge=de+we-R.bottom,gt=R.top-de,He=Math.min(re,320*A)+Y*A+Ce,xe=Ge<He&&gt>Ge,Te="",Be="",tt;if(xe)Be=`${(Z-R.top)/A+Y}px`,tt=Math.max(80,gt-Y*A-Ce);else{let Fe=Math.max((de+Ce)/A,R.bottom/A+Y);Te=`${Fe}px`,tt=Math.max(80,de+we-Fe*A-Ce)}let Ae=Math.max(110,Math.floor(tt/A)),Pe=y?y.offsetHeight:0,Kt=Math.min(260,Math.max(72,Ae-Pe-10));g.style.left=`${ht/A}px`,g.style.top=Te,g.style.bottom=Be,g.style.maxHeight=`${Ae}px`,d.style.maxHeight=`${Kt}px`},k=()=>{if(!g)return;let R=v();if(R&&!y){y=document.createElement("div"),y.className="gg-picker-search-row",c=document.createElement("input"),c.type="search",c.className="gg-picker-search-input",c.autocomplete="off",c.setAttribute("autocorrect","off"),c.setAttribute("autocapitalize","off"),c.setAttribute("spellcheck","false"),c.setAttribute("aria-controls",r),c.value=p;let A=null;c.addEventListener("touchstart",(H)=>{if(!c||c.disabled){A=null;return}if(document.activeElement===c){A=null;return}if(H.touches.length!==1){A=null;return}let U=H.touches[0];if(!U)return;A={id:U.identifier,x:U.clientX,y:U.clientY,moved:!1}}),c.addEventListener("touchmove",(H)=>{if(!A)return;for(let U=0;U<H.changedTouches.length;U+=1){let Z=H.changedTouches[U];if(Z&&Z.identifier===A.id){if(Math.hypot(Z.clientX-A.x,Z.clientY-A.y)>10)A.moved=!0;break}}}),c.addEventListener("touchend",(H)=>{let U=A;if(A=null,!U||U.moved||!c||c.disabled)return;if(H.touches.length>0)return;let Z=null;for(let M=0;M<H.changedTouches.length;M+=1){let J=H.changedTouches[M];if(J&&J.identifier===U.id){Z=J;break}}if(!Z)return;if(Math.hypot(Z.clientX-U.x,Z.clientY-U.y)>10)return;if(document.activeElement!==c){if(H.cancelable&&!H.defaultPrevented)H.preventDefault();_e(c)}}),c.addEventListener("touchcancel",()=>{A=null}),c.addEventListener("input",()=>{if(!c)return;p=c.value,K(),C()}),y.append(c),g.prepend(y)}else if(!R&&y)y.remove(),y=null,c=null;if(c){let A=i.searchPlaceholder??"Search...";if(c.placeholder=A,c.setAttribute("aria-label",i.searchPlaceholder??`Search ${i.ariaLabel}`),c.value!==p)c.value=p}},K=()=>{if(!d)return;let R=a>=0&&h[a]?h[a].value:null;d.innerHTML="",h=[];let A=p.trim(),H=A.toLowerCase(),U=H?i.options.filter((F)=>F.label.toLowerCase().includes(H)||F.value.toLowerCase().includes(H)||(F.sublabel?.toLowerCase().includes(H)??!1)):i.options,Z=A.length>0&&i.options.some((F)=>F.value===A),M=Boolean(i.allowCustomValue)&&A.length>0&&!Z;if(i.loading){let F=document.createElement("div");F.className="gg-picker-empty",F.textContent=i.loadingMessage??"Loading...",d.append(F)}let J=(F,we,W)=>{let le=document.createElement("div");if(le.className="gg-picker-option",W)le.classList.add("is-custom"),le.setAttribute("data-gg-picker-custom","true");if(F.disabled)le.classList.add("is-disabled"),le.setAttribute("aria-disabled","true");let te=!W&&F.value===i.value;if(te)le.classList.add("is-selected");le.id=`${r}-opt-${we}`,le.setAttribute("role","option"),le.setAttribute("tabindex","-1"),le.setAttribute("aria-selected",te?"true":"false"),le.setAttribute("data-value",F.value);let re=document.createElement("span");if(re.className="gg-picker-option-label",re.textContent=F.label,le.append(re),F.sublabel){let Y=document.createElement("span");Y.className="gg-picker-option-sublabel",Y.textContent=F.sublabel,le.append(Y)}le.addEventListener("mouseenter",()=>{if(F.disabled)return;a=we,L(!1)}),le.addEventListener("click",(Y)=>{if(Y.preventDefault(),Y.stopPropagation(),F.disabled)return;I(F.value)}),d.append(le),h.push({value:F.value,disabled:Boolean(F.disabled),isCustom:W,el:le})};for(let F of U)J(F,h.length,!1);if(M){let F=i.customValueLabel??Wi;J({value:A,label:F(A)},h.length,!0)}if(h.length===0&&!i.loading){let F=document.createElement("div");F.className="gg-picker-empty",F.textContent=i.options.length===0?i.emptyMessage??"No options available":i.noResultsMessage??"No matching results",d.append(F)}let de=-1;if(R!==null)de=h.findIndex((F)=>!F.disabled&&F.value===R);if(de===-1)de=h.findIndex((F)=>!F.disabled&&!F.isCustom&&F.value===i.value);if(de===-1)de=h.findIndex((F)=>!F.disabled);a=de,L(!1)},j=(R)=>{if(!o)return;if(o=!1,p="",a=-1,h=[],x)x(),x=null;if(g)g.remove(),g=null;if(y=null,c=null,d=null,T.setAttribute("aria-expanded","false"),T.removeAttribute("aria-controls"),R.restoreFocus&&T.isConnected&&!T.disabled)_e(T);i.onOpenChange?.(!1)},ae=(R)=>{if(R.preventDefault(),R.stopPropagation(),p.length>0){if(p="",c)c.value="";k(),K(),C();return}j({restoreFocus:!0})},q=()=>{if(s||i.disabled||o)return;if(typeof document>"u"||!document.body)return;o=!0,p="",a=-1,g=document.createElement("div"),g.className="gg-picker-popover",g.setAttribute("data-gg-picker-portal","true"),d=document.createElement("div"),d.className="gg-picker-list",d.id=r,d.setAttribute("role","listbox"),d.setAttribute("tabindex","-1"),d.setAttribute("aria-label",i.ariaLabel),g.append(d),k(),K(),document.body.append(g),T.setAttribute("aria-expanded","true"),T.setAttribute("aria-controls",r),C();let R=a>=0?h[a]:void 0;if(R&&!R.disabled){if(d)Jn(d,R.el);_e(R.el)}else _e(d);let A=gn(),H=A?.visualViewport??null,U=null,Z=()=>{if(typeof requestAnimationFrame==="function"){if(U!==null)return;U=requestAnimationFrame(()=>{if(U=null,!o||s)return;if(!T.isConnected||i.disabled){j({restoreFocus:!1});return}C()})}else{if(!T.isConnected||i.disabled){j({restoreFocus:!1});return}C()}},M=()=>{Z()},J=()=>{u=Date.now(),Z()},de=()=>{Z()},F=(te)=>{let re=te.target;if(g&&re&&typeof re.nodeType==="number"&&g.contains(re))return;Z()},we=(te)=>{let re=te.target;if(!re)return;if(qi(re))return;if(typeof re.nodeType==="number"&&(g&&g.contains(re)||re===T||T.contains(re)))return;if(Date.now()-u<350)return;j({restoreFocus:!1})},W=(te)=>{let re=c!==null&&te.target===c;if(te.key==="ArrowDown"){te.preventDefault(),te.stopPropagation();let Y=z(a,1);if(Y===-1)return;if(a=Y,L(!0),!re)_e(h[Y]?.el);return}if(te.key==="ArrowUp"){te.preventDefault(),te.stopPropagation();let Y=z(a===-1?0:a,-1);if(Y===-1)return;if(a=Y,L(!0),!re)_e(h[Y]?.el);return}if(te.key==="Home"){if(re&&p.length>0)return;te.preventDefault(),te.stopPropagation();let Y=B(!1);if(Y===-1)return;if(a=Y,L(!0),!re)_e(h[Y]?.el);return}if(te.key==="End"){if(re&&p.length>0)return;te.preventDefault(),te.stopPropagation();let Y=B(!0);if(Y===-1)return;if(a=Y,L(!0),!re)_e(h[Y]?.el);return}if(te.key==="Enter"){te.preventDefault(),te.stopPropagation();let Y=a>=0?h[a]:void 0;if(Y&&!Y.disabled){I(Y.value);return}let Ce=p.trim();if(i.allowCustomValue&&Ce.length>0&&!i.options.some((ye)=>ye.value===Ce))I(Ce);return}if(te.key==="Escape"){ae(te);return}if(te.key==="Tab")j({restoreFocus:!1})},le=(te)=>{if(!o)return;if(te.key==="Escape")ae(te)};g.addEventListener("keydown",W),document.addEventListener("keydown",le,!0),document.addEventListener("pointerdown",we,!0),document.addEventListener("scroll",F,{capture:!0,passive:!0}),A?.addEventListener("resize",M),H?.addEventListener("resize",J),H?.addEventListener("scroll",de),x=()=>{if(U!==null&&typeof cancelAnimationFrame==="function")cancelAnimationFrame(U),U=null;g?.removeEventListener("keydown",W),document.removeEventListener("keydown",le,!0),document.removeEventListener("pointerdown",we,!0),document.removeEventListener("scroll",F,{capture:!0}),A?.removeEventListener("resize",M),H?.removeEventListener("resize",J),H?.removeEventListener("scroll",de)},i.onOpen?.(),i.onOpenChange?.(!0)},pe=(R)=>{if(R.preventDefault(),R.stopPropagation(),s||i.disabled)return;if(o)j({restoreFocus:!0});else q()},he=(R)=>{if(s||i.disabled)return;if(R.key==="ArrowDown"||R.key==="ArrowUp"||R.key==="Enter"||R.key===" "){if(R.preventDefault(),R.stopPropagation(),!o)q()}else if(R.key==="Escape"&&o)ae(R)};return T.addEventListener("click",pe),T.addEventListener("keydown",he),_(),e.append(S),{getValue(){return i.value},update(R){if(s)return;if(i={...i,...R},_(),i.disabled&&o){j({restoreFocus:!1});return}if(o&&g&&d){let A=c!==null&&document.activeElement===c,H=!A&&document.activeElement!==null&&g.contains(document.activeElement);if(k(),K(),C(),A&&c?.isConnected)_e(c);else if(H){let U=a>=0?h[a]:void 0;if(U&&!U.disabled)_e(U.el);else _e(d)}}},open(){q()},close(){j({restoreFocus:!1})},isOpen(){return o},destroy(){if(s)return;if(j({restoreFocus:!1}),s=!0,T.removeEventListener("click",pe),T.removeEventListener("keydown",he),D)D.removeEventListener("click",N),D=null;S.remove()}}}var We=[{id:"guided_scene",label:"Guided Scene",iconSvg:lt.scene}],Qn=[{value:"system",label:"System"},{value:"user",label:"User"},{value:"assistant",label:"Assistant"}],Yi=ft.map((e)=>({value:e.value,label:e.label,sublabel:e.sublabel})),Zi=qt.map((e)=>({value:e.value,label:e.label,sublabel:e.sublabel})),Ji=Hn.map((e)=>({value:e.value,label:e.label,sublabel:e.sublabel})),Qi=Bn.map((e)=>({value:e.value,label:e.label,sublabel:e.sublabel}));class mn{ctx;handlers;tab;handles=[];expandableTextAreas=new Set;currentSettings=null;expandedSections=new Set;debounceTimers=new Map;orderStateTags=new Map;shellEl=null;navEl=null;navButtons=new Map;navArmedDotEl=null;subNavButtons=new Map;subNavArmedDotEl=null;stickyNoticeSlotEl=null;bodyScrollEl=null;basicViewEl=null;advancedViewEl=null;basicHostEl=null;sceneWorkbenchHostEl=null;sceneSettingsHostEl=null;activeTab="basic";activeAdvancedSubTab="guided_scene";scenePanel=null;armedScene=null;sceneContext=null;sceneContextError=null;sceneLoading=!1;sceneActiveRun=null;rootEl=null;noticeEl=null;recoveryUi=null;pendingView=null;pendingFocusRestore=null;pendingGeneralFocusRestore=null;pointerActiveInDrawer=!1;pointerReleaseCleanup=null;pointerFallbackTimer=null;pendingViewFlushTimer=null;tabConnectionCleanups=new Set;noticeText="";noticeKind="info";recoveryBusy=!1;openPickerCount=0;mobileFocusGuardCleanup=null;destroyed=!1;onFocusOut;onPointerDownInDrawer;constructor(e,t){this.ctx=e;this.handlers=t;this.tab=e.ui.registerDrawerTab({id:"guided-generations-settings",title:"Guided Generations",shortName:"Guided",description:"Configure input-bar guided action buttons, per-option API profiles & presets, and Guided Scene transitions.",keywords:["guided","scene","greeting","steering","continue","regenerate","swipe","impersonate","recovery","preset","profile"],iconSvg:Un});let n=()=>{if(this.pointerFallbackTimer!==null)clearTimeout(this.pointerFallbackTimer),this.pointerFallbackTimer=null;if(this.pointerReleaseCleanup){let r=this.pointerReleaseCleanup;this.pointerReleaseCleanup=null,r()}};this.onPointerDownInDrawer=()=>{if(this.destroyed||this.pointerActiveInDrawer)return;if(this.pointerActiveInDrawer=!0,n(),typeof document>"u"){this.pointerActiveInDrawer=!1;return}let r=typeof window<"u"?window:document.defaultView,i=()=>{if(n(),this.pendingViewFlushTimer!==null)clearTimeout(this.pendingViewFlushTimer);this.pendingViewFlushTimer=setTimeout(()=>{this.pendingViewFlushTimer=null,this.pointerActiveInDrawer=!1,this.flushPendingViewIfIdle()},0)},s=()=>{n(),this.pointerActiveInDrawer=!1,this.flushPendingViewIfIdle()};document.addEventListener("pointerup",i,!0),document.addEventListener("pointercancel",i,!0),document.addEventListener("mouseup",i,!0),r?.addEventListener("blur",s),this.pointerReleaseCleanup=()=>{document.removeEventListener("pointerup",i,!0),document.removeEventListener("pointercancel",i,!0),document.removeEventListener("mouseup",i,!0),r?.removeEventListener("blur",s)},this.pointerFallbackTimer=setTimeout(()=>{n(),this.pointerActiveInDrawer=!1,this.flushPendingViewIfIdle()},3000)},this.onFocusOut=(r)=>{if(this.destroyed)return;let i=r.relatedTarget;if(this.debounceTimers.size>0&&i!==r.target)this.flushPendingSaves();if(!(Ut(i)&&this.isInsideSettingsRegions(i)&&ei(i))&&this.pendingView)if(this.pointerActiveInDrawer||tr(this.tab.root,i)){if(!this.pointerActiveInDrawer)this.scheduleDeferredPendingViewFlush()}else queueMicrotask(()=>{this.flushPendingViewIfIdle()})},this.tab.root.addEventListener("pointerdown",this.onPointerDownInDrawer),this.tab.root.addEventListener("mousedown",this.onPointerDownInDrawer),this.tab.root.addEventListener("focusout",this.onFocusOut)}getTabId(){return this.tab.tabId}activate(){if(this.destroyed)return;try{this.tab.activate?.()}catch{}}getActiveTab(){return this.activeTab}getActiveAdvancedSubTab(){return this.activeAdvancedSubTab}isShowingGuidedScene(){return this.activeTab==="advanced"&&this.activeAdvancedSubTab==="guided_scene"}setActiveTab(e){if(this.destroyed)return;let t=this.activeTab!==e;if(this.activeTab=e,this.shellEl)this.syncActiveViewVisibility();if(e==="advanced"&&this.activeAdvancedSubTab==="guided_scene")this.ensureScenePanelMounted();if(t)this.handlers.onActiveViewChange?.(this.activeTab,this.activeAdvancedSubTab)}setActiveAdvancedSubTab(e){if(this.destroyed)return;let t=this.activeAdvancedSubTab!==e;if(this.activeAdvancedSubTab=e,this.shellEl)this.syncActiveViewVisibility();if(this.activeTab==="advanced"&&e==="guided_scene")this.ensureScenePanelMounted();if(t&&this.activeTab==="advanced")this.handlers.onActiveViewChange?.(this.activeTab,this.activeAdvancedSubTab)}openGuidedScene(){if(this.destroyed)return;let e=this.isShowingGuidedScene();if(this.activeTab="advanced",this.activeAdvancedSubTab="guided_scene",this.ensureShellMounted(),this.syncActiveViewVisibility(),this.ensureScenePanelMounted(),!e)this.handlers.onActiveViewChange?.("advanced","guided_scene")}setArmedScene(e,t){if(this.destroyed)return;this.armedScene=e,this.syncArmedNavDots();let n=t??e?.chatId??this.sceneContext?.chatId??null;if(n)this.scenePanel?.setArmedState(n,e)}setSceneContext(e,t=null){if(this.destroyed)return;if(this.sceneContext=e,this.sceneContextError=t,e&&e.armedScene!==void 0)this.armedScene=e.armedScene??null,this.syncArmedNavDots();this.scenePanel?.setContext(e,{error:t})}setSceneLoading(e){if(this.destroyed)return;this.sceneLoading=e,this.scenePanel?.setLoading(e)}setSceneActiveRun(e,t=!1){if(this.destroyed)return;this.sceneActiveRun=e,this.scenePanel?.setActiveRun(e,t)}syncSettings(e){if(this.destroyed)return;if(this.currentSettings=e,this.pendingView)this.pendingView={...this.pendingView,settings:e};this.scenePanel?.setSettings(e)}ensureShellMounted(){if(this.shellEl&&this.tab.root.contains(this.shellEl))return;let e=document.createElement("div");e.className="gg-drawer-root";let t=document.createElement("nav");t.className="gg-drawer-nav",t.setAttribute("role","tablist"),t.setAttribute("aria-label","Guided Generations Views");let n=["basic","advanced"];this.navButtons.clear();let r=(c,d,x,S=!1)=>{let w=document.createElement("button");w.type="button",w.id=`gg-nav-tab-${c}`,w.className="gg-drawer-nav-btn",w.setAttribute("role","tab"),w.setAttribute("aria-controls",`gg-nav-panel-${c}`),w.setAttribute("data-gg-nav",c),w.dataset.ggFocusKey=`nav:${c}`;let T=document.createElement("span");T.className="gg-nav-icon",T.setAttribute("aria-hidden","true"),T.innerHTML=x;let P=document.createElement("span");if(P.textContent=d,w.append(T,P),S){let E=document.createElement("span");E.className="gg-nav-armed-dot",E.setAttribute("aria-hidden","true"),E.style.display="none",w.append(E),this.navArmedDotEl=E}return w.addEventListener("click",()=>{this.flushPendingSaves(),this.setActiveTab(c)}),this.navButtons.set(c,w),w};t.append(r("basic","Basic",lt.basic,!1),r("advanced","Advanced",lt.advanced,!0)),t.addEventListener("keydown",(c)=>{let d=n.indexOf(this.activeTab),x=-1;if(c.key==="ArrowRight")x=(d+1)%n.length;else if(c.key==="ArrowLeft")x=(d-1+n.length)%n.length;else if(c.key==="Home")x=0;else if(c.key==="End")x=n.length-1;if(x===-1)return;c.preventDefault();let S=n[x];this.flushPendingSaves(),this.setActiveTab(S),this.navButtons.get(S)?.focus({preventScroll:!0})});let i=document.createElement("div");i.className="gg-drawer-sticky-slot";let s=document.createElement("div");s.className="gg-drawer-body";let o=document.createElement("div");o.id="gg-nav-panel-basic",o.className="gg-drawer-view gg-view-basic",o.setAttribute("role","tabpanel"),o.setAttribute("aria-labelledby","gg-nav-tab-basic"),o.setAttribute("data-gg-view","basic");let p=document.createElement("div");o.append(p);let a=document.createElement("div");a.id="gg-nav-panel-advanced",a.className="gg-drawer-view gg-view-advanced",a.setAttribute("role","tabpanel"),a.setAttribute("aria-labelledby","gg-nav-tab-advanced"),a.setAttribute("data-gg-view","advanced");let h=document.createElement("div");h.className="gg-subnav",h.setAttribute("role","tablist"),h.setAttribute("aria-label","Advanced Guided Features"),this.subNavButtons.clear();for(let c of We){let d=document.createElement("button");d.type="button",d.id=`gg-subnav-tab-${c.id}`,d.className="gg-subnav-btn",d.setAttribute("role","tab"),d.setAttribute("aria-controls",`gg-subnav-panel-${c.id}`),d.setAttribute("data-gg-subnav",c.id),d.dataset.ggFocusKey=`subnav:${c.id}`;let x=document.createElement("span");x.setAttribute("aria-hidden","true"),x.style.display="inline-flex",x.innerHTML=c.iconSvg;let S=document.createElement("span");if(S.textContent=c.label,d.append(x,S),c.id==="guided_scene"){let w=document.createElement("span");w.className="gg-nav-armed-dot",w.setAttribute("aria-hidden","true"),w.style.display="none",d.append(w),this.subNavArmedDotEl=w}d.addEventListener("click",()=>{this.flushPendingSaves(),this.setActiveAdvancedSubTab(c.id)}),this.subNavButtons.set(c.id,d),h.append(d)}h.addEventListener("keydown",(c)=>{if(We.length===0)return;let d=We.findIndex((w)=>w.id===this.activeAdvancedSubTab),x=-1;if(c.key==="ArrowRight")x=(d+1)%We.length;else if(c.key==="ArrowLeft")x=(d-1+We.length)%We.length;else if(c.key==="Home")x=0;else if(c.key==="End")x=We.length-1;if(x===-1)return;c.preventDefault();let S=We[x].id;this.flushPendingSaves(),this.setActiveAdvancedSubTab(S),this.subNavButtons.get(S)?.focus({preventScroll:!0})});let u=document.createElement("div");u.id="gg-subnav-panel-guided_scene",u.className="gg-drawer-view gg-subview-scene",u.setAttribute("role","tabpanel"),u.setAttribute("aria-labelledby","gg-subnav-tab-guided_scene"),u.setAttribute("data-gg-subview","guided_scene");let g=document.createElement("div");g.className="gg-scene-workbench-host";let y=document.createElement("div");if(y.className="gg-scene-settings-host",u.append(g,y),a.append(h,u),s.append(o,a),e.append(t,i,s),this.shellEl=e,this.navEl=t,this.stickyNoticeSlotEl=i,this.bodyScrollEl=s,this.basicViewEl=o,this.advancedViewEl=a,this.basicHostEl=p,this.sceneWorkbenchHostEl=g,this.sceneSettingsHostEl=y,this.mobileFocusGuardCleanup)this.mobileFocusGuardCleanup(),this.mobileFocusGuardCleanup=null;if(this.tab.root.replaceChildren(e),this.mobileFocusGuardCleanup=Ot({root:e,scrollContainer:s,outerScrollParent:this.tab.root.parentElement,keyboardEvents:this.ctx.ui?.events}),this.scenePanel)this.sceneWorkbenchHostEl.replaceChildren(this.scenePanel.getElement());this.syncActiveViewVisibility(),this.syncArmedNavDots(),this.syncNoticeElement()}ensureScenePanelMounted(){if(this.destroyed||!this.handlers.scene)return;if(this.ensureShellMounted(),!this.sceneWorkbenchHostEl)return;if(this.scenePanel){if(this.scenePanel.getElement().parentElement!==this.sceneWorkbenchHostEl)this.sceneWorkbenchHostEl.replaceChildren(this.scenePanel.getElement());return}if(this.scenePanel=new hn(this.ctx,this.handlers.scene),this.sceneWorkbenchHostEl.replaceChildren(this.scenePanel.getElement()),this.currentSettings)this.scenePanel.setSettings(this.currentSettings);if(this.scenePanel.setActiveRun(this.sceneActiveRun),this.scenePanel.setLoading(this.sceneLoading),this.sceneContext||this.sceneContextError)this.scenePanel.setContext(this.sceneContext,{error:this.sceneContextError});else if(this.armedScene)this.scenePanel.setArmedState(this.armedScene.chatId,this.armedScene)}syncActiveViewVisibility(){for(let[e,t]of this.navButtons.entries()){let n=e===this.activeTab;t.classList.toggle("is-active",n),t.setAttribute("aria-selected",String(n)),t.tabIndex=n?0:-1}for(let[e,t]of this.subNavButtons.entries()){let n=e===this.activeAdvancedSubTab;t.classList.toggle("is-active",n),t.setAttribute("aria-selected",String(n)),t.tabIndex=n?0:-1}if(this.basicViewEl)this.basicViewEl.classList.toggle("is-hidden",this.activeTab!=="basic");if(this.advancedViewEl)this.advancedViewEl.classList.toggle("is-hidden",this.activeTab!=="advanced")}syncArmedNavDots(){let e=this.armedScene,t=e?.status==="paused",n=(r)=>{if(!r)return;if(!e){r.style.display="none",r.classList.remove("is-paused");return}r.style.display="",r.classList.toggle("is-paused",t)};n(this.navArmedDotEl),n(this.subNavArmedDotEl)}scheduleDeferredPendingViewFlush(){if(this.destroyed||this.pendingViewFlushTimer!==null)return;this.pendingViewFlushTimer=setTimeout(()=>{this.pendingViewFlushTimer=null,this.flushPendingViewIfIdle()},0)}flushPendingViewIfIdle(){if(this.destroyed||this.pointerActiveInDrawer)return;if(this.pendingView&&!this.isEditingDrawerInput()){let e=this.currentSettings?{...this.pendingView,settings:this.currentSettings}:this.pendingView;this.pendingView=null,this.render(e,{force:!0})}}onActivate(e){return this.tab.onActivate(e)}isTabConnected(){if(this.destroyed)return!1;if(this.tab.root?.isConnected)return!0;try{let e=this.ctx.ui?.getTabLocation?.(this.tab.tabId);if(e&&e.kind!=="main-drawer")return!0}catch{}try{let e=this.ctx.ui?.events?.getDrawerState?.();if(e?.open&&e.tabId===this.tab.tabId)return!0}catch{}return!1}observeTabConnection(e){if(this.destroyed||typeof IntersectionObserver!=="function")return()=>{};let t=!0,n=()=>{if(!t)return;t=!1,this.tabConnectionCleanups.delete(n),r.disconnect()},r=new IntersectionObserver((i)=>{if(!t||this.destroyed){n();return}if(i.some((s)=>s.isIntersecting)||this.isTabConnected())n(),e()},{threshold:0});return this.tabConnectionCleanups.add(n),r.observe(this.tab.root),n}setNotice(e,t="info"){this.noticeText=e,this.noticeKind=t,this.syncNoticeElement()}syncNoticeElement(){if(this.destroyed||!this.stickyNoticeSlotEl)return;if(!this.noticeText){this.noticeEl?.remove(),this.noticeEl=null;return}if(!this.noticeEl)this.noticeEl=document.createElement("div"),this.stickyNoticeSlotEl.append(this.noticeEl);if(this.noticeEl.className=`gg-notice${this.noticeKind==="error"?" is-error":this.noticeKind==="warn"?" is-warn":""}`,this.noticeKind==="error"||this.noticeKind==="warn")this.noticeEl.setAttribute("role","alert"),this.noticeEl.setAttribute("aria-live","assertive");else this.noticeEl.setAttribute("role","status"),this.noticeEl.setAttribute("aria-live","polite");this.noticeEl.textContent=this.noticeText}setRecoveryBusy(e){if(this.destroyed)return;if(this.recoveryBusy=e,!this.recoveryUi)return;if(this.recoveryUi.clearBtn.disabled=e||this.recoveryUi.recoveryCount===0,this.recoveryUi.listEl)for(let t of this.recoveryUi.listEl.querySelectorAll("button"))t.disabled=e}updateRecovery(e,t){if(this.destroyed)return;if(this.pendingView)this.pendingView={...this.pendingView,recovery:[...e]};if(!this.recoveryUi)return;let n=t?.inputRecovery.maxEntries??this.currentSettings?.inputRecovery.maxEntries??10;this.recoveryUi.maxEntries=n,this.recoveryUi.recoveryCount=e.length,this.recoveryUi.setBadge(e.length>0?String(e.length):"",e.length===0),this.recoveryUi.countLabel.textContent=e.length>0?`Saved inputs (${e.length}/${n}):`:"No saved inputs yet.",this.recoveryUi.clearBtn.disabled=this.recoveryBusy||e.length===0,this.syncRecoveryList(e)}isInsideSettingsRegions(e){if(!e)return!1;return Boolean(this.basicHostEl&&this.basicHostEl.contains(e)||this.sceneSettingsHostEl&&this.sceneSettingsHostEl.contains(e))}handlePickerOpenChange(e){if(e){this.openPickerCount+=1;return}if(this.openPickerCount=Math.max(0,this.openPickerCount-1),this.openPickerCount===0&&this.pendingView&&!this.destroyed)queueMicrotask(()=>{this.flushPendingViewIfIdle()})}isEditingDrawerInput(){if(this.debounceTimers.size>0||this.openPickerCount>0)return!0;for(let n of this.expandableTextAreas)if(n.isModalOpen())return!0;let e='[aria-expanded="true"]:not(.gg-card-header):not(.gg-sub-disclosure-btn), [role="listbox"]';if(this.basicHostEl&&this.basicHostEl.querySelector(e)!==null||this.sceneSettingsHostEl&&this.sceneSettingsHostEl.querySelector(e)!==null)return!0;let t=typeof document<"u"?document.activeElement:null;return Boolean(Ut(t)&&this.isInsideSettingsRegions(t)&&ei(t))}captureOrderButtonFocus(){let e=typeof document<"u"?document.activeElement:null;if(!Ut(e)||!this.isInsideSettingsRegions(e))return;if(!this.pendingFocusRestore&&e.tagName==="BUTTON"){let t=e,n=t.dataset.ggMove;if(n==="up"||n==="down"){let i=t.closest("[data-gg-order-id]")?.getAttribute("data-gg-order-id");if(i){this.pendingFocusRestore={optionId:i,button:n};return}}}if(!this.pendingFocusRestore&&!this.pendingGeneralFocusRestore){let t=e.getAttribute("data-gg-focus-key")??void 0,n=e.getAttribute("aria-label")??void 0;if(t||n)this.pendingGeneralFocusRestore={focusKey:t,tagName:e.tagName,ariaLabel:n}}}render(e,t){if(this.destroyed)return;if(!t?.force&&this.rootEl!==null&&this.currentSettings!==null&&this.isEditingDrawerInput()){if(e)this.pendingView=e,this.updateRecovery(e.recovery,e.settings);return}if(this.pendingView=null,this.pendingViewFlushTimer!==null)clearTimeout(this.pendingViewFlushTimer),this.pendingViewFlushTimer=null;this.captureOrderButtonFocus();let n=e;if(t?.force&&this.debounceTimers.size>0){if(this.flushPendingSaves(),n&&this.currentSettings)n={...n,settings:this.currentSettings}}else this.cancelPendingSaves();if(this.clearComponentHandles(),this.orderStateTags.clear(),this.recoveryUi=null,this.currentSettings=n?.settings??null,this.ensureShellMounted(),n?.settings)this.scenePanel?.setSettings(n.settings);if(this.isShowingGuidedScene())this.ensureScenePanelMounted();let r=document.createElement("div");r.className="gg-drawer",this.rootEl=r,this.basicHostEl.replaceChildren(r),this.sceneSettingsHostEl.replaceChildren();let i=document.createElement("header");i.className="gg-header";let s=document.createElement("div"),o=document.createElement("h2");o.textContent="Guided Generations";let p=document.createElement("p");p.className="gg-muted",p.textContent="Enabled options appear on the composer action bar. Each option uses its own connection profile, model, and preset without altering your active chat.",s.append(o,p);let a=document.createElement("button");if(a.type="button",a.className="gg-btn-sm",a.dataset.ggFocusKey="refresh",a.textContent="Refresh",a.addEventListener("click",()=>{this.flushPendingSaves(),this.handlers.onRefresh()}),i.append(s,a),r.append(i),this.syncNoticeElement(),!n){let d=document.createElement("p");d.className="gg-muted",d.textContent="Loading Guided Generations settings…",r.append(d),this.restoreCapturedFocus(this.shellEl);return}let h=[];if(!n.permissions.generation)h.push("generation");if(!n.permissions.chats)h.push("chats");if(!n.permissions.chat_mutation)h.push("chat_mutation");if(!n.permissions.presets)h.push("presets");if(h.length>0){let d=document.createElement("div");d.className="gg-notice is-warn",d.setAttribute("role","alert"),d.setAttribute("aria-live","assertive"),d.textContent=`Missing extension permissions (${h.join(", ")}). Grant all permissions in Extension Manager so actions and dropdowns work properly.`,r.append(d)}let u=[],g=[];if(n.permissions.interceptor===!1)u.push("interceptor"),g.push("preset-aware guidance placement (pre-history, in-history, before/after post-history) and swipe turn matching fall back to basic heuristic placement");if(n.permissions.regex_scripts===!1)u.push("regex_scripts"),g.push("Lumiverse regex scripts are skipped on guidance prompts and generated/impersonated outputs");if(u.length>0){let d=document.createElement("div");d.className="gg-notice is-warn",d.setAttribute("role","alert"),d.setAttribute("aria-live","assertive"),d.textContent=`Optional permissions not granted (${u.join(", ")}): ${g.join("; ")}. Grant them in Extension Manager for full functionality.`,r.append(d)}if(n.catalogWarnings&&n.catalogWarnings.length>0){let d=document.createElement("div");d.className="gg-notice is-warn",d.setAttribute("role","alert"),d.setAttribute("aria-live","assertive"),d.textContent=n.catalogWarnings.join(" "),r.append(d)}let y=ar(n.connections),c=or(n.presets);this.renderToolbarLayoutSection(r,n.settings);for(let d of _t)this.renderActionSection(r,n.settings,d,n.connections,y,c,Qn);this.renderRecoverySection(r,n.settings,n.recovery),this.renderGuidedSceneSettingsSection(this.sceneSettingsHostEl,n.settings,n.connections,y,c),this.restoreCapturedFocus(this.shellEl)}restoreCapturedFocus(e){if(this.pendingFocusRestore){let t=this.pendingFocusRestore;this.pendingFocusRestore=null,this.pendingGeneralFocusRestore=null;let n=e.querySelector(`[data-gg-order-id="${t.optionId}"]`),r=n?.querySelector(`button[data-gg-move="${t.button}"]`),i=n?.querySelector(`button[data-gg-move="${t.button==="up"?"down":"up"}"]`);(r&&!r.disabled?r:i&&!i.disabled?i:null)?.focus({preventScroll:!0});return}if(this.pendingGeneralFocusRestore){let t=this.pendingGeneralFocusRestore;this.pendingGeneralFocusRestore=null;let n=null;if(t.focusKey)n=ti(e,"data-gg-focus-key",t.focusKey);if(!n&&t.ariaLabel)n=ti(e,"aria-label",t.ariaLabel,t.tagName);if(n&&!n.disabled)n.focus({preventScroll:!0})}}createCheckboxRow(e){let t=document.createElement("div");t.className="gg-checkbox-row";let n=document.createElement("label");n.className="gg-checkbox-label";let r=document.createElement("input");if(r.type="checkbox",r.className="gg-checkbox",r.checked=e.checked,r.setAttribute("aria-label",e.ariaLabel),e.focusKey)r.dataset.ggFocusKey=e.focusKey;r.addEventListener("change",()=>{e.onChange(r.checked)});let i=document.createElement("span");return i.textContent=e.label,n.append(r,i),t.append(n),{row:t,checkbox:r}}createCollapsibleCard(e,t,n,r,i=!1,s){let o=document.createElement("section");if(o.className="gg-card",o.dataset.ggSectionId=t,this.expandedSections.has(t))o.classList.add("is-expanded");let p=document.createElement("button");p.type="button",p.className="gg-card-header",p.dataset.ggFocusKey=`card-header:${t}`,p.setAttribute("aria-expanded",String(this.expandedSections.has(t)));let a=document.createElement("span");a.className="gg-card-header-left";let h=document.createElement("span");h.className="gg-card-chevron",h.setAttribute("aria-hidden","true"),h.textContent="▸";let u=document.createElement("span");u.textContent=n,a.append(h,u);let g=document.createElement("span");if(g.className=`gg-card-badge${i?" is-muted":""}`,r!==void 0)g.textContent=r;else g.style.display="none";p.append(a,g);let y=document.createElement("div");y.className="gg-card-body-wrap";let c=`gg-card-body-${t}`;y.id=c,p.setAttribute("aria-controls",c);let d=document.createElement("div");return d.className="gg-section-body",y.append(d),p.addEventListener("click",()=>{let x=!o.classList.contains("is-expanded");if(o.classList.toggle("is-expanded",x),p.setAttribute("aria-expanded",String(x)),x)this.expandedSections.add(t);else this.expandedSections.delete(t);s?.(x)}),o.append(p,y),e.append(o),{body:d,setBadge(x,S=!1){g.textContent=x,g.className=`gg-card-badge${S?" is-muted":""}`,g.style.display=x?"":"none"}}}renderToolbarLayoutSection(e,t){let n=vt(t.toolbarPlacement),r=ft.find((x)=>x.value===n)??ft[0],i=this.createCollapsibleCard(e,"toolbar_layout","Toolbar Position & Order",r.shortLabel,!1),s=i.body,o=document.createElement("p");o.className="gg-muted",o.textContent="Choose where the Guided Generations buttons appear on the composer bar and customize their left-to-right order.",s.append(o);let p=(x,S)=>{let T={...this.currentSettings??t,...x};if(this.currentSettings=T,x.toolbarPlacement!==void 0){let P=ft.find((E)=>E.value===x.toolbarPlacement);if(P)i.setBadge(P.shortLabel,!1)}this.handlers.onSaveSettings(T,S)},a=be("Bar Placement");s.append(a.wrap),this.handles.push(this.ctx.components.mountSelect(a.slot,{options:Yi,value:n,ariaLabel:"Toolbar Bar Placement",onChange:(x)=>{p({toolbarPlacement:vt(x)},{rebuildDrawer:!1})}}));let h=be("Button Order (left to right)"),u=document.createElement("div");u.className="gg-order-list";let g=Pt(t.buttonOrder);g.forEach((x,S)=>{let w=document.createElement("div");w.className="gg-order-item",w.setAttribute("data-gg-order-id",x);let T=document.createElement("div");T.className="gg-order-item-left";let P=document.createElement("span");P.className="gg-order-item-icon",P.setAttribute("aria-hidden","true"),P.innerHTML=dt[x];let E=Nn[x],D=x==="input_recovery"?t.inputRecovery.enabled:x==="guided_scene"?Boolean(t.guidedScene?.enabled):Boolean(t.actions[x]?.enabled),N=document.createElement("span");N.className="gg-order-item-label",N.textContent=E;let _=document.createElement("span");_.className="gg-order-item-state",_.textContent=D?"Visible":"Hidden",this.orderStateTags.set(x,_),T.append(P,N,_);let v=document.createElement("div");v.className="gg-order-item-controls";let L=(I)=>{let C=S+I;if(C<0||C>=g.length)return;this.flushPendingSaves();let k=[...g],[K]=k.splice(S,1);if(!K)return;k.splice(C,0,K);let j=I===-1?C===0?"down":"up":C===k.length-1?"up":"down";this.pendingFocusRestore={optionId:K,button:j},p({buttonOrder:k},{rebuildDrawer:!0})},z=document.createElement("button");z.type="button",z.className="gg-icon-btn-sm",z.dataset.ggMove="up",z.textContent="↑",z.title=`Move ${E} left / up`,z.setAttribute("aria-label",`Move ${E} up`),z.disabled=S===0,z.addEventListener("click",()=>L(-1));let B=document.createElement("button");B.type="button",B.className="gg-icon-btn-sm",B.dataset.ggMove="down",B.textContent="↓",B.title=`Move ${E} right / down`,B.setAttribute("aria-label",`Move ${E} down`),B.disabled=S===g.length-1,B.addEventListener("click",()=>L(1)),v.append(z,B),w.append(T,v),u.append(w)});let y=document.createElement("div");y.className="gg-row";let c=document.createElement("span");c.className="gg-muted",c.textContent="Restore default button order & alignment";let d=document.createElement("button");d.type="button",d.className="gg-btn-sm",d.dataset.ggFocusKey="reset-layout",d.textContent="Reset layout",d.addEventListener("click",()=>{this.flushPendingSaves(),p({toolbarPlacement:"after_native",buttonOrder:[...Zt]},{rebuildDrawer:!0})}),y.append(c,d),h.slot.append(u),s.append(h.wrap,y)}mountProfileModelPresetPickers(e){let t=ir(this.ctx),n=e.connectionId,r=this.expandedSections.has(e.sectionId),i=!1,s=!1,o=[],p=0,a=!1,h=null,u=()=>rr(n,e.connections,t),g=async(S)=>{let w=this.handlers.onListConnectionModels;if(!w||a||this.destroyed)return;if(!S?.forceRefresh&&(i||s))return;let T=++p,P=n;s=!0,h?.update({loading:!0});try{let E=await w(P,S);if(a||this.destroyed||T!==p)return;o=Array.isArray(E?.models)?E.models:[],i=!0,s=!1;let D=u();h?.update({loading:!1,placeholder:D,options:Vt(D,o)})}catch{if(a||this.destroyed||T!==p)return;o=[],i=!1,s=!1;let E=u();h?.update({loading:!1,placeholder:E,options:Vt(E,[])})}};this.handles.push({destroy:()=>{a=!0,p+=1}});let y=be("API Connection Profile");e.body.append(y.wrap),this.handles.push(Ft(y.slot,{options:e.connectionOptions,value:n??"",searchThreshold:8,ariaLabel:`${e.labelPrefix} API Connection Profile`,onOpenChange:(S)=>this.handlePickerOpenChange(S),onChange:(S)=>{let w=S||null;n=w,e.onChangeConnectionId(w),o=[],i=!1,s=!1,p+=1;let T=u();if(h?.update({loading:!1,placeholder:T,options:Vt(T,[])}),r||h?.isOpen())g()}}));let c=be("Model (blank = connection profile model)");e.body.append(c.wrap);let d=u();h=Ft(c.slot,{options:Vt(d,[]),value:e.model??"",placeholder:d,forceSearch:!0,allowCustomValue:!0,showRefresh:!0,refreshTitle:"Refresh models",ariaLabel:`${e.labelPrefix} Model`,onOpen:()=>{if(!i&&!s)g()},onOpenChange:(S)=>this.handlePickerOpenChange(S),onRefresh:()=>{g({forceRefresh:!0})},onChange:(S)=>{e.onChangeModel(S.trim()||null)}}),this.handles.push(h);let x=be("Preset");if(e.body.append(x.wrap),this.handles.push(Ft(x.slot,{options:e.presetOptions,value:e.presetId??"",searchThreshold:8,ariaLabel:`${e.labelPrefix} Preset`,onOpenChange:(S)=>this.handlePickerOpenChange(S),onChange:(S)=>e.onChangePresetId(S||null)})),r)g();return{onSectionExpandedChanged:(S)=>{if(r=S,S&&!i&&!s)g()}}}renderActionSection(e,t,n,r,i,s,o){let p=Me[n],a=t.actions[n],h=null,u=this.createCollapsibleCard(e,n,p.label,a.enabled?"Visible":"Hidden",!a.enabled,(v)=>{h?.onSectionExpandedChanged(v)}),g=u.body,y=document.createElement("p");y.className="gg-muted",y.textContent=p.description,g.append(y);let c=(v,L={rebuildDrawer:!1})=>{let z=this.currentSettings??t,B={...z,actions:{...z.actions,[n]:{...z.actions[n],...v}}};if(this.currentSettings=B,v.enabled!==void 0)u.setBadge(v.enabled?"Visible":"Hidden",!v.enabled),this.updateOrderStateTag(n,v.enabled);this.handlers.onSaveSettings(B,L)};g.append(this.createCheckboxRow({label:"Show button on input bar",checked:a.enabled,ariaLabel:`Show ${p.label} button on input bar`,focusKey:`${n}:enabled`,onChange:(v)=>c({enabled:v},{rebuildDrawer:!1})}).row),g.append(this.createCheckboxRow({label:"Clear input bar when triggered",checked:a.clearInputOnRun,ariaLabel:`Clear input bar when running ${p.label}`,focusKey:`${n}:clearInputOnRun`,onChange:(v)=>c({clearInputOnRun:v})}).row),g.append(this.createCheckboxRow({label:"Apply Lumiverse regex scripts",checked:a.applyRegex??Xt,ariaLabel:`Apply Lumiverse regex scripts for ${p.label}`,focusKey:`${n}:applyRegex`,onChange:(v)=>c({applyRegex:v})}).row),h=this.mountProfileModelPresetPickers({body:g,sectionId:n,labelPrefix:p.label,connectionId:a.connectionId,model:a.model,presetId:a.presetId,connections:r,connectionOptions:i,presetOptions:s,onChangeConnectionId:(v)=>c({connectionId:v}),onChangeModel:(v)=>c({model:v}),onChangePresetId:(v)=>c({presetId:v})});let d=be("Guidance Injection Role");g.append(d.wrap),this.handles.push(this.ctx.components.mountSelect(d.slot,{options:o,value:a.injectionRole,ariaLabel:`${p.label} Guidance Injection Role`,onChange:(v)=>c({injectionRole:v})}));let x=Yt(a.guidancePosition),S=Lt(a.guidanceDepth),w=null,T=`gg-${n}-guidance-depth`,P=be("In-History Depth (0–999)",T),E=(v)=>{let L=v==="in_history";P.wrap.style.display=L?"":"none",w?.setDisabled(!L)},D=be("Guidance Position");g.append(D.wrap,P.wrap),this.handles.push(this.ctx.components.mountSelect(D.slot,{options:Zi,value:x,ariaLabel:`${p.label} Guidance Position`,onChange:(v)=>{let L=Yt(v);c({guidancePosition:L}),E(L)}})),w=this.mountBoundedIntegerField({slot:P.slot,fieldId:T,ariaLabel:`${p.label} In-history depth`,debounceKey:`${n}:depth`,min:0,max:999,defaultValue:Wt,placeholder:"0",initialValue:S,disabled:x!=="in_history",onCommit:(v)=>{c({guidanceDepth:v})}}),E(x);let N=be("Guidance Template (supports {{input}} and Lumiverse macros like {{char}}, {{user}}; leave blank for raw input)");g.append(N.wrap);let _=It(this.ctx,N.slot,{value:a.instructionTemplate,rows:2,placeholder:"{{input}}",ariaLabel:`${p.label} Guidance Template`,expandTitle:`${p.label} — Guidance Template`,onChange:(v)=>{this.scheduleDebouncedSave(`${n}:template`,()=>{c({instructionTemplate:v})})},onModalStateChange:(v)=>{if(!v)this.flushPendingSaves(),queueMicrotask(()=>{this.flushPendingViewIfIdle()})}});this.expandableTextAreas.add(_),this.handles.push(_)}renderGuidedSceneSettingsSection(e,t,n,r,i){let s=St(t.guidedScene),o="guided_scene",p=null,a=this.createCollapsibleCard(e,"guided_scene","Guided Scene Settings",s.enabled?"Visible":"Hidden",!s.enabled,(M)=>{p?.onSectionExpandedChanged(M)}),h=a.body,u=document.createElement("p");u.className="gg-muted",u.textContent=je.description,h.append(u);let g=(M,J={rebuildDrawer:!1})=>{let de=this.currentSettings??t,F=St(de.guidedScene),we={...de,guidedScene:{...F,...M}};if(this.currentSettings=we,M.enabled!==void 0)a.setBadge(M.enabled?"Visible":"Hidden",!M.enabled),this.updateOrderStateTag("guided_scene",M.enabled);this.scenePanel?.setSettings(we),this.handlers.onSaveSettings(we,J)};h.append(this.createCheckboxRow({label:"Show button on input bar",checked:s.enabled,ariaLabel:"Show Guided Scene button on input bar",focusKey:"guided_scene:enabled",onChange:(M)=>g({enabled:M})}).row),h.append(this.createCheckboxRow({label:"Apply Lumiverse regex scripts",checked:s.applyRegex??Xt,ariaLabel:"Apply Lumiverse regex scripts for Guided Scene",focusKey:"guided_scene:applyRegex",onChange:(M)=>g({applyRegex:M})}).row),p=this.mountProfileModelPresetPickers({body:h,sectionId:"guided_scene",labelPrefix:"Guided Scene",connectionId:s.connectionId,model:s.model,presetId:s.presetId,connections:n,connectionOptions:r,presetOptions:i,onChangeConnectionId:(M)=>g({connectionId:M}),onChangeModel:(M)=>g({model:M}),onChangePresetId:(M)=>g({presetId:M})});let y=Nt(s.contextMode),c=nn(s.contextTurns),d=null,x="gg-guided_scene-context-turns",S=be("Recent Context Turns (1–200)",x),w=(M)=>{let J=M==="lightweight";S.wrap.style.display=J?"":"none",d?.setDisabled(!J)},T=be("Rewrite Context Mode");h.append(T.wrap,S.wrap),this.handles.push(this.ctx.components.mountSelect(T.slot,{options:Qi,value:y,ariaLabel:"Guided Scene Rewrite Context Mode",onChange:(M)=>{let J=Nt(M);g({contextMode:J}),w(J)}})),d=this.mountBoundedIntegerField({slot:S.slot,fieldId:x,ariaLabel:"Guided Scene Recent Context Turns",debounceKey:"guided_scene:contextTurns",min:1,max:200,defaultValue:bt,placeholder:String(bt),initialValue:c,disabled:y!=="lightweight",onCommit:(M)=>{g({contextTurns:M})}}),w(y);let P=be("Steering Injection Role");h.append(P.wrap),this.handles.push(this.ctx.components.mountSelect(P.slot,{options:Qn,value:s.injectionRole,ariaLabel:"Guided Scene Steering Injection Role",onChange:(M)=>g({injectionRole:M})}));let E=Dt(s.guidancePosition),D=Lt(s.guidanceDepth),N=null,_="gg-guided_scene-guidance-depth",v=be("In-History Depth (0–999)",_),L=(M)=>{let J=M==="in_history";v.wrap.style.display=J?"":"none",N?.setDisabled(!J)},z=be("Steering Guidance Position");h.append(z.wrap,v.wrap),this.handles.push(this.ctx.components.mountSelect(z.slot,{options:Ji,value:E,ariaLabel:"Guided Scene Steering Guidance Position",onChange:(M)=>{let J=Dt(M);g({guidancePosition:J}),L(J)}})),N=this.mountBoundedIntegerField({slot:v.slot,fieldId:_,ariaLabel:"Guided Scene In-history depth",debounceKey:"guided_scene:depth",min:0,max:999,defaultValue:Wt,placeholder:"0",initialValue:D,disabled:E!=="in_history",onCommit:(M)=>{g({guidanceDepth:M})}}),L(E);let B="guided_scene:prompts",I=document.createElement("div");if(I.className="gg-sub-disclosure",this.expandedSections.has(B))I.classList.add("is-expanded");let C="gg-sub-disclosure-body-guided_scene-prompts",k=document.createElement("button");k.type="button",k.className="gg-sub-disclosure-btn",k.dataset.ggFocusKey="guided_scene:prompts-toggle",k.setAttribute("aria-expanded",String(this.expandedSections.has(B))),k.setAttribute("aria-controls",C);let K=document.createElement("span");K.style.display="inline-flex",K.style.alignItems="center",K.style.gap="5px";let j=document.createElement("span");j.setAttribute("aria-hidden","true"),j.textContent=this.expandedSections.has(B)?"▾":"▸";let ae=document.createElement("span");ae.textContent="Prompt Templates & Readiness Tag",K.append(j,ae),k.append(K);let q=document.createElement("div");q.id=C,q.className="gg-sub-disclosure-body",k.addEventListener("click",()=>{let M=!I.classList.contains("is-expanded");if(I.classList.toggle("is-expanded",M),k.setAttribute("aria-expanded",String(M)),j.textContent=M?"▾":"▸",M)this.expandedSections.add(B);else this.expandedSections.delete(B)});let pe="gg-guided_scene-readiness-tag",he=be("Readiness Tag (emitted as <tag/> in Multi-Turn steering)",pe),R=document.createElement("input");R.type="text",R.id=pe,R.className="gg-input-sm",R.value=s.readinessTag,R.placeholder=rt,R.setAttribute("aria-label","Guided Scene Readiness Tag"),R.addEventListener("input",()=>{this.scheduleDebouncedSave("guided_scene:readinessTag",()=>{g({readinessTag:Ht(R.value)})})}),R.addEventListener("blur",()=>{let M=Ht(R.value);R.value=M}),he.slot.append(R),q.append(he.wrap);let A=[{key:"steeringTemplate",label:"Steering Directive Template ({{scene}}, {{delivery}}, {{transitionNote}}, {{readinessTag}})",expandTitle:"Steering Directive Template",ariaLabel:"Guided Scene Steering Directive Template",value:s.steeringTemplate},{key:"adaptTemplate",label:"Context Adapt Template ({{scene}}, {{delivery}}, {{transitionNote}}, {{customDirection}})",expandTitle:"Context Adapt Template",ariaLabel:"Guided Scene Context Adapt Template",value:s.adaptTemplate},{key:"summaryTemplate",label:"Summary Rewrite Template ({{scene}}, {{delivery}}, {{transitionNote}}, {{customDirection}})",expandTitle:"Summary Rewrite Template",ariaLabel:"Guided Scene Summary Rewrite Template",value:s.summaryTemplate},{key:"bridgeTemplate",label:"In-Scene Bridge Template ({{scene}}, {{delivery}}, {{transitionNote}}, {{customDirection}})",expandTitle:"In-Scene Bridge Template",ariaLabel:"Guided Scene In-Scene Bridge Template",value:s.bridgeTemplate}];for(let M of A){let J=be(M.label);q.append(J.wrap);let de=It(this.ctx,J.slot,{value:M.value,rows:3,ariaLabel:M.ariaLabel,expandTitle:M.expandTitle,onChange:(F)=>{this.scheduleDebouncedSave(`guided_scene:${M.key}`,()=>{g({[M.key]:F})})},onModalStateChange:(F)=>{if(!F)this.flushPendingSaves(),queueMicrotask(()=>{this.flushPendingViewIfIdle()})}});this.expandableTextAreas.add(de),this.handles.push(de)}let H=document.createElement("div");H.className="gg-row";let U=document.createElement("span");U.className="gg-muted",U.textContent="Restore default Guided Scene prompts & tag";let Z=document.createElement("button");Z.type="button",Z.className="gg-btn-sm",Z.dataset.ggFocusKey="reset-scene-prompts",Z.textContent="Reset Prompts",Z.addEventListener("click",()=>{this.flushPendingSaves(),g({readinessTag:rt,steeringTemplate:Jt,adaptTemplate:Qt,summaryTemplate:en,bridgeTemplate:tn},{rebuildDrawer:!0})}),H.append(U,Z),q.append(H),I.append(k,q),h.append(I)}mountBoundedIntegerField(e){let t=(a)=>{if(typeof a==="number"&&Number.isFinite(a))return Math.max(e.min,Math.min(e.max,Math.floor(a)));return Math.max(e.min,Math.min(e.max,Math.floor(e.defaultValue)))},n=t(e.initialValue),r=!1,i=!1,s=null,o=null,p=(a)=>{if(i)return;if(a===null){r=!0,this.cancelPendingSaveKey(e.debounceKey);return}r=!1;let h=t(a);n=h,this.scheduleDebouncedSave(e.debounceKey,()=>{e.onCommit(h)})};if(typeof this.ctx.components.mountNumericInput==="function")s=this.ctx.components.mountNumericInput(e.slot,{value:n,min:e.min,max:e.max,step:1,integer:!0,allowEmpty:!0,placeholder:e.placeholder,disabled:Boolean(e.disabled),ariaLabel:e.ariaLabel,onChange:p}),this.attachSlotInputAttributes(e.slot,e.fieldId,e.ariaLabel),e.slot.addEventListener("focusout",(a)=>{let h=a.relatedTarget;if(h&&e.slot.contains(h))return;if(r||s?.getValue()===null){r=!1;let u=t(e.defaultValue);if(u!==n)n=u,e.onCommit(u)}else this.flushPendingSaveKey(e.debounceKey);if(s&&s.getValue()!==n){i=!0;try{s.update({value:n})}finally{i=!1}}}),this.handles.push(s);else{let a=document.createElement("input");a.type="number",a.id=e.fieldId,a.className="gg-input-sm",a.min=String(e.min),a.max=String(e.max),a.step="1",a.placeholder=e.placeholder,a.value=String(n),a.disabled=Boolean(e.disabled),a.setAttribute("aria-label",e.ariaLabel),a.addEventListener("input",()=>{let h=a.value.trim(),u=h===""?null:Number(h);p(u!==null&&Number.isFinite(u)?u:null)}),a.addEventListener("blur",()=>{if(r||a.value.trim()===""){r=!1;let h=t(e.defaultValue);if(h!==n)n=h,e.onCommit(h)}else this.flushPendingSaveKey(e.debounceKey);a.value=String(n)}),o=a,e.slot.append(a)}return{setDisabled:(a)=>{if(s){i=!0;try{s.update({disabled:a})}finally{i=!1}}if(o)o.disabled=a}}}updateOrderStateTag(e,t){let n=this.orderStateTags.get(e);if(n)n.textContent=t?"Visible":"Hidden"}renderRecoverySection(e,t,n){let r=this.createCollapsibleCard(e,"input_recovery","Input Recovery",n.length>0?String(n.length):void 0,n.length===0),i=r.body,s=document.createElement("p");s.className="gg-muted",s.textContent="Automatically saves composer input cleared or replaced by guided actions so you can restore it in one click. When no saved inputs exist, clicking Input Recovery clears the current input.",i.append(s),i.append(this.createCheckboxRow({label:"Enable Input Recovery & toolbar button",checked:t.inputRecovery.enabled,ariaLabel:"Show Input Recovery button on input bar",focusKey:"input_recovery:enabled",onChange:(g)=>{let y=this.currentSettings??t,c={...y,inputRecovery:{...y.inputRecovery,enabled:g}};this.currentSettings=c,this.updateOrderStateTag("input_recovery",g),this.handlers.onSaveSettings(c,{rebuildDrawer:!1})}}).row);let o="gg-recovery-max-entries",p=be("Max saved drafts (1–50)",o);i.append(p.wrap),this.mountBoundedIntegerField({slot:p.slot,fieldId:o,ariaLabel:"Max saved drafts",debounceKey:"recovery:maxEntries",min:1,max:50,defaultValue:10,placeholder:"10",initialValue:t.inputRecovery.maxEntries,onCommit:(g)=>{let y=this.currentSettings??t,c={...y,inputRecovery:{...y.inputRecovery,maxEntries:g}};if(this.currentSettings=c,this.recoveryUi)this.recoveryUi.maxEntries=g,this.recoveryUi.countLabel.textContent=this.recoveryUi.recoveryCount>0?`Saved inputs (${this.recoveryUi.recoveryCount}/${g}):`:"No saved inputs yet.";this.handlers.onSaveSettings(c,{rebuildDrawer:!1})}});let a=document.createElement("div");a.className="gg-row";let h=document.createElement("span");h.className="gg-muted",h.textContent=n.length>0?`Saved inputs (${n.length}/${t.inputRecovery.maxEntries}):`:"No saved inputs yet.";let u=document.createElement("button");u.type="button",u.className="gg-btn-sm",u.dataset.ggFocusKey="clear-recovery",u.textContent="Clear History",u.disabled=this.recoveryBusy||n.length===0,u.addEventListener("click",()=>{this.handlers.onClearRecovery()}),a.append(h,u),i.append(a),this.recoveryUi={setBadge:r.setBadge,countLabel:h,clearBtn:u,body:i,listEl:null,entries:[],maxEntries:t.inputRecovery.maxEntries,recoveryCount:n.length},this.syncRecoveryList(n)}syncRecoveryList(e){let t=this.recoveryUi;if(!t)return;if(e.length===0){if(t.entries=[],t.listEl)t.listEl.remove(),t.listEl=null;return}if(t.listEl&&t.entries.length===e.length&&t.entries.every((i,s)=>{let o=e[s];return i.id===o.id&&i.text===o.text&&i.actionId===o.actionId}))return;t.entries=[...e];let n=t.listEl;if(!n)n=document.createElement("div"),n.className="gg-recovery-list",n.addEventListener("click",(i)=>{let o=i.target?.closest("button[data-gg-recovery-index]");if(!o||o.disabled)return;let p=Number(o.dataset.ggRecoveryIndex),a=Number.isInteger(p)?this.recoveryUi?.entries[p]:void 0;if(a)this.handlers.onRestoreEntry(a)}),t.listEl=n,t.body.append(n);let r=document.createDocumentFragment();e.forEach((i,s)=>{let o=document.createElement("div");o.className="gg-recovery-item";let p=document.createElement("div");p.className="gg-recovery-meta";let a=Me[i.actionId]?.label??i.actionId,h=document.createElement("span");h.className="gg-recovery-tag",h.textContent=a;let u=document.createElement("span");u.className="gg-recovery-snippet",u.textContent=ut(i.text),u.title=i.text,p.append(h,u);let g=document.createElement("button");g.type="button",g.className="gg-btn-sm",g.dataset.ggRecoveryIndex=String(s),g.textContent="Restore",g.disabled=this.recoveryBusy,g.setAttribute("aria-label",`Restore ${a} draft: ${ut(i.text,40)}`),o.append(p,g),r.append(o)}),n.replaceChildren(r)}attachSlotInputAttributes(e,t,n){let r=()=>{let s=e.querySelector("input");if(!s)return!1;if(!s.id)s.id=t;if(!s.getAttribute("aria-label"))s.setAttribute("aria-label",n);return!0};if(r()||typeof MutationObserver!=="function")return;let i=new MutationObserver(()=>{if(r())i.disconnect()});i.observe(e,{childList:!0,subtree:!0}),this.handles.push({destroy:()=>i.disconnect()})}scheduleDebouncedSave(e,t,n=250){let r=this.debounceTimers.get(e);if(r)clearTimeout(r.timer);let i=()=>{if(this.destroyed)return;t()},s=setTimeout(()=>{this.debounceTimers.delete(e),i(),this.flushPendingViewIfIdle()},n);this.debounceTimers.set(e,{timer:s,flush:i})}flushPendingSaves(){if(this.destroyed||this.debounceTimers.size===0)return;let e=Array.from(this.debounceTimers.entries());this.debounceTimers.clear();for(let[,t]of e)clearTimeout(t.timer),t.flush()}flushPendingSaveKey(e){if(this.destroyed)return;let t=this.debounceTimers.get(e);if(!t)return;this.debounceTimers.delete(e),clearTimeout(t.timer),t.flush()}cancelPendingSaveKey(e){let t=this.debounceTimers.get(e);if(!t)return;this.debounceTimers.delete(e),clearTimeout(t.timer)}cancelPendingSaves(){for(let e of this.debounceTimers.values())clearTimeout(e.timer);this.debounceTimers.clear()}clearComponentHandles(){this.expandableTextAreas.clear();for(let e of this.handles)e.destroy();this.handles=[],this.openPickerCount=0}destroy(){if(this.flushPendingSaves(),this.destroyed=!0,this.pendingView=null,this.pendingFocusRestore=null,this.pendingGeneralFocusRestore=null,this.pointerActiveInDrawer=!1,this.mobileFocusGuardCleanup)this.mobileFocusGuardCleanup(),this.mobileFocusGuardCleanup=null;if(this.pointerFallbackTimer!==null)clearTimeout(this.pointerFallbackTimer),this.pointerFallbackTimer=null;if(this.pendingViewFlushTimer!==null)clearTimeout(this.pendingViewFlushTimer),this.pendingViewFlushTimer=null;if(this.pointerReleaseCleanup){let e=this.pointerReleaseCleanup;this.pointerReleaseCleanup=null,e()}for(let e of[...this.tabConnectionCleanups])e();this.tabConnectionCleanups.clear(),this.scenePanel?.destroy(),this.scenePanel=null,this.shellEl=null,this.navEl=null,this.navButtons.clear(),this.navArmedDotEl=null,this.subNavButtons.clear(),this.subNavArmedDotEl=null,this.stickyNoticeSlotEl=null,this.bodyScrollEl=null,this.basicViewEl=null,this.advancedViewEl=null,this.basicHostEl=null,this.sceneWorkbenchHostEl=null,this.sceneSettingsHostEl=null,this.rootEl=null,this.noticeEl=null,this.recoveryUi=null,this.orderStateTags.clear(),this.tab.root.removeEventListener("pointerdown",this.onPointerDownInDrawer),this.tab.root.removeEventListener("mousedown",this.onPointerDownInDrawer),this.tab.root.removeEventListener("focusout",this.onFocusOut),this.cancelPendingSaves(),this.clearComponentHandles(),this.tab.root.replaceChildren(),this.tab.destroy()}}function Ut(e){return Boolean(e&&typeof e==="object"&&e.nodeType===1)}var er=new Set(["checkbox","radio","button","submit","reset"]);function ei(e){let t=e.tagName;if(t==="INPUT"){let r=e.type?.toLowerCase()??"text";return!er.has(r)}if(t==="TEXTAREA"||t==="SELECT"||e.isContentEditable)return!0;if(e.classList.contains("gg-card-header")||e.classList.contains("gg-sub-disclosure-btn")||e.classList.contains("gg-drawer-nav-btn")||e.classList.contains("gg-subnav-btn")||e.classList.contains("gg-segmented-btn"))return!1;let n=e.getAttribute("role");if(n==="combobox"||n==="listbox"||n==="option")return!0;if(e.getAttribute("aria-expanded")==="true")return!0;return Boolean(e.closest?.('[role="combobox"], [role="listbox"], [role="option"], [aria-expanded="true"]:not(.gg-card-header):not(.gg-sub-disclosure-btn)'))}function tr(e,t){if(!Ut(t)||!e.contains(t))return!1;return Boolean(t.closest('button, input[type="checkbox"], label, [role="button"], [role="switch"], [role="menuitem"], [role="option"], [role="tab"], summary, a[href]'))}function nr(e){if(typeof CSS<"u"&&typeof CSS.escape==="function")return CSS.escape(e);return e.replace(/\\/g,"\\\\").replace(/"/g,"\\\"")}function ti(e,t,n,r){let i=r?r.toLowerCase():"";try{let s=nr(n);return e.querySelector(`${i}[${t}="${s}"]`)}catch{for(let s of e.querySelectorAll(`${i}[${t}]`))if(s.getAttribute(t)===n)return s;return null}}function ir(e){return e.connections?.getActive?.()?.activeProfileId??null}function rr(e,t,n){let i=(e?t.find((s)=>s.id===e):(n?t.find((s)=>s.id===n):void 0)??t.find((s)=>s.isDefault)??t[0])?.model?.trim();return i?`Use connection model (${i})`:"Leave blank for connection model"}function Vt(e,t){return[{value:"",label:e,sublabel:"Blank = connection profile model"},...t.map((n)=>({value:n.id,label:n.label||n.id,...n.label&&n.label!==n.id?{sublabel:n.id}:{}}))]}var sr=0;function be(e,t){let n=document.createElement("div");n.className="gg-field";let r=document.createElement("label");if(r.className="gg-field-label",r.id=`gg-field-label-${++sr}`,t)r.htmlFor=t;r.textContent=e;let i=document.createElement("div");return n.append(r,i),{wrap:n,slot:i,label:r}}function ar(e){return[{value:"",label:"Use Active Connection",sublabel:"Inherits whichever connection profile is currently active"},...e.map((t)=>({value:t.id,label:t.name,sublabel:t.model?`${t.provider} · ${t.model}`:t.provider}))]}function or(e){return[{value:"",label:"Use Active Preset",sublabel:"Inherits the active chat or connection preset"},...e.map((t)=>({value:t.id,label:t.name}))]}var lr=new Set(["guided_response","guided_regenerate","guided_swipe","guided_continue","guided_scene"]),ni=new Set(["guided_response","guided_regenerate","guided_scene"]),dr=new Set(["guided_continue"]);function ii(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)}class fn{ctx;disposers=[];runStateById=new Map;currentRun=null;viewedSwipeId=void 0;swipeInitialized=!1;contentSeen=!1;mountedEl=null;mountedTarget=null;mountedPosition=null;mountedIsMessageContent=null;mountedMessageId=null;streamAfterMount=null;optimisticStreamEl=null;rafId=null;rafTimerId=null;rowObserver=null;observedRow=null;rafRetries=0;retryMode=null;destroyed=!1;constructor(e){this.ctx=e;if(typeof this.ctx.events?.on==="function"){let t=()=>{if(!this.destroyed)this.rafRetries=0,this.syncCurrent()};this.disposers.push(this.ctx.events.on("MESSAGE_SWIPED",(n)=>{this.onMessageEvent(n,"MESSAGE_SWIPED")}),this.ctx.events.on("MESSAGE_EDITED",(n)=>{this.onMessageEvent(n,"MESSAGE_EDITED")}),this.ctx.events.on("MESSAGE_SENT",(n)=>{this.onMessageEvent(n,"MESSAGE_SENT")}),this.ctx.events.on("CHAT_CHANGED",t),this.ctx.events.on("CHAT_SWITCHED",t))}}sync(e){if(this.destroyed)return;let t=this.currentRun;if(t)this.saveRunState(t.runId);if(t?.runId!==e?.runId){let n=e?this.runStateById.get(e.runId):void 0;if(n)this.contentSeen=n.contentSeen,this.viewedSwipeId=n.viewedSwipeId,this.swipeInitialized=n.swipeInitialized;else this.contentSeen=!1,this.viewedSwipeId=void 0,this.swipeInitialized=!1;this.resetRetry()}else if(t?.messageId!==e?.messageId)this.resetRetry();if(this.currentRun=e,e&&!this.swipeInitialized&&e.swipeId!==void 0)this.viewedSwipeId=e.backgroundSwipe?void 0:e.swipeId,this.swipeInitialized=!0;if(e)this.saveRunState(e.runId);this.syncCurrent()}destroy(){if(this.destroyed)return;this.destroyed=!0,this.resetRetry(),this.unmount(),this.streamAfterMount=null,this.currentRun=null,this.runStateById.clear();for(let e of this.disposers)try{e()}catch{}this.disposers.length=0}saveRunState(e){if(!e)return;if(this.runStateById.has(e))this.runStateById.delete(e);if(this.runStateById.set(e,{viewedSwipeId:this.viewedSwipeId,swipeInitialized:this.swipeInitialized,contentSeen:this.contentSeen}),this.runStateById.size>32){let t=this.runStateById.keys().next().value;if(t!==void 0)this.runStateById.delete(t)}}onMessageEvent(e,t){if(this.destroyed||!this.currentRun?.messageId)return;let n=ii(e)?e:null,r=n&&ii(n.message)?n.message:null,i=typeof r?.id==="string"?r.id:typeof n?.messageId==="string"?n.messageId:void 0;if(i!==void 0&&i!==this.currentRun.messageId)return;if(i===this.currentRun.messageId){let s=this.viewedSwipeId,o=this.swipeInitialized,p=this.contentSeen,a=typeof r?.swipe_id==="number"?r.swipe_id:typeof n?.swipeId==="number"?n.swipeId:void 0;if(a!==void 0)this.viewedSwipeId=a,this.swipeInitialized=!0;if(typeof r?.content==="string"&&r.content.length>0&&(this.currentRun.swipeId==null||this.viewedSwipeId===this.currentRun.swipeId||this.viewedSwipeId===void 0))this.contentSeen=!0;if(this.viewedSwipeId!==s||this.swipeInitialized!==o||this.contentSeen!==p)this.saveRunState(this.currentRun.runId);if(t==="MESSAGE_SWIPED")this.rafRetries=0}this.syncCurrent()}syncCurrent(){if(this.destroyed)return;let e=this.currentRun,t=this.resolveDisplayPlan(e);if(t.kind==="none"){this.resetRetry(),this.unmount();return}if(t.kind==="stream_after"){this.resetRetry(),this.unmountRow(),this.mountOptimisticStreamAfter();return}if(typeof this.ctx.dom?.findMessageElement!=="function"||typeof this.ctx.dom?.inject!=="function"){if(t.allowStreamAfterFallback)this.mountOptimisticStreamAfter();return}if(this.mountedEl&&this.mountedTarget&&this.mountedPosition&&this.mountedIsMessageContent===!0&&this.mountedMessageId===t.messageId&&this.mountedEl.isConnected&&this.mountedTarget.isConnected&&this.isMountedAt(this.mountedEl,this.mountedTarget,this.mountedPosition)){this.unmountOptimisticStreamAfter(),this.resetRetry();return}let n=this.resolveTarget(t.messageId,t.actionId);if(!n){if(this.unmountRow(),t.allowStreamAfterFallback)this.mountOptimisticStreamAfter();else this.unmountOptimisticStreamAfter();if(t.retryRowIfMissing)this.ensureRetryMode("row"),this.scheduleRetry();else this.resetRetry();return}let r=Boolean(e?.hasContentOutput||this.contentSeen);if(this.unmountOptimisticStreamAfter(),this.mountedEl&&this.mountedTarget===n.element&&this.mountedPosition===n.position&&this.mountedIsMessageContent===n.isMessageContent&&this.mountedMessageId===t.messageId&&this.isMountedAt(this.mountedEl,n.element,n.position)){if(!n.isMessageContent&&r)this.ensureRetryMode("content"),this.scheduleRetry(n.row);else this.resetRetry();return}this.unmountRow();let i=n.isMessageContent?'<div class="gg-streaming-indicator gg-streaming-indicator--after" role="status" aria-label="Generating response"><span class="gg-streaming-dot"></span><span class="gg-streaming-dot"></span><span class="gg-streaming-dot"></span></div>':'<div class="gg-streaming-indicator" role="status" aria-label="Generating response"><span class="gg-streaming-dot"></span><span class="gg-streaming-dot"></span><span class="gg-streaming-dot"></span></div>';if(this.mountedEl=this.ctx.dom.inject(n.element,i,n.position),this.mountedTarget=n.element,this.mountedPosition=n.position,this.mountedIsMessageContent=n.isMessageContent,this.mountedMessageId=t.messageId,!n.isMessageContent&&r)this.ensureRetryMode("content"),this.scheduleRetry(n.row);else this.resetRetry()}resolveDisplayPlan(e){if(!e||this.destroyed)return{kind:"none"};if(!lr.has(e.actionId))return{kind:"none"};let t=this.safeGetActiveChatId();if(!t||e.chatId!==t)return{kind:"none"};if(typeof e.messageId==="string"&&e.messageId.length>0){if(e.actionId==="guided_swipe"){if(typeof e.swipeId!=="number"||this.viewedSwipeId!==e.swipeId)return{kind:"none"}}else if(e.swipeId!=null&&this.viewedSwipeId!==e.swipeId)return{kind:"none"};return{kind:"row",messageId:e.messageId,actionId:e.actionId,allowStreamAfterFallback:ni.has(e.actionId),retryRowIfMissing:!0}}if(e.actionId==="guided_swipe")return{kind:"none"};if(ni.has(e.actionId))return{kind:"stream_after"};if(dr.has(e.actionId)){if(typeof this.ctx.messages?.getLatestMessageId==="function"){let r=this.safeGetLatestMessageId();if(!r)return{kind:"none"};return{kind:"row",messageId:r,actionId:e.actionId,allowStreamAfterFallback:!0,retryRowIfMissing:!1}}return{kind:"stream_after"}}return{kind:"none"}}safeGetLatestMessageId(){try{let e=this.ctx.messages?.getLatestMessageId?.();return typeof e==="string"&&e.length>0?e:null}catch{return null}}getStreamAfterMount(){if(this.destroyed)return null;if(this.streamAfterMount)return this.streamAfterMount;if(typeof this.ctx.ui?.mount!=="function")return null;try{return this.streamAfterMount=this.ctx.ui.mount("chat_stream_after"),this.streamAfterMount}catch{return null}}mountOptimisticStreamAfter(){if(this.destroyed)return;let e=this.getStreamAfterMount();if(!e)return;if(this.optimisticStreamEl&&this.optimisticStreamEl.parentNode===e)return;if(this.unmountOptimisticStreamAfter(),typeof document>"u")return;let t=document.createElement("div");t.innerHTML='<div class="gg-streaming-indicator gg-streaming-indicator--optimistic" data-gg-optimistic-indicator="true" role="status" aria-label="Generating response"><span class="gg-streaming-dot"></span><span class="gg-streaming-dot"></span><span class="gg-streaming-dot"></span></div>';let n=t.firstElementChild;if(!n)return;e.append(n),this.optimisticStreamEl=n}unmountOptimisticStreamAfter(){let e=this.optimisticStreamEl;if(this.optimisticStreamEl=null,!e)return;try{e.remove()}catch{}}safeGetActiveChatId(){try{return this.ctx.getActiveChat?.().chatId??null}catch{return null}}isMountedAt(e,t,n){if(n==="afterend")return t.parentNode!==null&&t.nextElementSibling===e;if(n==="beforebegin")return t.parentNode!==null&&t.previousElementSibling===e;return t.contains(e)}resolveTarget(e,t){if(typeof this.ctx.dom?.findMessageElement!=="function")return null;let n=this.ctx.dom.findMessageElement(e);if(!n)return null;let r=n.querySelector('[data-component="MessageContent"]');if(r)return{row:n,element:r,position:"afterend",isMessageContent:!0};if(t==="guided_continue")return this.resolveContinueFallbackTarget(n);let i=n.querySelector('[data-spindle-mount="message_body_before"]');if(i)return{row:n,element:i,position:"beforeend",isMessageContent:!1};let s=n.querySelector('[data-spindle-mount="message_body_after"]');if(s)return{row:n,element:s,position:"beforeend",isMessageContent:!1};let o=n.querySelector('[data-component="BubbleMessage"] > div > div:last-child');if(o)return{row:n,element:o,position:"beforeend",isMessageContent:!1};if(typeof n.matches==="function"&&n.matches('[data-component="BubbleMessage"]')){let a=n.firstElementChild?.lastElementChild;return a?{row:n,element:a,position:"beforeend",isMessageContent:!1}:null}let p=n.querySelector('[data-component="MinimalMessage"] > div');if(p)return{row:n,element:p,position:"beforeend",isMessageContent:!1};if(typeof n.matches==="function"&&n.matches('[data-component="MinimalMessage"]')){let a=n.firstElementChild;return a?{row:n,element:a,position:"beforeend",isMessageContent:!1}:null}return null}resolveContinueFallbackTarget(e){let t=e.querySelector('[data-spindle-mount="message_body_after"]');if(t)return{row:e,element:t,position:"beforeend",isMessageContent:!1};let n=e.querySelector('[data-spindle-mount="message_body_before"]');if(n)return{row:e,element:n,position:"beforeend",isMessageContent:!1};let r=e.querySelector('[data-component="BubbleMessage"] [class*="content"]');if(r)return{row:e,element:r,position:"beforeend",isMessageContent:!1};if(typeof e.matches==="function"&&e.matches('[data-component="BubbleMessage"]')){let o=e.querySelector('[class*="content"]')??e.firstElementChild?.lastElementChild;if(o)return{row:e,element:o,position:"beforeend",isMessageContent:!1}}let i=e.querySelector('[data-component="BubbleMessage"] > div > div:last-child');if(i)return{row:e,element:i,position:"beforeend",isMessageContent:!1};let s=e.querySelector('[data-component="MinimalMessage"] > div');if(s)return{row:e,element:s,position:"beforeend",isMessageContent:!1};if(typeof e.matches==="function"&&e.matches('[data-component="MinimalMessage"]')&&e.firstElementChild)return{row:e,element:e.firstElementChild,position:"beforeend",isMessageContent:!1};return{row:e,element:e,position:"beforeend",isMessageContent:!1}}ensureRetryMode(e){if(this.retryMode!==e)this.cancelRetry(),this.rafRetries=0,this.retryMode=e}resetRetry(){this.cancelRetry(),this.rafRetries=0,this.retryMode=null}unmountRow(){let e=this.mountedEl;if(this.mountedEl=null,this.mountedTarget=null,this.mountedPosition=null,this.mountedIsMessageContent=null,this.mountedMessageId=null,this.disconnectRowObserver(),!e)return;try{if(typeof this.ctx.dom?.uninject==="function")this.ctx.dom.uninject(e);else e.remove()}catch{}}unmount(){this.unmountRow(),this.unmountOptimisticStreamAfter()}scheduleRetry(e){if(this.destroyed||this.rafId!==null||this.rafTimerId!==null)return;if(this.rowObserver!==null){if(e&&this.observedRow===e)return;this.disconnectRowObserver()}if(this.rafRetries<2){this.rafRetries+=1;let r=typeof globalThis.requestAnimationFrame==="function"?globalThis.requestAnimationFrame.bind(globalThis):void 0;if(r)this.rafId=r(()=>{if(this.rafId=null,!this.destroyed)this.syncCurrent()});else this.rafTimerId=setTimeout(()=>{if(this.rafTimerId=null,!this.destroyed)this.syncCurrent()},16);return}if(this.retryMode==="content"&&e&&typeof globalThis.MutationObserver==="function"){let r=new globalThis.MutationObserver((i)=>{if(this.destroyed||this.retryMode!=="content"){this.disconnectRowObserver();return}let s=!1;for(let o of i){for(let p=0;p<o.addedNodes.length;p+=1)if(o.addedNodes[p]?.nodeType===1){s=!0;break}if(s)break}if(s)this.syncCurrent()});r.observe(e,{childList:!0,subtree:!0}),this.rowObserver=r,this.observedRow=e;return}if(this.rafRetries>=10)return;let t=this.rafRetries-2;this.rafRetries+=1;let n=Math.min(500,32*2**t);this.rafTimerId=setTimeout(()=>{if(this.rafTimerId=null,!this.destroyed)this.syncCurrent()},n)}disconnectRowObserver(){if(this.rowObserver){try{this.rowObserver.disconnect()}catch{}this.rowObserver=null}this.observedRow=null}cancelRetry(){if(this.rafId!==null){if(typeof globalThis.cancelAnimationFrame==="function")globalThis.cancelAnimationFrame(this.rafId);this.rafId=null}if(this.rafTimerId!==null)clearTimeout(this.rafTimerId),this.rafTimerId=null;this.disconnectRowObserver()}}var ri=`
/* Input Toolbar Host & Buttons */
.gg-actions-host {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  min-width: 0;
}

.gg-actions-host.is-before-native {
  order: -1;
}

.gg-actions-host.is-right {
  margin-left: auto;
}

.gg-actions-host--row {
  display: flex;
  align-items: center;
  max-width: 100%;
  flex-wrap: wrap;
}

.gg-actions-host .gg-toolbar,
.gg-actions-host--row .gg-toolbar {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  max-width: 100%;
  flex-wrap: nowrap;
}

.gg-actions-host--row .gg-toolbar {
  flex-wrap: wrap;
}

.gg-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 30px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: var(--lcs-radius-xs, 6px);
  background: transparent;
  color: var(--lumiverse-text-dim, rgba(230, 230, 240, 0.45));
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
  transition:
    color var(--lcs-transition-fast, 120ms cubic-bezier(0.4, 0, 0.2, 1)),
    background var(--lcs-transition-fast, 120ms cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow var(--lcs-transition-fast, 120ms cubic-bezier(0.4, 0, 0.2, 1)),
    transform 90ms ease;
}

.gg-btn:hover:not(:disabled) {
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.06));
  color: var(--lumiverse-text, rgba(230, 230, 240, 0.92));
}

.gg-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.gg-btn.is-holding {
  background: var(--lumiverse-primary-020, rgba(139, 92, 246, 0.22));
  color: var(--lumiverse-primary, #c4b5fd);
  box-shadow: 0 0 0 2px var(--lumiverse-primary-050, rgba(139, 92, 246, 0.35));
  transform: scale(0.92);
}

.gg-btn.is-running {
  background: var(--lumiverse-danger-015, rgba(239, 68, 68, 0.2));
  color: var(--lumiverse-danger-text, var(--lumiverse-danger, #ef4444));
  box-shadow: 0 0 0 1px var(--lumiverse-danger-050, rgba(248, 113, 113, 0.35));
}

.gg-btn.is-armed {
  background: var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16));
  color: var(--lumiverse-primary, #a78bfa);
  box-shadow: 0 0 0 1px var(--lumiverse-primary-050, rgba(147, 112, 219, 0.42));
}

.gg-btn.is-armed::after {
  content: "";
  position: absolute;
  top: 2px;
  right: 2px;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--lumiverse-primary, #a78bfa);
  box-shadow: 0 0 5px var(--lumiverse-primary-050, rgba(147, 112, 219, 0.65));
  pointer-events: none;
}

.gg-btn.is-armed.is-paused {
  background: var(--lumiverse-warning-015, rgba(245, 158, 11, 0.14));
  color: var(--lumiverse-warning-text, var(--lumiverse-warning, #f59e0b));
  box-shadow: 0 0 0 1px var(--lumiverse-warning-050, rgba(245, 158, 11, 0.4));
}

.gg-btn.is-armed.is-paused::after {
  background: var(--lumiverse-warning, #f59e0b);
  box-shadow: 0 0 5px var(--lumiverse-warning-050, rgba(245, 158, 11, 0.55));
}

.gg-btn.is-dimmed,
.gg-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.gg-btn svg {
  width: 14px;
  height: 14px;
  pointer-events: none;
  display: block;
}

@media (max-width: 768px) {
  .gg-btn {
    width: 28px;
  }
}

/* Unified Minimalist Borderless Drawer (Media Localizer Aesthetic) */
[data-spindle-drawer-tab]:has(> .gg-drawer-root) {
  width: 100%;
  height: 100%;
  min-height: 0;
}

.gg-drawer-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  color: var(--lumiverse-text, var(--text-primary, rgba(255, 255, 255, 0.92)));
  font-family: var(--lumiverse-font-family, inherit);
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  overflow: clip;
  overscroll-behavior: contain;
}

.gg-drawer-root :focus-visible {
  outline: 1.5px solid var(--lumiverse-primary-050, rgba(147, 112, 219, 0.55));
  outline-offset: 1px;
}

.gg-drawer-root input[type="checkbox"] {
  accent-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
}

/* Thin Custom Scrollbars (5px Media Localizer style) */
.gg-drawer-body,
.gg-recovery-list,
.gg-scene-preview-ta,
.gg-picker-list {
  scrollbar-width: thin;
  scrollbar-color: var(--lumiverse-primary-020, rgba(147, 112, 219, 0.22)) transparent;
}

.gg-drawer-body::-webkit-scrollbar,
.gg-recovery-list::-webkit-scrollbar,
.gg-scene-preview-ta::-webkit-scrollbar,
.gg-picker-list::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

.gg-drawer-body::-webkit-scrollbar-track,
.gg-recovery-list::-webkit-scrollbar-track,
.gg-scene-preview-ta::-webkit-scrollbar-track,
.gg-picker-list::-webkit-scrollbar-track {
  background: transparent;
}

.gg-drawer-body::-webkit-scrollbar-thumb,
.gg-recovery-list::-webkit-scrollbar-thumb,
.gg-scene-preview-ta::-webkit-scrollbar-thumb,
.gg-picker-list::-webkit-scrollbar-thumb {
  background: var(--lumiverse-primary-020, rgba(147, 112, 219, 0.22));
  border-radius: 999px;
}

.gg-drawer-body::-webkit-scrollbar-thumb:hover,
.gg-recovery-list::-webkit-scrollbar-thumb:hover,
.gg-scene-preview-ta::-webkit-scrollbar-thumb:hover,
.gg-picker-list::-webkit-scrollbar-thumb:hover {
  background: var(--lumiverse-primary-050, rgba(147, 112, 219, 0.5));
}

/* Sticky Top-Level Segmented Nav Bar (Basic | Advanced) */
.gg-drawer-nav {
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  min-width: 0;
  padding: 6px 10px;
  border-bottom: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.14));
  background: var(--lumiverse-bg-darker, rgba(0, 0, 0, 0.14));
  flex-shrink: 0;
}

.gg-drawer-nav-btn {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  padding: 4.5px 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(255, 255, 255, 0.65)));
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition:
    color var(--lumiverse-transition-fast, 150ms ease),
    background var(--lumiverse-transition-fast, 150ms ease),
    border-color var(--lumiverse-transition-fast, 150ms ease),
    box-shadow var(--lumiverse-transition-fast, 150ms ease);
}

.gg-drawer-nav-btn:hover {
  color: var(--lumiverse-text, var(--text-primary, rgba(255, 255, 255, 0.92)));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.05));
}

.gg-drawer-nav-btn.is-active {
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-weight: 600;
  background: var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16));
  border-color: var(--lumiverse-primary-050, rgba(147, 112, 219, 0.42));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 1px 3px rgba(0, 0, 0, 0.14);
}

.gg-drawer-nav-btn .gg-nav-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.gg-drawer-nav-btn .gg-nav-icon svg {
  width: 13px;
  height: 13px;
  display: block;
}

.gg-drawer-nav-btn.is-active .gg-nav-icon {
  color: var(--lumiverse-primary, #a78bfa);
}

.gg-nav-armed-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--lumiverse-primary, #a78bfa);
  box-shadow: 0 0 5px var(--lumiverse-primary-050, rgba(147, 112, 219, 0.55));
  flex-shrink: 0;
}

.gg-nav-armed-dot.is-paused {
  background: var(--lumiverse-warning, #f59e0b);
  box-shadow: 0 0 5px var(--lumiverse-warning-050, rgba(245, 158, 11, 0.5));
}

/* Inner Advanced Sub-Tab Strip (Extensible for future advanced features) */
.gg-subnav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.14));
}

.gg-subnav-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3.5px 9px;
  border-radius: 999px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.18));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.04));
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(255, 255, 255, 0.72)));
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background var(--lumiverse-transition-fast, 150ms ease),
    border-color var(--lumiverse-transition-fast, 150ms ease),
    color var(--lumiverse-transition-fast, 150ms ease);
}

.gg-subnav-btn:hover {
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.08));
  border-color: var(--lumiverse-border-hover, rgba(147, 112, 219, 0.3));
  color: var(--lumiverse-text, currentColor);
}

.gg-subnav-btn.is-active {
  background: var(--lumiverse-primary-020, rgba(147, 112, 219, 0.2));
  border-color: var(--lumiverse-primary-050, rgba(147, 112, 219, 0.5));
  color: var(--lumiverse-text, currentColor);
  font-weight: 600;
}

.gg-subnav-btn svg {
  width: 12px;
  height: 12px;
  display: block;
  flex-shrink: 0;
}

.gg-subnav-btn.is-active svg {
  color: var(--lumiverse-primary, #a78bfa);
}

/* Sticky Notice Slot & Scrollable Drawer Body */
.gg-drawer-sticky-slot {
  padding: 6px 10px 0;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gg-drawer-sticky-slot:empty {
  display: none;
}

.gg-drawer-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
  scroll-padding-top: 12px;
  scroll-padding-bottom: calc(18px + var(--gg-keyboard-inset-bottom, 0px));
  padding: 8px 10px 14px;
  padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px) + var(--gg-keyboard-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gg-drawer-view {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.gg-drawer-view.is-hidden {
  display: none;
}

/* Basic View (Borderless Flat Sections) */
.gg-drawer {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0;
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-size: 12px;
  min-width: 0;
}

.gg-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 4px;
}

.gg-header h2 {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--lumiverse-text, var(--text-primary, currentColor));
}

.gg-muted {
  margin: 2px 0 0;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.65)));
  font-size: 11px;
  line-height: 1.4;
}

.gg-notice {
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-primary-050, rgba(59, 130, 246, 0.35));
  background: var(--lumiverse-primary-015, rgba(59, 130, 246, 0.12));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-size: 11.5px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.gg-notice.is-error {
  border-color: var(--lumiverse-danger-050, rgba(239, 68, 68, 0.45));
  background: var(--lumiverse-danger-015, rgba(239, 68, 68, 0.13));
  color: var(--lumiverse-danger-text, var(--lumiverse-text, var(--text-primary, currentColor)));
}

.gg-notice.is-warn {
  border-color: var(--lumiverse-warning-050, rgba(245, 158, 11, 0.42));
  background: var(--lumiverse-warning-015, rgba(245, 158, 11, 0.12));
  color: var(--lumiverse-warning-text, var(--lumiverse-text, var(--text-primary, currentColor)));
}

/* Flat Borderless Flow Sections (Shared by Basic & Advanced) */
.gg-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 0;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.gg-section + .gg-section {
  padding-top: 8px;
  border-top: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.14));
}

.gg-section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(255, 255, 255, 0.62)));
}

.gg-section-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 2px 8px;
}

/* Flat Borderless Collapsible Rows (Remodeled Settings Sections) */
.gg-card {
  border: none;
  border-top: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.14));
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  overflow: visible;
  padding-top: 2px;
}

.gg-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 6px 4px;
  border: none;
  background: transparent;
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  border-radius: 6px;
  transition: background var(--lumiverse-transition-fast, 150ms ease);
}

.gg-card-header:hover {
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.05));
}

.gg-card-header-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.gg-card-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 11px;
  transition: transform 140ms ease;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, currentColor));
  opacity: 0.78;
}

.gg-card.is-expanded .gg-card-chevron {
  transform: rotate(90deg);
}

.gg-card-badge {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--lumiverse-primary-050, rgba(147, 112, 219, 0.32));
  background: var(--lumiverse-primary-015, rgba(147, 112, 219, 0.15));
  color: var(--lumiverse-primary-text, var(--lumiverse-primary, #c4b5fd));
  font-variant-numeric: tabular-nums;
}

.gg-card-badge.is-muted {
  border-color: var(--lumiverse-border, rgba(255, 255, 255, 0.1));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.05));
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.65)));
}

.gg-card-body-wrap {
  border-top: none;
  padding-left: 4px;
}

.gg-card:not(.is-expanded) .gg-card-body-wrap {
  display: none;
}

/* Sub-disclosure (Prompt Templates inside Guided Scene settings) */
.gg-sub-disclosure {
  border-top: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.12));
  padding-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gg-sub-disclosure-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  padding: 4px 2px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, currentColor));
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.gg-sub-disclosure-btn:hover {
  color: var(--lumiverse-text, currentColor);
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.04));
}

.gg-sub-disclosure-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.gg-sub-disclosure:not(.is-expanded) .gg-sub-disclosure-body {
  display: none;
}

/* Media Localizer-Style Clean Tick Boxes (replaces toggle switches) */
.gg-checkbox-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 7px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border-neutral, var(--lumiverse-border, rgba(255, 255, 255, 0.08)));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.025));
  transition:
    border-color var(--lumiverse-transition-fast, 150ms ease),
    background var(--lumiverse-transition-fast, 150ms ease);
}

.gg-checkbox-row:hover {
  border-color: var(--lumiverse-border, rgba(147, 112, 219, 0.24));
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.045));
}

.gg-checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  min-width: 0;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  cursor: pointer;
  user-select: none;
}

.gg-checkbox {
  width: 14px;
  height: 14px;
  margin: 0;
  flex-shrink: 0;
  cursor: pointer;
  accent-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
}

.gg-checkbox:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.gg-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.gg-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.gg-field-label {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--lumiverse-text, var(--text-primary, rgba(229, 231, 235, 0.88)));
}

/* Compact Buttons & Inputs */
.gg-btn-sm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 3.5px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.2));
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.06));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background var(--lumiverse-transition-fast, 150ms ease),
    border-color var(--lumiverse-transition-fast, 150ms ease),
    color var(--lumiverse-transition-fast, 150ms ease);
}

.gg-btn-sm:hover:not(:disabled) {
  background: var(--lumiverse-fill-hover, var(--lumiverse-bg-hover, rgba(255, 255, 255, 0.12)));
  border-color: var(--lumiverse-border-hover, rgba(147, 112, 219, 0.34));
}

.gg-btn-sm:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.gg-btn-sm.is-primary {
  background: var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
  border-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
  color: var(--lumiverse-primary-contrast, #ffffff);
  font-weight: 600;
}

.gg-btn-sm.is-primary:hover:not(:disabled) {
  background: var(--lumiverse-primary-hover, var(--lumiverse-primary, rgba(167, 132, 239, 0.95)));
  border-color: var(--lumiverse-primary-hover, var(--lumiverse-primary, rgba(167, 132, 239, 0.95)));
}

.gg-btn-sm.is-danger {
  background: var(--lumiverse-danger-015, rgba(239, 68, 68, 0.15));
  border-color: var(--lumiverse-danger-050, rgba(239, 68, 68, 0.4));
  color: var(--lumiverse-danger-text, var(--lumiverse-danger, #ef4444));
}

.gg-btn-sm.is-danger:hover:not(:disabled) {
  background: var(--lumiverse-danger-020, rgba(239, 68, 68, 0.24));
  border-color: var(--lumiverse-danger, #ef4444);
}

.gg-btn-sm.is-xs {
  padding: 2px 6px;
  font-size: 10.5px;
}

.gg-input-sm {
  width: 100%;
  box-sizing: border-box;
  padding: 4.5px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.2));
  background: var(--lumiverse-input-bg, var(--lumiverse-fill, rgba(0, 0, 0, 0.14)));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font: inherit;
  font-size: 11.5px;
  transition:
    border-color var(--lumiverse-transition-fast, 150ms ease),
    box-shadow var(--lumiverse-transition-fast, 150ms ease);
}

.gg-input-sm::placeholder {
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(156, 163, 175, 0.6)));
}

.gg-input-sm:focus {
  outline: none;
  border-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.6));
  box-shadow: 0 0 0 2px var(--lumiverse-primary-015, rgba(147, 112, 219, 0.14));
}

.gg-input-sm:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Badges & Status Pills */
.gg-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.16));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.05));
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, currentColor));
  font-size: 10px;
  font-weight: 600;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
}

.gg-badge.is-info {
  border-color: var(--lumiverse-primary-050, rgba(147, 112, 219, 0.36));
  background: var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16));
  color: var(--lumiverse-primary-text, var(--lumiverse-primary, #c4b5fd));
}

.gg-badge.is-warn {
  border-color: var(--lumiverse-warning-050, rgba(245, 158, 11, 0.38));
  background: var(--lumiverse-warning-015, rgba(245, 158, 11, 0.15));
  color: var(--lumiverse-warning-text, var(--lumiverse-warning, #f59e0b));
}

.gg-badge.is-success {
  border-color: var(--lumiverse-success-050, rgba(34, 197, 94, 0.35));
  background: var(--lumiverse-success-015, rgba(34, 197, 94, 0.15));
  color: var(--lumiverse-success-text, var(--lumiverse-success, #22c55e));
}

/* Sticky Armed Steering Banner */
.gg-scene-panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.gg-armed-banner {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px 9px;
  border-radius: 7px;
  border: 1px solid var(--lumiverse-primary-050, rgba(147, 112, 219, 0.44));
  background:
    linear-gradient(
      0deg,
      var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16)),
      var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16))
    ),
    var(--lumiverse-bg-deep, var(--lumiverse-bg-elevated, var(--bg-secondary, #18181f)));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
}

.gg-armed-banner.is-paused {
  border-color: var(--lumiverse-warning-050, rgba(245, 158, 11, 0.44));
  background:
    linear-gradient(
      0deg,
      var(--lumiverse-warning-015, rgba(245, 158, 11, 0.15)),
      var(--lumiverse-warning-015, rgba(245, 158, 11, 0.15))
    ),
    var(--lumiverse-bg-deep, var(--lumiverse-bg-elevated, var(--bg-secondary, #18181f)));
}

.gg-armed-banner-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}

.gg-armed-banner-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
  font-size: 11.5px;
  font-weight: 600;
}

.gg-armed-banner-title > span:last-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gg-armed-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
  background: var(--lumiverse-primary, #a78bfa);
  box-shadow: 0 0 6px var(--lumiverse-primary-050, rgba(147, 112, 219, 0.6));
}

.gg-armed-banner.is-paused .gg-armed-dot {
  background: var(--lumiverse-warning, #f59e0b);
  box-shadow: 0 0 6px var(--lumiverse-warning-050, rgba(245, 158, 11, 0.55));
}

.gg-armed-banner-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

/* Guided Scene Workbench */
.gg-scene-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 6px;
  padding: 20px 12px;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, currentColor));
  font-size: 11.5px;
}

.gg-scene-empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--lumiverse-primary-015, rgba(147, 112, 219, 0.14));
  color: var(--lumiverse-primary, #a78bfa);
}

.gg-scene-empty-icon svg {
  width: 15px;
  height: 15px;
}

.gg-scene-header-badges {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  min-width: 0;
}

.gg-scene-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 8px;
  align-items: start;
}

.gg-scene-grid-2 > .is-span-2 {
  grid-column: 1 / -1;
}

.gg-scene-compact-label {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.7)));
  letter-spacing: 0.02em;
}

.gg-checkbox-row.is-compact {
  padding: 3.5px 7px;
}

.gg-scene-preview-ta {
  width: 100%;
  box-sizing: border-box;
  min-height: 88px;
  max-height: 220px;
  resize: vertical;
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.18));
  background: var(--lumiverse-input-bg, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.14)));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-family: inherit;
  font-size: 11.5px;
  line-height: 1.45;
  transition:
    border-color var(--lumiverse-transition-fast, 150ms ease),
    box-shadow var(--lumiverse-transition-fast, 150ms ease);
}

.gg-scene-preview-ta::placeholder {
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(156, 163, 175, 0.6)));
}

.gg-scene-preview-ta:focus {
  outline: none;
  border-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.6));
  box-shadow: 0 0 0 2px var(--lumiverse-primary-015, rgba(147, 112, 219, 0.14));
}

.gg-scene-preview-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.gg-scene-preview-title-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-wrap: wrap;
}

.gg-scene-preview-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

/* Expandable Textarea (Lumiverse ExpandableTextarea parity) */
.gg-expandable-ta {
  position: relative;
  width: 100%;
  min-width: 0;
}

.gg-expandable-ta-slot {
  width: 100%;
  min-width: 0;
}

.gg-expandable-ta-slot textarea {
  padding-right: 34px;
  box-sizing: border-box;
}

.gg-expandable-ta-fallback {
  width: 100%;
  box-sizing: border-box;
  padding: 6px 34px 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.18));
  background: var(--lumiverse-input-bg, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.14)));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-family: inherit;
  font-size: 11.5px;
  line-height: 1.45;
  resize: vertical;
}

.gg-ta-expand-btn {
  position: absolute;
  top: 5px;
  right: 8px;
  width: var(--lumiverse-btn-icon-sm, 24px);
  height: var(--lumiverse-btn-icon-sm, 24px);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background: var(--lumiverse-bg-deep, var(--lumiverse-bg-elevated, var(--bg-secondary, var(--lumiverse-bg, #0f0d15))));
  border: 1px solid var(--lumiverse-border, rgba(255, 255, 255, 0.14));
  color: var(--lumiverse-text-dim, rgba(255, 255, 255, 0.55));
  cursor: pointer;
  opacity: 0;
  transition: all 0.15s ease;
  z-index: 2;
  padding: 0;
}

.gg-expandable-ta:hover .gg-ta-expand-btn:not(:disabled),
.gg-expandable-ta:focus-within .gg-ta-expand-btn:not(:disabled) {
  opacity: 1;
}

@media (any-hover: none) {
  .gg-ta-expand-btn:not(:disabled) {
    opacity: 0.7;
  }
}

.gg-ta-expand-btn:hover:not(:disabled) {
  color: var(--lumiverse-primary, #c4b5fd);
  border-color: var(--lumiverse-primary, #c4b5fd);
}

.gg-ta-expand-btn:disabled {
  opacity: 0;
  pointer-events: none;
}

/* Expanded Textarea Modal Content (mounted inside ctx.ui.showModal) */
.gg-expanded-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  min-height: min(560px, calc(70vh - 120px));
  min-height: min(560px, calc(70dvh - 120px - var(--gg-keyboard-inset-bottom, 0px)));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-family: var(--lumiverse-font-family, inherit);
  font-size: 12px;
}

.gg-expanded-editor-status {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.gg-expanded-editor-ta {
  width: 100%;
  flex: 1 1 auto;
  min-height: min(460px, calc(70vh - 200px));
  min-height: min(460px, calc(70dvh - 200px - var(--gg-keyboard-inset-bottom, 0px)));
  box-sizing: border-box;
  resize: vertical;
  padding: 10px 12px;
  border-radius: 7px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.22));
  background: var(--lumiverse-input-bg, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.16)));
  color: var(--lumiverse-text, var(--text-primary, currentColor));
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.55;
  scrollbar-width: thin;
  scrollbar-color: var(--lumiverse-primary-020, rgba(147, 112, 219, 0.22)) transparent;
}

@media (max-width: 640px), (max-height: 600px) {
  .gg-expanded-editor {
    min-height: min(340px, 55vh);
    min-height: min(340px, calc(55dvh - var(--gg-keyboard-inset-bottom, 0px)));
  }
  .gg-expanded-editor-ta {
    min-height: min(240px, 40vh);
    min-height: min(240px, calc(40dvh - var(--gg-keyboard-inset-bottom, 0px)));
  }
}

.gg-expanded-editor-ta::placeholder {
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(156, 163, 175, 0.6)));
}

.gg-expanded-editor-ta:focus {
  outline: none;
  border-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.6));
  box-shadow: 0 0 0 2px var(--lumiverse-primary-015, rgba(147, 112, 219, 0.14));
}

.gg-expanded-editor-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.14));
  flex-wrap: wrap;
}

.gg-expanded-editor-footer-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.gg-expanded-editor-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.gg-expanded-editor-counts {
  margin: 0;
  font-variant-numeric: tabular-nums;
}

/* Fallback Modal Overlay (only when host lacks ctx.ui.showModal) */
.gg-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 12000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.58);
  backdrop-filter: blur(2px);
}

.gg-modal-dialog {
  display: flex;
  flex-direction: column;
  width: min(860px, calc(100vw - 32px));
  max-height: min(720px, calc(100vh - 32px));
  max-height: min(720px, calc(100dvh - 32px - var(--gg-keyboard-inset-bottom, 0px)));
  border-radius: 10px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.26));
  background: var(--lumiverse-bg-deep, var(--bg-secondary, #18181f));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.gg-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.16));
}

.gg-modal-title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}

.gg-modal-content {
  padding: 12px 14px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.gg-scene-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 8px;
  border-top: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.14));
}

.gg-scene-primary-btn {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6.5px 12px;
  border-radius: 7px;
  border: 1px solid var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
  background: var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
  color: var(--lumiverse-primary-contrast, #ffffff);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background var(--lumiverse-transition-fast, 150ms ease),
    border-color var(--lumiverse-transition-fast, 150ms ease),
    opacity var(--lumiverse-transition-fast, 150ms ease);
}

.gg-scene-primary-btn:hover:not(:disabled) {
  background: var(--lumiverse-primary-hover, var(--lumiverse-primary, rgba(167, 132, 239, 0.95)));
  border-color: var(--lumiverse-primary-hover, var(--lumiverse-primary, rgba(167, 132, 239, 0.95)));
}

.gg-scene-primary-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.gg-scene-stop-btn {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6.5px 12px;
  border-radius: 7px;
  border: 1px solid var(--lumiverse-danger-050, rgba(239, 68, 68, 0.5));
  background: var(--lumiverse-danger-015, rgba(239, 68, 68, 0.16));
  color: var(--lumiverse-danger-text, var(--lumiverse-danger, #ef4444));
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.gg-scene-stop-btn:hover {
  background: var(--lumiverse-danger-020, rgba(239, 68, 68, 0.25));
}

.gg-spinner {
  width: 11px;
  height: 11px;
  border-radius: 999px;
  border: 1.5px solid currentColor;
  border-right-color: transparent;
  display: inline-block;
  animation: gg-spin 0.8s linear infinite;
}

@keyframes gg-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Recovery & Order Lists (Minimalist Flat Rows) */
.gg-recovery-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 220px;
  overflow-y: auto;
}

.gg-recovery-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.12));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.03));
}

.gg-recovery-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.gg-recovery-tag {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.6)));
}

.gg-recovery-snippet {
  font-size: 11.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gg-order-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.gg-order-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.12));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.03));
}

.gg-order-item-left {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.gg-order-item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, currentColor));
}

.gg-order-item-icon svg {
  width: 13px;
  height: 13px;
  display: block;
}

.gg-order-item-label {
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gg-order-item-state {
  font-size: 10px;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.55)));
}

.gg-order-item-controls {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

.gg-icon-btn-sm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border-radius: 5px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.16));
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.05));
  color: inherit;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
}

.gg-icon-btn-sm:hover:not(:disabled) {
  background: var(--lumiverse-fill-hover, rgba(255, 255, 255, 0.12));
}

.gg-icon-btn-sm:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* Drop-Up Quick Menu (portaled to document.body) */
.gg-dropup-menu {
  position: fixed;
  z-index: 11000;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 210px;
  max-width: calc((100vw - 16px) / var(--lumiverse-ui-scale, 1));
  padding: 4px;
  border-radius: var(--lcs-radius-md, 10px);
  border: 1px solid var(--lumiverse-border, var(--border-color, rgba(255, 255, 255, 0.14)));
  background: var(--lumiverse-bg-deep, var(--bg-secondary, #18181f));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  box-shadow:
    0 10px 28px rgba(0, 0, 0, 0.45),
    0 2px 8px rgba(0, 0, 0, 0.25);
  box-sizing: border-box;
}

.gg-dropup-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 34px;
  padding: 6px 10px;
  border: none;
  border-radius: var(--lcs-radius-xs, 6px);
  background: transparent;
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.25;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
  transition:
    background 120ms ease,
    color 120ms ease;
}

.gg-dropup-item:hover {
  background: var(--lumiverse-fill, var(--bg-hover, rgba(255, 255, 255, 0.08)));
}

.gg-dropup-item:focus-visible {
  background: var(--lumiverse-fill, var(--bg-hover, rgba(255, 255, 255, 0.08)));
  outline: 2px solid var(--lumiverse-primary, var(--accent-primary, #8b5cf6));
  outline-offset: -2px;
}

.gg-dropup-item.is-danger {
  color: var(--lumiverse-danger-text, var(--lumiverse-danger, #ef4444));
}

.gg-dropup-item svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  pointer-events: none;
  display: block;
  color: var(--lumiverse-primary, var(--accent-primary, currentColor));
}

.gg-dropup-item.is-danger svg {
  color: var(--lumiverse-danger-text, var(--lumiverse-danger, #ef4444));
}

.gg-dropup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 6px 6px;
  border-bottom: 1px solid var(--lumiverse-border, var(--border-color, rgba(255, 255, 255, 0.1)));
  margin-bottom: 2px;
}

.gg-dropup-back {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: none;
  border-radius: var(--lcs-radius-xs, 6px);
  background: transparent;
  color: var(--lumiverse-text-dim, var(--text-secondary, rgba(229, 231, 235, 0.75)));
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
}

.gg-dropup-back:hover {
  background: var(--lumiverse-fill, var(--bg-hover, rgba(255, 255, 255, 0.08)));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
}

.gg-dropup-title {
  font-size: 11px;
  font-weight: 600;
  color: var(--lumiverse-text-dim, var(--text-secondary, rgba(229, 231, 235, 0.6)));
  padding-right: 4px;
}

.gg-dropup-history-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 220px;
  overflow-y: auto;
}

.gg-dropup-history-item {
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: min(220px, 100%);
  max-width: 300px;
}

.gg-dropup-history-tag {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--lumiverse-text-dim, var(--text-secondary, rgba(229, 231, 235, 0.6)));
}

.gg-dropup-history-snippet {
  font-size: 12.5px;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gg-dropup-empty {
  padding: 10px 12px;
  font-size: 12px;
  color: var(--lumiverse-text-dim, var(--text-secondary, rgba(229, 231, 235, 0.65)));
  text-align: center;
}

/* Streaming Indicator */
.gg-streaming-indicator {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 0;
}

.gg-streaming-indicator--after {
  margin-top: 4px;
}

.gg-streaming-indicator--optimistic {
  padding: 8px 16px;
}

.gg-streaming-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--lumiverse-primary, rgba(147, 112, 219, 0.9));
  animation: gg-streaming-bounce 1.2s ease-in-out infinite;
}

.gg-streaming-dot:nth-child(2) {
  animation-delay: 0.15s;
}

.gg-streaming-dot:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes gg-streaming-bounce {
  0%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-5px);
    opacity: 1;
  }
}

/* Floating Chat Heads */
.gg-chat-heads-root {
  position: fixed;
  z-index: 10950;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 6px;
  overflow: visible;
  transform: translate(-50%, -50%);
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: none;
  cursor: grab;
}

.gg-chat-heads-root.is-dragging {
  cursor: grabbing;
}

.gg-chat-heads-root.is-dragging .gg-chat-head {
  cursor: grabbing;
}

.gg-chat-heads-root.is-dragging .gg-chat-head:active {
  transform: none;
}

.gg-chat-head-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: none;
}

.gg-chat-head-dismiss {
  position: absolute;
  top: -4px;
  left: -4px;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--lumiverse-border, rgba(255, 255, 255, 0.25));
  background: var(--lumiverse-bg-deep, #18181f);
  color: var(--lumiverse-text, #e5e7eb);
  font-size: 11px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: manipulation;
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 140ms ease, transform 140ms ease, background 140ms ease;
  z-index: 1;
}

.gg-chat-head-item:hover .gg-chat-head-dismiss,
.gg-chat-head-item:focus-within .gg-chat-head-dismiss {
  opacity: 1;
  transform: scale(1);
}

.gg-chat-head-dismiss:hover {
  background: var(--lumiverse-danger, #ef4444);
  border-color: var(--lumiverse-border-hover, rgba(255, 255, 255, 0.4));
  color: var(--lumiverse-danger-contrast, var(--lumiverse-primary-contrast, #fff));
}

@media (hover: none), (pointer: coarse) {
  .gg-chat-head-dismiss {
    opacity: 1;
    transform: scale(1);
    width: 22px;
    height: 22px;
    top: -5px;
    left: -5px;
    font-size: 12px;
  }
}

.gg-chat-head {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border-radius: 50%;
  border: 2px solid var(--lumiverse-border, rgba(255, 255, 255, 0.22));
  background: var(--lumiverse-bg-deep, var(--bg-secondary, #18181f));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.45),
    0 2px 6px rgba(0, 0, 0, 0.28);
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: none;
  transition:
    transform 140ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.gg-chat-head:hover {
  transform: scale(1.06);
}

.gg-chat-head:active {
  transform: scale(0.96);
}

.gg-chat-head.is-running {
  border-color: var(--lumiverse-warning, #f59e0b);
  box-shadow:
    0 0 0 3px var(--lumiverse-warning-020, var(--lumiverse-warning-015, rgba(245, 158, 11, 0.24))),
    0 8px 24px rgba(0, 0, 0, 0.45);
}

.gg-chat-head.is-running::after {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  border: 2px solid var(--lumiverse-primary-050, rgba(139, 92, 246, 0.45));
  pointer-events: none;
  will-change: transform, opacity;
  animation: gg-chat-head-pulse 1.5s ease-in-out infinite;
}

.gg-chat-head.is-streaming {
  border-color: var(--lumiverse-primary, #8b5cf6);
  box-shadow:
    0 0 0 3px var(--lumiverse-primary-020, rgba(139, 92, 246, 0.28)),
    0 8px 24px rgba(0, 0, 0, 0.45);
}

.gg-chat-head.is-completed {
  border-color: var(--lumiverse-success, #22c55e);
  box-shadow:
    0 0 0 3px var(--lumiverse-success-020, var(--lumiverse-success-015, rgba(34, 197, 94, 0.3))),
    0 8px 24px rgba(0, 0, 0, 0.45);
}

.gg-chat-head-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  pointer-events: none;
  -webkit-user-drag: none;
  display: block;
}

.gg-chat-head-initials {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: var(--lumiverse-text, #e5e7eb);
  pointer-events: none;
}

.gg-chat-head-badge {
  position: absolute;
  right: -2px;
  bottom: -2px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 2px solid var(--lumiverse-bg-deep, #18181f);
  background: var(--lumiverse-warning, #f59e0b);
  pointer-events: none;
}

.gg-chat-head.is-streaming .gg-chat-head-badge {
  background: var(--lumiverse-primary, #8b5cf6);
}

.gg-chat-head.is-completed .gg-chat-head-badge {
  background: var(--lumiverse-success, #22c55e);
}

.gg-chat-head-pip {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 2px solid var(--lumiverse-bg-deep, #18181f);
  background: var(--lumiverse-danger, #ef4444);
  pointer-events: none;
}

@keyframes gg-chat-head-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.75;
  }
  50% {
    transform: scale(1.16);
    opacity: 0;
  }
}

/* Searchable Picker (mobile-safe button combobox + portaled popover) */
.gg-picker-wrap {
  width: 100%;
  min-width: 0;
}

.gg-picker-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-width: 0;
}

.gg-picker-trigger {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-height: 30px;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.2));
  background: var(--lumiverse-input-bg, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.14)));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  font-family: inherit;
  font-size: 11.5px;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  transition:
    border-color var(--lumiverse-transition-fast, 150ms ease),
    background var(--lumiverse-transition-fast, 150ms ease),
    box-shadow var(--lumiverse-transition-fast, 150ms ease);
}

.gg-picker-trigger:hover:not(:disabled) {
  border-color: var(--lumiverse-border-hover, rgba(147, 112, 219, 0.36));
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.05));
}

.gg-picker-trigger[aria-expanded="true"] {
  border-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.65));
  box-shadow: 0 0 0 2px var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16));
}

.gg-picker-trigger:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.gg-picker-trigger-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gg-picker-trigger-placeholder {
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(156, 163, 175, 0.68)));
}

.gg-picker-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.65)));
  transition: transform var(--lumiverse-transition-fast, 150ms ease);
}

.gg-picker-trigger[aria-expanded="true"] .gg-picker-chevron {
  transform: rotate(180deg);
  color: var(--lumiverse-primary, #a78bfa);
}

.gg-picker-refresh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  padding: 0;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.2));
  background: var(--lumiverse-fill-subtle, rgba(255, 255, 255, 0.04));
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.72)));
  cursor: pointer;
  touch-action: manipulation;
  transition:
    background var(--lumiverse-transition-fast, 150ms ease),
    border-color var(--lumiverse-transition-fast, 150ms ease),
    color var(--lumiverse-transition-fast, 150ms ease);
}

.gg-picker-refresh-btn:hover:not(:disabled) {
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.08));
  border-color: var(--lumiverse-border-hover, rgba(147, 112, 219, 0.36));
  color: var(--lumiverse-text, #e5e7eb);
}

.gg-picker-refresh-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.gg-picker-refresh-btn.is-loading svg {
  animation: gg-spin 0.8s linear infinite;
}

.gg-picker-popover {
  position: fixed;
  z-index: 12500;
  display: flex;
  flex-direction: column;
  min-width: 200px;
  max-width: calc((100vw - 16px) / var(--lumiverse-ui-scale, 1));
  border-radius: var(--lcs-radius-md, 8px);
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.26));
  background: var(--lumiverse-bg-deep, var(--lumiverse-bg, var(--bg-secondary, #18181f)));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  box-shadow: var(
    --lumiverse-shadow-lg,
    0 12px 32px rgba(0, 0, 0, 0.5),
    0 2px 8px rgba(0, 0, 0, 0.28)
  );
  overflow: hidden;
  box-sizing: border-box;
  font-family: var(--lumiverse-font-family, inherit);
  font-size: 12px;
}

.gg-picker-search-row {
  padding: 6px;
  border-bottom: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.16));
  background: var(--lumiverse-bg, var(--lumiverse-bg-deep, rgba(0, 0, 0, 0.14)));
  flex-shrink: 0;
}

.gg-picker-search-input {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid var(--lumiverse-border, rgba(147, 112, 219, 0.2));
  background: var(--lumiverse-bg-deep, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.18)));
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  font-family: inherit;
  font-size: 12px;
  line-height: 1.35;
  appearance: none;
  -webkit-appearance: none;
  transition:
    border-color var(--lumiverse-transition-fast, 150ms ease),
    box-shadow var(--lumiverse-transition-fast, 150ms ease);
}

@media (pointer: coarse) {
  .gg-picker-search-input {
    font-size: 16px;
  }
}

.gg-picker-search-input::placeholder {
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(156, 163, 175, 0.65)));
}

.gg-picker-search-input:focus {
  outline: none;
  border-color: var(--lumiverse-primary, rgba(147, 112, 219, 0.65));
  box-shadow: 0 0 0 2px var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16));
}

.gg-picker-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px;
  max-height: 260px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  outline: none;
}

.gg-picker-option {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  box-sizing: border-box;
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--lumiverse-text, var(--text-primary, #e5e7eb));
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  transition:
    background var(--lumiverse-transition-fast, 120ms ease),
    border-color var(--lumiverse-transition-fast, 120ms ease);
}

.gg-picker-option:hover:not(.is-disabled),
.gg-picker-option.is-active:not(.is-disabled) {
  background: var(--lumiverse-fill, rgba(255, 255, 255, 0.08));
}

.gg-picker-option.is-selected {
  background: var(--lumiverse-primary-015, rgba(147, 112, 219, 0.16));
  border-color: var(--lumiverse-primary-050, rgba(147, 112, 219, 0.38));
}

.gg-picker-option.is-active.is-selected {
  background: var(--lumiverse-primary-020, rgba(147, 112, 219, 0.24));
  border-color: var(--lumiverse-primary-050, rgba(147, 112, 219, 0.55));
}

.gg-picker-option:focus-visible {
  outline: 1.5px solid var(--lumiverse-primary, #a78bfa);
  outline-offset: -1.5px;
}

.gg-picker-option.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.gg-picker-option-label {
  width: 100%;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.gg-picker-option.is-custom .gg-picker-option-label {
  color: var(--lumiverse-primary-text, var(--lumiverse-primary, #c4b5fd));
}

.gg-picker-option-sublabel {
  width: 100%;
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.62)));
  overflow-wrap: anywhere;
}

.gg-picker-empty {
  padding: 10px 10px;
  font-size: 11.5px;
  line-height: 1.4;
  text-align: center;
  color: var(--lumiverse-text-muted, var(--lumiverse-text-dim, rgba(229, 231, 235, 0.62)));
}

@media (prefers-reduced-motion: reduce) {
  .gg-btn,
  .gg-chat-head,
  .gg-chat-head.is-running::after,
  .gg-chat-head-dismiss,
  .gg-card-chevron,
  .gg-dropup-item,
  .gg-drawer-nav-btn,
  .gg-subnav-btn,
  .gg-picker-trigger,
  .gg-picker-chevron,
  .gg-picker-refresh-btn,
  .gg-picker-refresh-btn.is-loading svg,
  .gg-picker-search-input,
  .gg-picker-option,
  .gg-spinner {
    animation: none !important;
    transition: none !important;
  }
}
`;var ai="pending:",cr=200,ur=100,pr=50,hr=500,gr=1e4,vn=300000;class yn extends Error{constructor(e){super(`Timed out waiting for ${e}.`);this.name="RpcTimeoutError"}}function mr(e){if(e instanceof yn)return!0;let t=e instanceof Error?e.message:String(e);return/^Timed out waiting for /i.test(t)||/^Timeout waiting for /i.test(t)}function Xe(e){return typeof e==="string"&&e.startsWith(ai)}function pt(e){return Boolean(e)&&typeof e==="object"&&!Array.isArray(e)}function et(e){return pt(e)&&typeof e.chatId==="string"&&e.chatId.length>0&&typeof e.status==="string"&&typeof e.pacing==="string"}function Qe(e){if(et(e))return e;if(pt(e)&&"armedScene"in e)return et(e.armedScene)?e.armedScene:null;return null}function Le(e,t){if(Object.is(e,t))return!0;if(typeof e!==typeof t||e===null||t===null)return!1;if(typeof e!=="object")return!1;if(Array.isArray(e)||Array.isArray(t)){if(!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let o=0;o<e.length;o+=1)if(!Le(e[o],t[o]))return!1;return!0}let n=e,r=t,i=Object.keys(n),s=Object.keys(r);if(i.length!==s.length)return!1;for(let o of i){if(!Object.prototype.hasOwnProperty.call(r,o))return!1;if(!Le(n[o],r[o]))return!1}return!0}function bn(e){if(!pt(e))return null;if(typeof e.chatId==="string"&&e.chatId)return e.chatId;if(pt(e.chat)&&typeof e.chat.id==="string")return e.chat.id;return null}function fr(e){let t=bn(e);if(t)return t;if(pt(e)&&typeof e.id==="string"&&e.id)return e.id;return null}function si(e,t){if(!Array.isArray(t)||t.length===0)return e;return{...e,connections:t.map((n)=>({id:n.id,name:n.name,provider:n.provider??"",model:n.model??"",isDefault:Boolean(n.is_default)}))}}async function vr(e,t){if(e.connections.length>0||!t.connections?.list)return e;try{let n=t.connections.list();if(n&&typeof n.then==="function"){let r=await n;return si(e,r)}return si(e,n)}catch{return e}}function ns(e){let t=e,n=t.dom.addStyle(ri),r=[],i=!1,s=0,o=0,p=0,a=0,h=0,u=0,g=0,y=!1,c=new Set,d=null,x=!1,S=!1,w=!1,T=null,P=null,E=new Map,D=new Map,N=new Map,_=new Set,v=new Map,L=new Map,z=[0,20,50,100,200],B,I=null,C=0,k,K,j=0,ae=null,q=null,pe=!1,he=!1,R=!1,A=!0,H=!1,U=null,Z=!1,M=new Map,J=new Map,de=0;function F(){de+=1,M.clear(),J.clear()}function we(l,m){if(i)return Promise.reject(Error("Extension unloaded."));let f=le(),b=l??f??"__default__";if(!m?.forceRefresh){let X=M.get(b);if(X)return Promise.resolve(X);let ne=J.get(b);if(ne)return ne}let G=de,V=ue("list_connection_models",{connectionId:l,activeConnectionId:f}).then((X)=>{if(!i&&G===de&&J.get(b)===V)M.set(b,X);return X}).finally(()=>{if(J.get(b)===V)J.delete(b)});return J.set(b,V),V}function W(){try{let l=t.getActiveChat?.();return{chatId:typeof l?.chatId==="string"&&l.chatId?l.chatId:null,...l?.characterId!==void 0?{characterId:l.characterId}:{}}}catch{return{chatId:null}}}function le(){try{return t.connections?.getActive?.()?.activeProfileId??null}catch{return null}}let te=W().chatId;function re(l){if(!l)return null;return D.get(l)??null}function Y(l,m){if(l)if(m&&m.chatId===l)D.set(l,m);else D.delete(l);let f=W().chatId;O.setArmedScene(re(f),f),Se()}function Ce(l){let m=Array.isArray(l.armedScenes),f=l.armedScene!==void 0;if(!m&&!f)return;if(m){D.clear();for(let b of l.armedScenes)if(et(b))D.set(b.chatId,b)}if(et(l.armedScene))D.set(l.armedScene.chatId,l.armedScene);else if(!m&&l.armedScene===null){let b=W().chatId;if(b)D.delete(b)}}function ye(l){if(!l||Xe(l))return;if(_.has(l))_.delete(l);else if(_.size>=ur){let m=_.values().next().value;if(m!==void 0)_.delete(m)}_.add(l)}function ht(){if(K!==void 0)clearInterval(K),K=void 0}function Ge(){if(i||E.size===0){ht();return}if(K!==void 0)return;K=setInterval(()=>{if(i||E.size===0){ht();return}if(typeof document<"u"&&document.visibilityState==="hidden")return;me({onlyIfChanged:!0})},gr)}function gt(){if(i)return;if(E.size===0&&N.size===0)return;let l=Date.now();if(l-j<hr)return;j=l,me({onlyIfChanged:!0})}function He(l,m){if(v.has(l))v.delete(l);else if(v.size>=cr){let f=v.keys().next().value;if(f!==void 0)v.delete(f)}v.set(l,m)}try{ae=t.ui.mount("chat_composer_above")}catch{ae=null}function xe(l){if(!l)return null;return E.get(l)??(P?.chatId===l?P:null)}function Te(l){if(!l)return!1;return Boolean(xe(l))||c.has(l)}function Be(){let l=W().chatId;if(l&&E.has(l)){P=E.get(l);return}let m=null;for(let f of E.values())if(!m||f.startedAt>=m.startedAt)m=f;P=m}function tt(l,m,f){let b={runId:`${ai}${++o}`,actionId:l,chatId:m,startedAt:Date.now(),...f?.backgroundSwipe?{backgroundSwipe:!0}:{}};if(u+=1,j=0,He(m,u),E.set(m,b),Ge(),Be(),d)d={...d,activeRun:P};let G=W().chatId,V=xe(G);return qe.sync(V),O.setSceneActiveRun(V),Se(),b}function Ae(l,m){let f=E.get(l);if(!f||f.runId!==m)return!1;if(u+=1,He(l,u),E.delete(l),Ge(),Be(),d)d={...d,activeRun:P};if(!i){let b=W().chatId,G=xe(b);qe.sync(G),O.setSceneActiveRun(G),Se()}return!0}function Pe(){if(B!==void 0)clearTimeout(B),B=void 0;I=null,C=0}function Kt(l){if(i)return;if(I!==l)Pe(),I=l,C=0;if(B!==void 0)return;let m=z[C];if(m===void 0)return;C+=1,B=setTimeout(()=>{if(B=void 0,i)return;zt(l,{fromRetry:!0})},m)}function Fe(l,m){if(L.has(l))L.delete(l);else if(L.size>=pr){let f=L.keys().next().value;if(f!==void 0)L.delete(f)}L.set(l,m)}function zt(l,m={}){if(i||!l)return;let f=L.get(l);if(f===void 0){if(I===l)Pe();return}let b=Ve();if(W().chatId!==l){if(I===l)Pe();return}if(!Ue(b)||b.chatId!==l){if(!m.fromRetry)Pe();Kt(l);return}if(Pe(),b.text.trim().length>0){L.delete(l);return}if(nt(f,b))L.delete(l),it(b)}function Ve(){if(i)return null;try{return t.composer?.getState?.()??null}catch{return null}}function Ue(l){return Boolean(l)&&l.mounted!==!1}function nt(l,m){if(i)return!1;let f=m!==void 0?m:Ve();if(!Ue(f))return!1;try{return t.composer.setText(l),!0}catch{return!1}}function it(l){if(i)return!1;let m=l!==void 0?l:Ve();if(!Ue(m))return!1;try{return t.composer.focus(),!0}catch{return!1}}let De=new Map;function ue(l,m,f=30000,b){if(i)return Promise.reject(Error("Extension unloaded."));let G=`gg-${++s}-${Date.now().toString(36)}`;return new Promise((V,X)=>{let ne=setTimeout(()=>{De.delete(G),X(new yn(l))},f);De.set(G,{resolve:(ee)=>V(ee),reject:X,timer:ne}),b?.(G),t.sendToBackend({type:"gg:rpc",requestId:G,action:l,input:m})})}function oe(l,m="info",f=5000){if(i)return;if(O.setNotice(l,m),k)clearTimeout(k),k=void 0;if(ae)if(!l)ae.replaceChildren();else{let b=document.createElement("div");if(b.className=`gg-notice${m==="error"?" is-error":m==="warn"?" is-warn":""}`,m==="error"||m==="warn")b.setAttribute("role","alert"),b.setAttribute("aria-live","assertive");else b.setAttribute("role","status"),b.setAttribute("aria-live","polite");b.style.margin="4px 12px",b.textContent=l,ae.replaceChildren(b)}if(l&&f>0)k=setTimeout(()=>{if(k=void 0,i)return;O.setNotice("","info"),ae?.replaceChildren()},f)}function Ke(){if(k)clearTimeout(k),k=void 0;if(i)return;O.setNotice("","info"),ae?.replaceChildren()}function xn(){if(i)return;let{chatId:l}=W();O.setRecoveryBusy(Te(l))}function At(){if(T)T(),T=null}function Se(){if(i||!d)return;let{chatId:l}=W();In.render({settings:d.settings,activeRun:xe(l),isBusy:Te(l),recovery:d.recovery,hasActiveChat:Boolean(l),chatId:l,armedScene:re(l)}),xn()}function Re(){if(i)return;if(d)Se();else xn()}async function Oe(l={}){if(i)return;if(!l.force&&!O.isShowingGuidedScene())return;let{chatId:m}=W(),f=++a;if(!m){O.setSceneLoading(!1),O.setSceneContext(null,null);return}O.setSceneLoading(!0);try{let b=await ue("get_scene_context",{chatId:m});if(i||f!==a||W().chatId!==m)return;if(b&&typeof b.chatId==="string")if(b.armedScene)D.set(b.chatId,b.armedScene);else D.delete(b.chatId);O.setSceneLoading(!1),O.setSceneContext(b,null),Se()}catch(b){if(i||f!==a||W().chatId!==m)return;O.setSceneLoading(!1);let G=b instanceof Error?b.message:String(b);O.setSceneContext(null,G)}}async function oi(l){if(i||!d)return;let m=St(d.settings.guidedScene),f={...d.settings,guidedScene:{...m,...l}},b=++h;d={...d,settings:f},O.syncSettings(f),Se();try{let G=await ue("save_settings",f);if(i||!d||b!==h)return;let V=Le(G,d.settings);if(d={...d,settings:G},!V)O.syncSettings(G),Se()}catch(G){if(i)return;if(oe(`Failed saving settings: ${G instanceof Error?G.message:String(G)}`,"error"),b===h)me()}}function Sn(l){if(i)return;if(Xe(l)){let m=W().chatId,b=((m?E.get(m):void 0)??Array.from(E.values()).find((G)=>G.runId===l))?.chatId??m;if(b)Ae(b,l),ue("abort_action",{chatId:b}).catch(()=>{return});return}ue("abort_action",{runId:l}).then((m)=>{if(i)return;if(!m?.aborted)me({onlyIfChanged:!0})},()=>{if(i)return;me({onlyIfChanged:!0})})}async function wn(l){if(i)throw Error("Extension unloaded.");let m=l.chatId;if(!m)throw Error("Open a chat before dropping a scene.");if(Te(m))throw Error("Wait for the active guided run to finish first.");let f=Boolean(l.draftLocked)&&Boolean((l.lockedDraftText??l.previewText)?.trim()),b=l.delivery!=="cut"&&l.adjustmentMode==="verbatim"&&!f,G=l.adjustmentMode!=="verbatim"&&!f,V=b||G;c.add(m);let X=V?tt("guided_scene",m):null;if(!V)Re();let ne=!1,ee="",ve={requestId:"",actionId:"guided_scene",chatId:m,startedAt:Date.now(),observedRunId:null,cancelAsReconciled:()=>{if(ne)return;ne=!0;let se=De.get(ee);if(se)De.delete(ee),clearTimeout(se.timer),se.resolve(void 0);if(N.get(m)===ve)N.delete(m);if(c.delete(m),X)Ae(m,X.runId);Re()}};try{Ke();let se=await ue("drop_scene_now",l,vn,(ce)=>{ee=ce,ve.requestId=ce,N.set(m,ve)});if(N.get(m)===ve)N.delete(m);if(X)Ae(m,X.runId);if(!i&&!ne&&x&&O.isShowingGuidedScene())Oe();return se}catch(se){if(N.get(m)===ve)N.delete(m);if(X)Ae(m,X.runId);if(!i&&!ne&&xe(m))me({onlyIfChanged:!0});throw se}finally{if(N.get(m)===ve)N.delete(m);if(c.delete(m),X)Ae(m,X.runId);Re()}}function li(){if(i)return;let l=null;try{l=t.ui?.events?.getDrawerState?.()??null}catch{l=null}if(Boolean(l?.open)&&l?.tabId===O.getTabId()&&O.isShowingGuidedScene()){ue("close_drawer").catch(()=>{return});return}let f=O.isShowingGuidedScene();if(O.openGuidedScene(),!x)x=!0,At(),O.render(d);w=!0;try{O.activate()}finally{w=!1}if(!S)me({onlyIfChanged:!1,includeCatalogs:!0});if(f)Oe({force:!0})}async function di(){if(i)return;let{chatId:l}=W();if(!l)return;try{let m=await ue("drop_next_turn",{chatId:l});if(i)return;Y(l,Qe(m)),oe("Guided Scene set to drop on the next turn.","info")}catch(m){if(i)return;oe(m instanceof Error?m.message:String(m),"error",7000)}}async function ci(){if(i)return;let{chatId:l}=W();if(!l)return;let m=re(l);if(!m)return;try{await wn({chatId:l,greetingSource:m.greetingSource,selectedGreetingKey:m.selectedGreetingKey??null,greetingLabel:m.greetingLabel,rawGreetingText:m.rawGreetingText,speakerCharacterId:m.speakerCharacterId??null,speakerCharacterName:m.speakerCharacterName??null,delivery:m.delivery,transitionNote:m.transitionNote,adjustmentMode:m.adjustmentMode,customDirection:m.customDirection,keepMediaIntact:m.keepMediaIntact??d?.settings.guidedScene?.keepMediaIntact??!0,draftLocked:m.draftLocked,lockedDraftText:m.lockedDraftText,previewText:m.lockedDraftText??void 0,dropTarget:"new_message",activeConnectionId:le()})}catch(f){if(i)return;oe(f instanceof Error?f.message:String(f),"error",7000)}}async function ui(){if(i)return;let{chatId:l}=W();if(!l)return;let m=re(l);if(!m)return;let f=m.status==="paused"?"resume_scene":"pause_scene";try{let b=await ue(f,{chatId:l});if(i)return;Y(l,Qe(b))}catch(b){if(i)return;oe(b instanceof Error?b.message:String(b),"error",7000)}}async function pi(){if(i)return;let{chatId:l}=W();if(!l)return;try{if(await ue("cancel_scene",{chatId:l}),i)return;Y(l,null)}catch(m){if(i)return;oe(m instanceof Error?m.message:String(m),"error",7000)}}async function me(l={}){if(i)return!1;if(!x&&O.isTabConnected())x=!0,At(),O.render(d);let m=x&&O.isTabConnected(),f=l.includeCatalogs!==void 0?Boolean(l.includeCatalogs):x&&(!S||m);if(q&&(!f||pe)){if(R=!0,A=A&&Boolean(l.onlyIfChanged),H=H||f,l.fresh){if(await q,i)return!1;if(q)return q;return me({onlyIfChanged:l.onlyIfChanged,includeCatalogs:f,fresh:!1})}return q}if(l.includeCatalogs===!0&&!l.onlyIfChanged)F();let b;return b=(async()=>{let G=++p,V=h,X=u;try{let ne=await ue("get_bootstrap",{includeCatalogs:f});if(i)return!1;if(G!==p){if(q&&q!==b)return q;return he}let ee=f?await vr(ne,t):ne;if(i)return!1;if(G!==p){if(q&&q!==b)return q;return he}let ve=d&&h!==V?d.settings:ee.settings;Ce(ee);let se=new Map,ce=ee.activeRuns;if(Array.isArray(ce)){for(let Q of ce)if(Q&&typeof Q.chatId==="string"&&Q.chatId.length>0)se.set(Q.chatId,Q)}if(ee.activeRun&&typeof ee.activeRun.chatId==="string"&&ee.activeRun.chatId.length>0)se.set(ee.activeRun.chatId,ee.activeRun);let ge=new Map;for(let[Q,ie]of E.entries())if(!Xe(ie.runId))ge.set(Q,ie.runId);let Ne=ee.recentTerminalRuns,Ze=Array.isArray(Ne)?Ne:[];for(let[Q,ie]of se.entries())if(!Xe(ie.runId)){let ke=N.get(Q);if(ke)ke.observedRunId=ie.runId}let kn=new Map;for(let[Q,ie]of E.entries())if(Xe(ie.runId)&&c.has(Q))kn.set(Q,ie);if(u===X){E.clear();for(let[Q,ie]of se.entries())E.set(Q,ie)}else if(g<=X){for(let Q of[...E.keys()])if((v.get(Q)??0)<=X){let ie=se.get(Q);if(ie)E.set(Q,ie);else E.delete(Q)}for(let[Q,ie]of se.entries())if(!E.has(Q)&&(v.get(Q)??0)<=X)E.set(Q,ie)}for(let[Q,ie]of[...N.entries()]){if((v.get(Q)??0)>X)continue;let ke=se.get(Q),Ln=ge.get(Q)??null,Pn=Ze.find((Mt)=>ie.observedRunId!==null?Mt.runId===ie.observedRunId:Mt.chatId===Q&&Mt.actionId===ie.actionId&&Mt.finishedAt>=ie.startedAt);if(Pn!==void 0&&(!ke||ke.runId!==Pn.runId)||ie.observedRunId!==null&&(!ke||ke.runId!==ie.observedRunId)||Ln!==null&&(!ke||ke.runId!==Ln))ie.cancelAsReconciled()}for(let[Q,ie]of kn.entries())if(!E.has(Q)&&c.has(Q)&&N.has(Q))E.set(Q,ie);Ge(),Be();let Mn=P,Ee=d,jt=null;if(Ze.length>0)if(Ee===null)for(let Q of Ze)ye(Q.runId);else{let Q=[...Ze].sort((ie,ke)=>ie.finishedAt-ke.finishedAt);for(let ie of Q){if(_.has(ie.runId))continue;if(ye(ie.runId),ie.status==="error"&&typeof ie.error==="string"&&ie.error.length>0)jt=ie.error}}let $e={...ee,settings:ve,activeRun:Mn,...!f&&S&&Ee!==null?{connections:Ee.connections,presets:Ee.presets,catalogWarnings:Ee.catalogWarnings}:{}},vi=f&&!S;if(f)S=!0;if(Ee&&!Le(Ee.connections,$e.connections))F();let bi=x&&Boolean(l.onlyIfChanged)&&!vi&&Ee!==null&&Le(Ee.settings,$e.settings)&&Le(Ee.connections,$e.connections)&&Le(Ee.presets,$e.presets)&&Le(Ee.permissions,$e.permissions)&&Le(Ee.catalogWarnings??[],$e.catalogWarnings??[]);d=$e,P=Mn;let kt=W().chatId,_n=xe(kt);if(qe.sync(_n),O.setSceneActiveRun(_n),O.setArmedScene(re(kt),kt),mt.syncRuns(Array.from(E.values()).filter((Q)=>!Xe(Q.runId)),kt),x){if(!bi)O.render(d);else if(!Le(Ee.recovery,$e.recovery))O.updateRecovery(d.recovery,d.settings)}if(Se(),jt)oe(jt,"error",7000);return he=!0,!0}catch(ne){if(i)return!1;he=!1;let ee=ne instanceof Error?ne.message:String(ne);return oe(ee,"error"),!1}finally{if(q===b){if(q=null,pe=!1,R&&!i){let ne=A,ee=H;R=!1,A=!0,H=!1,me({onlyIfChanged:ne,includeCatalogs:ee})}}}})(),q=b,pe=f,b}async function En(l){let{rpcAction:m,actionId:f,chatId:b,payload:G,backgroundSwipe:V,onRollback:X}=l,ne=tt(f,b,{backgroundSwipe:V}),ee=!1,ve="",se={requestId:"",actionId:f,chatId:b,startedAt:Date.now(),observedRunId:null,cancelAsReconciled:()=>{if(ee)return;ee=!0;let ce=De.get(ve);if(ce)De.delete(ve),clearTimeout(ce.timer),ce.resolve(void 0);if(N.get(b)===se)N.delete(b);c.delete(b),Ae(b,ne.runId),Re()}};try{let ce=await ue(m,G,vn,(Ze)=>{ve=Ze,se.requestId=Ze,N.set(b,se)});if(N.get(b)===se)N.delete(b);if(i||ee)return;let ge=ce&&typeof ce==="object"&&typeof ce.runId==="string"?ce.runId:se.observedRunId;if(ge)ye(ge);Ae(b,ne.runId);let Ne=E.get(b);if(Ne&&!Xe(Ne.runId)&&(!ge||Ne.runId===ge))me({onlyIfChanged:!0})}catch(ce){if(N.get(b)===se)N.delete(b);if(Ae(b,ne.runId),i||ee)return;let ge=ce instanceof Error?ce.message:String(ce);if(mr(ce)){let Ne=await me({onlyIfChanged:!0,fresh:!0});if(i)return;if(!Ne)X?.(),oe(ge,"error",7000);return}if(se.observedRunId)ye(se.observedRunId);if(X?.(),oe(ge,"error",7000),xe(b))me({onlyIfChanged:!0})}finally{if(N.get(b)===se)N.delete(b);Ae(b,ne.runId)}}async function hi(l,m){if(i||y)return;let f=W().chatId;if(f&&(xe(f)||c.has(f)))return;y=!0;let b=f;if(b)c.add(b),Re();try{if(!d)await me();if(y=!1,i||!d)return;let{chatId:G}=W();if(!G){oe("Open a chat before triggering a guided action.","warn");return}if(b!==G){if(b)c.delete(b);if(c.has(G))return;b=G,c.add(b),Re()}if(xe(G))return;let V=Ve();if(!Ue(V)){oe("Composer is unavailable right now. Open the message input bar and try again.","warn");return}if(V.chatId!==null&&V.chatId!==G){oe("Active chat changed; please try again.","warn");return}let X=V.text,ne=d.settings.actions[l];if(l==="guided_response"&&!X.trim()){oe("Type guidance in the input box before clicking Guided Response.","warn"),it();return}Ke(),L.delete(G);let ee=Boolean(X.trim())&&(ne.clearInputOnRun||l==="guided_impersonate");if(ee&&!nt("")){oe("Composer is unavailable right now.","warn");return}let ve=le(),se=l==="guided_swipe"&&Boolean(m?.backgroundSwipe),ce={actionId:l,chatId:G,activeConnectionId:ve,inputText:X,...se?{backgroundSwipe:!0}:{}};await En({rpcAction:"run_action",actionId:l,chatId:G,payload:ce,backgroundSwipe:se,onRollback:()=>{if(ee&&!xe(G)){let ge=Ve(),Ne=W().chatId;if(Ue(ge)&&ge.chatId===G&&Ne===G&&!ge.text)nt(X)}}})}finally{if(y=!1,b)c.delete(b);Re()}}function $t(l){let m=W().chatId;if(i||!d)return;if(Te(m)){oe("Wait for the active guided generation to finish before restoring input.","warn");return}let f=Ve();if(!Ue(f)){oe("Composer is unavailable right now — cannot restore input.","warn");return}if(f.chatId!==null&&f.chatId!==m){oe("Active chat changed; please try again.","warn");return}if(!nt(l.text)){oe("Composer is unavailable right now — cannot restore input.","warn");return}it(),Ke()}function gi(){let l=W().chatId;if(i||!d||Te(l))return;if(!d.settings.inputRecovery.enabled)return;let m=Ve();if(!Ue(m)){oe("Composer is unavailable right now — cannot clear input.","warn");return}if(m.chatId!==null&&m.chatId!==l){oe("Active chat changed; please try again.","warn");return}if(!m.text){it(),Ke();return}if(!nt("")){oe("Composer is unavailable right now — cannot clear input.","warn");return}it(),Ke()}async function mi(){if(i||y)return;let{chatId:l}=W();if(!l){oe("Open a chat before removing the last continue.","warn");return}if(Te(l))return;c.add(l),Re(),L.delete(l);try{Ke(),await ue("remove_last_continue",{chatId:l})}catch(m){if(i)return;let f=m instanceof Error?m.message:String(m);oe(f,"warn",7000)}finally{c.delete(l),Re()}}async function fi(){if(i||y)return;let{chatId:l}=W();if(!l){oe("Open a chat before regenerating the last continue.","warn");return}if(Te(l))return;c.add(l),Re(),L.delete(l);try{Ke();let m=le();await En({rpcAction:"regenerate_last_continue",actionId:"guided_continue",chatId:l,payload:{chatId:l,activeConnectionId:m}})}finally{c.delete(l),Re()}}async function Cn(){let l=W().chatId;if(i)return;if(Te(l)){oe("Wait for the active guided generation to finish before clearing input recovery history.","warn");return}try{let m=await ue("clear_recovery");if(i)return;if(d){if(d={...d,recovery:m},Se(),x)O.updateRecovery(d.recovery,d.settings)}}catch(m){if(i)return;oe(m instanceof Error?m.message:String(m),"error")}}let qe=new fn(t),mt=new sn(t),Ye=new un(t),In=new cn(t,{onTriggerAction:(l,m)=>{hi(l,m)},onAbortAction:(l)=>{Sn(l)},onRestoreLatest:()=>{let l=W().chatId;if(i||!d||Te(l))return;let m=Kn(d.recovery);if(m)$t(m);else gi()},onRestoreEntry:(l)=>{$t(l)},onClearRecovery:()=>{Cn()},onRemoveLastContinue:()=>{mi()},onRegenerateLastContinue:()=>{fi()},onToggleSceneDrawer:()=>{li()},onSceneDropNextTurn:()=>{di()},onSceneDropNow:()=>{ci()},onSceneTogglePause:()=>{ui()},onSceneCancelSteering:()=>{pi()}}),O=new mn(t,{onRefresh:()=>{if(i)return;if(Ke(),F(),me({includeCatalogs:!0}),O.isShowingGuidedScene())Oe()},onListConnectionModels:(l,m)=>we(l,m),onSaveSettings:async(l,m)=>{if(i||!d)return;let f=++h;if(d={...d,settings:l},Se(),m?.rebuildDrawer)O.render(d,{force:!0});try{let b=await ue("save_settings",l);if(i||!d||f!==h)return;let G=Le(b,d.settings);if(d={...d,settings:b},!G)if(Se(),m?.rebuildDrawer)O.render(d);else O.syncSettings(b)}catch(b){if(i)return;if(oe(`Failed saving settings: ${b instanceof Error?b.message:String(b)}`,"error"),f===h)me()}},onRestoreEntry:(l)=>$t(l),onClearRecovery:()=>Cn(),onActiveViewChange:(l,m)=>{if(i)return;if(O.isShowingGuidedScene())Oe({force:!0})},scene:{onRefreshContext:async()=>{await Oe({force:!0})},onSaveSceneConfigPatch:async(l)=>{await oi(l)},onPreviewDraft:async(l)=>ue("preview_scene_draft",l,vn),onCancelPreview:(l)=>{ue("abort_action",{chatId:l}).catch(()=>{return})},onAbortRun:(l)=>{Sn(l)},onDropSceneNow:async(l)=>wn(l),onArmScene:async(l)=>{let m=await ue("arm_scene",l),f=Qe(m);if(!i)Y(l.chatId,f);return f},onUpdateArmedScene:async(l)=>{let m=await ue("update_armed_scene",l),f=Qe(m);if(!i)Y(l.chatId,f);return f},onPauseScene:async(l)=>{let m=await ue("pause_scene",{chatId:l}),f=Qe(m);if(!i)Y(l,f);return f},onResumeScene:async(l)=>{let m=await ue("resume_scene",{chatId:l}),f=Qe(m);if(!i)Y(l,f);return f},onDropNextTurn:async(l)=>{let m=await ue("drop_next_turn",{chatId:l}),f=Qe(m);if(!i)Y(l,f);return f},onCancelScene:async(l)=>{if(await ue("cancel_scene",{chatId:l}),!i)Y(l,null)},getActiveConnectionId:()=>le()}});x=O.isTabConnected();function Tn(){if(i)return;if(At(),!x)x=!0,O.render(d);if(me({onlyIfChanged:S,includeCatalogs:!0}),!w&&O.isShowingGuidedScene())Oe()}if(!x)T=O.observeTabConnection(()=>{Tn()}),r.push(()=>{At()});function Rt(l){if(i)return;let m=W().chatId,f=l!==void 0?l:m,b=`${m??""}\x00${f??""}`;if(b===U)return;if(U=b,te=m,!Z)Z=!0,queueMicrotask(()=>{Z=!1,U=null});Pe(),Be();let G=xe(m);if(qe.sync(G),O.setSceneActiveRun(G),O.setArmedScene(re(m),m),mt.onChatChanged(m),Se(),zt(m),Ye.onChatChanged(f),a+=1,x&&O.isTabConnected()&&O.isShowingGuidedScene())Oe();else O.setSceneLoading(!1),O.setSceneContext(null,null)}r.push(O.onActivate(()=>{Tn()})),r.push(t.onBackendMessage((l)=>{if(i)return;let m=pt(l)?l:{};if(m.type==="gg:reply"&&typeof m.requestId==="string"){let b=De.get(m.requestId);if(!b)return;if(De.delete(m.requestId),clearTimeout(b.timer),typeof m.error==="string"&&m.error)b.reject(Error(m.error));else b.resolve(m.result);return}let f=m;switch(f.type){case"gg:status":{u+=1;let b=W().chatId,G=xe(b),V=typeof f.chatId==="string"&&f.chatId.length>0?f.chatId:void 0,X=Boolean(f.done)||Boolean(f.aborted)||Boolean(f.error),ne=V===void 0&&X&&Boolean(f.error),ee=V?E.get(V):void 0,ve=f.run?E.get(f.run.chatId):void 0;if(f.run){if(V&&f.run.chatId!==V&&X){if(ye(ee?.runId),ye(N.get(V)?.observedRunId),E.delete(V),He(V,u),ee!==void 0&&ee.actionId!=="guided_impersonate"||f.aborted||f.error)L.delete(V)}if(!X||ne||V!==void 0&&f.run.chatId!==V){if(ve?.runId!==f.run.runId)L.delete(f.run.chatId),j=0;if(!Xe(f.run.runId)){let ge=N.get(f.run.chatId);if(ge)ge.observedRunId=f.run.runId}E.set(f.run.chatId,f.run),He(f.run.chatId,u)}else if(ye(f.run.runId),ye(ve?.runId),E.delete(f.run.chatId),He(f.run.chatId,u),f.run.actionId!=="guided_impersonate"||f.aborted||f.error)L.delete(f.run.chatId)}else if(V){if(ye(ee?.runId),ye(N.get(V)?.observedRunId),E.delete(V),He(V,u),ee!==void 0&&ee.actionId!=="guided_impersonate"||f.aborted||f.error)L.delete(V)}else if(!ne){if(X){for(let ge of E.values())ye(ge.runId);for(let ge of N.values())ye(ge.observedRunId)}if(E.clear(),g=u,X)L.clear()}if(Ge(),Be(),d)d={...d,activeRun:P};let se=xe(b),ce=G!==se||b!==null&&(V===b||f.run?.chatId===b)||!V&&!f.run&&!ne;if(ce)qe.sync(se),O.setSceneActiveRun(se);if(mt.handleStatusEvent(f,b),ce)Se();if(f.error)oe(f.error,"error",7000);return}case"gg:scene-updated":{if(Array.isArray(f.armedScenes)){D.clear();for(let V of f.armedScenes)if(et(V))D.set(V.chatId,V)}let b=typeof f.chatId==="string"&&f.chatId.length>0?f.chatId:et(f.armedScene)?f.armedScene.chatId:null;if(b){if(et(f.armedScene))D.set(b,f.armedScene);else if(f.armedScene===null||!Array.isArray(f.armedScenes))D.delete(b)}let G=W().chatId;if(O.setArmedScene(re(G),G),Se(),f.reason==="dropped"&&b&&b===G&&x&&O.isTabConnected()&&O.isShowingGuidedScene())Oe();return}case"gg:impersonate-chunk":{if(typeof f.text==="string"){let b=f.chatId,V=(typeof b==="string"?b:null)??(E.size===1?Array.from(E.values())[0].chatId:P?.chatId??null),X=W().chatId;if(V!==null&&V!==X){if(f.done&&!f.aborted&&f.text.length>0)Fe(V,f.text);return}let ne=Ve();if(!Ue(ne)||!X||ne.chatId!==X){if(f.done&&!f.aborted&&f.text.length>0&&V){if(Fe(V,f.text),V===X)zt(X)}return}if(nt(f.text,ne)){if(L.delete(X),f.done)it(ne)}else if(f.done&&!f.aborted&&f.text.length>0)Fe(X,f.text)}return}case"gg:recovery-updated":{if(d&&Array.isArray(f.recovery)){if(d={...d,recovery:f.recovery},Se(),x)O.updateRecovery(d.recovery,d.settings)}return}case"gg:changed":{me({onlyIfChanged:!0});return}case"gg:generation_metrics":{if(typeof f.chatId==="string"&&typeof f.messageId==="string"&&typeof f.swipeId==="number")Ye.handleMetricsEvent(f);return}}})),r.push(t.events.on("CHAT_SWITCHED",(l)=>{Rt(bn(l)??W().chatId)})),r.push(t.events.on("CHAT_CHANGED",(l)=>{Rt(bn(l)??W().chatId)})),r.push(t.events.on("CHAT_DELETED",(l)=>{if(i)return;let m=fr(l);if(!m)return;if(u+=1,He(m,u),E.delete(m),D.delete(m),L.delete(m),I===m)Pe();c.delete(m),Ge(),Be();let f=W().chatId,b=xe(f);qe.sync(b),O.setSceneActiveRun(b),O.setArmedScene(re(f),f),mt.onChatDeleted(m),Ye.onChatDeleted(m),Se()}));let An=()=>{if(!i&&x&&O.isTabConnected()&&O.isShowingGuidedScene())Oe()};if(r.push(t.events.on("MESSAGE_SENT",()=>{An()})),r.push(t.events.on("MESSAGE_SWIPED",(l)=>{if(!i)Ye.onMessageEvent(l)})),r.push(t.events.on("MESSAGE_EDITED",(l)=>{if(!i)Ye.onMessageEvent(l)})),r.push(t.events.on("MESSAGE_DELETED",(l)=>{if(!i)Ye.onMessageDeleted(l),An()})),t.connections?.subscribe)r.push(t.connections.subscribe(()=>{if(F(),!i&&x)if(O.isTabConnected()||!S)me({onlyIfChanged:!0,includeCatalogs:!0});else S=!1}));let Rn=!1;try{if(t.state)r.push(t.state.subscribe("chat.active",()=>{if(W().chatId===te)return;Rt()})),Rn=!0}catch{}if(!Rn){let l=W().chatId,m=setInterval(()=>{if(i)return;let f=W().chatId;if(f!==l)l=f,Rt(f)},600);r.push(()=>clearInterval(m))}if(typeof document<"u"){let l=()=>{if(document.visibilityState==="visible")gt()};document.addEventListener("visibilitychange",l),r.push(()=>{document.removeEventListener("visibilitychange",l)})}let ze=typeof window<"u"?window:typeof document<"u"?document.defaultView:null;if(ze&&typeof ze.addEventListener==="function"){let l=()=>{gt()};ze.addEventListener("focus",l),ze.addEventListener("pageshow",l),ze.addEventListener("online",l),r.push(()=>{ze.removeEventListener("focus",l),ze.removeEventListener("pageshow",l),ze.removeEventListener("online",l)})}return t.ready(),me(),()=>{try{O.flushPendingSaves()}catch{}if(i=!0,ht(),q=null,pe=!1,R=!1,Pe(),k)clearTimeout(k),k=void 0;for(let l of r)try{l()}catch{}r.length=0;for(let l of De.values())clearTimeout(l.timer),l.reject(Error("Guided Generations unloaded."));De.clear(),N.clear(),_.clear(),c.clear(),E.clear(),D.clear(),v.clear(),L.clear(),F();try{Ye.destroy()}catch{}try{mt.destroy()}catch{}try{qe.destroy()}catch{}try{In.destroy()}catch{}try{O.destroy()}catch{}try{ae?.replaceChildren()}catch{}try{n()}catch{}}}export{ns as setup};
