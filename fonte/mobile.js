<script type="module">
{
 const root = document.documentElement, d = document;
 // Esconde botões que este navegador não consegue usar (ex.: tela cheia no iPhone).
 if (!d.fullscreenEnabled) root.classList.add("noFull");
 if (!window.documentPictureInPicture && !(d.pictureInPictureEnabled && HTMLCanvasElement.prototype.captureStream)) root.classList.add("noPip");
 // Em tela cheia (Android), tenta travar a tela na horizontal.
 d.addEventListener("fullscreenchange", () => {
  if (d.fullscreenElement && screen.orientation?.lock) screen.orientation.lock("landscape").catch(() => {});
 });
 // Trava na horizontal onde o sistema permite (Android, app instalado). O iPhone não permite: lá vale o aviso.
 const lock = () => screen.orientation?.lock?.("landscape").catch(() => {});
 lock();
 d.addEventListener("pointerdown", lock, { once: true });
 const full = d.getElementById("turnFull");
 full.hidden = !d.fullscreenEnabled;
 // Carta náutica: zoom com pinça, arrastar o mapa ampliado e botões + e −.
 const scroller = (el) => { for (let p = el.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(p).overflowY)) return p; };
 const wrapMap = (paper) => {
  if (paper.querySelector(":scope > .mapZoom") || !paper.querySelector(":scope > canvas")) return;
  const z = d.createElement("div");
  z.className = "mapZoom";
  z.append(...paper.childNodes);
  paper.append(z);
  let s = 1, x = 0, y = 0, start = null, moved = false;
  const pts = new Map();
  const apply = () => {
   const w = paper.clientWidth, h = paper.clientHeight;
   s = Math.min(3, Math.max(1, s));
   x = Math.min(0, Math.max(w - w * s, x));
   y = Math.min(0, Math.max(h - h * s, y));
   z.style.transform = s > 1.001 ? `translate(${x}px,${y}px) scale(${s})` : "";
   paper.classList.toggle("zoomed", s > 1.001);
  };
  const zoomAt = (ns, cx, cy) => {
   ns = Math.min(3, Math.max(1, ns));
   x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; apply();
  };
  const rel = (e) => { const r = paper.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const snap = () => {
   const p = [...pts.values()], sc = scroller(paper);
   start = { s, x, y, p0: p[0], sc, top: sc?.scrollTop || 0 };
   if (p.length > 1) start.dist = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1, start.mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
  };
  paper.addEventListener("pointerdown", (e) => {
   if (e.pointerType !== "touch" || e.target.closest(".mapTools")) return;
   if (!pts.size) moved = false;
   pts.set(e.pointerId, rel(e)); snap();
  }, true);
  const move = (e) => {
   if (!pts.has(e.pointerId)) return;
   e.stopPropagation();
   pts.set(e.pointerId, rel(e));
   const p = [...pts.values()];
   if (p.length > 1 && start.dist) {
    const dist = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]), mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
    const ns = Math.min(3, Math.max(1, start.s * dist / start.dist));
    x = mid[0] - (start.mid[0] - start.x) * ns / start.s; y = mid[1] - (start.mid[1] - start.y) * ns / start.s; s = ns;
    moved = true; apply();
   } else if (p.length === 1) {
    const dx = p[0][0] - start.p0[0], dy = p[0][1] - start.p0[1];
    if (Math.hypot(dx, dy) > 8) moved = true;
    if (!moved) return;
    if (start.s > 1.001) x = start.x + dx, y = start.y + dy, apply();
    else if (start.sc) start.sc.scrollTop = start.top - dy;
   }
  };
  const up = (e) => { if (pts.delete(e.pointerId) && pts.size) snap(); };
  addEventListener("pointermove", move, true);
  addEventListener("pointerup", up, true);
  addEventListener("pointercancel", up, true);
  paper.addEventListener("click", (e) => { if (moved) e.stopPropagation(), e.preventDefault(), moved = false; }, true);
  const tools = d.createElement("div");
  tools.className = "mapTools";
  tools.innerHTML = '<button type="button" aria-label="Aproximar mapa">+</button><button type="button" aria-label="Afastar mapa">−</button>';
  tools.onclick = (e) => {
   e.stopPropagation();
   const b = e.target.closest("button");
   if (b) zoomAt(b === tools.firstChild ? s * 1.6 : s / 1.6, paper.clientWidth / 2, paper.clientHeight / 2);
  };
  paper.append(tools);
  new ResizeObserver(apply).observe(paper);
 };
 new MutationObserver(() => d.querySelectorAll(".mapPaper").forEach(wrapMap)).observe(d.body, { childList: true, subtree: true });
 full.onclick = async () => {
  try { await root.requestFullscreen(); } catch {}
 };

 // ===== HUD de jogo mobile =====
 const touch = !!globalThis.mmTouch;
 if (touch) root.classList.add("mmTouch");
 // Preferências só do celular (ficam fora do save do jogo).
 const KEY = "mare-mansa-celular";
 let prefs = { awake: true, buzz: true };
 try { Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
 const savePrefs = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch {} };
 // Vibração: Android usa vibrate; no iPhone (iOS 18+) um interruptor escondido gera o toque do sistema.
 let tick;
 if (!navigator.vibrate && touch) {
  const label = d.createElement("label"), input = d.createElement("input");
  input.type = "checkbox"; input.setAttribute("switch", ""); input.tabIndex = -1;
  label.setAttribute("aria-hidden", "true");
  label.style.cssText = "position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none";
  label.append(input); d.body.append(label);
  tick = () => label.click();
 }
 globalThis.mmHaptic = (n = 1) => {
  if (!touch || !prefs.buzz) return;
  try {
   if (navigator.vibrate) navigator.vibrate(n > 1 ? [14, 60, 22] : 10);
   else if (tick) { tick(); if (n > 1) setTimeout(tick, 90); }
  } catch {}
 };
 if (touch) d.addEventListener("pointerdown", (e) => {
  const t = e.target.closest?.("#strike,#boxDock");
  if (t) globalThis.mmHaptic(t.id === "strike" ? 2 : 1);
  else if (e.target.closest?.("header button,#dock button,#aquarium,.waypoint,dialog button")) globalThis.mmHaptic(1);
 }, { passive: true, capture: true });
 // Manter a tela acesa enquanto o jogo está aberto (jogo idle: dá pra deixar pescando olhando).
 let lockScreen = null;
 const wake = async () => {
  if (!touch || !prefs.awake || d.hidden || lockScreen || !navigator.wakeLock) return;
  try { lockScreen = await navigator.wakeLock.request("screen"); lockScreen.addEventListener("release", () => { lockScreen = null; }); } catch {}
 };
 const sleep = () => { lockScreen?.release().catch(() => {}); lockScreen = null; };
 d.addEventListener("visibilitychange", wake);
 d.addEventListener("pointerdown", wake, { passive: true });
 wake();
 // Opções do celular dentro de Configurações.
 globalThis.mmSettings = () => !touch ? "" : `<div class="mmPrefs">
 <div class="option"><label for="mmAwake">Manter a tela acesa</label><input id="mmAwake" type="checkbox" ${prefs.awake ? "checked" : ""}${navigator.wakeLock ? "" : " disabled"}></div>
 <div class="option"><label for="mmBuzz">Vibrar ao tocar</label><input id="mmBuzz" type="checkbox" ${prefs.buzz ? "checked" : ""}></div>
 <div class="seg mmRow">${root.classList.contains("noPip") ? "" : '<button type="button" data-mm="pip">Janela flutuante</button>'}${root.classList.contains("noFull") ? "" : '<button type="button" data-mm="full">Tela cheia</button>'}</div>
 </div>`;
 d.addEventListener("change", (e) => {
  if (e.target.id === "mmAwake") { prefs.awake = e.target.checked; savePrefs(); prefs.awake ? wake() : sleep(); }
  if (e.target.id === "mmBuzz") { prefs.buzz = e.target.checked; savePrefs(); globalThis.mmHaptic(1); }
 });
 d.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-mm]");
  if (!b) return;
  d.querySelector("dialog")?.close();
  d.getElementById(b.dataset.mm)?.click();
 });
 // Chip de zoom: aparece só quando a câmera está aproximada/afastada (pinça no mar).
 const zoomBox = d.getElementById("zoom"), zoomTxt = d.getElementById("resetZoom");
 const zoomed = () => zoomBox.classList.toggle("zoomed", zoomTxt.textContent.trim() !== "1×");
 new MutationObserver(zoomed).observe(zoomTxt, { childList: true, characterData: true, subtree: true });
 zoomed();
}
</script>
