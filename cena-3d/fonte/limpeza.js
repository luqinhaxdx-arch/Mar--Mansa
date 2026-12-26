// ======================================================== limpeza do aquário: a água esverdeia e o vidro cria limo aos poucos, e ele passa um pano
// Só suja enquanto se joga e com peixe dentro; dormir não conta. Os peixes nunca adoecem nem morrem. O preço cresce com o tamanho do aquário (PRECOS.limpar).
// aquario.sujo vai de 0 a 1. uSujo.x é a água e uSujo.y o limo do vidro; uPano é de onde o limpo se espalha e até onde já chegou.
const DIAS_PRA_SUJAR = 3, SUJO_AVISA = .15, limpeza = { pano: null, mira: null };
const comoEsta = () => aquario.sujo < SUJO_AVISA ? "Limpinho, com a água transparente." : aquario.sujo < .5 ? "Começando a juntar limo no vidro." : aquario.sujo < .85 ? "Sujo: a água está ficando verde." : "Bem sujo. Os peixes agradecem uma limpeza.";
function sujaTanque(dt) { if (aquario.peixes.length && !rotina.sono && rotina.A?.faz !== "limpa") aquario.sujo = min(1, aquario.sujo + dt * (tempo.rapido ? 20 : 1) / (3600 * DIAS_PRA_SUJAR)); }
function limpaTanque() {
	if (rotina.A || rotina.sono || !gasta(PRECOS.limpar[aquario.nivel])) return; const [x, z] = noVidro(...noTq()); abre(); let g = Math.atan2(-x, -z), m = 1e9; ladosDoTanque(0, (u, v, a, larga) => { const d = Math.hypot(u - x, v - z) - larga * .3; if (d < m) m = d, g = a; }); // de frente para o lado mais perto
	if (PORAO.salao) { const [nx, nz] = foraDoVidro(x, z); g = Math.atan2(nx, nz); }
	rotina.A = { faz: "limpa", mao: 1, t: 0, fase: "vai", f: 0, x: x + PORAO.ox, z, giro: volteia(g + PI), de: aquario.sujo, anda: andaNaLimpeza, pose: poseNaLimpeza }, corpo.gesto = null; limpeza.pano ??= (() => { const m = massa(441); m.pano((u, v) => { const a = u - .5, b = v - .5; return [a * .24, b * .22 + .012 * sin(u * 17), .016 * sin(u * 13 + v * 9) + .03 * (a * a + b * b)]; }, 9, 9, (u, v) => (floor(u * 5) + floor(v * 5)) % 2 ? "#f6ead2" : "#d9574a"); return solta(aPe.gente.bracos[1][1], m); })();
}
function andaNaLimpeza(c, dt) {
	const A = rotina.A, s = sin(A.giro), q = cos(A.giro), x = A.x - s * .47 - aPe.x, z = A.z - q * .47 - aPe.z, d = Math.hypot(x, z), vira = () => { aPe.giro = volteia(aPe.giro + limita(volteia(A.giro - aPe.giro) * (1 - exp(-dt * 10)), dt * 8)); }; aPe.querPular = 0; A.f += dt;
	if (A.fase === "vai") { if (d < .06 || A.f > 1.6) { caminha(0, 0, false, dt), vira(); if (abs(volteia(A.giro - aPe.giro)) < .15 || A.f > 2.6) A.fase = "esfrega", A.f = 0; } else { const v = min(1, .25 + d * 2.4) / d; caminha(x * v, z * v, false, dt); } return; }
	caminha(0, 0, false, dt), vira(); if (A.fase === "esfrega" && A.f >= 5) { A.fase = "fim", A.f = 0, aquario.sujo = 0, sente("feliz", 2.6), recado("Aquário limpinho!"), GUARDA.falta = min(GUARDA.falta, .5); } else if (A.fase === "fim" && A.f > .5) rotina.A = null;
}
function poseNaLimpeza() {
	const A = rotina.A, G = aPe.gente, u = A.f, w = A.fase === "vai" ? 0 : A.fase === "esfrega" ? suave(0, .4, u) : 1 - suave(0, .45, u), a = u * 7.4, lado = .07 * sin(u * 1.3), y = 1.0 + .1 * sin(a) + .06 * sin(u * 1.7), l = .13 * cos(a) + lado, s = sin(A.giro), q = cos(A.giro);
	limpeza.pano.visible = w > .3; limpeza.pano.position.set(0, -.40, .16), limpeza.pano.rotation.set(-PI / 2 + .5, 0, .3 * sin(a)); G.tronco.rotation.x += .1 * w, G.tronco.rotation.y += .05 * w * cos(a), G.cabeca.rotation.y -= .05 * w * cos(a); G.raiz.updateWorldMatrix(true, true);
	const no = (x_, y_, z_) => G.tronco.worldToLocal(G.raiz.parent.localToWorld(V3(x_, y_, z_))); levaMao(G.bracos[1], no(A.x + q * (l - .06) - s * .03, y, A.z - s * (l - .06) - q * .03), V3(-1, -.4, -.5), w, .32); if (!rotina.item) levaMao(G.bracos[0], no(A.x + q * .24 - s * .03, .93, A.z - s * .24 - q * .03), V3(1, -.5, -.5), w, .3);
}
function mostraSujeira() { // chamado a cada quadro no porão
	const A = rotina.A?.faz === "limpa" ? rotina.A : null, s = uPor.uSujo.value, p = uPor.uPano.value; if (!A && limpeza.pano) limpeza.pano.visible = false; if (!A || A.fase === "vai") { s[0] = s[1] = aquario.sujo, p[3] = 0; return; }
	const u = A.fase === "fim" ? 1 : min(1, A.f / 5), T = PORAO.tanque; s[0] = A.de * (1 - suave(.1, 1, u)), s[1] = A.fase === "fim" ? 0 : A.de, p[0] = A.x - PORAO.ox, p[1] = 1, p[2] = A.z, p[3] = u >= 1 ? 0 : .02 + (PORAO.salao ? 2 * Math.hypot(T.a, T.b) + 2 : 2 * T.a + 1.2) * suave(.04, 1, u) ** (PORAO.salao ? 2.6 : 1.9);
}
const botaoPreco = (txt, v) => `${txt} ${ICONE.moeda}<b>${comPonto(v)}</b>`;
function pintaLimpeza() { const v = PRECOS.limpar[aquario.nivel], b = $("bLimpa"); $("aqLimpaTxt").textContent = comoEsta(); b.hidden = aquario.sujo < SUJO_AVISA, b.innerHTML = botaoPreco("Limpar", v), b.classList.toggle("falta", !tenho(v)); }
