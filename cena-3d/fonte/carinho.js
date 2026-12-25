// ======================================================== carinho no gatinho: o pescador chega perto, se abaixa e passa a mão da testa até as costas
// A mão segue pontos presos nos ossos dele (LINHA_CARINHO), então acompanha a cabeça que sobe e o corpo que respira. Continua até quem joga andar ou apertar "Parar".
const CARINHO = { longe: .64, desce: .75, levanta: .7, volta: 2.3, palma: .034 }; // metros da casa e segundos: distância dos pés, abaixar, levantar, uma passada de mão, espessura da mão
const LINHA_CARINHO = [["cabeca", 0, .4, .222], ["cabeca", 0, .413, .155], ["pescoco", 0, .352, .088], ["peito", 0, .303, .03], ["lombo", 0, .288, -.04], ["quadril", 0, .288, -.115]]; // osso e ponto na pele, com ele parado
Object.assign(gato, { mimo: 0, encosta: 0, nasCostas: 0, amassa: 0 });
const noCarinho = () => rotina.A?.faz === "carinho" ? rotina.A : null;

// onde o pescador fica: do lado em que já está, no lugar livre mais perto
function lugarDoCarinho() {
	const G = gato, M = aPe.mapa, L = G.em, a0 = L ? Math.atan2(L.de[0] - G.x, L.de[1] - G.z) : Math.atan2(aPe.x - G.x, aPe.z - G.z), y = L ? 0 : aPe.y;
	for (let i = 0; i < 14; i++) { const a = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .26; for (let d = L ? .66 : CARINHO.longe; d < (L ? .94 : .74); d += .04) { const x = G.x + sin(a) * d, z = G.z + cos(a) * d; if (cabe(M, x, z, y)) return { x, z, d }; } } return null;
}
function fazCarinho() {
	const G = gato, S = lugarDoCarinho(); if (!S) return recado("Aqui não dá para se abaixar perto dele"); const a = Math.atan2(S.x - G.x, S.z - G.z), giros = [1, -1].map((s) => a + s * (G.em ? .85 : 1.3)).sort((p, q) => abs(volteia(p - G.giro)) - abs(volteia(q - G.giro)));
	if (noChao()) giros[0] = G.giro; if (vara.estado === "segura") muda("guarda"); rotina.A = { faz: "carinho", mao: 1, t: 0, fase: "vai", f: 0, S, giroGato: giros[0], lado: Math.sign(volteia(giros[0] - a)), el: aPe.el, em: V3(G.x, G.y, G.z), h: 0, w: 0, anda: andaNoCarinho, pose: poseNoCarinho }, corpo.gesto = null, G.fila = [];
}
const depoisDoCarinho = () => noChao() ? [{ jeito: gato.jq, por: 14 }, { jeito: "deita", por: 1 }, { jeito: "estica", por: 2.3 }] : [{ espera: 2.5 }]; // deitado, ele continua deitado
const paraCarinho = () => { const A = noCarinho(); if (!A) return; if (A.fase === "vai") rotina.A = null, gato.fila = depoisDoCarinho(); else if (A.fase !== "sobe") A.fase = "sobe", A.f = 0, A.w0 = A.w, gato.vendo = false; };
function andaNoCarinho(c, dt) { // no lugar do andar
	const A = rotina.A, G = gato, S = A.S, x = S.x - aPe.x, z = S.z - aPe.z, d = Math.hypot(x, z), forca = Math.hypot(c.x, c.y), alvo_ = Math.atan2(G.x - aPe.x, G.z - aPe.z), vira = (v) => { aPe.giro = volteia(aPe.giro + limita(volteia(alvo_ - aPe.giro) * (1 - exp(-dt * v)), dt * 8)); }; aPe.querPular = 0; A.f += dt;
	if (A.fase === "vai") {
		if (forca > .5 && A.f > .25 || A.f > 5) return paraCarinho(); if (d < .05) { caminha(0, 0, false, dt), vira(12); if (abs(volteia(alvo_ - aPe.giro)) < .12 && aPe.ritmo < .2 && abs(volteia(A.giroGato - G.giro)) < .3 && abs(G.v) < .05) {
			A.fase = "baixa", A.f = 0, G.vendo = true, G.elDele = aPe.el, G.el = .2; const p = V3(entre(G.x, aPe.x, .45), G.y + .5, entre(G.z, aPe.z, .45)), a = alvo_ + PI, l = [1.95 * A.lado, 1.6 * A.lado, 2.3 * A.lado, 1.3 * A.lado, -1.6 * A.lado, -1.2 * A.lado, 1 * A.lado].map((e) => [min(1.9, livrePerto(p, a + e, 2)), a + e]); G.az = (l.find((q) => q[0] > 1.75) || l.sort((p, q) => q[0] - p[0])[0])[1]; } }
		else { const v = min(1, .25 + d * 2.4) / d; caminha(x * v, z * v, false, dt); } return;
	}
	aPe.az = volteia(aPe.az + c.ox), caminha(0, 0, false, dt), vira(9); if (A.fase !== "sobe") aPe.el = G.elDele, G.az = volteia(G.az - c.ox), G.el = limita(G.el + c.oy - .535, .515) + .535; if (A.fase === "baixa" && A.f > CARINHO.desce) A.fase = "faz", A.f = 0;
	if (A.fase === "faz" && (forca > .5 || !G.meu && A.h > CARINHO.volta * 2.1)) paraCarinho(); if (A.fase === "sobe" && A.f > CARINHO.levanta) rotina.A = null, G.meu ? G.fila = depoisDoCarinho() : adota();
}
const pontoDoGato = (i) => { const [o, x, y, z] = LINHA_CARINHO[i], c = OSSOS[o][1]; return V3(x - c[0], y - c[1] + CARINHO.palma, z - c[2]).applyMatrix4(matGato[o]); };
function noLugarDaMao(h) { // h: 0 = testa, 5 = fim das costas. Devolve o ponto nas medidas da casa
	const G = gato, i = min(LINHA_CARINHO.length - 2, floor(h)), u = h - i, p = [max(0, i - 1), i, i + 1, min(LINHA_CARINHO.length - 1, i + 2)].map(pontoDoGato), q = V3(...["x", "y", "z"].map((e) => { const [a, b, c, d] = p.map((v) => v[e]); return b + .5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))); })), [x, z] = praFora(q.x, q.z, G.giro); return V3(G.x + x, G.y + q.y, G.z + z);
}
function poseNoCarinho(t, dt) { // o corpo dele: abaixa, inclina, olha para o gatinho e leva a mão
	const A = rotina.A, G = gato, B_ = aPe.gente, f = A.f; if (A.fase === "vai") return; const w = A.w = A.fase === "baixa" ? suave(0, CARINHO.desce * .85, f) : A.fase === "faz" ? 1 : A.w0 * (1 - suave(.08, CARINHO.levanta, f)), chao_ = 1 - suave(.1, .5, G.y - (lar.dentro ? 0 : aPe.y)), mao = A.fase === "baixa" ? suave(.2, CARINHO.desce, f) : A.fase === "faz" ? 1 : A.w0 * (1 - suave(0, .42, f));
	if (A.fase === "faz") A.h += dt; const fim = G.em ? 2.6 : A.h > CARINHO.volta * 2 ? 5 : 3.2, u = A.h / CARINHO.volta % 1, toca = suave(0, .08, u) * (1 - suave(.66, .76, u)), vai = suave(.04, .7, u), volta = suave(.72, .99, u), h = fim * vai * (1 - volta); if (!u || A.fimAntes === undefined || u < .02) A.fimAntes = fim;
	const p = noLugarDaMao(min(5, A.fimAntes * vai * (1 - volta))); p.y += .075 * sin(PI * suave(.7, 1, u)) + (1 - mao) * .12; const da = maoDoPeixe(p); A.encosta = mao > .95 && !da ? toca : 0, A.onde = h;
	const joelho = chao_ * w; if (joelho > .01) ajoelha(B_, joelho); B_.tronco.rotation.x += entre(.36, .5, chao_) * w, B_.tronco.rotation.z += .02 * sin(A.h * 2.7) * w; B_.cabeca.rotation.x += entre(.05, -.08, chao_) * w, B_.cabeca.rotation.z += .09 * A.lado * w; B_.raiz.updateWorldMatrix(true, true);
	const T_ = B_.tronco, no = (q) => T_.worldToLocal(B_.raiz.parent.localToWorld(q)); levaMao(B_.bracos[1], no(p), V3(-1, .75, -.1), mao, .3);
	if (!rotina.item) { const s = sin(aPe.giro), c = cos(aPe.giro); levaMao(B_.bracos[0], V3(.27, entre(.28, .2, chao_), .42), V3(1, .1, -.5), w * .9); } // a outra mão descansa no joelho
	if (A.fase === "faz" && roda(A.h, 1) < dt) sente("feliz", 1.6);
}
// um joelho no chão e o outro pé plantado na frente, a partir da pose em pé que o corpo já fez
function ajoelha(B_, w) {
	const H0 = B_.quadril.position.y + .08, H = entre(H0, PERNA + .1, w), desce_ = H - H0; B_.quadril.position.y += desce_;
	B_.pernas.forEach((par, i) => { const [x, j, p] = i ? [.12, 1.52, .5] : (() => { const y = H - TORNOZELO, z = .3, d = Math.hypot(y, z), J2 = Math.acos(limita((d * d - PERNA * PERNA - CANELA * CANELA) / (2 * PERNA * CANELA), 1)), X = Math.atan2(-z, y) - Math.atan2(CANELA * sin(J2), PERNA + CANELA * cos(J2)); return [X, J2, -X - J2]; })(); // o de trás ajoelha, o da frente pisa
		par[0].rotation.x = entre(par[0].rotation.x, x, w), par[1].rotation.x = entre(par[1].rotation.x, j, w), par.pe.rotation.x = entre(par.pe.rotation.x, p, w), par[0].rotation.z = (i ? -1 : 1) * .1 * w; });
}
// o que o gatinho sente: fecha os olhos, sobe a cabeça para a mão, levanta o quadril quando ela passa, rabo em pé e "amassa pãozinho"
function sentindoCarinho(t, dt) {
	const G = gato, A = noCarinho(), on = A && (A.fase === "faz" || A.fase === "baixa" && A.f > .5), l = (v) => 1 - exp(-dt * v); G.mimo += ((on ? 1 : 0) - G.mimo) * l(on ? 2.2 : 1.3), G.encosta += ((on ? A.encosta || 0 : 0) - G.encosta) * l(8);
	G.nasCostas += ((on ? (A.encosta || 0) * suave(2.6, 4.8, A.onde || 0) : 0) - G.nasCostas) * l(7), G.amassa += ((on && !G.em && A.h > CARINHO.volta * 2.5 || on && G.em && A.h > CARINHO.volta * 1.4 ? 1 - G.j.deita : 0) - G.amassa) * l(2);
}
