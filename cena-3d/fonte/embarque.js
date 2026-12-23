// ======================================================== embarque: ele entra e sai do barco com movimento, sem tela preta
// Entrar: anda até a beira do cais, vira, pula para o barco, senta e pega a vara (aqui o pescador da ilha dá lugar ao do barco, na mesma pose); depois o barco navega até o ponto de pesca.
// Sair: recolhe a linha, navega até o cais, dá a volta, encosta, guarda a vara, levanta e pula para o cais.
// Serve para qualquer ilha que preencha R.chaoAPe.vaga (cais) e para qualquer barco que tenha "bordo" em BARCOS.
const bordo = { fase: null, t: 0, piso: null, casa: 0, tam: 1, cam: 0, rota: null, s: 0, v: 0, vel: 0, x: 0, z: 0, g: -.22, desl: 0, cais: 999, pressa: 1, rastro: 0, desce: mola(), rola: mola(), de: V3(), giro0: 0, pose: null, perto: false, camNova: false };
const RUMO_PESCA = -.22, SAI = 4.4, RAIO_VOLTA = 7.5, BANCO = ASSENTO; // rumo do barco parado, quanto ele se afasta de lado, raio da volta (unidades do mundo)

// ---------- a ilha é preparada aos poucos enquanto ele pesca, para nada engasgar quando for descer
function* preparaIlha(R) { const C = R.chaoAPe; yield* montaDePerto(R); C.pecas.push([C.mais.P, C.mais.I]); yield; C.mapa = yield* mapaDeAndar(R); C.pecas = [], C.mais = null; yield; aPe.gente ??= criaPescador(); C.pronta = true, C.aquece = [...R.deperto.children, ...R.costa.fina, aPe.gente.raiz]; }
function prontaIlha(R, prazo) { const C = R.chaoAPe; if (!C || C.pronta) return; C.obra ??= preparaIlha(R); const fim = performance.now() + prazo; do { if (C.obra.next().done) { C.obra = null; return; } } while (performance.now() < fim); }

// cada peça aparece por um só quadro, bem longe, para a placa de vídeo já conhecer todas quando ele chegar perto
function aqueceIlha(R) {
	const C = R?.chaoAPe, L = C?.aquece; if (!L) return; const D = R.deperto, solta = () => { for (const o of D.children) o.visible = true; D.visible = bordo.perto || aPe.ligado, aPe.gente.raiz.visible = aPe.ligado; };
	if (L.length === R.deperto.children.length + R.costa.fina.length + 1) for (const q of R.mato) q.geometry.instanceCount = Math.ceil(q.total * FRACAO[Q.nivel]);
	if (aPe.ligado || bordo.perto || !L.length) { C.aquece = null, solta(); return; }
	const p = L.shift(), g = aPe.gente.raiz; g.visible = p === g, D.visible = p.parent === D; for (const o of D.children) o.visible = o === p; if (p === g) R.modelo.add(g), g.position.set(R.chaoAPe.vaga.porta[0], 1.1, R.chaoAPe.vaga.porta[1]), g.scale.setScalar(1 / ESCALA); else if (p.parent !== D) p.visible = true;
}

// ---------- onde o barco fica amarrado e por onde ele vai e volta
function berco() { const A = aPe.regiao.chaoAPe.vaga, w = A.lado(k(B.meia[1] + .3), k(B.bordo.deque[0])); aPe.regiao.modelo.updateWorldMatrix(true, false); const p = V3(w[0], 0, w[1]).applyMatrix4(aPe.regiao.modelo.matrixWorld); return { x: p.x, z: p.z, g: A.giro - RUMO }; }
function tracaRota(ida, puxa = 110) { // ida: sai de lado, anda um pouco para a frente e entrega o leme. Volta: do lugar e do rumo em que o barco está até encostar
	const V = berco(), F = frente(V.g), S = lado_(V.g), E = frente(bordo.g), a = [V.x + S[0] * SAI, V.z + S[1] * SAI], P = [];
	const curva = (p, t, q, u, n) => { for (let i = 0; i <= n; i++) { const w = i / n, w2 = w * w, w3 = w2 * w, h = [2 * w3 - 3 * w2 + 1, w3 - 2 * w2 + w, 3 * w2 - 2 * w3, w3 - w2]; P.push([0, 1].map((j) => p[j] * h[0] + t[j] * h[1] + q[j] * h[2] + u[j] * h[3])); } }, vezes = (v, m) => [v[0] * m, v[1] * m];
	if (ida) curva(a, [0, 1].map((j) => F[j] * 9 + S[j] * 5), [0, 1].map((j) => a[j] + F[j] * 34 + S[j] * 34), vezes([0, 1].map((j) => F[j] + S[j]), 32), 90);
	else { curva([0, 0], vezes(E, puxa), [a[0] + S[0] * 2 * RAIO_VOLTA, a[1] + S[1] * 2 * RAIO_VOLTA], vezes(F, -puxa * .82), 150); for (let i = 1; i <= 40; i++) { const o = i / 40 * PI; P.push([0, 1].map((j) => a[j] + S[j] * RAIO_VOLTA * (1 + cos(o)) - F[j] * RAIO_VOLTA * sin(o))); } }
	const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
	return { ida, P, L, S, V, total: L[L.length - 1], arco: ida ? 0 : PI * RAIO_VOLTA };
}
// caminho livre até o cais, de onde o barco está agora: experimenta curvas largas e fechadas e fica com a primeira que não encosta em nada
function achaRota(R) {
	aPe.regiao = R; const V = berco(), d = Math.hypot(V.x, V.z); let bom = null, nota = 1e9; for (const m of [1, .7, 1.4, .45, 2, .25, 2.8]) {
		const r = tracaRota(false, max(12, d * m)); let ok = true, aperto = 0; const fim_ = r.total - r.arco - 1; for (let s = 4; s < fim_ && ok; s += 2.5) { const [x, z, g] = pontoDaRota(r, s), [, , g2] = pontoDaRota(r, s + 2.5), c = abs(volteia(g2 - g)) / 2.5; if (c > .2) ok = false; aperto = max(aperto, c); ok &&= cabeAqui(x, z, g, .15); }
		const n = r.total + aperto * 900; if (ok && n < nota) nota = n, bom = r; } return bom;
}
function pontoDaRota({ P, L, total }, s) {
	s = min(total, max(0, s)); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const rumoEm = (j) => { const a = P[max(0, j - 1)], b = P[min(P.length - 1, j + 1)]; return Math.atan2(-(b[1] - a[1]), b[0] - a[0]); };
	const w = (s - L[i - 1]) / (L[i] - L[i - 1]), g0 = rumoEm(i - 1); return [entre(P[i - 1][0], P[i][0], w), entre(P[i - 1][1], P[i][1], w), volteia(g0 + volteia(rumoEm(i) - g0) * w)];
}

// ---------- a viagem curta entre o cais e o ponto de pesca
const apressa = () => { if (bordo.rota) bordo.pressa = 3; };
function navegaBordo(dt) {
	const b = bordo, R = b.rota; if (dt && !R) vigiaCais(dt); molaVai(b.desce, 0, 1.1, .26, dt), molaVai(b.rola, 0, .9, .2, dt); if (!R) return; const d = dt * b.pressa, resta = R.total - b.s; b.t += d;
	if (b.fase === "recolhe") { if (b.t > PARTIDA) b.fase = "navega", b.t = 0; }
	else if (b.fase === "navega") {
		const alvo_ = R.ida ? b.t < 1.5 ? .4 : 13 : min(30, resta > R.arco ? 7.5 + sqrt(18 * (resta - R.arco)) : min(7.5, sqrt(4 * resta) + .4));
		b.v += limita(alvo_ - b.v, (alvo_ > b.v ? 11 : 26) * d), b.s += b.v * d, b.rastro += b.v * d; if (R.ida) b.desl = 1 - suave(0, 2.1, b.t);
		if (R.ida && b.t > 3.7 && (b.s > 34 || pediuLeme.sim)) return entregaLeme(); if (R.total - b.s < .15) { if (R.ida) return entregaLeme(); b.fase = "encosta", b.t = 0; }
	} else if (b.fase === "encosta") { b.v *= exp(-4 * d), b.desl = suave(0, 2.2, b.t); if (b.t > 2.3) return pisaNaIlha(); }
	poeNaRota(); if (b.perto !== b.cais < 95) b.perto = !b.perto, mostraDePerto(aPe.regiao, b.perto), U.uAPe.value = b.perto ? 1 : 0; // perto do cais valem as regras de quem está a pé: nada se desfaz na frente da câmera
	b.cam = R.ida ? 1 - suave(.3, 3.6, b.t) : b.fase === "encosta" ? 1 : 1 - suave(3, R.arco + 16, R.total - b.s);
}
function poeNaRota() { const b = bordo, R = b.rota, [x, z, g] = pontoDaRota(R, b.s); b.x = x - R.S[0] * SAI * b.desl, b.z = z - R.S[1] * SAI * b.desl, b.g = volteia((R.ida ? R.V.g + volteia(g - R.V.g) * suave(0, 7, b.s) : g) - .07 * sin(PI * b.desl)), b.vel = min(1, max(0, b.v - .5) / 26), leme.v = b.v, b.cais = Math.hypot(b.x - R.V.x, b.z - R.V.z); }
const alturaNoCais = (t) => -.14 + .05 * sin(t * 1.1) + (.12 + .22 * tempo.agitado) * sin(U.uOnda.value[0] * 2 * PI);
function poeBarco(t, dt) { // na viagem curta; amarrado no cais quem cuida é amarra()
	const b = bordo, g = barco.boat.rotation.y, preso = b.rota ? 1 - suave(5, 34, b.cais) : 0, balanca = b.balanca = entre(b.balanca ?? 1, b.rota || abs(leme.v) > .4 ? 0 : 1, 1 - exp(-dt * 1.2)), ry = volteia(b.g - RUMO_PESCA) + (RUMO_PESCA - g) * (1 - balanca), vel = b.rota ? b.vel : viagem.vel;
	boiando.position.set(b.x, entre(fisica.y - .17 + .05 * vel, alturaNoCais(t), preso) + b.desce.x, b.z), boiando.rotation.set(preso * .05 * tempo.agitado * sin(U.uOnda.value[0] * 2 * PI + 1) + b.rola.x, ry, 0), U.uBarco.value.set(b.x, b.z, g + ry);
	const c = cos(ry), s = sin(ry); for (const p of [ponta, boia.position]) p.set(c * p.x + s * p.z + b.x, p.y, c * p.z - s * p.x + b.z);
	U.uBoia.value.set(boia.position.x, boia.position.z, b.rota ? 0 : U.uBoia.value.z);
}

// ---------- trocas entre o pescador da ilha e o do barco (as duas acontecem com os dois na mesma pose)
function assumeBarco() { // ele acabou de sentar e pegar a vara: agora é o do barco, e a viagem começa
	const b = bordo; aPe.ligado = false, aPe.senta = null, b.piso = null, b.casa = 0, vara.estado = "costas", vara.t = vara.tira = vara.colo = 0, vara.agua = null, uForcaAnel.value = 0, convidaVara(); aPe.gente.raiz.visible = false, pescadorDoBarco(true), boia.visible = true, boia.scale.setScalar(1), document.pointerLockElement && document.exitPointerLock();
	Object.assign(b, { rota: tracaRota(true), fase: "navega", t: 0, s: 0, v: 0, desl: 1, cam: 1, pressa: 1, perto: true, camNova: false }), viagem.etapa = "manobra", viagem.alvo = regiaoAgora.id; leme.seg = 0, cam.az = quer.az = volteia(aPe.az - RUMO), cam.el = quer.el = max(LIM.el[0], aPe.el), cam.dist = quer.dist = NORMAL.dist, olhou.ha = 99, poeNaRota();
}
function saiDaVaga() { rebase(), bordo.cais = 999, leme.wx = leme.wz = leme.w = leme.v = 0, pescaria.e = "livre", viagem.etapa = "pesca"; const V = berco(), S = lado_(V.g); bordo.g = V.g, deslizaMundo(V.x + S[0] * SAI, V.z + S[1] * SAI), mexeRegioes(U.uT.value), cam.az = quer.az = volteia(V.g - PI / 2); } // atalho "Voltar ao barco": aparece ao lado do cais
const pediuLeme = { sim: false };
function entregaLeme() { // saiu do cais: daqui para a frente quem dirige é o jogador
	const b = bordo, v = b.v, [fx, fz] = frente(b.g); rebase(), Object.assign(b, { rota: null, fase: null, v: 0, vel: 0, cam: 0, pressa: 1 }), Object.assign(leme, { wx: fx * v, wz: fz * v, v, w: 0, dentro: 0, parado: 0 }), limpaMaos(), camera.fov = fovDoBarco(), camera.updateProjectionMatrix(), viagem.etapa = "pesca", viagem.t = 0, pescaria.e = "livre", mexeRegioes(U.uT.value), document.body.classList.remove("aterra"), convida(null), avisa(), rotulos();
}
let rotaAchada = null, olhouCais = 0;
function vigiaCais(dt) { // navegando: perto do cais liga os detalhes da praia e convida para descer
	const b = bordo; if (aPe.ligado || b.fase) return; const R = REGIOES.find((r) => r.chaoAPe?.pronta && abs(ladoDe(r)) < 420), d = R ? (aPe.regiao = R, b.cais = Math.hypot(berco().x, berco().z)) : b.cais = 999, perto = d < (b.perto ? 105 : 95); if (perto !== b.perto) b.perto = perto, mostraDePerto(aPe.regiao, perto), U.uAPe.value = perto ? 1 : 0;
	if ((olhouCais -= dt) > 0) return; olhouCais = .35; const pode = R && d < 150 && noLeme() && pescaria.e !== "puxa" && R === regiaoAgora; rotaAchada = pode ? achaRota(R) : null; convida(rotaAchada ? { txt: "Descer no cais", cais: true } : null);
}
function saiDoBarco() { // de onde o barco estiver até o cais
	if (bordo.fase || aPe.ligado || !podeDescer()) return; const R = regiaoAgora; prontaIlha(R, Infinity), trabalhaRaso(Infinity); const rota = achaRota(R); if (!rota) return recado("Chegue mais perto do cais");
	aPe.mapa = R.chaoAPe.mapa; const linha_ = linhaFora(); viagem.etapa = "manobra", viagem.alvo = R.id, pescaria.e = "livre", abre(), liga(false), prendeMouse(), document.activeElement?.blur?.(), convida(null);
	Object.assign(bordo, { rota, fase: linha_ ? "recolhe" : "navega", t: 0, s: 0, v: max(0, leme.v), desl: 0, cam: 0, pressa: 1, camNova: true }), poeNaRota(), document.body.classList.add("aterra");
}
function pisaNaIlha() { // o barco encostou: volta a ser o pescador da ilha, ainda sentado com a vara na mão
	const b = bordo, R = aPe.regiao, V = vara; viagem.etapa = "pesca"; Object.assign(b, { rota: null, pose: null, empurra: false, fase: "solta", t: 0, v: 0, vel: 0, x: 0, z: 0, casa: 1, tam: B.bordo.tam, pressa: 1 });
	R.modelo.add(aPe.gente.raiz), aPe.gente.raiz.visible = true, Object.assign(aPe, { ligado: true, vx: 0, vz: 0, ritmo: 0, corre: 0, vy: 0, prepara: 0, querPular: 0, ar: false, hAntes: undefined, az: volteia(cam.az + RUMO), el: cam.el, senta: { A: {}, w: 1, fase: "bordo", t: 0, quieto: 0 } }), comecaSeco(), limpaMaos();
	V.estado = "segura", V.tira = 1, V.v.abre = V.abre = 1, U.uAPe.value = 1, camera.fov = JEITO.cam.fov, camera.updateProjectionMatrix(), mostraDePerto(R, true), convida(null), avisa();
}

// ---------- os passos dele entre o cais e o banco do barco
const doBarco = (x, y, z) => aPe.regiao.modelo.worldToLocal(barco.boat.localToWorld(V3(x, y, z)));
function barcoPerto() { const V = aPe.regiao.chaoAPe.vaga; if (!V?.porta || bordo.fase || aPe.ar || aPe.senta || varaOcupa() || cata.A) return null; const d = Math.hypot(V.porta[0] - aPe.x, V.porta[1] - aPe.z); return d < k(3.4) && abs(V.porta[2] - aPe.y) < k(.5) ? { barco: true, d, txt: "Entrar no barco" } : null; }
function entraNoBarco() { if (!barcoPerto()) return; Object.assign(bordo, { fase: "anda", t: 0, casa: 0, tam: 1, piso: null }); corpo.gesto = null; }
function noBarco(y) { const M = aPe.mapa; bordo.piso = { lisoEm: () => y, alturaEm: () => y, sobreEm: () => 0, terra: M.terra }; }
function mexeBordo(c, dt) {
	const b = bordo, V = aPe.regiao.chaoAPe.vaga, [px, pz, py] = V.porta, Q_ = B.bordo, proa = volteia(V.giro + PI / 2), forca = Math.hypot(c.x, c.y), quer_ = forca > .4 || c.pula, vira_ = (g, v) => { aPe.giro = volteia(aPe.giro + limita(volteia(g - aPe.giro) * (1 - exp(-dt * v)), dt * 8)); return abs(volteia(g - aPe.giro)) < .1; };
	b.t += dt, aPe.querPular = 0; if (b.fase === "anda") { const x = px - aPe.x, z = pz - aPe.z, d = Math.hypot(x, z); if (quer_ && b.t > .25 || b.t > 4) { b.fase = null; return; } if (d < .06) b.fase = "vira", b.t = 0; else { const v = min(1, .3 + d * 2.2) / d; caminha(x * v, z * v, false, dt); } return; }
	if (b.fase === "vira") { if (quer_) { b.fase = null; return; } const ok = vira_(V.giro, 11); caminha(0, 0, false, dt); if (ok && aPe.ritmo < .15 && b.t > .18) b.fase = "pula", b.t = 0, b.de.set(aPe.x, aPe.y, aPe.z), b.giro0 = aPe.giro; return; }
	aPe.vx = aPe.vz = 0, aPe.ritmo = aPe.corre = 0; const S = aPe.senta, T = b.tam / ESCALA, [dx, dy, dz] = Q_.deque, [sx, sy, sz] = Q_.banco, deque = doBarco(dx, dy, dz), banco = doBarco(sx, sy, sz); banco.y -= BANCO * T;
	const pisa = doBarco(sx + .56 * Q_.tam, dy, dz); // onde os pés ficam: logo na frente do banco
	const salta = (de, ate, gd, ga, TT, alto, tam0, tam1) => { const u = b.t / TT, w = min(1, max(0, (u - .18) / .82)); aPe.prepara = w > 0 ? 0 : 1; aPe.x = entre(de.x, ate.x, w), aPe.z = entre(de.z, ate.z, w), aPe.y = entre(de.y, ate.y, w) + k(alto) * 4 * w * (1 - w), aPe.vy = (ate.y - de.y + k(alto) * 4 * (1 - 2 * w)) / (TT * .82), aPe.ar = w > 0 && w < 1, aPe.giro = volteia(gd + volteia(ga - gd) * suave(.3, 1, w)), b.tam = entre(tam0, tam1, w); return w; };
	const vaiSenta = (w) => { S.w = w; const v = suave(.05, .85, w); aPe.x = entre(deque.x, banco.x, v), aPe.z = entre(deque.z, banco.z, v), aPe.y = entre(deque.y, banco.y, w) + k(.12) * sin(PI * w), aPe.giro = proa, noBarco(entre(deque.y, banco.y, w)); };
	// levantar e sentar num movimento só: os pés ficam apoiados, o tronco vai para a frente e o quadril sobe (ou desce) por cima deles; a virada é dada em dois passinhos
	const sentaOuLevanta = (u, sai) => {
		const tam = Q_.tam, baixo = (sy - dy) / tam + .24, em_pe = .765, f = sai ? suave(.12, .6, u) : 1 - suave(.34, .84, u), h = sai ? suave(.24, .74, u) : 1 - suave(.4, .88, u), solto = sai ? suave(0, .14, u) : 1 - suave(.86, 1, u);
		const [p1, p2] = sai ? [[.42, .66], [.66, .92]] : [[.02, .24], [.24, .46]], passo = [suave(...p1, u), suave(...p2, u)], ergue = [p1, p2].map(([a, b_]) => sin(PI * min(1, max(0, (u - a) / (b_ - a))))), gira_ = (passo[0] + passo[1]) / 2;
		const fora = V.giro + PI, chega = V.giro + PI / 2 * .5; aPe.giro = sai ? volteia(proa + volteia(fora - proa) * .8 * gira_) : volteia(chega + volteia(proa - chega) * gira_);
		const onde = doBarco(entre(sx, sx + .56 * tam, f), dy, entre(sz, dz, f)), frente_ = .56 * (1 - f), vira = cos(volteia(aPe.giro - proa)), lean = sai ? .52 * suave(.02, .3, u) * (1 - suave(.42, .86, u)) : .6 * suave(.26, .56, u) * (1 - suave(.7, .98, u));
		S.w = sai ? 1 - suave(0, .5, u) : suave(.5, 1, u), aPe.x = onde.x, aPe.z = onde.z, aPe.y = entre(entre(deque.y, banco.y, 1 - f), deque.y, h), noBarco(aPe.y);
		b.pose = { senta: 1 - solto, y: deque.y, h: entre(baixo, em_pe, h) - .05 * sin(PI * gira_) * (sai ? 1 : .6), inclina: lean + .08 * solto * (1 - f), vira: sai ? .34 * suave(.3, .5, u) * (1 - suave(.62, .92, u)) : -.2 * suave(.04, .2, u) * (1 - suave(.3, .5, u)), olha: sai ? .75 * suave(.05, .3, u) * (1 - suave(.5, .92, u)) : -.5 * suave(.2, .4, u) * (1 - suave(.52, .76, u)),
			pes: [0, 1].map((i) => { const w = 1 - f, e = ergue[i]; return { z: max(-.3, w * entre(.56, .47, 1 - solto) / .56 * .56 * vira) + (sai ? -.1 : .08) * e * (1 - w), y: .13 * e, gira: .3 * e }; }),
			/* a mão direita leva a vara do colo para as costas e de volta (S.w) enquanto a esquerda apoia */ mao: sai ? 1 - suave(.4, .6, u) : suave(.34, .56, u), apoia: sai ? suave(0, .16, u) : suave(.34, .5, u) * (1 - suave(.84, 1, u)), abre: sai ? suave(.42, .62, u) * (1 - suave(.86, 1, u) * .6) : suave(0, .14, u) * (1 - suave(.36, .56, u)) * .7, braco: sai ? 1 : 0 };
	};
	if (b.fase === "pula") { const w = salta(b.de, pisa, b.giro0, V.giro + PI / 2 * .5, .95, .8, 1, Q_.tam); if (w > .45) noBarco(deque.y); if (w >= 1) b.fase = "firma", b.t = 0, aPe.y = deque.y, aPe.vy = 0, pousa(4.6), b.desce.v = -.75 * Q_.peso, b.rola.v = -.42 * Q_.peso, sente("feliz", 1.4); }
	else if (b.fase === "firma") { aPe.x = pisa.x, aPe.z = pisa.z, aPe.y = deque.y, noBarco(deque.y); if (b.t > .26) b.fase = "senta", b.t = 0, aPe.senta = { A: {}, w: 0, fase: "bordo", t: 0, quieto: 0 }; }
	else if (b.fase === "senta") { sentaOuLevanta(b.t / 1.3, false); if (b.t > 1.02 && !b.empurra) b.empurra = true, b.desce.v -= .16, b.rola.v += .06; if (b.t > 1.3) b.pose = null, b.empurra = false, b.fase = "casa", b.t = 0, corpo.estica.v -= .5, b.desce.v -= .12, vara.estado !== "segura" && muda("pega"); }
	else if (b.fase === "casa") { vaiSenta(1), b.casa = suave(.1, 1, b.t); if (b.t > 1.15) return assumeBarco(); }
	else if (b.fase === "solta") { vaiSenta(1), b.casa = 1 - suave(.1, .85, b.t); if (b.t > .2 && vara.estado === "segura") muda("guarda"); if (b.t > .95) b.fase = "levanta", b.t = 0; }
	else if (b.fase === "levanta") { sentaOuLevanta(b.t / 1.25, true); if (b.t > .36 && !b.empurra) b.empurra = true, b.desce.v -= .2 * Q_.peso, b.rola.v -= .16 * Q_.peso; if (b.t > 1.25) b.pose = null, b.empurra = false, b.fase = "sobe", b.t = 0, b.giro0 = aPe.giro, aPe.senta = null; }
	else if (b.fase === "sobe") { const w = salta(pisa, { x: px, y: py, z: pz }, b.giro0, V.giro + PI, 1, 1, Q_.tam, 1); if (w > 0 && !b.empurra) b.empurra = true, b.desce.v = -.6 * Q_.peso, b.rola.v = -.3 * Q_.peso; w > .55 ? b.piso = null : noBarco(deque.y); if (w >= 1) Object.assign(b, { fase: null, piso: null, empurra: false, tam: 1 }), Object.assign(aPe, { x: px, z: pz, ar: false, vy: 0, hAntes: undefined }), aPe.y = chaoDele(aPe.mapa), pousa(4.2), sente("feliz", 1.6); return; }
	// a câmera vai para o lado do mar, para o barco sair vindo na direção dela
	if (c.ox || c.oy) b.solta_ = true; if (b.fase === "pula" && b.t <= dt * 1.5) b.solta_ = false; if (!b.solta_ && (b.fase === "pula" || b.fase === "firma" || b.fase === "senta" || b.fase === "casa")) { const l = 1 - exp(-dt * 1.5); aPe.az = volteia(aPe.az + volteia(RUMO + .25 - aPe.az) * l), aPe.el += (.16 - aPe.el) * l; }
}

// ---------- na mesma pose: cabeça, vara e mãos dele vão para onde estão as do pescador do barco
const EIXOS = new J.Matrix4();
function encaixaCabeca() {
	const g = aPe.gente, w = bordo.casa; g.cabeca.position.set(0, 1.46, 0); if (w <= 0) return; g.tronco.rotation.x += .1 * w; const c = barco.boat.getObjectByName("fisher-head"); c.updateWorldMatrix(true, false), g.raiz.updateWorldMatrix(true, true);
	const inv = g.tronco.matrixWorld.clone().invert(), p = V3().setFromMatrixPosition(c.matrixWorld).applyMatrix4(inv), y = V3(0, 1, 0).transformDirection(c.matrixWorld).transformDirection(inv), z = V3(0, 0, 1).transformDirection(c.matrixWorld).transformDirection(inv), x = y.clone().cross(z);
	ANTES.quaternion.setFromRotationMatrix(EIXOS.makeBasis(x, y, z)); const q = ANTES.quaternion.clone().multiply(giroDe(0, -.08, 0)); g.cabeca.position.lerp(p, w), g.cabeca.quaternion.slerp(q, w);
}
function varaDoBarco() { // onde está a vara do pescador do barco, no espaço do tronco dele
	const v = barco.varaDele, T = aPe.gente.tronco; v.updateWorldMatrix(true, false), T.updateWorldMatrix(true, false); const inv = T.matrixWorld.clone().invert(), eixo = (x, y, z) => V3(x, y, z).transformDirection(v.matrixWorld).transformDirection(inv);
	const y = eixo(1, -.08, 0), z = eixo(-.08, -1, 0), x = y.clone().cross(z); ANTES.quaternion.setFromRotationMatrix(EIXOS.makeBasis(x, y, z)); return [V3().setFromMatrixPosition(v.matrixWorld).applyMatrix4(inv), ANTES.quaternion.clone()];
}

// ---------- câmera da viagem: mistura a de quem anda na ilha com a do barco, sempre olhando do mesmo lado
function cameraDeBordo(dt) {
	const b = bordo; if (!dedos.size && olhou.ha > 2.5) { const l = 1 - exp(-dt * .9); quer.az += volteia(-quer.az) * l, quer.el += (NORMAL.el + .03 - quer.el) * l; }
	posicionaCamera(dt); const w = b.cam; barco.boat.localToWorld(U.uDono.value.set(B.bordo.banco[0], B.bordo.banco[1] + .9, 0)); camera.fov = entre(fovDoBarco(), JEITO.cam.fov, w);
	if (w > 0) {
		const p1 = camera.position.clone(), m1 = camera.getWorldDirection(V3()).multiplyScalar(cam.dist).add(p1), [sx, sy, sz] = B.bordo.banco, a = doBarco(sx, sy, sz); aPe.x = a.x, aPe.y = a.y - k(BANCO * B.bordo.tam), aPe.z = a.z, aPe.az = volteia(cam.az + RUMO), aPe.el = cam.el; cameraAPe(b.camNova ? 1 : dt), b.camNova = false;
		const m2 = camera.getWorldDirection(V3()).multiplyScalar(aPe.dist * ESCALA).add(camera.position); camera.position.lerp(p1, 1 - w), camera.lookAt(m2.lerp(m1, 1 - w));
	}
	camera.updateProjectionMatrix(), camera.updateMatrixWorld(), U.uCam.value.copy(camera.position);
}
