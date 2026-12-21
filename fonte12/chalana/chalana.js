// ===== Chalana: casa-barco de dois andares (barco 3 do jogo) =====
// Mesmo traço do Farol: casco em faixas, cabine creme com madeira, detalhes azul-escuro e dourado.
// O térreo segue a planta do Farol (porta em x = -.25, banquinho em x = 1,38, escotilha em x = 2,175),
// assim a caminhada até a porta e o café continuam iguais. Eixo x: proa em +x, popa em -x; a câmera vê o lado +z.
const mmChProf = [[-4.75, 0], [-4.75, .95], [-4.5, 1.3], [-4.02, 1.43], [-2.8, 1.5], [.9, 1.52], [2.3, 1.38], [3.1, 1.1], [3.75, .64], [4.1, 0]];
// pontos usados pelo jogo (pets, caixinha, luneta, varas, etc.), no espaço do barco
const mmChPts = {
	pile: [-.32, 3.93, .52], // caixinha de moedas (no andar de cima, perto do pescador, como no Farol)
	spy: [-1.45, 3.86, .5], // onde ele fica com a luneta
	cat: [-2.55, 3.86, .2], // gato no andar de cima
	perch: [.62, 4.62, .62], // poleiro do papagaio/macaco (grade de cima)
	dog: [3.05, 1.24, .35], // cachorro na proa
	ladder: [-3.33, 1.05, .78], // pé da escada (popa, por fora)
	smoke: [-2.95, 6.2, -.66], // chaminé
	lamp: [.66, 3.02, .9], // lampião da porta
	bell: [-3.2, 5.05, .78], // sino (perto da escada)
	rod1: [-4.38, 1.42, .95], // porta-vara 1 (convés da popa)
	rod2: [-3.98, 4.28, .88] // porta-vara 2 (grade de cima, popa)
};
function mmChalana(e, t, n) {
	let [r, i, a, o, s] = n, c = p_[t.roof || 0], l = mmChProf.length;
	function u(y0, k0, y1, k1, col) {
		let ring = (y, k) => mmChProf.map(([x, z]) => [x * k, y + Math.max(0, x - 2.3) ** 2 * .079, z * k]), f = [];
		for (let j = 0; j < l; j++) {
			let q = (j + 1) % l;
			f.push([j, j + l, q], [q, j + l, q + l]);
		}
		gl(e, col, [...ring(y0, k0), ...ring(y1, k1)], f);
	}
	// casco (mesmas faixas do Farol: fundo, cor do casco, friso, borda)
	u(-.28, .79, .28, .92, s), u(.28, .92, .88, .99, r), u(.88, .99, 1, 1, a), u(1, 1, 1.09, 1.014, i_), u(1.09, 1.014, 1.16, 1.014, i), u(1.16, 1.014, 1.18, .955, l_), u(1.18, .955, .975, .94, c_), u(.975, .94, .975, 0, l_);
	for (let j = 0; j < 10; j++) K(e, c_, -.32, .982, -1.13 + .25 * j, 8.6, .012, .018);
	// boias e pneus no casco
	for (let x of [-4.05, 1.32]) {
		let z = x < 0 ? 1.34 : 1.46;
		hl(e, s_, [[x - .2, 1.18, z - .11], [x, .99, z + .09], [x + .2, 1.18, z - .11]], .039, 6), ml(e, a_, x, .741, z + .045, .336, .129), ml(e, 3490383, x, .741, z + .156, .33, .023);
	}
	ml(e, s_, -1.55, .825, 1.53, .378, .118);
	for (let j = 0; j < 4; j++) ml(e, d_, -1.55, .825, 1.53, .378, .122, .63, 8).rotation.z = j * V / 2 + .45;
	for (let x of [-3.3, -3.1, -.15, .05, .25, 1.96, 2.13]) G(e, u_, x, .718, 1.44, .046, .046, .036, 8);
	// nome no casco (plaquinha)
	K(e, i_, -2.75, .79, 1.5, 1.1, .26, .03, .05), K(e, u_, -2.75, .79, 1.515, 1.02, .19, .02, .04);
	for (let j = 0; j < 7; j++) K(e, i_, -3.13 + j * .127, .79, 1.53, .07, .1, .012);
	// ---------- térreo ----------
	K(e, i_, -1.47, 1.016, -.21, 4.08, .063, 1.58); // piso da cabine
	K(e, o_, -1.43, 2.37, -1.01, 4.0, 2.78, .16, .05); // parede do fundo (vista pela porta e janelas)
	for (let j = 0; j < 16; j++) K(e, j % 2 ? 9717027 : 8469540, -3.26 + j * .247, 2.37, -.91, .237, 2.62, .058), K(e, j % 2 ? l_ : c_, -3.26 + j * .247, 1.064, -.18, .242, .03, 1.51);
	for (let y of [1.2, 3.29]) K(e, c_, -1.43, y, -.85, 3.9, .084, .09);
	// interior: fogão e bule (igual ao Farol, perto da porta), mesa com frutas, prateleira, lampião de teto
	K(e, 5514268, -.235, 1.364, -.586, 1.36, .565, .48, .036);
	for (let x of [-.56, .09]) K(e, c_, x, 1.36, -.335, .594, .46, .046, .035), G(e, u_, x, 1.486, -.291, .047);
	K(e, l_, -.235, 1.682, -.558, 1.39, .094, .62, .025), fl(e, d_, -.55, 1.849, -.47, .124, .105, .231), ml(e, s_, -.55, 1.965, -.47, .121, .015).rotation.x = V / 2;
	K(e, l_, -2.05, 1.78, -.55, 1.5, .08, .62, .03); // mesa
	for (let x of [-2.6, -1.5]) pl(e, c_, [x, 1.06, -.55], [x, 1.74, -.55], .04);
	G(e, 9162037, -2.35, 1.93, -.5, .14, .14, .14, 10), G(e, d_, -2.15, 1.9, -.48, .1, .1, .1, 10), G(e, 16757271, -1.95, 1.9, -.5, .09, .09, .09, 10);
	for (let j = 0; j < 3; j++) G(e, 16769848, -1.62 + j * .05, 1.9 + j * .02, -.48, .05, .17, .05, 8).rotation.z = 1.1 - j * .25; // bananas
	K(e, c_, -2.05, 2.75, -.8, 1.6, .06, .28, .02); // prateleira
	for (let j = 0; j < 4; j++) fl(e, [o_, d_, u_, f_][j], -2.6 + j * .32, 2.9, -.8, .07, .08, .22, 10);
	pl(e, i_, [-1.25, 3.62, -.3], [-1.25, 3.3, -.3], .015), G(e, 16773017, -1.25, 3.2, -.3, .11, .14, .11, 10), fl(e, u_, -1.25, 3.33, -.3, .06, .13, .09, 10);
	// paredes da frente com 2 janelas abertas (dá para ver ele andando lá dentro)
	K(e, s_, -3.19, 2.35, .545, .47, 2.73, .14, .056); // pedaço da popa (atrás da escada)
	K(e, s_, -2.05, 2.35, .545, .2, 2.73, .14, .02); // entre as janelas
	K(e, s_, -1.05, 2.35, .545, .2, 2.73, .14, .02); // ao lado da porta
	K(e, s_, -2.05, 1.575, .545, 2.0, 1.15, .14, .03), K(e, s_, -2.05, 3.39, .545, 2.0, .45, .14, .03); // abaixo e acima das janelas
	K(e, s_, -.25, 3.56, .56, 1.6, .12, .16, .04); // acima da porta
	K(e, s_, -1.43, 3.66, .56, 4.1, .1, .17, .05);
	for (let x of [-2.55, -1.55]) {
		for (let y of [2.13, 3.17]) K(e, i_, x, y, .63, 1.02, .09, .06, .03);
		for (let d of [-.5, .5]) K(e, i_, x + d, 2.65, .63, .09, 1.12, .06, .03);
		K(e, c_, x, 2.03, .72, 1.08, .07, .26, .03); // floreira
		K(e, c_, x, 1.9, .74, .98, .22, .22, .04);
		for (let j = 0; j < 5; j++) G(e, j % 2 ? 4104762 : 5817915, x - .4 + j * .2, 2.12, .76, .1, .08, .08, 8), G(e, [16725568, 16766011, 16092341, 16747775, 16725568][j], x - .4 + j * .2, 2.2, .82, .05, .05, .04, 8);
	}
	// laterais da cabine (popa e proa) com janelinha
	for (let x of [-3.4, .48]) {
		K(e, s_, x, 2.36, -.23, .15, 2.76, 1.69, .07), K(e, o_, x + (x > 0 ? .071 : -.071), 2.933, -.26, .1, .93, 1.46, .05);
		for (let z of [-.57, .076]) K(e, f_, x + (x > 0 ? .123 : -.123), 2.96, z, .03, .76, .56);
	}
	for (let x of [-.98, .495]) K(e, c_, x, 2.249, .638, .078, 2.488, .117, .03);
	K(e, u_, -.235, 1.042, .62, 1.53, .098, .22, .032);
	// lampião: suporte (o vidro é peça viva)
	pl(e, i_, [.56, 3.2, .64], [.66, 3.2, .9], .022);
	// ---------- andar de cima ----------
	K(e, i_, -1.4, 3.75, -.13, 4.75, .17, 2.32, .07), K(e, c, -1.4, 3.86, -.13, 4.82, .08, 2.4, .04), K(e, l_, -1.4, 3.91, -.13, 4.62, .03, 2.22, .015);
	for (let j = 0; j < 9; j++) K(e, c_, -1.4, 3.93, -1.1 + j * .245, 4.6, .012, .018);
	// grade da frente (abre na escada) e da proa
	let post = (x, z) => pl(e, i_, [x, 3.9, z], [x, 4.52, z], .028);
	for (let x = -2.95; x <= .86; x += .47) post(x, .93);
	for (let z = -1.05; z <= .9; z += .49) post(.86, z);
	for (let y of [4.2, 4.5]) hl(e, s_, [[-2.95, y, .93], [.86, y, .93], [.86, y, -1.12]], .03, 8);
	for (let z = -1.05; z <= .8; z += .49) post(-3.65, z);
	for (let y of [4.2, 4.5]) hl(e, s_, [[-3.65, y, .45], [-3.65, y, -1.12]], .03, 6);
	// postes e toldo listrado (a cor do toldo é a cor do teto escolhida)
	for (let [x, z] of [[-3.5, -1.0], [-3.5, .8], [.75, -1.0], [.75, .8]]) pl(e, l_, [x, 3.9, z], [x, 5.62, z], .045);
	for (let j = 0; j < 9; j++) {
		let x = -3.62 + j * .5;
		K(e, j % 2 ? s_ : c, x + .25, 5.72, -.1, .5, .07, 2.18, .02).rotation.x = .1;
		G(e, j % 2 ? s_ : c, x + .25, 5.6, .96, .25, .1, .05, 10); // babado do toldo
	}
	K(e, i_, -1.43, 5.66, -.1, 4.55, .05, 2.1, .02);
	// chaminé (sai do andar de cima) e mastro com a bandeira na popa
	fl(e, i_, -2.95, 4.75, -.66, .14, .16, 1.75, 12), fl(e, d_, -2.95, 5.5, -.66, .155, .155, .12, 12), fl(e, i_, -2.95, 5.68, -.66, .2, .17, .14, 12);
	pl(e, i_, [-3.83, 3.9, .3], [-3.95, 6.95, .3], .039), G(e, u_, -3.95, 6.95, .3, .072);
	// varal (as roupinhas são peça viva)
	pl(e, l_, [-3.5, 4.95, -.95], [-1.0, 4.95, -.95], .012);
	// banco/luneta: suporte da luneta preso na grade
	pl(e, i_, [-1.45, 4.5, .93], [-1.45, 4.62, .93], .03);
	// poleiro (papagaio/macaco)
	pl(e, c_, [.62, 4.52, .93], [.62, 4.62, .62], .03), pl(e, c_, [.4, 4.62, .62], [.86, 4.62, .62], .025);
	// ---------- popa: convés, escada por fora e porta-varas ----------
	for (let j = 0; j < 5; j++) K(e, c_, -4.05, 1.06, -.9 + j * .5, .95, .03, .4);
	for (let s of [-1, 1]) pl(e, l_, [-3.33 + .2 * s, 1.0, .82], [-3.33 + .2 * s, 4.0, .72], .03);
	for (let j = 0; j < 8; j++) {
		let y = 1.32 + j * .36;
		pl(e, l_, [-3.53, y, .82 - .033 * (y - 1)], [-3.13, y, .82 - .033 * (y - 1)], .022);
	}
	// suportes dos porta-varas (as varas são peças vivas)
	for (let [x, y, z] of [mmChPts.rod1, mmChPts.rod2]) fl(e, i_, x, y - .12, z, .055, .05, .3, 8), ml(e, u_, x, y - .02, z, .06, .015).rotation.x = V / 2;
	// grade da popa (convés de baixo)
	for (let z of [-.9, -.3, .3, .9]) pl(e, i_, [-4.6, 1.1, z], [-4.62, 1.62, z], .028);
	hl(e, s_, [[-4.62, 1.62, -1.0], [-4.62, 1.62, 1.05]], .035, 4);
	// ---------- proa (igual ao Farol, um pouco mais comprida) ----------
	for (let s of [-1, 1]) {
		let q = [[2.86, 1.66, s * 1.08], [3.55, 1.72, s * .74], [3.95, 1.83, 0]];
		hl(e, s_, q, .042, 8);
		for (let [x, y, z] of q) pl(e, i_, [x, 1.15, z], [x, y, z], .031);
	}
	K(e, c_, 3.2, 1.3, 0, .83, .14, 1.5, .054);
	// banquinho (personalizável, igual ao Farol)
	let f = t.bench || 0, p = [l_, 1090457, 14168882, 3225955][f];
	if (fl(e, o_, 1.38, 1.19, 0, .143, .21, .415), fl(e, u_, 1.38, 1.036, 0, .335, .34, .085), K(e, i_, 1.38, 1.352, 0, .786, .13, .889, .053), f) {
		K(e, s_, 1.38, 1.408, 0, .81, .076, .91, .038), K(e, p, 1.38, 1.486, 0, .804, .143, .907, .068), K(e, p, 1, 1.747, 0, .156, .656, .892, .077).rotation.z = .14;
		for (let z of [-.33, .33]) G(e, u_, .915, 1.796, z, .037);
	} else for (let j = -1; j <= 1; j++) K(e, l_, 1.38 + j * .253, 1.45, 0, .238, .125, .869, .03);
	fl(e, u_, 1.79, 1.016, -.48, .18, .186, .074), pl(e, o_, [1.79, 1.022, -.48], [1.924, 1.506, -.48], .109), pl(e, u_, [1.912, 1.46, -.48], [1.924, 1.51, -.48], .12), K(e, u_, 2.175, 1.008, .672, .87, .074, .908, .036), K(e, i_, 2.175, 1.05, .672, .801, .036, .826);
}
// Peças que se mexem (cada uma vira uma malha só; ficam fora do casco "assado").
function mmChalanaLive(t, e) {
	let L = {}, g = (name, x, y, z) => {
		let q = al(t, x, y, z);
		return q.name = name, q;
	};
	// venezianas das janelas (fecham na chuva): dobradiça na lateral de cada janela
	L.shutters = [];
	for (let x of [-2.55, -1.55]) for (let s of [-1, 1]) {
		let q = g("chalana-shutter", x + .5 * s, 2.65, .68);
		K(q, 2133675, -.245 * s, 0, 0, .47, 1.0, .04, .02);
		for (let j = 0; j < 6; j++) K(q, 1066599, -.245 * s, -.4 + j * .16, .025, .4, .04, .02);
		yl(q), q.rotation.y = s * 1.6, q.userData.side = s, L.shutters.push(q);
	}
	// cortininhas (dentro, no alto da janela)
	L.curtains = [];
	for (let x of [-2.55, -1.55]) {
		let q = g("chalana-curtain", x, 3.1, .58);
		for (let j = 0; j < 4; j++) G(q, j % 2 ? 16773837 : 16092341, -.33 + j * .22, -.12, 0, .13, .22, .03, 8);
		yl(q), L.curtains.push(q);
	}
	// lampião da porta
	L.lamp = g("chalana-lamp", ...mmChPts.lamp);
	fl(L.lamp, i_, 0, .14, 0, .05, .1, .06, 8), G(L.lamp, 16773017, 0, 0, 0, .09, .13, .09, 10), fl(L.lamp, i_, 0, -.13, 0, .08, .06, .04, 8), yl(L.lamp);
	// sino
	L.bell = g("chalana-bell", ...mmChPts.bell);
	pl(L.bell, i_, [0, .5, 0], [0, .18, 0], .012), fl(L.bell, u_, 0, 0, 0, .06, .15, .22, 12), G(L.bell, u_, 0, .1, 0, .07, .06, .07, 10), G(L.bell, i_, 0, -.13, 0, .03, .03, .03, 6), yl(L.bell);
	// âncora da popa (fica pendurada; desce ao chegar no ponto)
	L.anchor = g("chalana-anchor", -4.62, .9, .7);
	pl(L.anchor, i_, [0, .34, 0], [0, -.3, 0], .035), pl(L.anchor, i_, [-.16, .2, 0], [.16, .2, 0], .03), hl(L.anchor, i_, [[-.24, -.1, 0], [-.18, -.3, 0], [0, -.38, 0], [.18, -.3, 0], [.24, -.1, 0]], .035, 8), ml(L.anchor, i_, 0, .4, 0, .06, .02), yl(L.anchor);
	// roupinhas no varal
	L.clothes = [];
	[[-3.15, 16092341, "shirt"], [-2.55, 1540003, "sock"], [-2.05, 16766011, "shirt"], [-1.5, 15417121, "sock"]].forEach(([x, col, k]) => {
		let q = g("chalana-clothes", x, 4.95, -.95);
		k === "shirt" ? (K(q, col, 0, -.2, 0, .36, .36, .03, .03), K(q, col, -.22, -.07, 0, .14, .14, .03, .02), K(q, col, .22, -.07, 0, .14, .14, .03, .02)) : (K(q, col, 0, -.14, 0, .1, .28, .03, .02), K(q, col, .05, -.28, 0, .2, .09, .03, .02));
		G(q, 16773837, 0, 0, .02, .03, .03, .03, 6), yl(q), L.clothes.push(q);
	});
	// varas extras (aparecem quando o porta-vara é comprado e a vara equipada)
	L.rods = [mmChPts.rod1, mmChPts.rod2].map(([x, y, z], k) => {
		let q = g("chalana-rod", x, y, z), ink = e.ink?.["rod" + (k + 2)], col = ink?.[0] ?? [1057590, 15417121, 1066599][k + 1];
		pl(q, i_, [0, -.1, 0], [0, .3, 0], .03), pl(q, col, [0, .3, 0], [0, 1.75, 0], .02, .012), K(q, u_, 0, .02, .06, .08, .1, .1, .02);
		for (let j = 1; j < 5; j++) ml(q, s_, 0, .3 + j * .35, 0, .03, .008).rotation.y = V / 2;
		return yl(q), q.rotation.z = k ? .78 : .62, q.visible = (e.rods || 0) > k, q;
	});
	return L;
}
