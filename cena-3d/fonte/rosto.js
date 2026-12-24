// ======================================================== rosto: expressões do pescador
// O modelo é o de sempre. Aqui as peças do rosto são recortadas da malha da cabeça e passam a se mexer sozinhas; a boca nova está desligada (veja BOCA).
// Para usar em outra parte do jogo: sente("feliz", 2) mostra a expressão por 2 segundos. Sem ninguém pedir, humor() escolhe pelo que está acontecendo.
// olho: abertura; arco: 1 = olho fechado sorrindo, -1 = fechado dormindo; sob: altura da sobrancelha; bravo: ponta de dentro para baixo (negativo = para cima);
// larga: bigode mais largo ou mais juntinho; larg, abre, curva: boca (desligada em BOCA); dente e lingua: quanto aparece; big: bigode sobe; ponta: ponta do bigode sobe; boch: bochecha; treme: tremor; cx, cz: cabeça para a frente e para o lado
const CALMO = { olho: 1, arco: 0, sob: .006, bravo: .11, torta: 0, larg: .078, abre: .014, curva: .75, dente: 0, lingua: 0, lado: 0, big: 0, ponta: 0, boch: 1, treme: 0, cx: 0, cz: 0, larga: 1 };
const ROSTOS = {
	tranquilo: {},
	feliz: { arco: 1, sob: .035, bravo: -.1, larg: .15, abre: .125, curva: 1.1, dente: .3, lingua: .45, big: .024, ponta: .27, larga: 1.04, boch: 1.36, cx: -.07, cz: .05 },
	surpreso: { olho: 1.42, sob: .085, bravo: -.16, larg: .068, abre: .15, curva: 0, lingua: .3, big: .056, ponta: -.1, larga: .86, cx: -.1 },
	esforco: { olho: .5, sob: -.045, bravo: .42, larg: .12, abre: .062, curva: -.35, dente: .94, big: .04, ponta: .1, larga: .95, boch: 1.26, treme: .3, cx: .1 },
	concentrado: { olho: .74, sob: -.022, bravo: .24, torta: .03, larg: .05, abre: .013, curva: -.2, lado: .035, big: .012, ponta: -.07, larga: .93, cx: .06, cz: -.05 },
	decepcionado: { olho: .72, sob: .012, bravo: -.46, larg: .088, abre: .014, curva: -1.25, big: -.022, ponta: -.36, larga: .97, boch: .9, cx: .2, cz: .04 },
	frio: { olho: .6, sob: .004, bravo: -.34, larg: .105, abre: .05, curva: -.3, dente: .94, big: .018, ponta: -.12, larga: .9, boch: 1.16, treme: 1.5, cx: .14 },
	sono: { olho: .3, arco: -1, sob: .03, bravo: -.12, larg: .05, abre: .035, curva: 0, lingua: .3, big: -.014, ponta: -.2, cx: .24, cz: .1 },
	acordando: { olho: .5, sob: .02, bravo: -.16, big: -.006, ponta: -.12, cx: .04, cz: .03 },
	delicia: { arco: 1, sob: .062, bravo: -.24, big: .034, ponta: .16, larga: 1.02, boch: 1.42, cx: -.06, cz: .09 }
};
const BOCA = false; // o dono preferiu sem boca: a emoção vem do bigode, dos olhos e das sobrancelhas. Para voltar com ela, troque por true
const NOME_ROSTO = { tranquilo: "Tranquilo", feliz: "Feliz", surpreso: "Surpreso", esforco: "Esforço", concentrado: "Concentrado", decepcionado: "Decepcionado", frio: "Com frio", sono: "Com sono", delicia: "Que delícia" };
const cara = { v: { ...CALMO }, agora: "tranquilo", manual: pedido.get("rosto") in ROSTOS ? pedido.get("rosto") : null, pedido: null, ate: 0, t: 0, parado: 0, correndo: 0, subindo: 0, pesca: 0, raio: false, susto: -99, seco: true, desde: 0 };
const sente = (nome, seg = 1.5) => { cara.pedido = nome, cara.ate = cara.t + seg; };

// ---------- recorta do modelo a bola que foi desenhada em (x,y,z) com raios (a,b,c) e giro
const naBola = (x, y, z, a, b, c, rz = 0, ry = 0) => (X, Y, Z) => { X -= x, Y -= y, Z -= z; let u = cos(rz) * X + sin(rz) * Y, v = cos(rz) * Y - sin(rz) * X, w = Z; if (ry) [u, w] = [cos(ry) * X - sin(ry) * Z, sin(ry) * X + cos(ry) * Z]; return abs(Math.hypot(u / a, v / b, w / c) - 1) < .02; };
function recorta(malha, serve, pai, [px, py, pz], corrido = true) {
	const g = malha.geometry, p = g.attributes.position, usa = new Uint8Array(p.count); let ini = 0, n_ = 0, a = 0;
	for (let i = 0; i <= p.count; i++) { const ok = i < p.count && serve(p.getX(i), p.getY(i), p.getZ(i)); if (!corrido) { if (ok) usa[i] = 1, n_++; } else if (!ok) { if (i - a > n_) ini = a, n_ = i - a; a = i + 1; } }
	if (corrido) usa.fill(1, ini, ini + n_); if (n_ < 20) return null;
	const novo = new Int32Array(p.count).fill(-1), P = [], N = [], C = [], I = [], fica = [], { normal, color } = g.attributes, id = g.index.array; let k_ = 0;
	for (let i = 0; i < p.count; i++) if (usa[i]) novo[i] = k_++, P.push(p.getX(i) - px, p.getY(i) - py, p.getZ(i) - pz), N.push(normal.getX(i), normal.getY(i), normal.getZ(i)), C.push(color.getX(i), color.getY(i), color.getZ(i));
	for (let i = 0; i < id.length; i += 3) usa[id[i]] ? I.push(novo[id[i]], novo[id[i + 1]], novo[id[i + 2]]) : fica.push(id[i], id[i + 1], id[i + 2]);
	g.setIndex(fica); const q = J.grupo(pai); q.position.set(px, py, pz); q.add(new J.Mesh(geometria(P, I, { normal: [N, 3], color: [C, 3] }), J.pele.material)); return q;
}
const frenteDoRosto = (x, y) => .04 + .57 * sqrt(max(.05, 1 - (x / .62) ** 2 - (y / .595) ** 2)), frenteDaBarba = (x, y) => .249 + .395 * sqrt(max(.05, 1 - (x / .51) ** 2 - ((y + .298) / .367) ** 2));

// ---------- boca: três retalhos (fundo, dentes, língua) refeitos quando a expressão muda
const BU = 14, BV = 4;
function bocaNova(pai) {
	const P = [], N = [], C = [], I = []; for (const [k_, cor] of [[0, "#4a1d22"], [1, "#f3ead6"], [2, "#d9675c"]]) { const b = P.length / 3, c = tinta(cor).map((v) => v * .8); for (let i = 0; i <= BU; i++) for (let j = 0; j <= BV; j++) P.push(0, 0, 0), N.push(0, .1, 1), C.push(...c); for (let i = 0; i < BU; i++) for (let j = 0; j < BV; j++) { const q = b + i * (BV + 1) + j; I.push(q, q + 1, q + BV + 2, q, q + BV + 2, q + BV + 1); } }
	const m = new J.Mesh(geometria(P, I, { normal: [N, 3], color: [C, 3] }), J.pele.material); m.geometry.attributes.position.setUsage?.(35048); pai.add(m); return m;
}
function moldaBoca(m, v, t) {
	const a = m.geometry.attributes.position, A = a.array; let s = 0;
	const forma = (u) => { const cheia = sqrt(max(0, 1 - u * u)), meio = v.curva * .05 * (u * u - .45) + v.treme * .007 * sin(u * 9 + t * 31); return [meio + v.abre * .22 * cheia + .009 * cheia, meio - v.abre * .78 * cheia - .009 * cheia]; };
	for (let k_ = 0; k_ < 3; k_++) for (let i = 0; i <= BU; i++) { const u = (i / BU * 2 - 1) * [1, .9, .66][k_], [c, b] = forma(u), h = c - b, borda = 1 - (i / BU * 2 - 1) ** 2;
		const de = k_ === 1 ? c - .006 : c, ate = k_ === 0 ? b : k_ === 1 ? de - max(0, h - .012) * v.dente * (v.dente > .6 ? 1 : .6 + .4 * borda) : b + .006;
		for (let j = 0; j <= BV; j++) { const x = u * v.larg + v.lado, y = -.302 + (k_ === 2 ? entre(ate + max(0, h - .012) * v.lingua * sqrt(borda), ate, j / BV) : entre(de, ate, j / BV)); A[s++] = x, A[s++] = y, A[s++] = frenteDaBarba(x, y) + .012 + [0, .005, .003][k_]; } }
	a.needsUpdate = true;
}
function criaRosto(c) { // c = a cabeça do jogo ("fisher-head")
	const [malha, olhos, sobras] = c.children, F = c.userData.rosto = { lados: [] }; if (!malha?.isMesh || !olhos || !sobras) return c;
	recorta(malha, naBola(0, -.312, .638, .081, .055, .022), c, [0, 0, 0])?.removeFromParent(); if (BOCA) F.boca = bocaNova(c);
	for (const e of [-1, 1]) {
		const L = { e }; L.bigode = recorta(malha, naBola(e * .174, -.21, .599, .245, .116, .133, -e * .32), c, [e * .03, -.19, .6]); L.bochecha = recorta(malha, naBola(e * .34, -.083, .49, .112, .058, .048, 0, e * .48), c, [e * .34, -.083, .49]);
		L.olho = recorta(olhos.children[0], (x) => x * e > .05, c, [e * .239, 0, 0], false), L.sob = recorta(sobras.children[0], (x) => x * e > .05, c, [e * .24, .165, .548], false);
		const m = massa(3); m.tubo(Array.from({ length: 13 }, (_, i) => { const a_ = PI * (.06 + .88 * i / 12); return [-.076 * cos(a_), -.034 + .066 * sin(a_), -.012 + .022 * sin(a_)]; }), (t_) => .011 + .008 * sin(PI * t_), "#2b1a14", 8); L.arco = J.grupo(c), L.arco.add(new J.Mesh(m.geo(), J.pele.material)); F.lados.push(L);
	}
	olhos.visible = sobras.visible = false; F.ok = F.lados.every((L) => L.bigode && L.bochecha && L.olho && L.sob); return c;
}

// ---------- que cara ele faz quando ninguém pede nada
function humor(t, dt) {
	const c = cara; if (c.manual) return c.manual; if (c.pedido && t < c.ate) return c.pedido; c.pedido = null;
	if (tempo.clarao > .3 && !c.raio && t > c.susto + 14 && !(!aPe.ligado && qual)) { c.raio = true, c.susto = t; sente("surpreso", 1.3); return "surpreso"; } if (tempo.clarao < .05) c.raio = false;
	const noite = tempo.noite > .5, bom = tempo.temporal < .3 && tempo.chuva < .1 && tempo.nevoa < .4;
	if (aPe.ligado) {
		const agua = max(...molha.agua), anda_ = aPe.ritmo > .25; c.parado = anda_ ? 0 : c.parado + dt, c.correndo = aPe.corre > .6 ? c.correndo + dt : max(0, c.correndo - dt * .7), c.subindo = entre(c.subindo, anda_ ? aPe.ladeira || 0 : 0, 1 - exp(-dt * 4));
		if (agua > .08 && c.seco) { c.seco = false; sente("surpreso", 1.1); return "surpreso"; } if (agua < -.3) c.seco = true; { const h_ = cata.A ? null : humorDaVara(); if (h_) return h_; }
		if (c.subindo > (c.agora === "esforco" ? .08 : .24) || c.correndo > 6 || c.agora === "esforco" && t - c.desde < 1.3) return "esforco"; if (molha.roupa > .45) return "frio";
		if (aPe.senta?.fase === "fica") return c.parado > (noite ? 60 : 150) ? "sono" : roda(c.parado, 18) > 6 && bom ? "feliz" : "tranquilo"; // apreciando a vista
		if (c.parado > (noite ? 22 : 55)) return "sono"; if (c.parado > 5 && bom && !noite && roda(c.parado - 5, 16) < 4.5) return "feliz"; return "tranquilo";
	}
	c.parado = 0; const p = pescaria.e, e = bordo.rota || leme.dentro > .3 ? "navega" : viagem.etapa === "pesca" ? p : viagem.etapa; if (p === "puxa") return "esforco"; if (p === "mostra") return "feliz"; if (p === "morde") return "surpreso"; if (e === "lanca") return pescaria.t < CHEGADA * .5 ? "esforco" : "concentrado"; if (e === "recolhe") return "concentrado";
	if (e === "navega") { c.pesca = 0; return bom ? "feliz" : molha.roupa > .45 ? "frio" : "concentrado"; }
	c.pesca += dt; if (molha.roupa > .45) return "frio"; if (tempo.temporal > .5) return "concentrado"; if (noite && c.pesca > 30) return "sono"; const q = roda(c.pesca, 26); return q < 9 ? "concentrado" : q > 20 && bom && !noite ? "feliz" : "tranquilo";
}
const acaso = (k_) => { const x = sin(k_ * 127.1 + 11.7) * 43758.5; return x - floor(x); };
const cabecaDele = () => aPe.gente.cabeca.children[0];
function mexeRosto(t, dt, seco) {
	const c = cara, v = c.v; c.t = t; const nome = humor(t, dt); if (nome !== c.agora) c.agora = nome, c.desde = t; const alvo_ = ROSTOS[nome], l = seco ? 1 : 1 - exp(-dt * (nome === "surpreso" ? 24 : nome === "sono" ? 3 : nome === "acordando" ? 2.2 : 10)); for (const k_ in CALMO) v[k_] += ((alvo_[k_] ?? CALMO[k_]) - v[k_]) * l;
	const w = { ...v }, tr = v.treme;
	// bocejo quando está com sono, dente batendo quando está com frio
	const boc = seco ? 0 : max(rotina.boceja, rotina.sono ? 0 : max(0, -v.arco) * suave(0, .8, roda(t - c.desde, 9) - 3) * (1 - suave(2, 2.7, roda(t - c.desde, 9) - 3))); w.abre += .13 * boc, w.larg += .022 * boc, w.sob += .03 * boc, w.big += .05 * boc, w.larga -= .08 * boc; if (nome === "frio") w.abre *= .7 + .45 * abs(sin(t * 27)); 
	// olhar passeia, piscada, bigode que mexe de vez em quando
	const k_ = floor(t / 1.9), passo = suave(0, .12, t / 1.9 - k_), vivo = seco ? 0 : 1 - .6 * abs(v.arco), ox = vivo * entre(acaso(k_ - 1) - .5, acaso(k_) - .5, passo) * (acaso(k_ + 40) < .45 ? .3 : 1) * .055, oy = vivo * entre(acaso(k_ + 8) - .5, acaso(k_ + 9) - .5, passo) * .026;
	const ciclo = t + .28 * sin(t * .7), pisca = seco ? 0 : max(0, 1 - abs(roda(ciclo, 3.9) - 1.6) * 11, acaso(floor(ciclo / 3.9)) < .3 ? 1 - abs(roda(ciclo, 3.9) - 1.95) * 11 : 0), fung = seco ? 0 : max(0, 1 - abs(roda(t, 7.3) - 4) * 3) * sin(t * 26) * .05;
	const F = cabecaDele()?.userData.rosto; if (!F?.ok) return;
	const fechado = suave(.35, .75, abs(v.arco));
	for (const { e, bigode, bochecha, olho, sob, arco } of F.lados) {
		const x = e * .239 + ox, y = .037 + oy, zz = frenteDoRosto(x, y) + .007; olho.position.set(x, y, zz); const ab = max(.09, v.olho * (1 - .94 * suave(0, .7, pisca))) * (1 - fechado); olho.visible = fechado < .97; olho.scale.set(entre(1, 1.12, suave(1, 1.4, v.olho)) * (ab < .3 ? 1.12 : 1), max(.02, ab), 1);
		arco.visible = fechado > .03; arco.position.set(x, .03 + (v.arco < 0 ? -.012 : 0), frenteDoRosto(x, .04) + .012); arco.scale.set(1, v.arco < 0 ? -.62 : 1, 1).multiplyScalar(max(.01, fechado)); arco.rotation.y = e * .32;
		const sy = w.sob + (e > 0 ? w.torta : -w.torta * .4) + .02 * max(0, v.olho - 1) - pisca * .008; sob.position.set(e * (.24 - .02 * abs(w.bravo)), .165 + sy, frenteDoRosto(e * .24, .165 + sy) + .015); sob.rotation.z = e * w.bravo;
		bigode.position.y = -.19 + w.big + .006 * sin(t * 1.7) * vivo + min(1, rotina.mastiga * 3) * .016 * sin(t * 15), bigode.rotation.z = e * (w.ponta + fung + tr * .03 * sin(t * 34 + e)), bigode.scale.x = w.larga;
		bochecha.scale.set(w.boch, w.boch * entre(1, 1.12, max(0, v.arco)), w.boch), bochecha.position.y = -.083 + (w.boch - 1) * .11;
	}
	if (F.boca) moldaBoca(F.boca, w, t);
	{ const g = aPe.gente; g.cabeca.rotation.x += v.cx, g.cabeca.rotation.z += v.cz + tr * .012 * sin(t * 33), g.tronco.rotation.z += tr * .008 * sin(t * 29); if (!seco && v.arco < -.5) g.cabeca.rotation.x += .1 * max(0, sin(t * .9)); }
}

// ---------- painel de teste: escolhe a expressão e traz a câmera para a frente dele
function painelRosto() {
	$("rostos").innerHTML = Object.entries({ "": "Automático", ...NOME_ROSTO }).map(([k_, v]) => `<button type="button" data-rosto="${k_}">${v}</button>`).join("");
	const marca_ = () => { for (const b of $("rostos").children) b.setAttribute("aria-pressed", (b.dataset.rosto || null) === cara.manual); }; $("rostos").onclick = (e) => { const b = e.target.closest("button"); if (b) cara.manual = b.dataset.rosto || null, marca_(); }; $("bRosto").onclick = () => { abre("rosto"); if (!$("rosto").hidden) retrata(); }; marca_();
}
function retrata() { if (aPe.ligado) aPe.az = volteia(aPe.giro + .3), aPe.el = .06; else liga(false), Object.assign(quer, { az: Math.round(quer.az / (2 * PI)) * 2 * PI + .62, el: .09, dist: 8.5 }); }
