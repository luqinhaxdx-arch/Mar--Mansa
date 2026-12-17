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
   z.style.setProperty("--mmk", (1 / s).toFixed(4)); // o nome da região não cresce junto com o zoom
   const lm = z.querySelector("#landmark"); lm && globalThis.mmFitLabel?.(lm);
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
 globalThis.mmSettings = () => backupHtml() + (!touch ? "" : `<div class="mmPrefs">
 <div class="option"><label for="mmAwake">Manter a tela acesa</label><input id="mmAwake" type="checkbox" ${prefs.awake ? "checked" : ""}${navigator.wakeLock ? "" : " disabled"}></div>
 <div class="option"><label for="mmBuzz">Vibrar ao tocar</label><input id="mmBuzz" type="checkbox" ${prefs.buzz ? "checked" : ""}></div>
 <div class="seg mmRow">${root.classList.contains("noPip") ? "" : '<button type="button" data-mm="pip">Janela flutuante</button>'}${root.classList.contains("noFull") ? "" : '<button type="button" data-mm="full">Tela cheia</button>'}</div>
 </div>`);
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

 // ===== Backup da partida (código para copiar e guardar; serve para trocar de aparelho) =====
 const SAVE = "mare-mansa-portatil-71", SEED = "mare-mansa-portatil-71-semente";
 const hash = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
 const b64 = (t) => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
 const unb64 = (t) => new TextDecoder().decode(Uint8Array.from(atob(t), (c) => c.charCodeAt(0)));
 const summary = (save) => { const n = Object.keys(save.known || {}).length; return n + (n === 1 ? " espécie" : " espécies") + " · " + (save.total || 0) + " peixes pescados"; };
 const makeCode = () => {
  globalThis.mmSave?.();
  const body = JSON.stringify({ v: 1, seed: localStorage.getItem(SEED), save: localStorage.getItem(SAVE), extras: localStorage.getItem("mare-mansa-extras"), moedas: localStorage.getItem("mare-mansa-moedas") });
  return "MAREMANSA1-" + hash(body) + "-" + b64(body);
 };
 const readCode = (code) => {
  const m = String(code).replace(/\s+/g, "").match(/^MAREMANSA1-([0-9a-z]+)-([A-Za-z0-9+/=]+)$/);
  if (!m) throw Error("Esse texto não é um código de backup do Maré Mansa.");
  let body;
  try { body = unb64(m[2]); } catch { throw Error("O código está incompleto. Copie ele inteiro."); }
  if (hash(body) !== m[1]) throw Error("O código está incompleto ou foi alterado. Copie ele inteiro.");
  const data = JSON.parse(body), save = JSON.parse(data.save);
  if (!/^[a-f0-9]{64}$/.test(data.seed) || !save || typeof save.known !== "object") throw Error("O código não tem uma partida válida.");
  return { data, save };
 };
 const backupHtml = () => `<div class="mmPrefs mmBackup">
 <b>Backup da partida</b>
 <p class="sub">Guarde este código (no Notas, WhatsApp ou e-mail). Com ele você recupera a partida se limpar o navegador ou trocar de aparelho.</p>
 <div class="seg mmRow"><button type="button" data-bk="copy">Copiar código</button>${navigator.share ? '<button type="button" data-bk="share">Enviar código</button>' : ""}<button type="button" data-bk="open">Restaurar</button></div>
 <div class="mmRestore" hidden><textarea id="mmCode" rows="3" placeholder="Cole aqui o código de backup" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
 <p class="sub" id="mmCheck"></p><div class="seg mmRow"><button type="button" data-bk="apply" disabled>Substituir a partida atual</button></div></div>
 </div>`;
 let pending = null;
 const say = (t) => { const el = d.getElementById("mmCheck"); if (el) el.textContent = t; };
 d.addEventListener("input", (e) => {
  if (e.target.id !== "mmCode") return;
  const apply = d.querySelector('[data-bk="apply"]');
  pending = null; apply.disabled = true; apply.textContent = "Substituir a partida atual";
  if (!e.target.value.trim()) return say("");
  try { pending = readCode(e.target.value); apply.disabled = false; say("Código válido: " + summary(pending.save) + ". Sua partida de agora tem " + summary(JSON.parse(localStorage.getItem(SAVE) || "{}")) + "."); }
  catch (err) { say(err.message); }
 });
 d.addEventListener("click", async (e) => {
  const b = e.target.closest?.("[data-bk]");
  if (!b) return;
  const kind = b.dataset.bk;
  if (kind === "copy" || kind === "share") {
   const code = makeCode();
   try {
    if (kind === "share") await navigator.share({ title: "Backup Maré Mansa", text: code });
    else { await navigator.clipboard.writeText(code); b.textContent = "Copiado!"; setTimeout(() => b.isConnected && (b.textContent = "Copiar código"), 2200); }
   } catch (err) {
    if (err?.name === "AbortError") return;
    // Sem acesso à área de transferência: mostra o código para copiar à mão.
    const box = d.querySelector(".mmRestore"), ta = d.getElementById("mmCode");
    box.hidden = false; ta.value = code; ta.readOnly = true; ta.select(); say("Selecione e copie o código acima.");
   }
  }
  if (kind === "open") { const box = d.querySelector(".mmRestore"), ta = d.getElementById("mmCode"); box.hidden = !box.hidden; ta.readOnly = false; ta.value = ""; say(""); if (!box.hidden) ta.focus(); }
  if (kind === "apply" && pending) {
   if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Toque de novo para confirmar"; return; }
   globalThis.mmNoSave = true;
   localStorage.setItem(SEED, pending.data.seed);
   localStorage.setItem(SAVE, pending.data.save);
   if (typeof pending.data.extras === "string") localStorage.setItem("mare-mansa-extras", pending.data.extras);
   if (typeof pending.data.moedas === "string") localStorage.setItem("mare-mansa-moedas", pending.data.moedas);
   location.reload();
  }
 });

 // ===== Nome da região no mapa: nunca sai da tela nem do papel do mapa =====
 const fitLabel = (el) => {
  if (el.hidden || !el.isConnected) return;
  const paper = el.closest(".mapPaper");
  if (!paper) return;
  const cs = getComputedStyle(el);
  const dx0 = parseFloat(cs.getPropertyValue("--mmdx")) || 0, dy0 = parseFloat(cs.getPropertyValue("--mmdy")) || 0;
  const zb = el.closest(".mapZoom");
  const k = zb ? zb.getBoundingClientRect().width / (zb.offsetWidth || 1) || 1 : 1; // escala do zoom do mapa
  const r = el.getBoundingClientRect(), p = paper.getBoundingClientRect();
  const m = 6;
  const L = Math.max(p.left, 0) + m, R = Math.min(p.right, innerWidth) - m;
  const T = Math.max(p.top, 0) + m, B = Math.min(p.bottom, innerHeight) - m;
  // posição natural (sem o ajuste atual)
  const nl = r.left - dx0 * k, nt = r.top - dy0 * k, w = r.width, h = r.height;
  let dx = 0, dy = 0;
  if (nt < T) dy = T - nt; else if (nt + h > B) dy = B - (nt + h);
  const ft = nt + dy; // topo já ajustado na vertical
  // não fica por baixo dos botões + e − do zoom
  const tl = paper.querySelector(".mapTools")?.getBoundingClientRect();
  let Rx = R;
  if (tl && tl.width && ft < tl.bottom && ft + h > tl.top && nl + w > tl.left - m && tl.left - m - L > w) Rx = tl.left - m;
  if (w > Rx - L) dx = L + (Rx - L - w) / 2 - nl; else if (nl < L) dx = L - nl; else if (nl + w > Rx) dx = Rx - (nl + w);
  dx /= k; dy /= k;
  if (Math.abs(dx - dx0) > .5) el.style.setProperty("--mmdx", dx.toFixed(1) + "px");
  if (Math.abs(dy - dy0) > .5) el.style.setProperty("--mmdy", dy.toFixed(1) + "px");
 };
 globalThis.mmFitLabel = fitLabel;
 const watchLabel = () => {
  const el = d.getElementById("landmark");
  if (!el || el.mmFit) return;
  el.mmFit = true;
  new MutationObserver(() => requestAnimationFrame(() => fitLabel(el))).observe(el, { attributes: true, attributeFilter: ["style", "hidden", "class"], childList: true, characterData: true, subtree: true });
  fitLabel(el);
 };
 new MutationObserver(watchLabel).observe(d.body, { childList: true, subtree: true });
 watchLabel();
 addEventListener("resize", () => { const el = d.getElementById("landmark"); el && fitLabel(el); });

 // ===== Atualização automática: se o GitHub tiver uma versão nova, recarrega sem esperar o cache =====
 const BUILD = "__BUILD__";
 const checkUpdate = async () => {
  if (location.protocol === "file:" || d.hidden) return;
  try {
   const r = await fetch("version.txt?t=" + Date.now(), { cache: "no-store" });
   if (!r.ok) return;
   const v = (await r.text()).trim();
   if (!/^[0-9a-f]{12}$/.test(v) || v === BUILD || sessionStorage.getItem("mmUpd") === v) return;
   if (d.querySelector("dialog[open]")) return; // não interrompe quem está numa janela; tenta de novo depois
   sessionStorage.setItem("mmUpd", v);
   globalThis.mmSave?.();
   location.replace(location.pathname + "?v=" + v);
  } catch {}
 };
 checkUpdate();
 d.addEventListener("visibilitychange", checkUpdate);
 setInterval(checkUpdate, 5 * 60 * 1000);
}
</script>
