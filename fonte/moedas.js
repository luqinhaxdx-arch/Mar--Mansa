<script type="module">
// ==== Maré Mansa · moedas, Loja do Porto, melhorias e pets ====
// Tudo fica guardado em "mare-mansa-moedas": o save do jogo não muda de formato.
{
 const d = document, main = d.querySelector("main"), canvas = d.getElementById("game");
 const touch = !!globalThis.mmTouch, tapWord = touch ? "Toque" : "Clique", tapL = touch ? "toque" : "clique";
 const game = () => globalThis.mmGame;
 const caught = () => game()?.book?.total || 0;
 const sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
 const hash = (n) => { n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae35); n ^= n >>> 16; return (n >>> 0) / 4294967296; };
 const esc = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
 const fmt = (n) => Math.floor(n).toLocaleString("pt-BR");
 const dialogOpen = () => !!d.querySelector("dialog[open]");

 // ---------- Estado ----------
 const KEY = "mare-mansa-moedas";
 const S = { v: 1, coins: 0, pile: 0, earned: 0, slot: -1, upg: {}, pets: {}, pet: null, legends: [], chests: 0, stolen: 0, tips: {} };
 try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
 S.upg = { isca: 0, linha: 0, molinete: 0, caixa: 0, ...S.upg };
 const write = () => { if (globalThis.mmNoSave) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
 let saveT = 0;
 const save = () => { clearTimeout(saveT); saveT = setTimeout(write, 250); };
 addEventListener("pagehide", write);

 // ---------- Regras (valores combinados no plano) ----------
 const UPG = [
  { id: "isca", name: "Isca", levels: [[20, 100], [50, 200], [120, 400], [250, 800], [500, 1500]],
   now: (n) => n ? "Os peixes mordem " + n * 7 + "% mais rápido." : "Os peixes mordem no ritmo normal.",
   next: (n) => "Peixes mordem " + (n + 1) * 7 + "% mais rápido. Não muda a raridade." },
  { id: "linha", name: "Linha reforçada", levels: [[40, 150], [150, 450], [350, 1000]],
   now: (n) => n ? "Fisgada " + n * 20 + "% mais longa e " + [0, 20, 35, 50][n] + "% menos peixes escapando." : "Linha comum.",
   next: (n) => "Mais tempo para fisgar (+" + (n + 1) * 20 + "%) e " + [20, 35, 50][n] + "% menos peixes escapando." },
  { id: "molinete", name: "Molinete", levels: [[30, 120], [120, 350], [300, 900]],
   now: (n) => n ? "Na fisgada perfeita, recolhe " + [0, 15, 25, 35][n] + "% mais rápido." : "Molinete comum.",
   next: (n) => "Na fisgada perfeita, recolhe a linha " + [15, 25, 35][n] + "% mais rápido." },
  { id: "caixa", name: "Caixinha maior", levels: [[60, 250], [200, 700]],
   now: (n) => "Cabem " + CAP[n] + " moedas na caixinha.",
   next: (n) => "Cabem " + CAP[n + 1] + " moedas na caixinha (hoje " + CAP[n] + ")." }
 ];
 const CAP = [25, 40, 60];
 const cap = () => CAP[S.upg.caixa] || 25;
 const PETS = {
  dog: { name: "Cachorro", need: 100, price: 500, power: "Late para os tubarões e espanta eles. O pescador não para mais de pescar.",
   skins: [
    { name: "Caramelo", body: "#d98b45", dark: "#a95d27", light: "#f6d29c", ear: "#9a5222" },
    { name: "Preto", body: "#33323a", dark: "#1e1d24", light: "#c98b4f", ear: "#1e1d24" },
    { name: "Branco", body: "#f3ede3", dark: "#d8cbb8", light: "#fffaf2", ear: "#e0cdb4" },
    { name: "Malhado", body: "#f3ede3", dark: "#d8cbb8", light: "#fffaf2", ear: "#7b4b2a", spots: "#8a5732" }
   ] },
  cat: { name: "Gato", need: 120, price: 750, power: "Espanta o papagaio do pirata. Suas moedas ficam seguras na caixinha.",
   skins: [
    { name: "Laranja", body: "#f0963f", dark: "#c4651f", light: "#ffd9a8", stripe: "#c76a23", eye: "#7cc94c" },
    { name: "Cinza", body: "#9aa5b1", dark: "#6d7784", light: "#dfe5ea", stripe: "#717c89", eye: "#f2c14e" },
    { name: "Preto", body: "#2c2b33", dark: "#18171d", light: "#45444f", eye: "#9be05a" },
    { name: "Frajola", body: "#2c2b33", dark: "#18171d", light: "#fbf8f1", eye: "#f2c14e", tux: 1 }
   ] },
  parrot: { name: "Papagaio", need: 150, price: 1000, power: "A cada 4 minutos, voa por aí e volta trazendo uma moeda para a caixinha.",
   skins: [
    { name: "Verde", body: "#3fb34f", dark: "#23803a", head: "#9bd84f", wing: "#2c6fd1", belly: "#7fd05a" },
    { name: "Arara-azul", body: "#2f86e0", dark: "#1d5fae", head: "#2f86e0", wing: "#1d4f9a", belly: "#ffd23f" },
    { name: "Arara-vermelha", body: "#e0352f", dark: "#a8221f", head: "#e0352f", wing: "#2c6fd1", belly: "#e0352f", band: "#f6c544" },
    { name: "Cacatua", body: "#f6f3ea", dark: "#d6d0c2", head: "#f6f3ea", wing: "#e6e0d2", belly: "#fbf9f3", crest: "#ffd23f" }
   ] }
 };
 const pet = () => S.pet && S.pets[S.pet] ? S.pet : null;
 const skinOf = (id) => PETS[id].skins[S.pets[id]?.skin || 0];

 // ---------- Desenho: moedas ----------
 const OUT = "#6b3d1c";
 function coinFace(c, r, spin = 1, alpha = 1) {
  // moeda em pé, girando (r = raio em px)
  const k = Math.max(.08, Math.abs(spin));
  c.save(); c.globalAlpha *= alpha; c.scale(k, 1);
  c.beginPath(); c.ellipse(.16 * r * Math.sign(spin || 1), 0, r, r, 0, 0, 7); c.fillStyle = "#b8651c"; c.fill();
  const g = c.createLinearGradient(-r, -r, r, r); g.addColorStop(0, "#fff6c2"); g.addColorStop(.38, "#ffd75e"); g.addColorStop(1, "#e2902c");
  c.beginPath(); c.ellipse(0, 0, r, r, 0, 0, 7); c.fillStyle = g; c.fill(); c.lineWidth = r * .14; c.strokeStyle = OUT; c.stroke();
  c.beginPath(); c.ellipse(0, 0, r * .72, r * .72, 0, 0, 7); c.lineWidth = r * .09; c.strokeStyle = "#e39a35"; c.stroke();
  fishMark(c, r * .5);
  c.beginPath(); c.ellipse(-r * .38, -r * .42, r * .2, r * .11, -.7, 0, 7); c.fillStyle = "#ffffffc0"; c.fill();
  c.restore();
 }
 function fishMark(c, s) {
  c.save(); c.fillStyle = "#d98426";
  c.beginPath(); c.moveTo(-s * .9, 0); c.quadraticCurveTo(-s * .1, -s * .75, s * .75, 0); c.quadraticCurveTo(-s * .1, s * .75, -s * .9, 0); c.fill();
  c.beginPath(); c.moveTo(-s * .6, 0); c.lineTo(-s * 1.15, -s * .45); c.lineTo(-s * 1.15, s * .45); c.closePath(); c.fill();
  c.beginPath(); c.arc(s * .35, -s * .1, s * .1, 0, 7); c.fillStyle = "#fff1b0"; c.fill();
  c.restore();
 }
 // pilha de moedas deitadas: (x, y) = centro da base
 function coinStack(c, x, y, n, r, th, glint) {
  const ry = r * .34;
  c.save();
  for (let k = 0; k < n; k++) {
   const j = (hash(k * 13 + 5) - .5) * r * .16, yy = y - k * th, cx = x + j;
   const g = c.createLinearGradient(cx - r, 0, cx + r, 0);
   g.addColorStop(0, "#b8651c"); g.addColorStop(.3, "#ffd35a"); g.addColorStop(.55, "#ffe993"); g.addColorStop(1, "#c9761f");
   c.beginPath(); c.moveTo(cx - r, yy - th); c.lineTo(cx - r, yy); c.ellipse(cx, yy, r, ry, 0, Math.PI, 0, true); c.lineTo(cx + r, yy - th); c.closePath();
   c.fillStyle = g; c.fill(); c.lineWidth = Math.max(.7, r * .09); c.strokeStyle = OUT; c.stroke();
   if (k === n - 1) {
    const t = c.createLinearGradient(cx - r, yy - th - ry, cx + r, yy - th + ry); t.addColorStop(0, "#fff6c2"); t.addColorStop(.5, "#ffd75e"); t.addColorStop(1, "#eba138");
    c.beginPath(); c.ellipse(cx, yy - th, r, ry, 0, 0, 7); c.fillStyle = t; c.fill(); c.stroke();
    c.beginPath(); c.ellipse(cx, yy - th, r * .66, ry * .66, 0, 0, 7); c.lineWidth = Math.max(.5, r * .07); c.strokeStyle = "#e39a35"; c.stroke();
    if (glint > 0) {
     c.globalAlpha = glint; c.fillStyle = "#fffef0";
     const gx = cx + r * .35, gy = yy - th - ry * .1, s = r * .55 * glint;
     c.beginPath(); c.moveTo(gx, gy - s); c.quadraticCurveTo(gx, gy, gx + s * .4, gy); c.quadraticCurveTo(gx, gy, gx, gy + s); c.quadraticCurveTo(gx, gy, gx - s * .4, gy); c.quadraticCurveTo(gx, gy, gx, gy - s); c.fill();
     c.globalAlpha = 1;
    }
   }
  }
  c.restore();
 }

 // ---------- Desenho: bichinhos (mesmo traço dos bichos do mar) ----------
 const P2 = new Map();
 const path = (s) => { let p = P2.get(s); if (!p) P2.set(s, p = new Path2D(s)); return p; };
 const F = (c, col, s) => { c.fillStyle = col; c.fill(path(s)); };
 const E = (c, col, x, y, rx, ry, rot = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fillStyle = col; c.fill(); };
 const LINE = "#2b1a12";
 function outline(c, s, w = 2.2) { c.lineWidth = w; c.strokeStyle = LINE + "aa"; c.lineJoin = "round"; c.stroke(path(s)); }

 // Cachorro sentado olhando para a direita. Origem = patas no chão. Altura ~64.
 function drawDog(c, sk, t, bark = 0, look = 0) {
  const wag = Math.sin(t * (bark ? 16 : 7)) * (bark ? .5 : .35);
  // rabo
  c.save(); c.translate(-20, -16); c.rotate(-.5 + wag);
  F(c, sk.dark, "M0 0Q-8 -10 -6 -24Q-2 -26 1 -22Q-1 -11 5 -3Z"); c.restore();
  // corpo + pata de trás
  const body = "M-24 -2Q-30 -14 -22 -26Q-12 -40 6 -38Q16 -30 14 -14L12 -2Z";
  F(c, sk.body, body); outline(c, body);
  E(c, sk.dark, -14, -10, 11, 9, -.2);
  E(c, sk.body, -15, -11, 10, 8, -.2);
  if (sk.spots) { E(c, sk.spots, -8, -27, 7, 5, .3); E(c, sk.spots, -19, -12, 5, 4, -.4); }
  E(c, sk.light, 7, -26, 6.5, 11, -.15);
  // patas da frente
  const legs = "M2 -16H8V-1H2Z M9 -16H15V-1H9Z";
  F(c, sk.body, legs); outline(c, legs, 1.6);
  E(c, sk.light, 5, -1, 4.6, 2.6); E(c, sk.light, 12.4, -1, 4.6, 2.6);
  // coleira
  F(c, "#d8402f", "M-2 -36Q8 -33 17 -36L17 -31Q8 -28 -2 -31Z"); E(c, "#f3c24b", 9, -28.5, 2.6, 2.6);
  // cabeça
  c.save(); c.translate(10, -44); c.rotate(-.08 * bark + .06 * Math.sin(t * 1.3) + look * .12);
  const head = "M-12 -2Q-12 -16 1 -17Q13 -16 14 -6Q22 -6 25 0Q24 7 14 7Q8 11 -2 9Q-12 7 -12 -2Z";
  F(c, sk.body, head); outline(c, head);
  if (sk.spots) E(c, sk.spots, -3, -9, 5, 4.5, -.3);
  E(c, sk.light, 17, 1.5, 8, 5.5, .05);
  E(c, "#1d1414", 24, -1.5, 3.2, 2.6); E(c, "#ffffff90", 23, -2.6, 1, .7);
  // olho
  const blink = (t % 4.3) < .14 ? .15 : 1;
  E(c, "#1d1414", 6.5, -6, 2.3, 2.7 * blink); E(c, "#fff", 7.3, -7, .8, .8 * blink);
  // boca latindo
  if (bark > .05) { const o = 4 * bark; F(c, "#5a1d1d", "M14 5Q19 " + (6 + o) + " 24 5Q20 " + (9 + o * 1.4) + " 14 5Z"); E(c, "#ff8a8a", 19, 6 + o * .8, 3, 1.4 * bark); }
  else { c.beginPath(); c.moveTo(16, 6); c.quadraticCurveTo(19, 8.4, 22, 6); c.lineWidth = 1.1; c.strokeStyle = "#3a2a22"; c.stroke(); }
  // orelha caída
  c.save(); c.translate(-3, -12); c.rotate(.18 + .12 * Math.sin(t * 2.1) - .35 * bark);
  const ear = "M0 0Q-9 2 -8 14Q-6 21 0 19Q4 12 4 2Z"; F(c, sk.ear, ear); outline(c, ear, 1.6); c.restore();
  c.restore();
  if (bark > .2) shout(c, 40, -58, "AU!", sm(.2, .5, bark));
 }
 // "AU!", "FFF!": desenhado com tamanho mínimo de tela, para ler mesmo com o barco pequeno
 function shout(c, x, y, word, a) {
  const m = c.getTransform(), kk = canvas.clientWidth / (canvas.width || 1), sc = Math.hypot(m.a, m.b) || 1;
  const z = Math.max(1, 1.05 / kk / sc);
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(z, z);
  for (let i = 0; i < 3; i++) { const q = -.5 + i * .45; c.beginPath(); c.moveTo(Math.cos(q) * 4 - 6, Math.sin(q) * 4 + 6); c.lineTo(Math.cos(q) * 12 - 6, Math.sin(q) * 12 + 6); c.lineCap = "round"; c.lineWidth = 3.2; c.strokeStyle = "#12344c"; c.stroke(); c.lineWidth = 1.7; c.strokeStyle = "#ffde6a"; c.stroke(); }
  c.font = "400 15px Paytone, Nunito, sans-serif"; c.lineJoin = "round"; c.lineWidth = 4.5; c.strokeStyle = "#12344c"; c.strokeText(word, 4, -4); c.fillStyle = "#fff6d0"; c.fillText(word, 4, -4);
  c.restore();
 }
 // Gato sentado olhando para a direita. Altura ~60.
 function drawCat(c, sk, t, hiss = 0) {
  const sw = Math.sin(t * 1.6);
  c.save(); c.translate(-14, -4); c.rotate(.2 * sw - .3 * hiss);
  const tail = hiss ? "M0 0Q-14 -6 -14 -30Q-12 -40 -6 -38Q-8 -14 4 -4Z" : "M0 0Q-18 2 -22 -14Q-24 -24 -17 -27Q-16 -18 -12 -10Q-6 -4 3 -4Z";
  F(c, sk.body, tail); outline(c, tail, 1.6);
  if (sk.stripe) { c.save(); c.clip(path(tail)); for (let i = 0; i < 4; i++) E(c, sk.stripe, -18 + i * 3, -24 + i * 6, 5, 1.6, .8); c.restore(); }
  c.restore();
  c.save(); c.translate(0, 0); c.scale(1, 1 - .06 * hiss);
  const body = hiss ? "M-20 0Q-24 -24 -6 -34Q8 -38 14 -24Q16 -10 13 0Z" : "M-17 0Q-22 -18 -10 -30Q4 -38 12 -26Q16 -12 13 0Z";
  F(c, sk.body, body); outline(c, body);
  if (sk.stripe) { c.save(); c.clip(path(body)); for (let i = 0; i < 4; i++) E(c, sk.stripe, -12 + i * 5, -26 + i * 2, 1.8, 7, .3); c.restore(); }
  E(c, sk.tux ? sk.light : sk.light + "cc", 7, -14, 5.5, 10, -.1);
  const legs = "M3 -14H8V-1H3Z M9 -14H14V-1H9Z"; F(c, sk.tux ? sk.light : sk.body, legs); outline(c, legs, 1.4);
  E(c, sk.light, 5.5, -1, 3.6, 2); E(c, sk.light, 11.5, -1, 3.6, 2);
  c.restore();
  // cabeça
  c.save(); c.translate(9, -38 + 3 * hiss); c.rotate(.05 * Math.sin(t * .9) - .1 * hiss);
  const ears = "M-10 -4L-9 -18L-1 -10Z M3 -10L12 -18L12 -3Z";
  F(c, sk.body, ears); outline(c, ears, 1.6);
  F(c, "#f2a5a8", "M-8 -7L-8 -14L-4 -10Z M6 -10L10 -14L10 -7Z");
  const head = "M-12 0Q-12 -12 0 -12Q13 -12 14 -1Q14 9 1 10Q-12 9 -12 0Z";
  F(c, sk.body, head); outline(c, head);
  if (sk.tux) E(c, sk.light, 6, 5, 7, 5);
  if (sk.stripe) { E(c, sk.stripe, -3, -10, 1.6, 3.5); E(c, sk.stripe, 1, -11, 1.4, 3); }
  const blink = (t % 5.1) < .15 ? .12 : 1;
  for (const ex of [1, 9]) { E(c, hiss ? "#fff6d0" : sk.eye, ex, -2, 2.8, 3.2 * blink); E(c, "#141414", ex + .4, -2, .9 + .8 * hiss, 2.8 * blink); }
  F(c, "#f08d95", "M5 3L8 3L6.5 5Z");
  if (hiss > .1) F(c, "#5a1d1d", "M3 7Q6.5 " + (9 + 3 * hiss) + " 10 7Q6.5 " + (11 + 3 * hiss) + " 3 7Z");
  c.beginPath(); for (const s of [-1, 1]) { c.moveTo(11, 4 + s); c.lineTo(20, 2 + s * 3); c.moveTo(1, 4 + s); c.lineTo(-7, 2 + s * 3); }
  c.lineWidth = .8; c.strokeStyle = "#ffffffb0"; c.stroke();
  c.restore();
  if (hiss > .2) shout(c, 26, -52, "FFF!", sm(.2, .5, hiss));
 }
 // Papagaio pousado/voando olhando para a direita. Altura ~46. pirate = papagaio ladrão.
 function drawParrot(c, sk, t, fly = 0, coin = false, pirate = false) {
  const flap = fly ? Math.sin(t * 22) : 0;
  // rabo
  F(c, sk.wing, "M-6 -14Q-16 -2 -22 10Q-14 6 -9 0Q-10 8 -13 14Q-4 4 0 -8Z");
  if (!fly) { c.beginPath(); c.moveTo(-3, -1); c.lineTo(-3, 2); c.moveTo(3, -1); c.lineTo(3, 2); c.lineWidth = 2.2; c.strokeStyle = "#7d8a93"; c.lineCap = "round"; c.stroke(); }
  // asa de trás
  if (fly) { c.save(); c.translate(-2, -24); c.rotate(-1 + .9 * flap); F(c, sk.dark, "M0 0Q-6 -20 -20 -28Q-8 -10 -2 4Z"); c.restore(); }
  const body = "M-8 -6Q-12 -22 -2 -32Q8 -36 11 -26Q12 -12 5 -2Q-2 2 -8 -6Z";
  F(c, sk.body, body); outline(c, body, 1.8);
  E(c, sk.belly, 4, -14, 4.5, 9, -.3);
  if (sk.band) { E(c, sk.band, -3, -18, 6, 3, -.9); }
  // asa da frente
  c.save(); c.translate(-2, -24);
  if (fly) c.rotate(-.9 + 1.1 * flap); else c.rotate(.15 + .03 * Math.sin(t * 2));
  const wing = fly ? "M0 0Q-4 -22 -22 -32Q-6 -14 -4 6Z" : "M0 0Q-9 6 -12 18Q-4 16 4 6Z";
  F(c, sk.wing, wing); outline(c, wing, 1.4); F(c, sk.dark, fly ? "M-4 -6Q-10 -22 -22 -32Q-14 -20 -8 -2Z" : "M-2 2Q-8 8 -11 16Q-6 12 0 6Z");
  c.restore();
  // cabeça
  c.save(); c.translate(5, -33); c.rotate(fly ? .1 : .08 * Math.sin(t * 1.7));
  if (sk.crest) F(c, sk.crest, "M-4 -6Q-8 -18 -2 -22Q0 -14 2 -8Z M-1 -7Q0 -19 6 -21Q4 -12 3 -7Z");
  E(c, sk.head, 0, 0, 8, 7.5); c.lineWidth = 1.6; c.strokeStyle = LINE + "aa"; c.beginPath(); c.ellipse(0, 0, 8, 7.5, 0, 0, 7); c.stroke();
  // bico curvo
  F(c, pirate ? "#f2c14e" : "#2b2b33", "M5 -3Q13 -4 13 3Q12 9 7 8Q10 4 5 3Z");
  F(c, pirate ? "#e0a531" : "#f0d9a8", "M5 3Q9 4 8 7Q6 6 5 3Z");
  E(c, "#fffbe9", 2, -2, 3, 3); E(c, "#141414", 2.6, -2, 1.5, 1.7);
  if (pirate) {
   // tapa-olho e lenço de pirata
   c.beginPath(); c.moveTo(-7, -5); c.lineTo(7, -1); c.lineWidth = 1.2; c.strokeStyle = "#141414"; c.stroke();
   E(c, "#141414", 2.3, -2, 3.6, 3.4, .2);
   F(c, "#d6312b", "M-8 -2Q-6 -11 3 -9Q8 -8 8 -5Q0 -8 -8 -2Z M-8 -3L-14 -6L-12 0Z");
   E(c, "#fff", -1, -7, .9, .9); E(c, "#fff", 3, -7.4, .8, .8);
  }
  if (coin) { c.save(); c.translate(11, 6); coinFace(c, 4.6, Math.cos(t * 3), 1); c.restore(); }
  c.restore();
 }
 const PET_DRAW = { dog: drawDog, cat: drawCat, parrot: drawParrot };

 // ---------- Pilha na caixinha + moedas voando ----------
 // posições das pilhas em cima da caixa térmica (coordenadas do barco)
 const SPOTS = [[-1.36, .18], [-1.92, .18], [-1.36, -.2], [-1.92, -.2], [-1.64, .36], [-1.64, -.34]];
 let proj = null, unit = 0, topY = 1.649, surfY = 0, beak = null, lastT = -1, frameNow = 0;
 const flying = [];
 // inclinação do barco naquele ponto (para pilhas e pets acompanharem o balanço)
 const tilt = (x, y, z) => { const a = proj(x - .3, y, z), b = proj(x + .3, y, z); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
 const stackTop = (i, count) => { // posição (px) de onde a próxima moeda cai
  const s = SPOTS[Math.min(SPOTS.length - 1, Math.floor(i / 10))];
  const p = proj(s[0], topY, s[1]);
  return [p[0], p[1] - (i % 10) * unit * .052 - unit * .03];
 };
 function launch(from, opt = {}) {
  flying.push({ x0: from[0], y0: from[1], t0: performance.now(), dur: opt.dur || 900, h: opt.h, onLand: opt.onLand });
 }
 const addPile = (n = 1) => {
  const before = S.pile;
  S.pile = Math.min(cap(), S.pile + n);
  if (S.pile > before) { S.earned += S.pile - before; save(); firstCoinTip(); }
  return S.pile > before;
 };

 // ---------- Bichos do mar deixam moedas ----------
 // idade da visita em que a moeda é solta (segundos da animação original)
 const DROP = { gull: 5.05, pod: 3.8, turtle: 4.4, seal: 7.1, pup: 2.5 };
 const dogOn = () => pet() === "dog";
 globalThis.mmVisit = (b) => {
  if (b.kind === "shark" && dogOn()) {
   // o cachorro late e o tubarão vai embora
   const k = sm(4.3, 5.9, b.age);
   b.alpha *= 1 - k; b.look *= 1 - .7 * k;
   if (k > .25) b.danger = null;
   for (const a of b.animals) a.fin = (a.fin || 0) * (1 - k);
   b.mmScared = 1;
  }
  return b;
 };
 globalThis.mmBeak = (e, v) => {
  const m = e.getTransform();
  beak = [m.a * 15 + m.c * 5 + m.e, m.b * 15 + m.d * 5 + m.f];
  if (v && v.slot > S.slot && v.age < DROP.gull && S.pile < cap()) { e.save(); e.translate(15, 5); coinFace(e, 5.2, 1, 1); e.restore(); }
 };
 function sourceOf(v) {
  if (v.kind === "gull") return beak;
  let best = null;
  for (const a of v.animals) if (a.cy != null && (!best || a.cy < best.cy)) best = a;
  if (!best) return null;
  // sai da superfície da água, mesmo quando o bicho está nadando por baixo
  return [best.x, Math.min(best.cy - (v.kind === "pod" ? 0 : 10 * (v.s || 1)), surfY + unit * .15)];
 }
 function visitCoins(P) {
  const v = P.visit;
  if (!v || v.slot <= S.slot) return;
  const at = DROP[v.kind];
  if (at == null) return;
  if (v.age < at) return;
  S.slot = v.slot; save();
  if (v.age > at + 2 || v.alpha < .25) return;
  if (S.pile >= cap()) { fullHint(); return; }
  const src = sourceOf(v);
  if (!src) return;
  launch(src, { dur: v.kind === "gull" ? 380 : 1050, h: v.kind === "gull" ? unit * .2 : null, onLand: () => addPile(1) });
  if (v.kind === "gull") beak = null;
 }
 let fullT = 0;
 function fullHint() {
  if (performance.now() - fullT < 60000 || dialogOpen()) return;
  fullT = performance.now();
  floatAtStack("Caixinha cheia!", tapWord + " nas moedas para guardar");
 }

 // ---------- Tubarão: o pescador para de pescar ----------
 let sharkOn = 0;
 function sharkPause(P, dt) {
  const v = P.visit, g = game();
  const active = v && v.kind === "shark" && !v.mmScared && v.alpha > .2 && v.age > 2.2 && v.age < 13.2;
  sharkOn += ((active ? 1 : 0) - sharkOn) * Math.min(1, dt * 5);
  // o pescador recolhe a linha na hora, espera o tubarão ir embora e lança de novo
  const now = performance.now(), waiting = g?.phase === "wait";
  if (!waiting) retreat = null;
  else if (active && !retreat) retreat = { stage: "in", t0: now };
  else if (retreat) {
   if (retreat.stage === "in" && now - retreat.t0 > REEL_MS) retreat = { stage: "hold", t0: now };
   else if (retreat.stage === "hold" && !active && now - retreat.t0 > 300) retreat = { stage: "out", t0: now };
   else if (retreat.stage === "out" && now - retreat.t0 > CAST_MS) retreat = null;
  }
  if (!(active || retreat) || !g?.p || !waiting || dt <= 0 || dt > .5) return;
  const p = g.p;
  p.phases.wait += dt; p.atBite += dt; p.end += dt;
  if (!S.tips.shark) { S.tips.shark = 1; save(); setTimeout(() => floatHead("Tubarão!", "O pescador recolhe a linha até ele ir embora"), 400); }
 }
 let retreat = null;
 const REEL_MS = 1300, CAST_MS = 1700;
 const sm01 = (x) => sm(0, 1, x);
 // troca a fase só no desenho (a pesca de verdade está pausada em sharkPause)
 const legendHook = globalThis.mmLegend;
 globalThis.mmLegend = (o) => {
  o = legendHook ? legendHook(o) : o;
  if (!retreat || o.phase !== "wait") return o;
  const e = performance.now() - retreat.t0;
  if (retreat.stage === "in") { const p = .12 + .88 * Math.min(1, e / REEL_MS); return { ...o, phase: "reel", f: p, cast: 1 - sm01((p - .26) * 1.6), tug: 0, miss: true, retract: 0 }; }
  if (retreat.stage === "hold") return { ...o, phase: "hold", f: 1, cast: 0, tug: 0, miss: true, retract: 0 };
  const p = Math.min(1, e / CAST_MS);
  return { ...o, phase: "cast", f: p, cast: sm01((p - .18) * 1.82), tug: 0, miss: false, retract: 0 };
 };
 let headPx = null;
 function drawAlert(c, P, I, ex) {
  if (sharkOn < .02 || !ex?.origin) return;
  const o = ex.origin, u = P.u;
  const x = P.X + o.x * u, y = I - (o.y * Math.cos(.126) - o.z * Math.sin(.126)) * u;
  headPx = [x, y];
  const kk = canvas.clientWidth / (canvas.width || 1), s = Math.max(u * .016, .78 / kk) * (0.8 + .2 * sm(0, .4, sharkOn)), bob = Math.sin(P.t * 7) * u * .03;
  c.save(); c.globalAlpha *= sm(0, 1, sharkOn); c.translate(x + u * .05, y - Math.max(u * 1.05, 50 * s) + bob); c.scale(s, s);
  c.beginPath(); c.moveTo(-14, -18); c.quadraticCurveTo(-16, -34, 0, -34); c.quadraticCurveTo(16, -34, 14, -18); c.quadraticCurveTo(13, -6, 4, -4); c.lineTo(0, 6); c.lineTo(-4, -4); c.quadraticCurveTo(-13, -6, -14, -18);
  c.fillStyle = "#fff8e1"; c.fill(); c.lineWidth = 3.2; c.strokeStyle = "#12344c"; c.stroke();
  c.beginPath(); c.moveTo(0, -29); c.lineTo(0, -16); c.lineCap = "round"; c.lineWidth = 5.6; c.strokeStyle = "#e0522f"; c.stroke();
  E(c, "#e0522f", 0, -9.5, 3, 3);
  c.restore();
 }

 // ---------- Papagaio do pirata (ladrão quando você fica parado) ----------
 const RAID_EVERY = 5 * 60e3;
 let lastInput = performance.now(), lastRaid = performance.now(), raid = null, awayStolen = 0;
 const poke = () => {
  const now = performance.now();
  if (now - lastInput > 20e3 && awayStolen && !dialogOpen()) { showToast("O papagaio do pirata passou por aqui", "Levou " + awayStolen + (awayStolen > 1 ? " moedas" : " moeda") + " enquanto você estava parado. Um gato no barco espanta ele!"); awayStolen = 0; }
  lastInput = now; lastRaid = now;
 };
 for (const ev of ["pointerdown", "keydown", "wheel", "touchstart"]) addEventListener(ev, poke, { capture: true, passive: true });
 function raidTick(now) {
  if (!raid && S.pile > 0 && now - lastInput > RAID_EVERY && now - lastRaid > RAID_EVERY && !d.hidden) {
   raid = { t0: now, cat: pet() === "cat", took: false };
   lastRaid = now;
  }
 }
 function drawRaid(c, now) {
  if (!raid || !proj) return;
  const a = (now - raid.t0) / 1e3, u = unit, W = c.canvas.width;
  const spot = stackTop(Math.max(0, S.pile - 1)), start = [-u * 1.5, spot[1] - u * 4.2], perch = [spot[0], spot[1] - u * .02];
  let x, y, fly = 1, carry = raid.took, dir = 1;
  if (raid.cat) {
   // chega, o gato chia, ele foge
   if (a < 2) { const e = sm(0, 2, a); x = start[0] + (perch[0] - u * .8 - start[0]) * e; y = start[1] + (perch[1] - u * 1.1 - start[1]) * e + Math.sin(e * 3) * u * .1; }
   else { const e = sm(2.2, 4.4, a); dir = -1; x = perch[0] - u * .8 - (perch[0] - start[0]) * e; y = perch[1] - u * 1.1 - u * 3.4 * e + Math.sin(a * 9) * u * .05 * (1 - e); }
   if (a > 2 && !raid.said) { raid.said = 1; floatAtStack("Xô, papagaio!", "O gato protegeu suas moedas"); }
   if (a > 4.6) raid = null;
  } else {
   if (a < 2.2) { const e = sm(0, 2.2, a); x = start[0] + (perch[0] - start[0]) * e; y = start[1] + (perch[1] - start[1]) * e - Math.sin(e * Math.PI) * u * .6; }
   else if (a < 3.6) { fly = 0; x = perch[0]; y = perch[1]; if (a > 2.9 && !raid.took) { raid.took = true; if (S.pile > 0) { S.pile--; S.stolen++; awayStolen++; save(); } } }
   else { const e = sm(3.6, 6, a); dir = -1; x = perch[0] + (start[0] - perch[0]) * e; y = perch[1] + (start[1] - u * 1.2 - perch[1]) * e - Math.sin(e * Math.PI) * u * .4; }
   if (a > 6.2) raid = null;
  }
  if (!raid && a > 4) return;
  if (P3) { flyer(c, model("thief", () => P3.thief(THIEF)), x, y, dir, now / 1e3, fly, carry, u * 1.55); return; }
  c.save(); c.translate(x, y); c.scale(dir * u * .016, u * .016);
  drawParrot(c, THIEF, now / 1e3, fly, carry, true);
  c.restore();
 }
 const THIEF = { body: "#2ea14a", dark: "#1d7234", head: "#e0352f", wing: "#2c6fd1", belly: "#f6c544" };

 // ---------- Pets no barco ----------
 // Em 3D: montados com as mesmas peças e luz do pescador (pets3d.js) e presos ao barco.
 const P3 = globalThis.mmPet3D;
 let petTrip = null, tripClock = 0, catHiss = 0, dogBark = 0, lastPose = -1;
 const PET_SPOT = [1.55, 1.12, .05], PET_AT = { parrot: [1.98, 1.3, .3] }, spotOf = (id) => PET_AT[id] || PET_SPOT, PET_SCALE = { dog: 1.3, cat: 1.38, parrot: 1.6 }, PET_TURN = { dog: .8, cat: .7, parrot: .55 };
 let onBoat = null; // { boat, key, m }
 const models = new Map();
 const model = (key, make) => models.get(key) || (models.set(key, make()), models.get(key));
 function petAct(id, P, now, dt) {
  if (id === "dog") { const v = P.visit; const want = v?.kind === "shark" && v.mmScared ? sm(2.6, 3.2, v.age) * (1 - sm(5.4, 6.2, v.age)) : 0; dogBark += (want - dogBark) * Math.min(1, dt * 10); return dogBark; }
  if (id === "cat") { const a = raid ? (now - raid.t0) / 1e3 : -1; catHiss += ((raid && raid.cat && a > 1.3 && a < 3.6 ? 1 : 0) - catHiss) * Math.min(1, dt * 8); return catHiss; }
  return 0;
 }
 globalThis.mmPose = (boat, P) => {
  if (!P3) return;
  const id = pet(), key = id ? id + ":" + (S.pets[id].skin || 0) : "";
  if (onBoat && (onBoat.boat !== boat || onBoat.key !== key)) { onBoat.m.root.parent?.remove(onBoat.m.root); onBoat = null; }
  if (!key) return;
  if (!onBoat) {
   const m = P3.build(id, skinOf(id));
   m.root.position.set(...spotOf(id)); m.root.scale.setScalar(PET_SCALE[id]); m.root.rotation.y = PET_TURN[id];
   boat.add(m.root); onBoat = { boat, key, m };
  }
  const now = performance.now(), dt = lastPose < 0 ? 0 : Math.min(.2, (now - lastPose) / 1e3); lastPose = now;
  const m = onBoat.m, t = now / 1e3;
  m.root.visible = !(id === "parrot" && petTrip);
  P3.pose(m, t, petAct(id, P, now, dt));
  if (id === "dog") m.root.rotation.y = PET_TURN.dog - .35 * dogBark;
 };
 function drawPet(c, P, dt, now) {
  const id = pet();
  if (!id || !proj) return;
  const sk = skinOf(id), t = now / 1e3, u = unit;
  const SP = spotOf(id), p = proj(SP[0], SP[1], SP[2]);
  const s = u * .0128, ang = tilt(SP[0], SP[1], SP[2]) * .5;
  if (id === "parrot") {
   tripClock += dt;
   if (!petTrip && tripClock > 240) { tripClock = 0; petTrip = { t0: now }; }
   if (petTrip) { drawParrotTrip(c, sk, now, proj(SP[0], SP[1] + .3, SP[2]), s); return; }
  }
  if (P3) {
   // só os balões de fala; o bicho é desenhado em 3D junto com o barco
   const head = proj(SP[0] + .08, SP[1] + (id === "dog" ? 1.05 : .9), SP[2]);
   const a = id === "dog" ? dogBark : id === "cat" ? catHiss : 0;
   if (a > .05) { c.save(); c.translate(head[0], head[1]); c.scale(s, s); shout(c, 8, -14, id === "dog" ? "AU!" : "FFF!", a); c.restore(); }
   return;
  }
  let act = 0;
  if (id === "dog") act = petAct(id, P, now, dt);
  if (id === "cat") act = petAct(id, P, now, dt);
  c.save(); c.translate(p[0], p[1]); c.rotate(ang); c.scale(s, s);
  E(c, "#0a2b4840", 0, 1, 22, 4);
  if (id === "dog") drawDog(c, sk, t, act);
  else if (id === "cat") drawCat(c, sk, t, act);
  else drawParrot(c, sk, t, 0, false);
  c.restore();
 }
 // papagaio em 3D voando pela tela: desenhado num renderizador à parte e colado como figura
 function flyer(c, m, x, y, dir, t, fly, coin, size) {
  m.root.rotation.set(fly ? 1.05 : 0, dir * (fly ? 1.25 : .75), 0, "YXZ");
  P3.poseParrot(m, t, fly, coin);
  const W = 176, img = P3.render(m.root, W, W, 1.1, .3);
  const px = size * 1.1;
  c.drawImage(img, x - px / 2, y - px * (fly ? .55 : .77), px, px);
 }
 function drawParrotTrip(c, sk, now, home, s) {
  const a = (now - petTrip.t0) / 1e3, u = unit, W = c.canvas.width;
  const away = [W + u * 2, home[1] - u * 3.5];
  let x, y, dir = 1, fly = 1, coin = false;
  if (a < 1.8) { const e = sm(0, 1.8, a); x = home[0] + (away[0] - home[0]) * e; y = home[1] + (away[1] - home[1]) * e - Math.sin(e * Math.PI) * u * .5; }
  else if (a < 5) { return; }
  else if (a < 7.4) { const tgt = stackTop(S.pile); const e = sm(5, 7.4, a); dir = -1; coin = true; x = away[0] + (tgt[0] - away[0]) * e; y = away[1] + (tgt[1] - u * .5 - away[1]) * e - Math.sin(e * Math.PI) * u * .6; if (a > 7.2 && !petTrip.drop) { petTrip.drop = 1; launch([x, y], { dur: 320, h: u * .1, onLand: () => { if (addPile(1)) floatAtStack("+1", "O papagaio trouxe uma moeda"); } }); } coin = !petTrip.drop; }
  else { const tgt = stackTop(Math.max(0, S.pile - 1)); const e = sm(7.4, 9, a); x = tgt[0] + (home[0] - tgt[0]) * e; y = tgt[1] - u * .5 + (home[1] - tgt[1] + u * .5) * e - Math.sin(e * Math.PI) * u * .3; }
  if (a > 9) { petTrip = null; }
  if (P3) { flyer(c, model("trip:" + (S.pets.parrot?.skin || 0), () => P3.build("parrot", sk)), x, y, dir, now / 1e3, fly, coin, u * PET_SCALE.parrot); return; }
  c.save(); c.translate(x, y); c.scale(dir * s, s); drawParrot(c, sk, now / 1e3, fly, coin); c.restore();
 }

 // ---------- Ganchos chamados pelo desenho da cena ----------
 const hit = d.createElement("button");
 hit.id = "mmCoinHit"; hit.type = "button"; hit.hidden = true;
 hit.innerHTML = '<span class="mmPill"><i></i><b>0</b></span>';
 hit.setAttribute("aria-label", "Pegar moedas da caixinha");
 main.append(hit);
 const pillTxt = hit.querySelector("b");
 let hitBox = null;
 globalThis.mmDeck = (c, P, pj, ue, top) => {
  proj = pj; unit = ue; topY = top; surfY = pj(0, .35, 0)[1];
  const now = performance.now();
  const dt = lastT < 0 ? 0 : Math.max(0, Math.min(.5, P.t - lastT)); lastT = P.t;
  frameNow = now;
  visitCoins(P);
  sharkPause(P, dt);
  raidTick(now);
  // pilhas de moedas
  const n = S.pile, r = ue * .118, th = ue * .052;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const order = [];
  for (let i = 0; i * 10 < n; i++) order.push(i);
  order.sort((a, b) => SPOTS[a][1] - SPOTS[b][1]);
  const glint = Math.max(0, Math.sin(now / 900)) ** 12;
  for (const i of order) {
   const cnt = Math.min(10, n - i * 10), s = SPOTS[i], p = pj(s[0], top, s[1]);
   c.save(); c.translate(p[0], p[1]); c.rotate(tilt(s[0], top, s[1]) * .8);
   coinStack(c, 0, 0, cnt, r, th, i === order[order.length - 1] ? glint : 0);
   c.restore();
   x0 = Math.min(x0, p[0] - r); x1 = Math.max(x1, p[0] + r); y0 = Math.min(y0, p[1] - cnt * th - r * .4); y1 = Math.max(y1, p[1] + r * .4);
  }
  hitBox = n ? [x0, y0, x1, y1] : null;
  drawPet(c, P, dt, now);
 };
 globalThis.mmTop = (c, P, I, ex) => {
  const now = frameNow || performance.now();
  // moedas no ar
  for (let i = flying.length - 1; i >= 0; i--) {
   const f = flying[i], e = Math.min(1, (now - f.t0) / f.dur);
   const tgt = proj ? stackTop(S.pile) : [f.x0, f.y0];
   const h = f.h ?? Math.max(unit * .9, Math.abs(tgt[0] - f.x0) * .22);
   const x = f.x0 + (tgt[0] - f.x0) * e, y = f.y0 + (tgt[1] - f.y0) * e - 4 * h * e * (1 - e);
   c.save(); c.translate(x, y); c.rotate(.3 * Math.sin(e * 6)); coinFace(c, unit * .1, Math.cos(e * 14), 1); c.restore();
   if (e >= 1) { flying.splice(i, 1); f.onLand?.(); }
  }
  drawRaid(c, now);
  drawAlert(c, P, I, ex);
  legendCoins(P);
  placeHit();
 };

 // ---------- Coleta ----------
 const px = (p) => { const k = canvas.clientWidth / (canvas.width || 1); return [p[0] * k, p[1] * k]; };
 let hitKey = "";
 function placeHit() {
  if (!hitBox || dialogOpen()) { if (!hit.hidden) hit.hidden = true; return; }
  const a = px([hitBox[0], hitBox[1]]), b = px([hitBox[2], hitBox[3]]), pad = touch ? 10 : 6, mn = touch ? 46 : 34;
  const w = Math.max(mn, b[0] - a[0] + pad * 2), h = Math.max(mn, b[1] - a[1] + pad * 2), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
  const k = Math.round(cx - w / 2) + "," + Math.round(cy - h / 2) + "," + Math.round(w) + "," + Math.round(h);
  if (k !== hitKey) { hitKey = k; const q = k.split(","); hit.style.cssText = "left:" + q[0] + "px;top:" + q[1] + "px;width:" + q[2] + "px;height:" + q[3] + "px;--pill:" + Math.round(a[1] - (cy - h / 2) - 4) + "px"; }
  if (hit.hidden) hit.hidden = false;
  // perto do topo (zoom alto) a etiqueta vai para o lado da pilha, para não cobrir os cartões do topo
  const band = Math.min(innerHeight * .3, 150), side = a[1] - 32 < band;
  hit.classList.toggle("mmSide", side);
  hit.classList.toggle("mmHide", (side && cy - 14 < band * .8) || (!!globalThis.mmCardOn && cy < innerHeight * .5));
  hit.classList.toggle("mmRaid", !!raid);
  const label = S.pile >= cap() ? "Cheia" : String(S.pile);
  if (pillTxt.textContent !== label) { pillTxt.textContent = label; hit.classList.toggle("mmFull", S.pile >= cap()); }
 }
 const counter = () => d.getElementById("coinCount");
 function bump() {
  const el = counter(); if (!el) return;
  el.textContent = fmt(S.coins);
  const b = d.getElementById("shop"); b?.classList.remove("mmBump"); void b?.offsetWidth; b?.classList.add("mmBump");
  shopDot();
 }
 function flyToCounter(from, n, then) {
  const tgt = d.querySelector("#shop i")?.getBoundingClientRect();
  const to = tgt ? [tgt.left + tgt.width / 2, tgt.top + tgt.height / 2] : [innerWidth - 60, 30];
  const k = Math.min(n, 12);
  for (let i = 0; i < k; i++) {
   const el = d.createElement("i"); el.className = "mmCoinFx"; main.append(el);
   const sx = from[0] + (Math.random() - .5) * 26, sy = from[1] + (Math.random() - .5) * 16;
   el.style.left = sx + "px"; el.style.top = sy + "px";
   const an = el.animate([
    { transform: "translate(-50%,-50%) scale(.6)", opacity: 0 },
    { transform: "translate(calc(-50% + " + (Math.random() - .5) * 40 + "px), calc(-50% - 34px)) scale(1)", opacity: 1, offset: .25 },
    { transform: "translate(calc(-50% + " + (to[0] - sx) + "px), calc(-50% + " + (to[1] - sy) + "px)) scale(.7)", opacity: 1 }
   ], { duration: 620 + i * 45, easing: "cubic-bezier(.5,0,.75,.4)", fill: "forwards" });
   an.onfinish = () => { el.remove(); if (i === k - 1) then?.(); };
  }
  if (!k) then?.();
 }
 hit.addEventListener("pointerdown", (e) => {
  e.stopPropagation(); e.preventDefault();
  const n = S.pile;
  if (!n) return;
  const r = hit.getBoundingClientRect();
  S.pile = 0; save();
  globalThis.mmHaptic?.(2);
  floatAt([r.left + r.width / 2, r.top], "+" + n + (n > 1 ? " moedas" : " moeda"), null);
  flyToCounter([r.left + r.width / 2, r.top + r.height / 2], n, () => { S.coins += n; save(); bump(); });
 });
 hit.addEventListener("click", (e) => e.stopPropagation());

 // ---------- Lendas ao vivo dão moedas (replay não conta) ----------
 const RARE = { kraken: 1, palace: 1, wyrm: 1, suns: 1, vortex: 1 };
 function legendCoins(P) {
  const L = P.legend;
  if (!L || !(L.slot >= 0) || L.strength < .5 || d.hidden || dialogOpen()) return;
  const key = L.id + ":" + L.slot;
  if (S.legends.includes(key)) return;
  S.legends.push(key); if (S.legends.length > 40) S.legends.shift();
  const n = RARE[L.id] ? 15 : 8;
  save();
  setTimeout(() => {
   const from = [innerWidth / 2, innerHeight * .42];
   floatAt(from, "Lenda ao vivo! +" + n, "moedas para você");
   flyToCounter(from, n, () => { S.coins += n; S.earned += n; save(); bump(); });
  }, 2500);
 }

 // ---------- Baús: às vezes um saquinho de moedas ou uma cor nova de pet ----------
 const PAW = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#ffd27a" stroke="#6b3d1c" stroke-width="1.1"><path d="M12 11.6c3 0 5.6 2.6 5.6 5.1 0 2-1.7 2.9-3.2 2.9-1 0-1.6-.5-2.4-.5s-1.4.5-2.4.5c-1.5 0-3.2-.9-3.2-2.9 0-2.5 2.6-5.1 5.6-5.1Z"/><ellipse cx="5.4" cy="10.6" rx="2.1" ry="2.6" transform="rotate(-20 5.4 10.6)"/><ellipse cx="9.4" cy="6.4" rx="2.1" ry="2.7" transform="rotate(-8 9.4 6.4)"/><ellipse cx="14.6" cy="6.4" rx="2.1" ry="2.7" transform="rotate(8 14.6 6.4)"/><ellipse cx="18.6" cy="10.6" rx="2.1" ry="2.6" transform="rotate(20 18.6 10.6)"/></g></svg>';
 globalThis.mmChest = (box) => {
  S.chests++;
  const r = hash(S.chests * 31 + 7), extra = []; let gotSkin = false;
  const owned = Object.keys(S.pets).filter((id) => S.pets[id].skins.length < PETS[id].skins.length);
  if (owned.length && r < .18) {
   const id = owned[Math.floor(hash(S.chests * 17) * owned.length)], have = S.pets[id].skins;
   const free = PETS[id].skins.map((_, i) => i).filter((i) => !have.includes(i));
   const sk = free[Math.floor(hash(S.chests * 5 + 1) * free.length)];
   have.push(sk); gotSkin = true;
   extra.push("Nova cor para o " + PETS[id].name.toLowerCase() + ": " + PETS[id].skins[sk].name);
  } else if (r < .55) {
   const n = 3 + Math.floor(hash(S.chests * 13 + 3) * 6);
   S.coins += n; S.earned += n; bump();
   extra.push("Saquinho com " + n + " moedas");
  }
  save();
  if (!extra.length) return;
  const el = d.createElement("div"); el.className = "mmChestBonus";
  el.innerHTML = (gotSkin ? PAW : coinSvg) + "<span>" + esc(extra.join(" · ")) + "</span>";
  (box.querySelector(".reward h3") || box).after?.(el);
 };

 // ---------- Melhorias aplicadas à pesca ----------
 function applyPlan(o, g) {
  if (!o || o.mmUp) return o;
  o.mmUp = true;
  const ph = o.phases; if (!ph) return o;
  const book = g?.book || game()?.book;
  // isca: espera menor até a mordida
  const isca = S.upg.isca * .07;
  if (isca && ph.wait > 8) { const cut = Math.min(ph.wait * isca, ph.wait - 6); ph.wait -= cut; o.atBite -= cut; o.end -= cut; }
  // linha: fisgada mais longa e menos fugas
  const ln = S.upg.linha;
  if (ln && ph.bite) { const add = ph.bite * .2 * ln; ph.bite += add; o.end += add; }
  if (ln && o.fish?.escaped && hash((book?.turns || 0) * 7 + 3) < [0, .2, .35, .5][ln]) o.fish.escaped = false;
  return o;
 }
 function wrapPlanner() {
  const g = game();
  if (!g) return setTimeout(wrapPlanner, 300);
  const P = Object.getPrototypeOf(g);
  if (!P.mmWrapped) {
   const orig = P.nextPlan;
   P.nextPlan = function () { return applyPlan(orig.call(this), this); };
   P.mmWrapped = true;
  }
  if (g.phase !== "bite" && g.phase !== "reel") applyPlan(g.p, g);
 }
 wrapPlanner();
 globalThis.mmStrike = (p) => {
  const n = S.upg.molinete;
  if (!n || !p?.phases?.reel) return;
  const cut = p.phases.reel * [0, .15, .25, .35][n];
  p.phases.reel -= cut; p.end -= cut;
 };

 // ---------- Avisos ----------
 const floatAt = (pos, title, sub) => {
  const f = d.createElement("div");
  f.className = "mmFloat";
  f.innerHTML = "<strong></strong>" + (sub ? "<span></span>" : "");
  f.firstChild.textContent = title;
  if (sub) f.lastChild.textContent = sub;
  f.style.left = Math.min(innerWidth - 120, Math.max(120, pos[0])) + "px"; f.style.top = Math.max(110, pos[1] - 20) + "px";
  main.append(f);
  setTimeout(() => f.remove(), 2000);
 };
 const floatAtStack = (t, s) => {
  if (dialogOpen() || d.hidden) return;
  const p = hitBox ? px([(hitBox[0] + hitBox[2]) / 2, hitBox[1]]) : proj ? px(proj(-1.64, topY + .3, 0)) : [innerWidth * .4, innerHeight * .5];
  floatAt(p, t, s);
 };
 const floatHead = (t, s) => { if (headPx) floatAt(px([headPx[0] + unit * 2.2, headPx[1] - unit * .2]), t, s); };
 let toast, toastT;
 function showToast(title, sub) {
  if (!toast) { toast = d.createElement("button"); toast.id = "mmCoinToast"; toast.type = "button"; main.append(toast); toast.onclick = () => toast.hidden = true; }
  toast.innerHTML = "<i>" + parrotSvg + "</i><div><small>Papagaio do pirata</small><strong></strong><span></span></div>";
  toast.querySelector("strong").textContent = title; toast.querySelector("span").textContent = sub;
  toast.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => toast.hidden = true, 9000);
 }
 function firstCoinTip() {
  if (S.tips.coin || dialogOpen()) return;
  S.tips.coin = 1; save();
  setTimeout(() => benedita("Moedas do mar!", "Os bichos do mar trazem moedas e deixam na caixinha do barco. " + tapWord + " na pilha para guardar. Cuidado: se você ficar parado muito tempo, o papagaio do pirata vem roubar!"), 900);
 }
 function benedita(title, text) {
  const tip = d.createElement("div");
  tip.className = "mmTip mmCoinTip";
  tip.innerHTML = '<span class="mmAvatar">' + coinSvg + '</span><div><small></small><p></p></div><button type="button" class="back">Entendi</button>';
  tip.querySelector("small").textContent = "Dica da Benedita · " + title;
  tip.querySelector("p").textContent = text;
  tip.querySelector("button").onclick = () => tip.remove();
  main.append(tip);
  setTimeout(() => tip.remove(), 16000);
 }

 // ---------- Botão de moedas no topo ----------
 const coinSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="13.2" rx="9" ry="8.6" fill="#b8651c" stroke="#6b3d1c" stroke-width=".9"/><circle cx="12" cy="11.8" r="8.6" fill="url(#mmCg)" stroke="#6b3d1c" stroke-width=".9"/><circle cx="12" cy="11.8" r="6.1" fill="none" stroke="#e39a35" stroke-width=".9"/><path d="M7.6 11.8q2.6-3.4 6.2 0q-3.6 3.4-6.2 0Zm6.1 0 2.6-1.9v3.8Z" fill="#d98426"/><ellipse cx="8.6" cy="8" rx="1.8" ry=".9" fill="#fff" opacity=".75" transform="rotate(-38 8.6 8)"/><defs><linearGradient id="mmCg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".4" stop-color="#ffd75e"/><stop offset="1" stop-color="#e2902c"/></linearGradient></defs></svg>';
 const parrotSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20q-3-5 0-11q3-5 7-3q2 4-1 9q-2 4-6 5Z" fill="#2ea14a" stroke="#1d5f30" stroke-width=".8"/><circle cx="14.6" cy="6.6" r="3.6" fill="#e0352f" stroke="#7a1f1c" stroke-width=".7"/><path d="M17.4 5.6q2.6-.2 2.4 2.4q-.6 1.8-2 1.6q1-1.4-.4-1.8Z" fill="#f2c14e" stroke="#7a5a1c" stroke-width=".5"/><circle cx="15.3" cy="6.3" r="1.3" fill="#141414"/><path d="M11.4 5.4l7-1" stroke="#141414" stroke-width=".7"/><path d="M8 13q-3 4-1 8l2-4Z" fill="#2c6fd1"/></svg>';
 hit.querySelector(".mmPill i").innerHTML = coinSvg;
 const btn = d.createElement("button");
 btn.className = "entry"; btn.id = "shop"; btn.title = "Loja do Porto";
 btn.setAttribute("aria-label", "Moedas e Loja do Porto");
 btn.innerHTML = "<i>" + coinSvg + '</i><span id="coinCount">' + fmt(S.coins) + '</span><b id="shopDot" hidden></b>';
 d.getElementById("tools")?.prepend(btn);
 dispatchEvent(new Event("resize"));

 // ---------- Loja do Porto ----------
 const ICONS = {
  isca: '<svg viewBox="0 0 24 24"><path d="M12 2v6" stroke="#6b8a96" stroke-width="1.3"/><path d="M8.2 10q3.8-4 7.6 0q1.6 5-3.8 9.5q-5.4-4.5-3.8-9.5Z" fill="#ff8a3d" stroke="#7a3216" stroke-width=".9"/><path d="M9.4 11.2q2.6-2.4 5.2 0" stroke="#ffd2a1" stroke-width="1.1" fill="none"/><path d="M12 19.5v2.2q0 1.4 1.6 1.2" stroke="#6b8a96" stroke-width="1.2" fill="none"/></svg>',
  linha: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="8.5" ry="8.5" fill="#1f7d8f" stroke="#0b4a5c" stroke-width=".9"/><ellipse cx="12" cy="12" rx="5.2" ry="5.2" fill="#c9f3f5" stroke="#0b4a5c" stroke-width=".8"/><path d="M6.6 9.2q5.4 2 10.8-.4M6.4 12.6q5.6 2 11.2-.4M7.2 15.8q4.8 1.6 9.6-.2" stroke="#e9fbff" stroke-width=".9" fill="none"/><circle cx="12" cy="12" r="1.6" fill="#0b4a5c"/></svg>',
  molinete: '<svg viewBox="0 0 24 24"><rect x="4" y="7.5" width="10" height="9" rx="4.5" fill="#d6dee3" stroke="#45596a" stroke-width=".9"/><circle cx="9" cy="12" r="2.6" fill="#ffcf5a" stroke="#7a4a14" stroke-width=".8"/><path d="M14 12h4.6" stroke="#45596a" stroke-width="1.6"/><path d="M18.6 12v-4.5" stroke="#45596a" stroke-width="1.4"/><circle cx="18.6" cy="6.6" r="1.6" fill="#e0522f" stroke="#7a2410" stroke-width=".6"/><path d="M6 17.4l-1.4 3h8.8l-1.4-3" fill="#45596a"/></svg>',
  caixa: '<svg viewBox="0 0 24 24"><path d="M3.5 9.5h17v10q0 1.5-1.5 1.5H5q-1.5 0-1.5-1.5Z" fill="#e6f7ff" stroke="#0b4a5c" stroke-width=".9"/><path d="M3 7.5q0-1.5 1.5-1.5h15q1.5 0 1.5 1.5v2.5H3Z" fill="#2c8fb5" stroke="#0b4a5c" stroke-width=".9"/><ellipse cx="9" cy="5" rx="2.6" ry=".9" fill="#ffd75e" stroke="#6b3d1c" stroke-width=".6"/><path d="M6.4 5v-1.6h5.2V5" fill="#ffc24a" stroke="#6b3d1c" stroke-width=".6"/><ellipse cx="9" cy="3.4" rx="2.6" ry=".9" fill="#ffe993" stroke="#6b3d1c" stroke-width=".6"/><path d="M9 12.5v5M6.5 15h5" stroke="#2c8fb5" stroke-width="1.2"/></svg>'
 };
 const dlg = d.createElement("dialog");
 dlg.className = "mmShop";
 dlg.setAttribute("aria-label", "Loja do Porto");
 dlg.innerHTML = '<div class="heading"><h2>' + coinSvg + 'Loja do Porto</h2><button class="circle mmClose" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>' +
  '<div class="mmShopTop"><div class="mmPurse">' + coinSvg + '<div><small>Suas moedas</small><strong id="mmPurse"></strong></div></div><div class="mmCaught"><small>Peixes pescados</small><strong id="mmCaught"></strong></div><div class="seg mmTabs"><button data-tab="upg" class="active">Melhorias</button><button data-tab="pets">Pets</button></div></div></div><div class="mmBody mmShopBody"></div>';
 main.append(dlg);
 const body = dlg.querySelector(".mmShopBody");
 let tab = "upg";
 dlg.querySelector(".mmClose").onclick = () => dlg.close();
 dlg.addEventListener("click", (e) => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close(); } });
 function render() {
  const c = caught();
  dlg.querySelector("#mmPurse").textContent = fmt(S.coins);
  dlg.querySelector("#mmCaught").textContent = fmt(c);
  dlg.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  if (tab === "upg") {
   body.innerHTML = '<p class="mmLead">Cada melhoria pede um número de peixes pescados e moedas. Os bichos do mar trazem moedas para a caixinha do barco.</p><div class="mmCards">' + UPG.map((u) => {
    const lv = S.upg[u.id], max = u.levels.length, nx = u.levels[lv];
    const dots = '<span class="mmLv">' + u.levels.map((_, i) => '<i class="' + (i < lv ? "on" : "") + '"></i>').join("") + "</span>";
    let foot;
    if (!nx) foot = '<span class="mmMax">Nível máximo</span>';
    else {
     const okC = c >= nx[0], okM = S.coins >= nx[1];
     foot = '<span class="mmNeed ' + (okC ? "ok" : "") + '">' + (okC ? "✓ " : "") + "Pescar " + fmt(nx[0]) + " peixes" + (okC ? "" : " · faltam " + fmt(nx[0] - c)) + "</span>" +
      '<button type="button" class="mmBuy" data-buy="' + u.id + '"' + (okC && okM ? "" : " disabled") + ">" + coinSvg + fmt(nx[1]) + "</button>";
    }
    return '<article class="mmCard"><i class="mmIco">' + ICONS[u.id] + '</i><div class="mmInfo"><h3>' + esc(u.name) + (lv ? " " + roman(lv) : "") + dots + "</h3><p>" + esc(lv ? u.now(lv) : u.next(0)) + "</p>" + (nx && lv ? '<p class="mmNext">Próximo nível: ' + esc(u.next(lv)) + "</p>" : "") + '</div><div class="mmFoot">' + foot + "</div></article>";
   }).join("") + "</div>";
  } else {
   body.innerHTML = '<p class="mmLead">Seu barco leva <b>1 pet</b> por vez. Cada um tem um poder. Outras cores aparecem nos baús.</p><div class="mmCards mmPets">' + Object.entries(PETS).map(([id, p]) => {
    const own = S.pets[id], okC = c >= p.need, okM = S.coins >= p.price, on = S.pet === id;
    const skins = '<div class="mmSkins">' + p.skins.map((s, i) => {
     const has = own?.skins.includes(i), sel = own && own.skin === i;
     return '<button type="button" class="mmSkin' + (sel ? " sel" : "") + '" data-skin="' + id + ":" + i + '"' + (has ? "" : " disabled") + ' title="' + esc(s.name + (has ? "" : " · vem nos baús")) + '"><i style="background:' + s.body + ";box-shadow:inset -5px -5px 0 " + (s.light || s.belly || s.dark) + '"></i><span>' + esc(s.name) + "</span></button>";
    }).join("") + "</div>";
    let foot;
    if (own) foot = '<button type="button" class="mmBuy mmEquip' + (on ? " on" : "") + '" data-equip="' + id + '">' + (on ? "No barco ✓" : "Levar no barco") + "</button>";
    else foot = '<span class="mmNeed ' + (okC ? "ok" : "") + '">' + (okC ? "✓ " : "") + "Pescar " + fmt(p.need) + " peixes" + (okC ? "" : " · faltam " + fmt(p.need - c)) + '</span><button type="button" class="mmBuy" data-pet="' + id + '"' + (okC && okM ? "" : " disabled") + ">" + coinSvg + fmt(p.price) + "</button>";
    return '<article class="mmCard mmPet' + (own ? "" : " locked") + '"><canvas class="mmPetArt" width="360" height="300" data-art="' + id + '"></canvas><div class="mmInfo"><h3>' + esc(p.name) + "</h3><p>" + esc(p.power) + "</p>" + (own ? skins : '<p class="mmNext">' + p.skins.length + " cores para colecionar</p>") + '</div><div class="mmFoot">' + foot + "</div></article>";
   }).join("") + '</div><p class="mmSoon">Em breve: um barco maior, que leva 2 pets e navega mais rápido.</p>';
   drawArts();
  }
 }
 const roman = (n) => ["", "I", "II", "III", "IV", "V"][n] || n;
 let artRaf = 0;
 function drawArts() {
  cancelAnimationFrame(artRaf);
  const loop = () => {
   if (!dlg.open || tab !== "pets") return;
   const t = performance.now() / 1e3;
   body.querySelectorAll("[data-art]").forEach((cv) => {
    const id = cv.dataset.art, c = cv.getContext("2d"), own = S.pets[id];
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.scale(cv.width / 180, cv.width / 180);
    const g = c.createRadialGradient(90, 100, 10, 90, 100, 95); g.addColorStop(0, "#2f8c93aa"); g.addColorStop(1, "#06243800");
    c.fillStyle = g; c.fillRect(0, 0, 180, 150);
    E(c, "#03182a66", 90, 132, 52, 9);
    if (!own) c.filter = "brightness(.35) saturate(.4)";
    if (P3) {
     const m = model("shop:" + id + ":" + (S.pets[id]?.skin || 0), () => P3.build(id, skinOf(id)));
     m.root.rotation.set(0, .55 + .25 * Math.sin(t * .5), 0);
     P3.pose(m, t, own && id !== "parrot" && (t % 6) < 1 ? 1 : 0);
     const img = P3.render(m.root, 360, 300, { dog: 1.1, cat: 1.02, parrot: .76 }[id], { dog: .48, cat: .44, parrot: .31 }[id]);
     c.drawImage(img, 0, 0, 180, 150);
    } else {
     c.translate(id === "parrot" ? 96 : 84, 132); c.scale(1.75, 1.75);
     PET_DRAW[id](c, skinOf(id), t, id === "dog" && own && (t % 6) < .8 ? 1 : 0);
    }
    c.filter = "none";
   });
   artRaf = requestAnimationFrame(loop);
  };
  loop();
 }
 body.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  const c = caught();
  if (b.dataset.buy) {
   const u = UPG.find((x) => x.id === b.dataset.buy), lv = S.upg[u.id], nx = u.levels[lv];
   if (!nx || c < nx[0] || S.coins < nx[1]) return;
   S.coins -= nx[1]; S.upg[u.id]++; write(); bump();
   globalThis.mmHaptic?.(2);
   render(); celebrate(b, u.name + " " + roman(S.upg[u.id]));
  } else if (b.dataset.pet) {
   const id = b.dataset.pet, p = PETS[id];
   if (S.pets[id] || c < p.need || S.coins < p.price) return;
   S.coins -= p.price; S.pets[id] = { skins: [0], skin: 0 }; S.pet = id; write(); bump();
   globalThis.mmHaptic?.(2);
   render(); celebrate(b, p.name + " no barco!");
  } else if (b.dataset.equip) {
   const id = b.dataset.equip; if (S.pet === id) return; S.pet = id; write(); render();
  } else if (b.dataset.skin) {
   const [id, i] = b.dataset.skin.split(":"); if (S.pets[id]?.skins.includes(+i)) { S.pets[id].skin = +i; write(); render(); }
  }
 });
 function celebrate(b, text) {
  const r = (body.querySelector("[data-equip], .mmLv") || b).closest(".mmCard")?.getBoundingClientRect() || b.getBoundingClientRect(), q = dlg.getBoundingClientRect();
  const f = d.createElement("div"); f.className = "mmFloat"; f.innerHTML = "<strong></strong>"; f.firstChild.textContent = text;
  f.style.left = r.left - q.left + r.width / 2 + "px"; f.style.top = Math.max(60, r.top - q.top + 40) + "px"; f.style.zIndex = 10;
  dlg.append(f); setTimeout(() => f.remove(), 2000);
 }
 dlg.querySelector(".mmTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; render(); } });
 function openShop(t) {
  d.querySelectorAll("dialog[open]").forEach((x) => x !== dlg && x.close());
  if (t) tab = t;
  render();
  if (!dlg.open) dlg.showModal();
  shopTip();
 }
 btn.onclick = () => openShop();
 function shopTip() {
  if (S.tips.shop) return;
  setTimeout(() => {
   if (!dlg.open || dlg.querySelector(".mmTip")) return;
   const tip = d.createElement("div");
   tip.className = "mmTip";
   tip.innerHTML = '<span class="mmAvatar">' + coinSvg + '</span><div><small>Dica da Benedita</small><p></p></div><button type="button" class="back">Entendi</button>';
   tip.querySelector("p").textContent = "Aqui você troca moedas por melhorias e pets. Cada item libera depois de um tanto de peixes pescados. A isca é um ótimo começo!";
   tip.querySelector("button").onclick = () => { S.tips.shop = 1; save(); tip.remove(); };
   dlg.append(tip);
  }, 350);
 }
 // bolinha quando algo novo pode ser comprado
 function canBuy() {
  const c = caught();
  return UPG.some((u) => { const nx = u.levels[S.upg[u.id]]; return nx && c >= nx[0] && S.coins >= nx[1]; }) || Object.entries(PETS).some(([id, p]) => !S.pets[id] && c >= p.need && S.coins >= p.price);
 }
 function shopDot() { const b = d.getElementById("shopDot"); if (b) b.hidden = !canBuy(); }
 shopDot();

 // Para testes e para o backup.
 globalThis.mmCoins = { S, save: write, render, openShop, UPG, PETS, cap, addPile, launch, drawDog, drawCat, drawParrot, startRaid: () => { lastInput = lastRaid = performance.now() - RAID_EVERY - 1; }, tripNow: () => { tripClock = 999; } };
}
</script>
