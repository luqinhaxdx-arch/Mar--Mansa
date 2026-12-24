// ======================================================== rotina: as pequenas coisas do dia. Café, fruta, cama, guarda-roupa, armário e a cadeira de praia
// Nada disto dá vantagem no jogo: é para viver com calma. Não há botão novo: tudo sai pela ação da tela (A no controle, E no teclado) ou pela mochila.
// Medidas: pontos da casa nas medidas da ilha; pose das mãos em metros do pescador, no espaço do tronco (+x = esquerda dele, +z = frente).
const GOLES = { caneca: 6, maca: 4, banana: 3 }, CORES_CANECA = ["#c8413b", "#f3ead6", "#4a9aa8"], FERVE = 7, DOSES = 1; // um bule, uma caneca: quer mais, passa outro
const NOME_ITEM = { caneca: ["Tomar um gole", "Café na mão"], maca: ["Morder a maçã", "Maçã"], banana: ["Morder a banana", "Banana"] };
// item: o que está na mão; barco: o que ele deixou no barco. { tipo, resta, cor }; caneca com resta 0 está vazia
const rotina = { item: null, barco: null, A: null, g: 0, chao: null, gole: 0, some: 0, quieto: 0, vez: 0, doses: 0, ferve: 0, nivel: null, mastiga: 0, roupa: 0, deita: 0, sono: null, porta: 0, torce: 0, botao: 0, cadeira: { tem: false, g: null, A: null, M: null, muda: [] }, x: null, xb: null };

// ---------- modelos
const bule = (m) => { m.torno([[.001, 0], [.15, 0], [.18, .03], [.19, .09], [.16, .2], [.06, .26], [.001, .265]], TOM.vermelho, 18), m.em(0, .27, 0, () => m.bola(.026, .026, .026, TOM.escura, { n: 6 })), m.tubo([[.15, .1, 0], [.24, .16, 0], [.29, .26, 0]], (t) => .032 - .014 * t, TOM.vermelho, 8), m.tubo([[-.13, .22, 0], [-.1, .36, 0], [0, .41, 0], [.1, .36, 0], [.13, .22, 0]], .014, TOM.ferro, 6), m.vara([-.05, .41, 0], [.05, .41, 0], .024, TOM.madeiras[1], 7); };
function maca(m, n_) { // n_ = quantas mordidas já levou
	const D = [[.75, .15, .65], [-.7, .1, .7], [.5, -.1, -.85]].slice(0, n_).map((d) => { const l = Math.hypot(...d); return d.map((v) => v / l); }), fundo = (d) => D.reduce((a, e) => max(a, suave(.74, .9, d[0] * e[0] + d[1] * e[1] + d[2] * e[2])), 0);
	m.bola(.074, .07, .074, n_ ? "#f6e6b8" : "#c8372f", { n: 14, q: 0, onde: (d) => 1 - .16 * max(0, d[1]) ** 8 - .36 * fundo(d) - (n_ ? .02 : 0) }); if (n_) m.bola(.074, .07, .074, "#c8372f", { n: 14, q: 0, onde: (d) => (1 - .16 * max(0, d[1]) ** 8) * (fundo(d) > .3 ? .3 : 1) });
	m.vara([0, .055, 0], [.012, .098, 0], .006, TOM.escura, 5), m.em(.032, .09, 0, () => m.bola(.03, .006, .014, "#6fa35a", { n: 5, q: 0 }), { rz: .4 });
}
function banana(m, n_) { // em pé, curva para a frente; a casca aberta cai em volta
	const c = (u) => [0, -.1 + .23 * u, -.035 * sin(PI * u)], ate = [1, .74, .5][n_], F = (de, a, r, cor_) => m.tubo(Array.from({ length: 9 }, (_, i) => c(entre(de, a, i / 8))), r, cor_, 8, { q: 0 });
	F(0, .4, (t) => .012 + .024 * sin(PI * min(1, .12 + t * .5)), "#f2c63d"), F(.36, ate, (t) => .031 * (n_ ? 1 : sqrt(1 - .95 * t ** 6)), "#ffe9b0"), m.em(0, -.105, 0, () => m.bola(.012, .016, .012, "#6b4a2a", { n: 5, q: 0 }));
	m.em(0, c(ate)[1], c(ate)[2], () => n_ ? m.pano((u, v) => { const a = u * 2 * PI, b = suave(0, .22, v), e = v < .22 ? 1 - .1 * b : .9 * (1 - (v - .22) / .78); return [cos(a) * .031 * e, -.006 + b * (.012 + .008 * cos(a - .6) * e + .003 * sin(a * 5) * e - .011 * (1 - e * e)), sin(a) * .031 * e]; }, 20, 9, (u, v) => v > .8 ? "#e3c680" : v > .25 ? "#fbe0a0" : "#ffe9b0") : m.bola(.0085, .007, .0085, "#8a6a3a", { n: 6, q: 0 }), { rx: Math.atan2(-.035 * PI * cos(PI * ate), .23) }); // a mordida fecha a ponta, com a marca dos dentes
	for (let i = 0; i < 3; i++) m.em(0, c(.4)[1], c(.4)[2], () => m.pano((u, v) => [(u - .5) * .05 * (1 - v * .7), .012 + .035 * sin(v * 2.6) - .1 * v * v, .028 + .062 * v], 2, 6, (u, v) => u > .3 && u < .7 && v > .1 ? "#f7dc7a" : "#efc23a"), { ry: i * 2.09 + .5 });
}
const cacho = (m) => { for (let i = 0; i < 5; i++) m.em((i - 2) * .034, .03, 0, () => m.tubo(Array.from({ length: 8 }, (_, j) => { const u = j / 7; return [(i - 2) * .02 * u, .085 - .1 * sin(PI * (.12 + .8 * u)) + .035 * u, -.1 + .24 * u]; }), (t) => .008 + .021 * sin(PI * min(1, .1 + t * .9)) ** .6, i % 2 ? "#f2c63d" : "#eebb34", 7, { q: 0 })); m.em(0, .1, -.1, () => m.bola(.045, .022, .022, "#8a6a34", { n: 6 })); };
// cadeira de praia: dois pares de pés em X, lona listrada e braços de madeira. Assento na altura certa dele
function cadeiraDePraia(m) {
	const W = .3, H = k(ASSENTO) + .015, lona = (u) => floor(u * 6 + .01) % 2 ? TOM.cal : TOM.porta; for (const s of [-1, 1]) { m.vara([s * W, 0, .3], [s * W, .56, -.2], .02, TOM.madeiras[0], 7), m.vara([s * (W - .045), 0, -.3], [s * (W - .045), H + .02, .27], .02, TOM.madeiras[1], 7), m.vara([s * W, H - .06, -.2], [s * W, 1.12, -.46], .02, TOM.madeiras[0], 7), m.em(s * W, .575, .02, () => m.bloco(.075, .028, .52, TOM.madeiras[0], .012)), m.vara([s * W, H, .24], [s * W, .565, .22], .016, TOM.madeiras[1], 6), m.em(s * (W + .005), .27, .045, () => m.bola(.022, .022, .022, TOM.latao, { n: 6 })), m.em(s * W, 1.13, -.462, () => m.bola(.03, .03, .03, TOM.latao, { n: 6 })); }
	for (const [y, z, w] of [[H + .02, .27, W], [H - .05, -.2, W], [1.09, -.45, W], [.06, .25, W], [.06, -.24, W - .045]]) m.vara([-w, y, z], [w, y, z], .017, TOM.madeiras[2], 6);
	m.pano((u, v) => [(u - .5) * (2 * W - .06), H + .02 - .055 * v - .05 * sin(PI * v), .27 - .47 * v], 12, 6, (u) => lona(u)), m.pano((u, v) => [(u - .5) * (2 * W - .06), H - .04 + (1.09 - H + .04) * v, -.2 - .25 * v - .035 * sin(PI * v)], 12, 6, (u) => lona(u)), m.em(0, 1.0, -.4, () => fofo(m, .4, .13, .07, TOM.vermelho, { p: 4, n: 9 }), { rx: -.34 });
}
const cadeiraFechada = (m) => { const lona = (u) => floor(u * 6 + .01) % 2 ? TOM.cal : TOM.porta; for (const s of [-1, 1]) m.vara([s * .19, 0, 0], [s * .19, 1.12, 0], .02, TOM.madeiras[0], 7), m.vara([s * .155, .03, .045], [s * .155, .84, .045], .018, TOM.madeiras[1], 7), m.em(s * .19, 1.13, 0, () => m.bola(.028, .028, .028, TOM.latao, { n: 6 })); for (const y of [.08, .5, 1.08]) m.vara([-.19, y, 0], [.19, y, 0], .016, TOM.madeiras[2], 6); m.pano((u, v) => [(u - .5) * .35, .12 + v * .94, .022 + .02 * sin(PI * v) + .008 * sin(v * 20)], 12, 9, (u) => lona(u)); };

// vaporzinho do café: um retalho que sempre olha para a câmera
const vapor = (tam) => { const uSobe = { value: 0 }, q = poe(quadrado, material(`varying vec2 vU; uniform vec3 uTam; void main(){ vU=uv; vec4 p=modelMatrix*vec4(0.,0.,0.,1.); vec3 f=uCam-p.xyz; vec3 l=normalize(vec3(f.z,0.,-f.x)); p.xyz+=l*uv.x*uTam.x+vec3(0.,(uv.y*.5+.5)*uTam.y,0.); gl_Position=projectionMatrix*viewMatrix*p; }`,
	`varying vec2 vU; uniform float uSobe; void main(){ float y=vU.y*.5+.5, a=0.; for(int i=0;i<2;i++){ float f=float(i), x=vU.x+(f-.5)*.45*(1.-y*.4)+.3*y*sin(y*5.5-uT*1.7+f*2.4); a+=smoothstep(.34+.16*y,.0,abs(x))*(.45+.55*ruido(vec2(x*1.6+f*7.,y*3.2-uT*1.25))); } a*=smoothstep(0.,.14,y)*pow(1.-y,1.25)*uSobe*.5; if(a<.004) discard; gl_FragColor=vec4(mix(vec3(1.,.985,.95),vec3(.62,.7,.84),uEscuro*.75),a);${FIM}}`, { depthWrite: false }, { uSobe, uTam: { value: V3(...tam) } }), 6.6, J.grupo()); q.sobe = uSobe; return q; };
function criaItem() { // um jogo de peças: três canecas, café, maçã e banana em cada mordida
	const g = J.grupo(), nova = (faz, i) => { const m = massa(300 + i); faz(m); const q = solta(g, m); q.visible = false; return q; }, X = { g, caneca: CORES_CANECA.map((c, i) => nova((m) => caneca(m, c), i)), maca: [0, 1, 2, 3].map((n_) => nova((m) => maca(m, n_), 5 + n_)), banana: [0, 1, 2].map((n_) => nova((m) => banana(m, n_), 10 + n_)) };
	X.cafe = nova((m) => m.torno([[.001, .001], [.066, 0]], "#4b2715", 14), 14), X.vapor = vapor([.085, .5, 0]), g.add(X.vapor), g.visible = false; return X;
}
function mostraItem(X, I) {
	X.g.visible = !!I; if (!I) return; for (const c in GOLES) X[c].forEach((q, i) => { q.visible = I.tipo === c && i === (c === "caneca" ? I.cor : min(X[c].length - 1, GOLES[c] - I.resta)); });
	const cheio = I.tipo !== "caneca" ? 0 : rotina.nivel !== null && X === rotina.x ? rotina.nivel : I.resta / GOLES.caneca; X.cafe.visible = cheio > .01, X.cafe.position.y = .03 + .078 * cheio; X.vapor.visible = cheio > .01, X.vapor.position.y = X.cafe.position.y + .01, X.vapor.sobe.value += ((cheio > .01 ? .55 + .45 * cheio : 0) - X.vapor.sobe.value) * .06;
}

// ---------- o que fica na casa e muda: canecas dos ganchos, bule, chama, portas do guarda-roupa e a cadeira escondida
// alturas: o ombro dele fica em .79 e o braço alcança .37; o que ele pega fica entre .5 e 1.05, senão o braço estica
const BULE = .8, FOGAO = [3.23, .705, -.32], BOTAO = [3.09, .525, -.095], GANCHOS = [2.06, 1.08, 3.95], ROUPEIRO = [-1.36, -4.54], CANTO = [-.31, -4.52];
function coisasDaCasa() { // devolve as peças que o mapa de andar precisa conhecer
	const G = lar.regiao?.modelo ?? lar.cena.children[0], nova = (sem, faz) => { const m = massa(sem); faz(m); const q = poe(m.geo(), peleLar, 2.12, G); q.layers.enable(3), q.layers.enable(5); return Object.assign(q, { massa: m }); }, [bx, by, bz] = FOGAO, C = lar.coisas = {};
	C.canecas = CORES_CANECA.map((c, i) => nova(310 + i, (m) => m.em(GANCHOS[0], GANCHOS[1], GANCHOS[2], () => m.em((i - 1) * .3 - .06, -.18, .085, () => caneca(m, c)), { ry: PI / 2 })));
	C.bule = nova(314, (m) => m.em(bx, by, bz, () => bule(m), { s: BULE })); C.vapor = vapor([.2, 1.25, 0]), G.add(C.vapor), C.vapor.position.set(bx + .2 * BULE, by + .24 * BULE, bz);
	C.uFogo = { value: 0 }, C.fogo = J.grupo(G), C.fogo.position.set(bx, .658, bz); C.halo = poe(geometria([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], [0, 2, 1, 0, 3, 2]), material(`varying vec2 vU; void main(){ vU=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, `varying vec2 vU; uniform float uFogo; void main(){ float r=length(vU), k=pow(max(0.,1.-r),1.6)*uFogo*(.85+.15*sin(uT*13.)*sin(uT*7.3)); if(k<.004) discard; gl_FragColor=vec4(mix(vec3(1.,.42,.1),vec3(.3,.55,1.),smoothstep(.5,.2,r))*k*.75,k);${FIM}}`, { depthWrite: false, blending: 2 }, { uFogo: C.uFogo }), 6.5, C.fogo), C.halo.scale.setScalar(.42), C.halo.position.y = .004;
	{ const P = [], I = []; for (let i = 0; i < 18; i++) for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(i / 18, x, y); if (y && x < 0) { const q = i * 4; I.push(q, q + 1, q + 2, q, q + 2, q + 3); } }
		C.chamas = poe(geometria(P, I), material(`varying vec3 vU; uniform float uFogo; void main(){ float id=position.x, a=id*6.28318, n0=ruido(vec2(id*37.,uT*4.6)), sobe=clamp(uFogo*1.7-id*.7,0.,1.), h=(.045+.035*n0)*sobe*(1.+.5*smoothstep(1.,1.4,uFogo)); vec2 d=vec2(sin(a),cos(a)); vec3 p=vec3(d*(.118+position.z*(.045+.02*n0)),0.).xzy; p.y=position.z*h; p.xz+=vec2(d.y,-d.x)*position.y*.024+d.yx*vec2(1.,-1.)*position.z*(n0-.5)*.03; vU=vec3(position.yz,id); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
			`varying vec3 vU; uniform float uFogo; void main(){ float y=vU.y, x=abs(vU.x), l=(1.-y)*(.35+1.5*sqrt(max(0.,y+.12))), k=smoothstep(l,l-.28,x)*smoothstep(0.,.12,uFogo); if(k<.03) discard; vec3 c=mix(vec3(.12,.36,1.),vec3(.35,.75,1.),smoothstep(.0,.3,y)); c=mix(c,vec3(1.,.62,.16),smoothstep(.3,.62,y+.18*(1.-x))); c=mix(c,vec3(1.,.93,.6),smoothstep(.55,.0,x)*smoothstep(.2,.45,y)*(1.-smoothstep(.55,.85,y))); gl_FragColor=vec4(c*1.15,k*.95);${FIM}}`, { depthWrite: false, side: 2 }, { uFogo: C.uFogo }), 6.55, C.fogo); C.chamas.frustumCulled = C.halo.frustumCulled = false; }
	C.botao = nova(323, (m) => m.em(BOTAO[0], BOTAO[1], BOTAO[2], () => botaoDoFogao(m), { rx: PI / 2 })), C.botao.matrixAutoUpdate = false; criaEspelho(G);
	C.portas = [-1, 1].map((s) => { const q = nova(316 + s, (m) => m.baixa(.84, () => m.em(ROUPEIRO[0] + s * .37, 1.08, ROUPEIRO[1] + .315, () => portaDoRoupeiro(m, s)))); q.matrixAutoUpdate = false, q.s = s; return q; });
	C.cadeira = nova(319, (m) => m.em(CANTO[0], .02, CANTO[1], () => cadeiraFechada(m), { ry: .1, rx: -.16 })); { const g = C.mao = J.grupo(G), m = massa(320); m.em(0, 0, 0, () => bule(m), { s: BULE }), solta(g, m), g.visible = false; const f = massa(321); f.torno([[.011, 0], [.008, -1]], "#5a2f18", 7), C.fio = solta(G, f), C.fio.visible = false; } rotina.x ??= criaItem(), arrumaCasa();
	return C.portas.map((q) => [q.massa.P, q.massa.I]);
}
const botaoDoFogao = (m) => { m.torno([[.036, 0], [.034, .02], [.001, .024]], TOM.vermelho2, 10), m.em(0, .026, 0, () => m.bloco(.01, .008, .06, TOM.cal, .002)); };
function viraBotao(dt) { const C = lar.coisas, A = rotina.A, alvo_ = rotina.ferve > 0 || A?.faz === "acende" && A.t > .5 ? 1 : 0; if (rotina.botao === alvo_ && C.girou === alvo_) return; rotina.botao = dt ? rotina.botao + limita(alvo_ - rotina.botao, dt * 3.4) : alvo_, C.girou = rotina.botao; const w = -suave(0, 1, rotina.botao) * 1.9, c = cos(w), s = sin(w), [x, y] = BOTAO; C.botao.matrix.set(c, -s, 0, x - c * x + s * y, s, c, 0, y - s * x - c * y, 0, 0, 1, 0, 0, 0, 0, 1), C.botao.matrixWorldNeedsUpdate = true; }
const usada = (i) => [rotina.item, rotina.barco].some((I) => I?.tipo === "caneca" && I.cor === i), canecaLivre = () => [0, 1, 2].find((i) => !usada(i));
function arrumaCasa() { const C = lar.coisas; if (!C) return; C.canecas.forEach((q, i) => { q.visible = !usada(i); }), C.cadeira.visible = !rotina.cadeira.tem; }
function mexePortas(dt) { // as duas folhas do guarda-roupa giram na dobradiça; a geometria está no lugar da casa, por isso a matriz é feita à mão
	const C = lar.coisas, quer_ = $("roupas").hidden ? 0 : 1; if (!C || rotina.porta === quer_ && C.porta === quer_) return; rotina.porta = dt ? rotina.porta + limita(quer_ - rotina.porta, dt * 2.2) : quer_, C.porta = rotina.porta; const w = suave(0, 1, rotina.porta) * 1.95;
	for (const q of C.portas) { const a = q.s * w, c = cos(a), s = sin(a), x = ROUPEIRO[0] + q.s * .72, z = ROUPEIRO[1] + .3; q.matrix.set(c, 0, s, x - c * x - s * z, 0, 1, 0, 0, -s, 0, c, z + s * x - c * z, 0, 0, 0, 1), q.matrixWorldNeedsUpdate = true; }
}

// ---------- lugares da casa que aceitam a ação da tela
const vazia = () => rotina.item?.tipo === "caneca" && !rotina.item.resta;
const PONTOS = [ // onde fica, até que distância chama e o que diz (nada = não aparece)
	{ id: "gancho", marca: [2.1, 1.1, 3.95], em: [2.18, .96, 3.95], r: .98, diz: () => vazia() ? "Guardar a caneca" : !rotina.item && canecaLivre() !== undefined ? "Pegar uma caneca" : null },
	{ id: "fogao", marca: [3.23, 1.16, -.32], em: [3.23, .9, -.32], r: 1.02, diz: () => rotina.ferve > 0 ? null : rotina.doses ? vazia() ? "Servir o café" : rotina.item ? null : "Servir o café" : rotina.item && !vazia() ? null : "Fazer café" },
	{ id: "maca", marca: [6.1, 1.04, 1.2], em: [6.0, .88, 1.2], r: .95, diz: () => rotina.item ? null : "Pegar uma maçã" }, { id: "banana", marca: [3.62, .92, 3.2], em: [3.55, .74, 3.2], r: .85, diz: () => rotina.item ? null : "Pegar uma banana" },
	{ id: "armario", marca: [5.85, 1.18, -.3], em: [5.85, 1.05, -.42], r: .95, diz: () => "Abrir o armário" }, { id: "roupas", marca: [-1.36, 1.1, -4.2], em: [-1.36, 1, -4.3], r: .95, diz: () => "Abrir o guarda-roupa" },
	{ id: "cama", marca: [-4.6, .98, -3.5], em: [-4.55, .7, -3.5], r: .95, diz: () => "Dormir" }, { id: "cadeira", marca: [CANTO[0], .95, CANTO[1]], em: [CANTO[0], .6, CANTO[1]], r: .92, diz: () => rotina.cadeira.tem ? null : "Pegar a cadeira" }
];
function pontoPerto() {
	if (!lar.dentro || aPe.ar || aPe.senta || rotina.A || rotina.sono || painelAberto() || varaOcupa()) return null; let bom = null, md = 9;
	for (const P of PONTOS) { const dx = P.em[0] - aPe.x, dz = P.em[2] - aPe.z, d = Math.hypot(dx, dz); if (d > P.r || abs(volteia(Math.atan2(dx, dz) - aPe.giro)) > 1.35) continue; const txt = P.diz(); if (txt && d < md) md = d, bom = { ponto: P, d, txt }; } return bom;
}
function usaPonto(P) {
	const id = P.ponto.id, R = rotina; if (vara.estado === "segura") muda("guarda");
	if (id === "roupas") return R.vira = aPe.az, abre("roupas"), focaMenu(); if (id === "armario") return R.olha = P.ponto.em, abre("armario"), focaMenu();
	if (id === "cama") return deitaPerto(); if (id === "fogao" && R.doses && !vazia()) return recado("Pegue uma caneca nos ganchos primeiro");
	const faz = id === "fogao" ? R.doses ? "servir" : "acende" : id === "gancho" && R.item ? "devolve" : id; R.A = { faz, t: 0, em: V3(...(faz === "acende" ? [BOTAO[0], BOTAO[1], BOTAO[2] + .07] : faz === "servir" ? [FOGAO[0], FOGAO[1] + .41 * BULE, FOGAO[2]] : P.ponto.em)), mao: faz === "acende" || faz === "servir" ? 1 : 0, fim: faz === "servir" ? 3.75 : faz === "acende" ? 1.6 : 1.15, faz_: faz === "acende" ? .86 : .54 }, corpo.gesto = null;
}
// no lugar do andar, enquanto a mão trabalha
function rotinando(c, dt) { const A = rotina.A; aPe.querPular = 0; if (A.t < .3 && Math.hypot(c.x, c.y) > .6) { rotina.A = null; return; } const a = Math.atan2(A.em.x - aPe.x, A.em.z - aPe.z), f = A.t < .5 ? limita(max(0, Math.hypot(A.em.x - aPe.x, A.em.z - aPe.z) - .3) * 4, .8) : 0; caminha(sin(a) * f, cos(a) * f, false, dt); /* dá o passo que falta para alcançar */ aPe.giro = volteia(aPe.giro + limita(volteia(a - aPe.giro) * (1 - exp(-dt * 11)), dt * 9)); }
const novoItem = (tipo, cor = 0) => ({ tipo, resta: tipo === "caneca" ? 0 : GOLES[tipo], cor });
function aconteceu(faz) { // a mão chegou lá
	const R = rotina; if (faz === "gancho") R.item = novoItem("caneca", canecaLivre()); else if (faz === "devolve") R.item = null; else if (faz === "maca" || faz === "banana") R.item = novoItem(faz); else if (faz === "acende") R.ferve = FERVE, recado("Passando o café…"); else if (faz === "cadeira") R.cadeira.tem = true, sente("feliz", 2.6), recado("Você achou a cadeira de praia! Ela está na mochila"), mostraMochila();
	if (R.item && faz !== "acende") R.g = 1, R.gole = R.some = 0, R.quieto = 0, R.nivel = null; arrumaCasa(), GUARDA.falta = min(GUARDA.falta, .5);
}

// ---------- tomar e morder
// onde fica a boca, no espaço da cabeça (embaixo do bigode), e que ponto da peça encosta nela
const NA_BOCA = [.015, -.255, .545], tocaBoca = (Y) => Y.tipo === "caneca" ? V3(0, .118, -.07) : Y.tipo === "maca" ? V3(0, .01, -.055) : V3(0, -.105 + .23 * rotina.ponta, -.03);
const DURA_GOLE = { caneca: 2.3, maca: 1.5, banana: 1.5 }, seguraItem = () => aPe.ligado ? rotina.item ? rotina.g * (rotina.chao ? 0 : 1) : 0 : 0;
const LARGA_ITEM = new Set(["fisga", "briga", "puxa", "mostra", "sacola"]); // nessas horas ele precisa das duas mãos: o café espera no chão
function podeGole() {
	const R = rotina, I = aPe.ligado ? R.item : R.barco; if (!I?.resta || R.gole || R.some || R.A || R.sono || bordo.fase || bordo.rota) return null;
	if (aPe.ligado) { if (R.chao || aPe.ar || cata.A || varaOcupa() && vara.estado !== "espera" || aPe.senta && aPe.senta.fase !== "fica") return null; } else if (leme.dentro > .02 || !(pescaria.e === "espera" || pescaria.e === "livre" && leme.parado > .4)) return null;
	return { gole: true, d: 9, txt: NOME_ITEM[I.tipo][0] };
}
function daGole() { if (podeGole()) rotina.gole = 1e-4, rotina.quieto = 0; }
const LUGAR_BARCO = [[-1.23, 1.655, -.16], [2.58, 1.469, -.06], [3.06, 1.4076, -.05]]; // onde a caneca descansa, atrás dele, nas medidas do desenho do barco: na tampa da caixa térmica ou no fundo do banquinho
function descansoNoBarco() { const e = B.tam / ESCALA; return V3(...LUGAR_BARCO[qual]).multiplyScalar(e); }
const TORCE = [1.4, 1.05, 1.05]; // quanto ele gira o tronco para alcançar
function itemProBarco() { const R = rotina; if (!R.item) return; if (R.item.resta || R.item.tipo !== "caneca") R.barco = R.item, R.g = 0; R.item = null, R.gole = R.some = 0, R.chao = null, arrumaCasa(); } // pisou no barco: o café já aparece no lugar dele
function mexeRotina(t, dt) {
	const R = rotina, G = aPe.gente, V = vara, noBarco_ = !aPe.ligado, A = R.A; mexeSono(t, dt); if (lar.dentro) mexeFogao(t, dt); R.x ??= criaItem(), R.xb ??= criaItem(); const I = noBarco_ ? R.barco : R.item, X = noBarco_ ? R.xb : R.x, br = G.bracos[0]; let w1 = 0;
	if (A) { // inclina e estica o braço até a coisa
		const antes_ = A.t; A.t += dt; const vai = A.faz === "acende" ? suave(.05, .48, A.t) * (1 - suave(1, 1.5, A.t)) : A.faz === "servir" ? max(suave(0, .5, A.t) * (1 - suave(.55, 1.05, A.t)), suave(2.65, 3.15, A.t) * (1 - suave(3.25, 3.7, A.t))) : suave(.05, .5, A.t) * (1 - suave(.62, 1.1, A.t)), d = Math.hypot(A.em.x - aPe.x, A.em.z - aPe.z) * ESCALA; w1 = vai; G.tronco.rotation.x += vai * limita(max(0, d - .72) * .85, .5), G.cabeca.rotation.x -= vai * .12;
		if (antes_ < A.faz_ && A.t >= A.faz_) A.faz === "servir" ? 0 : aconteceu(A.faz); if (A.t >= A.fim) { if (A.faz === "servir") R.nivel = null; R.A = null; }
	}
	const Y = noBarco_ ? R.barco : R.item; mostraItem(X, Y); if (!noBarco_) { mostraItem(R.xb, R.barco); if (R.barco) { if (conves.parent !== barco.boat) barco.boat.add(conves); if (R.xb.g.parent !== conves) conves.add(R.xb.g); R.xb.g.position.copy(descansoNoBarco()), R.xb.g.rotation.set(0, PI / 2, 0), R.xb.g.scale.setScalar(R.barco.tipo === "caneca" ? .92 : 1.12); if (R.barco.tipo !== "caneca") R.xb.g.position.y += k(.13); } } R.torce = 0; if (noBarco_) R.x.g.visible = false;
	G.raiz.updateWorldMatrix(true, true); const noTronco = (p) => G.tronco.worldToLocal((G.raiz.parent || cena).localToWorld(p.clone())); if (A?.faz === "servir") sirva(t, A, noTronco); if (A?.faz === "acende") levaMao(G.bracos[1], noTronco(A.em), V3(-1, -.5, -.5), w1, .34);
	if (!Y) { R.g = 0, R.chao = null, R.gole = R.some = 0; if (A && !A.mao) levaMao(br, noTronco(A.em), V3(1, -.5, -.5), w1, .32); return; }
	const c = Y.tipo === "caneca", anda_ = sin(aPe.passo * 2) * aPe.ritmo; let mao = V3(.42, c ? .56 : .66, c ? .47 : .5), w = 1, u = R.gole, leva = 0; mao.y += .02 * anda_ + .008 * sin(t * 1.7);
	// no chão, na mão ou descansando no barco
	const larga = aPe.ligado && LARGA_ITEM.has(V.estado); if (larga && !R.chao) { const s = sin(aPe.giro), q = cos(aPe.giro), l = k(aPe.senta ? .95 : .66), f = k(.18), x = aPe.x + q * l + s * f, z = aPe.z - s * l + q * f; R.chao = V3(x, aPe.mapa.alturaEm(x, z) + (c ? .01 : .07), z), R.gole = u = 0; } if (R.chao && !larga && V.estado !== "recolhe") R.volta = true, R.chao = null; if (dt) R.g += ((R.chao || noBarco_ && !u ? 0 : 1) - R.g) * (1 - exp(-dt * (R.chao ? 16 : 9)));
	if (u) { // um gole ou uma mordida
		const T = DURA_GOLE[Y.tipo], a = noBarco_ ? 1 : 0, vo = a + T, antes_ = u; R.gole = u += dt; const p = u - a; leva = suave(0, .55, p) * (1 - suave(T - .6, T, p)); if (noBarco_) { /* vira o corpo para trás, pega, toma e devolve */ w = suave(0, .5, u) * (1 - suave(vo + .5, vo + 1.05, u)), R.g = suave(.6, .72, u) * (1 - suave(vo + .32, vo + .44, u)), R.torce = suave(0, .56, u) * (1 - suave(.74, 1.25, u)) + suave(vo - .3, vo + .28, u) * (1 - suave(vo + .5, vo + 1.05, u)); mao = noTronco(descansoNoBarco().add(V3(0, k(c ? .12 : .1), -k(.1)))).lerp(mao, suave(.74, 1.25, u) * (1 - suave(vo - .3, vo + .28, u))); { const v_ = suave(.74, 1.25, u) * (1 - suave(vo - .3, vo + .28, u)), b_ = sin(v_ * PI); mao.x += (qual ? .1 : .3) * b_, mao.y -= .05 * b_; } /* a mão dá a volta por fora do ombro */ if (pescaria.e !== "espera" && pescaria.e !== "livre" && p > .55 && p < T - .6) R.gole = vo - .59; }
		const meio = a + (c ? 1.05 : .62); if (antes_ < meio && u >= meio) { Y.resta--, R.mastiga = c ? 0 : 1.3, sente(c ? "delicia" : "feliz", c ? 2.1 : 1.5), GUARDA.falta = min(GUARDA.falta, .5); } if (u >= T + a + (noBarco_ ? 1.1 : 0)) { R.gole = 0; if (!Y.resta && (!c || noBarco_ || !lar.dentro)) R.some = 1e-4; }
	} else { // quieto, ele toma sozinho de vez em quando
		const pode = !noBarco_ || pescaria.e === "espera" && pescaria.t > .5 && pescaria.dur - pescaria.t > 2.4, quieto_ = noBarco_ ? pescaria.e !== "livre" && leme.dentro < .02 : aPe.senta ? aPe.senta.quieto > 3 : V.estado === "espera" || corpo.parado > 5; R.quieto = quieto_ ? R.quieto + dt : noBarco_ && leme.v < 1 ? R.quieto : 0; /* no barco a conta continua de um peixe para o outro */ if (pode && R.quieto > (noBarco_ ? 14 : 6) + 6 * acaso(R.vez)) R.vez++, daGole(), R.quieto = 0;
	}
	if (noBarco_ && !u) w = R.g; if (R.chao) w = R.g; R.mastiga = max(0, R.mastiga - dt);
	if (A?.faz === "servir") mao.lerp(V3(.27, .4, .6), suave(.6, 1.1, A.t) * (1 - suave(2.6, 3.1, A.t))); else if (A && !A.mao) mao.lerp(noTronco(A.em), w1);
	mao.lerp(c ? V3(.2, 1.0, .72) : V3(.13, .94, .8), leva); if (leva) G.cabeca.rotation.x -= (c ? .1 : -.05) * leva; let some = 0;
	if (R.some) { R.some += dt; some = suave(0, .5, R.some); mao.lerp(V3(.26, .42, .4), some); if (R.some > .6) { noBarco_ ? R.barco = null : R.item = null, R.some = 0, arrumaCasa(), GUARDA.falta = min(GUARDA.falta, .5); return mostraItem(X, null); } }
	levaMao(br, mao, V3(1, -.55, -.35), w, .26);
	// a peça acompanha a mão, sempre em pé, e só se inclina no gole
	G.raiz.updateWorldMatrix(true, true); const pai = G.raiz.parent; if (!pai) return; if (X.g.parent !== pai) pai.add(X.g); const esc = G.raiz.scale.x, m = pai.worldToLocal(br[1].localToWorld(V3(0, -.36, .13))), incl = c ? -(.1 + (.3 + .5 * (1 - Y.resta / GOLES.caneca)) * leva) : -.5 * leva, q = giroDe(incl, 0, c ? .03 * anda_ : -.1).premultiply(G.raiz.quaternion), off = (c ? V3(-.157, -.12, .0) : V3(-.03, .12, .06)).multiplyScalar(esc).applyQuaternion(q);
	{ const p = [.5, .74, 1][min(2, max(0, Y.resta - 1))]; R.ponta = leva > .001 && R.ponta ? entre(R.ponta, p, 1 - exp(-dt * 5)) : p; } // depois da mordida a banana sobe devagar, sem pulo
	let naBoca_ = null; if (leva > .001) { const no = (p) => G.tronco.worldToLocal(pai.localToWorld(p.clone())); // a mão mira a boca, para onde a cabeça estiver virada
		naBoca_ = pai.worldToLocal(G.cabeca.localToWorld(V3(...NA_BOCA))).sub(tocaBoca(Y).multiplyScalar(esc * ESCALA * (c ? .92 : 1.12)).applyQuaternion(q)); for (let i = 0; i < 2; i++) { mao.add(no(naBoca_.clone().sub(off)).sub(no(m)).multiplyScalar(leva)), levaMao(br, mao, V3(1, -.55, -.35), w, .26), G.raiz.updateWorldMatrix(true, true), m.copy(pai.worldToLocal(br[1].localToWorld(V3(0, -.36, .13)))); } }
	const na = m.add(off); if (naBoca_ && w > .98) na.lerp(naBoca_, leva); const pouso = R.chao || (noBarco_ ? descansoNoBarco() : null), g_ = pouso ? R.g : 1; if (pouso) R.pouso = pouso.clone(); const de = pouso || R.g < .98 && R.pouso; X.g.position.copy(de ? de.clone().lerp(na, pouso ? g_ : suave(0, 1, R.g)) : na), X.g.quaternion.copy(q), X.g.scale.setScalar(esc * ESCALA * (c ? .92 : 1.12) * (1 - .97 * some)); if (!c) X.vapor.visible = false;
	if (A && A.faz !== "servir" && !A.mao && A.t < .9) X.g.position.lerp(A.em.clone().add(V3(0, c ? -.06 : 0, 0)), 1 - suave(.54, .85, A.t));
}

// ---------- fogão: acende, ferve, serve
function mexeFogao(t, dt) {
	const R = rotina, C = lar.coisas; if (!C) return; mexePortas(dt), viraBotao(dt); if (R.ferve > 0 && (R.ferve -= dt) <= 0) R.ferve = 0, R.doses = DOSES, recado("O café está pronto"), sente("feliz", 1.6); const fogo = R.ferve > 0 ? 1 : 0; { const acende_ = fogo && FERVE - R.ferve < .5 ? 1.4 : 1; C.uFogo.value += (fogo * acende_ - C.uFogo.value) * (dt ? 1 - exp(-dt * (fogo ? 5 : 7)) : 1); } C.fogo.visible = C.uFogo.value > .02;
	const v = R.ferve > 0 ? .25 + .75 * (1 - R.ferve / FERVE) : R.doses ? .4 : 0; C.vapor.sobe.value += (v - C.vapor.sobe.value) * (dt ? 1 - exp(-dt * 1.5) : 1), C.vapor.visible = C.vapor.sobe.value > .02 && C.bule.visible; if (R.A?.faz !== "servir") C.bule.visible = true, C.mao.visible = C.fio.visible = false;
	if (R.vira !== undefined && !$("roupas").hidden) aPe.giro = volteia(aPe.giro + volteia(R.vira - aPe.giro) * (1 - exp(-dt * 7))); if (!$("roupas").hidden && aPe.ritmo > .3 || !$("armario").hidden && aPe.ritmo > .3 || !$("dormir").hidden && aPe.senta?.fase !== "fica") abre();
}
function sirva(t, A, noTronco) { // braço direito: pega o bule, traz, vira na caneca e devolve
	const R = rotina, C = lar.coisas, G = aPe.gente, u = A.t, tem = u > .5 && u < 3.2, traz = suave(.55, 1.15, u) * (1 - suave(2.6, 3.15, u)), vira = suave(1.15, 1.45, u) * (1 - suave(2.3, 2.55, u)), alca = noTronco(A.em), mao = alca.clone().lerp(V3(-.3, 1.2 + .02 * sin(t * 3), .6), traz); levaMao(G.bracos[1], mao, V3(-1, -.4, -.5), suave(0, .45, u) * (1 - suave(3.25, 3.7, u)), .32); G.cabeca.rotation.x += .16 * traz;
	C.bule.visible = !tem, C.mao.visible = tem; if (!tem) { C.fio.visible = false; return; } G.raiz.updateWorldMatrix(true, true); const pai = G.raiz.parent, h = pai.worldToLocal(G.bracos[1][1].localToWorld(V3(0, -.36, .05))), q = giroDe(0, 0, -.62 * vira).premultiply(G.raiz.quaternion), naMao = h.clone().add(V3(0, -.4 * BULE, 0).multiplyScalar(.9).applyQuaternion(q)), w = max(1 - suave(.5, .85, u), suave(2.85, 3.18, u));
	C.mao.position.copy(naMao).lerp(V3(...FOGAO), w), C.mao.quaternion.copy(q).slerp(giroDe(0, 0, 0), w), C.mao.scale.setScalar(entre(.9, 1, w)); const cai = vira > .7 && u > 1.36 && u < 2.36; if (u > 1.36) R.nivel = suave(1.36, 2.4, u); C.fio.visible = cai; if (cai) { const bico = V3(.295, .265, 0).multiplyScalar(.9 * BULE).applyQuaternion(q).add(naMao), fundo = R.x.g.position.y + .05 + .07 * R.nivel; C.fio.position.copy(bico), C.fio.scale.set(1, max(.02, bico.y - fundo), 1); }
	if (u > 2.4 && R.item && !R.item.resta) R.item.resta = GOLES.caneca, R.doses--, sente("feliz", 2), GUARDA.falta = min(GUARDA.falta, .5);
}

// ---------- cama: ele senta na beirada, pergunta a hora e deita
const CAMA = { x: -4.42, y: .6, z: -3.5, giro: PI / 2, folga: [0, 0], cama: true, vista: .7 }, horaTxt = (h) => { const m = floor(roda(h, 24) * 60 / 5) * 5; return `${String(floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
function deitaPerto() { senta({ A: CAMA, x: CAMA.x, z: CAMA.z, fx: -3.82, fz: CAMA.z, giro: CAMA.giro }); }
function perguntaCama() { const h = tempo.hora + 12; $("dormeTxt").textContent = `Agora são ${horaTxt(tempo.hora)}. Você vai acordar às ${horaTxt(h)}${h >= 24 ? " de amanhã" : ""}.`, abre("dormir"), focaMenu(); }
function passaHoras(n_) { tempo.hora += n_, tempo.seg += n_ * 150; while (tempo.hora >= 24) tempo.hora -= 24, tempo.dia++; } // só o relógio e o clima andam: dormir não rende nada
function dorme() { const R = rotina; abre(); if (R.sono || !aPe.senta?.A.cama) return; R.item = null, arrumaCasa(), R.sono = { f: "deita", t: 0 }; }
function mexeSono(t, dt) {
	const R = rotina, S = aPe.senta, s = R.sono; if (!s) { if (S?.A.cama && S.fase === "fica" && !S.perguntou) S.perguntou = true, perguntaCama(); else if (S?.A.cama && S.fase === "fica" && $("dormir").hidden) levanta(); return; } s.t += dt;
	if (s.f === "deita") { R.deita = min(1, R.deita + dt / 1.4), sente("sono", .5); if (s.t > 2.7) s.f = "dorme", trocaCenario("Dormindo até " + horaTxt(tempo.hora + 12), async () => { await espera(700), passaHoras(12), R.doses = R.ferve = 0, vista.nova = true, await espera(1100); }).then(() => { s.f = "acorda", s.t = 0; }); }
	else if (s.f === "dorme") sente("sono", .5); else { if (s.t < 1) sente("sono", .4); else if ((R.deita = max(0, R.deita - dt / 1.3)) <= 0) R.sono = null, sente("feliz", 2.4), recado(tempo.hora < 5 || tempo.hora >= 18 ? "Boa noite! Hora boa para pescar" : tempo.hora < 12 ? "Bom dia!" : "Boa tarde!"), levanta(), guarda(); }
}
function deitaEle(r) { const w = suave(0, 1, rotina.deita); if (w) r.quaternion.slerp(giroDe(-PI / 2, 0, 0), w), r.position.lerp(V3(-5, .8, -3.2), w), r.position.y += .2 * sin(PI * w); }

// ---------- roupas: as mesmas peças, com outras cores. Cada vértice sabe a que parte da roupa pertence
const ROUPAS = [
	{ nome: "Pescador", macacao: "#24485a", macacao2: "#1d3c4c", camisa: "#e3a43f", manga: "#cf8f30", lenco: "#c8413b", bota: "#6b4534", botao: "#f1c76a", chapeu: null },
	{ nome: "Marinheiro", macacao: "#2d4f86", macacao2: "#233f6e", camisa: "#f4ecd9", manga: "#dcd2bb", lenco: "#3f7fb5", bota: "#33343c", botao: "#f4ecd9", chapeu: "#efe6d2" },
	{ nome: "Capa de chuva", macacao: "#f0bd35", macacao2: "#d79f22", camisa: "#f0bd35", manga: "#d79f22", lenco: "#3f7a72", bota: "#3f7a72", botao: "#fff3cf", chapeu: "#f0bd35" },
	{ nome: "Fim de tarde", macacao: "#6d3a4c", macacao2: "#572c3c", camisa: "#e98a6a", manga: "#cf7152", lenco: "#f0c25a", bota: "#4a2f2b", botao: "#f0c25a", chapeu: "#e9d3a4" },
	{ nome: "Mata do norte", macacao: "#566b45", macacao2: "#455738", camisa: "#efe3c4", manga: "#d8c9a4", lenco: "#c8713b", bota: "#5b4030", botao: "#e2b85a", chapeu: "#a98a5c" }
];
let costura = null;
function mede_roupa(G) { // chamado uma vez, com o boneco recém-feito
	const base = ROUPAS[0], partes = [["macacao", base.macacao], ["macacao2", base.macacao2], ["camisa", base.camisa], ["manga", base.manga], ["lenco", base.lenco], ["lenco", "#b53630"], ["bota", base.bota], ["bota", "#3d2a26"], ["botao", base.botao], [null, "#c98a66"]].map(([p, c]) => [p, tinta(c), tinta(base[p] || c)]); costura = [];
	const cb = G.cabeca.children[0]?.children[0]; G.raiz.traverse((o) => { if (!o.isMesh) return; let n_ = o; while (n_ && n_ !== G.cabeca) n_ = n_.parent; if (n_ && o !== cb) return; const a = o.geometry.attributes.color, pos = o.geometry.attributes.position, L = []; for (let i = 0; i < a.count; i++) { const c = [a.getX(i), a.getY(i), a.getZ(i)];
		if (n_) { if (pos.getY(i) > .2 && c[0] > .2 && c[2] / c[0] < .1 && c[1] / c[0] > .24 && c[1] / c[0] < .72) L.push([i, "chapeu", c]); continue; } // o chapéu é o amarelo e o laranja vivos; a pele tem um pouco de azul e fica de fora
		let bom = null, m = 9; for (const [p, b, ref] of partes) { const q = c.map((v, j) => (v + .004) / (b[j] + .004)), s = max(...q) / min(...q) + abs(Math.log((q[0] + q[1] + q[2]) / 3)) * .6; if (s < m) m = s, bom = [p, ref]; } if (bom[0]) L.push([i, bom[0], c.map((v, j) => v / bom[1][j]), c]); } if (L.length) costura.push([a, L]); });
}
function veste(i) {
	const r = ROUPAS[rotina.roupa = roda(i, ROUPAS.length)], T = {}; for (const p in r) if (p !== "nome" && r[p]) T[p] = tinta(r[p]); for (const [a, L] of costura) { for (const [i_, p, f, c] of L) { if (p === "chapeu") { if (!T.chapeu) a.setXYZ(i_, ...f); else { const l = min(1.1, .45 + .62 * f[0] / .81 * (.55 + .45 * min(1, f[1] / f[0] / .55))); a.setXYZ(i_, ...T.chapeu.map((v) => v * l)); } } else rotina.roupa ? a.setXYZ(i_, ...T[p].map((v, j) => v * min(1.6, p === "lenco" || p === "bota" ? (f[0] + f[1] + f[2]) / 3 : f[j]))) : a.setXYZ(i_, ...c); } a.needsUpdate = true; }
}
function pintaRoupas() { $("lRoupas").innerHTML = ROUPAS.map((r, i) => `<button type="button" data-roupa="${i}" aria-pressed="${i === rotina.roupa}"><i>${["chapeu", "camisa", "macacao", "lenco"].map((p) => `<u style="background:${r[p] || "#e8b13c"}"></u>`).join("")}</i>${r.nome}</button>`).join(""); }

// ---------- armário da cozinha: a tela já espera os itens de melhoria e de viagem; eles chegam em outro lote
const ARMARIO = { melhorias: [], viagem: [], vagas: 4 };
function pintaArmario() { for (const [id, L] of [["aMelhorias", ARMARIO.melhorias], ["aViagem", ARMARIO.viagem]]) $(id).innerHTML = Array.from({ length: max(ARMARIO.vagas, L.length) }, (_, i) => L[i] ? `<li data-foca style="--cor:${L[i].cor}"><i></i><b>${L[i].nome}</b><span>${L[i].det}</span></li>` : `<li data-foca class="vaga">Lugar vazio</li>`).join(""); }

// ---------- cadeira de praia: abre em qualquer chão plano com espaço, serve de banco e deixa pescar sentado na beira
const cadeiraAberta = () => !!rotina.cadeira.A, pescaSentado = () => aPe.senta?.A.cadeira && aPe.senta.fase === "fica", sentouPreso = () => !!aPe.senta && !pescaSentado();
function lugarDaCadeira() { // primeiro logo atrás dele, depois em volta. Devolve onde e por que não deu
	const M = aPe.mapa, T = M.terra; for (const [d, f] of [[0, -1.15], [.5, -1.1], [-.5, -1.1], [1.25, -.2], [-1.25, -.2], [0, 1.5]]) {
		const s = sin(aPe.giro), q = cos(aPe.giro), x = aPe.x + k(q * d + s * f), z = aPe.z + k(q * f - s * d), h = M.alturaEm(x, z); if (abs(h - aPe.y) > k(.5) || T.aguaEm(x, z) < .1 && M.altoDoPiso(x, z) < -1 || !cabe(M, x, z, h, k(.62)) || (aPe.regiao.chaoAPe.assentos || []).some((A) => Math.hypot(A.x - x, A.z - z) < .75)) continue;
		const P = aPe.regiao.chaoAPe.porta || lar.dentro && { x: LAR.porta[0], z: LAR.porta[1] }; if (P && Math.hypot(P.x - x, P.z - z) < 1.1) continue; const cantos = [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].map(([a, b]) => M.alturaEm(x + q * a + s * b, z + q * b - s * a)); if (max(...cantos) - min(...cantos) > .24) continue;
		const fx = x + s * k(1.3), fz = z + q * k(1.3); if (!cabe(M, fx, fz, M.alturaEm(fx, fz))) continue; return { x, z, y: (cantos[0] + cantos[1] + cantos[2] + cantos[3]) / 4, giro: aPe.giro };
	} return null;
}
function abreCadeira() {
	const C = rotina.cadeira; if (!C.tem || !aPe.ligado || aPe.senta || aPe.ar || bordo.fase || cata.A || varaOcupa()) return recado(aPe.ligado ? "Agora não dá para abrir a cadeira" : "Desça do barco para abrir a cadeira"); fechaCadeira(); const L = lugarDaCadeira(); if (!L) return recado("Aqui não cabe a cadeira. Procure um lugar plano");
	if (!C.g) { C.g = J.grupo(); const m = massa(330); cadeiraDePraia(m), solta(C.g, m); } aPe.regiao.modelo.add(C.g), C.g.visible = true, C.g.position.set(L.x, L.y, L.z), C.g.rotation.set(0, L.giro, 0), C.abre = 0, C.dono = aPe.regiao; C.A = { x: L.x, y: L.y + k(ASSENTO), z: L.z, giro: L.giro, folga: [0, 0], cadeira: true, vista: .5 }, aPe.regiao.chaoAPe.assentos.push(C.A);
	const M = C.M = aPe.mapa; C.muda = []; for (let i = floor((L.x - .24 - M.x0) / CELULA); i <= (L.x + .24 - M.x0) / CELULA; i++) for (let j = floor((L.z - .24 - M.z0) / CELULA); j <= (L.z + .24 - M.z0) / CELULA; j++) { const q = i * M.nz + j; if (Math.hypot(M.x0 + (i + .5) * CELULA - L.x, M.z0 + (j + .5) * CELULA - L.z) < .24 && !(M.tipo[q] & 1)) M.tipo[q] |= 1, C.muda.push(q); }
	corpo.agacha.v -= 1.6, sente("feliz", 1.6), mostraMochila(); return true;
}
function fechaCadeira() { const C = rotina.cadeira; if (!C.A) return; for (const q of C.muda) C.M.tipo[q] &= ~1; const L = C.dono.chaoAPe.assentos, i = L.indexOf(C.A); if (i >= 0) L.splice(i, 1); if (aPe.senta?.A === C.A) aPe.senta = null, aPe.hAntes = undefined; C.g.removeFromParent(), C.A = null, C.muda = [], mostraMochila(); }
function mexeCadeira(dt) { const C = rotina.cadeira; if (!C.A || C.abre >= 1) return; C.abre = min(1, C.abre + dt / .45); const u = C.abre, w = 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2; C.g.scale.set(1, max(.05, entre(.75, 1, w)), max(.05, w)); } // desdobra com um pulinho

// ---------- troca de lugar: o que estava na mão entra no barco com ele e fica lá
function guardaNoBarco() { fechaCadeira(), itemProBarco(), rotina.A = null, rotina.gole = rotina.some = 0; }
function rotinaSalva() { const R = rotina, q = (I) => I && { tipo: I.tipo, resta: I.resta, cor: I.cor }; return { item: q(R.item), barco: q(R.barco), doses: R.doses, roupa: R.roupa, cadeira: R.cadeira.tem }; }
function lembraRotina(g) { if (!g || typeof g !== "object") return; const R = rotina, q = (I) => I && Object.hasOwn(GOLES, I.tipo) && Number.isInteger(I.resta) && I.resta >= 0 && I.resta <= GOLES[I.tipo] ? { tipo: I.tipo, resta: I.resta, cor: [0, 1, 2].includes(I.cor) ? I.cor : 0 } : null; R.item = q(g.item), R.barco = q(g.barco); if (R.item && R.barco && R.item.tipo === "caneca" && R.barco.tipo === "caneca" && R.item.cor === R.barco.cor) R.item.cor = (R.barco.cor + 1) % 3; if (R.barco && !R.barco.resta) R.barco = null; R.doses = Number.isInteger(g.doses) ? min(DOSES, max(0, g.doses)) : 0, R.roupa = Number.isInteger(g.roupa) && ROUPAS[g.roupa] ? g.roupa : 0, R.cadeira.tem = g.cadeira === true; }
