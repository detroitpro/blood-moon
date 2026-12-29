// bs-host.js — minimal standard-API micro-host for Bloodstream WASM modules.
// Zero dependencies, zero experimental APIs (no JSPI): uses WebAssembly.instantiateStreaming,
// ReadableStream, AbortController, <template>, EventSource, and a compact binary DOM flush.
const MAGIC = 0x504f5342; // "BSOP"
const EV_MODULE_MSG = 0xffffffff;
const TD = new TextDecoder("utf-8", { ignoreBOM: true });
const TE = new TextEncoder();

export async function mountModule(url, rootEl, opts = {}) {
  const preloadMap = opts.preload || new Map();
  const state = {
    url,
    root: rootEl,
    ex: null,
    handle: 0n,
    outPtr: 0,
    outCap: 0,
    tpls: [],
    nodes: [rootEl],
    evMap: new WeakMap(),
    scrollMap: new WeakMap(),
    aborts: new Map(),
    sseMap: new Map(),
    timers: new Map(),
    children: new Map(),      // modUrl -> child handle
    slotChildren: new Map(),  // slotNodeId -> { url, child, queue }
    savedChildStates: new Map(), // modUrl -> Uint8Array (preserved across parent HMR)
    destroyed: false,
    reloading: false,
    version: 0,
    bootMs: 0,
  };

  function ensureOut(need) {
    if (need <= state.outCap && state.outPtr) return;
    if (state.outPtr) state.ex.blood_free(state.outPtr, state.outCap);
    state.outCap = Math.max(4096, need);
    state.outPtr = state.ex.blood_alloc(state.outCap, 16) >>> 0;
  }

  function withIn(bytes, fn) {
    const n = bytes.length;
    const p = n ? (state.ex.blood_alloc(n, 16) >>> 0) : 0;
    if (n) new Uint8Array(state.ex.memory.buffer, p, n).set(bytes);
    try { return fn(p, n); } finally { if (p) state.ex.blood_free(p, n); }
  }

  function runBatch(call) {
    if (state.destroyed || !state.ex || !state.handle) return;
    ensureOut(4096);
    let n = call(state.outPtr, state.outCap) >>> 0;
    if (!n) return;
    if (n > state.outCap) {
      ensureOut(n);
      n = state.ex.bs_flush(state.handle, state.outPtr, state.outCap) >>> 0;
    }
    if (n) {
      // Copy frame before applying so any nested/sync callback cannot clobber outPtr.
      const copy = new Uint8Array(state.ex.memory.buffer, state.outPtr, n).slice();
      applyOps(copy);
    }
  }

  function emitEvent(hid, arg, payloadStr) {
    if (state.destroyed || state.reloading || !state.ex || !state.handle) return;
    const payload = payloadStr ? TE.encode(payloadStr) : new Uint8Array(0);
    const t0 = opts.onTiming ? performance.now() : 0;
    runBatch((op, oc) => withIn(payload, (ip, il) =>
      state.ex.bs_event(state.handle, hid >>> 0, arg >>> 0, ip, il, op, oc)
    ));
    if (opts.onTiming && hid !== 0 && hid !== EV_MODULE_MSG) {
      const syncMs = performance.now() - t0;
      requestAnimationFrame(() => opts.onTiming({ handler: hid, arg, syncMs, paintMs: performance.now() - t0 }));
    }
  }

  function emitAsync(reqId, text, doneCode, isErr) {
    if (state.destroyed || state.reloading || !state.ex || !state.handle) return;
    const bytes = text ? TE.encode(text) : new Uint8Array(0);
    const dc = typeof doneCode === "number" ? (doneCode >>> 0) : (doneCode ? 1 : 0);
    runBatch((op, oc) => withIn(bytes, (ip, il) =>
      state.ex.bs_async(state.handle, reqId >>> 0, ip, il, dc, isErr ? 1 : 0, op, oc)
    ));
  }

  function releaseSubtree(el, includeSelf) {
    if (!el) return;
    if (includeSelf && el.__bsId !== undefined) {
      state.nodes[el.__bsId] = null;
      const sc = state.slotChildren.get(el.__bsId);
      if (sc) {
        if (sc.child) sc.child.destroy();
        state.children.delete(sc.url);
        state.slotChildren.delete(el.__bsId);
      }
      el.__bsId = undefined;
    }
    if (el.querySelectorAll) {
      const kids = el.querySelectorAll("[data-bs]");
      for (let i = 0; i < kids.length; i++) {
        const k = kids[i];
        if (k.__bsId !== undefined) {
          state.nodes[k.__bsId] = null;
          const sc = state.slotChildren.get(k.__bsId);
          if (sc) {
            if (sc.child) sc.child.destroy();
            state.children.delete(sc.url);
            state.slotChildren.delete(k.__bsId);
          }
          k.__bsId = undefined;
        }
      }
    }
  }

  function startStream(reqId, reqUrl, postBody = null) {
    const ac = new AbortController();
    state.aborts.set(reqId, ac);
    const feed = (text, done, isErr) => {
      if (state.destroyed || state.reloading || state.aborts.get(reqId) !== ac) return;
      if (done || isErr) state.aborts.delete(reqId);
      emitAsync(reqId, text, done, isErr);
    };

    if (postBody === null) {
      const pre = preloadMap.get(reqUrl);
      if (pre) {
        preloadMap.delete(reqUrl);
        queueMicrotask(() => {
          if (!state.destroyed && state.aborts.get(reqId) === ac) pre.attach(feed, ac.signal);
        });
        return;
      }
    }

    (async () => {
      try {
        const init = postBody === null
          ? { signal: ac.signal }
          : { method: "POST", headers: { "Content-Type": "text/plain; charset=utf-8" }, body: postBody, signal: ac.signal };
        const res = await fetch(reqUrl, init);
        if (!res.ok) {
          let errBody = "";
          try { errBody = (await res.text()).trim(); } catch {}
          throw new Error(errBody ? `HTTP ${res.status}|${errBody}` : `HTTP ${res.status}`);
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder("utf-8", { ignoreBOM: true });
        for (;;) {
          const { value, done } = await reader.read();
          if (done) {
            const tail = dec.decode();
            feed(tail, true, false);
            break;
          }
          feed(dec.decode(value, { stream: true }), false, false);
        }
      } catch (e) {
        if (!ac.signal.aborted) feed(String(e.message || e), true, true);
      }
    })();
  }

  function startSse(reqId, sseUrl) {
    const prev = state.sseMap.get(reqId);
    if (prev) prev.close();
    const es = new EventSource(sseUrl);
    state.sseMap.set(reqId, es);
    es.onopen = () => {
      if (state.destroyed || state.reloading || state.sseMap.get(reqId) !== es) return;
      emitAsync(reqId, "SSE|open\n", 2, false);
    };
    es.onmessage = (ev) => {
      if (state.destroyed || state.reloading || state.sseMap.get(reqId) !== es) return;
      emitAsync(reqId, ev.data + "\n", 0, false);
    };
    es.onerror = () => {
      if (state.destroyed || state.reloading || state.sseMap.get(reqId) !== es) return;
      const closed = es.readyState === 2;
      if (closed) state.sseMap.delete(reqId);
      emitAsync(reqId, "SSE|error\n", closed ? 1 : 2, true);
    };
  }

  function getScrollState(el) {
    let ss = state.scrollMap.get(el);
    if (!ss) {
      ss = { following: true, prog: 0, raf: 0, anchorEl: null, anchorTop: 0, hid: 0, arg: 0, bound: false };
      state.scrollMap.set(el, ss);
    }
    return ss;
  }

  function setScrollTopProg(el, ss, y) {
    ss.prog++;
    el.scrollTop = y;
    requestAnimationFrame(() => { if (ss.prog > 0) ss.prog--; });
  }

  function jumpToBottom(el, ss) {
    ss.following = true;
    const isTouch = "ontouchstart" in window;
    if (isTouch && el.scrollHeight - el.clientHeight - el.scrollTop > 100) {
      el.style.overflowY = "hidden";
      setScrollTopProg(el, ss, el.scrollHeight);
      requestAnimationFrame(() => { el.style.overflowY = ""; });
      return;
    }
    setScrollTopProg(el, ss, el.scrollHeight);
  }

  function findViewportAnchor(scroller) {
    const top = scroller.getBoundingClientRect().top;
    const body = scroller.firstElementChild || scroller;
    const kids = body.children;
    for (let i = 0; i < kids.length; i++) {
      const r = kids[i].getBoundingClientRect();
      if (r.height > 0 && r.bottom > top) return kids[i];
    }
    return kids[0] || null;
  }

  function bindScroll(el, hid, arg) {
    const ss = getScrollState(el);
    ss.hid = hid;
    ss.arg = arg;
    if (ss.bound) return;
    ss.bound = true;
    const onScroll = () => {
      if (state.destroyed || state.reloading) return;
      if (ss.prog > 0) return;
      const dist = el.scrollHeight - el.clientHeight - el.scrollTop;
      ss.following = dist <= 40;
      if (!ss.raf) {
        ss.raf = requestAnimationFrame(() => {
          ss.raf = 0;
          if (state.destroyed || state.reloading) return;
          const st = Math.round(el.scrollTop);
          const sh = Math.round(el.scrollHeight);
          const ch = Math.round(el.clientHeight);
          const fol = ss.following ? 1 : 0;
          emitEvent(ss.hid, ss.arg, `${st}|${sh}|${ch}|${fol}`);
        });
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => {
        if (!state.destroyed && !state.reloading && ss.following) setScrollTopProg(el, ss, el.scrollHeight);
      });
      ro.observe(el);
      ss.ro = ro;
    }
  }

  function cloneTemplate(tid, base) {
    const frag = state.tpls[tid].content.cloneNode(true);
    const nodes = state.nodes;
    const first = frag.firstElementChild;
    if (first && first.hasAttribute("data-bs")) {
      const id = base + (first.getAttribute("data-bs") | 0);
      nodes[id] = first;
      first.__bsId = id;
    }
    const slots = frag.querySelectorAll("[data-bs]");
    for (let i = 0; i < slots.length; i++) {
      const el = slots[i];
      const id = base + (el.getAttribute("data-bs") | 0);
      nodes[id] = el;
      el.__bsId = id;
    }
    return frag;
  }

  function applyOps(bytes) {
    if (bytes.byteLength < 12) return;
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (dv.getUint32(0, true) !== MAGIC) throw new Error("bs-host: bad BSOP magic");
    const opsLen = dv.getUint32(4, true);
    const strLen = dv.getUint32(8, true);
    const opsEnd = 12 + opsLen;
    const allStr = strLen ? TD.decode(bytes.subarray(opsEnd, opsEnd + strLen)) : "";
    let p = 12;
    const u = () => {
      let v = 0, s = 0, b;
      do { b = bytes[p++]; v |= (b & 127) << s; s += 7; } while (b & 128);
      return v >>> 0;
    };
    const str = () => { const o = u(), l = u(); return l ? allStr.slice(o, o + l) : ""; };
    const nodes = state.nodes;

    while (p < opsEnd) {
      switch (bytes[p++]) {
        case 1: { // DEF_TPL
          const tid = u(), html = str();
          const t = document.createElement("template");
          t.innerHTML = html;
          state.tpls[tid] = t;
          break;
        }
        case 2: { // MOUNT_TPL
          const pid = u(), tid = u(), base = u(), _cnt = u();
          const frag = cloneTemplate(tid, base);
          if (nodes[pid]) nodes[pid].appendChild(frag);
          break;
        }
        case 3: { const n = nodes[u()], t = str(); if (n) n.textContent = t; break; }
        case 4: { const n = nodes[u()], k = str(), v = str(); if (n) n.setAttribute(k, v); break; }
        case 5: { const n = nodes[u()], k = str(), v = str(); if (n) n[k] = k === "checked" ? v === "1" : v; break; }
        case 6: { const n = nodes[u()], c = str(), on = bytes[p++]; if (n) n.classList.toggle(c, !!on); break; }
        case 7: { const n = nodes[u()], h = bytes[p++]; if (n) n.hidden = !!h; break; }
        case 8: { // REMOVE (releases root + all descendant node slots)
          const id = u(), n = nodes[id];
          if (n) {
            releaseSubtree(n, true);
            n.remove();
            nodes[id] = null;
          }
          break;
        }
        case 9: { // CLEAR (releases all descendant node slots)
          const n = nodes[u()];
          if (n) {
            releaseSubtree(n, false);
            n.textContent = "";
          }
          break;
        }
        case 10: { // O(1) SWAP
          const a = nodes[u()], b = nodes[u()];
          if (a && b && a.parentNode === b.parentNode) {
            const par = a.parentNode, nextA = a.nextSibling;
            if (nextA === b) par.insertBefore(b, a);
            else { par.insertBefore(a, b); par.insertBefore(b, nextA); }
          }
          break;
        }
        case 11: { // LISTEN
          const n = nodes[u()], ev = bytes[p++], hid = u(), arg = u();
          if (n) {
            if (ev === 5) {
              bindScroll(n, hid, arg);
            } else {
              let m = state.evMap.get(n);
              if (!m) { m = {}; state.evMap.set(n, m); }
              m[ev] = [hid, arg];
            }
          }
          break;
        }
        case 12: { const rid = u(), u2 = str(); startStream(rid, u2, null); break; }
        case 13: { // ABORT (HTTP fetch, SSE, or timer)
          const rid = u();
          const ac = state.aborts.get(rid);
          if (ac) { state.aborts.delete(rid); ac.abort(); }
          const es = state.sseMap.get(rid);
          if (es) { state.sseMap.delete(rid); es.close(); }
          const tid = state.timers.get(rid);
          if (tid !== undefined) { state.timers.delete(rid); clearTimeout(tid); }
          break;
        }
        case 14: { // TIMER (tracked so ABORT / hotReload / destroy cancel it)
          const rid = u(), ms = u();
          const prev = state.timers.get(rid);
          if (prev !== undefined) clearTimeout(prev);
          const tid = setTimeout(() => {
            if (state.timers.get(rid) !== tid) return;
            state.timers.delete(rid);
            emitAsync(rid, "", true, false);
          }, ms);
          state.timers.set(rid, tid);
          break;
        }
        case 15: { // LOAD_MODULE (restores child HMR state if present, flushes queued OP_POST_MODULE msgs)
          const sid = u(), modUrl = str(), slot = nodes[sid];
          if (slot) {
            const prevEntry = state.slotChildren.get(sid);
            if (prevEntry && prevEntry.child) prevEntry.child.destroy();
            const entry = { url: modUrl, child: null, queue: prevEntry ? prevEntry.queue : [] };
            state.slotChildren.set(sid, entry);
            const savedChild = state.savedChildStates.get(modUrl) || null;
            state.savedChildStates.delete(modUrl);
            mountModule(modUrl, slot, { initialSavedState: savedChild }).then((child) => {
              if (state.destroyed || state.slotChildren.get(sid) !== entry) {
                child.destroy();
                return;
              }
              entry.child = child;
              state.children.set(modUrl, child);
              for (const [topic, payload] of entry.queue) child.postMessage(topic, payload);
              entry.queue.length = 0;
            });
          }
          break;
        }
        case 16: { // MOUNT_BEFORE
          const pid = u(), bid = u(), tid = u(), base = u(), _cnt = u();
          const frag = cloneTemplate(tid, base);
          const par = nodes[pid], ref = bid ? nodes[bid] : null;
          if (par) {
            if (ref && ref.parentNode === par) par.insertBefore(frag, ref);
            else par.appendChild(frag);
          }
          break;
        }
        case 17: { // SCROLL_CTRL
          const sid = u(), mode = bytes[p++], aid = u();
          const el = nodes[sid];
          if (el) {
            const ss = getScrollState(el);
            if (mode === 1) { // SCROLL_BOTTOM (immediate, frame 1)
              jumpToBottom(el, ss);
            } else if (mode === 2) { // SCROLL_FOLLOW_BOTTOM (only if following)
              if (ss.following) setScrollTopProg(el, ss, el.scrollHeight);
            } else if (mode === 3) { // SCROLL_ANCHOR_SAVE
              const an = aid ? nodes[aid] : findViewportAnchor(el);
              ss.anchorEl = an && an.isConnected ? an : null;
              ss.anchorTop = ss.anchorEl ? ss.anchorEl.getBoundingClientRect().top : 0;
            } else if (mode === 4) { // SCROLL_ANCHOR_RESTORE
              const an = (aid ? nodes[aid] : null) || ss.anchorEl;
              if (an && an.isConnected) {
                const delta = an.getBoundingClientRect().top - ss.anchorTop;
                if (Math.abs(delta) > 0.25) {
                  setScrollTopProg(el, ss, el.scrollTop + delta);
                }
              }
              ss.anchorEl = null;
            } else if (mode === 5) { // SCROLL_UNFOLLOW
              ss.following = false;
            }
          }
          break;
        }
        case 18: { // POST_STREAM
          const rid = u(), u2 = str(), body = str();
          startStream(rid, u2, body);
          break;
        }
        case 19: { // FOCUS
          const n = nodes[u()];
          if (n && typeof n.focus === "function") n.focus();
          break;
        }
        case 20: { // SSE_OPEN
          const rid = u(), u2 = str();
          startSse(rid, u2);
          break;
        }
        case 21: { // SET_QUERY (preserves ?ex=...)
          const qs = str();
          if (typeof history !== "undefined") {
            const cur = new URL(location.href);
            const ex = cur.searchParams.get("ex");
            const next = new URLSearchParams(qs);
            if (ex && !next.has("ex")) next.set("ex", ex);
            cur.search = next.toString() ? "?" + next.toString() : "";
            history.replaceState(history.state, "", cur);
          }
          break;
        }
        case 22: { // SPLICE_VALUE (OT-safe textarea/input splice preserving caret & scrollTop)
          const n = nodes[u()], at = u(), del = u(), ins = str();
          if (n && typeof n.value === "string") {
            const focused = document.activeElement === n;
            const a = n.selectionStart ?? 0, b = n.selectionEnd ?? 0, dir = n.selectionDirection || "none";
            const st = n.scrollTop;
            const cur = n.value;
            const sAt = Math.min(at, cur.length);
            const sEnd = Math.min(sAt + del, cur.length);
            n.value = cur.slice(0, sAt) + ins + cur.slice(sEnd);
            if (focused && typeof n.setSelectionRange === "function") {
              const move = (pos) => {
                if (pos <= sAt) return pos;
                if (pos >= sEnd) return pos + ins.length - (sEnd - sAt);
                return sAt + Math.min(pos - sAt, ins.length);
              };
              n.setSelectionRange(move(a), move(b), dir);
            }
            n.scrollTop = st;
          }
          break;
        }
        case 23: { // SET_STYLE (CSS custom property or style property)
          const n = nodes[u()], prop = str(), val = str();
          if (n && n.style) n.style.setProperty(prop, val);
          break;
        }
        case 24: { // MOVE_BEFORE (O(1) cross-parent move preserving focus)
          const nid = u(), pid = u(), bid = u();
          const n = nodes[nid], par = nodes[pid], ref = bid ? nodes[bid] : null;
          if (n && par) {
            const active = document.activeElement;
            const restoreFocus = active && (active === n || n.contains(active));
            if (ref && ref.parentNode === par) par.insertBefore(n, ref);
            else par.appendChild(n);
            if (restoreFocus && typeof active.focus === "function") active.focus();
          }
          break;
        }
        case 25: { // POST_MODULE (parent -> lazy child module message, queued until booted)
          const sid = u(), topic = u(), payload = str();
          let entry = state.slotChildren.get(sid);
          if (!entry) {
            entry = { url: "", child: null, queue: [] };
            state.slotChildren.set(sid, entry);
          }
          if (entry.child) entry.child.postMessage(topic, payload);
          else entry.queue.push([topic, payload]);
          break;
        }
      }
    }
  }

  function onDelegated(evKind, ev) {
    if (evKind === 7 && ev.isComposing) return;
    let cur = ev.target;
    while (cur && cur !== rootEl.parentNode) {
      const m = state.evMap.get(cur);
      if (m) {
        if (evKind === 2 && m[6]) { // EV_EDIT: caretStart|caretEnd|value
          const [hid, arg] = m[6];
          const a = cur.selectionStart ?? 0;
          const b = cur.selectionEnd ?? a;
          emitEvent(hid, arg, `${a}|${b}|${cur.value ?? ""}`);
          return;
        }
        if (m[evKind]) {
          if (evKind === 3) ev.preventDefault();
          if (evKind === 7) {
            const keysAttr = cur.getAttribute && cur.getAttribute("data-bs-keys");
            if (keysAttr && keysAttr.split(/\s+/).includes(ev.key)) ev.preventDefault();
          }
          const [hid, arg] = m[evKind];
          let val = "";
          if (evKind === 2 && cur.value !== undefined) val = cur.value;
          else if (evKind === 4) val = cur.type === "checkbox" ? (cur.checked ? "1" : "0") : (cur.value ?? "");
          else if (evKind >= 9) { // Blood Moon: pointer events, x|y|pointerId|buttons. A press captures the pointer.
            if (evKind === 9 && ev.buttons === 1) cur.setPointerCapture(ev.pointerId);
            val = `${ev.clientX}|${ev.clientY}|${ev.pointerId}|${ev.buttons}`;
          }
          else if (evKind === 7) val = `${ev.key}|${ev.ctrlKey ? 1 : 0}|${ev.metaKey ? 1 : 0}|${ev.shiftKey ? 1 : 0}|${ev.altKey ? 1 : 0}`;
          emitEvent(hid, arg, val);
          return;
        }
      }
      cur = cur.parentNode;
    }
  }

  let dragSrc = null;
  let dragOverZone = null;
  let dragBeforeCard = null;
  function clearDragUi() {
    if (dragSrc) { dragSrc.el.classList.remove("dragging"); dragSrc = null; }
    if (dragOverZone) { dragOverZone.classList.remove("drag-over"); dragOverZone = null; }
    if (dragBeforeCard) { dragBeforeCard.classList.remove("drop-before"); dragBeforeCard = null; }
  }
  function findDropZone(target) {
    let cur = target;
    while (cur && cur !== rootEl.parentNode) {
      const m = state.evMap.get(cur);
      if (m && m[8]) return { el: cur, handler: m[8] };
      cur = cur.parentNode;
    }
    return null;
  }
  function findDropBefore(zoneEl, clientY) {
    const cards = zoneEl.querySelectorAll("[data-bs-drag]");
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      if (dragSrc && c === dragSrc.el) continue;
      if (c.hidden || !c.offsetParent) continue;
      const r = c.getBoundingClientRect();
      if (clientY < r.top + r.height * 0.5) return c;
    }
    return null;
  }
  const onDragStart = (e) => {
    if (e.target && e.target.closest && e.target.closest("button, input, select, textarea, a")) {
      e.preventDefault();
      return;
    }
    const card = e.target && e.target.closest ? e.target.closest("[data-bs-drag]") : null;
    if (!card || !rootEl.contains(card)) return;
    const dragId = card.getAttribute("data-bs-drag") || "";
    dragSrc = { id: dragId, el: card };
    card.classList.add("dragging");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", dragId);
    }
  };
  const onDragOver = (e) => {
    const z = findDropZone(e.target);
    if (!z) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    if (dragOverZone !== z.el) {
      if (dragOverZone) dragOverZone.classList.remove("drag-over");
      dragOverZone = z.el;
      dragOverZone.classList.add("drag-over");
    }
    const before = findDropBefore(z.el, e.clientY);
    if (dragBeforeCard !== before) {
      if (dragBeforeCard) dragBeforeCard.classList.remove("drop-before");
      dragBeforeCard = before;
      if (dragBeforeCard) dragBeforeCard.classList.add("drop-before");
    }
  };
  const onDragLeave = (e) => {
    if (dragOverZone && !dragOverZone.contains(e.relatedTarget)) {
      dragOverZone.classList.remove("drag-over");
      dragOverZone = null;
      if (dragBeforeCard) { dragBeforeCard.classList.remove("drop-before"); dragBeforeCard = null; }
    }
  };
  const onDrop = (e) => {
    const z = findDropZone(e.target);
    if (!z) { clearDragUi(); return; }
    e.preventDefault();
    const dragId = dragSrc ? dragSrc.id : (e.dataTransfer ? e.dataTransfer.getData("text/plain") : "");
    const beforeEl = findDropBefore(z.el, e.clientY);
    const beforeId = beforeEl ? (beforeEl.getAttribute("data-bs-drag") || "") : "";
    clearDragUi();
    if (dragId) {
      const [hid, arg] = z.handler;
      emitEvent(hid, arg, `${dragId}|${beforeId}`);
    }
  };
  const onDragEnd = () => clearDragUi();

  const onClick = (e) => onDelegated(1, e);
  const onInput = (e) => onDelegated(2, e);
  const onSubmit = (e) => onDelegated(3, e);
  const onChange = (e) => onDelegated(4, e);
  const onKeydown = (e) => onDelegated(7, e);
  rootEl.addEventListener("click", onClick);
  rootEl.addEventListener("input", onInput);
  rootEl.addEventListener("submit", onSubmit);
  rootEl.addEventListener("change", onChange);
  rootEl.addEventListener("keydown", onKeydown);
  rootEl.addEventListener("dragstart", onDragStart);
  rootEl.addEventListener("dragover", onDragOver);
  rootEl.addEventListener("dragleave", onDragLeave);
  rootEl.addEventListener("drop", onDrop);
  rootEl.addEventListener("dragend", onDragEnd);
  // Blood Moon: kinds 9 to 12.
  const pointerKinds = { pointerdown: 9, pointermove: 10, pointerup: 11, pointercancel: 12, lostpointercapture: 12 };
  const onPointer = (e) => onDelegated(pointerKinds[e.type], e);
  for (const type in pointerKinds) rootEl.addEventListener(type, onPointer);

  async function boot(wasmUrl, savedState = null) {
    const t0 = performance.now();
    const { instance } = await WebAssembly.instantiateStreaming(fetch(wasmUrl));
    const ex = instance.exports;
    if (typeof ex.__wasm_call_ctors === "function") ex.__wasm_call_ctors();
    state.ex = ex;
    state.outPtr = 0;
    state.outCap = 0;
    state.nodes = [rootEl];
    state.tpls = [];
    rootEl.textContent = "";
    state.handle = ex.bs_open();
    state.reloading = false;
    runBatch((op, oc) => ex.bs_init(state.handle, op, oc));
    if (savedState && savedState.length) {
      runBatch((op, oc) => withIn(savedState, (ip, il) => ex.bs_import_state(state.handle, ip, il, op, oc)));
    } else if (typeof location !== "undefined" && location.search) {
      emitEvent(0, 0, location.search.slice(1));
    }
    state.bootMs = performance.now() - t0;
    state.version++;
  }

  await boot(url, opts.initialSavedState || null);

  return {
    state,
    postMessage(topic, payloadStr) {
      emitEvent(EV_MODULE_MSG, topic >>> 0, payloadStr || "");
    },
    exportState() {
      if (!state.ex || !state.handle) return new Uint8Array(0);
      ensureOut(4096);
      let n = state.ex.bs_export_state(state.handle, state.outPtr, state.outCap) >>> 0;
      if (n > state.outCap) {
        ensureOut(n);
        n = state.ex.bs_export_state(state.handle, state.outPtr, state.outCap) >>> 0;
      }
      return new Uint8Array(state.ex.memory.buffer, state.outPtr, n).slice();
    },
    async hotReload(nextUrl) {
      const saved = this.exportState();
      const savedScrolls = [];
      for (let i = 0; i < state.nodes.length; i++) {
        const el = state.nodes[i];
        if (el && (el.scrollTop || el.scrollLeft)) {
          savedScrolls.push([i, el.scrollTop, el.scrollLeft]);
        }
      }
      state.reloading = true;
      for (const ac of state.aborts.values()) ac.abort();
      state.aborts.clear();
      for (const es of state.sseMap.values()) es.close();
      state.sseMap.clear();
      for (const tid of state.timers.values()) clearTimeout(tid);
      state.timers.clear();
      state.savedChildStates.clear();
      for (const [modUrl, child] of state.children.entries()) {
        try { state.savedChildStates.set(modUrl, child.exportState()); } catch {}
        child.destroy();
      }
      state.children.clear();
      state.slotChildren.clear();
      state.ex.bs_close(state.handle);
      state.handle = 0n;
      if (state.outPtr) {
        state.ex.blood_free(state.outPtr, state.outCap);
        state.outPtr = 0;
        state.outCap = 0;
      }
      await boot(nextUrl, saved);
      for (const [id, st, sl] of savedScrolls) {
        const el = state.nodes[id];
        if (el) {
          const ss = state.scrollMap.get(el);
          if (ss) setScrollTopProg(el, ss, st);
          else el.scrollTop = st;
          el.scrollLeft = sl;
        }
      }
    },
    destroy() {
      if (state.destroyed) return;
      state.destroyed = true;
      state.reloading = false;
      for (const ac of state.aborts.values()) ac.abort();
      state.aborts.clear();
      for (const es of state.sseMap.values()) es.close();
      state.sseMap.clear();
      for (const tid of state.timers.values()) clearTimeout(tid);
      state.timers.clear();
      for (const c of state.children.values()) c.destroy();
      state.children.clear();
      state.slotChildren.clear();
      rootEl.removeEventListener("click", onClick);
      rootEl.removeEventListener("input", onInput);
      rootEl.removeEventListener("submit", onSubmit);
      rootEl.removeEventListener("change", onChange);
      rootEl.removeEventListener("keydown", onKeydown);
      rootEl.removeEventListener("dragstart", onDragStart);
      rootEl.removeEventListener("dragover", onDragOver);
      rootEl.removeEventListener("dragleave", onDragLeave);
      rootEl.removeEventListener("drop", onDrop);
      rootEl.removeEventListener("dragend", onDragEnd);
      for (const type in pointerKinds) rootEl.removeEventListener(type, onPointer);
      clearDragUi();
      if (state.ex && state.handle) state.ex.bs_close(state.handle);
      state.handle = 0n;
      if (state.outPtr) {
        state.ex.blood_free(state.outPtr, state.outCap);
        state.outPtr = 0;
        state.outCap = 0;
      }
      rootEl.textContent = "";
    },
  };
}

// Zero-waterfall parallel data preloader: starts streaming HTTP body BEFORE WASM finishes compiling.
export function preloadStream(url) {
  const queue = [];
  let consumer = null;
  let finished = false;
  let errMsg = null;
  const ac = new AbortController();

  (async () => {
    try {
      const res = await fetch(url, { signal: ac.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.getReader();
      const dec = new TextDecoder("utf-8", { ignoreBOM: true });
      for (;;) {
        const { value, done } = await reader.read();
        if (done) {
          const tail = dec.decode();
          if (consumer) consumer(tail, true, false);
          else { if (tail) queue.push(tail); finished = true; }
          break;
        }
        const chunk = dec.decode(value, { stream: true });
        if (consumer) consumer(chunk, false, false);
        else queue.push(chunk);
      }
    } catch (e) {
      if (!ac.signal.aborted) {
        errMsg = String(e.message || e);
        if (consumer) consumer(errMsg, true, true);
      }
    }
  })();

  return {
    attach(feed, signal) {
      if (signal) signal.addEventListener("abort", () => ac.abort(), { once: true });
      consumer = feed;
      for (const c of queue) feed(c, false, false);
      queue.length = 0;
      if (errMsg) feed(errMsg, true, true);
      else if (finished) feed("", true, false);
    },
  };
}

export function connectHmr(onReload) {
  const es = new EventSource("/__hmr");
  es.onmessage = (ev) => {
    const info = JSON.parse(ev.data);
    onReload(info);
  };
  return es;
}

// Blood Moon: a page needs no script of its own. <main data-bs-src="app.wasm"></main> is enough.
for (const el of document.querySelectorAll("[data-bs-src]")) mountModule(el.getAttribute("data-bs-src"), el);
