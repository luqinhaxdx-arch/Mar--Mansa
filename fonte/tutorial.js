<script type="module">
// ==== Maré Mansa · tutorial guiado (Benedita) + dicas na primeira vez de cada janela ====
{
 const d = document, main = d.querySelector("main"), touch = !!globalThis.mmTouch;
 // Botão do mapa: abre a mesma carta náutica do nome do mar.
 d.getElementById("mapBtn").onclick = () => d.getElementById("map").click();
 const KEY = "mare-mansa-tutorial";
 const st = { done: false, tips: {} };
 try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
 const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
 const tapWord = touch ? "Toque" : "Clique", tapWordL = touch ? "toque" : "clique";
 // Avatar da Benedita: um farol no medalhão dourado.
 const LIGHTHOUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M15.4 7.3l5.2-1.9v4Z M8.6 7.3 3.4 5.4v4Z" fill="#fff1a8" opacity=".9"/><path d="M8.9 21.2l1.3-12.1h3.6l1.3 12.1Z" fill="#fff6e4" stroke="#0b4a5c" stroke-width=".9" stroke-linejoin="round"/><path d="M9.55 15.2h4.9l.27 2.7H9.28ZM10.05 10.9h3.9l.2 2H9.85Z" fill="#e8553a"/><path d="M9.3 6.1h5.4v3H9.3Z" fill="#ffd673" stroke="#0b4a5c" stroke-width=".9"/><path d="M8.6 6.1 12 2.8l3.4 3.3Z" fill="#e8553a" stroke="#0b4a5c" stroke-width=".9" stroke-linejoin="round"/><path d="M4.5 21.4h15" stroke="#0b4a5c" stroke-width="1.5" stroke-linecap="round"/></svg>';
 const avatar = '<span class="mmAvatar">' + LIGHTHOUSE + "</span>";
 const visible = (el) => { if (!el || el.hidden) return false; const r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(el).display !== "none"; };
 const bobRect = () => {
  const b = globalThis.mmBob, c = d.getElementById("game");
  if (!b || !c.width) return null;
  const k = c.clientWidth / c.width, x = b[0] * k, y = b[1] * k;
  return { left: x - 34, top: y - 34, width: 68, height: 68, round: true };
 };
 // ---------- Passos do tour ----------
 const STEPS = [
  { text: "Olá, pescador! Eu sou a Benedita, faroleira da Baía dos Faróis. Vou te mostrar o básico do Maré Mansa. Seu barco pesca sozinho, até com o jogo fechado: quando você volta, os peixes estão esperando." },
  { rect: bobRect, text: "Fique de olho na boia. Quando o peixe morder, aparece um anel dourado nela. " + tapWord + " na hora certa para uma fisgada perfeita: o peixe vem mais pesado e não escapa." },
  { el: "#shop", text: "Moedas: os bichos do mar deixam moedas na caixinha do barco. " + tapWord + " na pilha para guardar e gaste na Loja do Porto com melhorias e pets. Cuidado com o papagaio do pirata: se você ficar parado muito tempo, ele vem roubar as moedas da caixinha!" },
  { el: "#collection", text: "Coleção: todas as espécies e variantes que você já pescou, com o peso recorde de cada uma. O número mostra quantas faltam." },
  { el: "#achievements", text: "Conquistas: o diário de bordo, com lendas avistadas, medalhas e descobertas." },
  { el: "#aquarium", text: "Aquário: os peixes que você pescou nadando de verdade. Dá para decorar com os itens que saem dos baús." },
  { el: "#mapBtn", text: "Mapa: veja onde o barco está e escolha para onde navegar. Cada região tem peixes diferentes, e algumas lendas só aparecem em certos lugares." },
  { el: "#boxDock", text: "Baús: às vezes o barco pesca um baú. Ele aparece aqui. " + tapWord + " para abrir e ganhar roupas, peças do barco e decorações." },
  { el: "#wardrobe", text: "Personalizar: vista o pescador e enfeite o barco com o que você ganhou." },
  { el: "#ranking", text: "Recordes: suas maiores capturas, quantas espécies já tem e o tempo que passou no mar." },
  { el: "#bottles", text: "Garrafas: são cartas que eu joguei no mar contando a minha viagem para o norte. Junte as 12!" },
  { el: "#settings", text: "Configurações: qualidade da imagem, FPS, som e o backup da partida. Faça um backup de vez em quando para não perder nada." },
  { text: (touch ? "Para aproximar a câmera, use dois dedos no mar." : "Para aproximar a câmera, use a roda do mouse no mar.") + " Agora é com você. Boa pesca!", last: true }
 ];
 // ---------- Interface do tour ----------
 const ov = d.createElement("div");
 ov.id = "mmTut"; ov.hidden = true;
 ov.innerHTML = '<div class="mmShade"></div><div class="mmSpot"></div><div class="mmBubble" role="dialog" aria-live="polite">' + avatar +
  '<div class="mmSay"><small>Benedita · faroleira</small><p></p><div class="mmFoot"><span class="mmDots"></span><button type="button" class="mmSkip">Pular</button><button type="button" class="mmNext back">Próximo</button></div></div></div>';
 main.append(ov);
 const shade = ov.querySelector(".mmShade"), spot = ov.querySelector(".mmSpot"), bubble = ov.querySelector(".mmBubble"), text = ov.querySelector("p"), dots = ov.querySelector(".mmDots"), next = ov.querySelector(".mmNext");
 let steps = [], i = 0;
 function layout() {
  if (ov.hidden) return;
  const s = steps[i], W = innerWidth, H = innerHeight;
  let r = s.rect ? s.rect() : s.el ? d.querySelector(s.el)?.getBoundingClientRect() : null;
  if (r) {
   const pad = s.rect ? 0 : 7;
   spot.style.cssText = "left:" + (r.left - pad) + "px;top:" + (r.top - pad) + "px;width:" + (r.width + pad * 2) + "px;height:" + (r.height + pad * 2) + "px;border-radius:" + (r.round ? "50%" : "20px 8px");
   spot.hidden = false; shade.hidden = true;
  } else { spot.hidden = true; shade.hidden = false; }
  const bw = Math.min(W - 24, 430); bubble.style.width = bw + "px";
  const bh = bubble.offsetHeight;
  let left, top;
  if (!r) { left = (W - bw) / 2; top = (H - bh) / 2; }
  else {
   const cx = r.left + r.width / 2;
   left = Math.min(W - bw - 12, Math.max(12, cx - bw / 2));
   top = r.top + r.height / 2 > H / 2 ? r.top - bh - 18 : r.top + r.height + 18;
   top = Math.min(H - bh - 8, Math.max(8, top));
  }
  bubble.style.left = left + "px"; bubble.style.top = top + "px";
 }
 function show() {
  const s = steps[i];
  text.textContent = s.text;
  dots.innerHTML = steps.map((_, k) => "<i" + (k === i ? ' class="on"' : "") + "></i>").join("");
  next.textContent = s.last ? "Começar a pescar" : "Próximo";
  ov.querySelector(".mmSkip").hidden = !!s.last;
  bubble.classList.remove("in"); void bubble.offsetWidth; bubble.classList.add("in");
  layout();
 }
 function start() {
  if (!ov.hidden) return;
  d.querySelectorAll("dialog[open]").forEach((x) => x.close());
  steps = STEPS.filter((s) => s.rect ? !!s.rect() : !s.el || visible(d.querySelector(s.el)));
  i = 0; ov.hidden = false; show();
  globalThis.mmHaptic?.(1);
 }
 function finish() { ov.hidden = true; st.done = true; save(); }
 function go() { if (i >= steps.length - 1) finish(); else { i++; show(); globalThis.mmHaptic?.(1); } }
 next.onclick = (e) => { e.stopPropagation(); go(); };
 ov.querySelector(".mmSkip").onclick = (e) => { e.stopPropagation(); finish(); };
 ov.addEventListener("click", go);
 addEventListener("resize", layout);
 d.addEventListener("keydown", (e) => { if (ov.hidden) return; if (e.key === "Escape") finish(); if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); go(); } });
 setInterval(layout, 250); // acompanha a boia, que balança na água
 globalThis.mmTutorial = start;
 // Começa sozinho na primeira vez (também para quem já jogava antes desta versão).
 const auto = () => {
  if (st.done) return;
  if (d.querySelector("dialog[open]") || d.hidden || d.getElementById("boarding")) return setTimeout(auto, 2500);
  start();
 };
 setTimeout(auto, 2600);

 // ---------- Dicas na primeira vez que cada janela abre ----------
 const TIPS = {
  aquarium: tapWord + " em um peixe para acompanhá-lo nadando. Em Decorar, você muda as plantas, pedras e enfeites com o que ganhou nos baús.",
  map: tapWord + " numa ilha ou região para escolher o destino e depois em Pescar nesta região. Também dá para buscar uma espécie e descobrir onde ela vive." + (touch ? " Use dois dedos para aproximar a carta." : ""),
  collection: "Cada ficha é uma espécie. " + tapWord + " numa ficha para ver o peixe em 3D e o recorde de peso. Os filtros de cima separam por raridade.",
  achievements: "As abas de cima trocam a página do diário: lendas, medalhas, descobertas, variantes e últimas capturas. Perdeu uma lenda? Em cada lenda já vista tem o botão Rever no mar.",
  wardrobe: "Escolha uma peça para vestir o pescador ou enfeitar o barco. Peças novas chegam abrindo baús.",
  ranking: "Aqui estão seus números no mar e as 5 maiores capturas. Tente bater os seus próprios recordes!",
  treasure: tapWord + " no baú quatro vezes para abrir. O que sair dele vai direto para Personalizar ou para o aquário.",
  settings: "Na dúvida, deixe a qualidade em Automática. Lá embaixo fica o Backup da partida: guarde o código num lugar seguro.",
  bottles: "Cada garrafa traz uma carta minha. As últimas só aparecem quando você pescar nas águas do Ártico."
 };
 let lastId = "";
 d.addEventListener("pointerdown", (e) => {
  const b = e.target.closest?.("#aquarium,#map,#mapBtn,#collection,#achievements,#wardrobe,#ranking,#boxDock,#settings,#bottles");
  if (b) lastId = { mapBtn: "map", boxDock: "treasure" }[b.id] || b.id;
 }, true);
 d.addEventListener("click", (e) => {
  const b = e.target.closest?.("#aquarium,#map,#mapBtn,#collection,#achievements,#wardrobe,#ranking,#boxDock,#settings,#bottles");
  if (b) lastId = { mapBtn: "map", boxDock: "treasure" }[b.id] || b.id;
 }, true);
 const tipFor = (dlg) => {
  if (!ov.hidden || dlg.querySelector(".mmTip")) return;
  const id = dlg.classList.contains("mmBottles") ? "bottles" : lastId;
  lastId = "";
  if (!TIPS[id] || st.tips[id]) return;
  const tip = d.createElement("div");
  tip.className = "mmTip";
  tip.innerHTML = avatar + '<div><small>Dica da Benedita</small><p></p></div><button type="button" class="back">Entendi</button>';
  tip.querySelector("p").textContent = TIPS[id];
  tip.querySelector("button").onclick = () => { st.tips[id] = 1; save(); tip.remove(); };
  dlg.append(tip);
  dlg.addEventListener("close", () => tip.remove(), { once: true });
 };
 new MutationObserver((list) => {
  for (const m of list) if (m.attributeName === "open" && m.target.open) setTimeout(() => tipFor(m.target), 350);
 }).observe(main, { attributes: true, subtree: true, attributeFilter: ["open"] });
 // Botão para rever o tutorial em Configurações.
 const prev = globalThis.mmSettings;
 globalThis.mmSettings = () => '<div class="mmPrefs"><b>Tutorial</b><p class="sub">Reveja a explicação de cada botão do jogo.</p><div class="seg mmRow"><button type="button" data-tut="1">Ver tutorial de novo</button></div></div>' + (prev ? prev() : "");
 d.addEventListener("click", (e) => {
  if (!e.target.closest?.("[data-tut]")) return;
  st.tips = {}; save();
  setTimeout(start, 120);
 });

 // ---------- Placa de vídeo (PC): avisa quando o navegador está na GPU integrada ----------
 if (!touch) {
  let raw = "";
  try {
   const c = d.createElement("canvas"), g = c.getContext("webgl", { powerPreference: "high-performance" });
   if (g) {
    const ext = g.getExtension("WEBGL_debug_renderer_info");
    raw = String(g.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : g.RENDERER) || "");
    g.getExtension("WEBGL_lose_context")?.loseContext();
   }
  } catch {}
  let name = raw.replace(/^ANGLE \([^,]*,\s*/, "").replace(/ANGLE Metal Renderer:\s*/i, "").replace(/\s*\(0x[0-9a-f]+\)/gi, "").replace(/\s*(Direct3D|D3D1|OpenGL|Vulkan|Metal).*$/i, "").replace(/,.*$/, "").replace(/\(R\)|\(TM\)/gi, "").replace(/\s+/g, " ").trim() || (/SwiftShader|llvmpipe|Basic Render|Software/i.test(raw) ? "Renderização por software" : raw);
  const soft = /SwiftShader|llvmpipe|Basic Render|Software/i.test(raw);
  const igpu = !soft && !/Arc|NVIDIA|GeForce|Quadro|RTX|GTX|Radeon\s*(RX|Pro|R9|HD\s*\d)|Apple/i.test(raw) && /Intel|UHD|Iris|HD Graphics|Radeon(\s*\(TM\))?\s*(Vega\s*\d+\s*)?Graphics|Radeon\s*\d{3,4}M/i.test(raw);
  const win = /Windows/i.test(navigator.userAgent);
  const how = soft
   ? "A aceleração de hardware do navegador está desligada, então o jogo está sendo desenhado pelo processador. No Chrome ou Edge: Configurações → Sistema → ative \u201cUsar aceleração gráfica quando disponível\u201d e reabra o navegador."
   : win
    ? "Se o seu computador tem uma placa de vídeo dedicada (NVIDIA ou AMD), o jogo roda bem mais liso nela: no Windows, abra Configurações → Sistema → Tela → Elementos gráficos, escolha o seu navegador, marque \u201cAlto desempenho\u201d e reabra o navegador."
    : "Se o seu computador tem uma placa de vídeo dedicada (NVIDIA ou AMD), configure o sistema para o navegador usar ela e reabra o navegador.";
  const warn = soft || igpu;
  globalThis.mmGpu = { raw, name, igpu, soft };
  const prevGpu = globalThis.mmSettings;
  globalThis.mmSettings = () => (prevGpu ? prevGpu() : "") + (!name ? "" : '<div class="mmPrefs mmGpu"><b>Placa de vídeo</b><p class="sub' + (warn ? " mmWarn" : "") + '"></p>' + (warn ? '<p class="sub mmHow"></p>' : "") + "</div>");
  // preenche os textos com textContent (o nome vem do navegador)
  new MutationObserver(() => {
   const box = d.querySelector(".mmGpu:not(.mmFilled)");
   if (!box) return;
   box.classList.add("mmFilled");
   box.querySelector(".sub").textContent = (warn ? "\u26a0 " : "\u2713 ") + name + (soft ? " (sem aceleração)" : igpu ? " (integrada)" : "");
   if (warn) box.querySelector(".mmHow").textContent = how;
  }).observe(main, { childList: true, subtree: true });
  // Aviso uma vez só, e só se o jogo estiver lento (abaixo de 40 fps).
  if (warn && !st.tips.gpu) {
   let frames = 0, t0 = 0, done = false;
   const count = (t) => {
    if (done) return;
    if (d.hidden || d.querySelector("dialog[open]") || !ov.hidden || d.getElementById("boarding")) { t0 = 0; frames = 0; return requestAnimationFrame(count); }
    if (!t0) t0 = t;
    frames++;
    if (t - t0 < 6000) return requestAnimationFrame(count);
    done = true;
    const fps = frames * 1000 / (t - t0);
    if (fps >= 40 && !soft) return;
    st.tips.gpu = 1; save();
    const tip = d.createElement("div");
    tip.className = "mmTip mmCoinTip mmGpuTip";
    tip.innerHTML = avatar + '<div><small>Dica da Benedita · Jogo lento?</small><p></p></div><button type="button" class="back">Entendi</button>';
    tip.querySelector("p").textContent = (soft ? "" : "O navegador está usando a placa de vídeo integrada (" + name + "). ") + how + " Isso também fica em Configurações.";
    tip.querySelector("button").onclick = () => tip.remove();
    main.append(tip);
   };
   setTimeout(() => requestAnimationFrame(count), 9000);
  }
 }
}
</script>
