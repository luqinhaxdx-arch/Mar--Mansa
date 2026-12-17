<script type="module">
// ==== Maré Mansa · novidades: clima e céu, fisgada no tempo certo, garrafas com história ====
// Tudo aqui fica salvo à parte ("mare-mansa-extras"); o save original do jogo não muda de formato.
{
 const d = document, main = d.querySelector("main"), canvas = d.getElementById("game");
 const game = () => globalThis.mmGame, icon = (n) => globalThis.mmIcon?.(n) || "";
 const KEY = "mare-mansa-extras";
 const x = { perfect: 0, bottles: [], read: [], last: 0 };
 try { Object.assign(x, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
 const save = () => { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch {} };
 const sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
 const hash = (n) => { n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae35); n ^= n >>> 16; return (n >>> 0) / 4294967296; };
 const brDay = () => Math.floor((Date.now() - 3 * 36e5) / 864e5);
 const touch = !!globalThis.mmTouch;

 // ---------- Clima e céu ----------
 // Neblina em algumas manhãs (cerca de 4 em cada 10 dias), das 5h às 9h de Brasília.
 globalThis.mmMist = (w) => {
  if (!w || w.storm > .35 || hash(brDay() * 7 + 3) > .42) return 0;
  return sm(4.6, 6.2, w.hour) * (1 - sm(8.2, 9.6, w.hour)) * (1 - sm(.1, .35, w.storm)) * .95;
 };
 // Véu de neblina sobre o horizonte e as ilhas.
 globalThis.mmFog = (r, P) => {
  const m = globalThis.mmMist(P.weather);
  if (m < .02) return;
  const { w, h, H, Y, t } = P, top = H - h * .09, bot = Y + h * .05;
  r.save();
  const g = r.createLinearGradient(0, top, 0, bot);
  g.addColorStop(0, "#e9f6f200"); g.addColorStop(.5, "#e4f3efd0"); g.addColorStop(.8, "#d8ecebb8"); g.addColorStop(1, "#d8eceb00");
  r.globalAlpha = m * .78; r.fillStyle = g; r.fillRect(0, top, w, bot - top);
  for (let i = 0; i < 6; i++) {
   const cx = (((i * .23 + t * .006 * (1 + i % 3)) % 1.3) - .15) * w, cy = H + (Y - H) * (.35 + .4 * hash(i + 11)), rx = w * (.16 + .08 * hash(i + 3));
   const b = r.createRadialGradient(cx, cy, 0, cx, cy, rx);
   b.addColorStop(0, "#f1fbf8c0"); b.addColorStop(1, "#f1fbf800");
   r.globalAlpha = m * (.5 + .25 * Math.sin(t * .2 + i));
   r.save(); r.translate(cx, cy); r.scale(1, .22); r.translate(-cx, -cy); r.fillStyle = b; r.fillRect(cx - rx, cy - rx, rx * 2, rx * 2); r.restore();
  }
  r.restore();
 };
 // Lua com a fase real do dia (vista do hemisfério sul: crescente iluminada à esquerda).
 const SYN = 29.530588853, NEW = Date.UTC(2000, 0, 6, 18, 14);
 const moonAge = () => ((((Date.now() - NEW) / 864e5) % SYN) + SYN) % SYN / SYN;
 globalThis.mmMoon = (e) => {
  const f = moonAge();
  if (Math.abs(f - .5) < .018) return;
  const H = Math.PI / 2;
  e.save(); e.beginPath();
  if (f < .5) { const c = -Math.cos(2 * Math.PI * f); e.arc(0, 0, 1, -H, H, !1); e.ellipse(0, 0, Math.max(.001, Math.abs(c)), 1, 0, H, -H, c > 0); }
  else { const c = Math.cos(2 * Math.PI * f); e.arc(0, 0, 1, H, 3 * H, !1); e.ellipse(0, 0, Math.max(.001, Math.abs(c)), 1, 0, -H, H, c < 0); }
  e.closePath(); e.globalAlpha *= .82; e.fillStyle = "#26446d"; e.fill(); e.restore();
 };
 // Aurora boreal nas noites limpas do Ártico.
 const auroraAlpha = (cold, w) => sm(.3, .8, cold) * sm(.35, .85, w.night) * (1 - sm(.15, .5, w.storm));
 const COLS = [["#62ffd1", "#7d6bff"], ["#6cffff", "#5a7dff"], ["#a6ff9c", "#b46bff"]];
 function aurora(e, w, H, T, a) {
  e.save(); e.globalCompositeOperation = "screen";
  for (let b = 0; b < 3; b++) {
   const base = H * (.3 + .13 * b), amp = H * .055, hgt = H * (.3 - .05 * b);
   const bot = (x) => base + amp * Math.sin(x / w * (2.6 + b * .9) + T * (.09 + .04 * b) + b * 2.1) + amp * .45 * Math.sin(x / w * 9.5 - T * .21 + b);
   const top = (x) => bot(x) - hgt * (.62 + .38 * (.5 + .5 * Math.sin(x / w * 6.3 + T * .17 + b * 1.7)));
   e.beginPath();
   for (let i = 0; i <= 40; i++) { const px = i / 40 * w; i ? e.lineTo(px, top(px)) : e.moveTo(px, top(px)); }
   for (let i = 40; i >= 0; i--) { const px = i / 40 * w; e.lineTo(px, bot(px) + H * .012); }
   e.closePath();
   const g = e.createLinearGradient(0, base - hgt, 0, base + amp * 1.4);
   g.addColorStop(0, COLS[b][1] + "00"); g.addColorStop(.4, COLS[b][1] + "66"); g.addColorStop(.8, COLS[b][0] + "f0"); g.addColorStop(1, COLS[b][0] + "00");
   e.globalAlpha = a * (.95 - .2 * b); e.fillStyle = g; e.fill();
   e.lineWidth = Math.max(1, w * .0035); e.strokeStyle = COLS[b][0];
   for (let i = 0; i < 18; i++) {
    const px = ((i * .1379 + T * .003 * (1 + i % 3) + b * .31) % 1) * w;
    e.globalAlpha = a * .24 * (.5 + .5 * Math.sin(T * 1.1 + i * 2.3 + b));
    e.beginPath(); e.moveTo(px, bot(px)); e.lineTo(px, top(px)); e.stroke();
   }
  }
  e.restore();
 }
 // Estrela cadente de vez em quando nas noites sem tempestade.
 function shootingStar(e, w, H, a) {
  const now = Date.now() / 1e3, slot = Math.floor(now / 19);
  if (hash(slot * 3 + 1) > .55) return;
  const age = now - (slot * 19 + 2 + hash(slot * 3 + 2) * 14), dur = 1.1;
  if (age < 0 || age > dur) return;
  const p = age / dur, dir = hash(slot * 11) < .5 ? -1 : 1;
  const x0 = w * (.15 + .7 * hash(slot * 5)), y0 = H * (.06 + .28 * hash(slot * 7)), dx = dir * w * .2, dy = H * .17;
  const ease = 1 - (1 - p) * (1 - p), hx = x0 + dx * ease, hy = y0 + dy * ease, tail = .35;
  const tx = hx - dx * tail * Math.min(1, p * 3), ty = hy - dy * tail * Math.min(1, p * 3);
  e.save(); e.globalAlpha = a * Math.sin(Math.PI * p);
  const g = e.createLinearGradient(tx, ty, hx, hy); g.addColorStop(0, "#eefbff00"); g.addColorStop(1, "#f4feff");
  e.strokeStyle = g; e.lineCap = "round"; e.lineWidth = Math.max(1.2, w / 700);
  e.beginPath(); e.moveTo(tx, ty); e.lineTo(hx, hy); e.stroke();
  e.fillStyle = "#ffffff"; e.beginPath(); e.arc(hx, hy, Math.max(1.3, w / 520), 0, 7); e.fill();
  e.restore();
 }
 globalThis.mmSky = (e, t, ret) => {
  const w = t.weather, cold = t.cold || 0;
  globalThis.mmCold = cold;
  const a = auroraAlpha(cold, w);
  if (a > .01) aurora(e, t.w, t.H, t.t, a);
  const s = sm(.55, .9, w.night) * (1 - sm(.1, .3, w.storm));
  if (s > .02 && !t.budget) shootingStar(e, t.w, t.H, s);
  return ret;
 };
 // Nome do tempo no HUD: "Neblina" e "Aurora boreal".
 globalThis.mmPhase = (w) => {
  if (/Tempestade|Nevasca|agitado/.test(w.phase)) return w.phase;
  if (auroraAlpha(globalThis.mmCold || 0, w) > .45) return "Aurora boreal";
  if (globalThis.mmMist(w) > .45) return "Neblina";
  return w.phase;
 };

 // ---------- Fisgada no tempo certo ----------
 const hook = d.createElement("button");
 hook.id = "mmHook"; hook.type = "button"; hook.hidden = true;
 hook.setAttribute("aria-label", "Fisgar agora");
 hook.innerHTML = '<span class="mmRing"></span><b>!</b><em>' + (touch ? "Toque!" : "Clique!") + "</em>";
 main.append(hook);
 let watching = null, spoiled = false, lastTap = 0;
 const bobber = () => {
  const b = globalThis.mmBob;
  if (!b || !canvas.width) return null;
  const k = canvas.clientWidth / canvas.width;
  return [b[0] * k, b[1] * k];
 };
 const place = (el, pos, dy = 0) => { el.style.left = pos[0] + "px"; el.style.top = pos[1] + dy + "px"; };
 const float = (pos, title, sub) => {
  const f = d.createElement("div");
  f.className = "mmFloat";
  f.innerHTML = "<strong></strong>" + (sub ? "<span></span>" : "");
  f.firstChild.textContent = title;
  if (sub) f.lastChild.textContent = sub;
  place(f, pos, -34);
  main.append(f);
  setTimeout(() => f.remove(), 2000);
 };
 const canWatch = (g) => g && !g.paused && !d.hidden && !d.querySelector("dialog[open]");
 function strike() {
  const g = game(), p = g?.p;
  if (!p || p.mmDone || watching !== p) return;
  p.mmDone = true;
  const pos = bobber() || [innerWidth / 2, innerHeight / 2];
  hook.hidden = true;
  if (spoiled) { float(pos, "Cedo demais", "Espere o peixe morder"); return; }
  const f = p.fish, sp = globalThis.mmSpecies?.[f.id];
  let sub;
  if (f.escaped) { f.escaped = false; sub = "O peixe não escapou!"; }
  else if (sp && sp.hi > f.kg) {
   const old = f.kg;
   f.kg = Math.round((f.kg + (sp.hi - f.kg) * .2) * 1e3) / 1e3;
   const pct = Math.round((f.kg / old - 1) * 100);
   sub = pct >= 1 ? "+" + pct + "% de peso" : "Peso máximo!";
  } else sub = "Peso máximo!";
  x.perfect++; save();
  globalThis.mmHaptic?.(2);
  float(pos, "Fisgada perfeita!", sub);
  globalThis.mmStrike?.(p); // molinete (moedas.js)
 }
 const tap = (e) => {
  if (e.pointerType === "mouse" && e.button) return;
  lastTap = performance.now();
  if (!hook.hidden) strike();
 };
 canvas.addEventListener("pointerdown", tap);
 hook.addEventListener("pointerdown", (e) => { e.stopPropagation(); tap(e); });
 (function loop() {
  const g = game();
  if (g) {
   const p = g.p, active = g.phase === "bite" && canWatch(g) && !p.mmDone;
   if (active) {
    if (watching !== p) { watching = p; spoiled = performance.now() - lastTap < 650; hook.classList.toggle("spoiled", spoiled); hook.querySelector("em").textContent = spoiled ? "Cedo!" : touch ? "Toque!" : "Clique!"; }
    const pos = bobber();
    if (pos) { place(hook, pos, 0); hook.hidden = false; }
   } else if (!hook.hidden) hook.hidden = true;
  }
  requestAnimationFrame(loop);
 })();

 // ---------- Garrafas com história ----------
 const STORY = [
  { t: "A quem pescar esta garrafa", place: "Baía dos Faróis", p: [
   "Se esta garrafa chegou até você, o mar ainda gosta de conversar. Meu nome é Benedita. Por trinta e dois anos acendi o farol maior da Baía dos Faróis.",
   "Amanhã eu parto para o norte, num barco pequeno demais para isso. Vou jogar uma garrafa sempre que tiver algo a contar. Alguém precisa saber por que fui."] },
  { t: "A luz verde", place: "Baía dos Faróis", p: [
   "Foi numa noite sem lua. Todos os faróis da baía se apagaram ao mesmo tempo, o meu também, e eu juro que tinha óleo até a boca.",
   "No escuro passou um veleiro de velas rasgadas, sem ninguém ao leme, com uma luz verde balançando no mastro. Não deixou rastro na água. Seguiu para o norte, e a luz verde foi diminuindo até virar estrela."] },
  { t: "O mapa que mudou sozinho", place: "Costa da Bruma", p: [
   "Na Costa da Bruma apareceu na minha carta uma ilha que ninguém desenhou. Remei até ela antes que a névoa voltasse.",
   "Na areia achei uma bússola velha. Por mais que eu gire, ela aponta sempre para o mesmo lugar: além das Ilhas do Norte. Quando olhei para trás, a ilha já tinha virado bruma."] },
  { t: "O que as escamas contam", place: "Mar Aberto", p: [
   "Aprendi a pescar devagar. Quem tem paciência lê o mar pelas escamas: as sardinhas viram para o norte quando o sol se põe, e os peixes raros só mordem quando o tempo muda.",
   "Anoto todos no meu caderno. Cada espécie nova me deixa um pouco mais perto. Não sei explicar, mas o mar parece contar quem já conhece."] },
  { t: "Sete estrelas", place: "Ilhas do Sul", p: [
   "Nas Ilhas do Sul, um brilho azul subiu das profundezas. Era uma baleia tão grande que passou um céu inteiro debaixo do meu barco.",
   "No dorso dela contei sete estrelas. Desenhei as sete na carta, liguei os pontos e deu uma seta. Apontava para o mesmo lugar que a bússola."] },
  { t: "O guardião da fossa", place: "Fossa das Sombras", p: [
   "Desci a lanterna na Fossa das Sombras. Dois olhos se abriram lá embaixo, do tamanho de luas, e os braços do Kraken cercaram o barco.",
   "Ele não me atacou. Olhou para a bússola na minha mão e afundou devagar, como quem abre uma porta. Entendi ali que o Kraken não guarda tesouro. Guarda caminho."] },
  { t: "O olho da tormenta", place: "Passagem das Rochas", p: [
   "Na Passagem das Rochas, o temporal fez a água girar em volta de um abismo. Me amarrei no mastro e rezei para todos os santos dos pescadores.",
   "O redemoinho engoliu a chuva, o barco e eu. Quando abri os olhos, estava num mar parado, frio, mais ao norte do que qualquer carta da baía."] },
  { t: "Onde o mapa acaba", place: "Passagem do Norte", p: [
   "Cheguei à Passagem do Norte. O vento corta a pele e a água tem cor de vidro. Daqui para frente, minhas cartas são papel em branco.",
   "Se você está seguindo estas garrafas, um conselho: o mar só abre a passagem para quem já conhece muitos dos seus peixes. Encha o seu caderno. Depois venha."] },
  { t: "O navio no gelo", place: "Estreito Branco", north: true, p: [
   "No Estreito Branco o gelo canta. Entre os blocos achei o veleiro de velas rasgadas, preso no mar congelado, vazio como sempre esteve.",
   "A luz verde ainda queimava no mastro, sem óleo e sem pavio. Encostei a mão nela. Não era quente. Era a mesma luz que dança no céu daqui à noite."] },
  { t: "O céu é um farol", place: "Véu Boreal", north: true, p: [
   "Hoje vi a aurora pela primeira vez de perto. Cortinas verdes e roxas caindo do céu, devagar, como lençol no varal.",
   "Entendi tudo de uma vez: os faróis da baía não se apagaram naquela noite. Foi a luz deles que veio para cá. O céu do Ártico é um farol, e alguém precisa cuidar dele."] },
  { t: "Peixes de luz", place: "Fenda de Ymir", north: true, p: [
   "Na Fenda de Ymir a água é tão funda que parece noite ao meio-dia. Lá embaixo nadam peixes que brilham como lanternas.",
   "Um deles tinha a cauda feita de fitas coloridas, igualzinho à aurora. Quando ele sobe, o céu acende. Quando desce, apaga. Passei a noite olhando os dois."] },
  { t: "Porto do Solstício", place: "Porto do Solstício", north: true, p: [
   "Decidi ficar. Montei uma casinha no Porto do Solstício e virei faroleira de novo, agora de um farol do tamanho do céu.",
   "Se você leu todas as garrafas, olhe para o alto numa noite limpa do Ártico. Aquele brilho verde sou eu acendendo a luz para você. Boa pesca, pescador de chapéu amarelo. Até a próxima maré."] }
 ];
 const btn = d.getElementById("bottles"), dot = d.getElementById("bottleDot");
 const unread = () => x.bottles.filter((n) => !x.read.includes(n)).length;
 const refresh = () => {
  if (btn.hidden !== !x.bottles.length) { btn.hidden = !x.bottles.length; requestAnimationFrame(() => dispatchEvent(new Event("resize"))); }
  const u = unread();
  dot.hidden = !u; dot.textContent = u;
  btn.title = "Garrafas com mensagem · " + x.bottles.length + "/" + STORY.length;
 };
 refresh();
 const esc = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
 const dlg = d.createElement("dialog");
 dlg.className = "narrow mmBottles";
 dlg.setAttribute("aria-label", "Garrafas com mensagem");
 dlg.innerHTML = '<div class="heading"><h2>' + icon("bottle") + 'Garrafas</h2><button class="circle mmClose" aria-label="Fechar">' + icon("close") + '</button></div><div class="mmBody"></div>';
 main.append(dlg);
 const body = dlg.querySelector(".mmBody");
 dlg.querySelector(".mmClose").onclick = () => dlg.close();
 dlg.addEventListener("click", (e) => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close(); } });
 function list() {
  const n = x.bottles.length;
  body.innerHTML = '<div class="brief"><span class="count">' + n + "/" + STORY.length + ' garrafas</span><span class="sub">Algumas só aparecem nas águas do Ártico.</span></div><div class="mmBottleGrid">' +
   STORY.map((s, i) => x.bottles.includes(i)
    ? '<button class="mmSlot" data-n="' + i + '"><i>' + icon("bottle") + "</i><small>Nº " + (i + 1) + "</small><strong>" + esc(s.t) + "</strong>" + (x.read.includes(i) ? "" : '<span class="mmNew">Nova</span>') + "</button>"
    : '<div class="mmSlot locked"><i>' + icon("bottle") + "</i><small>Nº " + (i + 1) + "</small><strong>" + (s.north && i >= n ? "No mar do Ártico" : "Ainda no mar") + "</strong></div>").join("") + "</div>";
  body.scrollTop = 0;
 }
 function letter(i) {
  const s = STORY[i];
  if (!x.read.includes(i)) { x.read.push(i); save(); refresh(); }
  const have = [...x.bottles].sort((a, b) => a - b), k = have.indexOf(i);
  body.innerHTML = '<article class="mmLetter"><span class="mmPlace">' + esc(s.place) + "</span><h3>Nº " + (i + 1) + " · " + esc(s.t) + "</h3>" + s.p.map((t) => "<p>" + esc(t) + "</p>").join("") + '<p class="mmSign">— Benedita</p></article>' +
   '<div class="mmNav"><button class="ghost" data-go="' + have[k - 1] + '"' + (k > 0 ? "" : " disabled") + '>‹ Anterior</button><button class="back" data-go="list">Todas as garrafas</button><button class="ghost" data-go="' + have[k + 1] + '"' + (k < have.length - 1 ? "" : " disabled") + ">Próxima ›</button></div>";
  body.scrollTop = 0;
 }
 body.addEventListener("click", (e) => {
  const s = e.target.closest("[data-n]"), g = e.target.closest("[data-go]");
  if (s) letter(+s.dataset.n);
  else if (g && !g.disabled) g.dataset.go === "list" ? list() : letter(+g.dataset.go);
 });
 const open = (i) => { toast.hidden = true; i == null ? list() : letter(i); if (!dlg.open) dlg.showModal(); };
 btn.onclick = () => open(unread() ? x.bottles.find((n) => !x.read.includes(n)) : null);
 const toast = d.createElement("button");
 toast.id = "mmToast"; toast.type = "button"; toast.hidden = true;
 main.append(toast);
 let toastTimer;
 const showToast = (i) => {
  if (d.querySelector("dialog[open]")) return;
  toast.innerHTML = "<i>" + icon("bottle") + "</i><div><small>Garrafa com mensagem</small><strong></strong><span>" + (touch ? "Toque" : "Clique") + " para ler</span></div>";
  toast.querySelector("strong").textContent = "Nº " + (i + 1) + " · " + STORY[i].t;
  toast.onclick = () => open(i);
  toast.hidden = false;
  globalThis.mmHaptic?.(2);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.hidden = true, 8000);
 };
 globalThis.mmOnCatch = (e, t) => {
  if (e.escaped) return;
  const n = x.bottles.length;
  if (n >= STORY.length) return;
  if (STORY[n].north && !game()?.book?.north) return;
  const now = Date.now(), live = t < 4.8 && !d.hidden;
  if (now - (x.last || 0) < 3 * 6e4) return;
  if (Math.random() >= (n === 0 ? .25 : live ? .11 : .04)) return;
  x.bottles.push(n); x.last = now; save(); refresh();
  if (live) setTimeout(() => showToast(n), 5600);
 };

 // ---------- Lendas: replay no mar e aviso ao vivo ----------
 const DUR = { ship: 60, whale: 42, sirens: 54, stars: 57, isle: 60, kraken: 25, vortex: 39, tusk: 42, stag: 47, palace: 65, fox: 60, compass: 42, wyrm: 39, suns: 64 };
 const pu = (v) => (v = Math.max(0, Math.min(1, v)), v * v * (3 - 2 * v));
 const legendName = (id) => globalThis.mmLegends?.[id]?.name || "Lenda";
 let replay = null, lastReal = "";
 const chip = d.createElement("div");
 chip.id = "mmReplayChip"; chip.hidden = true;
 chip.innerHTML = '<span class="mmRec"></span><span class="mmTxt"></span><button type="button" aria-label="Parar replay">×</button>';
 main.append(chip);
 chip.querySelector("button").onclick = () => { replay = null; chip.hidden = true; };
 const alertBox = d.createElement("button");
 alertBox.id = "mmLegendAlert"; alertBox.type = "button"; alertBox.hidden = true;
 let alertTimer;
 function legendAlert(id) {
  alertBox.innerHTML = "<small>✦ Lenda à vista ✦</small><strong></strong><span>" + (touch ? "Toque" : "Clique") + " para assistir</span>";
  alertBox.querySelector("strong").textContent = legendName(id);
  const host = [...d.querySelectorAll("dialog[open]")].pop() || main;
  host.append(alertBox);
  alertBox.hidden = false;
  globalThis.mmHaptic?.(2);
  clearTimeout(alertTimer); alertTimer = setTimeout(() => alertBox.hidden = true, 12000);
 }
 alertBox.onclick = () => { alertBox.hidden = true; d.querySelectorAll("dialog[open]").forEach((x) => x.close()); };
 function startReplay(id) {
  d.querySelectorAll("dialog[open]").forEach((x) => x.close());
  if (d.getElementById("zoom")?.classList.contains("zoomed")) d.getElementById("resetZoom")?.click();
  replay = { id, dur: Math.min(60, DUR[id] || 45), start: performance.now() };
  chip.querySelector(".mmTxt").textContent = "Replay · " + legendName(id);
  // fica embaixo do logo, longe dos avisos do topo
  const logo = d.querySelector("h1 img")?.getBoundingClientRect();
  if (logo) { chip.style.left = Math.max(8, logo.left) + "px"; chip.style.top = logo.bottom + 10 + "px"; }
  chip.hidden = false;
 }
 globalThis.mmLegend = (o) => {
  const real = o.legend;
  if (real) {
   const key = real.id + ":" + real.slot;
   if (key !== lastReal && real.strength > .05) {
    lastReal = key;
    if (replay) { replay = null; chip.hidden = true; }
    if (d.querySelector("dialog[open]") && !d.hidden) legendAlert(real.id);
   }
   return o;
  }
  if (!replay) return o;
  const age = (performance.now() - replay.start) / 1e3;
  if (age >= replay.dur) { replay = null; chip.hidden = true; return o; }
  const strength = pu(age / 3) * pu((replay.dur - age) / 4);
  const out = { ...o, legend: { id: replay.id, slot: -1, age, duration: replay.dur, strength } };
  if (replay.id === "kraken") out.weather = { ...o.weather, apparition: strength, encounter: age };
  return out;
 };
 d.addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-replay]");
  if (b) startReplay(b.dataset.replay);
 });
 // Para testes: globalThis.mmExtras dá acesso ao estado das novidades.
 globalThis.mmExtras = { x, open, showToast, refresh, STORY, startReplay, legendAlert };
}
</script>
