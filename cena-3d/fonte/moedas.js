// ======================================================== moedas: o que cada peixe paga, a carteira, a moedinha em 3D e a tabela de preços
// O ganho segue as contas do jogo original: raridade × fisgada × sequência de perfeitas × caixa de gelo × barco. Peixe comum sempre paga pelo menos 1.
// PRECOS é o único lugar com preços. "do jogo" = igual ao jogo original; "aprovado" = novo, aprovado pelo dono em 24/12/2026.
// NO LANÇAMENTO: trocar para false. Some o dinheiro infinito e os botões de teste, e tudo o que foi salvo na versão de teste é ignorado: todos começam do zero.
const VERSAO_DE_TESTE = true;
const PRECOS = {
	barcos: [[0, 0], [100, 3500], [1500, 100000]], // [peixes pescados, moedas], do jogo
	isca: [[10, 100], [50, 250], [120, 600], [250, 1400], [500, 3000], [800, 6000], [1200, 12000], [1800, 24000]], // do jogo
	linha: [[25, 150], [150, 500], [350, 1500], [700, 4000], [1200, 10000]], // do jogo
	molinete: [[20, 120], [120, 400], [300, 1200], [600, 3500], [1000, 9000]], // do jogo
	gelo: Array.from({ length: 150 }, (_, i) => [500, Math.round(300 * 1.18 ** i)]), // do jogo
	limpar: [30, 70, 150, 300, 600], // os dois primeiros aprovados; os três do salão são proposta, falta o dono aprovar
	aquario: [0, 500, 4000, 20000, 80000], // o que custa chegar a cada tamanho. Aprovado até 500; os três do salão são proposta, falta o dono aprovar
	varas: [0, 150, 400, 1000], // aprovado: Tradicional, Bambu, Coral, Estelar
	cascos: [0, 250, 250, 250, 400, 600] // aprovado: Clássico, Oceano, Cereja, Menta, Pôr do sol, Meia-noite
};
const VALE_PEIXE = [.8, 1.6, 5, 14], VALE_NOVA = [5, 8, 15, 30], VALE_BARCO = [1, 1.5, 1.75];
const bolsa = { moedas: 0, sobra: 0, barcos: [true, false, false], varas: [true, false, false, false], vara: 0, cascos: [true, false, false, false, false, false], casco: 0, nivel: { isca: 0, linha: 0, molinete: 0, gelo: 0 }, infinito: !location.search.includes("moedas=contar") }; // infinito: só vale na versão de teste; compra sem gastar e sem exigir peixes pescados
const semFim = () => VERSAO_DE_TESTE && bolsa.infinito, tenho = (v) => semFim() || bolsa.moedas >= v, quantasTem = () => semFim() ? "∞" : comPonto(bolsa.moedas);
const comPonto = (v) => Math.round(v).toLocaleString("pt-BR"), moedasTxt = (v) => `${comPonto(v)} ${v === 1 ? "moeda" : "moedas"}`;
// melhorias na pesca, iguais às do jogo
const pressaIsca = () => 1 / (1 + .09 * bolsa.nivel.isca), folgaLinha = () => 1 + .2 * bolsa.nivel.linha, sorteMolinete = (nota) => 1 + (nota === 4 ? 1 : nota === 3 ? .5 : 0) * (bolsa.nivel.molinete ? 16 + 4 * bolsa.nivel.molinete : 0) / 100;
function valorDoPeixe(p, nova) { // quantas moedas ele vale. O dinheiro só entra quando ele é vendido (pescada.js)
	const v = VALE_PEIXE[p.raro] * (p.nota === 4 ? 2 * (1 + min(10, max(0, pescaria.combo - 1)) / 10) : p.nota === 3 ? 1.5 : 1) * (1 + .25 * bolsa.nivel.gelo) * (aPe.ligado ? 1 : VALE_BARCO[qual]) + bolsa.sobra;
	let n_ = floor(v + 1e-9); bolsa.sobra = v - n_; if (!n_) n_ = 1, bolsa.sobra = 0; if (nova) n_ += VALE_NOVA[p.raro]; return n_;
}
function gasta(v) { if (!tenho(v)) { recado(`Faltam ${moedasTxt(v - bolsa.moedas)}`); return false; } if (!semFim()) bolsa.moedas -= v; contador.mostra = bolsa.moedas, contador.pula = 1, pintaContador(), GUARDA.falta = min(GUARDA.falta, .5); return true; }

// ---------- a moeda: disco dourado, borda e um peixinho em relevo dos dois lados. Deitada no chão, com 1 de raio
function moldaMoeda(m, liso) {
	const g = liso ? 14 : 26; m.torno([[.001, -.085], [.79, -.085], [.79, .085], [.001, .085]], "#ffc93f", g, { q: 0 }); m.torno([[.78, -.09], [.82, -.14], [.95, -.14], [1, -.09], [1, .09], [.95, .14], [.82, .14], [.78, .09]], "#f0a02c", g, { q: 0 });
	if (!liso) for (const s of [-1, 1]) m.em(0, s * .085, 0, () => { m.bola(.36, .2, .075, "#d98426", { n: 10, q: 0 }), m.recorte([[-.28, 0], [-.6, .22], [-.52, 0], [-.6, -.22]], .11, "#d98426"), m.em(.17, .05, .06, () => m.bola(.035, .035, .03, "#fff0b8", { n: 5, q: 0 })); }, { rx: -s * PI / 2 });
}
const MOEDAS_NO_AR = 8, voo = { L: null, geo: null };
const moedinha = () => { voo.geo ??= (() => { const m = massa(410); moldaMoeda(m); return m.geo(); })(); const q = poe(voo.geo, J.pele.material, 5.2, cena); q.layers.enable(1), q.visible = false; return q; };
function voaMoedas(n_, de) { // saltam do peixe, giram no alto e caem na bolsa dele, uma por uma
	voo.L ??= Array.from({ length: MOEDAS_NO_AR }, () => ({ q: moedinha(), t: 9, vale: 0 })); const quantas = min(MOEDAS_NO_AR, n_), solta_ = voo.L.filter((M) => M.vale); for (const M of solta_) contador.mostra += M.vale, M.vale = 0;
	for (let i = 0; i < quantas; i++) { const M = voo.L[i], a = i / quantas * 2 * PI + Math.random(), r = .5 + .6 * Math.random(); Object.assign(M, { t: -.09 * i, de: de.clone(), alto: V3(cos(a) * r, 1.3 + .7 * Math.random(), sin(a) * r).add(de), vale: floor(n_ / quantas) + (i < n_ % quantas ? 1 : 0), gira: 9 + 5 * Math.random(), vira: a }); }
}
const contador = { mostra: 0, pula: 0, txt: "" };
function pintaContador() { const txt = semFim() ? "∞" : comPonto(contador.mostra); if (txt !== contador.txt) contador.txt = $("nMoedas").textContent = txt, document.body.classList.toggle("semfim", semFim()), $("bTeste").textContent = "Moedas: " + (semFim() ? "infinitas" : "contando"); for (const e of document.querySelectorAll("[data-bolsa]")) e.textContent = quantasTem(); }
function mexeMoedas(dt) {
	const C = contador; if (voo.L) { const G = aPe.gente, para = V3(); G.tronco.updateWorldMatrix(true, false), G.tronco.localToWorld(para.set(.22, .34, .34));
		for (const M of voo.L) { if (!M.vale) { M.q.visible = false; continue; } M.t += dt; const u = max(0, M.t) / 1.05; M.q.visible = M.t > 0; if (u >= 1) { C.mostra += M.vale, M.vale = 0, C.pula = 1, M.q.visible = false; continue; }
			const a = suave(0, .5, u), b = suave(.42, 1, u) ** 1.4, p = M.q.position; p.lerpVectors(M.de, M.alto, 1 - (1 - a) ** 2), p.lerp(para, b), M.q.scale.setScalar(.21 * min(1, u * 9) * (1 - .55 * b)), M.q.rotation.set(PI / 2 - .25, M.vira + M.gira * M.t, 0, "YXZ"); } }
	if (!voo.L?.some((M) => M.vale)) C.mostra = bolsa.moedas; if (C.pula) { C.pula = max(0, C.pula - dt * 4); $("moedas").style.transform = C.pula ? `scale(${(1 + .1 * C.pula).toFixed(3)})` : ""; } pintaContador();
}
function bolsaSalva() { const b = bolsa; return { moedas: b.moedas, sobra: b.sobra, barcos: b.barcos, varas: b.varas, vara: b.vara, cascos: b.cascos, casco: b.casco, nivel: b.nivel, infinito: b.infinito }; }
function lembraBolsa(g) {
	if (!g || typeof g !== "object") return; const b = bolsa; b.moedas = Number.isFinite(g.moedas) ? floor(min(1e12, max(0, g.moedas))) : 0, b.sobra = Number.isFinite(g.sobra) ? min(.999, max(0, g.sobra)) : 0, b.infinito = g.infinito !== false && !location.search.includes("moedas=contar");
	for (const c of ["barcos", "varas", "cascos"]) b[c] = b[c].map((_, i) => !i || g[c]?.[i] === true); for (const c of ["vara", "casco"]) b[c] = b[c + "s"][g[c]] ? g[c] : 0; for (const c in b.nivel) b.nivel[c] = Number.isInteger(g.nivel?.[c]) ? min(PRECOS[c].length, max(0, g.nivel[c])) : 0;
}
