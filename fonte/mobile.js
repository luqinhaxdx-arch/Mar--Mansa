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
}
</script>
