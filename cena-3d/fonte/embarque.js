// ======================================================== embarque: ele entra e sai do barco com movimento, sem tela preta
// Entrar: anda até a beira do cais, vira, pula para o barco, senta e pega a vara (é sempre o mesmo pescador: veja tripula.js); depois o barco navega até o ponto de pesca.
// Sair: com o barco dentro da vaga de luz, recolhe a linha, encosta, guarda a vara, levanta e pula para o cais.
// Serve para qualquer ilha que preencha R.chaoAPe.vaga (cais) e para qualquer barco que tenha "bordo" em BARCOS.
const bordo = { fase: null, t: 0, piso: null, casa: 0, tam: 1, cam: 0, rota: null, s: 0, v: 0, vel: 0, x: 0, z: 0, g: -.22, lado: 1, preso: 0, cais: 999, pressa: 1, rastro: 0, desce: mola(), rola: mola(), de: V3(), giro0: 0, pose: null, perto: false, camNova: false };
const RUMO_PESCA = -.22, SAI = 4.4, BANCO = ASSENTO; // rumo do barco parado e quanto ele se afasta de lado (unidades do mundo)

// ---------- a ilha é preparada aos poucos enquanto ele pesca, para nada engasgar quando for descer
function* preparaIlha(R) { const C = R.chaoAPe; yield* montaDePerto(R); C.pecas.push([C.mais.P, C.mais.I]); yield; C.mapa = yield* mapaDeAndar(R); yield* folgaDaIlha(C.mapa); if (C.cima) { C.cima = yield* mapaDeAndar(R, C.cima); yield* folgaDaIlha(C.cima); } if (C.loja) arrumaBauDaLoja(R); arrumaCafe(R); while (!fazGato(4)) yield; C.pecas = [], C.mais = null; C.pronta = true, C.aquece = [...R.deperto.children, ...R.costa.fina]; }
function prontaIlha(R, prazo) { const C = R.chaoAPe; if (!C || C.pronta) return; C.obra ??= preparaIlha(R); const fim = performance.now() + prazo; do { if (C.obra.next().done) { C.obra = null; return; } } while (performance.now() < fim); }

// cada peça aparece por um só quadro, bem longe, para a placa de vídeo já conhecer todas quando ele chegar perto
function aqueceIlha(R) {
	const C = R?.chaoAPe, L = C?.aquece; if (!L) return; const D = R.deperto, solta = () => { for (const o of D.children) o.visible = true; D.visible = bordo.perto || aPe.ligado; };
	if (L.length === R.deperto.children.length + R.costa.fina.length) for (const q of R.mato) q.geometry.instanceCount = Math.ceil(q.total * FRACAO[Q.nivel]);
	if (aPe.ligado || bordo.perto || !L.length) { C.aquece = null, solta(); return; }
	const p = L.shift(); D.visible = p.parent === D; for (const o of D.children) o.visible = o === p; if (p.parent !== D) p.visible = true;
}

// ---------- atracar e sair da vaga (o caminho é de tracaRota, em vaga.js)
const apressa = () => { if (bordo.rota) bordo.pressa = 2; };
function navegaBordo(dt) {
	const b = bordo, R = b.rota; if (dt && !R) vigiaCais(dt); molaVai(b.desce, 0, 1.1, .26, dt), molaVai(b.rola, 0, .9, .2, dt); if (!R) return; const d = dt * b.pressa; b.t += d;
	if (b.fase === "recolhe") { if (b.t > PARTIDA) b.fase = "navega", b.t = 0; }
	else if (b.fase === "navega") { b.s = min(1, b.t / R.T); if (b.s >= 1) { if (R.ida) return poeNaRota(d), entregaLeme(); b.fase = "encosta", b.t = 0, b.rola.v += .16 * B.bordo.peso, b.desce.v -= .08; } }
	else if (b.fase === "encosta" && b.t > .45) return pisaNaIlha();
	poeNaRota(d); b.preso = R.ida ? 1 - suave(.1, 1, b.s) : suave(0, .9, b.s), b.cam = R.ida ? 1 - suave(.15, 1, b.s) : suave(.1, 1, b.s);
	if (b.perto !== b.cais < 95) b.perto = !b.perto, mostraDePerto(aPe.regiao, b.perto), U.uAPe.value = b.perto ? 1 : 0; // perto do cais valem as regras de quem está a pé: nada se desfaz na frente da câmera
}
function poeNaRota(d = 0) {
	const b = bordo, R = b.rota, [x, z, g] = pontoDaRota(R, b.s), [fx, fz] = frente(g); if (d > 0 && b.s > 0 && b.s < 1) { const anda_ = ((x - b.x) * fx + (z - b.z) * fz) / d; b.v += (anda_ - b.v) * (1 - exp(-d * 12)); } else if (b.s >= 1) b.v = R.v;
	b.x = x, b.z = z, b.g = g, b.rastro += max(0, b.v) * d, b.vel = min(1, max(0, b.v - .5) / 26), leme.v = b.v, b.cais = Math.hypot(b.x - R.V.x, b.z - R.V.z);
}
const alturaNoCais = (t) => -.14 + .05 * sin(t * 1.1) + (.12 + .22 * tempo.agitado) * sin(U.uOnda.value[0] * 2 * PI);
function poeBarco(t, dt) { // na viagem curta; amarrado no cais quem cuida é amarra()
	const b = bordo, g = barco.boat.rotation.y, preso = b.rota ? b.preso : 0, balanca = b.balanca = entre(b.balanca ?? 1, b.rota || abs(leme.v) > .4 ? 0 : 1, 1 - exp(-dt * 1.2)), ry = volteia(b.g - RUMO_PESCA) + (RUMO_PESCA - g) * (1 - balanca), vel = b.rota ? b.vel : viagem.vel;
	boiando.position.set(b.x, entre(fisica.y - .17 + .05 * vel, alturaNoCais(t), preso) + b.desce.x, b.z), boiando.rotation.set(preso * .05 * tempo.agitado * sin(U.uOnda.value[0] * 2 * PI + 1) + b.rola.x, ry, 0), U.uBarco.value.set(b.x, b.z, g + ry);
	const c = cos(ry), s = sin(ry); for (const p of [ponta, boia.position]) p.set(c * p.x + s * p.z + b.x, p.y, c * p.z - s * p.x + b.z);
	U.uBoia.value.set(boia.position.x, boia.position.z, b.rota ? 0 : U.uBoia.value.z);
}

// ---------- quem manda nele: a ilha ou o barco
function assumeBarco() { // ele acabou de sentar e pegar a vara: a viagem começa
	const b = bordo; guardaNoBarco(), aPe.ligado = false, aPe.senta = null, b.piso = null, b.casa = 0, vara.agua = null, uForcaAnel.value = 0, convidaVara(); boia.visible = true, boia.scale.setScalar(1), document.pointerLockElement && document.exitPointerLock();
	Object.assign(b, { rota: tracaRota(true), fase: "navega", t: 0, s: 0, v: 0, preso: 1, cam: 1, pressa: 1, perto: true, camNova: false }), viagem.etapa = "manobra", viagem.alvo = regiaoAgora.id; leme.seg = 0, cam.az = quer.az = volteia(aPe.az), cam.el = quer.el = max(LIM.el[0], aPe.el), cam.dist = quer.dist = NORMAL.dist, olhou.ha = 99, poeNaRota();
}
function saiDaVaga() { rebase(), bordo.cais = 999, leme.wx = leme.wz = leme.w = leme.v = 0, pescaria.e = "livre", viagem.etapa = "pesca"; bordo.lado = 1; const V = berco(), S = lado_(V.g), q = SAI + (B.meia[1] - 1.12) * 1.5; bordo.g = V.g, deslizaMundo(V.x + S[0] * q, V.z + S[1] * q), mexeRegioes(U.uT.value), cam.az = quer.az = volteia(V.g - PI / 2); } // atalho "Voltar ao barco": aparece ao lado do cais
const pediuLeme = { sim: false };
function entregaLeme() { // saiu do cais: daqui para a frente quem dirige é o jogador
	const b = bordo, v = b.v, [fx, fz] = frente(b.g); rebase(), Object.assign(b, { rota: null, fase: null, v: 0, vel: 0, cam: 0, pressa: 1 }), Object.assign(leme, { wx: fx * v, wz: fz * v, v, w: 0, dentro: 0, parado: 0 }), limpaMaos(), camera.fov = fovDoBarco(), camera.updateProjectionMatrix(), viagem.etapa = "pesca", viagem.t = 0, pescaria.e = "livre", mexeRegioes(U.uT.value), document.body.classList.remove("aterra"), convida(null), avisa(), rotulos();
}
let olhouCais = 0;
function vigiaCais(dt) { // navegando: perto do cais liga os detalhes da praia e convida para descer
	const b = bordo; if (aPe.ligado || b.fase) return; const R = regiaoAgora.chaoAPe?.pronta && distancia(regiaoAgora) < 520 ? regiaoAgora : null, d = R ? (aPe.regiao = R, b.cais = Math.hypot(berco().x, berco().z)) : b.cais = 999, perto = d < (b.perto ? 105 : 95); if (perto !== b.perto) b.perto = perto, mostraDePerto(aPe.regiao, perto), U.uAPe.value = perto ? 1 : 0;
	if ((olhouCais -= dt) > 0) return; olhouCais = .1; convida(R && R === regiaoAgora && noLeme() && pescaria.e !== "puxa" && podeAtracar(R) ? { txt: "Atracar", cais: true } : podeGole());
}
const podeAtracar = (R) => naVaga(R) && abs(leme.v) < VAGA.rapido;
function saiDoBarco() { // só de dentro da vaga
	if (bordo.fase || aPe.ligado || !podeDescer()) return; const R = regiaoAgora; prontaIlha(R, Infinity), aPe.regiao = R; if (!naVaga(R)) return recado("Pare na vaga iluminada, ao lado do cais"); if (!podeAtracar(R)) return recado("Mais devagar para atracar"); const rota = tracaRota(false);
	aPe.mapa = R.chaoAPe.mapa; const linha_ = linhaFora(); viagem.etapa = "manobra", viagem.alvo = R.id, pescaria.e = "livre", abre(), liga(false), prendeMouse(), document.activeElement?.blur?.(), convida(null);
	Object.assign(bordo, { rota, fase: linha_ ? "recolhe" : "navega", t: 0, s: 0, v: leme.v, preso: 0, cam: 0, pressa: 1, camNova: true }), poeNaRota(), document.body.classList.add("aterra");
}
function pisaNaIlha() { // o barco encostou: ele ainda está sentado, com a vara na mão
	const b = bordo, R = aPe.regiao, V = vara; viagem.etapa = "pesca"; Object.assign(b, { rota: null, pose: null, empurra: false, fase: "solta", t: 0, v: 0, vel: 0, x: 0, z: 0, casa: 1, tam: B.bordo.tam, pressa: 1 });
	varaNaMao(), R.modelo.add(aPe.gente.raiz), aPe.gente.raiz.visible = true, Object.assign(aPe, { ligado: true, vx: 0, vz: 0, ritmo: 0, corre: 0, vy: 0, prepara: 0, querPular: 0, ar: false, hAntes: undefined, az: cam.az, el: cam.el, senta: { A: {}, w: 1, fase: "bordo", t: 0, quieto: 0 } }), comecaSeco(), limpaMaos();
	V.estado = "segura", V.tira = 1, V.v.abre = V.abre = 1, U.uAPe.value = 1, camera.fov = JEITO.cam.fov, camera.updateProjectionMatrix(), mostraDePerto(R, true), convida(null), avisa();
}

// ---------- os passos dele entre o cais e o banco do barco
const doBarco = (x, y, z) => aPe.regiao.modelo.worldToLocal(barco.boat.localToWorld(V3(x, y, z)));
function barcoPerto() { const V = aPe.regiao.chaoAPe.vaga; if (!V?.porta || bordo.fase || aPe.ar || aPe.senta || varaOcupa() || cata.A) return null; const [px, pz, py] = portaDe(), d = Math.hypot(px - aPe.x, pz - aPe.z); return d < k(3.4) && abs(py - aPe.y) < k(.5) ? { barco: true, d, txt: "Entrar no barco" } : null; }
function entraNoBarco() { if (!barcoPerto()) return; Object.assign(bordo, { fase: "anda", t: 0, espera: 0, casa: 0, tam: 1, piso: null }); corpo.gesto = null; }
const pisoLiso = (y) => ({ lisoEm: () => y, alturaEm: () => y, sobreEm: () => 0, terra: aPe.mapa?.terra }), noBarco = (y) => { bordo.piso = pisoLiso(y); };
function mexeBordo(c, dt) {
	const b = bordo, V = aPe.regiao.chaoAPe.vaga, [px, pz, py] = portaDe(), Q_ = B.bordo, l_ = bordo.lado, proa = volteia(V.giro + l_ * PI / 2), forca = Math.hypot(c.x, c.y), quer_ = forca > .4 || c.pula, vira_ = (g, v) => { aPe.giro = volteia(aPe.giro + limita(volteia(g - aPe.giro) * (1 - exp(-dt * v)), dt * 8)); return abs(volteia(g - aPe.giro)) < .1; };
	b.t += dt, aPe.querPular = 0; if (b.fase === "anda") { const x = px - aPe.x, z = pz - aPe.z, d = Math.hypot(x, z); if (quer_ && b.t > .25 || b.t > 4) { b.fase = null; return; } if (d < .06) b.fase = "vira", b.t = 0; else { const v = min(1, .3 + d * 2.2) / d; caminha(x * v, z * v, false, dt); } return; }
	if (b.fase === "vira") { if (quer_) { b.fase = null; return; } const ok = vira_(V.giro, 11); caminha(0, 0, false, dt); if (ok && aPe.ritmo < .15 && b.t > .18) b.fase = "pula", b.t = 0, b.de.set(aPe.x, aPe.y, aPe.z), b.giro0 = aPe.giro; return; }
	aPe.vx = aPe.vz = 0, aPe.ritmo = aPe.corre = 0; let S = aPe.senta; const T = b.tam / ESCALA, S_ = B.tam, [dx, dy, dz] = Q_.deque, [sx, sy, sz] = Q_.banco, deque = doBarco(dx, dy, dz), banco = doBarco(sx, sy, sz); banco.y -= BANCO * T; if (b.casa > 0) banco.lerp(doBarco(sx, sy - BANCO * Q_.tam / S_, sz), b.casa);
	const px_ = sx + .56 * Q_.tam / S_, pisa = doBarco(px_, dy, dz), zb = -l_ * Q_.borda, cai = Q_.borda ? doBarco(Q_.cai, pisoDoBarco(Q_.cai, zb), zb) : pisa; // onde os pés ficam: logo na frente do banco; nos barcos largos ele cai na beirada e anda até lá
	const salta = (de, ate, gd, ga, TT, alto, tam0, tam1) => { const u = b.t / TT, w = min(1, max(0, (u - .18) / .82)); aPe.prepara = w > 0 ? 0 : 1; aPe.x = entre(de.x, ate.x, w), aPe.z = entre(de.z, ate.z, w), aPe.y = entre(de.y, ate.y, w) + k(alto) * 4 * w * (1 - w), aPe.vy = (ate.y - de.y + k(alto) * 4 * (1 - 2 * w)) / (TT * .82), aPe.ar = w > 0 && w < 1, aPe.giro = volteia(gd + volteia(ga - gd) * suave(.3, 1, w)), b.tam = entre(tam0, tam1, w); return w; };
	const vaiSenta = (w) => { S.w = w; const v = suave(.05, .85, w); aPe.x = entre(deque.x, banco.x, v), aPe.z = entre(deque.z, banco.z, v), aPe.y = entre(deque.y, banco.y, w) + k(.12) * sin(PI * w), aPe.giro = proa, noBarco(entre(deque.y, banco.y, w)); };
	// levantar e sentar num movimento só: os pés ficam apoiados, o tronco vai para a frente e o quadril sobe (ou desce) por cima deles; a virada é dada em dois passinhos
	const sentaOuLevanta = (u, sai) => {
		const tam = Q_.tam, baixo = (sy - dy) * S_ / tam + .24, em_pe = .765, f = sai ? suave(.12, .6, u) : 1 - suave(.34, .84, u), h = sai ? suave(.24, .74, u) : 1 - suave(.4, .88, u), solto = sai ? suave(0, .14, u) : 1 - suave(.86, 1, u);
		const [p1, p2] = sai ? [[.42, .66], [.66, .92]] : [[.02, .24], [.24, .46]], passo = [suave(...p1, u), suave(...p2, u)], ergue = [p1, p2].map(([a, b_]) => sin(PI * min(1, max(0, (u - a) / (b_ - a))))), gira_ = (passo[0] + passo[1]) / 2;
		const fora = V.giro + PI, chega = V.giro + l_ * PI / 2 * .5; aPe.giro = sai ? volteia(proa + volteia(fora - proa) * .8 * gira_) : volteia(chega + volteia(proa - chega) * gira_);
		const onde = doBarco(entre(sx, px_, f), dy, entre(sz, dz, f)), frente_ = .56 * (1 - f), vira = cos(volteia(aPe.giro - proa)), lean = sai ? .52 * suave(.02, .3, u) * (1 - suave(.42, .86, u)) : .6 * suave(.26, .56, u) * (1 - suave(.7, .98, u));
		S.w = sai ? 1 - suave(0, .5, u) : suave(.5, 1, u), aPe.x = onde.x, aPe.z = onde.z, aPe.y = entre(entre(deque.y, banco.y, 1 - f), deque.y, h), noBarco(aPe.y);
		b.pose = { senta: 1 - solto, y: deque.y, h: entre(baixo, em_pe, h) - .05 * sin(PI * gira_) * (sai ? 1 : .6), inclina: lean + .08 * solto * (1 - f), vira: sai ? .34 * suave(.3, .5, u) * (1 - suave(.62, .92, u)) : -.2 * suave(.04, .2, u) * (1 - suave(.3, .5, u)), olha: sai ? .75 * suave(.05, .3, u) * (1 - suave(.5, .92, u)) : -.5 * suave(.2, .4, u) * (1 - suave(.52, .76, u)),
			pes: [0, 1].map((i) => { const w = 1 - f, e = ergue[i]; return { z: max(-.3, w * entre(.56, .47, 1 - solto) / .56 * .56 * vira) + (sai ? -.1 : .08) * e * (1 - w), y: .13 * e, gira: .3 * e }; }),
			/* a mão direita leva a vara do colo para as costas e de volta (S.w) enquanto a esquerda apoia */ mao: sai ? 1 - suave(.4, .6, u) : suave(.34, .56, u), apoia: sai ? suave(0, .16, u) : suave(.34, .5, u) * (1 - suave(.84, 1, u)), abre: sai ? suave(.42, .62, u) * (1 - suave(.86, 1, u) * .6) : suave(0, .14, u) * (1 - suave(.36, .56, u)) * .7, braco: sai ? 1 : 0 };
	};
	// uns passos em cima do convés, numa curva que desvia do banco: da beirada até a frente dele (volta_ = o caminho contrário)
	const passeia = (volta_, fim) => {
		const P0 = [Q_.cai, zb], C = [px_ - .1, zb * .72], P1 = [px_, dz], em = (s) => [0, 1].map((i) => (1 - s) * (1 - s) * P0[i] + 2 * s * (1 - s) * C[i] + s * s * P1[i]), ds = (s) => [0, 1].map((i) => 2 * (1 - s) * (C[i] - P0[i]) + 2 * s * (P1[i] - C[i]));
		const d = (Math.hypot(C[0] - P0[0], C[1] - P0[1]) + Math.hypot(P1[0] - C[0], P1[1] - C[1])) * .93 * S_, TT = .35 + d / 3.1, u = min(1, b.t / TT), w = suave(0, 1, u), s = volta_ ? 1 - w : w, [x, z] = em(s), [ex, ez] = ds(s), h = pisoDoBarco(x, z), p = doBarco(x, h, z), vel = dt ? 6 * u * (1 - u) / TT * Math.hypot(ex, ez) * S_ : 0, q = volta_ ? -1 : 1;
		aPe.x = p.x, aPe.z = p.z, b.yc = dt ? entre(b.yc ?? h, h, 1 - exp(-dt * 14)) : h, aPe.y = doBarco(x, b.yc, z).y, noBarco(aPe.y); aPe.ritmo = min(1, vel / (JEITO.andar * .8)), aPe.passo = roda(aPe.passo + vel * dt / cicloDe(0, 0) * 2 * PI, 2 * PI);
		vira_(u < .8 ? volteia(Math.atan2(ex * q, ez * q) + bordo.g) : fim, 9); return b.t > TT + .16 && (abs(volteia(aPe.giro - fim)) < .06 || b.t > TT + .5);
	};
	if (b.fase === "pula") { const w = salta(b.de, cai, b.giro0, V.giro + l_ * PI / 2 * .5, .95, .8, 1, Q_.tam); if (w > .45) noBarco(cai.y); if (w >= 1) itemProBarco(), b.fase = "firma", b.t = 0, b.yc = undefined, aPe.y = cai.y, aPe.vy = 0, pousa(4.6), b.desce.v = -.75 * Q_.peso, b.rola.v = -.42 * Q_.peso, sente("feliz", 1.4); }
	else if (b.fase === "firma") { aPe.x = cai.x, aPe.z = cai.z, aPe.y = cai.y, noBarco(cai.y); if (b.t > .26) b.fase = Q_.borda ? "chega" : "senta", b.t = 0; }
	else if (b.fase === "chega") { if (passeia(false, V.giro + l_ * PI / 4)) b.fase = "senta", b.t = 0; }
	else if (b.fase === "senta") { S || (aPe.senta = S = { A: {}, w: 0, fase: "bordo", t: 0, quieto: 0 }); sentaOuLevanta(b.t / 1.3, false); if (b.t > 1.02 && !b.empurra) b.empurra = true, b.desce.v -= .16, b.rola.v += .06; if (b.t > 1.3) b.pose = null, b.empurra = false, b.fase = "casa", b.t = 0, corpo.estica.v -= .5, b.desce.v -= .12, vara.estado !== "segura" && muda("pega"); }
	else if (b.fase === "casa") { b.casa = suave(.1, 1, b.t), vaiSenta(1); if (b.t > 1.15) { if (faltaGato() && (b.espera = (b.espera || 0) + dt) < 9) b.t = 1.15; else return assumeBarco(); } }
	else if (b.fase === "solta") { b.casa = 1 - suave(.1, .85, b.t), vaiSenta(1); if (b.t > .2 && vara.estado === "segura") muda("guarda"); if (b.t > .95) b.fase = "levanta", b.t = 0; }
	else if (b.fase === "levanta") { sentaOuLevanta(b.t / 1.25, true); if (b.t > .36 && !b.empurra) b.empurra = true, b.desce.v -= .2 * Q_.peso, b.rola.v -= .16 * Q_.peso; if (b.t > 1.25) b.pose = null, b.empurra = false, b.fase = Q_.borda ? "volta" : "sobe", b.t = 0, b.yc = undefined, b.giro0 = aPe.giro, aPe.senta = null; }
	else if (b.fase === "volta") { if (passeia(true, V.giro + PI)) b.fase = "sobe", b.t = 0, b.giro0 = aPe.giro; }
	else if (b.fase === "sobe") { const w = salta(cai, { x: px, y: py, z: pz }, b.giro0, V.giro + PI, 1, 1, Q_.tam, 1); if (w > 0 && !b.empurra) b.empurra = true, b.desce.v = -.6 * Q_.peso, b.rola.v = -.3 * Q_.peso; w > .55 ? b.piso = null : noBarco(cai.y); if (w >= 1) Object.assign(b, { fase: null, piso: null, empurra: false, tam: 1 }), Object.assign(aPe, { x: px, z: pz, ar: false, vy: 0, hAntes: undefined }), aPe.y = chaoDele(aPe.mapa), pousa(4.2), sente("feliz", 1.6), chegouComPeixe(); return; }
	// a câmera vai para o lado do mar, para o barco sair vindo na direção dela
	if (c.ox || c.oy) b.solta_ = true; if (b.fase === "pula" && b.t <= dt * 1.5) b.solta_ = false; if (!b.solta_ && (b.fase === "pula" || b.fase === "firma" || b.fase === "chega" || b.fase === "senta" || b.fase === "casa")) { const l = 1 - exp(-dt * 1.5); aPe.az = volteia(aPe.az + volteia(ladoLivre(RUMO + .25) - aPe.az) * l), aPe.el += (.16 - aPe.el) * l; }
}

// ---------- no banco do barco (bordo.casa de 0 a 1) ele balança com o barco, e a cabeça e a vara seguem o guia do modelo
const EIXOS = new J.Matrix4();
function tombaComBarco() { const r = aPe.gente.raiz, b = barco.boat; r.parent.updateWorldMatrix(true, false), b.updateWorldMatrix(true, false); const q = (o) => { const e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => V3(...v).transformDirection(o.matrixWorld)); return ANTES.quaternion.setFromRotationMatrix(EIXOS.makeBasis(...e)).clone(); }; r.quaternion.slerp(q(r.parent).invert().multiply(q(b)).multiply(giroDe(0, PI / 2, 0)), bordo.casa); }
// o guia olha para trás sem limite quando o peixe sobe; aqui o pescoço vai até onde o de uma pessoa iria, freando macio no fim
const PESCOCO = J.grupo(); PESCOCO.rotation.order = "YXZ";
const freia = (a, livre, resto) => { const f = abs(a) - livre; return f <= 0 ? a : Math.sign(a) * (livre + resto * (1 - exp(-f / resto))); };
function pescocoDeGente(q) { PESCOCO.quaternion.copy(q); const r = PESCOCO.rotation; r.set(r.x > 0 ? freia(r.x, .33, .16) : freia(r.x, .16, .14), freia(r.y, .7, .22), freia(r.z, .14, .1)); return PESCOCO.quaternion; }
function encaixaCabeca() {
	const g = aPe.gente, w = bordo.casa * (aPe.ligado ? 1 : 1 - aBordo.anda); if (w <= 0) return; g.tronco.rotation.x += (.06 - barco.homem.rotation.z) * w; const c = barco.boat.getObjectByName("fisher-head"); c.updateWorldMatrix(true, false), g.raiz.updateWorldMatrix(true, true);
	const inv = g.tronco.matrixWorld.clone().invert(), y = V3(0, 1, 0).transformDirection(c.matrixWorld).transformDirection(inv), z = V3(0, 0, 1).transformDirection(c.matrixWorld).transformDirection(inv), x = y.clone().cross(z);
	ANTES.quaternion.setFromRotationMatrix(EIXOS.makeBasis(x, y, z)); g.cabeca.quaternion.slerp(pescocoDeGente(ANTES.quaternion.clone().multiply(giroDe(0, -.08, 0))), w);
}
function varaDoBarco(T = aPe.gente.tronco) { // onde o guia segura a vara, no espaço do tronco dele (ou de outra peça)
	const v = barco.varaDele; v.updateWorldMatrix(true, false), T.updateWorldMatrix(true, false); const inv = T.matrixWorld.clone().invert(), eixo = (x, y, z) => V3(x, y, z).transformDirection(v.matrixWorld).transformDirection(inv);
	const y = eixo(1, -.08, 0), z = eixo(-.08, -1, 0), x = y.clone().cross(z); ANTES.quaternion.setFromRotationMatrix(EIXOS.makeBasis(x, y, z)); return [V3().setFromMatrixPosition(v.matrixWorld).applyMatrix4(inv), ANTES.quaternion.clone()];
}

// com ele no banco dos barcos de cabine, a câmera não passa para trás da cabine: fica no lado livre mais perto do pedido
function ladoLivre(az) { if (!qual) return az; const [fx, fz] = frente(bordo.g), proa = Math.atan2(fx, fz), r = volteia(az - proa), Q_ = B.bordo, lim = aPe.ligado ? entre(1.45, 2.2, suave(Q_.cai, Q_.banco[0], barco.boat.worldToLocal(aPe.regiao.modelo.localToWorld(V3(aPe.x, aPe.y, aPe.z))).x)) : 2.2; return abs(r) > lim ? volteia(proa + Math.sign(r) * lim) : az; } // quanto mais perto da cabine, menos ela dá a volta
// a cabine também é parede para a câmera de quem anda no cais ao lado
function paredeDoBarco() { const c = B.cabine; if (!c) return null; const p = doBarco((c[0] + c[1]) / 2, 0, 0), s = B.tam / ESCALA; return { x: p.x, z: p.z, giro: bordo.g, w: (c[1] - c[0]) / 2 * s, d: c[2] * s, y0: 0, y1: p.y + c[3] * s }; }

// ---------- câmera da viagem: mistura a de quem anda na ilha com a do barco, sempre olhando do mesmo lado
function cameraDeBordo(dt) {
	const b = bordo; if (!dedos.size && olhou.ha > 2.5) { const l = 1 - exp(-dt * .9); quer.az += volteia(ladoLivre(0) - quer.az) * l, quer.el += (NORMAL.el + .03 - quer.el) * l; }
	if (b.cam > .05) quer.az += volteia(ladoLivre(quer.az) - quer.az) * (1 - exp(-dt * 5 * b.cam)); posicionaCamera(dt); const w = b.cam; barco.boat.localToWorld(U.uDono.value.set(B.bordo.banco[0], B.bordo.banco[1] + .9 / B.tam, 0)); camera.fov = entre(fovDoBarco(), JEITO.cam.fov, w);
	if (w > 0) {
		const p1 = camera.position.clone(), m1 = camera.getWorldDirection(V3()).multiplyScalar(cam.dist).add(p1), [sx, sy, sz] = B.bordo.banco, a = doBarco(sx, sy, sz); aPe.x = a.x, aPe.y = a.y - k(BANCO * B.bordo.tam), aPe.z = a.z, aPe.az = cam.az, aPe.el = cam.el; cameraAPe(b.camNova ? 1 : dt), b.camNova = false;
		const m2 = camera.getWorldDirection(V3()).multiplyScalar(aPe.dist * ESCALA).add(camera.position); camera.position.lerp(p1, 1 - w), camera.lookAt(m2.lerp(m1, 1 - w));
	}
	camera.updateProjectionMatrix(), camera.updateMatrixWorld(), U.uCam.value.copy(camera.position);
}
