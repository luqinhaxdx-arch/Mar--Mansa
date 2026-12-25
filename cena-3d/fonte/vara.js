// ======================================================== mãos: vara de pescar, pesca da praia e pegar coisas do chão
// A vara encolhe como telescópio: curta nas costas e no colo, comprida na hora de pescar. Tudo é pose calculada; nada é vídeo gravado.
// Aqui só há movimento: o peixe é de enfeite, não conta para o jogo. Quando a pesca de verdade entrar, basta trocar sorteiaPeixe() e avisar o resultado em "mostra".
// Medidas em metros do pescador, no espaço do tronco dele: +x = esquerda, +z = frente.
const GOMOS = 6, GOMO = .42, CABO = .34;
const POSES = { // px, py, pz: a mão direita; rx: vara deitada para a frente; rz: aberta para o lado; abre: telescópio; esq: mão esquerda na carretilha; lean, gira: tronco; baixa: joelhos
	segura: { px: -.52, py: .4, pz: .34, rx: .72, ry: 0, rz: .16, abre: 1, esq: 0, lean: 0, gira: 0, baixa: 0, r: 8 },
	arma: { px: -.72, py: 1.06, pz: .06, rx: -.95, ry: 0, rz: .2, abre: 1, esq: 0, lean: -.16, gira: -.34, baixa: -.05, r: 8 },
	lanca: { px: -.26, py: .8, pz: .6, rx: 1.2, ry: 0, rz: .02, abre: 1, esq: 0, lean: .2, gira: .2, baixa: -.03, r: 17 },
	espera: { px: -.13, py: .5, pz: .47, rx: 1.02, ry: 0, rz: -.04, abre: 1, esq: 1, lean: -.02, gira: -.12, baixa: 0, r: 5 },
	fisga: { px: -.14, py: .78, pz: .4, rx: .12, ry: 0, rz: 0, abre: 1, esq: 1, lean: -.3, gira: -.1, baixa: -.09, r: 20 },
	briga: { px: -.13, py: .58, pz: .47, rx: .42, ry: 0, rz: 0, abre: 1, esq: 1, lean: -.22, gira: -.12, baixa: -.08, r: 7 },
	puxa: { px: -.3, py: .86, pz: .34, rx: -.12, ry: 0, rz: .1, abre: 1, esq: 0, lean: -.16, gira: 0, baixa: 0, r: 12 },
	mostra: { px: -.56, py: .38, pz: .26, rx: .3, ry: 0, rz: .24, abre: .3, esq: 0, lean: -.06, gira: 0, baixa: 0, r: 8 }
};
const DURA = { pega: .62, guarda: .75, arma: .46, lanca: .95, fisga: .38, puxa: .72, mostra: 3.4, sacola: .45, recolhe: .8 };
const vara = { estado: "costas", t: 0, tira: 0, colo: 0, v: { ...POSES.segura, abre: 0 }, verga: mola(), g: null, gomos: [], ponta: V3(), boia: V3(), bv: V3(), de: V3(), alvo: null, mira: null, morde: 0, dura: 3, peixe: null, mao: [0, 0], manivela: 0, vista: null, folga: 0, agua: null, vez: 0 };
const varaOcupa = () => vara.estado !== "costas" && vara.estado !== "segura" && vara.estado !== "pega" && vara.estado !== "guarda";
const muda = (e) => { vara.estado = e, vara.t = 0, vara.olha = 0; };
const ANTES = J.grupo(), giroDe = (x, y, z) => { ANTES.rotation.set(x, y, z); return ANTES.quaternion.clone(); };

// ---------- modelos: vara, três peixes e os achados da praia
const solta = (pai, m) => { const q = poe(m.geo(), J.pele.material, 5, pai); q.layers.enable(1); return q; };
function criaVara(tronco) { // as cores vêm da vara escolhida (SKIN_VARA, em computador.js); pintaVara refaz só as peças
	const g = vara.g = J.grupo(tronco), mv = vara.mv = J.grupo(g); mv.position.set(.07, .2, .14); vara.pecas = []; const peca = (pai, n_, faz) => { vara.pecas.push([poe(new J.BufferGeometry(), J.pele.material, 5, pai), n_, faz]), vara.pecas.at(-1)[0].layers.enable(1); };
	peca(g, 77, (m, s) => { m.tubo([[0, -.2, 0], [0, -.17, 0], [0, .1, 0], [0, .12, 0]], (t) => t < .1 ? .036 : .044, s.cabo, 9), m.em(0, -.2, 0, () => m.bola(.05, .035, .05, s.b, { n: 7 })), m.vara([0, .1, 0], [0, CABO + .06, 0], .034, s.punho, 9);
		for (const y of [.12, .29]) m.em(0, y, 0, () => m.aro(.036, .014, s.ouro, { n: 12, lados: 6 }), { rx: PI / 2 });
		m.vara([0, .2, .02], [0, .2, .1], .02, s.b, 6), m.em(0, .2, .14, () => { m.torno([[.001, -.055], [.09, -.055], [.095, -.04], [.055, -.03], [.055, .03], [.095, .04], [.09, .055], [.001, .055]], s.b, 16), m.em(0, .056, 0, () => m.aro(.07, .012, s.ouro, { n: 14, lados: 5 }), { rx: PI / 2 }); }, { rz: PI / 2 }); });
	peca(mv, 78, (q, s) => { q.vara([0, 0, 0], [.035, 0, 0], .014, s.ouro, 5), q.vara([.03, 0, 0], [.03, .075, 0], .012, s.ouro, 5), q.em(.055, .075, 0, () => q.bola(.032, .024, .024, s.a, { n: 6 })); });
	let pai = g; vara.gomos = Array.from({ length: GOMOS }, (_, i) => { const u = J.grupo(pai), a = .037 - .0046 * i; peca(u, 80 + i, (q, s) => { q.tubo([[0, 0, 0], [0, GOMO, 0]], (t) => a - .003 * t, i % 2 ? s.b : s.a, 7); q.em(0, GOMO - .015, 0, () => q.aro(a - .001, .008, s.ouro, { n: 9, lados: 5 }), { rx: PI / 2 }); q.em(0, GOMO - .015, a + .026 - .002 * i, () => q.aro(.026 - .002 * i, .006, s.ouro, { n: 9, lados: 4 }), { rx: PI / 2 }); }); return pai = u; });
	vara.fim = J.grupo(pai), vara.fim.position.y = GOMO, pintaVara();
}
function pintaVara() { if (!vara.pecas || vara.cor === bolsa.vara) return; vara.cor = bolsa.vara; for (const [q, n_, faz] of vara.pecas) { const m = massa(n_); faz(m, SKIN_VARA[bolsa.vara]), q.geometry.dispose(), q.geometry = m.geo(); } }
// cor, cor das listras, tamanho e peso: 0 = comum, 1 = enorme (ele se joga para trás, treme e demora mais)
const PEIXES = [["#3f8fb0", "#2f7394", 1, 0], ["#eda63f", "#d0812c", .92, 0], ["#df6150", "#b9453c", 1.12, 0], ["#4f7f8c", "#355f70", 1.6, 1], ["#5aa66a", "#3f8552", 1.02, 0], ["#8f78c4", "#6f59a6", .96, 0], ["#a9bcc4", "#7f98a5", 1.06, 0]], peixesDele = [];
// o mesmo desenho serve para a mão, para o barco e para o aquário
function moldaPeixe(m, i) { const [c, c2, s] = PEIXES[i]; m.em(0, 0, 0, () => {
		m.bola(.27, .135, .085, c, { n: 12, q: 0, onde: (d) => 1 - .18 * max(0, -d[0]) }), m.em(.03, -.028, 0, () => m.bola(.225, .112, .08, "#f6ead2", { n: 11, q: 0 })); m.em(.18, .035, 0, () => { for (const e of [-1, 1]) m.em(0, 0, e * .054, () => { m.bola(.036, .036, .02, "#fffaf0", { n: 7, q: 0 }), m.em(.006, 0, e * .012, () => m.bola(.02, .022, .014, "#20313a", { n: 6, q: 0 })); }); });
		for (let k = 0; k < 3; k++) m.em(-.02 - k * .075, .02, 0, () => m.bola(.016, .085 - .014 * k, .086 - .014 * k, c2, { n: 7, q: 0 })); m.recorte([[.1, .1], [.02, .21], [-.1, .19], [-.15, .08]], .022, c2), m.recorte([[.02, -.1], [-.05, -.18], [-.09, -.09]], .02, c2); for (const e of [-1, 1]) m.em(.05, -.03, e * .085, () => m.recorte([[.03, .02], [-.1, .05], [-.12, -.03], [0, -.03]], .014, c2), { ry: -e * .5 });
	}, { s }); }
function moldaCauda(q, i) { const [, c2, s] = PEIXES[i]; q.em(0, 0, 0, () => { q.recorte([[.03, .035], [-.17, .15], [-.13, 0], [-.17, -.15], [.03, -.035]], .026, c2); }, { s }); }
function criaPeixe(i) { // nadando para +x, com 60 cm
	const [, , s, peso] = PEIXES[i], m = massa(90 + i), g = J.grupo(), cx = J.grupo(g); moldaPeixe(m, i), solta(cx, m);
	const q = massa(94), cauda = J.grupo(cx); cauda.position.x = -.235 * s; moldaCauda(q, i), solta(cauda, q); return { g, cx, cauda, s, peso };
}
const peixesDoBarco = [], peixeDoTipo = (i) => aPe.ligado ? peixesDele[i] ??= criaPeixe(i) : peixesDoBarco[i] ??= criaPeixe(i);
// achados: { x, z, tipo, cor } em R.chaoAPe.achados. Voltam para a praia um dia do jogo depois (guarda.js)
const ACHADOS = {
	estrela(m, c) { for (let i = 0; i < 5; i++) m.em(0, .035, 0, () => { m.em(.12, 0, 0, () => m.bola(.135, .042, .058, c, { n: 7, q: 0 })); for (let j = 0; j < 3; j++) m.em(.06 + j * .065, .036 - j * .006, 0, () => m.bola(.013, .01, .013, "#fff0d4", { n: 4, q: 0 })); }, { ry: i * 1.2566 }); m.em(0, .04, 0, () => m.bola(.075, .045, .075, c, { n: 8, q: 0 })); },
	concha(m, c) { m.em(0, .02, -.07, () => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .3, l = .235 - .012 * abs(i - 4); m.tubo([[0, .012, 0], [sin(a) * l * .5, .062 - .004 * abs(i - 4), cos(a) * l * .5], [sin(a) * l, .012, cos(a) * l]], (t) => .013 + .027 * t, i % 2 ? c : "#fff1de", 6, { q: 0 }); } m.bola(.06, .03, .035, c, { n: 7, q: 0 }); }); },
	buzio(m, c) { m.em(0, .065, 0, () => { for (let i = 0; i < 6; i++) m.em(0, .13 - i * .05 + .012 * i * i * .4 - .06, 0, () => m.bola(.026 + .0165 * i, .034 + .004 * i, .026 + .0165 * i, i % 2 ? "#fff1de" : c, { n: 9, q: 0 })); m.em(.045, -.1, .045, () => m.bola(.036, .062, .03, "#e58f7d", { n: 7, q: 0 })); }, { rz: 1.35 }); }
};
function criaAchado(A, pai) { const g = J.grupo(pai), m = massa(60 + (A.x * 7 | 0)); ACHADOS[A.tipo](m, A.cor); solta(g, m); g.scale.setScalar(1 / ESCALA); A.g = g, A.pai = pai, poeNaAreia(A); return A; }
const poeNaAreia = (A) => { A.pai.add(A.g), A.g.position.set(A.x, A.y, A.z), A.g.rotation.set(0, A.x * 5, 0), A.g.scale.setScalar(1 / ESCALA), A.g.visible = true, A.foi = false; };

// ---------- água mexida: anéis em volta da boia e gotas quando algo bate na água
const uGota = { value: V3() }, uGotaT = { value: 9 }, uAnel = { value: V3() }, efeitoAgua = {};
function criaRespingo() {
	const P = [], D_ = [], I = [], r = J.sorteio(31); for (let i = 0; i < 22; i++) { const a = r() * 6.283, v = .5 + 1.1 * r(), s = .015 + .03 * r(), sobe = 2 + 1.9 * r(), b = P.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(x * s, y * s, s), D_.push(cos(a) * v, sobe, sin(a) * v); I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
	efeitoAgua.gotas = poe(geometria(P, I, { aSai: [D_, 3] }), material(`attribute vec3 aSai; uniform vec3 uGota; uniform float uGotaT; varying vec2 vU; void main(){ float t=uGotaT; vec3 o=uGota+aSai*t-vec3(0.,4.9*t*t,0.); vU=position.xy/position.z; vec4 e=viewMatrix*vec4(o,1.); e.xy+=position.xy*(1.-smoothstep(.4,.95,t)); gl_Position=o.y<uGota.y-.06||t>1.?vec4(2.,2.,2.,1.):projectionMatrix*e; }`,
		`varying vec2 vU; void main(){ if(length(vU)>1.) discard; gl_FragColor=vec4(mix(${hex("#f4fff8")},${hex("#7d9db6")},uEscuro),.92);${FIM}}`, { depthWrite: false }, { uGota, uGotaT }), 6.4);
	efeitoAgua.anel = poe(geometria([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], [0, 2, 1, 0, 3, 2]), material(`uniform vec3 uGota,uAnel; varying vec2 vU; void main(){ vU=position.xz*1.5; gl_Position=projectionMatrix*viewMatrix*vec4(uAnel.x+vU.x,uAnel.y,uAnel.z+vU.y,1.); }`,
		`uniform float uForcaAnel; varying vec2 vU; void main(){ float r=length(vU), k=0.; for(int i=0;i<3;i++){ float a=fract(uT*.5+float(i)/3.); k=max(k,(1.-a)*(1.-smoothstep(.014,.045,abs(r-.12-a*1.1)))); } k*=uForcaAnel; if(k<.02) discard; gl_FragColor=vec4(mix(${hex("#f5ffec")},${hex("#86aeca")},uEscuro*.8),k*.85);${FIM}}`, { depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, { uAnel, uForcaAnel }), 6.3);
}
const uForcaAnel = { value: 0 }, jogaGotas = (p) => { uGota.value.copy(p), uGotaT.value = 0; };
const noMundo = (x, y, z) => V3(x, y, z).applyMatrix4(aPe.regiao.modelo.matrixWorld);
const tonaDagua = (x, z) => { if (aPe.regiao.lago && noLago(x, z)) return noMundo(x, LAGO.y, z); if (naPoca(x, z)) return noMundo(x, aPe.regiao.poca.y, z); const w = noMundo(x, 0, z), a = aguaEmCima(x, z, 0); w.y = altura(w.x, w.z) + max(0, a); return w; };

// ---------- onde dá para lançar: para onde a câmera olha, depois para os lados
// a pé só se pesca da beira da ilha: em cima de tábua (cais, rampa, varanda) a vara fica nas costas
const naTabua = () => { const y = aPe.mapa ? aPe.mapa.altoDoPiso(aPe.x, aPe.z) : -9; return y > -1 && y >= aPe.mapa.terra.chaoEm(aPe.x, aPe.z); };
function pegaVara() { if (lar.dentro) recado("A vara fica guardada enquanto ele está em casa"); else if (naTabua()) recado("No cais não dá para pescar. Vá até a beira da ilha"); else if (!achaAgua()) recado("Chegue mais perto da água para pescar"); else muda("pega"); }
function achaAgua() {
	const L_ = aguaDoLago() || aguaDaPoca(); if (L_) return L_; const M = aPe.mapa, T = M.terra, b = U.uBarco.value; if (aPe.y > k(3.6) || !T || naTabua()) return null;
	const preso_ = pescaSentado(); for (const base of preso_ ? [aPe.giro] : [aPe.az + PI, aPe.giro]) for (const o of [0, .22, -.22, .45, -.45, .75, -.75]) { if (preso_ && abs(o) > .5) continue; // da cadeira ele só lança para a frente
		const a = base + o, s = sin(a), q = cos(a), livre = livreAte(V3(aPe.x, aPe.y + k(2.3), aPe.z), a, 0, k(8.6)) * ESCALA;
		for (const d of [8.6, 7.8, 7, 6.2, 5.4, 4.6]) { if (d > livre + .3) continue; const x = aPe.x + s * k(d), z = aPe.z + q * k(d); if (T.aguaEm(x, z) > -.7 || M.altoDoPiso(x, z) > -1 || M.altoDoPiso(x + .4, z) > -1 || M.altoDoPiso(x - .4, z) > -1 || M.altoDoPiso(x, z + .4) > -1 || M.altoDoPiso(x, z - .4) > -1) continue; const w = noMundo(x, 0, z); if (Math.hypot(w.x - b.x, w.z - b.y) < B.meia[0] + 1) continue;
			let u = d; while (u > 1.7 && T.aguaEm(aPe.x + s * k(u - .3), aPe.z + q * k(u - .3)) < -.25 && M.altoDoPiso(aPe.x + s * k(u - .5), aPe.z + q * k(u - .5)) < -1) u -= .3; return { x, z, giro: volteia(a), d, bx: aPe.x + s * k(u), bz: aPe.z + q * k(u) }; }
	}
	return null;
}
// tecla V: tira das costas ou guarda. Clique (ou o botão da tela): lança, recolhe, fisga
function pegaOuGuarda() { if (!aPe.ligado || bordo.fase || sentouPreso() || cata.A || rotina.A) return; if (vara.estado === "costas") pegaVara(); else if (vara.estado === "segura") muda("guarda"); else if (vara.estado === "espera") muda("recolhe"); }
function usaVara() {
	if (!aPe.ligado || bordo.fase || sentouPreso() || aPe.ar || cata.A || rotina.A) return; const V = vara;
	if (V.estado === "costas") return pegaVara(); if (V.estado === "espera" && noTreino()) return voa("Espere a boia afundar", 0, boia.position); if (V.estado === "espera" && V.t > .6) return muda("recolhe");
	if (V.estado === "belisca" && noTreino()) return fisgaNoLago(V.t / V.prazo);
	if (V.estado === "belisca") { const nota = notaDe(V.t / V.prazo); voa(anotaNota(nota), nota, boia.position), V.info = { ...sorteiaPescado(nota, V.alvo.poca ? "poca" : true), nota }, V.vez++; muda("fisga"), sente("esforco", .8), jogaGotas(V.boia), V.peixe = peixeDoTipo(corpoDoPeixe(V.info)), V.dura = (2.4 + 1.5 * acaso(V.vez + 3)) * (1 + .9 * V.peixe.peso); return; }
	if (V.estado === "segura") { const A = achaAgua(); if (A) V.alvo = A, V.mira = pescaSentado() ? aPe.giro : A.giro, V.vista = 1, muda("arma"), sente("concentrado", .5), A.lago && (treino.seguidas = 0); }
}
function limpaMaos() { const V = vara; V.estado = "costas", V.t = V.tira = V.colo = 0, Object.assign(V.v, POSES.segura, { abre: 0 }), V.alvo = V.mira = V.agua = null; for (const p of peixesDele) if (p) p.g.visible = false; V.peixe = null, uForcaAnel.value = 0, uGotaT.value = 9; cata.A = null; aPe.regiao?.chaoAPe.achados && voltaAchados(aPe.regiao); convidaVara(); }
const humorDaVara = () => ({ arma: "concentrado", lanca: "esforco", belisca: "surpreso", fisga: "esforco", briga: "esforco", puxa: "surpreso", mostra: "feliz" })[vara.estado] || (vara.estado === "espera" ? roda(vara.t, 13) < 8 ? "concentrado" : "tranquilo" : null);

// ---------- quem manda nos pés durante a pesca: ele fica plantado e vira para o lado certo
function pescando(c, dt) {
	const V = vara, forca = Math.hypot(c.x, c.y); if (V.estado === "espera" && (forca > .5 || c.pula)) muda("recolhe"); aPe.querPular = 0; caminha(0, 0, false, dt);
	if (V.mira !== null) aPe.giro = volteia(aPe.giro + limita(volteia(V.mira - aPe.giro) * (1 - exp(-dt * 9)), dt * 8));
	if (c.ox || c.oy) V.vista = null; else if (V.vista && V.estado !== "mostra" && V.estado !== "sacola") aPe.az = volteia(aPe.az + volteia(V.mira + PI + .42 - aPe.az) * (1 - exp(-dt * 1.7))), aPe.el += (.17 - aPe.el) * (1 - exp(-dt * 1.7));
}

function mexeVara(t, dt) {
	const V = vara, G = aPe.gente, S = aPe.senta; if (!V.g) criaVara(G.tronco); V.t += dt; uGotaT.value += dt; let e = V.estado; const T_ = V.t;
	// passagem de um momento para o outro
	if (e === "pega" && (V.tira = min(1, V.tira + dt / DURA.pega)) >= 1) { muda("segura"); if (treino.quer) treino.quer = false, usaVara(); } else if (e === "guarda" && T_ > .22 && (V.tira = max(0, V.tira - dt / (DURA.guarda - .22))) <= 0) muda("costas");
	else if (e === "segura" && aPe.ligado && !aPe.ar && (naTabua() || (V.longe = V.agua || S ? 0 : (V.longe || 0) + dt) > 1.2)) V.longe = 0, muda("guarda"); // longe da água ela volta sozinha para as costas
	else if (e === "arma" && T_ > DURA.arma && abs(volteia(V.mira - aPe.giro)) < .25) muda("lanca"), V.de.copy(V.boia), V.verga.v = -9;
	else if (e === "lanca" && T_ > DURA.lanca) muda("espera"), jogaGotas(tonaDagua(V.alvo.x, V.alvo.z)), V.morde = V.alvo.lago ? mordeNoLago() : (3.2 + 4.6 * acaso(floor(t * 7) + V.vez)) * pressaIsca();
	else if (e === "espera" && T_ > V.morde) muda("belisca"), V.prazo = (1.24 + 1.41 * Math.random()) * folgaLinha(); else if (e === "belisca" && T_ > V.prazo && V.alvo.lago) treino.seguidas = 0, voa("Escapou!", 0, boia.position), muda("espera"), V.morde = mordeNoLago(), sente("decepcionado", 1.2); else if (e === "belisca" && T_ > V.prazo) pescaria.combo = 0, voa("Escapou!", 0, boia.position), muda("recolhe"), sente("decepcionado", 2.6);
	else if (e === "fisga" && T_ > DURA.fisga + (V.alvo.lago ? .35 : 0)) V.alvo.lago ? (muda("espera"), V.morde = mordeNoLago()) : muda("briga"); else if (e === "briga" && T_ > V.dura) muda("puxa"), V.de.copy(V.boia), jogaGotas(V.boia);
	else if (e === "puxa" && T_ > DURA.puxa) muda("mostra"), mostraPescado(V.info, guardaPeixe(V.info)), V.mira = V.vista ? aPe.az - .25 : aPe.giro; else if (e === "mostra" && T_ > DURA.mostra) muda("sacola"); else if (e === "sacola" && T_ > DURA.sacola) V.peixe.g.visible = false, V.peixe = null, V.mira = null, muda("segura");
	else if (e === "recolhe" && T_ > DURA.recolhe) V.alvo = V.mira = null, muda("segura"); if (e === "recolhe" && !T_) V.de.copy(V.boia);
	e = V.estado; const u = V.t, briga = e === "briga" ? 1 : 0, puxao = briga * (.5 + .5 * sin(u * 5.1)) * (.6 + .4 * sin(u * 13)), pesa = V.pesa = entre(V.pesa || 0, (V.peixe?.peso || 0) * ({ fisga: 1, briga: 1, puxa: .7, mostra: .45 }[e] || 0), dt ? 1 - exp(-dt * 6) : 1), treme = pesa * (briga ? .016 : .004) * sin(t * 41);
	// a pose da frente vai atrás da pose do momento
	const P = POSES[e === "sacola" ? "mostra" : e === "recolhe" || e === "belisca" ? "espera" : POSES[e] ? e : "segura"], v = V.v, corre_ = aPe.ar ? 1 : suave(.2, .7, aPe.ritmo), l = dt ? 1 - exp(-dt * (e === "lanca" && u > .3 ? 6 : P.r)) : 1; for (const k_ in P) if (k_ !== "r") v[k_] += (P[k_] - v[k_]) * l;
	const abre = (e === "pega" || e === "guarda" || e === "costas" ? 0 : 1) * entre(v.abre, .42, e === "segura" ? corre_ : 0) * (1 - suave(.02, .3, V.colo)); V.abre = dt ? entre(V.abre || 0, abre, 1 - exp(-dt * 13)) : abre;
	V.livre = entre(V.livre || 0, pescaSentado() && e !== "costas" && e !== "guarda" ? 1 : 0, dt ? 1 - exp(-dt * 7) : 1), V.colo = S ? S.w * (1 - bordo.casa) * (1 - V.livre) : 0; const colo = suave(.1, .85, V.colo), tira = suave(0, 1, V.tira), passo_ = sin(aPe.passo * 2) * aPe.ritmo;
	let p = V3(v.px + treme, v.py + .02 * passo_ + .012 * sin(t * 1.7) + treme * .7 - .06 * pesa * briga, v.pz), q = giroDe(v.rx + .05 * passo_ + .015 * sin(t * 1.3) + .09 * puxao + (e === "lanca" ? -.0 : 0), v.ry + briga * .28 * sin(u * 2.2), v.rz + (e === "lanca" ? .3 * sin(PI * min(1, u / .3)) : 0));
	const desloca = (A, qa, w, meio) => { if (w <= 0) return; if (w >= 1) { p = A, q = qa; return; } const a = (1 - w) ** 2, b = 2 * w * (1 - w), c = w * w; p = V3(p.x * a + meio.x * b + A.x * c, p.y * a + meio.y * b + A.y * c, p.z * a + meio.z * b + A.z * c), q = q.slerp(qa, w); };
	desloca(V3(-.37, .4, -.47), giroDe(0, PI, 1.02), 1 - tira, V3(-1.0, .62, -.05)); desloca(V3(-.29, .31, .42), giroDe(0, 0, -PI / 2), colo, V3(tira > .5 ? -.6 : -1.15, .5, tira > .5 ? .5 : 0));
	if (bordo.casa > 0) { const [pb, qb] = varaDoBarco(); desloca(pb, qb, bordo.casa, V3(-.75, .75, .55)); } V.g.scale.setScalar(max(.01, (1 + .22 * bordo.casa) * (1 - rotina.deita))); V.g.visible = !lar.dentro; // passou da porta, a vara some; saiu, ela volta para as costas
	V.g.position.copy(p), V.g.quaternion.copy(q);
	// a vara verga com o peso na ponta e chicoteia no lançamento
	const verga = molaVai(V.verga, e === "fisga" ? 1.2 : briga ? .95 + .4 * puxao + .5 * pesa : e === "puxa" ? .5 : e === "belisca" ? .2 + .3 * max(0, sin(u * 17)) : e === "arma" ? -.1 : .07 * V.abre + .42 * bordo.casa + (aPe.ligado ? 0 : vergaDoBarco(t)), 3.1, .3, dt); V.gomos.forEach((s, i) => { s.position.y = i ? entre(.045, GOMO - .02, V.abre) : CABO; s.rotation.x = verga * V.abre * (.35 + i * .26) / 6; });
	if (briga || e === "recolhe") V.manivela += dt * (e === "recolhe" ? 17 : 11 * (1 - .8 * puxao) * (1 - .55 * pesa)); V.mv.rotation.x = V.manivela;
	// tronco acompanha; as mãos agarram
	const fora = V.tira * (1 - colo), lean = (v.lean - pesa * (briga ? .2 + .1 * puxao : .08)) * fora, gira = v.gira * fora; G.tronco.rotation.x += lean, G.tronco.rotation.y += gira, G.cabeca.rotation.x -= lean * .7, G.cabeca.rotation.y -= gira * .8; V.baixa = v.baixa * fora - .05 * puxao - pesa * (briga ? .1 : .04);
	if (e === "espera" || e === "belisca" || briga) G.cabeca.rotation.x += .1;
	const naMao = e === "pega" ? suave(0, .3, V.tira) + 0 : e === "guarda" ? suave(0, .25, V.tira) : e === "costas" ? 0 : 1, dir = max(naMao, sin(PI * colo) * (V.colo > 0 && V.colo < 1 ? 1 : 0)), solta_ = aPe.ligado ? 1 : 1 - aBordo.larga, esq = max(v.esq * (1 - colo), suave(.4, 1, bordo.casa)) * V.tira * solta_ * (1 - seguraItem());
	if (dir * solta_ > 0) levaMao(G.bracos[1], p, V3(-1, -.35, -.55), dir * solta_, .22);
	if (esq > .01) { const m_ = V3(.125, .2, .14); m_.y += .075 * cos(V.manivela), m_.z += .075 * sin(V.manivela); levaMao(G.bracos[0], m_.applyQuaternion(q).add(p), V3(1, -.5, -.4), esq, .26); }
	if (!aPe.ligado) return; // no barco quem cuida da linha e do peixe é pescaria.js
	mostraPeixe(t, dt, e, u), mexeCata(t, dt);
	// ponta da vara, linha e boia (contas no mundo)
	const linha = V.tira >= 1 && V.colo < .05; boia.visible = linha && V.abre > .25; if (!linha) { V.tem = false, uForcaAnel.value = 0; return; }
	G.raiz.updateWorldMatrix(true, true); V.fim.getWorldPosition(V.ponta); const solto = V3(0, -.2 - .32 * V.abre, 0).add(V.ponta); if (!V.tem) V.boia.copy(solto), V.bv.set(0, 0, 0), V.tem = true;
	let anel = 0; const balanca = () => { if (!dt) { V.boia.copy(solto); return; } for (let i = 0, n = Math.ceil(dt / .012), h = dt / n; i < n; i++) { V.bv.y -= 9 * h, V.bv.multiplyScalar(1 - 1.8 * h), V.boia.addScaledVector(V.bv, h); const d = V.boia.clone().sub(V.ponta), L_ = .2 + .32 * V.abre, c = d.length(); if (c > L_) { const n_ = d.multiplyScalar(1 / c); V.boia.copy(V.ponta).addScaledVector(n_, L_); const r = V.bv.dot(n_); if (r > 0) V.bv.addScaledVector(n_, -r); } } };
	if (e === "lanca") { const k_ = suave(0, 1, (u - .16) / (DURA.lanca - .16)); if (u < .16) balanca(), V.de.copy(V.boia); else { const a = tonaDagua(V.alvo.x, V.alvo.z), w = min(1, (u - .16) / (DURA.lanca - .16)); V.boia.set(entre(V.de.x, a.x, w), entre(V.de.y, a.y, w * w) + 1.5 * sin(PI * w), entre(V.de.z, a.z, w)); } }
	else if (e === "espera" || e === "belisca" || e === "fisga") { const a = tonaDagua(V.alvo.x, V.alvo.z), f = e === "belisca" ? .13 + .1 * abs(sin(u * 11)) : e === "fisga" ? .2 : 0, toque = e === "espera" ? .05 * suave(.97, 1, sin(u * 1.9 + V.vez)) : 0; V.boia.copy(a); V.boia.y += .045 - f - toque + .015 * sin(t * 2.6); V.bv.set(0, 0, 0); anel = e === "espera" ? .55 + 6 * toque : 1; if (e === "belisca" && roda(u, .55) < dt) jogaGotas(a); }
	else if (briga) { const w = suave(0, 1, u / V.dura), A = V.alvo, s = sin(A.giro), c = cos(A.giro), z_ = (.75 * sin(u * 2.2) + .25 * sin(u * 5.3)) * (1 - .6 * w), a = tonaDagua(entre(A.x, A.bx, w) + c * k(z_), entre(A.z, A.bz, w) - s * k(z_)); V.boia.copy(a), V.boia.y -= .1 - .06 * puxao; anel = 1; if (roda(u, .62) < dt) jogaGotas(a); }
	else if (e === "recolhe") { const w = suave(0, 1, u / DURA.recolhe); V.boia.set(entre(V.de.x, solto.x, w), entre(V.de.y, solto.y, w) + .5 * sin(PI * w), entre(V.de.z, solto.z, w)); V.bv.set(0, 0, 0); }
	else if (e === "puxa") V.boia.copy(V.noPeixe); else balanca();
	if (anel) uAnel.value.set(V.boia.x, tonaDagua(V.alvo.x, V.alvo.z).y + .03, V.boia.z); uForcaAnel.value = dt ? entre(uForcaAnel.value, anel, 1 - exp(-dt * 6)) : anel;
	V.folga = e === "lanca" ? .5 : e === "espera" ? .45 : e === "belisca" ? .2 : e === "recolhe" ? .2 : 0; boia.position.copy(V.boia); boia.position.y -= anel ? 0 : .34 * boia.scale.y; boia.rotation.set(.1 * sin(t * 1.7), 0, .1 * sin(t * 2.3)); { const z = anel || e === "lanca" && u > .16 ? 1.12 : .62; boia.scale.setScalar(dt ? entre(boia.scale.x, z, 1 - exp(-dt * 9)) : z); }
}
function linhaDaVara(k_, p) { const V = vara, a = V.ponta; if (!V.tem || !boia.visible) return p.set(0, -40, k_); const e = V.estado, yb = e === "espera" || e === "belisca" || e === "fisga" ? V.boia.y + .36 : V.boia.y; return p.set(entre(a.x, V.boia.x, k_), entre(a.y, yb, k_) - V.folga * sin(PI * k_), entre(a.z, V.boia.z, k_)); }


// ---------- o peixe sai da água num salto, cai na mão esquerda e ele mostra
function mostraPeixe(t, dt, e, u) {
	const V = vara, X = V.peixe, G = aPe.gente; V.noPeixe ??= V3(); if (!X || e !== "puxa" && e !== "mostra" && e !== "sacola") return; if (X.g.parent !== G.raiz) G.raiz.add(X.g); X.g.visible = true;
	const ergue = e === "puxa" ? 0 : e === "mostra" ? suave(0, .5, u) : 1, vai = e === "sacola" ? suave(0, 1, u / DURA.sacola) : 0, mao = V3(entre(entre(.36, .7, ergue), .2, vai), entre(entre(.72, 1.0, ergue) + .03 * sin(t * 3) * ergue, .5, vai), entre(entre(.55, .52, ergue), .42, vai)), w = e === "puxa" ? suave(.3, .9, u / DURA.puxa) : 1; levaMao(G.bracos[0], mao, V3(1, -.7, -.3), w, .2);
	G.raiz.updateWorldMatrix(true, true); const alvo_ = G.tronco.localToWorld(mao.clone().add(V3(.03, .12, .04))); G.raiz.worldToLocal(alvo_);
	if (e === "puxa") { const w_ = min(1, u / DURA.puxa), de = G.raiz.worldToLocal(V.de.clone()); X.g.position.set(entre(de.x, alvo_.x, w_), entre(de.y, alvo_.y, w_) + 1.5 * sin(PI * w_), entre(de.z, alvo_.z, w_)), X.g.rotation.set(0, -.5 * (1 - w_), 1.5 - 1.5 * w_ * w_ + .3 * sin(u * 30) * (1 - w_)); }
	else X.g.position.copy(alvo_), X.g.rotation.set(0, .18 * sin(t * 1.2), .1 + .09 * sin(t * 11) * (1 - suave(.8, 2.6, u)) - vai);
	X.g.scale.setScalar((e === "puxa" ? 1 : 1.12 + .34 * ergue) * (1 - vai * .97)); const mexe = e === "puxa" ? 1 : 1 - .75 * suave(.6, 2.4, u); X.cauda.rotation.y = .55 * mexe * sin(t * 21), X.cx.rotation.y = .12 * mexe * sin(t * 21 - 1); G.raiz.localToWorld(V.noPeixe.copy(X.g.position)); if (e === "puxa") V.noPeixe.y += .1;
}

// ---------- pegar do chão: chega perto, agacha, pega, levanta para ver e guarda no bolso
const cata = { A: null, t: 0, fase: "", baixa: 0, lean: 0 };
function achadoPerto() { let melhor = null, md = k(1.75); if (aPe.senta || aPe.ar || varaOcupa() || cata.A || rotina.A || rotina.item) return null; for (const A of aPe.regiao.chaoAPe.achados || []) { if (A.foi) continue; const d = Math.hypot(A.x - aPe.x, A.z - aPe.z); if (d < md && abs(A.y - aPe.y) < k(.8)) md = d, melhor = { achado: A, d }; } return melhor; }
function cataIsso(P) { if (!P || cata.A || aPe.senta || aPe.ar || varaOcupa()) return; cata.A = P.achado, cata.fase = "vai", cata.t = 0; }
const LONGE = .78; // distância entre os pés e o objeto na hora de pegar
function catando(c, dt) { // no lugar do andar, enquanto pega
	const C = cata, A = C.A, dx = A.x - aPe.x, dz = A.z - aPe.z, d = Math.hypot(dx, dz) * ESCALA, a = Math.atan2(dx, dz), forca = Math.hypot(c.x, c.y); aPe.querPular = 0;
	if (C.fase === "vai") { if (forca > .5 || c.pula || C.t > 2.5) { C.A = null; return; } const falta = d - LONGE; caminha(0, 0, false, dt); if (d > .05) aPe.giro = volteia(aPe.giro + limita(volteia(a - aPe.giro) * (1 - exp(-dt * 11)), dt * 9)); if (abs(falta) > .07) { const v = limita(falta * 5, 2.2) / JEITO.andar, g = aPe.giro; caminha(sin(a) * v, cos(a) * v, false, dt), aPe.giro = g; } else if (abs(volteia(a - aPe.giro)) < .12) C.fase = "pega", C.t = 0; return; }
	caminha(0, 0, false, dt);
}
function mexeCata(t, dt) {
	const C = cata, A = C.A, G = aPe.gente; C.t += dt; if (!A) { C.baixa = C.lean = 0; return; } if (C.fase === "vai") return; const u = C.t, desce_ = suave(0, .42, u) * (1 - suave(.62, 1.02, u)), ver = suave(.7, 1.15, u) * (1 - suave(2.15, 2.5, u)), guarda = suave(2.15, 2.6, u);
	C.baixa = -.34 * desce_; G.tronco.rotation.x += .86 * desce_ - .05 * ver, G.cabeca.rotation.x -= .3 * desce_ + .1 * ver, G.cabeca.rotation.y += .3 * ver;
	G.raiz.updateWorldMatrix(true, true); const chao_ = G.tronco.worldToLocal(noMundo(A.x, A.y + k(.09), A.z)), alto_ = V3(.8, 1.24, .4), bolso = V3(.26, .42, .42), w1 = suave(.6, 1.1, u), mao = u < .6 ? chao_ : V3(entre(entre(chao_.x, alto_.x, w1), bolso.x, guarda), entre(entre(chao_.y, alto_.y, w1), bolso.y, guarda), entre(entre(chao_.z, alto_.z, w1), bolso.z, guarda) + .18 * sin(PI * w1) * (1 - guarda));
	levaMao(G.bracos[0], mao, V3(1, -.4, -.5), suave(.05, .4, u) * (1 - suave(2.6, 2.85, u)), .3);
	if (u > .56 && !A.foi) A.foi = true, mochila.conchas[A.tipo]++, mostraMochila(), levouAchado(A), G.raiz.add(A.g); if (A.foi && u <= 2.7) { G.raiz.updateWorldMatrix(true, true); const m = G.raiz.worldToLocal(G.bracos[0][1].localToWorld(V3(0, -.36, .13))); A.g.position.copy(m), A.g.rotation.set(entre(0, 1.1, w1), entre(A.x * 5, .4 + .5 * sin(t * 1.6), w1), 0), A.g.scale.setScalar(max(.01, entre(1, 1.7, ver) * (1 - suave(.55, 1, guarda)))); }
	if (u > 1 && u - dt <= 1) sente("feliz", 1.5); if (u > 2.85) A.g.visible = false, C.A = null;
}

// ---------- o botão da vara na tela
function convidaVara() {
	const V = vara, e = V.estado, b = $("bVara"); if (!b) return; let tc = "", txt = ""; if (aPe.ligado && !bordo.fase && !sentouPreso() && !aPe.ar && !cata.A && !rotina.A) { if (e === "costas") V.agua && ([tc, txt] = [tecla("V", "LB"), "Pegar a vara"]); else if (e === "segura") [tc, txt] = V.agua ? [tecla("X", "X"), "Lançar"] : [tecla("V", "LB"), "Guardar a vara"]; else if (e === "espera") [tc, txt] = noTreino() ? [tecla("V", "LB"), "Parar o treino"] : ["X", "Recolher"]; else if (e === "belisca" && !pescaria.auto) [tc, txt] = ["X", "Fisgar!"]; } else if (noLeme()) { const p = pescaria.e; if (p === "livre" && leme.parado > .4) [tc, txt] = ["X", "Lançar a linha"]; else if (p === "espera") [tc, txt] = ["X", "Recolher"]; else if (p === "morde" && !pescaria.auto) [tc, txt] = ["X", "Fisgar!"]; }
	if (txt === convidaVara.txt) return; convidaVara.txt = txt, b.hidden = !txt; if (txt) b.querySelector("kbd").textContent = tc, b.querySelector("span").textContent = txt; b.classList.toggle("ja", txt === "Fisgar!");
}
function olhaAgua(dt) { const V = vara; V.olha = (V.olha || 0) - dt; if (V.olha > 0) return; V.olha = .2; V.agua = V.estado === "costas" || V.estado === "segura" ? achaAgua() : null; }
