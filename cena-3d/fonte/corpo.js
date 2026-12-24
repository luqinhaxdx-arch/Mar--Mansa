// ======================================================== corpo: andar, correr, morro, parado e pulo
// Os pés mandam: cada um fica preso no chão enquanto apoia e só então dá o passo; pernas, quadril e tronco se ajeitam em volta. Medidas em metros do pescador.
const PERNA = .36, CANELA = .3, TORNOZELO = .13, PONTA = .3, CALCANHAR = .18, LADO = .21, SOLA = [-.16, .08, .3];
const mola = () => ({ x: 0, v: 0 }), molaVai = (m, alvo, vezes, freio, dt) => { if (!dt) { m.x = alvo, m.v = 0; return alvo; } const w = 2 * PI * vezes; for (let i = 0, n = Math.ceil(dt / .008), h = dt / n; i < n; i++) m.v += ((alvo - m.x) * w * w - 2 * freio * w * m.v) * h, m.x += m.v * h; return m.x; };
const limita = (v, m) => max(-m, min(m, v));
const corpo = { rampa: 0, acel: 0, vira: 0, vf: 0, giro: 0, baixa: 0, ar: 0, anda: 0, inclina: mola(), tomba: mola(), agacha: mola(), estica: mola(), pes: [0, 1].map(() => ({ dh: 0, inc: 0, wx: 0, wz: 0, s: -1, de: 0, f: 0 })), parado: 0, gesto: null, gt: 0, gp: 0, vez: 0, espera: 4.5 };

// ---------- o passo: fase 0 = calcanhar toca o chão; até "apoio" o pé fica preso; depois passa para a frente
const cicloDe = (corre, rampa) => entre(1.6, 3.1, corre) * (1 - .32 * max(0, rampa) - .24 * max(0, -rampa));
function passada(f, S, apoio, c, rampa) {
	if (f < apoio) { const u = f / apoio; return [S * (entre(.5, .43, c) - u), 0, -.3 * (1 - suave(0, .2, u)) * (1 - .6 * c) + entre(.55, .75, c) * suave(.62, 1, u), 1]; }
	const u = (f - apoio) / (1 - apoio), e = u * u * (3 - 2 * u); return [S * (entre(.5, .43, c) - 1 + e), (entre(.12, .3, c) + .2 * max(0, rampa) + .05 * max(0, -rampa)) * sin(PI * u ** .85), entre(.55, .95, c) * (1 - suave(0, .55, u)) - .3 * suave(.6, 1, u) * (1 - .6 * c), 0];
}
// resolve quadril e joelho para o tornozelo cair no lugar
function dobraPerna(par, z, y, gira, inc, altoQ, sentado) {
	const p = abs(gira), ay = TORNOZELO * cos(p) + (gira > 0 ? PONTA : CALCANHAR) * sin(p), az = gira > 0 ? PONTA * (1 - cos(p)) + TORNOZELO * sin(p) : -CALCANHAR * (1 - cos(p)) - TORNOZELO * sin(p);
	const tras = -(z + az), desce_ = altoQ - y - ay, d = min(PERNA + CANELA - .003, max(.24, Math.hypot(tras, desce_))), J2 = Math.acos(limita((d * d - PERNA * PERNA - CANELA * CANELA) / (2 * PERNA * CANELA), 1)), X = Math.atan2(tras, max(.04, desce_)) - Math.atan2(CANELA * sin(J2), PERNA + CANELA * cos(J2)), pe = limita(gira - inc - X - J2, 1.3);
	const w = sentado.w; par[0].rotation.set(entre(X, sentado.x, w), 0, 0), par[1].rotation.x = entre(J2, sentado.j, w), par.pe.rotation.x = entre(pe, sentado.pe, w);
}
// leva a mão até um ponto do tronco, dobrando o cotovelo para o lado do "polo"
function levaMao(par, alvo, polo, w, ombro = 0) { // ombro: quanto ele pode ir junto quando o braço não alcança
	if (w < .002) return; if (ombro) { const f = alvo.clone().sub(par[0].position), c = f.length(), falta_ = c - .685; if (falta_ > 0) par[0].position.addScaledVector(f, min(ombro, falta_) * w / c); } const U0 = par[1].position, L1 = U0.length(), H0 = V3(0, -.34, .01), L2 = H0.length(), d = alvo.clone().sub(par[0].position), D = min(L1 + L2 - .004, max(.12, d.length())), n = d.normalize(), p = polo.clone().addScaledVector(n, -polo.dot(n)).normalize(), c = limita((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), 1);
	const E = n.clone().multiplyScalar(L1 * c).addScaledVector(p, L1 * sqrt(1 - c * c)), q1 = par[0].quaternion.clone().setFromUnitVectors(U0.clone().normalize(), E.clone().normalize()), F = n.multiplyScalar(D).sub(E).normalize().applyQuaternion(q1.clone().invert()), q2 = q1.clone().setFromUnitVectors(H0.normalize(), F);
	par[0].quaternion.slerp(q1, w), par[1].quaternion.slerp(q2, w);
}

// ---------- parado: de tempos em tempos olha o mar com as mãos na cintura ou ajeita o chapéu
const GESTOS = { mar: 6.5, chapeu: 2.8 };
function escolheGesto(dt, livre) {
	const K = corpo; K.parado = livre ? K.parado + dt : 0; if (!livre) K.espera = 4.5;
	if (K.gesto && (!livre || K.gt > GESTOS[K.gesto])) { K.gp -= dt * (livre ? 3 : 7); if (K.gp <= 0) K.gesto = null, K.gp = 0; }
	else if (K.gesto) K.gt += dt, K.gp = min(1, K.gp + dt * 2.6);
	else if (livre && K.parado > K.espera && molha.roupa < .45 && cara.agora !== "sono") K.gesto = K.vez++ % 2 ? "chapeu" : "mar", K.gt = K.gp = 0, K.espera = K.parado + GESTOS[K.gesto] + 5 + 5 * acaso(K.vez);
	return K.gesto ? suave(0, 1, K.gp) : 0;
}
// para que lado fica o mar, contado a partir da frente dele
function ladoDoMar() { const T = aPe.mapa.terra, e = 2.5, gx = T.aguaEm(aPe.x - e, aPe.z) - T.aguaEm(aPe.x + e, aPe.z), gz = T.aguaEm(aPe.x, aPe.z - e) - T.aguaEm(aPe.x, aPe.z + e); return volteia(Math.atan2(gx, gz) - aPe.giro); }

function mexeCorpo(t, dt) {
	const g = aPe.gente, K = corpo, M = bordo.piso || aPe.mapa, a = aPe.ritmo, c = aPe.corre, s = sin(aPe.giro), q = cos(aPe.giro), l = (v) => dt ? 1 - exp(-dt * v) : 1, Pz = bordo.pose, sw = Pz ? Pz.senta : aPe.senta ? aPe.senta.w * (1 - suave(.1, .8, rotina.deita)) : 0, sentado = Pz ? Pz.senta : suave(.25, .85, sw), rec = aPe.senta?.A.reclina ? sentado : 0;
	// o que o corpo sente: ladeira, arrancada e curva
	const re = .32, rampa = limita((M.lisoEm(aPe.x + s * re, aPe.z + q * re) - M.lisoEm(aPe.x - s * re, aPe.z - q * re)) / (2 * re), 1.1); K.rampa += ((aPe.ar || sw ? 0 : rampa) - K.rampa) * l(7);
	const vf = (aPe.vx * s + aPe.vz * q) * ESCALA; if (dt) K.acel += (limita((vf - K.vf) / dt, 32) - K.acel) * l(13), K.vira += (limita(volteia(aPe.giro - K.giro) / dt, 7) - K.vira) * l(10); else K.acel = K.vira = 0; K.vf = vf, K.giro = aPe.giro;
	K.ar += ((aPe.ar ? 1 : 0) - K.ar) * l(aPe.ar ? 22 : 26); const sobe = max(0, K.rampa) * a, desce_ = max(0, -K.rampa) * a, chao_ = 1 - K.ar;
	const inc = molaVai(K.inclina, (.05 * a + .17 * c * a + .4 * sobe - .24 * desce_ + limita(K.acel * .011, .17)) * chao_ + K.ar * limita(aPe.vy * ESCALA * .02, .12), 2.6, .5, dt), tom = molaVai(K.tomba, -limita(K.vira * .055 * (.35 + c) * a, .26), 2.8, .6, dt), aga = molaVai(K.agacha, aPe.prepara > 0 ? -.2 : (vara.baixa || 0) + cata.baixa, aPe.prepara > 0 || cata.baixa ? 6 : 3.4, .55, dt), est = molaVai(K.estica, 0, 3.8, .42, dt);
	// pés
	const f0 = aPe.passo / (2 * PI), apoio = entre(.56, .35, c), S = cicloDe(c, K.rampa) * apoio, W = K.anda = dt ? suave(.1, .45, a) : a, em = (lado, frente) => (M.alturaEm(aPe.x + (q * lado + s * frente) / ESCALA, aPe.z + (q * frente - s * lado) / ESCALA) - aPe.y) * ESCALA; let baixa = 0;
	const pes = K.pes.map((p, i) => {
		const lado = i ? -LADO : LADO, f = roda(f0 + i * .5, 1), [gz, gy, gg, firme] = passada(f, S, apoio, c, K.rampa); let z = 0, y = 0;
		if (!dt || W > .97 || aPe.ar || sw || Pz) p.s = -1, p.wx = aPe.x + (q * lado + s * gz * W) / ESCALA, p.wz = aPe.z + (q * gz * W - s * lado) / ESCALA;
		else { // parando: cada pé fica onde estava e, um de cada vez, volta para debaixo dele
			z = limita(((p.wx - aPe.x) * s + (p.wz - aPe.z) * q) * ESCALA, .6); const x_ = ((p.wx - aPe.x) * q - (p.wz - aPe.z) * s) * ESCALA - lado;
			if (p.s < 0 && Math.hypot(z, x_) > .09 && W < .3 && K.pes[1 - i].s < 0) p.s = 0, p.de = z;
			if (p.s >= 0) { p.s += dt / .19; const u = min(1, p.s); z = entre(p.de, 0, u * u * (3 - 2 * u)), y = .09 * sin(PI * u); if (u >= 1) p.s = -1, p.wx = aPe.x + q * lado / ESCALA, p.wz = aPe.z - s * lado / ESCALA; }
		}
		z = entre(z, gz, W), y = entre(y, gy, W); let gira = gg * W; if (K.ar > .01) { const cai = suave(2, -4, aPe.vy * ESCALA); z = entre(z, (i ? -.2 : .2) * (1 - .5 * cai) + .08 * cai, K.ar), y = entre(y, entre(i ? .1 : .27, .02, cai), K.ar), gira = entre(gira, entre(.5, .12, cai), K.ar); }
		const [A, B_, C_] = SOLA.map((d) => em(lado, z + d)), dh = limita(max(B_, (A + C_) / 2), .6), ic = limita(Math.atan2(C_ - A, SOLA[2] - SOLA[0]), .7), lp = l(aPe.ar ? 60 : 26); p.dh += (dh - p.dh) * lp, p.inc += (ic - p.inc) * lp;
		if (Pz) z = Pz.pes[i].z, y = Pz.pes[i].y, gira = Pz.pes[i].gira, p.dh = p.inc = 0; else if (dt && !sw && !aPe.ar) pisou(i, aPe.x + (q * lado + s * (z + .08)) / ESCALA, aPe.z + (q * (z + .08) - s * lado) / ESCALA, molha.t, a > .35 && p.f - f > .5); p.f = f;
		const solo = p.dh * chao_ + K.ar * max(p.dh, -9) * (aPe.ar ? 0 : 1); baixa = min(baixa, solo * entre(1, .3, W * (1 - firme))); return { z, y: y + solo, gira, inc: p.inc * chao_, piso: p.dh };
	});
	K.baixa += (baixa * chao_ - K.baixa) * l(15);
	const bate = entre(-cos(4 * PI * f0), -cos(4 * PI * (f0 - .17)), c), respira = sin(t * 2.1) * (1 - a), alto = entre(entre(.765 + .005 * respira, entre(.712 + .024 * bate, .7 + .06 * bate, c) - .05 * sobe - .035 * desce_, W), .74, K.ar) + K.baixa + aga * (1 - sentado), H_ = Pz ? Pz.h + aga * .5 * (1 - sentado) : entre(max(.4, alto), ASSENTO + .24, sentado);
	const bal = (i) => (1 - bordo.casa) * sentado * .2 * sin(t * 1.9 + i * 2.5) * suave(-.3, .5, sin(t * .23 + 1)); g.pernas.forEach((par, i) => { const p = pes[i], y = K.ar > .01 && aPe.ar ? max(p.y, p.piso) : p.y; dobraPerna(par, p.z, y, p.gira, p.inc, H_, { w: sentado, x: entre(-1.42, -1.36, rec), j: entre(1.02 + bal(i), .16, rec), pe: entre(.12 + .5 * bal(i), -.15 + .5 * bal(i), rec) }); par[0].rotation.z = (i ? -1 : 1) * .1 * sentado; });
	// tronco: balança para o pé de apoio e gira contra as pernas
	const vai = sin(2 * PI * f0) * a * chao_, vem = cos(2 * PI * f0) * a * chao_, peso = (1 - a) * chao_ * (1 - sentado) * sin(t * .43), ges = escolheGesto(dt, a < .08 && !aPe.ar && !aPe.senta && !bordo.fase && !cata.A && !rotina.A && !rotina.gole && vara.estado === "costas" && !!dt), G = K.gesto, u = G ? K.gt / GESTOS[G] : 0; if (G === "mar" && !K.gt) K.mar = limita(ladoDoMar(), 1.15);
	const mar = G === "mar" ? ges : 0, cha = G === "chapeu" ? ges * suave(0, .22, u) * (1 - suave(.78, 1, u)) : 0, puxao = cha * sin(PI * suave(.38, .62, u)), olha = mar * (K.mar || 0) + sentado * .3 * sin(t * .21) * suave(.9, 1, sw);
	g.quadril.position.set(0, H_ - .08, 0), g.quadril.rotation.set(0, -.07 * vem, 0);
	g.pernas.forEach((par) => { par[0].rotation.y = .07 * vem; });
	g.tronco.position.set((.034 * vai * (1 - .5 * c) + .02 * peso), 0, .05 * sobe - .02 * desce_), g.tronco.rotation.set(inc * (1 - sentado) - entre(.1, .6, rec) * sentado - .06 * mar, (.11 + .07 * c) * vem + .3 * olha * (1 - sentado), -.045 * vai - .02 * peso + tom), g.tronco.scale.set(1 - est * .5, 1 + .012 * respira * (1 + sentado * .6) + est, 1 - est * .5);
	g.cabeca.rotation.set(-inc * .72 * (1 - sentado) - .02 * a + .02 * sin(t * .9) + .06 * puxao - .05 * mar + .42 * rec, -(.1 + .06 * c) * vem + limita(K.vira * .07, .3) * a + .16 * sin(t * .37) * (1 - a) * (1 - mar) + .72 * olha, -tom * .6 + .02 * vai + .34 * cha - .06 * puxao);
	if (Pz) g.tronco.rotation.x += Pz.inclina, g.tronco.rotation.y += Pz.vira, g.cabeca.rotation.x -= Pz.inclina * .62, g.cabeca.rotation.y += Pz.olha;
	// braços: soltos, contra as pernas; abrem na descida e no ar
	g.bracos.forEach((par, i) => {
		const e = i ? -1 : 1, f = 2 * PI * (f0 + i * .5 - .03), x = cos(f) * a * chao_; par[0].position.set(e * .4, .84, 0), par[0].rotation.set((.44 + .42 * c + .2 * sobe) * x + .03 * sin(t * 1.7 + i) + .1 * c * a - inc * .5 - .55 * K.ar, 0, e * (.14 + .05 * a + .34 * desce_ + .95 * K.ar + .012 * respira)), par[1].rotation.set(-.16 - a * (.2 + 1.05 * c + .5 * sobe) - .14 * a * cos(f) - .45 * K.ar, 0, 0);
		if (mar) levaMao(par, V3(e * .5, .34, .1), V3(e, .1, -.75), mar); if (cha && i) levaMao(par, V3(-.62, 1.47 + .05 * puxao, .26 + .05 * puxao), V3(-1, -.5, .1), cha);
		if (Pz) { par[0].rotation.x -= Pz.abre * .25, par[0].rotation.z += e * Pz.abre * (i === Pz.braco ? .75 : .45), par[1].rotation.x -= Pz.abre * .35; levaMao(par, V3(e * entre(.29, .5, Pz.apoia), entre(.27, .05, Pz.apoia), entre(.36, -.02, Pz.apoia)), V3(e, 0, -.6), Pz.mao); }
		else if (sw > .01) { const apoia = suave(0, .3, sw) * (1 - suave(.75, 1, sw)); levaMao(par, V3(e * entre(.29, .55, apoia), entre(.27, .02, apoia), entre(.36, -.06, apoia)), V3(e, 0, -.6), suave(.08, .4, sw)); }
	});
	g.raiz.position.set(aPe.x, Pz ? Pz.y : aPe.y, aPe.z), g.raiz.rotation.set(0, aPe.giro, 0), rotina.deita && deitaEle(g.raiz), aPe.ligado && bordo.casa > 0 && tombaComBarco(), g.raiz.scale.setScalar(bordo.tam / ESCALA); if (rotina.torce && !aPe.ligado) g.tronco.rotation.y += TORCE[qual] * rotina.torce, g.tronco.rotation.x -= .16 * rotina.torce, g.tronco.rotation.z -= .14 * rotina.torce; encaixaCabeca(), mexeVara(t, dt), mexeRotina(t, dt);
}
// chegou no chão depois de um pulo ou queda: amassa conforme a pancada
function pousa(v) { corpo.agacha.v -= min(4.2, v * .42), corpo.estica.v -= min(1.5, v * .15); corpo.pes.forEach((p, i) => { const e = i ? -LADO : LADO; pisou(i, aPe.x + cos(aPe.giro) * e / ESCALA, aPe.z - sin(aPe.giro) * e / ESCALA, molha.t, true); }); }
