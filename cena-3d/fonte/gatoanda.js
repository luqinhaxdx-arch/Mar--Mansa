// ======================================================== gatinho em movimento: andar, trotar, correr, virar e pular
// As patas mandam: cada uma fica presa no chão enquanto apoia e só então dá o passo; pernas, ombros e coluna se ajeitam em volta (mexePatas → poeCorpo → poePernas).
// Quem decide aonde ir é a cabecinha dele, no fim do arquivo. Medidas em metros da casa e segundos.
const PASSO_GATO = { anda: .42, trota: .98, corre: 2.35, gira: [2.7, 3.4, 4.6], peso: 8.6 }; // gira: quanto vira por segundo parado, andando e correndo; peso: gravidade do pulo
const PATAS = [["E", 1, 0], ["E", 1, 1], ["D", -1, 0], ["D", -1, 1]].map(([l, s, frente_]) => { // ordem da passada: trás esquerda, frente esquerda, trás direita, frente direita
	const nomes = frente_ ? ["braco", "antebraco", "mao"] : ["coxa", "canela", "jarrete", "pe"], pos = nomes.map((n_) => V3(...OSSOS[n_ + l][1])), fim = pos.at(-1);
	return { l, s, frente: !!frente_, ossos: nomes.map((n_) => n_ + l), casa: fim.clone(), dedo: V3(fim.x, .004, fim.z + (frente_ ? .036 : .046)), d1: pos[1].clone().sub(pos[0]).normalize(), d2: pos[2].clone().sub(pos[1]).normalize(), L1: pos[1].distanceTo(pos[0]), L2: pos[2].distanceTo(pos[1]), meta: frente_ ? null : pos[3].clone().sub(pos[2]), x: 0, y: 0, z: 0, g: 0, pisa: true, u: 0, de: V3(), dg: 0, inc: 0, teta: 0 };
});
const Quat = J.grupo().quaternion.constructor, EIXO_X = V3(1, 0, 0), EIXO_Y = V3(0, 1, 0), quatDe = (yaw, pitch) => new Quat().setFromAxisAngle(EIXO_Y, yaw).multiply(new Quat().setFromAxisAngle(EIXO_X, pitch));
Object.assign(gato, { v: 0, w: 0, vq: 0, gq: .87, fase: 0, mov: 0, corre: 0, em: null, pulo: null, dobra: 0, alt: mola(), inc: mola(), flex: mola(), pesc: mola(), avanca: mola(), rabo: Array.from({ length: 8 }, () => [mola(), mola()]), orelhas: mola(), foco: V3(), visto: 0 });

// ---------- onde é o chão embaixo de cada pata: piso e tapetes, ou a almofada do móvel em que ele está
const chaoDoGato = (x, z, em = gato.em) => em ? em.alto(x, z) : gato.onde === "ilha" ? pisoFirme(x, z) : gato.onde === "barco" ? chaoDoBarco(x, z) : lar.aqui.chaoAPe.mapa.sobreEm(x, z);
const praFora = (x, z, g) => [sin(g) * z + cos(g) * x, cos(g) * z - sin(g) * x]; // do corpo dele para a casa
const praDentro = (p) => { const G = gato, dx = p.x - G.x, dz = p.z - G.z, s = sin(G.giro), c = cos(G.giro); return V3(dx * c - dz * s, p.y - G.y, dx * s + dz * c); };
// onde a pata descansa, com o corpo num lugar e numa direção; andando, elas pisam quase em linha, como gato
function casaDaPata(p, x, z, g) { const G = gato, e = entre(1, .66, G.mov * (1 - abs(limita(G.w, 1)) * .6)), b = G.dobra * (p.frente ? .5 : -.5), [ax, az] = praFora(p.casa.x * e + p.s * desvioDaPata(p, 0), p.casa.z + desvioDaPata(p, 1), g + b); return [x + ax, z + az, g + b]; }
function plantaPatas() { for (const p of PATAS) { const [x, z, g] = casaDaPata(p, gato.x, gato.z, gato.giro); Object.assign(p, { x, z, g, y: chaoDoGato(x, z), pisa: true, u: 0, inc: 0, teta: 0, preso: 0 }); } }

// ---------- passada: anda (uma pata de cada vez), trota (em diagonal) e corre (as de trás juntas, depois as da frente)
const largura = (v) => v < .42 ? entre(.13, .25, v / .42) : v < .98 ? entre(.25, .4, (v - .42) / .56) : entre(.4, .8, min(1, (v - .98) / 1.4)) + .16 * max(0, v - 2.38);
function mexePatas(dt) {
	const G = gato, v = abs(G.v), fora_ = foraDeCasa() ? 1 : 0, r = G.corre = suave(1.15 + .65 * fora_, 1.85 + .7 * fora_, v), t = suave(.5, .85, v) * (1 - r), gira = abs(G.w) * .13, vale = Math.hypot(v, gira);
	let longe = 0; for (const p of PATAS) { const [x, z] = casaDaPata(p, G.x, G.z, G.giro); longe = max(longe, Math.hypot(p.x - x, p.z - z)); }
	const jeito_ = !!G.jq || !emPe(), quer = vale > .03 || longe > .022 && PATAS.some((p) => p.pisa) || PATAS.some((p) => !p.pisa), f = quer ? max(jeito_ ? 2.3 : 1.5, vale / largura(max(v, gira * .8))) : 0, dura = entre(entre(.63, .5, t), .33, r); G.fase = roda(G.fase + f * dt, 1);
	G.mov += ((vale > .03 ? 1 : 0) - G.mov) * (1 - exp(-dt * 7)); const vez = [0, entre(entre(.25, .5, t), .5, r), entre(.5, .11, r), entre(entre(.75, 1, t), .62, r)], vx = sin(G.giro) * G.v, vz = cos(G.giro) * G.v;
	PATAS.forEach((p, i) => {
		const q = roda(G.fase - vez[i], 1), apoio = q < dura, fora = casaDaPata(p, G.x, G.z, G.giro), erro = Math.hypot(p.x - fora[0], p.z - fora[1]);
		if (p.pisa) { if (!apoio && quer && (vale > .03 || erro > .012)) p.pisa = false, p.de.set(p.x, p.y, p.z), p.dg = p.g, p.u0 = (q - dura) / (1 - dura); }
		if (!p.pisa) {
			const u = apoio ? 1 : (q - dura) / (1 - dura), w = min(1, max(p.u, u >= p.u0 ? (u - p.u0) / max(.2, 1 - p.u0) : 1)); p.u = w; const falta = f ? ((1 - w) * (1 - dura) + dura * .5) / f : 0, g_ = G.giro + G.w * falta * .8, [ax, az, ag] = casaDaPata(p, G.x + vx * falta, G.z + vz * falta, g_), e = w * w * (3 - 2 * w), chao = chaoDoGato(ax, az), sobe = (p.frente ? entre(entre(.026, .038, t), .05, r) : entre(entre(.02, .026, t), .024, r)) * min(1, .45 + erro * 12);
			p.x = entre(p.de.x, ax, e), p.z = entre(p.de.z, az, e), p.y = entre(p.de.y, chao, e) + sobe * sin(PI * w ** .82), p.g = p.dg + volteia(ag - p.dg) * e;
			p.inc = p.frente ? 1.25 * sin(PI * min(1, w * 1.25)) ** 1.4 - .22 * suave(.7, .95, w) : .95 * sin(PI * min(1, w * 1.15)) - .15 * suave(.75, .95, w), p.teta = entre(.75, -.38, suave(.25, .95, w)) * min(1, .3 + vale * 2.2);
			if (w >= 1) p.pisa = true, p.u = 0, p.y = chao, p.x = ax, p.z = az, marcaPatinha(p);
		} else { // no apoio, o calcanhar levanta no fim, quando o corpo já passou da pata
			const l = praDentro(p), atras = (p.casa.z - l.z), some_ = 1 - exp(-dt * 26); p.y += (chaoDoGato(p.x, p.z) - p.y) * some_; p.inc += (suave(.035, .125, atras) * (p.frente ? .75 : .8) - p.inc) * some_, p.teta += (limita(atras * 4.6, .62) - p.teta) * some_;
		}
	});
	const c2 = 2 * PI * G.fase, a = (1 - t - r) * G.mov, tt = t * G.mov, rr = r * G.mov;
	return { alt: -.012 * a - .013 * tt - .012 * rr + a * .0025 * sin(2 * c2) + tt * .006 * sin(2 * c2 - .9) + rr * .024 * cos(c2 - 2 * PI * .46), inc: rr * -.17 * sin(c2 - 2 * PI * .2), flex: rr * .5 * cos(c2 - 2 * PI * .97), rola: a * .035 * sin(c2) + G.w * G.v * -.045, bacia: -a * .075 * cos(c2) - tt * .03 * cos(c2), peito: -a * .06 * cos(c2 - PI / 2), pesc: entre(.1 * a + .06 * tt, .34, rr), aceno: a * .022 * sin(2 * c2 + .6) };
}

// ---------- coluna: bacia, lombo, peito, pescoço e cabeça. flex > 0 junta as patas (costas em arco), < 0 estica
const matGato = Object.fromEntries(NOMES_OSSO.map((o) => [o, new J.Matrix4()])), juntaOsso = (o) => { const q = gato.o[o], pai = OSSOS[o][0]; q.updateMatrix(); return pai ? matGato[o].multiplyMatrices(matGato[pai], q.matrix) : matGato[o].copy(q.matrix); };
function poeCorpo(c, t, dt) {
	const G = gato, o = G.o, r = sin(t * entre(1.9, 1.15, G.sono)) * (1 - .7 * G.mov) * (1 + 1.3 * G.sono); G.dobra += (limita(G.w * entre(.3, .2, G.corre), .75) - G.dobra) * (1 - exp(-dt * 8)); const b = G.dobra + (c.curva || 0);
	o.quadril.position.copy(o.quadril.casa), giraOsso("quadril", c.inc - c.flex * .75, -b / 2 + c.bacia, c.rola + (c.rebola || 0)), giraOsso("lombo", c.flex * .75 + .012 * r, b * .5 - c.bacia * .5, -c.rola * .3), giraOsso("peito", c.flex * .55, b * .5 - c.bacia * .5 + c.peito, -c.rola * .3 - (c.rebola || 0) * .8);
	o.peito.scale.set(1 + .012 * r, 1 + .016 * r, 1), o.pescoco.scale.set(1 / o.peito.scale.x, 1 / o.peito.scale.y, 1); sacodeOssosAntes(c), juntaOsso("quadril"), juntaOsso("lombo"), juntaOsso("peito");
	const q = matGato.quadril.elements, p = matGato.peito.elements, dy = .21 + c.alt - (q[13] + p[13]) / 2, dz = -.05 + (c.avanca || 0) - (q[14] + p[14]) / 2, dx = -(q[12] + p[12]) / 2; o.quadril.position.x += dx, o.quadril.position.y += dy, o.quadril.position.z += dz; for (const n_ of ["quadril", "lombo", "peito"]) { const e = matGato[n_].elements; e[12] += dx, e[13] += dy, e[14] += dz; } o.quadril.updateMatrix();
	// a cabeça fica firme enquanto o corpo balança, e vira antes dele
	const tronco = c.inc + c.flex * .55, y_ = G.olha + (c.cabecaY || 0) - G.dobra * .1 + limita(G.w * .13, .5) - c.peito - c.bacia * .0; giraOsso("pescoco", c.pesc - tronco * .5 - .02 * r - G.sobe * .4, y_ * .45, -c.rola * .3), giraOsso("cabeca", -c.pesc * .85 - tronco * .45 - G.sobe * .6 + c.aceno + (c.queixo || 0), y_ * .55, G.olha * -.08 - c.rola * .3 + (c.tomba || 0) + (1 - G.mov) * .03 * sin(t * .43) * (1 - G.j.enrola)); sacodeOssos(); G.o.lingua.scale.setScalar(max(.01, G.lingua)), G.o.lingua.position.copy(G.o.lingua.casa).add(V3(0, -.004 * G.lingua, .016 * G.lingua)), G.o.lingua.rotation.x = -.5 * G.lingua;
}
// ---------- pernas: do ombro ou da bacia até a pata, dobrando cotovelo e joelho para o lado certo
const qa = new Quat(), va = V3(), vb = V3(), gastaRot = (m) => new Quat().setFromRotationMatrix(m);
function dobra2(p, P, Qp, T, dica) { // devolve o giro das duas primeiras peças
	const D = va.copy(T).sub(P), l = D.length(), d = max((p.L1 + p.L2) * .32, min((p.L1 + p.L2) * .9992, l)); D.multiplyScalar(1 / (l || 1)); const a = (p.L1 ** 2 - p.L2 ** 2 + d * d) / (2 * d), h = sqrt(max(0, p.L1 ** 2 - a * a)), lado = vb.copy(dica).addScaledVector(D, -dica.dot(D)).normalize(), e1 = D.clone().multiplyScalar(a).addScaledVector(lado, h), e2 = D.clone().multiplyScalar(d).sub(e1);
	const q1 = new Quat().setFromUnitVectors(p.d1.clone().applyQuaternion(Qp), e1.normalize()).multiply(Qp), q2 = new Quat().setFromUnitVectors(p.d2.clone().applyQuaternion(q1), e2.normalize()).multiply(q1); return [q1, q2];
}
function poePernas() {
	const G = gato, o = G.o;
	for (const p of PATAS) {
		const pai = p.frente ? "peito" : "quadril", Qp = gastaRot(matGato[pai]), raizOsso = o[p.ossos[0]], F = praDentro(p), so_ = pesoSolto(), am = p.frente && p.pisa ? G.amassa * max(0, sin(lar.tGato * 5.2 + (p.s > 0 ? 0 : PI))) : 0, solta = so_ ? pataSolta(p) : null, banho = pataDoBanho(p, F), molhada = pataMolhada(p, F), yaw = entre(volteia(p.g - G.giro), solta ? solta[1] : 0, so_) * (1 - banho), Qf = quatDe(yaw, entre(p.inc, 0, so_) + .7 * am - 1.15 * banho + .9 * molhada), dedo = (solta && F.lerp(solta[0], so_), V3(F.x, F.y + .024 * am, F.z)).add(V3(0, .004, p.dedo.z - p.casa.z).applyAxisAngle(EIXO_Y, yaw)), pulso = p.casa.clone().sub(p.dedo).applyQuaternion(Qf).add(dedo);
		raizOsso.position.copy(raizOsso.casa); if (p.frente) { const f = limita((F.z - p.casa.z) * .24, .026); raizOsso.position.z += f, raizOsso.position.y += (p.pisa ? .006 : -.004) * G.mov + max(-.02, min(.016, (F.y + G.alt.x) * -.2)); } // o ombro desliza com o passo
		const P = raizOsso.position.clone().applyMatrix4(matGato[pai]);
		if (p.frente) { const [q1, q2] = dobra2(p, P, Qp, pulso, V3(p.s * .22, 0, -1)); raizOsso.quaternion.copy(qa.copy(Qp).invert().multiply(q1)), o[p.ossos[1]].quaternion.copy(qa.copy(q1).invert().multiply(q2)), o[p.ossos[2]].quaternion.copy(qa.copy(q2).invert().multiply(Qf)); }
		else { const dt_ = min(1, G.j.senta + so_), junta_ = entre(.87, .3, dt_); let te = entre(p.teta, JEITOS.senta.te, dt_), Qm, jarrete; for (let i = 0; i < 9; i++) { Qm = quatDe(yaw, te), jarrete = pulso.clone().sub(p.meta.clone().applyQuaternion(Qm)); if (jarrete.distanceTo(P) >= (p.L1 + p.L2) * junta_) break; te += .1; } p.te = p.te === undefined ? te : p.te + (te - p.te) * .45; Qm = quatDe(yaw, p.te), jarrete = pulso.clone().sub(p.meta.clone().applyQuaternion(Qm)); // a coxa não dobra tanto que entre na barriga
			const [q1, q2] = dobra2(p, P, Qp, jarrete, V3(p.s * .3, .1, 1)); raizOsso.quaternion.copy(qa.copy(Qp).invert().multiply(q1)), o[p.ossos[1]].quaternion.copy(qa.copy(q1).invert().multiply(q2)), o[p.ossos[2]].quaternion.copy(qa.copy(q2).invert().multiply(Qm)), o[p.ossos[3]].quaternion.copy(qa.copy(Qm).invert().multiply(Qf)); }
	}
}
// ---------- rabo com molejo: cada pedaço vai atrás do anterior. Em pé quando passeia, esticado para trás quando corre ou voa
function mexeRabo(t, dt, c) {
	const G = gato, voo = G.pulo?.fase === "voa" ? 1 : 0, r = max(G.corre, voo * .85), a = G.agacha || 0;
	G.rabo.forEach(([x, l], i) => { const e = i / 7, solto = 1 - r; const X = entre(entre(.05 * sin(t * .8 - i * .5) * e, i ? -.03 : .12, max(G.mov * .8, G.mimo)), i ? -.19 : -.78, r) - a * (i ? .16 : .8) - (c.inc || 0) * (i ? 0 : .6) - G.alt.v * .16 * e, Z = (.05 + .025 * i) * sin(t * (1.25 + G.mov) - i * .55) * solto * (1 + a) * (1 - .6 * G.mimo) + .05 * G.nasCostas * sin(t * 34) * e - G.w * .055 * (.3 + e) + a * .1 * sin(t * 9 - i * .7) * e; molaVai(x, X, entre(3.6, 2.1, e), .52, dt), molaVai(l, Z, entre(3.4, 1.7, e), .42, dt); G.o["rabo" + i].rotation.set(x.x, -l.x * r * .9, l.x * entre(1, .5, r)); }); raboNoChao(t), sacodeRabo();
}

// ======================================================== pulo: mira, abaixa e rebola, dispara com as de trás, voa e amortece com as da frente
function comecaPulo(ate, em, giro) { const G = gato; G.pulo = { fase: "mira", t: 0, ate, em, giro }; G.quer = null; }
function mexePulo(t, dt) {
	const G = gato, J_ = G.pulo; if (J_.vivo) J_.ate = J_.vivo(); const A = J_.ate; J_.t += dt; const olhaAlto = limita((A.y - G.y) * .5, .3);
	if (J_.fase === "mira") { G.sobeQuer = olhaAlto; const e = volteia(J_.giro - G.giro); if (abs(e) < .07 && abs(G.w) < .5 && G.v < .05 && PATAS.every((p) => p.pisa) || J_.t > (foraDeCasa() ? .9 : 2.5) || J_.pressa || J_.rapido && (abs(e) < .3 && G.v < .8 || J_.t > .4)) J_.fase = "agacha", J_.t = 0, J_.dura = J_.pressa ? .13 : J_.rapido ? .2 : .5 + .35 * min(1, abs(A.y - G.y) * 2) + .15 * Math.random(); return null; }
	if (J_.fase === "agacha") {
		const u = J_.t / J_.dura, sobe = A.y > G.y + .1, w = suave(.25, .5, u) * (1 - suave(.86, .97, u)); G.giro += volteia(J_.giro - G.giro) * (1 - exp(-dt * 10)), G.v = G.w = 0, G.agacha = suave(0, .4, u); G.sobeQuer = olhaAlto;
		if (u >= 1) { // parte: a altura do arco sai da distância e do degrau
			const g = PASSO_GATO.peso, topo = max(G.y, A.y) + (J_.alto || 0) + (sobe ? .15 : .1 + .1 * suave(.5, 1.2, Math.hypot(A.x - G.x, A.z - G.z))), vy = sqrt(2 * g * (topo - G.y)), T = vy / g + sqrt(2 * (topo - A.y) / g); Object.assign(J_, { fase: "voa", t: 0, T, vy, x0: G.x, y0: G.y, z0: G.z, vh: Math.hypot(A.x - G.x, A.z - G.z) / T }); G.agacha = 0, PATAS.forEach((p) => { p.pisa = false, p.de.set(p.x, p.y, p.z), p.inc0 = p.inc, p.caiu = false; }); return mexePulo(t, 0);
		}
		PATAS.forEach((p) => { p.inc += ((p.frente ? 0 : .12) - p.inc) * min(1, dt * 14), p.teta += (-.55 - p.teta) * min(1, dt * 12); });
		return { alt: (sobe ? -.068 : -.055) * suave(0, .45, u), inc: (sobe ? -.13 : .16) * suave(0, .5, u), flex: .32 * suave(0, .5, u), rola: 0, rebola: .075 * w * sin(J_.t * 25), bacia: .11 * w * sin(J_.t * 25 + .5), peito: 0, pesc: .12, aceno: 0, avanca: -.022 * suave(0, .5, u), freq: 4.5 };
	}
	// voo: o corpo segue a curva do pulo, as patas da frente buscam o pouso e as de trás encolhem
	const T = J_.T, ar = J_.t < .1 ? J_.t * J_.t * 5 : J_.t - .05, s = min(ar, T), u = s / T, // sai empurrando o chão, não de estalo
		 g = PASSO_GATO.peso, vy = J_.vy - g * s, inc = limita(-Math.atan2(vy, max(.5, J_.vh)) * .55, .62); G.x = entre(J_.x0, A.x, u), G.z = entre(J_.z0, A.z, u), G.y = J_.y0 + J_.vy * s - g * s * s / 2; G.giro += volteia(J_.giro - G.giro) * (1 - exp(-dt * 14));
	const cc = cos(G.inc.x), sc = sin(G.inc.x);
	for (const p of PATAS) {
		const v = p.frente ? [[.8, .085, .15], [1, .05, .2]] : [[.85, .035, -.27], [.95, .1, -.1]], m = p.frente ? suave(.3, .62, u) : suave(.18, .6, u), l = [0, 1, 2].map((k_) => entre(v[0][k_], v[1][k_], m)), y = l[1] - .2, ly = .2 + y * cc - l[2] * sc, lz = y * sc + l[2] * cc, [ax, az] = praFora(p.casa.x * l[0], lz, G.giro); let X = G.x + ax, Y = G.y + ly - .042, Z = G.z + az;
		const sai = p.frente ? suave(-.02, .13, J_.t) : suave(.07, .2, J_.t); X = entre(p.de.x, X, sai), Y = entre(p.de.y, Y, sai), Z = entre(p.de.z, Z, sai);
		const [bx, bz, bg] = casaDaPata(p, A.x + sin(J_.giro) * (p.frente ? .022 : .0), A.z + cos(J_.giro) * (p.frente ? .022 : .0), J_.giro), by = chaoDoGato(bx, bz, J_.em), chega = p.frente ? suave(T * .6, T * .985, ar) : suave(T * .72, T + .075, ar); p.x = entre(X, bx, chega), p.y = max(entre(Y, by, chega), chega > .4 ? by : -9), p.z = entre(Z, bz, chega), p.g = p.g + volteia(bg - p.g) * chega;
		p.inc = p.frente ? entre(entre(p.inc0, 1.0, sai), entre(.35, -.12, chega), m) : entre(entre(p.inc0, 1.5, sai), entre(.8, 0, chega), m), p.teta = p.frente ? 0 : entre(entre(-.55, 1.15, sai), entre(-.5, -.3, chega), m);
		if (!p.caiu && chega >= 1) p.caiu = true;
	}
	if (ar >= T && !J_.bateu) J_.bateu = true, G.alt.v -= min(2.6, abs(vy) * .85), G.avanca.v += J_.vh * .45, G.flex.v += 2.5, G.em = J_.em; // o corpo ainda desce e vai à frente: as patas é que amortecem
	if (ar >= T + .08) { G.em = J_.em, G.pulo = null, G.v = J_.em ? 0 : min(.4, J_.vh * .3), G.vq = G.v, G.fase = 0, G.pousou = .4; PATAS.forEach((p) => { p.pisa = true, p.u = 0; }); J_.fim?.(); }
	G.sobeQuer = entre(olhaAlto, -.1, u); const caiu = J_.bateu; return { alt: entre(.028, 0, u), inc: caiu ? 0 : inc, flex: entre(-.42, .34, suave(.12, .55, u)) * (1 - suave(.6, 1, u)) - .06 * u, rola: 0, bacia: 0, peito: 0, pesc: -inc * .25, aceno: 0, avanca: .03 * (1 - u), freq: caiu ? 3.8 : 7 };
}

// ---------- móveis onde ele sobe: de onde pula, onde pousa e para que lado. A altura das almofadas sai do próprio desenho
const POLEIROS = [ // o do porão muda de lugar quando o aquário aumenta (montaPorao)
	{ nome: "sofá", x: -3.72, z: 3.36, giro: 0, de: [-3.72, 2.7] }, { nome: "sofá", x: -3.08, z: 3.36, giro: 0, de: [-3.08, 2.7] },
	{ nome: "poltrona", x: -5.3, z: 1.61, giro: PI / 2 + .25 + PI, de: [-4.56, 1.42] }, { nome: "cama", x: -4.74, z: -3.3, giro: -PI / 2, de: [-3.72, -3.12] },
	{ nome: "sofá do porão", onde: "porao", x: 0, z: 0, giro: -PI / 2, de: [0, 0] }
];
function* medePoleiros(P, I, onde) {
	for (const L of POLEIROS) {
		if (L.onde !== onde) continue;
		const N_ = 25, c = .05, a = (N_ - 1) / 2 * c, x0 = L.x - a, z0 = L.z - a, H = new Float32Array(N_ * N_), teto = 1.05; let y0 = 0;
		for (let t = 0; t < I.length; t += 3) { const [p, q, r] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3]; if (max(P[p], P[q], P[r]) < x0 || min(P[p], P[q], P[r]) > x0 + 2 * a || max(P[p + 2], P[q + 2], P[r + 2]) < z0 || min(P[p + 2], P[q + 2], P[r + 2]) > z0 + 2 * a || min(P[p + 1], P[q + 1], P[r + 1]) > teto) continue;
			const ux = P[q] - P[p], uz = P[q + 2] - P[p + 2], vx = P[r] - P[p], vz = P[r + 2] - P[p + 2], det = ux * vz - uz * vx; if (abs(det) < 1e-9) continue; const i0 = max(0, Math.ceil((min(P[p], P[q], P[r]) - x0) / c)), i1 = min(N_ - 1, floor((max(P[p], P[q], P[r]) - x0) / c)), j0 = max(0, Math.ceil((min(P[p + 2], P[q + 2], P[r + 2]) - z0) / c)), j1 = min(N_ - 1, floor((max(P[p + 2], P[q + 2], P[r + 2]) - z0) / c));
			for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const x = x0 + i * c - P[p], z = z0 + j * c - P[p + 2], u = (x * vz - z * vx) / det, v = (ux * z - uz * x) / det; if (u < -.001 || v < -.001 || u + v > 1.001) continue; const y = P[p + 1] + u * (P[q + 1] - P[p + 1]) + v * (P[r + 1] - P[p + 1]); if (y < teto && y > H[i * N_ + j]) H[i * N_ + j] = y; } }
		y0 = L.y = H[(N_ * N_ - 1) / 2]; for (let i = 0; i < H.length; i++) H[i] = max(y0 - .06, min(y0 + .05, H[i])); L.alto = (x, z) => { const u = max(0, min(N_ - 1.001, (x - x0) / c)), v = max(0, min(N_ - 1.001, (z - z0) / c)), i = floor(u), j = floor(v), s = u - i, t = v - j, q = i * N_ + j; return entre(entre(H[q], H[q + 1], t), entre(H[q + N_], H[q + N_ + 1], t), s) - .008; }; yield;
	}
}

// ---------- por onde passar: o mapa de andar da casa, com a folga do corpo dele
const trilhaGato = { D: null };
function folgaDaCasa() {
	const M = mapaDoGato(); if (trilhaGato.M === M) return trilhaGato; if (M.folgaGato) return Object.assign(trilhaGato, { D: M.folgaGato, M }); const { nx, nz } = M, D = new Float32Array(nx * nz).fill(9), fora = (i, j) => i < 2 || j < 2 || i >= nx - 2 || j >= nz - 2;
	for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const q = i * nz + j; if (fora(i, j) || M.tipo[q] & 1 || M.sobre[q] > .07) D[q] = 0; }
	for (const s of [1, -1]) for (let a = 1; a < nx - 1; a++) for (let b = 1; b < nz - 1; b++) { const i = s > 0 ? a : nx - 1 - a, j = s > 0 ? b : nz - 1 - b, q = i * nz + j; D[q] = min(D[q], D[q - s] + .1, D[q - s * nz] + .1, D[q - s * nz - s] + .1414, D[q - s * nz + s] + .1414); } return Object.assign(trilhaGato, { D, M });
}
const folgaNoMapa = (M, x, z) => { const i = floor((x - M.x0) / CELULA), j = floor((z - M.z0) / CELULA); return i < 0 || j < 0 || i >= M.nx || j >= M.nz || !M.folgaGato ? 0 : M.folgaGato[i * M.nz + j]; };
const folgaEm = (x, z) => { if (gato.onde === "barco") { if (!qual) return 9; const e = escDoBarco(), [a, b, c, d] = LUGAR_NO_BARCO[qual].caixa; return .3 + min(x - a * e, b * e - x, z - c * e, d * e - z); } const { D, M } = folgaDaCasa(), u = (x - M.x0) / CELULA - .5, v = (z - M.z0) / CELULA - .5, i = floor(u), j = floor(v); if (i < 0 || j < 0 || i >= M.nx - 1 || j >= M.nz - 1) return 0; const s = u - i, t = v - j, q = i * M.nz + j; return entre(entre(D[q], D[q + 1], t), entre(D[q + M.nz], D[q + M.nz + 1], t), s); };
const retoLivre = (a, b, f) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n_ = Math.ceil(l / .08); for (let i = 1; i < n_; i++) { const x = entre(a[0], b[0], i / n_), z = entre(a[1], b[1], i / n_); if (folgaEm(x, z) < f || Math.hypot(x - aPe.x, z - aPe.z) < .5) return false; } return true; };
function caminhoDoGato(de, ate) {
	const { D: D_, M: M_ } = folgaDaCasa(), C_ = CELULA, perto_ = (v, o, n_) => max(0, min(n_, floor((v - o) / C_))), i0 = perto_(min(de[0], ate[0]) - 5, M_.x0, M_.nx), i1 = perto_(max(de[0], ate[0]) + 5, M_.x0, M_.nx), j0 = perto_(min(de[1], ate[1]) - 5, M_.z0, M_.nz), j1 = perto_(max(de[1], ate[1]) + 5, M_.z0, M_.nz); let D = D_, M = M_; // só a parte do mapa em volta dos dois
	if (i1 - i0 < 4 || j1 - j0 < 4 || (i1 - i0) * (j1 - j0) > 9e4) return null; if ((i1 - i0) * (j1 - j0) < M_.nx * M_.nz) { M = { nx: i1 - i0, nz: j1 - j0, x0: M_.x0 + i0 * C_, z0: M_.z0 + j0 * C_ }, D = new Float32Array(M.nx * M.nz); for (let i = 0; i < M.nx; i++) D.set(D_.subarray((i + i0) * M_.nz + j0, (i + i0) * M_.nz + j1), i * M.nz); }
	const { nx, nz } = M, N_ = nx * nz, onde = ([x, z]) => max(1, min(nx - 2, floor((x - M.x0) / CELULA))) * nz + max(1, min(nz - 2, floor((z - M.z0) / CELULA))), a = onde(de), b = onde(ate), custo = new Float32Array(N_).fill(1e9), veio = new Int32Array(N_).fill(-1), feito = new Uint8Array(N_), baldes = [[a]], minimo = min(.13, max(.02, D[a] - .02)), bi = floor(b / nz), bj = b % nz, h = (q) => Math.hypot(floor(q / nz) - bi, q % nz - bj); custo[a] = 0; const f0 = h(a);
	for (let k_ = 0; k_ < baldes.length && !feito[b]; k_++) for (let e = 0; e < (baldes[k_]?.length || 0); e++) { const q = baldes[k_][e]; if (feito[q]) continue; feito[q] = 1; if (q === b) break; const i = floor(q / nz), j = q % nz;
		for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) { if (!x && !z) continue; const u = i + x, w = j + z; if (u < 1 || w < 1 || u >= nx - 1 || w >= nz - 1) continue; const p = u * nz + w; if (feito[p] || D[p] < minimo && p !== b) continue; const g = custo[q] + (x && z ? 1.4142 : 1) * (1 + max(0, .34 - D[p]) * 9 + (Math.hypot(M.x0 + (u + .5) * CELULA - aPe.x, M.z0 + (w + .5) * CELULA - aPe.z) < .55 ? 14 : 0)); if (g < custo[p]) { custo[p] = g, veio[p] = q; const c = max(k_, floor((g + h(p) - f0) * 3)); (baldes[c] ||= []).push(p); } } }
	if (veio[b] < 0) return null; const L = [ate]; for (let q = veio[b]; q >= 0 && q !== a; q = veio[q]) L.push([M.x0 + (floor(q / nz) + .5) * CELULA, M.z0 + (q % nz + .5) * CELULA]); L.push(de), L.reverse(); const R = []; for (let i = 0; i < L.length - 1;) { let k_ = i + 1; for (let j = min(L.length - 1, i + 40); j > i + 1; j--) if (retoLivre(L[i], L[j], .21)) { k_ = j; break; } R.push(L[k_]), i = k_; } return R;
}

// ---------- a cabecinha dele: uma fila de coisas para fazer. Cada uma acaba e chama a próxima
const vontades = ["passeia", "senta", "sobe", "corre", "banho", "passeia", "cochila", "brinca", "sobe", "trota"], vontadesDoPorao = ["peixes", "passeia", "sobe", "peixes", "trota", "banho", "brinca", "cochila"]; let vez_gato = 0;
const sorteia = (a, b) => a + (b - a) * Math.random();
function lugarNoVidro() { const T = PORAO.tanque; if (PORAO.salao) { for (let i = 0; i < 20; i++) { const x = PORAO.ox - T.a - .5, z = limita(aPe.z + (Math.random() - .5) * 9, T.b - T.corte - .4); if (folgaEm(x, z) > .26 && Math.hypot(x - aPe.x, z - aPe.z) > .8) return [x, z, PI / 2]; } return null; } for (let i = 0; i < 30; i++) { const a = Math.random() * 2 * PI, s = sin(a), c = cos(a); let r = .5; while (ateOVidro(s * r, c * r) < .46) r += .05; const x = s * r, z = c * r; if (folgaEm(x, z) > .26 && Math.hypot(x - aPe.x, z - aPe.z) > .8) return [x, z]; } return null; }
function lugarLivre(perto, longe, folga_ = .3) { const G = gato; for (let i = 0; i < 60; i++) { const x = G.x + sorteia(-longe, longe), z = G.z + sorteia(-longe, longe), d = Math.hypot(x - G.x, z - G.z); if (d > perto && d < longe && folgaEm(x, z) > folga_ && Math.hypot(x - aPe.x, z - aPe.z) > .8) return [x, z]; } return null; }
const poleiroLivre = () => { const l = POLEIROS.filter((L) => L.alto && L.onde === (lar.porao ? "porao" : undefined) && L !== gato.ultimo && Math.hypot(aPe.x - L.x, aPe.z - L.z) > .95 && !(rotina.sono && L.nome === "cama")); return l[floor(Math.random() * l.length)]; };
function novaVontade() {
	const G = gato, F = G.fila, vai_ = (p, v) => p && F.push({ vai: p, v }), P = PASSO_GATO, noite = tempo.escuro > .5, jeito_ = (n_, a, b) => F.push({ jeito: n_, por: sorteia(a, b) }), descansa = () => Math.random() < .5 ? jeito_("senta", 3, 7) : F.push({ espera: sorteia(1.5, 4) });
	const banho_ = () => { jeito_("senta", 1.2, 2), F.push({ jeito: "lambe", por: LIMPEZA * floor(sorteia(1, 3.99)) - .1 }), jeito_("senta", 1, 3); }, cochila = () => { jeito_("deita", 2.5, 5), jeito_("enrola", noite ? 50 : 22, noite ? 120 : 50), jeito_("deita", .6, 1.6), F.push({ jeito: "estica", por: 2.3 }); }; if (G.onde === "barco") return vontadeNoBarco(); if (G.onde === "ilha") return G.meu ? vontadeNaIlha() : vontadePerdido(Math.hypot(G.ele.x - G.x, G.ele.z - G.z)); if (G.em) return F.push({ desce: 1 });
	const L_ = lar.porao ? vontadesDoPorao : vontades, q = L_[vez_gato++ % L_.length]; if (q === "passeia") vai_(lugarLivre(1, 4.5), P.anda), descansa(); else if (q === "trota") vai_(lugarLivre(1.5, 7), P.trota), descansa(); else if (q === "corre") { for (let i = 0; i < 3; i++) vai_(lugarLivre(1.8, 8), P.corre); descansa(); }
	else if (q === "brinca") F.push({ salto: 1 }), descansa(); else if (q === "senta") jeito_("senta", 5, 10); else if (q === "banho") vai_(lugarLivre(.6, 3), P.anda), banho_();
	else if (q === "cochila") vai_(lugarLivre(.6, 5, .5), P.anda), cochila(); else if (q === "peixes") { const S = lugarNoVidro(); if (S) vai_(S, P.anda), F.push({ vira: S[2] ?? Math.atan2(-S[0], -S[1]) }, { jeito: "senta", por: sorteia(12, 24), peixes: 1 }); }
	 else { const L = poleiroLivre(); if (L) G.ultimo = L, vai_(L.de, Math.random() < .5 ? P.anda : P.trota), F.push({ sobe: L }, { vira: L.giro + PI }), Math.random() < (noite ? .85 : .55) ? cochila() : Math.random() < .5 ? banho_() : jeito_("senta", 5, 11); }
}
function pensa(dt) {
	const G = gato, F = G.fila ||= [{ espera: 3 }], dx = G.ele.x - G.x, dz = G.ele.z - G.z, d = Math.hypot(dx, dz); G.vq = 0; { const C = noCarinho(); if (C) { G.gq = noChao() ? G.giro : C.giroGato; if (!noChao()) G.jq = null; return; } } if (G.pulo) { G.gq = G.pulo.giro; return; } if (G.comida) { G.jq = null, G.gq = G.giro; return; }
	const anda_ = G.junto_ ? Math.hypot(aPe.vx, aPe.vz) : 0, vem = anda_ > .3 && -(aPe.vx * dx + aPe.vz * dz) / (anda_ * d + 1e-6) > .6; // o pescador está vindo para cima dele
	if (G.sacode?.corpo) { G.jq = null, G.gq = G.giro; return; } if (foraDeCasa() && pensaFora(dt, d, anda_)) return;
	if (G.em && G.onde !== "barco" && d < 1 && (aPe.senta || rotina.sono) && !F[0]?.desce) F.length = 0, F.push({ desce: 1, pressa: 1 }), G.pressa_ = true; // o pescador vai sentar ali: ele cede o lugar
	 else if (!G.em && !dormindo() && G.meu && G.onde !== "barco" && (d < .42 || aPe.corre > .5 && d < .75) && vem && !(F[0]?.foge)) { const l = []; for (let i = 0; i < 16; i++) { const a = i * PI / 8, x = G.x + sin(a) * .9, z = G.z + cos(a) * .9; folgaEm(x, z) > .25 && l.push([Math.hypot(x - aPe.x - aPe.vx * .5, z - aPe.z - aPe.vz * .5), x, z]); } l.sort((a, b) => b[0] - a[0]); if (l[0]) F.length = 0, F.push({ vai: [l[0][1], l[0][2]], v: PASSO_GATO.trota, foge: 1 }, { espera: 1.6 }), G.pressa_ = true; }
	filaDoGato(dt, d, dx, dz, anda_);
}
function filaDoGato(dt, d, dx, dz, anda_) {
	const G = gato; if (!G.fila.length) novaVontade(); const F = G.fila, A = F[0]; if (!A) return; if (!A.jeito && !(A.espera && G.jq)) { G.jq = null; if (!emPe()) { G.gq = G.giro; return; } } A.t = (A.t || 0) + dt; const fim = () => { F.shift(); };
	if (A.jeito) { G.jq = A.jeito, G.gq = G.giro; if (G.ju[A.jeito] < 1) A.t = 0; if (A.t > A.por) fim(); }
	else if (A.espera) { if (d < 1.4 && anda_ < .3 && !G.em) A.t -= dt * .6; /* com o pescador do lado ele demora mais para ir */ if (A.t > A.espera) fim(); G.gq = G.giro; }
	else if (A.vira !== undefined) { const v = A.vira === "boia" ? rumoDaBoia()[0] : A.vira; G.gq = v; if (abs(volteia(v - G.giro)) < .08 || A.t > 4) fim(); }
	else if (A.sobe) { const L = A.sobe; if (Math.hypot(aPe.x - L.x, aPe.z - L.z) < .8 || Math.hypot(G.x - L.de[0], G.z - L.de[1]) > .3) return F.length = 0; fim(); comecaPulo(V3(L.x, L.y, L.z), L, Math.atan2(L.x - G.x, L.z - G.z)); }
	else if (A.desce) { const L = G.em, pressa = A.pressa; fim(); if (!L) return; let [x, z] = L.de; if (Math.hypot(aPe.x - x, aPe.z - z) < .5) { const s = [-.5, .5, -.75, .75, -.95, .95].map((e) => [x + cos(L.giro) * e, z - sin(L.giro) * e]).filter(([a, b]) => folgaEm(a, b) > .2 && Math.hypot(aPe.x - a, aPe.z - b) > .5); if (!s.length) return F.push({ espera: .6 }); [x, z] = s[0]; } comecaPulo(V3(x, chaoDoGato(x, z, null), z), null, Math.atan2(x - G.x, z - G.z)); G.pulo.pressa = pressa; }
	else if (A.salto) { fim(); for (let i = 0; i < 12; i++) { const a = G.giro + sorteia(-1, 1) * (.3 + i * .25), l = sorteia(.6, .85), x = G.x + sin(a) * l, z = G.z + cos(a) * l; if (folgaEm(x, z) > .25 && retoLivre([G.x, G.z], [x, z], .15)) return comecaPulo(V3(x, chaoDoGato(x, z, null), z), null, a); } }
	else if (A.vai) {
		if (!A.via) { A.via = G.onde === "barco" ? [A.vai] : caminhoDoGato([G.x, G.z], A.vai), A.i = 0; if (!A.via) return fim(); }
		const V = A.via; while (A.i < V.length - 1 && Math.hypot(V[A.i][0] - G.x, V[A.i][1] - G.z) < .16 + .13 * G.v) A.i++; const [x, z] = V[A.i], ex = x - G.x, ez = z - G.z, l = Math.hypot(ex, ez); let resta = l; for (let i = A.i; i < V.length - 1; i++) resta += Math.hypot(V[i + 1][0] - V[i][0], V[i + 1][1] - V[i][1]);
		const emenda = F[1]?.vai ? .5 : 0; if (resta < .035 + emenda || A.i === V.length - 1 && resta < .12 && ex * sin(G.giro) + ez * cos(G.giro) < 0) return fim(); G.gq = Math.atan2(ex, ez); const e = volteia(G.gq - G.giro), perto = d < .8 && dx * sin(G.giro) + dz * cos(G.giro) > 0 ? suave(.4, .75, d) : 1;
		G.vq = min(A.v, sqrt(2 * 1.7 * max(0, resta - .02 + emenda)) + .05) * max(abs(e) < 1.1 ? .16 : 0, cos(e)) ** 1.4 * perto; A.preso = G.v < .06 && A.t > 1 ? (A.preso || 0) + dt : 0; if (A.preso > 1.4 || A.t > 25) { if (A.outra) return fim(); A.via = null, A.preso = 0, A.outra = 1; }
	}
}
function deslocaGato(dt) {
	const G = gato; if (G.pulo?.fase === "voa" || G.pulo?.fase === "agacha") return; const e = volteia(G.gq - G.giro), m = PASSO_GATO.gira, fora_ = foraDeCasa(), wm = (fora_ ? 1.3 : 1) * entre(entre(m[0], m[1], suave(0, .5, G.v)), m[2], suave(.9, 2, G.v)), wq = G.vq > .02 || abs(e) > .05 ? limita(e * 4.2, wm) : 0;
	G.w += (wq - G.w) * (1 - exp(-dt * 8.5)), G.v += limita(G.vq - G.v, dt * (fora_ && G.onde === "ilha" ? G.vq > G.v ? PASSO_FORA.acelera : PASSO_FORA.freia : G.vq > G.v ? 2.1 : 3.4)), G.giro = volteia(G.giro + G.w * dt), G.x += sin(G.giro) * G.v * dt, G.z += cos(G.giro) * G.v * dt; if (G.em) return;
	const f = folgaEm(G.x, G.z); if (f < .1 && G.onde === "ilha") { for (let i = 0, h = f; i < 4 && h < .12; i++, h = folgaEm(G.x, G.z)) { const q = .08, a = folgaEm(G.x + q, G.z) - folgaEm(G.x - q, G.z), b = folgaEm(G.x, G.z + q) - folgaEm(G.x, G.z - q), l = Math.hypot(a, b) || 1; G.x += a / l * (.125 - h), G.z += b / l * (.125 - h); } } else if (f < .14) { const q = .06, a = folgaEm(G.x + q, G.z) - folgaEm(G.x - q, G.z), b = folgaEm(G.x, G.z + q) - folgaEm(G.x, G.z - q), l = Math.hypot(a, b) || 1; G.x += a / l * (.14 - f) * min(1, dt * 24), G.z += b / l * (.14 - f) * min(1, dt * 24); }
}

// ---------- rosto: pisca, mexe a orelha e acompanha o pescador com a cabeça quando está parado
function mexeRostoGato(t, dt) {
	const G = gato, o = G.o, naBoia = G.onde === "barco" && G.fila?.[0]?.boia && boia.visible ? rumoDaBoia() : null, dx = G.ele.x - G.x, dz = G.ele.z - G.z, d = naBoia ? 2 : Math.hypot(dx, dz), a = volteia((naBoia ? naBoia[0] : Math.atan2(dx, dz)) - G.giro), longe_ = G.meu ? 3.4 : 7, livre = !G.pulo && abs(G.v) < .1, quieto = (1 - G.j.enrola) * (1 - G.j.lambe) * (1 - G.j.estica), peixe = G.fila?.[0]?.peixes && G.j.senta > .5, olha_ = peixe ? .55 * sin(t * .37) + .2 * sin(t * .9) : livre && d < longe_ && abs(a) < 1.7 ? limita(a, entre(.85, .5, G.mimo)) * (1 - .5 * G.encosta) * quieto : 0, sobe = peixe ? .3 + .1 * sin(t * .53) : G.pulo ? G.sobeQuer || 0 : naBoia ? -.12 * quieto : livre && (olha_ || abs(a) < .1) ? .22 * suave(longe_, 1, d) * quieto - (foraDeCasa() ? 0 : G.y * .25 * quieto) : 0;
	sentindoCarinho(t, dt); G.olha += (olha_ - G.olha) * (1 - exp(-dt * 3.2)), G.sobe = (G.sobe || 0) + (sobe - (G.sobe || 0)) * (1 - exp(-dt * (G.pulo ? 9 : 3))); G.pisca -= dt, G.pisca < -.17 && (G.pisca = 2.2 + 3 * Math.random()), G.orelha -= dt, G.orelha < -.26 && (G.orelha = G.chuvaNele > .1 || G.molhado > .3 ? .15 + 1.1 * Math.random() ** 2 : 3 + 5 * Math.random(), G.qual = Math.random() < .5 ? "E" : "D");
	const tras = molaVai(G.orelhas, max(G.corre * .8, G.pulo?.fase === "voa" ? .7 : 0, .42 * G.encolhe, G.onde === "barco" ? .45 * viagem.vel : 0), 3, .8, dt); for (const [l, s] of [["E", 1], ["D", -1]]) { const q = G.qual === l && G.orelha < 0 ? sin(-G.orelha / .26 * PI) * (G.molhado > .2 ? 1.5 * abs(sin(G.orelha * 24)) + .3 : 1) : 0, m = orelhaMole(s); giraOsso("orelha" + l, -.12 * q - .5 * tras - .3 * abs(m), s * (.5 * q + .45 * tras + .5 * m), -s * (.1 * q + .16 * tras) - .55 * m); }
	uOlhoGato.value.x = max(G.pisca < 0 ? sin(-G.pisca / .17 * PI) : 0, suave(.4, .75, G.mimo), suave(.25, .6, G.j.enrola), suave(.45, .8, G.j.estica), suave(.4, .8, G.j.lambe), G.sacode && G.sacode.tipo !== "pata" ? forcaDaSacudida(G.sacode) : 0, .3 * G.encolhe, .55 * G.come, G.j.deita > .9 && G.jq === "enrola" ? suave(0, .1, G.ju.enrola) : 0), uOlhoGato.value.z = limita(G.olha * .9 + G.w * .12, 1), uOlhoGato.value.y += (max(G.pulo ? 1 : 0, entre(.7, 1, lar.dentro ? uLar.uAcesa.value : tempo.escuro)) - uOlhoGato.value.y) * min(1, dt * 6 + (dt ? 0 : 1)); // no escuro e na hora do pulo a pupila cresce
}
function poseDoGato(t, dt) { // junta tudo: passada ou pulo, molejo do corpo, coluna, pernas e rabo
	const G = gato; lar.tGato = t; if (G.onde === "ilha") G.cima = andarCerto(G.regiao, G.x, G.z, !!G.cima); if (G.onde === "ilha") G.base = G.em || G.pulo ? null : mapaDoGato().alturaEm(G.x, G.z); let c = G.pulo ? mexePulo(t, dt) : null; if (!c) { c = mexePatas(dt); G.pousou > 0 && (G.pousou -= dt); G.agacha = 0; const h = PATAS.reduce((s, p) => s + chaoDoGato(p.x, p.z), 0) / 4; G.y += (h - G.y) * (1 - exp(-dt * (14 + (foraDeCasa() ? 9 * abs(G.v) : 0)))); }
	if (G.mimo > .01) c.inc += .1 * G.nasCostas - .035 * G.encosta * (1 - G.nasCostas), c.alt += .004 * G.encosta + .006 * G.nasCostas, c.pesc -= .1 * G.encosta * (1 - G.nasCostas), c.queixo = -.12 * G.encosta * (1 - G.nasCostas), c.rola += .025 * sin(t * 2.6) * G.amassa; mexeJeito(dt), somaJeito(c, t), poseComendo(c, t), poseFora(c, dt);
	const f = c.freq || (G.pousou > 0 ? 3.8 : 9), am = G.pousou > 0 || G.pulo?.bateu ? .62 : .9; for (const n_ of ["alt", "inc", "flex", "pesc", "avanca"]) c[n_] = molaVai(G[n_], c[n_] || 0, f, am, dt); c.alt = max(c.fundo ?? -.1, c.alt); mexeRostoGato(t, dt), poeCorpo(c, t, dt), poePernas(), mexeRabo(t, dt, c); G.raiz.position.set(G.x, G.y, G.z), G.raiz.rotation.y = G.giro;
}
// ---------- a cada quadro: decide, anda, faz a pose e só refaz a pele se estiver na frente da câmera
function mexeGato(t, dt) {
	const G = gato; if (dt) arrumaGato(dt), percebePatinhas(); const na = gatoNaCena(); if (G.raiz) G.raiz.visible = na; if (!na) return foraDeCasa() || gatoAtrasado(dt); G.junto_ = lar.dentro || aPe.ligado === (G.onde === "ilha"); if (G.junto_) G.ele.set(aPe.x, aPe.y, aPe.z); else aPe.gente.raiz.parent.updateWorldMatrix(true, false), G.raiz.parent.updateWorldMatrix(true, false), G.ele.set(aPe.x, aPe.y, aPe.z).applyMatrix4(aPe.gente.raiz.parent.matrixWorld).applyMatrix4(G.raiz.parent.matrixWorld.clone().invert()); if (dt) anotaPassos(), molhaGato(t, dt), mexeComida(t, dt); if (!G.plantou) G.plantou = true, plantaPatas(), G.y = chaoDoGato(G.x, G.z), G.foco.set(G.x, G.y, G.z); const n_ = max(1, Math.ceil(min(dt, .1) / .017)), h = min(dt, .1) / n_;
	for (let i = 0; i < n_; i++) dt && (pensa(h), deslocaGato(h)), poseDoGato(t - (n_ - 1 - i) * h, h);
	const dx = aPe.x - G.x, dz = aPe.z - G.z, d = Math.hypot(dx, dz) || 1, r = .34; if (d < r && G.junto_ && G.onde !== "barco" && !G.em && !G.pulo && abs(aPe.y - G.y) < .4 && !aPe.senta && !bordo.fase) { if (G.v < .1) aPe.x += dx / d * (r - d), aPe.z += dz / d * (r - d); else { const f = (r - d) * (1 - exp(-dt * 9)); G.x -= dx / d * f, G.z -= dz / d * f; } }
	G.foco.lerp(V3(G.x, G.y, G.z), dt ? 1 - exp(-dt * 6) : 1); const p = V3(G.x, G.y + .25, G.z).applyMatrix4(G.raiz.parent.matrixWorld), f = camera.getWorldDirection(V3()); p.sub(camera.position); const l = p.length(); if (!G.vestido || l < 3 || p.dot(f) > l * .4 && (l < 45 || roda(t, .2) < dt)) vesteGato(), G.vestido = true;
}
