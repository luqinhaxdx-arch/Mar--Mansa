// Maré Mansa · Amazônia: arte detalhada (peixes da Piracema, lendas, bichos).
// Tudo desenhado em código, em coordenadas locais, no mesmo estilo das lendas do Ártico:
// contornos em curva, várias camadas de luz e sombra, brilhos e reflexos.
var mmArtPal = new Map();
// paleta escurecida pela noite, guardada por nível de luz
function mmArtTint(key, cols, light) {
	let k = key + "|" + Math.round(light * 12);
	if (!mmArtPal.has(k)) {
		let o = {};
		for (let n in cols) o[n] = Md(cols[n], "#05080a", Math.min(1, light) * .62);
		mmArtPal.set(k, o);
	}
	return mmArtPal.get(k);
}
function mmArtPath(e, d) {
	return Qd.has(d) || Qd.set(d, new Path2D(d)), Qd.get(d);
}
function mmArtStroke(e, c, w, d) {
	e.strokeStyle = c, e.lineWidth = w, e.stroke(mmArtPath(e, d));
}
// ---------------------------------------------------------------- peixes da Piracema
// tipos: 0 jaraqui (rabo listrado), 1 matrinxã (nadadeiras vermelhas), 2 curimatã (prateado)
var mmArtFishCols = [
	{ back: "#25352c", top: "#4f6a5c", mid: "#b9cbc3", belly: "#f4f1e2", fin: "#5d6b5f", fin2: "#2a2f2a", tail: "#1b201c", tail2: "#f0c43a", line: "#e9f3ee", spot: "#1b201c", eye: "#e3b23c" },
	{ back: "#3b4630", top: "#76805a", mid: "#d6d6b6", belly: "#fbf5df", fin: "#e0602e", fin2: "#a83418", tail: "#d24a22", tail2: "#f39a4a", line: "#fff7dc", spot: "#171a14", eye: "#f0c24a" },
	{ back: "#2f4250", top: "#5f7f8e", mid: "#c6d6dc", belly: "#f6f8f2", fin: "#8a9aa0", fin2: "#4d5b62", tail: "#6b7c84", tail2: "#a9b8bd", line: "#f2fbff", spot: "#2a3640", eye: "#d9c27a" }
];
var mmArtFB = "M50 1C46 -7 38 -13 26 -16C10 -20 -8 -19 -22 -14C-32 -10 -40 -6 -46 -4L-46 4C-38 7 -28 11 -14 14C4 17 22 16 36 11C44 8 49 5 50 1Z",
	mmArtFT = "M-43 -3C-50 -9 -57 -17 -67 -26C-65 -15 -61 -6 -57 0C-61 6 -65 15 -68 25C-58 17 -50 9 -43 4Z",
	mmArtFD = "M6 -18C3 -29 -3 -35 -11 -35C-13 -28 -15 -21 -18 -16Z",
	mmArtFA = "M-20 12C-25 19 -30 22 -35 21C-33 16 -31 12 -28 10Z",
	mmArtFV = "M2 16C-1 22 -6 25 -10 24C-8 20 -6 17 -4 15Z",
	mmArtFP = "M28 5C22 9 15 13 9 15C13 10 19 6 25 2Z",
	mmArtFAd = "M-30 -11C-32 -16 -36 -17 -38 -9Z",
	mmArtFH = "M32 -10C16 -15 -6 -15 -28 -9C-6 -12 15 -11 32 -7Z",
	mmArtFBl = "M38 9C24 14 4 15 -16 12C-4 12 20 11 38 7Z";
// desenha um peixe com o focinho para a direita, comprimento ~120 unidades
function mmArtFish(e, kind, tail, light) {
	let c = mmArtTint("fish" + kind, mmArtFishCols[kind], light), B = mmArtPath(e, mmArtFB);
	e.lineJoin = "round", e.lineCap = "round";
	// rabo (balança em volta da base)
	e.save(), e.translate(-43, 0), e.rotate(tail), e.translate(43, 0);
	mmArtStroke(e, c.back, 3, mmArtFT), Z(e, hp(e, -44, 0, -68, 0, c.tail, c.tail2), mmArtFT);
	if (kind === 0) {
		e.save(), e.clip(mmArtPath(e, mmArtFT));
		for (let t = 0; t < 5; t++) X(e, t % 2 ? c.tail : c.tail2, -70, -26 + t * 10.4 + (t > 2 ? 1 : 0), 30, 5.2);
		e.restore();
	}
	Z(e, c.fin2 + "66", "M-46 -2C-52 -6 -57 -10 -62 -16C-58 -8 -55 -3 -52 0C-55 3 -58 8 -62 15C-56 10 -51 6 -46 2Z"), e.restore();
	// nadadeiras atrás do corpo
	mmArtStroke(e, c.back, 2.4, mmArtFD), Z(e, hp(e, 0, -18, -6, -35, c.fin, c.fin2), mmArtFD);
	Z(e, c.fin2, mmArtFAd), Z(e, c.fin, mmArtFA), Z(e, c.fin, mmArtFV);
	// corpo: contorno escuro, degradê do dorso escuro à barriga clara
	e.strokeStyle = c.back, e.lineWidth = 3, e.stroke(B);
	e.fillStyle = hp(e, 0, -20, 0, 16, c.back, c.top, c.mid, c.belly, c.belly), e.fill(B);
	e.save(), e.clip(B);
	// escamas: fileiras de meias-luas bem leves
	e.globalAlpha *= .22, e.strokeStyle = c.back, e.lineWidth = .9;
	for (let r = 0; r < 4; r++) for (let t = 0; t < 9; t++) {
		let x = 26 - t * 8 - (r % 2) * 4, y = -12 + r * 7;
		e.beginPath(), e.arc(x, y, 4.2, -1.2, 1.2), e.stroke();
	}
	e.globalAlpha /= .22;
	// sombra do dorso e reflexo da luz
	e.fillStyle = hp(e, 0, -20, 0, -6, c.back + "cc", c.back + "00"), e.fillRect(-50, -22, 102, 18);
	Z(e, c.line + "d8", mmArtFH), Z(e, "#ffffff59", mmArtFBl);
	// linha lateral
	e.strokeStyle = c.line + "80", e.lineWidth = .9, e.beginPath(), e.moveTo(30, -4), e.quadraticCurveTo(0, -5, -44, 0), e.stroke();
	kind === 1 && J(e, c.spot, 22, -4, 3.6, 4.4);
	kind === 0 && (e.globalAlpha *= .35, J(e, c.back, -8, -6, 10, 3.2, -.05), e.globalAlpha /= .35);
	e.restore();
	// opérculo, boca, olho
	mmArtStroke(e, c.back + "aa", 1.3, "M34 -12C29 -6 28 3 32 10"), mmArtStroke(e, c.line + "88", .8, "M35.6 -11C31 -5 30 3 33.6 9");
	mmArtStroke(e, c.back, 1.2, "M50 2L45 3");
	J(e, c.back, 41, -4, 4.6, 4.6), J(e, c.eye, 41, -4, 3.7, 3.7), J(e, "#0b0c0a", 41.4, -4, 2.3, 2.5), J(e, "#ffffff", 42.4, -5.4, 1, 1);
	// nadadeira peitoral, translúcida, por cima
	Z(e, c.fin + "b0", mmArtFP), mmArtStroke(e, c.fin2 + "90", .8, "M25 2C19 6 14 10 9 15");
}
// respingo com coroa de gotas; q de 0 (impacto) a 1 (sumiu)
function mmArtSplash(e, x, y, s, q, light, n = 9) {
	let w = Md("#f1efe2", "#3a4248", light * .7), f = Md("#c9c2a4", "#1e2428", light * .7);
	e.save(), e.translate(x, y);
	let a = e.globalAlpha;
	for (let t = 0; t < 2; t++) {
		let r = nl(q * 1.3 - t * .25);
		r > 0 && r < 1 && (e.globalAlpha = a * (1 - r) * .85, e.beginPath(), e.ellipse(0, 0, s * (.5 + 1.9 * r), s * (.13 + .42 * r), 0, 0, tl), e.strokeStyle = t ? f : w, e.lineWidth = Math.max(1, s * .09 * (1 - r)), e.stroke());
	}
	// coroa: pontas finas abrindo para os lados
	let k = nl(q * 2);
	if (k < 1) {
		e.globalAlpha = a * (1 - k) * .95, e.fillStyle = w;
		for (let t = 0; t < 7; t++) {
			let g = (t - 3) / 3, ang = g * (.75 + .35 * k), L = s * (1 - .45 * Math.abs(g)) * (1.05 - .55 * k) * (.85 + .3 * ((t * .618) % 1)), bx = g * s * (.32 + .25 * k), wd = s * .09 * (1 - .4 * Math.abs(g));
			e.beginPath(), e.moveTo(bx - wd, 0), e.quadraticCurveTo(bx + Math.sin(ang) * L * .5 - wd * .5, -Math.cos(ang) * L * .55, bx + Math.sin(ang) * L, -Math.cos(ang) * L), e.quadraticCurveTo(bx + Math.sin(ang) * L * .5 + wd * .5, -Math.cos(ang) * L * .45, bx + wd, 0), e.closePath(), e.fill(), J(e, w, bx + Math.sin(ang) * L * 1.08, -Math.cos(ang) * L * 1.08, wd * .7, wd * .8);
		}
		e.globalAlpha = a * (1 - k) * .6, J(e, f, 0, 0, s * (.55 + .4 * k), s * .12);
	}
	// gotas
	for (let t = 0; t < n; t++) {
		let r = (t * .618) % 1, d = t % 2 ? 1 : -1, g = s * (.4 + 1.1 * r), u = q * (1.1 + .4 * r);
		if (u > 1) continue;
		let gx = d * g * u, gy = -s * (1.6 + 1.2 * r) * u * (1 - u) * 4 * .5, z = s * (.07 + .05 * r) * (1 - u * .6);
		e.globalAlpha = a * (1 - u * .8), J(e, t % 3 ? w : f, gx, gy, z, z * 1.25, d * .5);
	}
	e.globalAlpha = a, e.restore();
}
// ---------------------------------------------------------------- jacaré-açu (visitante no lugar do tubarão), virado para a esquerda
function mmArtLegJ(e, C, x, y, a, hind) {
	// pata encolhida para trás (nadando): coxa, canela e dedos com membrana
	mp(e, x, y, a, () => {
		let k = hind ? 1.25 : 1, P = "M-6 -4C-8 6 -4 14 4 17C10 19 18 19 26 20C30 21 34 23 36 22C34 19 30 18 28 17C32 17 36 18 37 16C34 14 28 14 24 13C18 12 12 10 9 6C8 2 8 -2 8 -4Z";
		e.scale(k, k), Z(e, C.s, P), Z(e, hp(e, 0, -4, 0, 20, C.l, C.m, C.d), "M-4 -3C-6 6 -2 13 5 15.5C11 17 18 17.5 25 18.5C29 19.5 31 20.5 33 20.5C31 19 28 18 26 17C30 16.8 33 17 34 16C31 15 27 15 23 14C17 13 11 11 7.5 6.5C6.5 2.5 6.5 -1 6.5 -3Z");
		for (let r = 0; r < 3; r++) J(e, C.d + "90", 1 + r * 2.5, 2 + r * 4, 2.4, 1.4, .5);
	});
}
function mmArtJacare(e, i, gold) {
	let C = gold ? { d: "#7a4206", m: "#c47a12", l: "#f0b030", b: "#fff0a8", s: "#5a2e04", e: "#fff6b0" } : { d: "#1c2416", m: "#34422a", l: "#5a6c3e", b: "#d6c894", s: "#11160d", e: "#f2c63a" };
	let v = .5 + .5 * Math.sin(i * .7), pd = Math.sin(i * 2.6 + 1);
	// rabo: espinha ondulando, grosso na base e fino na ponta
	let tail = (x) => { let z = (x - 30) / 142; return [x, 1 + 10 * z * z * Math.sin(i * 2.6 - z * 3.2), 14 * (1 - z) ** .85 + 1.2]; };
	let up = [], dn = [];
	for (let k = 0; k <= 16; k++) { let [x, y, h] = tail(30 + k * 142 / 16); up.push([x, y - h * 1.1]), dn.push([x, y + h * .78]); }
	e.beginPath(), e.moveTo(up[0][0], up[0][1]);
	for (let p of up) e.lineTo(p[0], p[1]);
	for (let p of dn.slice().reverse()) e.lineTo(p[0], p[1]);
	e.closePath(), e.fillStyle = C.s, e.fill(), e.save(), e.clip(), X(e, hp(e, 0, -18, 0, 14, C.l, C.m, C.d, C.b), 20, -40, 170, 70);
	// faixas escuras atravessadas (típicas do jacaré) e escamas laterais
	for (let k = 0; k < 9; k++) { let [x, y, h] = tail(52 + k * 14); e.globalAlpha *= .55, Y(e, C.s, x - 3, y - h * 1.2, x + 3, y - h * 1.2, x + 5, y + h, x - 1, y + h), e.globalAlpha /= .55; }
	for (let k = 0; k < 14; k++) { let [x, y, h] = tail(36 + k * 9); J(e, Md(C.m, C.l, .4), x, y - h * .35, 3.2 * (1 - k / 18), 1.8 * (1 - k / 18)); }
	e.restore();
	// crista dupla de escamas no rabo (vira uma só na ponta)
	for (let k = 0; k < 15; k++) {
		let [x, y, h] = tail(36 + k * 9), s = 6 * (1 - k / 17);
		Y(e, C.s, x - s, y - h * 1.05, x - s * .1, y - h * 1.05 - s * 1.3, x + s * .7, y - h * 1.05), Y(e, C.l, x - s * .5, y - h * 1.05 - .4, x - s * .1, y - h * 1.05 - s * 1.05, x + s * .2, y - h * 1.05 - .4);
	}
	// pata de trás (lado de lá), mais escura
	e.globalAlpha *= .8, mmArtLegJ(e, { s: C.s, l: C.m, m: C.d, d: C.s }, 20, 6, -.15 + .2 * pd, 1), e.globalAlpha /= .8;
	// cabeça (antes do corpo: o pescoço cobre a nuca)
	mp(e, -62, 0, 0, () => {
		e.scale(.82, .9);
		let o = v * .08;
		mp(e, 0, 4, -o, () => {
			Z(e, C.s, "M10 -2C-20 0 -50 2 -72 6C-80 8 -82 12 -76 13C-54 14 -24 14 12 12Z"), Z(e, hp(e, 0, 0, 0, 14, C.m, C.b), "M9 -1C-20 1 -50 3 -71 7C-78 9 -79 11 -75 12C-54 12 -24 12 11 10Z");
			for (let k = 0; k < 9; k++) Y(e, "#f4f0dc", -72 + k * 8, 6.5, -69.5 + k * 8, 1.5, -67 + k * 8, 6.5);
		});
		let S = "M16 -20C-6 -24 -16 -22 -24 -16C-40 -12 -60 -10 -74 -8C-80 -7 -82 -3 -80 0C-78 4 -72 5 -60 5C-40 5 -16 5 16 6Z";
		Z(e, C.s, "M18 -22C-6 -26 -16 -24 -25 -18C-40 -14 -60 -12 -75 -10C-83 -9 -85 -3 -82 1C-80 6 -72 7 -60 7C-40 7 -16 7 18 8Z"), Z(e, hp(e, 0, -24, 0, 6, C.l, C.m, C.d), S);
		e.save(), e.clip(mmArtPath(e, S));
		for (let k = 0; k < 14; k++) J(e, C.d + "90", -70 + k * 5.2 + (k % 2) * 2, -6 + (k % 3) * 2.5, 1.6, 1.1);
		Z(e, "#ffffff22", "M-74 -8C-60 -11 -40 -13 -24 -16C-40 -11 -60 -8 -74 -5Z");
		e.restore();
		for (let k = 0; k < 9; k++) Y(e, "#f4f0dc", -76 + k * 8, 3.5, -73.5 + k * 8, 8.5 + (k % 3 === 1) * 2, -71 + k * 8, 3.5);
		mmArtStroke(e, C.s, 1.6, "M-80 2C-60 5 -30 5 10 6");
		J(e, C.s, -76, -9, 4.2, 3.2), J(e, C.m, -76, -10, 3, 2), J(e, "#050805", -75.5, -10.2, 1.2, .8);
	});
	// corpo com pescoço arredondado (placas da nuca) e traseira afinando para o rabo
	let B = "M-70 -12C-64 -18 -50 -21 -30 -22C0 -24 24 -22 40 -17C50 -14 56 -10 58 -4C58 4 52 10 42 13C20 18 -10 19 -36 17C-52 16 -62 12 -68 6C-72 2 -73 -6 -70 -12Z";
	Z(e, C.s, "M-72 -13C-66 -20 -50 -23 -30 -24C0 -26 24 -24 41 -19C52 -16 58 -11 60 -4C60 5 54 12 43 15C20 20 -10 21 -36 19C-53 18 -64 14 -70 7C-74 2 -75 -7 -72 -13Z"), Z(e, hp(e, 0, -24, 0, 18, C.l, C.m, C.d, C.b), B);
	e.save(), e.clip(mmArtPath(e, B));
	Z(e, C.b, "M-72 7C-40 12 0 14 60 6L60 24L-72 24Z");
	for (let k = 0; k < 12; k++) X(e, Md(C.b, C.d, .35), -64 + k * 10, 7, 1.2, 14);
	for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) {
		let x = -56 + k * 10 + (r % 2) * 5, y = -20 + r * 6.5 + Math.abs(k - 5) * .3;
		J(e, C.s, x, y + 1, 4.2, 2.8), J(e, Md(C.m, C.l, .3 + .2 * (r === 0)), x - .4, y, 3.4, 2.1), J(e, C.l, x - 1.2, y - .8, 1.4, .8);
	}
	// sombra embaixo e brilho molhado em cima
	Z(e, "#00000030", "M-72 2C-40 8 0 10 60 2L60 24L-72 24Z"), Z(e, "#ffffff26", "M-64 -15C-40 -20 0 -22 36 -18C0 -19 -40 -17 -64 -12Z");
	e.restore();
	// placas grandes da nuca
	for (let k = 0; k < 3; k++) J(e, C.s, -66 + k * 6, -15 - k * 1.2, 3.4, 2.6), J(e, C.l, -66.5 + k * 6, -15.8 - k * 1.2, 2.2, 1.4);
	for (let k = 0; k < 10; k++) { let x = -50 + k * 10.5, y = -21.5 + .25 * Math.abs(k - 5); Y(e, C.s, x - 3, y + 1, x, y - 4, x + 3, y + 1), Y(e, C.l, x - 1.4, y, x, y - 3, x + .6, y); }
	// patas do lado de cá
	mmArtLegJ(e, C, 28, 8, -.1 + .25 * pd, 1), mmArtLegJ(e, C, -44, 9, -.05 + .25 * Math.sin(i * 2.6 + 2.5), 0);
	// olho saltado com pupila de fenda (por cima do pescoço)
	mp(e, -62, 0, 0, () => {
		e.scale(.82, .9);
		J(e, C.s, -10, -21, 8.5, 6.5), J(e, C.m, -10, -22, 7, 5), gp(e, -10, -22, 9, gold ? "#fff6b0" : "#ffd84a");
		J(e, hp(e, -10, -26, -10, -19, "#fff6c0", C.e, "#b07a10"), -10, -22, 4, 3.3), J(e, "#0a0a06", -10, -22, 1, 3), J(e, "#ffffff", -11.4, -23.4, 1, .8);
		Z(e, C.s, "M-17 -24C-13 -28 -6 -28 -2 -24C-6 -26 -13 -26 -17 -23Z");
	});
}
