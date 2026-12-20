// Maré Mansa · Amazônia: as 7 lendas desenhadas no estilo das lendas do Ártico.
// Cada lenda é desenhada numa tela à parte (com reflexo na água, brilho e faíscas), igual à raposa e ao cervo.
// Coordenadas locais: chão/água em y = 0, a lenda olha para a esquerda (para o barco).
// ---------------------------------------------------------------- auxiliares no estilo das lendas do Ártico
function mmArtRos(e, x, y, r, a = 0) {
	// roseta de onça-pintada: miolo âmbar escuro cercado por arcos quebrados e ponto central
	J(e, "#a85614b8", x, y, r * .68, r * .54, a);
	e.strokeStyle = "#1c1008", e.lineWidth = r * .34, e.lineCap = "round";
	for (let k = 0; k < 4; k++) {
		let b = a + k * 1.58 + .28 * Math.sin(x * 3 + k);
		e.beginPath(), e.ellipse(x, y, r, r * .8, a, b, b + 1.02), e.stroke();
	}
	r > 6.5 && J(e, "#221309", x + .6, y, r * .18, r * .16);
}
function mmArtWave(e, x, t, r, n = 16, c1 = "#fff2d0", c2 = "#ff9a3a") {
	// espuma, anéis e respingos na linha d'água (padrão da função wp do Ártico)
	mp(e, x, 0, 0, () => {
		for (let k = 0; k < 3; k++) {
			let z = q(t * .78 + k * .33, 1);
			e.save(), e.globalAlpha *= (1 - z) * .85, e.beginPath(), e.ellipse(0, -1, r * (.5 + .85 * z), 2 + 5.5 * z, 0, Math.PI + .2, tl - .2), e.strokeStyle = c1, e.lineWidth = 1.8, e.stroke(), e.restore();
		}
		for (let k = 0; k < n; k++) {
			let z = q(t * (1 + k * .018) + k * .61, 1), a = Math.sin(481 * k), ox = (k % 2 ? 1 : -1) * r * (.28 + .21 * a + .54 * z), oy = -z * (1 - z) * (54 + 46 * a) - 1;
			J(e, k % 3 ? c1 + "d8" : c2, ox, oy, (1 - z) * 1.5 + .35, (1 - z) * 3.1 + .3, (k % 2 ? .6 : -.6) * Math.cos(z * Math.PI));
		}
		for (let k = 0; k < 13; k++) J(e, k % 3 ? c1 : c2, k * r / 7 - r, -1 + 1.4 * Math.cos(k + t * 3), r * (.12 + .06 * Math.cos(k)), .9 + .95 * (1 + Math.sin(t * 6 + k)));
	});
}
function mmArtFlameSpire(e, x, y, a, s, glow, blue = 0) {
	// língua de chama facetada no estilo das barbatanas luminosas (Ep) do Dragão do Ártico
	mp(e, x, y, a, () => {
		e.scale(s, s);
		let g = blue
			? hp(e, -48, 0, 4, -2, "#fffce8", "#7cf4ff", "#2588f0", "#ff6a18")
			: hp(e, -48, 0, 4, -2, "#fffbe0", "#ffd448", "#ff6d18", "#9e1c06");
		Z(e, g, "M8 9Q-16 -7 -52 -5Q-14 -14 -6 -31Q-9 -13 7 -10Z");
		Z(e, blue ? "#d8ffff" : "#fff2a8", "M-52 -5L-8 -13L-24 -7L6 -5Q-25 -9 -52 -5");
		Z(e, blue ? "#1c4fb8" : "#b8240a", "M-23 -7L8 6L10 -4Z");
		glow > .65 && _p(e, -38, -7, 2.5, blue ? "#7cf4ff" : "#ffe078");
	});
}
function mmArtBlink(t) {
	return 1 - .96 * Math.max(0, Math.cos(t * 1.43)) ** 230;
}
// ---------------------------------------------------------------- Onça Lendária (estilo Raposa das Neves: planos facetados, pelos yp, rosetas e brilho de luar)
function mmArtOnca(e, t, B) {
	let br = Math.sin(2 * t), sw = Math.sin(t * 1.35), ear = Math.max(0, Math.cos(t * 2.1)) ** 10;
	let coat = hp(e, -10, -135, 30, 0, "#fff2c2", "#f6b842", "#d9811e", "#8f450e");
	let lit = hp(e, -60, -110, 20, -10, "#fff9dc", "#f7c75e", "#c9741a");
	// barranco / pedra com musgo sob as patas (ancora a onça na margem, como o gelo da Raposa)
	mp(e, 10, 4, 0, () => {
		Z(e, "#182816", "M-128 2L-114 -8L92 -9L132 2L98 14L-74 16L-116 9Z");
		Z(e, "#3b6826", "M-128 2L-92 -10L-58 -7L6 -13L98 -9L132 2L34 9L-56 7Z");
		Z(e, "#7cb04890", "M-112 0L-66 -9L-12 -11L46 -9L98 -5L34 3L-54 2Z");
		J(e, "#0c140a9c", -6, 0, 86, 5);
		for (let k = 0; k < 6; k++) yp(e, k % 2 ? "#5a9032" : "#8ec852", -88 + k * 34, -4 + (k % 2) * 3, -1.3 + .4 * Math.sin(k * 2) + .04 * sw, .7, .45);
	});
	// cauda longa e fluida atrás do corpo, no estilo da cauda da Raposa
	mp(e, 62, -16, .06 * sw, () => {
		let T = "M-6 8C34 16 112 4 134 -46L122 -38Q144 -80 116 -120L116 -108Q96 -140 62 -128Q84 -120 88 -94Q92 -66 56 -32Q32 -14 -4 -8Z";
		Z(e, hp(e, 120, -125, 40, 10, "#ffe89a", "#e8982a", "#9c4d10", "#3a1c08"), T);
		e.save(), e.clip(mmArtPath(e, T));
		Z(e, "#fff4c690", "M126 -54Q140 -116 74 -126Q108 -114 106 -76Q102 -36 30 -8Q98 -16 126 -54");
		for (let [x, y, r] of [[34, -4, 6.2], [62, -16, 6.5], [88, -36, 6.2], [108, -62, 6], [116, -90, 5.5], [102, -114, 5]]) mmArtRos(e, x, y, r, -.4);
		Z(e, "#180f08", "M62 -128Q92 -138 114 -116Q98 -108 82 -116Q72 -122 62 -128Z");
		e.restore();
		for (let k = 0; k < 6; k++) yp(e, k % 2 ? "#ffd46890" : "#b86416a0", 54 + k * 12, -14 - k * 16, 2.3 + .04 * sw, 1.05, .42);
	});
	// pata dianteira de lá (mais escura, dando profundidade)
	Z(e, "#7a3b0e", "M-34 -102L-74 -90L-72 -15Q-92 -12 -86 -2H-50L-30 -20Z");
	// tronco sentado (planos facetados, sem contorno cartoon)
	let Bd = "M66 -22Q84 -74 34 -110L42 -100Q6 -122 -14 -136L-62 -118Q-86 -84 -50 -60L-26 -4Q46 8 66 -22Z";
	Z(e, coat, Bd);
	e.save(), e.clip(mmArtPath(e, Bd));
	Z(e, hp(e, -68, -116, -10, -24, "#fff8e0", "#fae0a2", "#e8a43a00"), "M-84 -126L-20 -132L-14 -10L-86 -4Z");
	Z(e, "#fff4c678", "M44 -106Q14 -124 -22 -132L-48 -116Q4 -110 38 -90Z");
	Z(e, "#6a300866", "M46 -98Q80 -70 66 -20L32 -2Q48 -46 28 -86Z");
	for (let [x, y, r, a] of [[-12, -104, 7.8, .2], [10, -90, 8.6, .1], [32, -80, 8.8, -.1], [52, -64, 8, -.3], [-2, -72, 7.6, .3], [22, -60, 8.2, 0], [44, -44, 7.8, -.2], [-22, -82, 6.8, .4], [-8, -46, 6.5, .2], [14, -32, 7.2, 0], [56, -24, 6.4, -.4]]) mmArtRos(e, x, y, r, a);
	e.restore();
	// coxa dobrada de cá (recortada com luz lunar quente, igual à bp)
	let Th = "M56 -12Q68 -52 38 -74L42 -67Q12 -94 -8 -80L0 -78Q-34 -62 -24 -18L-38 -13Q-50 -9 -46 -3L24 -3Z";
	Z(e, "#7a3b0e", "M58 -14Q70 -78 4 -86Q-36 -90 -36 -38L-46 -11Q-64 -4 -52 -1L32 0Z");
	Z(e, lit, Th);
	e.save(), e.clip(mmArtPath(e, Th));
	Z(e, "#fff5ca88", "M42 -68Q14 -92 -10 -78Q14 -82 36 -56Z");
	for (let [x, y, r, a] of [[34, -56, 7.6, -.1], [12, -62, 8, .1], [-8, -50, 7.4, .2], [28, -32, 7.8, -.2], [6, -30, 7.4, 0], [-16, -22, 6.4, .2], [16, -10, 6, -.1]]) mmArtRos(e, x, y, r, a);
	e.restore();
	// pata dianteira de cá (firme e forte)
	let Fp = "M-30 -90L-68 -96L-60 -12Q-78 -11 -76 -2L-42 -2Z";
	Z(e, hp(e, -68, -70, -34, -6, "#ffeaad", "#f2ae3a", "#9c4c12"), Fp);
	Z(e, "#fff7d8c0", "M-44 -64L-56 -16Q-78 -15 -76 -2L-62 -3L-60 -10L-58 -3L-44 -3Z");
	for (let [x, y] of [[-54, -76], [-44, -62], [-56, -48], [-44, -36], [-54, -22]]) J(e, "#221208", x, y, 2.7, 2.2);
	// peito peludo em camadas (yp como na Raposa)
	mp(e, -46, -98 + br, 0, () => {
		Z(e, hp(e, 0, -20, -16, 56, "#fff7df", "#fce09e", "#e59a32", "#a05214"), "M22 -24Q56 -10 64 14L50 8L52 24L34 16Q36 32 10 52L12 38L0 58Q-16 40 -14 32L-18 46Q-36 30 -38 10L-42 18Q-48 -2 -28 -24Z");
		for (let k = 0; k < 8; k++) yp(e, k % 3 ? "#fff8e69a" : "#e89830a0", 24 - k * 6.5, 2 + Math.sin(k) * 5, -1.15 - k * .12 + .02 * br, .8 + .32 * Math.sin(k + 1), .62);
	});
	// cabeça 3/4 de onça adulta (imponente, angular, nada fofa)
	mp(e, -52, -130 + br * 1.4, .06 * Math.sin(.75 * t) + .04, () => {
		// orelhas redondas e laterais de onça-pintada (nada pontudas)
		for (let [s, ox, oy] of [[-1, -30, -21], [1, 28, -22]]) mp(e, ox, oy, s * (.24 + .14 * ear), () => {
			e.scale(s, 1);
			Z(e, "#1e1208", "M-13 4C-16 -14 -4 -24 6 -23C16 -22 18 -8 12 7Z");
			Z(e, hp(e, 2, -20, 0, 4, "#f4b43e", "#d67d1e", "#7a3b0e"), "M-9 4C-11 -10 -2 -18 5 -17C12 -16 13 -6 8 5Z");
			Z(e, "#fff0c4", "M-5 2C-6 -6 -1 -11 3 -10C7 -9 8 -3 5 2Z");
		});
		// crânio largo com bochechas facetadas e mandíbula pesada de onça adulta
		let Hd = "M-44 -12Q-42 -34 -18 -38L-22 -41L-6 -39Q24 -40 42 -14L50 -10L43 0L52 4Q44 20 26 26L28 30Q14 40 2 43L-16 43Q-30 37 -40 24L-49 17Q-53 2 -44 -12Z";
		Z(e, hp(e, -16, -40, 8, 43, "#fff2bd", "#f3b03a", "#d67c1c", "#8f450e"), Hd);
		Z(e, "#fff8d890", "M-32 -28Q-6 -40 26 -28Q4 -32 -24 -22Z");
		// papada e focinho largo e forte (onça adulta)
		Z(e, hp(e, -8, 2, -6, 43, "#f6c978", "#fff3d4"), "M-28 12Q-25 38 -7 41Q11 41 16 14Q4 4 -22 6Z");
		// manchas da testa e bochechas
		for (let [x, y, r] of [[-18, -28, 2.5], [-6, -31, 2.7], [8, -29, 2.6], [22, -24, 2.5], [-28, -20, 2.3], [32, -14, 2.6], [38, -2, 2.5], [34, 12, 2.3], [-36, -4, 2.2], [-34, 10, 2], [24, 20, 2], [-14, -17, 1.9], [4, -17, 2]]) J(e, "#1e1108", x, y, r, r * .88);
		// olhos felinos dourados maiores sob sobrancelha marcada e feroz
		let bl = mmArtBlink(t + .6);
		for (let [s, ex] of [[-1, -22], [1, 10]]) {
			mp(e, ex, -7, s * .17, () => {
				e.scale(s * 1.12, 1.12);
				Z(e, "#5c2606", "M-13 2Q-2 -12 15 -4Q8 6 -10 5Z");
				e.scale(1, bl);
				Z(e, "#1a0c04", "M-11 1Q-2 -9 13 -3Q6 5 -11 1Z");
				J(e, hp(e, 0, -6, 0, 5, "#fffab8", "#ffc42e", "#d46a0c"), 0, -.2, 6.4, 4.5);
				J(e, "#140802", -.6, -.3, 1.5, 4.2);
				J(e, "#ffffff", 2.4, -2, 1.8, 1.4);
			});
			gp(e, ex, -7, 17, "#ffd040");
			for (let k = 0; k < 3; k++) yp(e, k === 1 ? "#d8842290" : "#fff5d298", -4 + s * (16 + k * 4), 16 + k * 3, s === 1 ? 2.9 : .25, .9, .4);
		}
		// sobrancelha severa + listras lacrimais
		Z(e, "#3e1b06", "M-36 -15Q-22 -20 -8 -12Q-20 -13 -33 -10ZM0 -12Q14 -20 28 -14Q14 -13 0 -9Z");
		mmArtStroke(e, "#2a1408", 1.8, "M-30 -2Q-31 8 -24 14M18 -2Q20 8 12 14");
		// focinho largo, trufa escura e boca séria
		Z(e, "#9c5c38", "M-20 12Q-20 4 -6 4Q6 4 6 12Q2 19 -7 19Q-16 19 -20 12Z");
		Z(e, "#22100a", "M-18 11Q-18 6 -6 6Q4 6 4 11Q1 16 -7 16Q-15 16 -18 11Z");
		J(e, "#d69a8880", -9, 9, 4.5, 1.2);
		mmArtStroke(e, "#22100a", 1.7, "M-7 16L-7 25M-7 25Q-13 28 -20 27M-7 25Q0 28 7 27");
		for (let k = 0; k < 3; k++) mmArtStroke(e, "#fff7dfb0", .95, "M-22 " + (22 + k * 3) + "Q-40 " + (19 + k * 5) + " -54 " + (18 + k * 7)), mmArtStroke(e, "#fff7dfb0", .95, "M10 " + (22 + k * 3) + "Q28 " + (19 + k * 5) + " 42 " + (18 + k * 7));
		// marca dourada cintilante na testa (como a gema da Raposa das Neves)
		Y(e, "#c4680c", -13, -27, -6, -37, 1, -27, -6, -18), Y(e, "#fff6b0", -10, -27, -6, -34, -2, -27, -6, -21);
		_p(e, -6, -27, 2.8 + .9 * Math.sin(t * 3), "#ffe278");
	});
	// brilho de moedas ao luar em algumas rosetas
	if (!B) for (let [k, x, y] of [[0, -10, -104], [1, 22, -60], [2, 34, -56], [3, 6, -30], [4, 88, -36]]) {
		let s = Math.max(0, Math.sin(t * 2.2 + k * 1.4)) ** 3;
		s > .08 && _p(e, x, y, 1.8 + 2.6 * s, "#ffe066");
	}
}
// ---------------------------------------------------------------- Boto cor-de-rosa (estilo Narval de Ouro: arco majestoso, textura perolada, espuma wp e chapéu branco)
var mmArtBotoB = "M-96 3C-86 1 -74 -1 -66 -3C-64 -15 -58 -27 -42 -29C-30 -30 -24 -25 -14 -25C10 -25 40 -19 62 -10C72 -6 80 -4 86 -3L86 4C68 9 44 17 16 20C-12 22 -34 20 -50 13C-62 9 -78 7 -96 7Z";
function mmArtBotoBody(e, t) {
	// usado também pelos botos visitantes em bichos.js (sem contorno grosso de cartoon)
	let w = Math.sin(t * 8.5);
	mp(e, 84, 0, .26 * w, () => {
		let T = "M-2 -2C8 -12 24 -22 34 -19C26 -10 21 -3 19 1C24 6 29 14 34 21C20 20 8 12 -2 5Z";
		Z(e, hp(e, 0, -20, 0, 20, "#a84464", "#ec92ac", "#7a2c48"), T), Z(e, "#fff0f490", "M2 -2C10 -10 21 -16 30 -17C20 -12 12 -6 4 0Z");
	});
	Z(e, "#8e3a58", "M-20 10C-14 22 -2 30 8 30C4 22 -2 16 -6 10Z");
	let B = mmArtPath(e, mmArtBotoB);
	e.fillStyle = hp(e, 0, -29, 0, 21, "#ffe8ef", "#f29ab4", "#c95b7d", "#7d2b48"), e.fill(B), e.save(), e.clip(B);
	Z(e, "#fff7fa98", "M-58 -16C-34 -27 4 -24 46 -14C8 -19 -32 -19 -58 -12Z");
	Z(e, "#fff0f578", "M-88 4C-68 7 -46 13 -16 17C14 19 40 15 64 8C38 19 2 23 -28 20C-56 17 -76 10 -88 6Z");
	for (let k = 0; k < 14; k++) J(e, k % 2 ? "#fff4f880" : "#8c355445", -48 + k * 9.5, -14 + Math.sin(k * 2.3) * 11, 2.2 + (k % 3), 1.1, -.2);
	e.restore();
	Z(e, "#d87694", "M4 -23C12 -30 26 -30 36 -20Z"), Z(e, "#ffdfe8", "M9 -23C14 -27 24 -27 30 -21Z");
	mmArtStroke(e, "#7c2e4a", 1.2, "M-93 4C-80 5 -70 5 -60 2");
	J(e, "#280c18", -44, -8, 2.8, 2.5), J(e, "#ffffff", -43, -9, 1.1, 1);
	mp(e, -24, 12, .22 * Math.sin(t * 8.5 + 1), () => {
		Z(e, hp(e, 0, 0, 22, 24, "#ffd4e0", "#c25878", "#7e2d4a"), "M0 0C4 14 14 24 26 26C22 16 14 6 8 -1Z");
	});
}
function mmArtHat(e, x, y, a, s, t = 0) {
	mp(e, x, y, a, () => {
		e.scale(s, s);
		J(e, "#0b1e2855", 0, 3, 33, 4.5);
		Z(e, hp(e, -32, -4, 32, 4, "#b8c0c8", "#ffffff", "#fff5dc", "#c4bab0"), "M-32 0C-32 -7 32 -7 32 0C32 5 -32 5 -32 0Z");
		Z(e, "#ffffff", "M-29 -1C-24 -5 24 -5 29 -1C16 -2 -16 -2 -29 -1Z");
		Z(e, hp(e, -16, -22, 16, 0, "#d4dce2", "#ffffff", "#fff9eb", "#c8beae"), "M-16 -3C-17 -15 -13 -24 0 -24C13 -24 17 -15 16 -3Z");
		Z(e, "#c6bcb0", "M-7 -22C-2 -18 2 -18 7 -22C3 -25 -3 -25 -7 -22Z");
		Z(e, hp(e, -16, 0, 16, 0, "#1c1824", "#4a2438", "#1c1824"), "M-16.5 -9C-6 -6.5 6 -6.5 16.5 -9L16.2 -4.5C6 -2.5 -6 -2.5 -16.2 -4.5Z");
		Z(e, "#ffdf89", "M-15.5 -8.5C-6 -6.4 6 -6.4 15.5 -8.5L15.5 -7.5C6 -5.5 -6 -5.5 -15.5 -7.5Z");
		_p(e, 14, -18, 2.2 + 1.1 * Math.sin(t * 3), "#ffdf89");
	});
}
function mmArtBoto(e, t, B) {
	let n = t * 1.15, r = Math.cos(n), bob = 8 * Math.sin(n * .48);
	let bodyGrad = hp(e, 0, -90, -34, -10, "#fff2f6", "#f7a4be", "#d05d82", "#742446", "#3d1636");
	let bellyGrad = hp(e, 4, -18, -28, 30, "#fffdf6", "#ffe9ee", "#f3b8c8", "#c26c88");
	// chapéu branco lendário boiando na água logo à frente do boto
	let hx = -132 + 8 * Math.sin(t * .45), hy = -3 + 2 * Math.sin(t * 1.6);
	gp(e, hx, hy - 8, 34, "#ffd8e8");
	mmArtHat(e, hx, hy, .07 * Math.sin(t * 1.3), 1.15, t);
	for (let k = 0; k < 2; k++) {
		let z = q(t * .52 + k * .5, 1);
		e.save(), e.globalAlpha *= (1 - z) * .8, e.beginPath(), e.ellipse(hx, -1, 32 + 34 * z, 2.5 + 4 * z, 0, Math.PI, tl), e.strokeStyle = "#fff2f6", e.lineWidth = 1.7, e.stroke(), e.restore();
	}
	// corpo do boto emergindo em arco majestoso (espelhado para olhar para a esquerda, estilo Narval de Ouro)
	mp(e, 24, -48 - 28 * r + bob, .08 + .15 * Math.sin(n), () => {
		// cauda bifurcada lá atrás
		mp(e, 108, 84, .28 * Math.sin(n), () => {
			Z(e, bodyGrad, "M-18 -20L10 12Q26 -22 90 -15Q46 16 28 26Q58 44 50 76Q24 64 8 44L-22 -2Z");
			Z(e, "#ffe4ec88", "M-12 -14L10 10Q28 -18 82 -14Q38 4 14 14Z");
		});
		// nadadeira peitoral de lá (curta e curva como a do boto real)
		mp(e, -34, 4, -.26 * Math.cos(n * 1.6), () => {
			e.scale(.78, .78);
			Z(e, "#8e3456", "M12 -14Q-20 20 -26 52Q-36 42 -36 22Q-40 -6 -14 -26Z");
			Z(e, "#f7a8c2", "M-12 6Q-24 30 -26 52Q-14 28 -12 6");
		});
		// silhueta principal de boto amazônico (bico fino longo + melão + dorso arqueado com crista baixa)
		let Bd = "M126 102Q124 14 68 -18Q34 -42 0 -52C-34 -80 -82 -86 -98 -56Q-114 -44 -146 -32Q-148 -24 -106 -22Q-88 -16 -72 -12Q-20 8 24 44Q64 80 114 114Z";
		Z(e, bodyGrad, Bd);
		e.save(), e.clip(mmArtPath(e, Bd));
		// barriga perolada creme-rosada
		Z(e, bellyGrad, "M118 114Q44 42 14 12Q-22 -22 -52 -26Q-84 -36 -112 -32L-146 -12L122 132Z");
		// linhas sutis de dobras/fluxo (como no Tp)
		for (let k = 0; k < 6; k++) e.beginPath(), e.moveTo(-94 + 7 * k, -34 + 2 * k), e.bezierCurveTo(-42 + k * 9, -12 + k, 42 - k * 2, 28 + 3 * k, 64, 84), e.strokeStyle = "#a8446858", e.lineWidth = 1.1, e.stroke();
		// manchas peroladas e douradas características do estilo Ártico
		if (!B) for (let k = 0; k < 110; k++) {
			let px = 118 - q(k * 47.6, 214), py = -38 + .44 * px + ((px + 18) * .048) ** 2 + 26 * Math.sin(55 * k);
			J(e, ["#ffdf89", "#fff2f69c", "#f498b4", "#ffd2e0", "#8e2e52"][k % 5], px, py, 1 + 1.6 * (1 + Math.cos(k * 495)), .55 + 1.2 * Math.abs(Math.sin(k)), .5);
		}
		// luz de recorte (rim-light) brilhante no dorso e melão
		Z(e, "#ffd8e690", "M116 50Q70 -26 4 -50Q-48 -84 -92 -62Q-34 -78 20 -28Q68 -10 116 50");
		Z(e, "#ffffffc4", "M118 52Q92 -18 8 -50Q76 -20 118 52M-6 -52Q-66 -92 -96 -58Q-58 -82 -6 -52");
		e.restore();
		// bico e sorriso sutil do boto
		Z(e, "#6a203e", "M-144 -29Q-118 -27 -84 -24L-82 -21Q-114 -24 -144 -27Z");
		Z(e, "#fff4f8c0", "M-144 -32Q-120 -38 -98 -48Q-118 -35 -144 -30Z");
		// sobrancelha suave e olho expressivo que pisca (vp)
		Z(e, "#5a1b36", "M-44 -42Q-56 -56 -76 -50L-66 -49Q-54 -37 -44 -42Z");
		mp(e, -64, -46, 0, () => {
			e.scale(1, mmArtBlink(t - .7));
			J(e, "#3a1024", 0, 0, 6.2, 5.6);
			J(e, "#d86a42", -1, 0, 3.8, 3.8);
			J(e, "#180610", -1.5, 0, 2.8, 3.2);
			J(e, "#ffffff", -2.4, -1.6, 1.7, 1.6);
		});
		// nadadeira peitoral de cá (curva elegante com borda dourada luminosa)
		mp(e, 4, 2, -.15 * Math.sin(t * 2), () => {
			e.scale(.82, .82);
			Z(e, "#ffe4a8", "M-3 -10C13 -6 84 -14 104 38C68 18 36 44 -6 3Z");
			Z(e, bodyGrad, "M-4 -9C13 -2 80 -13 100 34C66 16 38 42 -6 2Z");
			Z(e, "#ffd0e0a0", "M-4 -9C24 4 72 -8 94 26C58 -4 32 16 -4 -9");
			for (let k = 0; k < 14; k++) J(e, k % 2 ? "#ffdf89" : "#ffe8f0", 20 + k * 3.8, 8 + .62 * k + 4 * Math.sin(24 * k), 1.8 + Math.sin(k), .9, .6);
		});
	});
	// espuma realista e gotas brilhando na água (estilo wp)
	mmArtWave(e, 86 - 10 * r, t, 86, B ? 14 : 30, "#fff2f6", "#ff9ac0");
	if (!B) for (let k = 0; k < 14; k++) {
		let z = q(t * .54 + k * .293, 1);
		_p(e, 128 - z * 34 + Math.sin(k * 37) * 48, -76 * z + 12 * Math.sin(k) - 8, .3 + 2.6 * Math.sin(z * Math.PI), k % 2 ? "#ffdf89" : "#ffd0e2");
	}
}
// ---------------------------------------------------------------- Mula sem cabeça (estilo Cervo de Cristal: galope articulado xp, planos de fogo e crina em 7 camadas)
function mmArtMulaLeg(e, x, y, ph, front, back, t) {
	let lift = Math.max(0, Math.sin(ph)), sx = x + 26 * Math.cos(ph) + (front ? 2 : -14), sy = -6 - (front ? 34 : 22) * lift;
	let bend = (front ? 1 : -1) * (10 + lift * (front ? 16 : 8)), mx = (x + sx) * .5 + bend, my = y * .45 + sy * .55 - 4 * lift;
	let seg = (x1, y1, x2, y2, w1, w2) => {
		let len = Math.hypot(x2 - x1, y2 - y1);
		mp(e, x1, y1, Math.atan2(y1 - y2, x1 - x2) + Math.PI / 2, () => {
			let g = back ? "#261412" : hp(e, -w1, 0, w1, 1, "#20100e", "#5e2d1e", "#d46a28");
			e.beginPath(), e.moveTo(-w1, 0), e.quadraticCurveTo(-w1 * .9, len * .48, -w2, len), e.lineTo(w2, len), e.quadraticCurveTo(w1 * .5, len * .58, w1, 0), e.arc(0, 0, w1, 0, -Math.PI, !0), e.fillStyle = g, e.fill();
			back || Y(e, "#ffb860a0", w1 * .72, 0, w2, len, w1 * .84, len * .5);
		});
	};
	seg(x, y, mx, my, front ? 10 : 16, 5.2), seg(mx, my, sx, sy, 5.2, 3.2);
	mp(e, sx, sy, lift * 1.05, () => {
		Z(e, back ? "#1e100d" : "#24120e", "M-4 -2L4 -2L12 6L-6 7Z");
		Z(e, "#ff8820", "M-5 5L12 5L11 7.5L-6 7.5Z");
		Z(e, "#fff0a0", "M3 0L12 6L8 6.5Z");
		Z(e, "#ff9e3880", "M-4 -8L3 -5L8 1L2 0L-6 2Z");
	});
	!back && lift < .02 && _p(e, sx, -1, 3.6 + 1.8 * Math.cos(ph), "#ffbe48");
}
function mmArtMula(e, t, B) {
	let n = t * 3.1, bob = 3.2 * Math.sin(n * 2), hy = -84 + bob, gl = .78 + .22 * Math.sin(t * 11);
	// pernas de lá
	mmArtMulaLeg(e, -64, hy, n + Math.PI * .54, !1, !0, t);
	mmArtMulaLeg(e, 38, hy, n + Math.PI, !0, !0, t);
	// rabo de fogo em camadas fluidas (como a cauda do Cervo de Cristal)
	mp(e, -84, hy - 12, .16 * Math.sin(t * 2.4), () => {
		Z(e, hp(e, 8, -8, -106, 36, "#fff2a0", "#ff841c", "#b81d0a"), "M10 -10C-36 -22 -42 32 -112 22Q-94 32 -66 29Q-80 42 -102 42Q-48 54 -30 20L-38 33Q-14 26 6 4Z");
		Z(e, "#fff4b0c8", "M6 -6C-30 -14 -42 22 -94 22Q-52 34 -32 10Q-14 14 4 0Z");
		for (let k = 0; k < 6; k++) yp(e, k % 2 ? "#ffe878" : "#ff5a18", -8 - 14 * k, 2 + k * 5, -.42 + .24 * Math.cos(t * 5 + k), 1.4, .44);
	});
	// pernas de cá
	mmArtMulaLeg(e, -74, hy + 2, n + 1.54 * Math.PI, !1, !1, t);
	mmArtMulaLeg(e, 32, hy + 4, n, !0, !1, t);
	// corpo equino musculoso (planos facetados com luz quente do fogo para brilhar na mata escura)
	mp(e, 0, bob, 0, () => {
		let Bd = "M-88 -58Q-106 -110 -66 -110Q-20 -114 4 -116Q30 -120 48 -136L72 -120L52 -78Q40 -52 -2 -62Q-34 -72 -62 -62L-90 -48Z";
		Z(e, hp(e, -10, -132, 8, -56, "#e88a32", "#74341e", "#3a1a14", "#1e0d0c", "#662e1c"), Bd);
		// luz intensa do fogo nas costas e ombros (destaca contra a floresta noturna)
		Z(e, hp(e, 72, -138, -70, -86, "#ffda78d8", "#ff8a2a98", "#ff7a2a00"), "M-92 -82Q-96 -114 -60 -109L4 -116Q32 -120 50 -136L70 -122L48 -98Q8 -96 -34 -94L-78 -88Z");
		// facetas de músculos na espádua e garupa
		Z(e, "#1a0a0870", "M-52 -96L-24 -104L-34 -76L-64 -64ZM-28 -68L-2 -95L8 -66Z");
		Z(e, "#ffb85a60", "M12 -112Q36 -116 54 -130L46 -94Q26 -96 12 -112Z");
		// pescoço poderoso + crina de fogo em 7 mechas facetadas (como no Cp)
		mp(e, 38, -104, .04 * Math.sin(t * 2.2), () => {
			for (let k = 0; k < 7; k++) mp(e, 20 - k * 4, -40 + k * 4.5, .14 * Math.sin(t * 5.2 + k * .6), () => {
				e.scale(1 + k * .065, 1);
				Z(e, ["#fff6b8", "#ff8a1e", "#ff4a12"][k % 3], "M6 -10C-38 -24 -56 20 -114 -4C-56 36 -38 2 0 6Z");
			});
			Z(e, hp(e, -18, -32, 34, 6, "#ffb04a", "#6e301c", "#2d1410", "#ff9836"), "M14 -56Q6 -28 -38 -8L-20 -8L-32 2L-14 0L-28 16L-12 10L-12 34L2 22L-2 40Q38 18 34 -14L42 -8L34 -28L44 -48Z");
			Z(e, "#ffe088a0", "M16 -54L42 -48L34 -24L22 -14Q26 -34 16 -54Z");
			// arreio e correntes douradas cintilantes no pescoço
			Z(e, "#2c140e", "M28 -46L44 -40L38 -32L22 -38Z");
			Z(e, "#ffd25a", "M29 -44L43 -39L41 -36L27 -41Z");
			for (let k = 0; k < 5; k++) {
				let cx = 26 - k * 4.5 + 3.5 * Math.sin(t * 6 + k), cy = -32 + k * 7;
				e.strokeStyle = k % 2 ? "#ffe896" : "#d99228", e.lineWidth = 1.9, e.beginPath(), e.ellipse(cx, cy, 2.8, 3.8, .4, 0, tl), e.stroke();
			}
			// labaredas selvagens no lugar da cabeça (varridas para trás pelo galope, claramente fogo vivo)
			mp(e, 34, -50, .18 + .09 * Math.sin(t * 4.2), () => {
				gp(e, -6, -24, 96 * gl, "#ff7618");
				gp(e, 0, -14, 52, "#ffe680");
				// chamas longas varridas para trás pelo vento do galope
				for (let [ox, oy, ang, sc] of [[-12, -4, -.35, 1.85], [-4, -14, -.68, 1.75], [6, -10, -1.05, 1.6], [12, -2, -1.35, 1.35], [-16, 4, -.12, 1.5], [2, -22, -.85, 1.4]]) {
					let fl = .88 + .16 * Math.sin(t * 12 + ox);
					mmArtFlameSpire(e, ox, oy, ang + .12 * Math.sin(t * 8 + oy), sc * fl, Math.sin(t * 7 + ox), 0);
				}
				// núcleo incandescente assimétrico jorrando do pescoço
				let w1 = Math.sin(t * 11) * 7, w2 = Math.cos(t * 9) * 6;
				Z(e, hp(e, 14, 6, -34, -68, "#ffffff", "#fff090", "#ff7c18", "#c82408"), "M-16 8C-24 -12 -18 -38 -42 -58C-18 -46 -12 -32 -16 -66C-4 -42 8 -34 14 -52C20 -26 22 -4 10 10Z");
				Z(e, "#ffffff", "M-10 5C-14 -10 -12 -24 " + (-22 + w1) + " -38C-6 -26 2 -22 " + (6 + w2) + " -34C12 -16 12 -2 4 6Z");
				// fumaça quente / brasa subindo e varrida para trás (como o hálito do Cervo)
				let sm = q(.62 * t, 1);
				e.save(), e.globalAlpha *= Math.sin(sm * Math.PI) * .38;
				for (let k = 0; k < 5; k++) J(e, "#ffc888", -22 - sm * 78 - k * 8, -28 - sm * 38 + 6 * Math.sin(k + t * 3), 8 + 10 * sm, 4 + 7 * sm);
				e.restore();
			});
		});
	});
	// fagulhas de fogo voando com o galope
	if (!B) for (let k = 0; k < 18; k++) {
		let z = q(.28 * t + k * .618, 1);
		_p(e, 60 - 175 * z + 30 * Math.cos(k * 7), -18 - 140 * z * (.6 + .4 * Math.sin(k * 13)), 2.2 * Math.sin(z * Math.PI), k % 2 ? "#ffe878" : "#ff8a2a");
	}
}
// ---------------------------------------------------------------- Boitatá (estilo Serpente de Ymir: arco + pescoço erguido em S, escamas individuais, chamas facetadas e mandíbula feroz)
function mmArtBoitata(e, t, B) {
	// espelha no eixo X para a serpente olhar para a esquerda (em direção ao barco)
	e.save(), e.scale(-1, 1);
	let n = 1.08 * t, r = Math.sin(n), i = Math.cos(n);
	let bodyGrad = hp(e, -48, -144, 58, -28, "#051b1a", "#0d4a44", "#082d2b", "#061718");
	let bellyGrad = hp(e, -31, -148, 79, -22, "#9a2a06", "#ff841a", "#fff0a0", "#ff9e2a", "#a63008");
	// arco do corpo saindo da água atrás (como na Serpente de Ymir)
	mp(e, -134, 10 + 7 * Math.sin(n * 1.7), .03 * i, () => {
		for (let k = 0; k <= 10; k++) {
			let a = k * .264 + .2;
			mmArtFlameSpire(e, -95 * Math.cos(a), -90 * Math.sin(a), a, .52 + .24 * Math.sin(a), Math.sin(k + t * 7), k % 4 === 0);
		}
		Z(e, hp(e, 0, -96, 0, 8, "#ff9a30", "#11544a", "#072826", "#164e44"), "M-109 3C-82 -132 57 -122 107 14L60 9C23 -43 -43 -64 -77 10Z");
		Z(e, "#ffcf7080", "M-102 -8C-74 -126 50 -116 98 6C50 -106 -68 -116 -96 -2Z");
		for (let k = 0; k < 15; k++) {
			let a = k * .195 + .22;
			mp(e, -87 * Math.cos(a), -80 * Math.sin(a), a, () => {
				Z(e, "#28907c98", "M-4 -8Q0 -2 -4 7L14 0Z"), Z(e, "#061e1e", "M-3 -6L0 6L11 0Z");
			});
		}
	});
	mmArtWave(e, -142, t, 80, B ? 10 : 18, "#ffe4a0", "#ff7a1a");
	// espinha do pescoço colossal erguido em S (52 segmentos, idêntico à geometria do Dp)
	let o = [], N = B ? 32 : 52;
	for (let k = 0; k <= N; k++) {
		let u = k / N, a = tl * u - .25 * Math.sin(n);
		let sx = 63 - 64 * u + 25 * Math.sin(a) + 21 * r * u * u, sy = 31 - (184 + 9 * i) * u;
		let lx = -64 + 25 * tl * Math.cos(a) + 42 * r * u, ly = -184 - 9 * i, d = Math.atan2(lx, -ly);
		let fw = 48 - 16 * u - 7 * Math.sin(u * Math.PI);
		o.push({ x: sx, y: sy, w: fw, angle: d, at: (v) => [sx + Math.cos(d) * v * fw, sy + Math.sin(d) * v * fw] });
	}
	let strip = (a0, a1, fill) => {
		e.beginPath();
		for (let p of o) e.lineTo(...p.at(a0));
		for (let k = N; k >= 0; k--) e.lineTo(...o[k].at(a1));
		e.closePath(), e.fillStyle = fill, e.fill();
	};
	// chamas dorsais facetadas ao longo do pescoço (laranja-ouro + toques de fogo-fátuo azul)
	for (let k = 4; k < N; k += B ? 2 : 3) {
		let p = o[k], u = k / N;
		mmArtFlameSpire(e, ...p.at(-.94), p.angle + .19 + .08 * Math.sin(t * 7 + k), .48 + u * .72, Math.sin(k + t * 6), k % 5 === 0);
	}
	// corpo, luz de recorte de brasa/fogo-fátuo e placas ventrais douradas
	strip(-1, 1, bodyGrad);
	strip(-1, -.88, "#ff9e2a");
	strip(-.88, -.68, "#4ad4ff48");
	strip(.08, 1, bellyGrad);
	strip(.08, .38, "#94280688");
	strip(.87, 1, "#fffbe0aa");
	// escamas individuais + gomos da barriga ao longo de todo o pescoço
	for (let k = 1; k < N; k += B ? 3 : 2) {
		let p = o[k];
		mp(e, p.x, p.y, p.angle, () => {
			e.scale(p.w / 37, 1);
			Z(e, "#6a1804b8", "M2 -2Q17 6 37 0Q15 11 2 1");
			Z(e, "#fff8d0c4", "M12 6Q27 7 37 1L36 4Z");
			for (let j = 0; j < 3; j++) mp(e, -6 - j * 10, j % 2 * 5, 0, () => {
				Z(e, "#041616", "M-6 -5Q0 -1 6 -5L4 4L-1 10L-6 3Z");
				Z(e, j === 0 ? "#125c50" : j === 1 ? "#0c4842" : "#186e5c", "M-5 -5Q1 -3 5 -5L3 2L-1 7L-5 2Z");
				Z(e, "#3cc49e90", "M-5 -1L-1 6L3 2L-1 4");
				(k + j) % 6 == 0 && J(e, "#ffcf5a", -1, 3, 1.5, .95);
			});
		});
	}
	// cabeça feroz e ameaçadora (estilo Dp, com crina de chamas, chifres ósseos, olho de brasa e mandíbula articulada)
	let hd = o[N];
	mp(e, hd.x, hd.y, -.08 + .09 * Math.sin(t * 1.4), () => {
		gp(e, 46, -4, 72, "#ff8a20");
		for (let k = 0; k < 5; k++) mmArtFlameSpire(e, 26 - k * 8, -12 + 8.5 * k, -.36 + k * .14 + .06 * Math.sin(t * 8 + k), 2.05 - k * .16, Math.cos(k + t * 7), k === 2);
		// chifres/placas traseiras afiadas
		for (let k of [0, 1]) mp(e, 54 - 19 * k, -17 + 5 * k, .16 * k, () => {
			Z(e, hp(e, 0, -38, -6, 1, "#fff6c8", "#ff9a30", "#7c2e14", "#1b3a36", "#061616"), "M7 -6Q-57 -8 -110 -47Q-74 -5 -18 7L12 11Z");
			Z(e, "#ffe49a", "M7 -6Q-57 -8 -110 -47Q-61 -6 6 -3Z");
			for (let j = 0; j < 7; j++) {
				let rx = -j * 12, ry = -6 - j * j * .39;
				Y(e, "#061e1c99", rx, ry, rx - 9, ry + 10, rx - 6, ry + 1);
			}
		});
		// crânio angular e placas faciais
		Z(e, hp(e, 12, -43, 11, 23, "#ff9e34", "#115048", "#072624", "#0c3c36"), "M-25 14L-70 22L-42 6L-73 -1L-40 -15L-61 -34L-17 -20L-30 -41L6 -25L5 -44L31 -27L30 -40L57 -22Q78 -19 89 -2L120 8Q141 10 142 35L129 43L104 33L70 29L45 15L-2 33L16 11L-34 31Z");
		Z(e, "#227868", "M-67 -32L-4 -10L-25 -36L39 -10L6 -42L54 -15L31 -39L67 -10L98 5L60 -3L30 -6L-23 -19Z");
		Z(e, "#ffb84a90", "M-67 -1L-22 -11L31 -4L-16 -5L-68 14L-27 -3Z M-31 30L23 0L46 3L18 6Z");
		Z(e, hp(e, 72, 10, 73, 41, "#082422", "#1a6458", "#f6a84a"), "M12 12L41 -8L83 4Q101 13 127 13L136 23L119 19L95 17L126 26L136 36L101 30L62 21L25 31L39 16Z");
		// mandíbula inferior articulada com presas afiadas e língua bífida
		let jaw = .04 + .12 * Math.max(0, Math.sin(n * 1.5)) ** 3;
		mp(e, 57, 16, jaw, () => {
			Z(e, "#280806", "M-14 -4L83 17L69 28L9 14L-22 14Z");
			Z(e, "#8e1c14", "M-2 2L44 13L72 19L64 23L22 18Z");
			Z(e, "#0b3430", "M-3 5L39 16L77 20L71 27L25 22L-18 11Z");
			// presas brancas e língua de fogo
			Z(e, "#fff4d0", "M33 17L71 24L67 31L65 25ZM25 20L0 17L-21 27L-8 15L-38 23L-9 7Z");
			Y(e, "#fff6de", 48, 12, 54, 20, 58, 13), Y(e, "#fff6de", 66, 15, 72, 23, 75, 16);
			if (jaw > .07) mmArtStroke(e, "#ff3a3a", 2.2, "M64 17Q92 22 114 20M114 20L125 14M114 20L124 27");
		});
		// presas superiores e detalhe do focinho
		Y(e, "#fff8e0", 118, 28, 114, 41, 108, 29), Y(e, "#fff8e0", 98, 25, 95, 34, 90, 24);
		Z(e, "#041616", "M34 -11Q78 -9 80 2Q89 6 106 6L75 7L58 1Z M112 12Q136 16 135 26L124 22Z");
		Z(e, "#fff0a0", "M92 0Q114 3 126 10L134 15L116 8ZM4 -43L57 -17L45 -19Z");
		// olho de fogo incandescente (ameaçador)
		Z(e, "#ff4a0a", "M46 -10Q59 10 77 2L65 -9Z");
		J(e, "#ffe466", 61, -2, 8, 3.8, .32);
		J(e, "#2a0600", 62, -2, 1.7, 4.1, -.36);
		gp(e, 61, -3, 18 + 3 * Math.sin(t * 5), "#ff9a18");
		J(e, "#ffffff", 58, -4, 2.7, 1.3, .28);
		for (let k = 0; k < 11; k++) Y(e, "#ffb84a", 14 + 9 * k, 7 + k, 21 + 9 * k, 8 + k, 18 + 9 * k, 10 + k);
		// faíscas / bafo de brasa saindo da boca
		for (let k = 0; k < 9; k++) {
			let z = q(t * .68 + k * .15, 1);
			J(e, k % 3 ? "#ffe888c0" : "#5ae0ffc0", 132 + 48 * z + Math.sin(k) * 11, 22 + 24 * z - 12 * z * z, 2.2 - z * 1.4, 2.2 - z * 1.4);
		}
	});
	// espuma e brilho na base do pescoço e do arco na água
	gp(e, 68, -4, 52, "#ff9024");
	mmArtWave(e, 70, t, 102, B ? 16 : 36, "#fff4c8", "#ff8828");
	mmArtWave(e, -138, t + .4, 96, B ? 10 : 20, "#ffe8b0", "#ff7a1a");
	e.restore();
	// brasas e faíscas azuis/douradas subindo em volta
	if (!B) for (let k = 0; k < 18; k++) {
		let z = q(t * .36 + k * .618, 1);
		_p(e, -130 + 270 * q(k * .37, 1) + 18 * Math.sin(t * 2 + k), -14 - 210 * z, 1.4 + 2.2 * Math.sin(z * Math.PI), k % 3 ? "#ffd868" : "#5ce4ff");
	}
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
// ---------------------------------------------------------------- Naiá (estilo cristalino do Ártico: folhas facetadas, flor luminosa e espírito de véus fluidos)
function mmArtPad(e, x, y, rx, ry, a0, t) {
	let h = rx * .14;
	mp(e, x, y, 0, () => {
		J(e, "#04121455", 2, h * .5, rx * 1.03, ry * 1.06);
		J(e, hp(e, -rx, 0, rx, 0, "#460b18", "#9c243a", "#5c1222"), 0, 0, rx, ry);
		J(e, hp(e, 0, -ry, 0, ry, "#b4f0b8", "#3d8c42", "#17482a"), 0, -h * .48, rx * .95, ry * .87);
		e.save(), e.beginPath(), e.ellipse(0, -h * .48, rx * .94, ry * .85, 0, 0, tl), e.clip();
		// facetas de luar sobre a folha
		Y(e, "#dfffe844", -rx * .9, -ry * .2, -rx * .1, -ry, rx * .6, -ry * .4, 0, 0);
		Y(e, "#0c2e1e55", 0, 0, rx * .9, -ry * .2, rx * .6, ry * .9, -rx * .3, ry * .8);
		e.strokeStyle = "#8ce0a860", e.lineWidth = 1;
		for (let k = 0; k < 14; k++) { let a = a0 + k * tl / 14; e.beginPath(), e.moveTo(0, -h * .48), e.lineTo(Math.cos(a) * rx, -h * .48 + Math.sin(a) * ry), e.stroke(); }
		e.strokeStyle = "#22583690";
		for (let r of [.44, .74]) e.beginPath(), e.ellipse(0, -h * .48, rx * .92 * r, ry * .83 * r, 0, 0, tl), e.stroke();
		e.restore();
		// fenda característica da vitória-régia + gotículas de luar
		Y(e, "#0b2416", rx * .52, ry * .48, rx * .74, ry * .62, rx * .62, ry * .74);
		J(e, "#e8fff8c8", -rx * .26, -h * .5 - ry * .28, rx * .2, ry * .08, -.2);
	});
}
function mmArtLily(e, x, y, s, open, pink, t) {
	mp(e, x, y, 0, () => {
		e.scale(s, s);
		gp(e, 0, -14, 72, pink > .5 ? "#ff9ed0" : "#bfe6ff");
		let col = (l) => Md(Md("#ffffff", "#d8ecff", l), Md("#ff9ac8", "#e23a78", l), pink);
		for (let layer = 0; layer < 4; layer++) {
			let n = 12 - layer * 2, L = 34 - layer * 5, lift = (.32 + .68 * open) * (.35 + layer * .3);
			for (let pass = 0; pass < 2; pass++) for (let k = 0; k < n; k++) {
				let a = (k + layer * .5) / n * tl, sx = Math.cos(a), sy = Math.sin(a);
				if ((sy < 0) != (pass == 0)) continue;
				let tipX = sx * L * (1 - lift * .54), tipY = sy * L * .3 - lift * L * 1.08, w = L * .4;
				e.beginPath(), e.moveTo(-sy * w * .28, sx * w * .1), e.quadraticCurveTo(tipX * .48 - sy * w, tipY * .5 + sx * w * .28 - 2, tipX, tipY), e.quadraticCurveTo(tipX * .48 + sy * w, tipY * .5 - sx * w * .28 - 2, sy * w * .28, -sx * w * .1), e.closePath();
				e.fillStyle = hp(e, 0, 0, tipX, tipY, col(.85), col(.15), "#ffffff"), e.fill();
				e.strokeStyle = "#ffffff90", e.lineWidth = .7, e.stroke();
			}
		}
		gp(e, 0, -10 - 6 * open, 24, "#ffe27a");
		J(e, "#f8c848", 0, -6 - 6 * open, 7.5, 4), J(e, "#fffbe0", -1, -7 - 6 * open, 4, 2);
	});
}
function mmArtNaia(e, t, B) {
	let sw = Math.sin(t * .9), rise = .5 + .5 * Math.sin(t * .55), open = .76 + .24 * Math.sin(t * .42), pink = .5 + .5 * Math.sin(t * .25);
	// véus suaves de luar cristalino (sem trapézio duro)
	e.save(), e.globalCompositeOperation = "screen";
	for (let k = -2; k <= 2; k++) {
		let w = 22 + Math.abs(k) * 14, ox = k * 24 + 5 * Math.sin(t * .5 + k);
		Z(e, hp(e, ox, -295, ox, -14, "#8cc8ff00", "#bfe6ff24", "#ffdcf026", "#ffffff00"), "M" + (ox - w * .45) + " -295L" + (ox + w * .45) + " -295L" + (ox + w * 1.4) + " -14L" + (ox - w * 1.4) + " -14Z");
	}
	e.restore();
	// anéis de luz na água + folhas gigantes em profundidade
	mmArtWave(e, 0, t, 155, B ? 8 : 16, "#e8f8ff", "#9cd8ff");
	mmArtPad(e, -124, -26, 60, 13, .3, t), mmArtPad(e, 118, -24, 54, 12, 1.1, t), mmArtPad(e, 192, -13, 36, 8, 2, t), mmArtPad(e, -198, -12, 38, 8, 2.7, t);
	mmArtPad(e, -64, -10, 52, 11, 1.7, t), mmArtPad(e, 74, -8, 58, 12, .8, t);
	mmArtPad(e, 0, -2, 68, 14, 2.3, t);
	// espírito de Naiá erguendo-se em véus luminosos facetados (estilo Raposa/Cervo do Ártico)
	let fy = -24 - 12 * rise;
	mp(e, 0, fy, 0, () => {
		gp(e, 0, -110, 105, pink > .5 ? "#ffc4e4" : "#9ce0ff");
		// cabelos longos em mechas finas e curvas caindo suavemente ao vento noturno
		for (let k = 0; k < 6; k++) mp(e, 4 + k * 1.4, -142 + k * 3.5, .07 * Math.sin(t * 1.8 + k * .65), () => {
			let l = 48 + (k % 3) * 14, dr = 28 + k * 8;
			Z(e, [hp(e, 0, 0, l, dr, "#ffffff", "#b8e4ffb0", "#8cc0ff00"), hp(e, 0, 0, l, dr, "#fff2fa", "#ffc6e4b0", "#ff9ac800")][k % 2], "M0 0C16 -6 34 8 " + l + " " + dr + "C" + (l * .62) + " " + (dr + 6) + " 18 14 2 8Z");
		});
		// véus laterais do vestido (planos translúcidos ondulando)
		for (let s of [-1, 1]) mp(e, s * 6, -86, s * (.06 * sw), () => {
			e.scale(s, 1);
			Z(e, hp(e, 0, -24, 36, 68, "#ffffffd8", "#b4e4ff98", "#ffc2e240", "#8ab8ff00"), "M0 -18Q18 6 42 54L26 42Q32 62 12 72L14 52Q2 66 -6 56Z");
			for (let k = 0; k < 4; k++) yp(e, k % 2 ? "#ffffffa0" : "#ffd6eca0", 10 + k * 6, 12 + k * 11, -.65 + .08 * sw, .95, .42);
		});
		// silhueta graciosa com braços erguidos para a lua
		let Sp = "M-9 -118C-15 -134 -22 -152 -25 -174L-20 -176C-16 -156 -10 -138 -5 -126L5 -126C10 -138 16 -156 20 -178L25 -176C22 -154 15 -134 9 -118C8 -106 6 -96 7 -86C14 -68 24 -52 28 -32L14 -40L6 -20L-6 -32L-16 -18L-26 -34C-22 -54 -14 -70 -7 -86C-6 -96 -8 -106 -9 -118Z";
		Z(e, hp(e, 0, -178, 0, -18, "#ffffff", "#e6f6ff", "#b8dcff98", "#ffc6e440"), Sp);
		Z(e, "#ffffffc8", "M-4 -122C-10 -96 -14 -66 -18 -38C-10 -64 -6 -94 -2 -120ZM4 -122C10 -96 14 -66 18 -38C10 -64 6 -94 2 -120Z");
		// cabeça erguida olhando a lua + coroa de estrelas
		J(e, "#ffffff", 0, -138, 8.8, 10.4, .08);
		J(e, "#d6ecff", 2, -135, 6.4, 6.8);
		_p(e, 0, -153, 3.2 + 1.1 * Math.sin(t * 3), "#fff4b0");
		// mãos brilhando com estrelas nascendo delas
		gp(e, -22 + sw, -176, 18, "#ffffff"), gp(e, 22 - sw, -178, 18, "#ffffff");
		_p(e, -22 + sw, -176, 3.8 + 1.2 * Math.sin(t * 4), "#ffe49a");
		_p(e, 22 - sw, -178, 3.8 + 1.2 * Math.cos(t * 4), "#c0f4ff");
	});
	// a flor gigante da vitória-régia na frente da base do espírito
	mmArtLily(e, 0, -12, 1.82, open, pink, t);
	// estrelinhas subindo para a lua
	for (let k = 0; k < (B ? 8 : 16); k++) {
		let z = q(t * .12 + k / 16, 1), px = (k % 2 ? 1 : -1) * (10 + 54 * q(k * .618, 1)) * (1 - z * .55) + 9 * Math.sin(t + k), py = -22 - 260 * z;
		e.globalAlpha = Math.sin(Math.PI * z), _p(e, px, py, 2 + 2.8 * q(k * .37, 1), k % 3 ? "#fff4c0" : "#ffd0ea");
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
		onca: { f: mmArtOnca, glow: "#ffd24a", sp: ["#fff7c8", "#ffd040"], refl: .45, water: 0, gy: -108, s: .84 },
		mula: { f: mmArtMula, glow: "#ff7e28", sp: ["#fff2b4", "#ff9a3a"], refl: .45, water: 0, gy: -115, s: .92 },
		boitata: { f: mmArtBoitata, glow: "#ff8828", sp: ["#fff3b8", "#58d4ff"], refl: 1, water: 1, gy: -115, fx: 0, fw: 185, s: 1.02 },
		mapinguari: { f: (c, u, B) => mmArtMapRig(c, u, B) || mmArtMapinguari(c, u, B), glow: "#ff5a3a", sp: ["#ffd0b0", "#9adf6a"], refl: .35, water: 0, gy: -120, s: .72 },
		iara: { f: (c, u, B) => mmArtIaraRig(c, u, B) || mmArtIara(c, u, B), glow: "#5ae0d0", sp: ["#fff6c0", "#8af0e0"], refl: 1, water: 1, gy: -110, fx: 10, fw: 110, s: .95 },
		naia: { f: mmArtNaia, glow: "#bfe0ff", sp: ["#ffffff", "#ffbce0"], refl: 1, water: 1, gy: -115, fx: 0, fw: 195, s: 1 },
		boto: { f: mmArtBoto, glow: "#ff8fb8", sp: ["#fff4f8", "#ffd488"], refl: 1, water: 1, gy: -92, fx: 0, fw: 150, s: .94 }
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
