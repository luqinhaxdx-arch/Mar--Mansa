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
