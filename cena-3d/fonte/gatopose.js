// ======================================================== gatinho parado: sentar, se lamber, deitar, dormir enroladinho e se espreguiçar
// Cada jeito tem um peso de 0 a 1 que sobe e desce devagar (mexeJeito) e entra por cima da pose em pé (somaJeito). Sentando e se espreguiçando, as patas
// continuam presas no chão e dão passinhos até o lugar novo; deitado, elas se recolhem junto do corpo (soltas). Medidas em metros da casa.
const JEITOS = { // alt, inc, flex: altura, inclinação e curva do corpo; tras e frente: quanto as patas saem do lugar [para fora, para a frente]; te: o pé de trás deitado no chão; dura: segundos para chegar nele
	senta: { dura: 1.15, alt: -.066, inc: -.52, flex: -.3, pesc: .05, tras: [.016, .088], frente: [-.012, -.018], te: -1.2 },
	estica: { dura: 1.05, alt: -.05, inc: .4, flex: -.42, pesc: -.1, tras: [0, -.012], frente: [.004, .105] },
	deita: { dura: 1.15, alt: -.121, inc: .02, flex: 0, pesc: 0, te: -1.25, solta: { tras: [.036, .012, .075], frente: [-.008, .03, .062] } },
	enrola: { dura: 2, alt: -.004, inc: 0, flex: .12, pesc: .5, solta: { tras: [.012, .016, .11], frente: [-.012, .026, .055] } },
	lambe: { dura: .5, alt: 0, inc: -.03, flex: 0, pesc: .1 }
};
const JEITO_PAI = { lambe: "senta", enrola: "deita" }; // jeitos que só começam com outro pronto, e que terminam antes dele
Object.assign(gato, { onde: "casa", jq: null, ju: { senta: 0, estica: 0, deita: 0, enrola: 0, lambe: 0 }, j: { senta: 0, estica: 0, deita: 0, enrola: 0, lambe: 0 }, tl: 0, sono: 0, lingua: 0 });
const emPe = () => Object.values(gato.ju).every((u) => u < .03), noChao = () => gato.jq === "deita" || gato.jq === "enrola";
function mexeJeito(dt) {
	const G = gato, U_ = G.ju, quer_ = (n_) => G.jq === n_ || JEITO_PAI[G.jq] === n_; if (G.pulo) G.jq = null;
	for (const n_ in JEITOS) { const pai = JEITO_PAI[n_], filho = Object.keys(JEITO_PAI).find((f) => JEITO_PAI[f] === n_), on = quer_(n_) && (!pai || U_[pai] > .97) || filho && U_[filho] > .12, outro = !pai && !on ? 0 : !pai && Object.keys(U_).some((m) => !JEITO_PAI[m] && m !== n_ && U_[m] > .25) ? 0 : 1; // um jeito espera o outro terminar
		U_[n_] = max(0, min(1, U_[n_] + (on ? outro : -1.15) * dt / JEITOS[n_].dura * (G.pressa_ ? 6 : 1))); const u = U_[n_]; const v = n_ === "senta" || n_ === "estica" ? max(0, (u - .22) / .78) : u; G.j[n_] = v * v * v * (v * (6 * v - 15) + 10); } // primeiro as patas vão para o lugar, depois o corpo desce
	G.tl = G.j.lambe > .5 ? G.tl + dt : 0, G.sono += ((G.j.enrola > .6 ? 1 : G.j.deita > .8 ? .35 : 0) - G.sono) * (1 - exp(-dt * .8)); if (emPe()) G.pressa_ = false;
}
const pesoSolto = () => gato.j.deita, desvioDaPata = (p, i) => { let s = 0; for (const n_ of ["senta", "estica"]) s += suave(0, .3, gato.ju[n_]) * JEITOS[n_][p.frente ? "frente" : "tras"][i]; return s; };
// lambendo: seis lambidas na pata e depois ela passa duas vezes por cima da orelha
const LAMBIDA = .46, LIMPEZA = LAMBIDA * 6 + 1.9;
const limpando = () => { const u = gato.tl % LIMPEZA, a = u - LAMBIDA * 6; return a < 0 ? { lingua: gato.j.lambe * max(0, sin(u / LAMBIDA * 2 * PI)), bate: sin(u / LAMBIDA * 2 * PI - .6), esfrega: 0, w: 0 } : { lingua: 0, bate: 0, esfrega: (1 - cos(a / .95 * 2 * PI)) / 2, w: suave(0, .2, a) * (1 - suave(1.7, 1.9, a)) }; };
function somaJeito(c, t) {
	const G = gato, j = G.j; for (const n_ in JEITOS) { const J_ = JEITOS[n_], w = j[n_]; if (w) for (const e of ["alt", "inc", "flex", "pesc"]) c[e] = (c[e] || 0) + J_[e] * w; }
	c.curva = 1.25 * j.enrola, c.rola = (c.rola || 0) + .3 * j.enrola, c.cabecaY = .95 * j.enrola, c.queixo = (c.queixo || 0) + .34 * j.enrola - .3 * j.estica + .1 * j.deita * (1 - j.enrola), c.fundo = -.16;
	if (j.estica > .9) c.alt += .0012 * sin(t * 46), c.inc += .02 * sin(t * 1.9); // o tremidinho da espreguiçada
	if (j.lambe) { const L = limpando(); c.queixo += j.lambe * (.24 + .1 * L.bate * (1 - L.w) + .12 * L.esfrega * L.w), c.cabecaY += j.lambe * (-.1 - .16 * L.w), c.tomba = j.lambe * L.w * (.2 + .12 * L.esfrega); G.lingua = 1.45 * L.lingua * j.lambe; } else G.lingua = 0;
	return c;
}
// onde fica a pata solta: junto do ombro ou da bacia, virada com aquela parte do corpo. Devolve [lugar, giro]
function pataSolta(p) {
	const G = gato, m = matGato[p.frente ? "peito" : "quadril"], F_ = V3(0, 0, 1).transformDirection(m), y = Math.atan2(F_.x, F_.z), o = OSSOS[p.ossos[0]][1], b = OSSOS[p.frente ? "peito" : "quadril"][1], q = V3(o[0] - b[0], o[1] - b[1], o[2] - b[2]).applyMatrix4(m), n_ = p.frente ? "frente" : "tras", [x, h, z] = [0, 1, 2].map((i) => entre(JEITOS.deita.solta[n_][i], JEITOS.enrola.solta[n_][i], G.j.enrola)), [ax, az] = praFora(p.s * x, z, y);
	return [V3(q.x + ax, h - (p.frente ? .0 : .0), q.z + az), y];
}
const pontoDaBoca = (x, y, z) => V3(x, y - OSSOS.cabeca[1][1], z - OSSOS.cabeca[1][2]).applyMatrix4(matGato.cabeca);
function pataDoBanho(p, F) { // leva a pata direita até a boca, ou por cima da orelha
	const w = gato.j.lambe; if (!w || !p.frente || p.s > 0) return 0; juntaOsso("pescoco"), juntaOsso("cabeca"); const L = limpando(), boca = pontoDaBoca(-.014, .27, .287), alto = pontoDaBoca(-.088, .42, .235), baixo = pontoDaBoca(-.075, .31, .262); F.lerp(boca.lerp(alto.lerp(baixo, L.esfrega), L.w), suave(0, 1, w)); F.y += .05 * sin(PI * w); return w;
}
// ---------- rabo no chão: sentado, dá a volta e cobre as patas; enrolado, fecha a roda até o focinho
const INCLINA_RABO = RABO.slice(1).map((b, i) => Math.atan2(b[1] - RABO[i][1], RABO[i][2] - b[2]));
function raboNoChao(t) {
	const G = gato, j = G.j, w = max(j.senta, j.deita); if (w < .001) return; let antes = gastaRot(matGato.quadril); const F_ = V3(0, 0, 1).transformDirection(matGato.quadril), y0 = Math.atan2(F_.x, F_.z), e_ = j.enrola, ponta = sin(t * 1.3) * .5 + .5;
	INCLINA_RABO.forEach((a, i) => { const lado = -1, giro = y0 + lado * (.18 + i * entre(.46, .5, e_)) + (i > 4 ? .1 * (i - 4) * ponta * (1 - G.sono) : 0), desce_ = entre(i < 3 ? .53 : i < 4 ? .1 : 0, i < 2 ? .3 : .02, j.deita), Q_ = quatDe(giro, -a - desce_), o = G.o["rabo" + i], q = antes.clone().invert().multiply(Q_); o.quaternion.slerp(q, w); antes = antes.multiply(o.quaternion); });
}

// ======================================================== entre a casa e o porão: ele vai junto. Dormindo, fica onde está e aparece mais tarde
const cenaDoGato = () => gato.onde === "porao" ? porao.regiao : gato.onde === "ilha" ? gato.regiao : gato.onde === "barco" ? { modelo: conves } : lar.regiao;
const DEGRAU_GATO = { nome: "degrau", x: 0, y: 0, z: 0, giro: PI, de: [0, 0], alto: () => DEGRAU_GATO.y };
function mudaGato(onde, x, z, giro, em = null) {
	const G = gato; if (!G.pronto) return; G.onde = onde; cenaDoGato().modelo.add(G.raiz); Object.assign(G, { x, z, giro, gq: giro, em, y: em ? em.y : 0, v: 0, w: 0, vq: 0, pulo: null, jq: null, plantou: false, vestido: false, fila: [], atras: 0, sacode: null, comida: null, come: 0 }); for (const n_ in G.ju) G.ju[n_] = G.j[n_] = 0;
}
function gatoDesce(ja) { // chega pela escada: para num degrau, no canto, e pula para o chão depois que o pescador passa
	const { degrau: [dy, dz], sai } = VAO_ESCADA, L = DEGRAU_GATO, [X, Z] = PORAO.meio, x = PORAO.xs - .44; Object.assign(L, { x, y: 3 * dy, z: Z - sai + dz * 2.5, de: [x + .05, Z - sai - .62] }); mudaGato("porao", x, L.z, PI, L); gato.fila = [{ espera: ja ? .5 : 2.1 }, { desce: 1 }, { vai: [x + 1.2, Z - 2], v: PASSO_GATO.trota }, { espera: 2 }];
}
function gatoSobe() { const [x, z] = LAR.porao; mudaGato("casa", x - .46, z + 1.1, 0); gato.fila = [{ espera: .25 }, { vai: [x - .45, z + 3], v: PASSO_GATO.trota * .8 }, { vai: [.6, .9], v: PASSO_GATO.trota }, { espera: 2 }]; }
const dormindo = () => gato.ju.deita > .5;
const gatoVaiJunto = (desce_) => { const G = gato; if (!G.pronto || G.onde === (desce_ ? "porao" : "casa")) return; dormindo() ? G.atras = sorteia(35, 80) : desce_ ? gatoDesce() : gatoSobe(); };
function gatoAtrasado(dt) { // ficou dormindo no outro lugar: acorda e vem, sem aparecer do nada na frente da câmera
	const G = gato; if (!G.pronto || !lar.dentro || lar.troca || G.onde === (lar.porao ? "porao" : "casa")) return; G.atras = (G.atras ||= 40) - dt; if (G.atras > 0) return; const [x, z] = lar.porao ? [PORAO.xs, PORAO.meio[1] - .3] : LAR.porao, p = V3(x, .5, z).applyMatrix4(lar.aqui.modelo.matrixWorld).project(camera), longe = Math.hypot(aPe.x - x, aPe.z - z);
	if (longe > 1.6 && (p.z > 1 || abs(p.x) > 1.25 || abs(p.y) > 1.4)) lar.porao ? gatoDesce(true) : gatoSobe(); else G.atras = 1.5;
}
