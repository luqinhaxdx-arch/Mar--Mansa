// Maré Mansa · Amazônia: as 7 lendas desenhadas no estilo das lendas do Ártico.
// Cada lenda é desenhada numa tela à parte (com reflexo na água, brilho e faíscas), igual à raposa e ao cervo.
// Coordenadas locais: chão/água em y = 0, a lenda olha para a esquerda (para o barco).
function mmArtRos(e, x, y, r, a = 0) {
	// roseta de onça: anel quebrado escuro com miolo alaranjado
	J(e, "#b8681e", x, y, r * .62, r * .5, a);
	e.strokeStyle = "#20140b", e.lineWidth = r * .32, e.lineCap = "round";
	for (let k = 0; k < 4; k++) {
		let b = a + k * 1.62 + .3 * Math.sin(x * 3 + k);
		e.beginPath(), e.ellipse(x, y, r, r * .82, a, b, b + 1.05), e.stroke();
	}
}
function mmArtFur(e, c, x, y, a, l, w) {
	// tufo de pelo: folha fina e curva
	mp(e, x, y, a, () => {
		e.beginPath(), e.moveTo(0, 0), e.quadraticCurveTo(l * .5, -w, l, 0), e.quadraticCurveTo(l * .5, w * .4, 0, 0), e.fillStyle = c, e.fill();
	});
}
function mmArtBlink(t) {
	return 1 - .95 * Math.max(0, Math.cos(t * 1.43)) ** 240;
}
// ---------------------------------------------------------------- Onça Lendária (sentada, olhando o barco)
function mmArtOnca(e, t) {
	let br = Math.sin(t * 1.6), tw = Math.sin(t * .9), ear = Math.max(0, Math.sin(t * 2.3)) ** 12;
	let coat = hp(e, 0, -150, 0, 0, "#f3b13c", "#e7962a", "#d27e1f", "#b8661a");
	// rabo, atrás de tudo, balançando
	mp(e, 86, -20, .1 * tw, () => {
		let T = "M0 0C30 -6 54 -30 56 -62C58 -88 44 -108 52 -126C56 -134 66 -134 68 -126C60 -104 74 -86 72 -58C70 -20 40 8 2 12Z";
		Z(e, "#7a4512", T), Z(e, hp(e, 0, -120, 60, 10, "#ffcc62", "#e7962a", "#b0611a"), T);
		e.save(), e.clip(mmArtPath(e, T));
		for (let [x, y, r] of [[24, -4, 6], [46, -24, 6], [56, -50, 5.5], [58, -76, 5], [54, -100, 4.4]]) mmArtRos(e, x, y, r, .5);
		Z(e, "#1d130b", "M48 -124C52 -134 70 -136 70 -120C66 -118 56 -116 48 -124Z"), e.restore();
	});
	// pernas de trás (lado de lá, mais escuras)
	Z(e, "#8a4c14", "M-4 -70C-8 -44 -6 -20 -2 -6C-8 -4 -8 2 0 2L22 2C26 0 26 -6 20 -8C20 -30 22 -52 26 -72Z");
	// corpo
	let B = "M-62 -150C-72 -112 -66 -66 -46 -38C-20 -10 30 -2 72 -2C100 -2 108 -24 102 -50C96 -78 68 -96 40 -106C14 -118 -10 -146 -22 -170Z";
	Z(e, "#6a3a10", B), e.save(), e.translate(0, br * .8), Z(e, coat, B), e.save(), e.clip(mmArtPath(e, B));
	// barriga e peito claros
	Z(e, hp(e, -60, -100, -20, -20, "#fff3d6", "#f6dcae", "#f6dcae00"), "M-70 -130C-70 -90 -62 -50 -30 -24C-10 -10 30 -4 60 -2L60 20L-80 20Z");
	// sombra das costas e luz no lombo
	Z(e, "#9a520f55", "M-20 -150C10 -126 50 -112 80 -92C100 -78 112 -58 110 -40L120 -40L120 -160Z");
	Z(e, "#ffd98a8c", "M-22 -138C4 -118 40 -104 68 -88C40 -98 10 -110 -14 -126Z");
	for (let [x, y, r, a] of [[-12, -112, 8, .2], [10, -96, 9, .1], [34, -88, 9.5, -.1], [58, -76, 9, -.2], [80, -60, 8, -.3], [-2, -80, 7.5, .3], [22, -66, 8.5, 0], [46, -56, 8.5, -.2], [70, -38, 8, -.4], [-24, -92, 7, .4], [-6, -54, 6.5, .2], [16, -36, 7, 0], [92, -30, 6, -.5], [-32, -60, 5.5, .3]]) mmArtRos(e, x, y, r, a);
	e.restore();
	// coxa de trás (lado de cá), com contorno de luz
	let K = "M14 -40C14 -72 44 -86 72 -80C100 -72 108 -40 98 -18C90 -4 70 2 48 2C26 2 14 -14 14 -40Z";
	Z(e, hp(e, 30, -84, 80, 0, "#ffc457", "#e18d26", "#b86419"), K), e.save(), e.clip(mmArtPath(e, K));
	for (let [x, y, r, a] of [[40, -62, 8, .2], [66, -64, 8.5, -.1], [86, -44, 7.5, -.4], [36, -34, 7.5, .1], [60, -36, 8, 0], [82, -16, 6, -.3], [44, -10, 6, .2]]) mmArtRos(e, x, y, r, a);
	Z(e, "#ffe7a861", "M22 -56C30 -76 52 -84 72 -80C52 -78 34 -70 22 -56Z"), e.restore();
	// pata de trás apoiada no chão
	Z(e, "#6a3a10", "M12 -10C14 -18 40 -18 46 -8C48 -2 44 3 36 3L18 3C10 3 9 -4 12 -10Z"), Z(e, hp(e, 0, -16, 0, 3, "#f8dcaa", "#e2a85c"), "M14 -9C16 -16 38 -16 44 -7C45 -2 42 1 36 1L18 1C12 1 11 -4 14 -9Z");
	for (let k = 0; k < 3; k++) Jd(e, "#8a5a2a", 1.2, 20 + k * 7, -3, 20 + k * 7, 1);
	e.restore();
	// pata da frente (lado de lá)
	let G = "M-26 -84C-30 -56 -28 -26 -24 -8C-30 -6 -30 2 -22 2L2 2C6 0 6 -6 0 -8C0 -32 2 -60 6 -84Z";
	Z(e, hp(e, -28, 0, 6, 0, "#c98a46", "#b06a22", "#8a4c14"), G), e.save(), e.clip(mmArtPath(e, G));
	for (let [x, y] of [[-16, -70], [-6, -58], [-18, -46], [-6, -34], [-14, -22]]) J(e, "#2a1a0e", x, y, 2.4, 2);
	e.restore();
	// pata da frente (lado de cá)
	let F = "M-58 -84C-62 -54 -60 -26 -56 -9C-63 -7 -64 2 -55 3L-28 3C-21 1 -21 -7 -28 -9C-28 -32 -26 -60 -22 -86Z";
	Z(e, "#6a3a10", F), Z(e, hp(e, -60, 0, -22, 0, "#f8d08a", "#eba23c", "#c9761f"), F), e.save(), e.clip(mmArtPath(e, F));
	for (let [x, y] of [[-46, -70], [-36, -58], [-48, -46], [-34, -36], [-44, -24], [-30, -18], [-52, -60], [-40, -80]]) J(e, "#2a1a0e", x, y, 2.6, 2.2);
	Z(e, "#fff2d680", "M-58 -84C-62 -54 -60 -26 -56 -9L-50 -9C-54 -30 -54 -60 -52 -84Z");
	e.restore();
	for (let k = 0; k < 3; k++) Jd(e, "#9a6a3a", 1.3, -50 + k * 7, -3, -50 + k * 7, 2);
	// cabeça (3/4, olhando para a esquerda): larga e pesada como a de uma onça adulta
	mp(e, -50, -176 + br * 1.2, .04 * Math.sin(t * .5), () => {
		e.scale(.86, .86);
		// orelhas pequenas e redondas, bem separadas
		for (let [x, s, a] of [[-30, 1, -.45], [24, -1, .4]]) mp(e, x, -30, a + (s > 0 ? -.25 * ear : 0), () => {
			Z(e, "#4a2a0c", "M-12 6C-14 -8 -8 -18 0 -18C9 -17 13 -6 10 6Z"), Z(e, "#e99a34", "M-9 4C-11 -6 -6 -14 0 -14C7 -13 10 -5 8 4Z"), Z(e, "#f8dcb0", "M-5 4C-6 -3 -3 -8 0 -8C4 -8 5 -3 4 4Z"), Z(e, "#1f140b", "M-12 -2C-10 -12 -4 -18 2 -18C-2 -12 -6 -8 -12 -2Z");
		});
		// cara larga com papada
		let Hd = "M-50 2C-52 -22 -30 -38 -4 -38C24 -38 46 -22 44 0C44 14 36 24 26 30C14 38 -18 38 -30 30C-42 24 -50 14 -50 2Z";
		Z(e, "#5a300c", Hd), Z(e, hp(e, 0, -38, 0, 36, "#f5b444", "#e8962a", "#cf7e22"), Hd), e.save(), e.clip(mmArtPath(e, Hd));
		// papada e focinho em tom creme (sem bochechas brancas de gatinho)
		Z(e, hp(e, 0, 0, 0, 36, "#f3c27a", "#fbe6c4"), "M-26 4C-30 22 -16 36 -2 36C14 36 26 22 22 4C14 -2 -18 -2 -26 4Z");
		Z(e, "#fff4de", "M-14 18C-16 28 -8 34 -2 34C6 34 12 28 10 18C4 22 -8 22 -14 18Z");
		// pintas da testa e das bochechas
		for (let [x, y, r] of [[-10, -30, 2.4], [2, -32, 2.6], [14, -29, 2.4], [-22, -26, 2.2], [-4, -22, 2], [8, -22, 2.1], [24, -24, 2.2], [-32, -16, 2.4], [32, -14, 2.4], [-40, -4, 2.2], [38, -2, 2.2], [-38, 10, 2], [34, 12, 2], [-30, 20, 1.8], [28, 22, 1.8], [-6, -12, 1.6], [6, -12, 1.6]]) J(e, "#24170c", x, y, r, r * .9);
		Z(e, "#ffd47a70", "M-34 -26C-20 -36 6 -38 28 -30C6 -32 -16 -30 -34 -26Z"), Z(e, "#9a520f40", "M-50 2C-48 18 -38 28 -26 32C-38 32 -50 20 -50 2Z");
		e.restore();
		// olhos dourados que brilham
		let bl = mmArtBlink(t);
		for (let [x, s] of [[-20, 1], [14, -1]]) mp(e, x, -9, s * .1, () => {
			e.scale(s * 1.15, bl * 1.15), Z(e, "#2a170a", "M-10 1C-5 -7 6 -7 10 -1C6 5 -5 6 -10 1Z"), Z(e, hp(e, 0, -6, 0, 5, "#fff6b0", "#ffc02a", "#e07a10"), "M-7.5 .5C-4 -5 5 -5 7.5 -1C4 3.5 -4 4 -7.5 .5Z"), J(e, "#140a04", .5, -.6, 1.6, 4), J(e, "#ffffff", 3, -2.4, 1.5, 1.2);
		});
		gp(e, -20, -9, 13, "#ffd040"), gp(e, 14, -9, 13, "#ffd040");
		// marcas escuras que descem dos olhos
		mmArtStroke(e, "#3a220e", 1.6, "M-27 -6C-28 2 -26 8 -20 12"), mmArtStroke(e, "#3a220e", 1.6, "M21 -6C22 2 19 8 13 12");
		// focinho largo, nariz e boca
		Z(e, "#b9764a", "M-12 6C-12 0 10 0 10 6C8 12 4 15 -1 15C-6 15 -10 12 -12 6Z"), Z(e, "#3a2016", "M-11 5C-11 1 9 1 9 5C7 9 3 11 -1 11C-5 11 -9 9 -11 5Z"), Z(e, "#d9a090", "M-6 3C-4 1.5 2 1.5 4 3C2 4.6 -4 4.6 -6 3Z");
		mmArtStroke(e, "#3a2016", 1.6, "M-1 11L-1 19M-1 19C-5 21 -10 22 -15 22M-1 19C3 21 8 22 13 22");
		for (let k = 0; k < 4; k++) J(e, "#3a2016", -10 + (k % 2) * -4, 17 + k * 2, .9, .9), J(e, "#3a2016", 8 + (k % 2) * 4, 17 + k * 2, .9, .9);
		for (let k = 0; k < 3; k++) mmArtStroke(e, "#fff8e6b0", .9, "M-16 " + (18 + k * 3) + "Q-34 " + (14 + k * 5) + " -50 " + (12 + k * 8)), mmArtStroke(e, "#fff8e6b0", .9, "M14 " + (18 + k * 3) + "Q32 " + (14 + k * 5) + " 46 " + (12 + k * 8));
	});
	// pelos do peito
	for (let k = 0; k < 6; k++) mmArtFur(e, k % 2 ? "#fff6e2" : "#f4d9a8", -66 + k * 2, -132 + k * 11, 2.5 + .05 * k, 9, 3);
}
// ---------------------------------------------------------------- Boto cor-de-rosa (salta rio abaixo; o chapéu branco boia na água)
var mmArtBotoB = "M-96 3C-86 1 -74 -1 -66 -3C-64 -15 -58 -27 -42 -29C-30 -30 -24 -25 -14 -25C10 -25 40 -19 62 -10C72 -6 80 -4 86 -3L86 4C68 9 44 17 16 20C-12 22 -34 20 -50 13C-62 9 -78 7 -96 7Z";
function mmArtBotoBody(e, t) {
	let w = Math.sin(t * 9);
	// cauda
	mp(e, 84, 0, .28 * w, () => {
		let T = "M-2 -2C8 -12 22 -21 32 -19C26 -10 21 -3 19 1C23 6 28 13 32 20C20 20 8 12 -2 5Z";
		Z(e, "#8a3f58", T), Z(e, hp(e, 0, -20, 0, 20, "#c97890", "#e99aae", "#b85f7a"), T), Z(e, "#ffe2ea66", "M2 -2C10 -10 20 -16 28 -17C20 -12 12 -6 4 0Z");
	});
	// nadadeira de lá
	Z(e, "#a24f6a", "M-20 10C-14 22 -2 30 8 30C4 22 -2 16 -6 10Z");
	// corpo
	let B = mmArtPath(e, mmArtBotoB);
	e.strokeStyle = "#7c344c", e.lineWidth = 3, e.stroke(B), e.fillStyle = hp(e, 0, -28, 0, 20, "#b9677f", "#e88fa5", "#f6b3c2", "#ffe3e9"), e.fill(B), e.save(), e.clip(B);
	Z(e, "#a9506a55", "M-60 -30C-30 -24 20 -20 70 -8L90 -8L90 -40L-60 -40Z");
	Z(e, "#fff2f5c8", "M-52 -16C-34 -24 0 -22 40 -15C4 -17 -30 -17 -52 -13Z");
	Z(e, "#ffffff70", "M-88 4C-70 6 -50 12 -20 16C10 18 36 14 60 8C36 18 0 22 -30 19C-56 16 -76 9 -88 6Z");
	// manchas cinza-rosadas, típicas do boto
	for (let [x, y, r] of [[-10, -12, 6], [14, -8, 5], [34, -6, 4.4], [-22, 2, 4], [50, -2, 3.6]]) e.globalAlpha *= .3, J(e, "#8a3f58", x, y, r, r * .6, .2), e.globalAlpha /= .3;
	e.restore();
	// crista baixa no lugar da barbatana
	Z(e, "#a24f6a", "M4 -23C12 -31 26 -31 36 -20Z"), Z(e, "#f3b3c4", "M8 -23C14 -28 24 -28 31 -21Z");
	// boca, olho, respiradouro
	mmArtStroke(e, "#7c344c", 1.4, "M-93 4C-80 5 -70 5 -60 2"), mmArtStroke(e, "#ffe3e9", 1, "M-90 6C-80 7 -70 7 -62 5");
	J(e, "#3a1420", -44, -8, 3.2, 2.8), J(e, "#ffffff", -43, -9, 1.1, 1), mmArtStroke(e, "#a24f6a", 1.2, "M-38 -27C-35 -29 -31 -29 -29 -27");
	// nadadeira de cá
	mp(e, -24, 12, .25 * Math.sin(t * 9 + 1), () => {
		let P = "M0 0C4 14 14 24 26 26C22 16 14 6 8 -1Z";
		Z(e, "#8a3f58", P), Z(e, hp(e, 0, 0, 20, 24, "#f6b3c2", "#d07a92"), P);
	});
}
function mmArtHat(e, x, y, a, s) {
	mp(e, x, y, a, () => {
		e.scale(s, s), J(e, "#00000030", 0, 4, 30, 4);
		Z(e, "#d8d0c0", "M-30 0C-30 -6 30 -6 30 0C30 5 -30 5 -30 0Z"), Z(e, hp(e, 0, -6, 0, 4, "#fffef8", "#ece4d2"), "M-29 -1C-29 -6 29 -6 29 -1C29 3 -29 3 -29 -1Z");
		Z(e, hp(e, -14, 0, 14, 0, "#e6ddca", "#fffdf6", "#ded4c0"), "M-15 -3C-16 -14 -12 -22 0 -22C12 -22 16 -14 15 -3Z"), Z(e, "#c9bfa9", "M-6 -21C-2 -18 2 -18 6 -21C3 -23 -3 -23 -6 -21Z");
		Z(e, "#2a2420", "M-15.5 -8C-6 -6 6 -6 15.5 -8L15.2 -4C6 -2 -6 -2 -15.2 -4Z"), Z(e, "#5a4c44", "M-15 -7.5C-6 -5.6 6 -5.6 15 -7.5L15 -6.8C6 -5 -6 -5 -15 -6.8Z");
	});
}
function mmArtBoto(e, t, B) {
	let k = t * .42 % 1, air = k < .6, s = k / .6;
	// chapéu boiando atrás
	mmArtHat(e, 150 + 10 * Math.sin(t * .4), -3 + 2.5 * Math.sin(t * 1.5), .07 * Math.sin(t * 1.2), 1.15);
	for (let j = 0; j < 2; j++) {
		let q = (t * .5 + j * .5) % 1;
		e.globalAlpha = (1 - q) * .7, e.beginPath(), e.ellipse(150, 1, 30 + 30 * q, 3 + 4 * q, 0, 0, tl), e.strokeStyle = "#ffe8ee", e.lineWidth = 1.6, e.stroke(), e.globalAlpha = 1;
	}
	if (air) {
		let x = 100 - 200 * s, y = -Math.sin(Math.PI * s) * 125, dx = -200, dy = -125 * Math.PI * Math.cos(Math.PI * s);
		// rastro de gotas
		for (let j = 1; j < 9; j++) {
			let u = s - j * .022;
			if (u < 0) break;
			J(e, j % 2 ? "#fff3f6" : "#ffc4d2", 100 - 200 * u + 4 * Math.sin(j * 7), -Math.sin(Math.PI * u) * 125 + 5 * j, 2.6 - j * .2, 3 - j * .2);
		}
		mp(e, x, y, Math.atan2(-dy, -dx), () => mmArtBotoBody(e, t));
		s < .3 && mmArtSplash(e, 100, 0, 34, s / .3, 0, 11);
	} else {
		let q = (k - .6) / .4;
		mmArtSplash(e, -100, 0, 40, Math.min(1, q * 1.3), 0, 12);
	}
}
// ---------------------------------------------------------------- fogo (Mula e Boitatá)
// língua de fogo que nasce em (0,0) e sobe até (dx,-h); w = largura da base
function mmArtTongue(e, c, w, h, dx, t, k) {
	let a = Math.sin(t * 11 + k * 2.3) * w * .35, b = Math.sin(t * 7 + k) * w * .3;
	e.beginPath(), e.moveTo(-w, 0), e.bezierCurveTo(-w * 1.1, -h * .35, -w * .3 + a, -h * .55, dx + b * .5, -h), e.bezierCurveTo(w * .5 + a, -h * .6, w * 1.15, -h * .3, w, 0), e.quadraticCurveTo(0, w * .5, -w, 0), e.fillStyle = c, e.fill();
}
function mmArtFire(e, x, y, w, h, lean, t, k = 0, blue = 0) {
	mp(e, x, y, 0, () => {
		let C = blue ? [["#1f4fd0d0", 1], ["#2f9cffd8", .82], ["#ffb43ae0", .58], ["#fff4c4", .34]] : [["#b8200cd0", 1], ["#ff5a1ae0", .84], ["#ffa52ee8", .6], ["#fff2b0", .36]];
		for (let j = 0; j < 3; j++) {
			let o = (j - 1) * w * .55, hh = h * (j === 1 ? 1 : .7 + .15 * Math.sin(t * 5 + j + k)), f = .85 + .15 * Math.sin(t * 13 + j * 3 + k);
			for (let [c, z] of C) mp(e, o, 0, 0, () => mmArtTongue(e, c, w * z * (j === 1 ? 1 : .7), hh * z * f, lean * hh * z, t, j + k));
		}
	});
}
function mmArtEmbers(e, x, y, n, t, sp, up, col) {
	for (let j = 0; j < n; j++) {
		let z = q(t * sp + j * .618, 1), px = x + (j * 37 % 50 - 25) - z * up * .6 + 8 * Math.sin(t * 3 + j), py = y - z * up;
		e.globalAlpha = (1 - z) * .95, J(e, j % 3 ? col : "#fff4c0", px, py, 2.2 * (1 - z) + .6, 2.2 * (1 - z) + .6);
	}
	e.globalAlpha = 1;
}
// ---------------------------------------------------------------- Mula sem cabeça (galopa pela margem, fogo no lugar da cabeça)
function mmArtLeg2(e, x, y, a, b, l1, l2, w1, w2, c1, c2, shoe) {
	mp(e, x, y, a, () => {
		e.beginPath(), e.moveTo(-w1, -6), e.bezierCurveTo(-w1 * 1.15, l1 * .4, -w2 * 1.5, l1 * .8, -w2 * 1.1, l1), e.lineTo(w2 * 1.1, l1), e.bezierCurveTo(w2 * 1.4, l1 * .7, w1 * .9, l1 * .3, w1, -6), e.closePath(), e.fillStyle = c1, e.fill();
		mp(e, 0, l1, b, () => {
			J(e, c2, 0, 0, w2 * 1.2, w2 * 1.1), e.beginPath(), e.moveTo(-w2 * .8, 0), e.lineTo(-w2 * .62, l2 - 8), e.quadraticCurveTo(-w2 * .9, l2 - 3, -w2 * .7, l2), e.lineTo(w2 * 1.1, l2), e.quadraticCurveTo(w2, l2 - 6, w2 * .7, l2 - 9), e.lineTo(w2 * .8, 0), e.closePath(), e.fillStyle = c2, e.fill();
			// casco e ferradura em brasa
			e.beginPath(), e.moveTo(-w2 * .95, l2 - 1), e.lineTo(w2 * 1.3, l2 - 1), e.lineTo(w2 * 1.55, l2 + 8), e.lineTo(-w2 * 1.05, l2 + 8), e.closePath(), e.fillStyle = "#15100c", e.fill();
			X(e, shoe, -w2 * 1.1, l2 + 6.2, w2 * 2.7, 2.4);
		});
	});
}
function mmArtMula(e, t, B) {
	let ph = t * 8.5, bob = -5 * Math.abs(Math.sin(ph)), gl = .75 + .25 * Math.sin(t * 13), L = (o) => Math.sin(ph + o);
	let dk = "#1a120d", c1 = "#3e2c22", c2 = "#2c2018", sh = Md("#ff8a2a", "#fff0a0", gl * .5);
	// pernas de lá
	mmArtLeg2(e, 34, -84 + bob, .55 * L(2.4), .9 * Math.max(0, L(3.4)), 40, 44, 11, 5, c2, dk, sh);
	mmArtLeg2(e, -48, -88 + bob, -.5 * L(.9), -.8 * Math.max(0, L(1.9)) + .15, 42, 44, 14, 5, c2, dk, sh);
	// rabo de fogo, varrido para trás
	mp(e, -80, -118 + bob, -1.15 + .12 * Math.sin(t * 6), () => {
		mmArtFire(e, 0, 0, 12, 78, -.35, t, 7), mmArtFire(e, 6, 4, 8, 52, -.5, t, 9);
	});
	mp(e, 0, bob, 0, () => {
		let Bd = "M-78 -120C-70 -132 -50 -134 -32 -128C-10 -122 14 -124 34 -130C52 -140 70 -152 84 -164L102 -142C92 -126 80 -108 72 -96C64 -84 50 -78 40 -80C20 -82 -20 -84 -40 -82C-56 -80 -70 -86 -80 -96C-86 -104 -86 -114 -78 -120Z";
		Z(e, "#0e0a07", Bd), e.save(), e.translate(1.2, 1.2), Z(e, hp(e, 0, -150, 0, -78, "#5e4434", "#3e2c22", "#2a1e17", "#1a130e"), Bd), e.restore();
		e.save(), e.clip(mmArtPath(e, Bd));
		// luz do fogo no pescoço e nas costas
		Z(e, hp(e, 110, -160, 10, -110, "#ffb04ae0", "#ff7a2a70", "#ff7a2a00"), "M-40 -140C10 -128 50 -146 90 -170L130 -170L130 -90L-40 -110Z");
		Z(e, hp(e, -90, -130, -50, -100, "#ff9a3aa0", "#ff7a2a00"), "M-90 -140L-40 -140L-40 -80L-90 -80Z");
		// músculos: espádua e anca
		mmArtStroke(e, "#0e0a0790", 2.2, "M30 -126C40 -110 44 -96 40 -82M-30 -126C-44 -110 -58 -100 -78 -98M-6 -84C10 -82 24 -82 38 -82");
		Z(e, "#ffd89a30", "M-70 -124C-50 -130 -36 -128 -22 -124C-40 -124 -56 -122 -70 -118Z");
		e.restore();
		// crina de fogo ao longo do pescoço
		for (let j = 0; j < 5; j++) mmArtFire(e, 40 + j * 10, -134 - j * 6.5, 5, 22 + 6 * Math.sin(t * 9 + j), -.9, t, j + 3);
		// arreio quebrado com corrente
		mmArtStroke(e, "#6a4a2a", 4, "M82 -150C74 -136 70 -122 72 -108"), J(e, "#d9b45a", 77, -136, 3.2, 3.2);
		e.strokeStyle = "#b09878", e.lineWidth = 1.7;
		for (let j = 0; j < 5; j++) e.beginPath(), e.ellipse(72 - j * 4 + 3 * Math.sin(t * 6 + j), -106 + j * 6, 2.4, 3.4, .5, 0, tl), e.stroke();
		// o fogo no lugar da cabeça
		gp(e, 100, -168, 70, "#ff9030");
		mp(e, 93, -153, .55, () => {
			mmArtFire(e, 0, 0, 22, 100, -.75, t, 0), mmArtFire(e, -14, 4, 12, 56, -.9, t, 4), mmArtFire(e, 14, 2, 12, 60, -.6, t, 5);
		});
		J(e, "#fff2b0", 93, -153, 12, 6, .65), J(e, "#ffffff", 93, -153, 6, 3, .65);
	});
	// pernas de cá
	mmArtLeg2(e, 48, -86 + bob, .55 * L(0), .9 * Math.max(0, L(1)), 40, 44, 13, 5.6, c1, c2, sh);
	mmArtLeg2(e, -60, -92 + bob, -.55 * L(3.6), -.85 * Math.max(0, L(4.6)) + .15, 44, 44, 17, 5.6, c1, c2, sh);
	mmArtEmbers(e, 0, -6, B ? 6 : 14, t, 1.4, 50, "#ffb040");
}
// ---------------------------------------------------------------- Boitatá (cobra de fogo que desliza sobre o rio, olhos enormes)
function mmArtBoitata(e, t, B) {
	let N = B ? 18 : 26, P = [];
	for (let i = 0; i <= N; i++) {
		let f = i / N;
		P.push([-150 + i * 17 - 6 * Math.sin(t * 2 + i * .3), -10 + 32 * Math.sin(t * 3.2 - i * .42) * (.2 + .8 * f) - 30 * (1 - f) ** 2, 19 * (1 - .74 * f ** 1.3)]);
	}
	// chamas azuis e laranjas ao longo do corpo (de trás para frente)
	e.save(), e.globalCompositeOperation = "lighter";
	for (let i = N; i >= 1; i--) {
		let [x, y, w] = P[i], [x0, y0] = P[i - 1], a = Math.atan2(y0 - y, x0 - x);
		gp(e, x, y, w * 2.6, i % 2 ? "#2f7cff" : "#ff7a1e");
		mp(e, x, y - w * .3, a * .3, () => mmArtFire(e, 0, 0, w * .8, w * (3.2 + .8 * Math.sin(t * 6 + i)), .75, t, i, i % 3 === 0 ? 0 : 1));
	}
	e.restore();
	// o corpo: brasa dourada com escamas
	for (let [c, z] of [["#7a1a06", 1.15], ["#e0501a", 1], ["#ffa53a", .7], ["#ffe08a", .4], ["#fffbe6", .16]]) {
		e.strokeStyle = c, e.lineCap = "round", e.lineJoin = "round";
		for (let i = 0; i < N; i++) e.lineWidth = (P[i][2] + P[i + 1][2]) * z, e.beginPath(), e.moveTo(P[i][0], P[i][1]), e.lineTo(P[i + 1][0], P[i + 1][1]), e.stroke();
	}
	// escamas de brasa
	for (let i = 1; i < N; i += 1) {
		let [x, y, w] = P[i];
		e.globalAlpha = .55 + .45 * Math.sin(t * 8 + i), J(e, i % 2 ? "#3a7cff" : "#fff0b0", x, y - w * .35, w * .34, w * .22), e.globalAlpha = 1;
	}
	// cabeça
	let [hx, hy] = P[0], [nx, ny] = P[2], ha = Math.atan2(ny - hy, nx - hx);
	mp(e, hx + 6, hy, ha * .7, () => {
		e.scale(1.3, 1.3), gp(e, -14, -4, 64, "#ffb040");
		// crista de fogo atrás da cabeça
		for (let j = 0; j < 5; j++) mmArtFire(e, 2 + j * 8, -10 + j, 6, 30 + 10 * Math.sin(t * 7 + j), .8, t, j + 20, j % 2);
		// cabeça em cunha, com placas de brasa
		let Hd = "M22 -12C8 -20 -12 -21 -30 -15C-42 -11 -52 -5 -54 1C-50 7 -38 9 -26 9C-10 11 8 11 22 8C28 4 28 -8 22 -12Z";
		Z(e, "#4a0e02", Hd), e.save(), e.translate(.8, .8), Z(e, hp(e, 0, -21, 0, 11, "#ffe07a", "#ff9a2e", "#e0561a", "#9a2a08"), Hd), e.restore();
		e.save(), e.clip(mmArtPath(e, Hd));
		mmArtStroke(e, "#9a2a0890", 1.4, "M-40 -6C-30 -4 -20 -4 -10 -6M-6 -16C-2 -8 4 0 10 8M6 -18C10 -10 14 -2 18 6");
		Z(e, "#fff6c090", "M18 -12C4 -18 -14 -18 -30 -13C-14 -15 2 -15 18 -10Z");
		Z(e, "#ffe8a8", "M-52 2C-40 6 -20 8 0 8C-20 10 -40 9 -52 4Z"), e.restore();
		// narina e boca
		J(e, "#4a0e02", -46, -4, 1.8, 1.2, -.3), mmArtStroke(e, "#4a0e02", 1.5, "M-53 2C-40 4 -26 5 -12 4");
		let tg = Math.max(0, Math.sin(t * 4)) * 16;
		tg > 2 && mmArtStroke(e, "#ff3a6a", 1.8, "M-53 2L" + (-55 - tg) + " 2M" + (-55 - tg) + " 2L" + (-60 - tg) + " -2M" + (-55 - tg) + " 2L" + (-60 - tg) + " 6");
		// olho enorme com sobrancelha de placa (cara brava)
		gp(e, -22, -9, 30, "#fff0a0");
		J(e, "#4a0e02", -22, -8, 10, 8.4), J(e, hp(e, 0, -16, 0, 0, "#ffffff", "#fff3a0", "#ffb020"), -22, -8, 8.4, 7), J(e, "#2a0800", -21, -8, 1.8, 6), J(e, "#ffffff", -25, -11, 2, 1.6);
		Z(e, "#6a1604", "M-36 -14C-28 -20 -14 -20 -8 -14C-16 -15 -28 -13 -34 -10Z"), Z(e, "#ffb04a", "M-34 -15C-26 -19 -16 -19 -10 -15C-18 -16 -26 -15 -32 -13Z");
	});
	mmArtEmbers(e, 60, -20, B ? 6 : 16, t, .7, 120, "#ff9a3a");
}
// ---------------------------------------------------------------- Mapinguari (gigante peludo, um olho na testa, boca na barriga)
function mmArtShagFill(e, fill, pt, n, L, droop, seed, a0 = -Math.PI, a1 = Math.PI) {
	// contorno peludo: tufos curvos para fora (e caindo com o peso) ao longo de pt(a)
	let da = (a1 - a0) / n;
	e.beginPath();
	for (let k = 0; k <= n; k++) {
		let a = a0 + da * k, P = pt(a);
		if (!k) { e.moveTo(P[0], P[1]); continue; }
		let am = a - da / 2, M = pt(am), A = pt(am - .01), C = pt(am + .01), tx = C[0] - A[0], ty = C[1] - A[1], tn = Math.hypot(tx, ty) || 1, nx = ty / tn, ny = -tx / tn;
		let r = q(Math.sin(k * 12.9898 + seed) * 43758.5, 1), l = L * (.45 + .9 * r), Tx = M[0] + nx * l, Ty = M[1] + ny * l + l * droop, Pp = pt(a - da);
		e.quadraticCurveTo(Pp[0] + (Tx - Pp[0]) * .6 + nx * l * .2, Pp[1] + (Ty - Pp[1]) * .6 + ny * l * .2, Tx, Ty);
		e.quadraticCurveTo(P[0] + (Tx - P[0]) * .3, P[1] + (Ty - P[1]) * .3, P[0], P[1]);
	}
	e.closePath(), e.fillStyle = fill, e.fill();
}
function mmArtStrand(e, c, x, y, l, bend, w) {
	// mecha de pelo: fio curvo e afinando
	e.beginPath(), e.moveTo(x - w, y), e.quadraticCurveTo(x + bend * .6 - w * .5, y + l * .55, x + bend, y + l), e.quadraticCurveTo(x + bend * .6 + w * .5, y + l * .55, x + w, y), e.closePath(), e.fillStyle = c, e.fill();
}
function mmArtClaw(e, x, y, a, l, w) {
	// garra longa de preguiça-gigante, curva para dentro
	mp(e, x, y, a, () => {
		Z(e, "#2a1608", "M" + (-w) + " 0C" + (-w) + " " + l * .5 + " " + (-w * .2) + " " + l * .85 + " " + w * 1.6 + " " + l + "C" + w * .6 + " " + l * .7 + " " + w + " " + l * .4 + " " + w + " 0Z");
		Z(e, hp(e, 0, 0, 0, l, "#8a7058", "#e8dcc0", "#fffaf0"), "M" + (-w * .7) + " 1C" + (-w * .7) + " " + l * .5 + " " + (-w * .1) + " " + l * .82 + " " + w * 1.35 + " " + (l - 1.5) + "C" + w * .4 + " " + l * .7 + " " + w * .7 + " " + l * .4 + " " + w * .7 + " 1Z");
	});
}
function mmArtMapinguari(e, t, B) {
	let br = 1 + .012 * Math.sin(t * 1.3), sw = Math.sin(t * .8), mo = .5 + .5 * Math.sin(t * 1.7), bl = mmArtBlink(t * .7), P = Math.PI;
	let f0 = "#24100a", f1 = "#4a2214", f2 = "#7a3a22", f3 = "#a65632", f4 = "#d08a58";
	// cheiro forte: névoa esverdeada subindo
	for (let k = 0; k < (B ? 4 : 7); k++) {
		let z = q(t * .12 + k / 7, 1);
		e.globalAlpha = Math.sin(P * z) * .28, J(e, k % 2 ? "#9ab870" : "#7a9a5a", -110 + k * 36 + 26 * Math.sin(z * 4 + k), -20 - 120 * z, 30 + 30 * z, 14 + 10 * z);
	}
	e.globalAlpha = 1;
	// sombra no chão
	J(e, "#00000055", 0, 2, 120, 12);
	// pernas curtas e grossas; pés virados para trás (garras apontam para trás)
	for (let s of [-1, 1]) {
		e.save(), e.scale(s, 1);
		mmArtShagFill(e, f0, a => [44 + Math.cos(a) * 30, -40 + Math.sin(a) * 42], 14, 9, .5, 3 + s);
		Z(e, hp(e, 14, 0, 74, 0, f1, f3, f1), "M18 -50C16 -30 18 -14 24 -6L66 -6C72 -16 72 -34 70 -52Z");
		Z(e, f0, "M14 -8C10 0 20 4 34 4L68 4C78 4 78 -6 70 -10C60 -14 26 -14 14 -8Z"), Z(e, f1, "M18 -7C15 -1 24 1 34 1L66 1C73 1 73 -5 67 -8C58 -11 28 -11 18 -7Z");
		for (let k = 0; k < 3; k++) mmArtClaw(e, 22 + k * 7, -2, 1.9 + k * .12, 16, 2.6);
		e.restore();
	}
	e.save(), e.translate(0, -60), e.scale(br, 2 - br), e.translate(0, 60);
	// corpo: pera enorme com ombros encurvados para cima
	let body = a => {
		let sa = Math.sin(a), u = a + P / 2;
		return [Math.cos(a) * (84 + 18 * sa), -136 + 86 * sa - 22 * (Math.exp(-((u - .85) ** 2) / .09) + Math.exp(-((u + .85) ** 2) / .09)) + 10 * Math.exp(-(u * u) / .12)];
	};
	mmArtShagFill(e, f0, body, B ? 30 : 46, 15, .45, 1);
	let inner = a => { let p = body(a); return [p[0] * .965, -136 + (p[1] + 136) * .965]; };
	mmArtShagFill(e, hp(e, -100, 0, 100, 0, f1, f2, f3, f2, f1), inner, B ? 30 : 46, 11, .5, 1);
	e.save(), e.clip(), e.globalAlpha = .95;
	// mechas de pelo caindo, com luz em cima e sombra embaixo
	for (let k = 0; k < (B ? 40 : 90); k++) {
		let r = q(Math.sin(k * 7.13) * 917.3, 1), r2 = q(Math.sin(k * 3.71) * 513.7, 1), x = -100 + 200 * r, y = -230 + 190 * r2, l = 18 + 16 * q(r * 7.7, 1);
		mmArtStrand(e, y < -170 ? (k % 3 ? f3 : f4) : k % 4 ? f1 : f3, x, y, l, x * .08 + 2 * sw, 2.6);
	}
	e.globalAlpha = 1, Z(e, hp(e, 0, -230, 0, -40, "#ffb07a33", "#00000000", "#00000000", "#0000005a"), "M-120 -240H120V-30H-120Z");
	// barriga de couro onde fica a boca
	e.restore();
	Z(e, hp(e, 0, -150, 0, -70, "#6a4030", "#56302400", "#4a2820"), "M-46 -140C-52 -114 -42 -84 -26 -74C-10 -68 10 -68 26 -74C42 -84 52 -114 46 -140C26 -152 -26 -152 -46 -140Z");
	for (let k = 0; k < 4; k++) mmArtStroke(e, "#2a100a50", 1.6, "M" + (-34 + k * 3) + " " + (-132 + k * 16) + "C-12 " + (-128 + k * 16) + " 12 " + (-128 + k * 16) + " " + (34 - k * 3) + " " + (-132 + k * 16));
	// pelo da barriga caindo por cima da beirada do couro
	for (let k = 0; k < (B ? 10 : 18); k++) {
		let a = -P * .95 + k / 17 * P * .9, x = Math.cos(a) * 48, y = -112 + Math.sin(a) * 40;
		mmArtStrand(e, k % 2 ? f2 : f1, x, y - 6, 16, -x * .12, 3);
	}
	// boca da barriga: abre e fecha devagar
	let mh = 12 + 22 * mo, my = -108;
	gp(e, 0, my, 40 + 20 * mo, "#ff2a10");
	e.beginPath(), e.moveTo(-34, my), e.bezierCurveTo(-24, my - mh, 24, my - mh, 34, my), e.bezierCurveTo(24, my + mh, -24, my + mh, -34, my), e.closePath();
	e.fillStyle = "#1a0404", e.fill(), e.save(), e.clip();
	J(e, hp(e, 0, my - mh, 0, my + mh, "#3a0606", "#a01a10", "#ff5a2a"), 0, my + mh * .4, 22, mh * .5);
	J(e, "#c43a2a", 0, my + mh * .55, 14, mh * .25);
	for (let k = 0; k < 8; k++) {
		let x = -29 + k * 8.3, e2 = 1 - (x / 34) ** 2, yt = my - mh * .9 * e2, yb = my + mh * .9 * e2, l = 7 + 4 * (k % 3 == 1);
		Y(e, "#efe2c4", x - 3.6, yt - 2, x + 3.6, yt - 2, x + .5, yt + l), Y(e, "#d8c8a4", x - 3.2, yb + 2, x + 3.2, yb + 2, x - .5, yb - l * .8);
	}
	e.restore();
	e.lineWidth = 4, e.strokeStyle = "#2a1008", e.lineCap = "round", e.beginPath(), e.moveTo(-36, my), e.bezierCurveTo(-24, my - mh - 3, 24, my - mh - 3, 36, my), e.bezierCurveTo(24, my + mh + 3, -24, my + mh + 3, -36, my), e.stroke();
	mmArtStroke(e, "#b07a6066", 2, "M-30 " + (my - mh - 4) + "C-10 " + (my - mh - 8) + " 10 " + (my - mh - 8) + " 30 " + (my - mh - 4));
	// baba pingando
	let dz = q(t * .6, 1);
	e.globalAlpha = .7, mmArtStroke(e, "#d8e8c0", 1.6, "M14 " + (my + mh * .8) + "Q15 " + (my + mh + 10 * dz) + " 14 " + (my + mh + 18 * dz)), J(e, "#e8f4d8", 14, my + mh + 18 * dz, 2, 2.6), e.globalAlpha = 1;
	// cabeça afundada entre os ombros: um olho só, enorme, na testa
	mp(e, 0, -214, .04 * sw, () => {
		mmArtShagFill(e, f0, a => [Math.cos(a) * 34, -6 + Math.sin(a) * 30], 20, 9, .35, 7);
		mmArtShagFill(e, hp(e, 0, -36, 0, 20, f4, f3, f2), a => [Math.cos(a) * 31, -6 + Math.sin(a) * 27], 20, 7, .4, 7);
		// sobrancelha pesada e olho
		gp(e, 0, -6, 46, "#ff3a1a");
		J(e, "#1a0604", 0, -4, 17, 12.5);
		e.save(), e.translate(0, -4), e.scale(1, bl);
		J(e, hp(e, 0, -10, 0, 10, "#fff2c8", "#ff8a2a", "#c41a08"), 0, 0, 14, 10);
		let lx = 2.5 * Math.sin(t * .5);
		J(e, "#2a0204", lx, 0, 3.4, 9), J(e, "#ffd0a0", lx, 0, 1, 6), J(e, "#ffffff", -5, -4, 3, 2.2);
		e.restore();
		Z(e, f0, "M-26 -14C-16 -26 16 -26 26 -14C18 -18 6 -15 0 -10C-6 -15 -18 -18 -26 -14Z");
		Z(e, f2, "M-24 -16C-14 -25 14 -25 24 -16C16 -20 6 -18 0 -13C-6 -18 -16 -20 -24 -16Z");
		// chifrinhos de pelo endurecido
		for (let s of [-1, 1]) Z(e, f1, "M" + s * 18 + " -28C" + s * 24 + " -40 " + s * 30 + " -46 " + s * 34 + " -48C" + s * 30 + " -40 " + s * 28 + " -32 " + s * 26 + " -24Z");
	});
	// manto de pelo dos ombros por cima da cabeça
	for (let s of [-1, 1]) {
		e.save(), e.scale(s, 1);
		mmArtShagFill(e, f0, a => [52 + Math.cos(a) * 30, -198 + Math.sin(a) * 22], 16, 10, .55, 11);
		mmArtShagFill(e, hp(e, 20, -220, 80, -180, f4, f3, f2), a => [52 + Math.cos(a) * 28, -198 + Math.sin(a) * 20], 16, 8, .6, 11);
		e.restore();
	}
	// braços longos, quase no chão, com garras de preguiça-gigante
	for (let s of [-1, 1]) mp(e, s * 74, -194, s * (.12 + .04 * sw), () => {
		e.scale(s, 1);
		mmArtShagFill(e, f0, a => { let u = (Math.sin(a) + 1) / 2; return [10 + Math.cos(a) * (17 - 6 * u) + 10 * Math.sin(u * P), 66 + Math.sin(a) * 74]; }, B ? 18 : 26, 9, .6, 21 + s);
		mmArtShagFill(e, hp(e, -10, 0, 34, 0, f1, f3, f2), a => { let u = (Math.sin(a) + 1) / 2; return [10 + Math.cos(a) * (14.5 - 5 * u) + 10 * Math.sin(u * P), 66 + Math.sin(a) * 71]; }, B ? 18 : 26, 7, .65, 21 + s);
		for (let k = 0; k < (B ? 6 : 12); k++) mmArtStrand(e, k % 2 ? f3 : f4, 2 + (k * 13) % 18, 6 + k * 9, 14, 3, 1.6);
		// mão e garras
		J(e, f0, 12, 136, 13, 9), J(e, f1, 12, 134, 11, 7);
		for (let k = 0; k < 3; k++) mmArtClaw(e, 3 + k * 8, 140, -.25 + k * .1 - .05 * sw, 36 - 3 * Math.abs(k - 1), 3.4);
	});
	// musgo e cipó pendurados nos ombros
	for (let [x, l] of [[-62, 46], [-36, 30], [40, 50], [64, 34]]) {
		let cx = x + 3 * sw;
		mmArtStroke(e, "#3f6a24", 3, "M" + x + " -200C" + (x + 4) + " " + (-200 + l * .4) + " " + (cx - 4) + " " + (-200 + l * .7) + " " + cx + " " + (-200 + l));
		J(e, "#6fa03a", cx, -200 + l, 4, 2.6), J(e, "#8fc04a", cx - 3, -200 + l * .6, 3, 2);
	}
	e.restore();
	// vagalumes curiosos em volta
	for (let k = 0; k < (B ? 4 : 8); k++) {
		let a = t * (.4 + .1 * k) + k * 1.9, x = Math.cos(a) * (120 + 14 * k % 40), y = -140 + Math.sin(a * 1.3) * 90;
		gp(e, x, y, 9, "#d8ff6a"), J(e, "#f4ffc0", x, y, 1.6, 1.6);
	}
}
// ---------------------------------------------------------------- Iara (sereia na pedra, cantando)
function mmArtNote(e, x, y, s, a, two) {
	mp(e, x, y, a, () => {
		e.scale(s, s), e.fillStyle = e.strokeStyle = "#ffe07a", e.lineWidth = 1.6;
		J(e, "#ffe07a", 0, 0, 4.2, 3, -.4), e.beginPath(), e.moveTo(3.6, -1), e.lineTo(3.6, -16);
		two ? (J(e, "#ffe07a", 12, -3, 4.2, 3, -.4), e.moveTo(15.6, -4), e.lineTo(15.6, -19), e.stroke(), X(e, "#ffe07a", 3.6, -17.5, 12, 3)) : (e.stroke(), Z(e, "#ffe07a", "M3.6 -16C8 -13 11 -10 9 -5C9 -9 7 -11 3.6 -12Z"));
	});
}
function mmArtIara(e, t, B) {
	let sw = Math.sin(t * .9), s2 = Math.sin(t * 1.7), sing = .5 + .5 * Math.sin(t * 3.1), bl = mmArtBlink(t * .6 + 1);
	let sk1 = "#7a4028", sk2 = "#b06a44", sk3 = "#d8956a", hr1 = "#05070c", hr2 = "#141c2a", hr3 = "#3a5a7a";
	// cabelo de trás, longo, solto ao vento
	let hairBack = () => {
		e.beginPath(), e.moveTo(-22, -178), e.bezierCurveTo(-22, -198, 6, -204, 16, -190);
		let w = [[26, -168], [34, -140], [40, -112], [48, -92]];
		e.bezierCurveTo(26, -176, 30, -160, 34 + 3 * sw, -140), e.bezierCurveTo(40 + 4 * sw, -122, 46 + 6 * sw, -108, 56 + 8 * sw, -96);
		for (let k = 0; k < 5; k++) {
			let x = 56 - k * 9 + 7 * sw * (1 - k / 6), y = -96 + k * 3.2 + 2 * Math.sin(t * 2 + k);
			e.quadraticCurveTo(x - 2, y + 9, x - 6, y + 2);
		}
		e.bezierCurveTo(16, -100, 10, -120, 8, -140), e.bezierCurveTo(4, -150, -10, -150, -22, -178), e.closePath();
		return w;
	};
	hairBack(), e.fillStyle = hp(e, -20, -200, 50, -90, hr2, hr1, hr2), e.fill();
	for (let k = 0; k < (B ? 4 : 8); k++) mmArtStroke(e, k % 2 ? hr3 + "90" : hr2, 1.4, "M" + (2 + k * 3) + " " + (-192 + k * 2) + "C" + (22 + k * 2) + " " + (-170 + k) + " " + (26 + k * 2.5) + " -140 " + (38 + k * 2) + " " + (-108 + k * 2));
	// pedra com musgo
	let rock = "M-86 8C-92 -20 -80 -52 -52 -66C-24 -80 30 -82 62 -68C88 -56 100 -28 96 8Z";
	Z(e, "#1a1e1c", rock), Z(e, hp(e, -60, -80, 40, 10, "#7a8478", "#4a524c", "#2a302c"), "M-82 6C-88 -20 -76 -50 -50 -63C-24 -76 28 -78 60 -65C84 -53 96 -27 92 6Z");
	mmArtStroke(e, "#1a1e1c90", 2, "M-40 -50C-30 -36 -36 -20 -28 -4M40 -60C46 -44 58 -36 60 -14");
	Z(e, "#ffffff22", "M-70 -40C-60 -58 -40 -66 -20 -70C-40 -62 -56 -50 -64 -34Z");
	for (let [x, y, r] of [[-58, -60, 16], [-34, -72, 18], [-8, -78, 16], [24, -78, 18], [52, -68, 16], [72, -56, 12]]) J(e, "#2f5a24", x, y + 2, r, r * .45), J(e, "#4f8a32", x - 2, y, r * .8, r * .35), J(e, "#7ab048", x - 5, y - 2, r * .35, r * .14);
	// samambaias na pedra
	for (let [x, y, a, l] of [[-70, -52, -2.4, 26], [80, -52, -.8, 22]]) mp(e, x, y, a + .05 * sw, () => {
		mmArtStroke(e, "#2f5a24", 1.6, "M0 0Q" + l * .5 + " -4 " + l + " 2");
		for (let k = 1; k < 7; k++) { let u = k / 7 * l; J(e, "#4f8a32", u, -1 - 3, 3.6 * (1 - k / 9), 1.4, -.6), J(e, "#4f8a32", u, 2, 3.6 * (1 - k / 9), 1.4, .6); }
	});
	// cauda escamosa caindo pela pedra
	let tail = "M-18 -84C-24 -66 -8 -58 18 -57C46 -55 70 -46 84 -30C92 -22 98 -14 101 -9L109 -15C105 -27 97 -42 84 -54C66 -70 44 -79 16 -84Z";
	Z(e, "#06302e", "M-21 -86C-28 -66 -10 -55 18 -54C46 -52 68 -43 82 -28C90 -20 96 -11 100 -5L112 -14C108 -28 99 -44 86 -56C68 -72 44 -82 16 -87Z");
	Z(e, hp(e, 0, -86, 0, -54, "#3ad0b8", "#1f9a8e", "#0e5a5a"), tail);
	e.save(), e.clip(mmArtPath(e, tail)), e.strokeStyle = "#0a4a48", e.lineWidth = 1.1;
	for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { let x = -16 + i * 8 + (j % 2) * 4, y = -84 + j * 8 + i * 2.6; e.beginPath(), e.arc(x, y, 4.6, .2, Math.PI - .2), e.stroke(); }
	Z(e, "#ffffff30", "M-14 -82C10 -82 40 -76 62 -64C40 -72 14 -78 -14 -78Z"), e.restore();
	// barbatanas laterais douradas
	for (let [x, y, a] of [[38, -57, 1.5], [68, -43, 1.3]]) mp(e, x, y, a + .12 * s2, () => {
		Z(e, hp(e, 0, 0, 20, 0, "#ffe9a0d0", "#e8b84a50"), "M0 -4C8 -8 16 -6 22 -2C18 2 18 6 22 10C14 10 6 6 0 4Z");
		mmArtStroke(e, "#d09a3a80", .8, "M0 0L20 -3M0 1L18 4M0 2L19 9");
	});
	// nadadeira da ponta, abanando
	mp(e, 105, -12, -.5 + .3 * s2, () => {
		// leque de duas pontas, fino e translúcido
		let f = "M0 0C-2 -12 -10 -24 -20 -34C-14 -36 -6 -34 0 -28C4 -22 8 -16 10 -10C16 -14 24 -16 34 -14C30 -6 22 0 12 3C8 4 4 3 0 0Z";
		Z(e, "#8a5a1080", f), Z(e, hp(e, -20, -34, 34, 0, "#fff6c8e0", "#f0c050c0", "#e8a03070"), "M1 -1C-1 -12 -8 -23 -17 -32C-12 -33 -6 -31 -1 -26C3 -21 7 -15 9 -8C15 -12 23 -14 31 -13C27 -6 20 -1 11 2C7 3 4 2 1 -1Z");
		for (let [x, y] of [[-16, -31], [-9, -30], [-2, -25], [6, -14], [16, -12], [26, -12], [24, -5]]) mmArtStroke(e, "#c08a2a90", .8, "M1 -1Q" + x * .4 + " " + y * .5 + " " + x + " " + y);
	});
	// faixa de escamas douradas na cintura
	Z(e, "#8a5a10", "M-20 -86C-10 -90 10 -90 20 -86L18 -78C8 -81 -8 -81 -18 -78Z");
	for (let k = 0; k < 6; k++) J(e, k % 2 ? "#ffe07a" : "#e8a83a", -15 + k * 6, -83, 3.4, 3);
	// corpo
	let torso = "M-17 -84C-19 -96 -14 -106 -12 -114C-17 -126 -21 -136 -22 -146C-14 -151 -9 -152 -7 -156L1 -156C4 -152 11 -151 19 -146C18 -136 14 -126 10 -114C12 -106 17 -96 15 -84Z";
	Z(e, sk1, "M-19 -84C-21 -96 -16 -106 -14 -114C-19 -126 -23 -136 -24 -147C-15 -153 -10 -154 -8 -158L2 -158C5 -154 12 -153 21 -147C20 -136 16 -126 12 -114C14 -106 19 -96 17 -84Z");
	Z(e, hp(e, -22, 0, 20, 0, sk3, sk2, sk1), torso);
	Z(e, "#00000025", "M2 -150C8 -140 12 -126 8 -112C12 -102 14 -92 14 -86L4 -86C8 -100 4 -112 0 -124Z");
	// braço levantado arrumando o cabelo
	Z(e, sk1, "M14 -148C26 -150 34 -164 32 -178C30 -186 22 -192 14 -192C10 -190 10 -186 14 -184C20 -184 24 -178 24 -172C22 -162 16 -156 10 -152Z");
	Z(e, hp(e, 10, -190, 34, -150, sk3, sk2), "M15 -149C25 -151 32 -164 30 -177C28 -184 21 -189 15 -189C12 -188 12 -186 15 -185C21 -185 25 -179 25 -172C23 -162 17 -156 11 -153Z");
	// top de folhas e colar de sementes
	Z(e, "#1f4a1a", "M-20 -134C-16 -122 -6 -120 -2 -128C2 -120 12 -122 16 -134C10 -132 4 -136 -2 -134C-8 -136 -14 -132 -20 -134Z");
	Z(e, hp(e, 0, -136, 0, -122, "#6ab04a", "#2f7a2a"), "M-18 -133C-14 -124 -7 -123 -3 -129C-1 -126 -1 -126 0 -129C4 -123 11 -124 14 -133C9 -131 4 -134 -1 -132C-7 -134 -13 -131 -18 -133Z");
	mmArtStroke(e, "#1f4a1a", .8, "M-10 -128L-14 -132M6 -128L10 -132");
	for (let k = 0; k < 9; k++) { let a = .45 + k * .28, x = -3 + Math.cos(a) * 13, y = -152 + Math.sin(a) * 9; J(e, k % 3 ? "#c42a1a" : "#1a0a06", x, y, 1.8, 1.8); }
	// pescoço e cabeça (3/4, cantando de olhos fechados)
	Z(e, sk2, "M-9 -160C-9 -154 -8 -150 -6 -148L2 -148C2 -152 2 -156 3 -160Z");
	mp(e, -6, -174, -.08 + .04 * sw, () => {
		Z(e, sk1, "M8 -16C0 -19 -9 -16 -13 -9C-15 -4 -15 -1 -17 2C-15 3 -14 4 -14 6C-13 11 -9 15 -3 17C2 18 8 15 11 10C14 4 15 -4 14 -9C13 -13 11 -15 8 -16Z");
		Z(e, hp(e, -14, -10, 14, 10, sk3, sk2, sk1), "M8 -15C0 -18 -8 -15 -12 -9C-14 -4 -14 -1 -16 2C-14 3 -13 4 -13 6C-12 10 -8 14 -3 16C2 17 7 14 10 9C13 4 14 -4 13 -9C12 -12 10 -14 8 -15Z");
		J(e, "#e07a6a50", -6, 5, 4, 2.4);
		// olhos fechados com cílios, sobrancelhas
		e.strokeStyle = "#1a0a06", e.lineWidth = 1.3, e.lineCap = "round";
		for (let [x, w] of [[-9, 3.4], [1, 4]]) {
			e.beginPath(), e.arc(x, -1, w, .25, Math.PI - .25), e.stroke();
			for (let a of [.45, .9]) e.beginPath(), e.moveTo(x - Math.cos(a) * w, -1 + Math.sin(a) * w), e.lineTo(x - Math.cos(a) * (w + 2.4), -1 + Math.sin(a) * (w + 1.6)), e.stroke();
		}
		mmArtStroke(e, "#1a0a06", 1.2, "M-12 -6Q-9 -8 -6 -6M-2 -7Q2 -9 6 -7");
		mmArtStroke(e, "#7a4028", 1.1, "M-14 1Q-16 5 -12 6");
		J(e, "#5a1a14", -7, 10.5, 2.2, 1.4 + 1.6 * sing), J(e, "#c45a4a", -7, 9 - .5 * sing, 2.6, .8);
		// franja e topo do cabelo
		Z(e, hr1, "M-16 -4C-18 -18 -4 -26 8 -22C16 -19 20 -10 16 2C14 -6 12 -10 8 -12C4 -8 -4 -10 -8 -14C-10 -10 -12 -8 -16 -4Z");
		Z(e, hr3 + "70", "M-10 -18C-4 -22 4 -22 10 -18C4 -19 -4 -19 -10 -16Z");
		// flor no cabelo
		mp(e, 12, -18, t * .2, () => {
			for (let k = 0; k < 6; k++) mp(e, 0, 0, k * tl / 6, () => Z(e, k % 2 ? "#ff8fb0" : "#ffb0c8", "M0 0C3 -3 8 -4 10 0C8 4 3 3 0 0Z"));
			J(e, "#ffe07a", 0, 0, 2.4, 2.4);
		});
	});
	// mecha da frente caindo sobre o ombro
	e.beginPath(), e.moveTo(-20, -178), e.bezierCurveTo(-26, -160, -28, -146, -24 + sw, -130), e.bezierCurveTo(-22 + sw, -122, -20 + 2 * sw, -114, -24 + 2 * sw, -106);
	e.quadraticCurveTo(-18 + 2 * sw, -112, -16 + sw, -122), e.bezierCurveTo(-16, -134, -18, -150, -14, -170), e.closePath(), e.fillStyle = hr1, e.fill();
	mmArtStroke(e, hr3 + "80", 1, "M-21 -170C-24 -156 -24 -142 -21 -128");
	// braço da frente apoiado na pedra
	Z(e, sk1, "M-24 -146C-32 -136 -36 -120 -38 -106C-40 -96 -42 -88 -46 -82L-36 -80C-34 -88 -32 -96 -30 -106C-28 -118 -22 -130 -18 -140Z");
	Z(e, hp(e, -40, 0, -20, 0, sk3, sk2), "M-23 -144C-30 -135 -34 -120 -36 -106C-38 -96 -40 -89 -43 -83L-37 -82C-35 -89 -33 -97 -32 -106C-30 -118 -24 -130 -20 -140Z");
	J(e, sk2, -44, -80, 6, 3), J(e, "#e8b84a", -33, -104, 3.4, 1.6, -.3);
	// notas douradas da canção
	for (let k = 0; k < (B ? 3 : 5); k++) {
		let z = q(t * .22 + k / 5, 1), x = -24 - 70 * z + 8 * Math.sin(t * 2 + k * 2), y = -166 - 60 * z - 10 * Math.sin(z * 6);
		e.globalAlpha = Math.sin(Math.PI * z) * .9, gp(e, x + 4, y - 6, 16, "#ffd040"), mmArtNote(e, x, y, .8 + .3 * z, -.2 + .2 * Math.sin(t + k), k % 2), e.globalAlpha = 1;
	}
}
// ---------------------------------------------------------------- Naiá (vitória-régia e o espírito que sobe para a lua)
function mmArtPad(e, x, y, rx, ry, a0, t) {
	// folha gigante de vitória-régia: borda levantada, avesso vermelho, nervuras
	let h = rx * .13;
	mp(e, x, y, 0, () => {
		J(e, "#00000040", 3, h * .5, rx * 1.02, ry * 1.05);
		J(e, hp(e, -rx, 0, rx, 0, "#5a0e1a", "#a02a3a", "#7a1a2a"), 0, 0, rx, ry);
		J(e, "#3a6a1a", 0, -h * .55, rx * .965, ry * .9);
		J(e, hp(e, 0, -ry, 0, ry, "#7ab83a", "#4f8f26", "#3a7420"), 0, -h * .45, rx * .93, ry * .84);
		e.save(), e.beginPath(), e.ellipse(0, -h * .45, rx * .93, ry * .84, 0, 0, tl), e.clip();
		e.strokeStyle = "#2f6a1a", e.lineWidth = 1;
		for (let k = 0; k < 18; k++) { let a = a0 + k * tl / 18; e.beginPath(), e.moveTo(0, -h * .45), e.lineTo(Math.cos(a) * rx, -h * .45 + Math.sin(a) * ry), e.stroke(); }
		e.strokeStyle = "#2f6a1a80";
		for (let r of [.4, .7]) e.beginPath(), e.ellipse(0, -h * .45, rx * .93 * r, ry * .84 * r, 0, 0, tl), e.stroke();
		J(e, "#ffffff1c", -rx * .3, -h * .45 - ry * .3, rx * .45, ry * .3);
		e.restore();
		// fenda da borda
		Y(e, "#1f3a10", rx * .55, ry * .5, rx * .72, ry * .62, rx * .62, ry * .72);
		// gotas brilhando
		for (let k = 0; k < 2; k++) { let u = q(k * .37 + a0, 1); J(e, "#e8ffe8b0", Math.cos(u * 9) * rx * .5, -h * .45 + Math.sin(u * 9) * ry * .4, 1.2, .7); }
	});
}
function mmArtLily(e, x, y, s, open, pink, t) {
	// flor de vitória-régia: pétalas em camadas, de branca para rosa
	mp(e, x, y, 0, () => {
		e.scale(s, s);
		gp(e, 0, -10, 60, pink > .5 ? "#ff9ac8" : "#e8f4ff");
		let col = (k, l) => Md(Md("#ffffff", "#ffd8ea", l), Md("#ff8ab8", "#e0407a", l), pink);
		for (let layer = 0; layer < 4; layer++) {
			let n = 12 - layer * 2, L = 32 - layer * 5, lift = (.3 + .7 * open) * (.35 + layer * .3);
			for (let pass = 0; pass < 2; pass++) for (let k = 0; k < n; k++) {
				let a = (k + layer * .5) / n * tl, sx = Math.cos(a), sy = Math.sin(a);
				if ((sy < 0) != (pass == 0)) continue;
				let tipX = sx * L * (1 - lift * .55), tipY = sy * L * .32 - lift * L * 1.05, w = L * .42;
				e.beginPath(), e.moveTo(-sy * w * .3, sx * w * .1), e.quadraticCurveTo(tipX * .5 - sy * w, tipY * .5 + sx * w * .3 - 2, tipX, tipY), e.quadraticCurveTo(tipX * .5 + sy * w, tipY * .5 - sx * w * .3 - 2, sy * w * .3, -sx * w * .1), e.closePath();
				e.fillStyle = hp(e, 0, 0, tipX, tipY, col(k, .9), col(k, 0)), e.fill(), e.strokeStyle = Md("#c8d8e0", "#b02a5a", pink) + "90", e.lineWidth = .7, e.stroke();
			}
		}
		J(e, "#f0c040", 0, -4 - 6 * open, 6, 3.4), J(e, "#fff0a0", -1, -5 - 6 * open, 3, 1.6);
	});
}
function mmArtNaia(e, t, B) {
	let sw = Math.sin(t * .8), rise = .5 + .5 * Math.sin(t * .5), open = .75 + .25 * Math.sin(t * .4), pink = .5 + .5 * Math.sin(t * .23);
	// feixe de luar
	e.save(), e.globalCompositeOperation = "lighter";
	Z(e, hp(e, 0, -300, 0, -10, "#a8c8ff00", "#a8c8ff28", "#e8f0ff40"), "M-20 -300L20 -300L70 -12L-70 -12Z");
	Z(e, hp(e, 0, -300, 0, -10, "#ffffff00", "#ffffff24"), "M-6 -300L6 -300L24 -16L-24 -16Z");
	e.restore();
	// folhas gigantes em volta
	mmArtPad(e, -120, -26, 58, 13, .3, t), mmArtPad(e, 112, -24, 52, 12, 1.1, t), mmArtPad(e, 186, -14, 34, 8, 2, t), mmArtPad(e, -196, -12, 36, 8, 2.7, t);
	mmArtPad(e, -60, -10, 50, 11, 1.7, t), mmArtPad(e, 70, -8, 56, 12, .8, t);
	mmArtPad(e, 0, -2, 66, 14, 2.3, t);
	// espírito de Naiá subindo, braços para a lua
	let fy = -26 - 10 * rise;
	e.save(), e.translate(0, fy), e.globalAlpha = .82;
	gp(e, 0, -100, 90, "#bfe0ff");
	// cabelo flutuando
	e.beginPath(), e.moveTo(-8, -130), e.bezierCurveTo(-14, -150, 10, -160, 12, -138);
	for (let k = 0; k < 4; k++) { let x = 16 + k * 10 + 6 * sw, y = -128 + k * 9 + 4 * Math.sin(t * 1.6 + k); e.quadraticCurveTo(x + 6, y - 6, x + 12, y + 2); }
	e.bezierCurveTo(30, -96, 14, -110, 8, -120), e.closePath(), e.fillStyle = hp(e, 0, -150, 60, -90, "#e8f4ff", "#9ac4ffa0", "#6a9aff00"), e.fill();
	// corpo de luz com vestido que vira fumaça
	e.beginPath(), e.moveTo(-10, -112);
	e.bezierCurveTo(-15, -128, -21, -146, -24 + sw, -166), e.lineTo(-20 + sw, -168), e.bezierCurveTo(-16, -150, -10, -134, -6, -122);
	e.lineTo(6, -122), e.bezierCurveTo(10, -134, 16, -152, 20 - sw, -172), e.lineTo(24 - sw, -170), e.bezierCurveTo(21, -150, 15, -130, 10, -112);
	e.bezierCurveTo(9, -102, 7, -96, 6, -88), e.bezierCurveTo(12, -72, 22 + 4 * sw, -56, 26 + 6 * sw, -40);
	for (let k = 0; k < 5; k++) { let x = 26 - k * 13 + 5 * Math.sin(t * 2 + k), y = -40 + (k % 2 ? 8 : 0) + 8 * k / 4; e.quadraticCurveTo(x - 4, y + 10, x - 13, y); }
	e.bezierCurveTo(-24 - 4 * sw, -56, -14, -72, -6, -88), e.bezierCurveTo(-7, -96, -9, -102, -10, -112), e.closePath();
	e.fillStyle = hp(e, 0, -170, 0, -20, "#ffffff", "#d8ecff", "#9ac4ff80", "#6a9aff00"), e.fill();
	mmArtStroke(e, "#ffffff80", 1.2, "M-4 -86C-8 -70 -12 -56 -16 -44M4 -86C6 -70 10 -56 14 -46");
	// cabeça olhando para cima
	J(e, "#ffffff", 0, -132, 8.5, 10, .1), J(e, "#cfe4ff", 2, -128, 6, 6);
	mmArtStroke(e, "#6a8ac0a0", 1, "M-4 -134Q-2 -132 0 -134M3 -135Q5 -133 7 -135");
	// mãos brilhando
	gp(e, -22 + sw, -170, 14, "#ffffff"), gp(e, 22 - sw, -173, 14, "#ffffff");
	e.restore();
	// fiapos de luz descendo até a flor
	e.save(), e.globalCompositeOperation = "lighter";
	for (let k = 0; k < 3; k++) mmArtStroke(e, "#bfe0ff50", 2, "M" + (-8 + k * 8) + " " + (fy - 30) + "C" + (-14 + k * 14 + 6 * Math.sin(t * 2 + k)) + " " + (fy - 10) + " " + (k * 4 - 4) + " -30 " + (k * 3 - 3) + " -18");
	e.restore();
	// a flor
	mmArtLily(e, 0, -12, 1.75, open, pink, t);
	// estrelinhas subindo para a lua
	for (let k = 0; k < (B ? 6 : 12); k++) {
		let z = q(t * .1 + k / 12, 1), x = (k % 2 ? 1 : -1) * (10 + 50 * q(k * .618, 1)) * (1 - z * .6) + 8 * Math.sin(t + k), y = -20 - 260 * z;
		e.globalAlpha = Math.sin(Math.PI * z), _p(e, x, y, 2 + 3 * q(k * .37, 1), k % 3 ? "#ffffff" : "#ffd8ea");
	}
	e.globalAlpha = 1;
}
// ---------------------------------------------------------------- vitrine das lendas (igual à das lendas do Ártico)
// desenha numa tela à parte a 30 quadros/s, depois põe brilho atrás, reflexo ondulado na água e faíscas
var mmArtLC = {};
// Iara em camadas (kit iara-rig): pedra fixa; cabelo, cauda em 3 partes, corpo e olhos animados
// por camada, nos pivôs do rig.json. Desenho original do kit; o código só move as peças.
var mmIaraImg = null;
function mmArtIaraRig(e, t, B) {
	let R = globalThis.mmIaraRig;
	if (!R) return !1;
	if (!mmIaraImg) {
		mmIaraImg = {};
		for (let l of R.camadas) {
			let i = new Image();
			i.src = R.src[l.id], mmIaraImg[l.id] = i;
		}
	}
	for (let l of R.camadas) if (!mmIaraImg[l.id].complete || !mmIaraImg[l.id].naturalWidth) return !1;
	let L = {}, P = R.pivos, D = Math.PI / 180, w = 2.49, S = .42;
	for (let l of R.camadas) L[l.id] = l;
	let img = (id) => e.drawImage(mmIaraImg[id], L[id].x, L[id].y, L[id].w, L[id].h);
	let rot = (p, a) => (e.translate(p[0], p[1]), e.rotate(a), e.translate(-p[0], -p[1]));
	// respiração: o peito sobe e desce escalando a partir da cintura (a cintura não sai do lugar)
	let br = .5 + .5 * Math.sin(t * 1.95), sy = 1 + .008 * br, C = P.corpo_respiracao;
	let breathe = () => (e.translate(C[0], C[1]), e.scale(1, sy), e.translate(-C[0], -C[1]));
	// olhos: abertos, piscando 120 ms de vez em quando e fechados por um tempo enquanto canta
	let bt = (t + 1.3) % 3.7, ct = t % 9.5, open = !(bt < .12 || ct > 7.9 && ct < 9.3);
	e.save(), e.translate(22 - 322 * S, 20 - 624 * S), e.scale(S, S);
	img("pedra");
	e.save(), breathe(), rot(P.cabelo, Math.sin(t * w - .4 * w / 2.49) * .8 * D), img("cabelo"), e.restore();
	e.save(), rot(P.cauda_1, Math.sin(t * w) * 1.2 * D), img("cauda1");
	rot(P.cauda_2, Math.sin(t * w - .6) * 2.2 * D), img("cauda2");
	rot(P.cauda_3, Math.sin(t * w - 1.2) * 3.5 * D), img("cauda3"), e.restore();
	e.save(), breathe(), img("corpo"), open && img("olhos"), e.restore();
	e.restore();
	// notas douradas da canção, saindo da boca (as mesmas da Iara anterior)
	for (let k = 0; k < (B ? 3 : 5); k++) {
		let z = q(t * .22 + k / 5, 1), x = -22 - 85 * z + 8 * Math.sin(t * 2 + k * 2), y = -186 - 30 * z - 8 * Math.sin(z * 6);
		e.globalAlpha = Math.sin(Math.PI * z) * .9, gp(e, x + 4, y - 6, 16, "#ffd040"), mmArtNote(e, x, y, .8 + .3 * z, -.2 + .2 * Math.sin(t + k), k % 2), e.globalAlpha = 1;
	}
	return !0;
}
// Mapinguari em camadas (kit mapinguari-rig): sombra e pernas fixas; corpo respira;
// braços giram no ombro, abrindo e fechando juntos; olho pisca e boca fecha pelos overlays do kit.
var mmMapImg = null;
function mmArtMapRig(e, t, B) {
	let R = globalThis.mmMapRig;
	if (!R) return !1;
	if (!mmMapImg) {
		mmMapImg = {};
		for (let l of R.camadas) {
			let i = new Image();
			i.src = R.src[l.id], mmMapImg[l.id] = i;
		}
	}
	for (let l of R.camadas) if (!mmMapImg[l.id].complete || !mmMapImg[l.id].naturalWidth) return !1;
	let L = {}, P = R.pivos, D = Math.PI / 180, w = 2 * Math.PI / 2.52, S = .36;
	for (let l of R.camadas) L[l.id] = l;
	let img = (id) => e.drawImage(mmMapImg[id], L[id].x, L[id].y, L[id].w, L[id].h);
	let rot = (p, a) => (e.translate(p[0], p[1]), e.rotate(a), e.translate(-p[0], -p[1]));
	// respiração: o corpo cresce um pouco a partir da base; pernas e sombra não mexem
	let C = P.corpo_respiracao, sy = 1 + .01 * (.5 + .5 * Math.sin(t * w * .62));
	let breathe = () => (e.translate(C[0], C[1]), e.scale(1, sy), e.translate(-C[0], -C[1]));
	// braços: 1,5° no ombro, os dois abrindo e fechando juntos (como no preview)
	let ab = Math.sin(t * w) * 1.5 * D;
	// boca: fecha 0,35 s três vezes a cada 2,5 s (ritmo do preview); olho: pisca 130 ms
	let m = t % 2.52, shut = m > .49 && m < .84 || m > 1.33 && m < 1.68 || m > 2.17, blink = (t + .7) % 3.3 < .13;
	e.save(), e.translate(8 - 322.5 * S, 6 - 752 * S), e.scale(S, S);
	img("sombra"), img("pernas");
	e.save(), breathe(), img("corpo");
	e.save(), rot(P.braco_esquerdo, ab), img("bracoE"), e.restore();
	e.save(), rot(P.braco_direito, -ab), img("bracoD"), e.restore();
	blink && img("olho"), shut && img("boca");
	e.restore();
	return e.restore(), !0;
}
function mmArtLegCfg(id) {
	return {
		onca: { f: mmArtOnca, glow: "#ffcf40", sp: ["#fff6c0", "#ffd040"], refl: .45, water: 0, gy: -96, s: .74 },
		mula: { f: mmArtMula, glow: "#ff7a2a", sp: ["#fff0b0", "#ff9a3a"], refl: .4, water: 0, gy: -90, s: .78 },
		boitata: { f: mmArtBoitata, glow: "#ff8a2a", sp: ["#fff0b0", "#5aa8ff"], refl: 1, water: 1, gy: -40, fx: 60, fw: 200, s: .85 },
		mapinguari: { f: (c, u, B) => mmArtMapRig(c, u, B) || mmArtMapinguari(c, u, B), glow: "#ff5a3a", sp: ["#ffd0b0", "#9adf6a"], refl: .35, water: 0, gy: -120, s: .72 },
		iara: { f: (c, u, B) => mmArtIaraRig(c, u, B) || mmArtIara(c, u, B), glow: "#5ae0d0", sp: ["#fff6c0", "#8af0e0"], refl: 1, water: 1, gy: -110, fx: 10, fw: 110, s: .95 },
		naia: { f: mmArtNaia, glow: "#bfd8ff", sp: ["#ffffff", "#ffc0dc"], refl: 1, water: 1, gy: -100, fx: 0, fw: 190, s: 1 },
		boto: { f: mmArtBoto, glow: "#ff8fb0", sp: ["#fff0f4", "#ffb0c8"], refl: 1, water: 1, gy: -70, fx: 0, fw: 120, s: .9 }
	}[id];
}
function mmArtLeg(e, t, n, id, x, y, g, ghost) {
	let C = mmArtLegCfg(id);
	if (!C) return !1;
	let B = t.budget, u = n.age, d = B ? 1 : Math.min(2, Math.max(1, Math.ceil(g * (C.s || 1) * 1.3))), fr = B ? 1 / 15 : 1 / 30, L = mmArtLC[id] ||= { cv: document.createElement("canvas"), a: -1 };
	if (L.cv.width !== 640 * d && (L.cv.width = 640 * d, L.cv.height = 340 * d, L.a = -1), u < L.a || u - L.a >= fr || L.a < 0) {
		let c = L.cv.getContext("2d");
		c.setTransform(d, 0, 0, d, 320 * d, 300 * d), c.clearRect(-320, -300, 640, 340), c.save(), c.lineJoin = "round", c.lineCap = "round", C.water && (c.beginPath(), c.rect(-320, -300, 640, 300), c.clip()), C.f(c, u, B), c.restore(), L.a = u;
	}
	g *= C.s || 1, e.save(), e.imageSmoothingQuality = "high", e.globalAlpha *= n.strength, e.translate(x, y), e.scale(g, g);
	if (ghost) return e.globalAlpha *= ghost, e.drawImage(L.cv, -320, -300, 640, 340), e.restore(), !0;
	let A = e.globalAlpha;
	Zd(e, 0, C.gy, 190, [[0, C.glow + "40"], [.5, C.glow + "18"], [1, C.glow + "00"]]);
	if (!B) for (let k = 0; k < 12; k++) e.globalAlpha = A * (1 - k / 12) * .42 * C.refl, e.drawImage(L.cv, 0, (289 - 11 * k) * d, L.cv.width, 11 * d, -320 + jp(u * 2.6 + k * 4.5) * (4 + k), k * 2.3, 640, 2.5);
	e.globalAlpha = A, e.drawImage(L.cv, -320, -300, 640, 340);
	if (C.water) for (let k = 0; k < 16; k++) {
		let r = k * 71.138;
		J(e, k % 3 ? "#f2fff4b0" : C.glow + "90", (C.fx || 0) + jp(r) * (C.fw || 80), 2 + 2.5 * jp(u * 2 + k), 3 + 11 * q(r, 1), .7);
	}
	if (!B) for (let k = 0; k < 14; k++) {
		let z = q(u * (.18 + .03 * (k % 4)) + k * .137, 1), px = jp(k * 91.7) * 120 + 18 * jp(u * .9 + k), py = -12 - z * 230;
		e.globalAlpha = A * Math.sin(Math.PI * z) * .9, _p(e, px, py, 2.2 + 1.6 * jp(u * 3 + k), C.sp[k % 2]);
	}
	return e.restore(), !0;
}
