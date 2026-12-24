// ======================================================== sono: sentar na cama, deitar, dormir e levantar
// Cada parte do corpo tem o seu tempo: o tronco vai na frente, o quadril vem atrás, a cabeça chega por último e as pernas sobem uma de cada vez.
// As mãos que apoiam ficam presas no colchão, e o corpo se move em volta delas. Tempos em segundos, ângulos em graus, lugares nas medidas da casa.
const CAMA = { x: -4.42, y: .6, z: -3.66, giro: PI / 2, folga: [0, 0], cama: true, vista: .7 }, horaTxt = (h) => { const m = floor(roda(h, 24) * 60 / 5) * 5; return `${String(floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
// tomba: 0 = de pé ou sentado, 90 = deitado; rola: 0 = virado para o quarto, 90 = de barriga para cima; coxa: 90 = dobrada; joelho só vale fora do colchão (em cima dele, o pé escorrega no pano)
const FILME = {
	deita: { fim: 6.3,
		x: [[2.3, -4.42], [3.5, -4.5], [4.7, -4.68]], y: [[2.2, .684], [3.3, .8], [4.6, .765]], z: [[2.4, -3.66], [3.6, -3.72], [4.8, -3.82]],
		quadril: { tomba: [[2.2, 0], [3.35, 76], [4, 90]], rola: [[3.45, 0], [4.65, 90]] },
		tronco: { tomba: [[1.75, 0], [2.2, 10], [3.05, 60], [3.4, 68], [4.5, 75]], rola: [[3.25, 0], [4.3, 82], [4.8, 90]], x: [[0, 2], [.5, 9], [1.2, -13], [1.55, -12], [2.1, 10], [3, 5], [4.4, 0]], z: [[.5, 0], [1.15, 5], [1.6, -3], [2.1, 0]] },
		cabeca: { tomba: [[1.9, 0], [2.6, 12], [3.4, 64], [3.8, 80], [4.8, 82]], rola: [[3.6, 0], [4.8, 78], [5.5, 72]], x: [[0, 4], [.5, 14], [1.2, -22], [1.55, -18], [2.1, 14], [3.2, 6], [4.6, -4]], z: [[1.7, 0], [2.4, 7], [3.4, 2], [4.9, 0], [5.15, 6], [5.4, -4], [5.7, 2], [6, 0]] },
		pernas: [
			{ tomba: [[2.75, 0], [3.7, 90]], rola: [[3.65, 0], [4.7, 90]], coxa: [[2.6, 81], [3.3, 96], [3.9, 78], [4.7, 62], [5.6, 16]], joelho: [[2.6, 58], [3.3, 104], [4, 108]] },
			{ tomba: [[2.35, 0], [3.35, 90]], rola: [[3.5, 0], [4.5, 90]], coxa: [[2.2, 81], [2.95, 98], [3.6, 76], [4.3, 58], [5.1, -7]], joelho: [[2.2, 58], [2.9, 106], [3.7, 110]] }],
		bracos: [[[.15, "colo"], [.95, "alto"], [1.45, "alto2"], [2.15, "apoio"], [3.15, "apoio"], [3.9, "abre"], [4.7, "lado"]], [[.3, "colo"], [1.15, "alto"], [1.55, "alto2"], [2.05, "frente"], [2.6, "coxa"], [3.1, "coxa"], [3.9, "frente"], [4.9, "barriga"]]],
		boceja: [[.35, 0], [.9, 1], [1.5, 1], [1.95, 0]], fundo: [[4.6, 0], [5.8, 1]], vara: [[0, 0], [.45, 1]] },
	acorda: { fim: 6.2,
		x: [[1.7, -4.68], [2.7, -4.52], [3.6, -4.42]], y: [[1.8, .765], [2.7, .79], [3.6, .684]], z: [[1.8, -3.82], [2.8, -3.73], [3.6, -3.66]],
		quadril: { tomba: [[2.1, 90], [2.7, 74], [3.6, 0]], rola: [[1.75, 90], [2.75, 0]] },
		tronco: { tomba: [[1.55, 75], [2.2, 66], [2.8, 46], [3.5, 6], [3.85, 0]], rola: [[1.5, 90], [2.5, 0]], x: [[1.5, 0], [2.3, 12], [3.3, 14], [3.9, 9], [4.4, 7], [5.05, -13], [5.4, -12], [6, 2]], z: [[4.3, 0], [4.95, -5], [5.5, 3], [5.9, 0]] },
		cabeca: { tomba: [[1.2, 82], [1.75, 72], [2.4, 46], [3.2, 8], [3.6, 0]], rola: [[.7, 72], [1.3, 50], [2.1, 0]], x: [[1.1, -4], [1.7, 12], [2.6, 14], [3.6, 22], [4.4, 24], [5.05, -22], [5.4, -18], [6, 4]], z: [[1.9, 0], [2.7, 8], [3.6, 0], [4, 5], [4.5, 0]] },
		pernas: [
			{ tomba: [[2.05, 90], [2.95, 0]], rola: [[1.6, 90], [2.5, 0]], coxa: [[1.05, 16], [1.75, 62], [2.5, 92], [3.1, 78], [3.4, 81]], joelho: [[1.9, 108], [2.5, 92], [3.1, 46], [3.5, 62], [3.8, 58]] },
			{ tomba: [[2.45, 90], [3.4, 0]], rola: [[1.75, 90], [2.7, 0]], coxa: [[1.3, -7], [2, 60], [2.9, 95], [3.5, 78], [3.8, 81]], joelho: [[2.1, 110], [2.9, 96], [3.5, 45], [3.9, 62], [4.2, 58]] }],
		bracos: [[[1.4, "lado"], [2.05, "apoio"], [3.05, "apoio"], [3.75, "colo"], [4.35, "colo"], [4.95, "alto"], [5.35, "alto2"], [6, "colo"]], [[1.2, "barriga"], [2, "coxa"], [2.9, "coxa"], [3.25, "frente"], [3.75, "olho"], [4.4, "olho"], [5.1, "alto"], [5.45, "alto2"], [6.1, "colo"]]],
		boceja: [[4.4, 0], [4.85, 1], [5.3, 1], [5.75, 0]], fundo: [[.9, 1], [1.6, 0]], vara: [[5.7, 1], [6.2, 0]] }
};
// lugares das mãos: no tronco dele (e = lado do braço) ou presos no colchão ("chao")
const MAOS = {
	colo: (e) => [[e * .29, .27, .36], [e, 0, -.6]], alto: (e) => [[e * .74, 1.42, .02], [e, -.1, -.5]], alto2: (e) => [[e * .86, 1.3, -.1], [e, -.2, -.5]], abre: (e) => [[e * .85, .5, .3], [e, -.4, -.3]], lado: (e) => [[e * .72, .3, .1], [e, .1, -.4]],
	frente: (e) => [[e * .38, .55, .6], [e, -.5, 0]], barriga: (e) => [[e * .1, .4, .47], [e, -.35, -.1]], olho: (e, t) => [[e * (.2 + .035 * cos(t * 13)), 1.27 + .03 * sin(t * 13), .57], [e, -.6, -.1]],
	apoio: () => [[-4.34, .655, -4.06], [1, .1, -.2], true], coxa: (e) => [[e * .5, .3, .42], [e, .15, -.35]] // o braço de cima descansa do lado de fora do corpo, sem atravessar a barriga
};
// passa por todos os pontos [tempo, valor] sem parar no meio do caminho nem passar do ponto
function trilho(K, t) {
	const n_ = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n_ - 1][0]) return K[n_ - 1][1]; let i = 0; while (t > K[i + 1][0]) i++;
	const sobe = (j) => (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]), tg = (j) => { if (j <= 0 || j >= n_ - 1) return 0; const a = sobe(j - 1), b = sobe(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }, h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, v = u * u, w = v * u;
	return (2 * w - 3 * v + 1) * K[i][1] + (w - 2 * v + u) * h * tg(i) + (3 * v - 2 * w) * K[i + 1][1] + (w - v) * h * tg(i + 1);
}

// ---------- o que acontece: pergunta, deita, a tela escurece, passam doze horas, acorda e levanta
function deitaPerto() { senta({ A: CAMA, x: CAMA.x, z: CAMA.z, fx: -3.82, fz: CAMA.z, giro: CAMA.giro }); }
function perguntaCama() { const h = tempo.hora + 12; $("dormeTxt").textContent = `Agora são ${horaTxt(tempo.hora)}. Você vai acordar às ${horaTxt(h)}${h >= 24 ? " de amanhã" : ""}.`, abre("dormir"), focaMenu(); }
function passaHoras(n_) { tempo.hora += n_, tempo.seg += n_ * 150; while (tempo.hora >= 24) tempo.hora -= 24, tempo.dia++; } // só o relógio e o clima andam: dormir não rende nada
function dorme() { const R = rotina; abre(); if (R.sono || !aPe.senta?.A.cama) return; R.item = null, arrumaCasa(), R.sono = { f: "deita", t: 0, v: 1 }; }
function apressaSono() { const s = rotina.sono; if (!s || lar.troca) return; if (s.f === "deita") apaga(s); else s.pressa = true; } // o botão pula o resto: deitando, já escurece; levantando, ele se apressa
function apaga(s) {
	if (s.foi) return; s.foi = true; const R = rotina; trocaCenario("Dormindo até " + horaTxt(tempo.hora + 12), async () => { await espera(700), passaHoras(12), R.doses = R.ferve = 0, vista.nova = true, s.f = "sonha", await espera(1100); }).then(() => { s.f = "acorda", s.t = 0; });
}
function mexeSono(t, dt) {
	const R = rotina, S = aPe.senta, s = R.sono; R.boceja = R.tomba = 0; if (!s) { if (S?.A.cama && S.fase === "fica" && !S.perguntou) S.perguntou = true, perguntaCama(); else if (S?.A.cama && S.fase === "fica" && $("dormir").hidden) levanta(); return; }
	if (s.pressa) s.v = min(3.4, s.v + dt * 6); s.t += dt * s.v; const F = FILME[s.f === "acorda" ? "acorda" : "deita"], q = s.f === "sonha" ? F.fim : s.t; R.deita = trilho(F.vara, q), R.boceja = trilho(F.boceja, q), R.tomba = trilho(F.quadril.tomba, q) / 90;
	if (s.f === "deita") { sente("sono", .4); if (s.t > F.fim + .9) apaga(s); } else if (s.f === "sonha") sente("sono", .4);
	else if (s.t < F.fim) { const u = s.t; sente(u < .9 || u > 3.5 && u < 4.5 ? "sono" : u < 3.5 ? "acordando" : u < 5.6 ? "sono" : "feliz", .4); if (u > 4.2 && !s.disse) s.disse = true, recado(tempo.hora < 5 || tempo.hora >= 18 ? "Boa noite! Hora boa para pescar" : tempo.hora < 12 ? "Bom dia!" : "Boa tarde!"); }
	else R.sono = null, R.deita = 0, sente("feliz", 2), levanta(), guarda();
}

const PULAR = { sono: true, txt: "Pular" };

// ---------- a pose: roda depois do corpo sentado estar pronto e entra e sai macio por cima dele
const naCama = (tomba, rola, x = 0, z = 0) => giroDe(-tomba * GRAU, 0, 0).multiply(giroDe(0, PI / 2 - rola * GRAU, 0)).multiply(giroDe(x * GRAU, 0, z * GRAU));
function deitaEle(g, t) {
	const s = rotina.sono, F = FILME[s.f === "acorda" ? "acorda" : "deita"], q = s.f === "sonha" ? F.fim : s.t, v = (c) => trilho(c, q), w = s.f === "deita" ? suave(0, .4, q) : s.f === "acorda" ? 1 - suave(F.fim - .4, F.fim, q) : 1, fundo = v(F.fundo), r = g.raiz, pai = r.parent; if (!pai) return;
	const ar = .5 - .5 * cos(2 * PI * (roda(t / 3.7, 1) ** .8)), P = naCama(v(F.quadril.tomba), v(F.quadril.rola)), T = naCama(v(F.tronco.tomba), v(F.tronco.rola), v(F.tronco.x) - 1.2 * ar * fundo, v(F.tronco.z)), C = naCama(v(F.cabeca.tomba), v(F.cabeca.rola), v(F.cabeca.x) - 1.5 * ar * fundo, v(F.cabeca.z)), volta = P.clone().invert(), esc = bordo.tam / ESCALA;
	r.quaternion.slerp(P, w), r.position.lerp(V3(v(F.x), v(F.y), v(F.z)).sub(V3(0, g.quadril.position.y * esc, 0).applyQuaternion(P)), w), r.scale.setScalar(esc);
	g.tronco.quaternion.slerp(volta.clone().multiply(T), w), g.cabeca.quaternion.slerp(T.clone().invert().multiply(C), w), g.tronco.scale.set(entre(g.tronco.scale.x, 1 + .022 * ar, fundo), entre(g.tronco.scale.y, 1 + .008 * ar, fundo), entre(g.tronco.scale.z, 1 + .075 * ar, fundo)); // a barriga sobe e desce
	g.pernas.forEach((par, i) => {
		const L = F.pernas[i], rola = v(L.rola), pano = suave(35, 85, rola) * suave(50, 88, v(L.tomba)), X = v(L.coxa) * GRAU, f_ = (PERNA * sin(X) + .14) / (CANELA + TORNOZELO), cai = Math.asin(f_ / (1 + abs(f_) ** 8) ** .125), J2 = entre(v(L.joelho) * GRAU, max(.05, X + cai), pano), pe = entre(.12, entre(.3, PI / 2 + X - J2, suave(.35, .95, X)), pano);
		par[0].quaternion.slerp(volta.clone().multiply(naCama(v(L.tomba), rola)).multiply(giroDe(-X, 0, (i ? -1 : 1) * .09 * (1 + pano))), w), par[1].rotation.x = entre(par[1].rotation.x, J2, w), par.pe.rotation.x = entre(par.pe.rotation.x, pe, w);
	});
	r.updateWorldMatrix(true, true); const inv = g.tronco.matrixWorld.clone().invert(), eixo = V3();
	g.bracos.forEach((par, i) => {
		const K = F.bracos[i], e = i ? -1 : 1, onde = (nome) => { const [p, polo, preso] = MAOS[nome](e, t); if (!preso) return [V3(...p), V3(...polo)]; return [pai.localToWorld(V3(...p)).applyMatrix4(inv), eixo.clone().set(...polo)]; };
		let j = 0; while (j < K.length - 1 && q > K[j + 1][0]) j++; const [a, pa] = onde(K[j][1]); if (j < K.length - 1) { const u = suave(K[j][0], K[j + 1][0], q), [b, pb] = onde(K[j + 1][1]); a.lerp(b, u), pa.lerp(pb, u); } levaMao(par, a, pa, w, .2);
	});
}
