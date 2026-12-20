// Maré Mansa · Amazônia: céu tropical (gradiente, sol com raios, lua, estrelas, Via Láctea)
// e nuvens de verdade: torres de cúmulo atrás da mata, cúmulos no meio do céu e fiapos altos.
// As nuvens são pintadas uma vez em telas pequenas (sombra, corpo e luz) e só repintadas quando a luz do dia muda.
var mmKC = { key: "", spr: [], n: 0 };
function mmKPal(c) {
	// paleta das nuvens conforme a hora e o tempo
	let l = c.light, u = c.dusk * (1 - c.storm), s = c.storm * (1 - .4 * l), m = (d, k, n, t) => Md(Md(Md(d, k, u), n, l), t, s);
	return {
		hi: m("#ffffff", "#ffe2c0", "#5a6a8c", "#8e9894"),
		body: m("#f1f5f4", "#f0b4a4", "#34446a", "#6c7674"),
		sh: m("#c2d0dc", "#a07a9a", "#1e2a4a", "#4e5856"),
		base: m("#9fb0c4", "#6e4e74", "#141e36", "#3a4240"),
		rim: m("#ffffff", "#ffc080", "#7a8ab0", "#9aa4a0")
	};
}
function mmKPuffs(kind, seed) {
	// bolhas de uma nuvem: kind 0 = torre alta (cúmulo de chuva), 1 = cúmulo largo, 2 = cúmulo pequeno
	let R = Kd(seed), W = [1.25, 1.6, 1][kind], P = [], T = [];
	// torres (turrets): cada uma é um domo; a silhueta é o mais alto deles
	let nt = [4, 3, 2][kind];
	for (let i = 0; i < nt; i++) {
		let c = (.18 + .64 * (nt > 1 ? i / (nt - 1) : .5) + .1 * (R() - .5)), h = kind ? (.28 + .22 * R()) * (i === 1 ? 1.25 : .9) : (.45 + .55 * R()) * (i === 1 || i === 2 ? 1.15 : .7), w = kind ? .2 + .1 * R() : .2 + .1 * R();
		T.push([c, h, w]);
	}
	kind || T.push([.45 + .1 * R(), 1.18, .24]);
	let prof = (x) => {
		let m = 0;
		for (let [c, h, w] of T) m = Math.max(m, h * Math.max(0, 1 - ((x - c) / (w * 1.6)) ** 2) ** .55);
		return m * Math.min(1, Math.min(x, 1 - x) * 9);
	};
	let Hm = 0;
	for (let i = 0; i <= 40; i++) Hm = Math.max(Hm, prof(i / 40));
	// contorno de couve-flor + camadas internas, do alto para baixo
	let K = kind ? 12 : 8;
	for (let i = 0; i <= K; i++) {
		let x = .05 + .9 * i / K + .02 * (R() - .5), h = prof(x), r = kind ? .085 + .05 * R() : (.1 + .06 * R()) * (.7 + .4 * h / Hm);
		// contorno de cima e depois a coluna até a base, sem buracos
		for (let y = -h + r * .85, lay = 0; y < -r * .2; y += r * (1.05 + .3 * R()), lay++) P.push([(x + (lay % 2) * .5 / K) * W, y, r * (1 + .05 * lay)]);
	}
	// base achatada
	for (let i = 0; i <= 12; i++) P.push([(.05 + .9 * i / 12) * W, -.06, .07 + .03 * R()]);
	return { P: P.sort((a, b) => a[1] - b[1]), W, Hm };
}
function mmKSprite(kind, seed, pal, n, dq) {
	// pinta a nuvem bolha por bolha, de cima para baixo: cada uma com luz em cima e sombra embaixo
	let C = mmKPuffs(kind, seed), u = n * .62, pw = Math.ceil((C.W + .3) * u * dq), ph = Math.ceil((C.Hm + .4) * u * dq), cv = document.createElement("canvas");
	cv.width = pw, cv.height = ph;
	let e = cv.getContext("2d"), ox = .15 * u, oy = (C.Hm + .3) * u;
	e.scale(dq, dq), e.translate(ox, oy), e.save(), e.beginPath(), e.rect(-ox, -oy, pw, oy + .002 * u), e.clip();
	for (let [x, y, r] of C.P) {
		let X0 = x * u, Y0 = y * u, R0 = r * u, g = e.createLinearGradient(0, Y0 - R0, 0, Y0 + R0), lit = Math.max(0, Math.min(1, 1 + y / C.Hm * .9));
		g.addColorStop(0, Md(pal.hi, pal.rim, .5 * (1 - lit))), g.addColorStop(.42, pal.body), g.addColorStop(.8, Md(pal.body, pal.sh, .7)), g.addColorStop(1, pal.sh);
		e.fillStyle = g, e.beginPath(), e.arc(X0, Y0, R0, 0, tl), e.fill();
	}
	// barriga mais escura e reta
	e.globalCompositeOperation = "source-atop", X(e, qd(e, -C.Hm * .5 * u, 0, [0, pal.sh + "00"], [.65, pal.sh + "a0"], [1, pal.base]), -ox, -C.Hm * .5 * u, pw, C.Hm * .5 * u + 2);
	e.restore();
	return { cv, ox: ox, oy: oy, u, dq };
}
function mmKClouds(t, n) {
	// prepara (ou reaproveita) as nuvens com a paleta da hora; repinta no máximo 2 por quadro
	let c = t.weather, q6 = (v) => Math.round(v * 6), key = [q6(c.light), q6(c.dusk * (1 - c.storm)), q6(c.storm)].join("|"), dq = t.budget ? 1 : Math.min(2, globalThis.devicePixelRatio || 1), nb = Math.round(n / 24) * 24;
	if (mmKC.n !== nb || mmKC.dq !== dq) mmKC = { key: "", spr: [], n: nb, dq };
	if (key !== mmKC.key) mmKC.key = key, mmKC.pal = mmKPal(c);
	let pal = mmKC.pal, far = { hi: Md(pal.hi, pal.sh, .25), body: Md(pal.body, pal.sh, .3), sh: Md(pal.sh, pal.base, .2), base: pal.base, rim: Md(pal.rim, pal.body, .4) }, done = 0;
	let all = globalThis.mmKAll, list = [[0, 11, far], [0, 23, far], [0, 37, far], [1, 5, pal], [1, 17, pal], [2, 29, pal], [2, 41, pal], [1, 53, pal]];
	return list.map(([kind, seed, P], i) => {
		let S = mmKC.spr[i];
		if ((!S || S.key !== key) && (done < 2 || !S || all)) done++, S = mmKC.spr[i] = Object.assign(mmKSprite(kind, seed, P, nb, dq), { key });
		return S;
	});
}
function mmKDraw(e, S, x, y, s) {
	// x, y = centro da base da nuvem
	let w = S.cv.width / S.dq * s, h = S.cv.height / S.dq * s;
	e.drawImage(S.cv, x - w / 2, y - S.oy * s, w, h);
}
function mmKSky(e, t) {
	let { H: n, w: r, h: i, dist: a, t: o, weather: c, budget: B, sun: sx } = t, l = c.light, u = c.dusk * (1 - c.storm), st = c.storm, k = Math.min(r / 1300, i / 820);
	// gradiente: azul tropical, mormaço claro no horizonte; laranja/rosa no fim de tarde; azul-marinho à noite; cinza no temporal
	let G = [
		["#2a78cc", "#34408e", "#030a20", "#2a3236"],
		["#4f9edc", "#7a5ea6", "#081634", "#3c4648"],
		["#94cde2", "#e47e86", "#10264a", "#55625c"],
		["#cfe6da", "#ffa874", "#1a3452", "#6a776c"],
		["#eef0cc", "#ffd38a", "#23435a", "#7c887a"]
	].map(([d, k, nn, s]) => Md(Md(Md(d, k, u), nn, l), s, st * (1 - .45 * l)));
	X(e, qd(e, 0, n, [0, G[0]], [.3, G[1]], [.62, G[2]], [.84, G[3]], [1, G[4]]), 0, 0, r, n + 1);
	// estrelas e Via Láctea
	let sv = W((l - .3) * 2.2) * (1 - st);
	if (sv > .01) {
		e.save(), e.globalAlpha *= sv;
		if (!B) {
			e.save(), e.translate(r * .55, n * .4), e.rotate(-.32);
			for (let j = 0; j < 6; j++) Zd(e, (j - 2.5) * r * .16, 4 * Math.sin(j * 2), n * .32, [[0, "#b8c8ff20"], [.5, "#9ab0f010"], [1, "#9ab0f000"]]);
			e.restore();
		}
		for (let s of Ed) {
			if (s.y > .78) continue;
			e.globalAlpha = sv * (.6 + .38 * H(s.a * 31 + o * 1.8)) * (1 - s.y * .6);
			let z = (.3 + s.r ** 3 * 1.4) * Math.min(r / 1300, 1.6);
			J(e, s.r > .93 ? "#fff2d8" : "#eefbff", s.x * r, n * s.y * .9, z, z);
		}
		e.restore();
	}
	// sol (mesma posição do Mar Aberto) com halo grande e raios no mormaço
	let p = Math.min(n * .1, r * .042), sy = n * (.94 - .39 * nl(c.skyHeight || 0)), sun = (1 - c.night) * (1 - st * .97);
	if (sun > .01) {
		e.save(), e.globalAlpha *= sun;
		let warm = Md("#fff4c8", "#ff9a5a", u);
		Zd(e, sx, sy, n * 1.05, [[0, Md("#fffce4", "#ffd8a0", u)], [.25, warm + "90"], [.55, warm + "30"], [1, warm + "00"]]);
		if (!B) {
			e.globalCompositeOperation = "lighter";
			for (let j = 0; j < 9; j++) {
				let a = Math.PI * (.08 + .84 * j / 8) + .05 * Math.sin(o * .07 + j * 1.7), L = n * (1.1 + .5 * H(j * 7.3)), w = .035 + .02 * H(j * 3.1), g = e.createLinearGradient(sx, sy, sx + Math.cos(a) * L, sy + Math.sin(a) * L);
				g.addColorStop(0, warm + "38"), g.addColorStop(1, warm + "00"), Y(e, g, sx, sy, sx + Math.cos(a - w) * L, sy + Math.sin(a - w) * L, sx + Math.cos(a + w) * L, sy + Math.sin(a + w) * L);
			}
			e.globalCompositeOperation = "source-over";
		}
		Zd(e, sx, sy, p * 3.6, [[0, "#ffffef"], [.4, Md("#fff0cc", "#ffc890", u) + "b0"], [1, "#ffcf8c00"]]), J(e, Md("#fffef5", "#fff0d0", u), sx, sy, p, p), e.restore();
	}
	// lua com crateras
	if (c.night > .01) {
		let my = n * (.56 - .25 * nl(-(c.skyHeight || 0)));
		e.save(), e.globalAlpha *= c.night * (1 - st * .9), Zd(e, sx, my, p * 6, [[0, "#d1fffcc9"], [.28, "#70cef987"], [.63, "#53cffa24"], [1, "#69caff00"]]), e.translate(sx, my), e.scale(p, p), J(e, "#edfefb", 0, 0, 1, 1), Z(e, "#cbeaf4", "M.38 -.925C.975 -.33 .72 .51 .19 .72Q-.15 .9 -.68 .72A1 1 0 0 0 .38 -.925");
		for (let [x, y, z] of [[-.54, -.28, .13], [-.36, -.44, .043], [.28, .35, .12], [.16, .51, .055], [.48, .16, .064], [-.46, .53, .065]]) J(e, "#afdae859", x, y, z, z);
		e.restore();
	}
	// nuvens
	let S = mmKClouds(t, n), A = e.globalAlpha;
	// fiapos altos de cirro, levemente curvos
	let ca = A * (1 - c.night * .7) * (1 - st * .9);
	if (ca > .01) for (let j = 0; j < 3; j++) {
		let x0 = (q(j * .37 + .1 - a * .05 + o * .0007, 1.3) - .15) * r, y0 = n * (.1 + .09 * j), L = n * (.9 + .4 * (j % 2));
		for (let i = 0; i < 5; i++) {
			e.globalAlpha = ca * (.28 - .04 * i), mp(e, x0 + i * L * .12, y0 + i * n * .018, -.06 + .03 * j, () => {
				e.beginPath(), e.moveTo(-L * .5, 0), e.quadraticCurveTo(0, -n * .025, L * .5, -n * .01), e.quadraticCurveTo(0, -n * .012, -L * .5, 0), e.fillStyle = mmKC.pal.hi, e.fill();
			});
		}
	}
	e.globalAlpha = A;
	// torres de cúmulo nascendo atrás da mata (bem devagar)
	for (let j = 0; j < 3; j++) {
		let x = (q(j * .41 + .12 - a * .012 + o * .0004, 1.5) - .25) * r;
		mmKDraw(e, S[j], x, n * .88, n / mmKC.n * (1.05 + .2 * H(j * 5.1)));
	}
	// cúmulos soltos no meio do céu
	e.globalAlpha = A * (1 - st * .3);
	for (let j = 0; j < 5; j++) {
		let x = (q(j * .31 + .05 - a * .03 + o * .0012, 1.55) - .25) * r, y = n * (.36 + .1 * (j % 3) + .04 * H(j * 2.7)), s = n / mmKC.n * (.6 + .22 * (j % 2) + .12 * H(j * 9.1));
		mmKDraw(e, S[3 + j], x, y, s);
	}
	e.globalAlpha = A;
	// temporal: o mesmo céu pesado do Mar Aberto
	st > .001 && Pd(e, t);
	return sy;
}
