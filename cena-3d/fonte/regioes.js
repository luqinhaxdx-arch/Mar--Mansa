// ======================================================== as 12 regiões do Mar Aberto, cada uma no seu lugar do mar
// Nomes e ordem do jogo. "agua": cor que tinge o mar e força; "nevoa": bruma fixa do lugar.
// Dentro de monta(o, L): L(ângulo, distância) dá o ponto visto do barco parado no meio da região
// (0 = fundo da vista normal, 90 = direita, 180 = atrás da câmera). O caminho do barco precisa ficar livre.
// O mar é um mapa de verdade: x cresce para o leste, z para o sul. NO_MAR diz onde fica o meio de cada região, e a carta náutica usa os mesmos números.
const RUMO = -.22, MAR = { x: 2090, z: 1160 };
const NO_MAR = [[-400, -760], [470, -730], [1330, -720], [1690, 60], [30, 40], [480, 790], [880, 20], [-400, 770], [-1290, 760], [-1700, 30], [-830, 20], [-1290, -690]];
const REGIOES = [
	{ nome: "Ilhas do Norte", dica: "A prainha e a casa do pescador", monta(o, L) {
		enseada(this, o);
		veleiros(this, [[9.8, 330, 11, 0], [6.6, 480, 10, .5], [-128, 300, 11, 2]]);
	} },
	{ nome: "Enseada das Velas", dica: "Baía cheia de barcos a vela", agua: ["#1b9fb4", .35], monta(o, L) {
		const cores = ["branco", "coral", "amarelo", "azul", "creme"];
		for (const [a, d, rx, rz, h, rot] of [[-38, 260, 62, 22, 16, .5], [-6, 330, 74, 24, 20, 0], [30, 280, 60, 22, 14, -.5]]) { const [x, z] = L(a, d), t = o.terra(x, z, rx, rz, h, { rot, topo: "mato3" }); t.solta(34, (a, b, c) => o.redonda(a, b, c, o.vai(5, 8)), 0, .72); t.solta(5, (a, b, c) => o.casa(a, b, c, 4.6, o.vai(-.3, .3), "branco", o.r() < .5 ? "telha" : "azul"), .45, .7); }
		const [x, z] = L(-14, 262); o.cais(x, z, 26, -1.2), o.cais(x + 22, z + 2, 20, -1.35); for (let i = 0; i < 7; i++) o.casco(x - 12 + i * 8, .1, z + 14 + (i % 3) * 5, 5, i * .7, cores[i % 5]);
		for (const [a, d, rx, rz] of [[92, 300, 50, 26], [165, 330, 70, 30], [-120, 280, 54, 28]]) { const [u, v] = L(a, d), t = o.terra(u, v, rx, rz, 13, { topo: "mato3" }); t.solta(30, (a, b, c) => o.redonda(a, b, c, o.vai(5, 8)), 0, .76); }
		veleiros(this, [[-26, 150, 12, .3, "branco"], [-15, 200, 11, 1, "coral"], [-3, 165, 11, 2.2, "branco"], [8, 215, 12, 3, "amarelo"], [19, 160, 12, 4, "azul"], [33, 190, 11, 5, "branco"], [70, 170, 12, 6, "coral"], [120, 190, 12, 1.4, "branco"], [-160, 170, 12, 2.6, "amarelo"], [-95, 185, 12, 3.7, "branco"]]);
	} },
	{ nome: "Porto do Sol", dica: "Vila colorida subindo o morro", agua: ["#1fa3a0", .2], monta(o, L) {
		const [x, z] = L(-4, 265), t = o.terra(x, z, 78, 40, 19, { topo: "seco", beirada: "areia", perfil: "colina", aneis: 9, lados: 44 }), par = ["branco", "creme", "amarelo", "rosa", "branco", "coral"], tel = ["telha", "telha2", "azul"];
		for (let l = 0; l < 4; l++) for (let i = 0; i < 9 - l; i++) { const a = PI / 2 + (i - (8 - l) / 2) * .215, q = t.ponto(a, .8 - l * .17); o.casa(q[0], q[1], q[2], o.vai(5, 6.2), (PI / 2 - a) * .5, par[floor(o.r() * 6)], tel[floor(o.r() * 3)]); }
		{ const q = t.ponto(1.4, .06); o.caixa(q[0], q[1] - 6, q[2], 7, 18, 7, .1, "branco", 0, .92), o.caixa(q[0], q[1] + 5.5, q[2] + 3.2, 2.2, 3, .5, .1, "luz", 1), o.bola(q[0], q[1] + 12.5, q[2], 4, 4.4, 4, "amarelo", { macia: true, torto: 0, aneis: 7, lados: 14 }), o.cone(q[0], q[1] + 16, q[2], .3, 0, 4, 5, "amarelo"); o.casa(q[0] + 9, q[1] - 1, q[2] + 1, 8, .1, "branco", "telha"); }
		t.solta(24, (a, b, c, g) => sin(g) < .35 && o.palmeira(a, b, c, o.vai(7, 10)), .2, .85);
		const q = L(-9, 222); o.cais(...q, 34, -1.45, 1.6), o.cais(q[0] + 30, q[1] + 4, 28, -1.6, 1.6); for (let i = 0; i < 8; i++) o.casco(q[0] - 14 + i * 9, .1, q[1] - 12 + (i % 2) * 7 + (i > 2 && i < 6 ? 4 : 0), 5.4, i * 1.1, ["azul", "branco", "coral", "amarelo"][i % 4]);
		o.basalto(...L(34, 215), 3, 17, 26), o.basalto(...L(39.5, 236), 3, 26, 30), o.basalto(...L(-41, 225), 3, 20, 28), o.basalto(...L(150, 220), 3.2, 24, 34), o.basalto(...L(-128, 240), 3, 18, 26);
		for (const [a, d, k] of [[88, 290, 18], [-88, 310, 20], [178, 340, 24]]) { const [u, v] = L(a, d), s = o.terra(u, v, 60, 32, k, { topo: "seco", beirada: "areia" }); s.solta(16, (a, b, c) => o.palmeira(a, b, c, o.vai(7, 10)), .2, .85), s.solta(6, (a, b, c) => o.casa(a, b, c, 5.5, o.vai(-.4, .4), par[floor(o.r() * 6)]), .3, .7); }
		veleiros(this, [[20, 260, 11, 0], [62, 200, 11, 2, "amarelo"], [-60, 210, 11, 4]]);
	} },
	{ nome: "Costa Leste", dica: "Paredões com cachoeira", agua: ["#0f7f99", .3], monta(o, L) {
		const mata = (t, n, a = 0, b = .66) => t.solta(n, (x, y, z) => o.r() < .72 ? o.redonda(x, y, z, o.vai(6, 10), ["copa3", "seco", "copa"]) : o.pinheiro(x, y, z, o.vai(8, 13)), a, b);
		let [x, z] = L(-31, 320); mata(o.terra(x, z, 82, 40, 25, { perfil: "plato", rot: .35, lado: "clara", beirada: "pedra", topo: "mato", lados: 46 }), 44);
		[x, z] = L(6, 345); const m = o.terra(x, z, 58, 40, 32, { perfil: "plato", lado: "clara", beirada: "pedra", topo: "mato2", lados: 44 }); mata(m, 36, .1); const q = m.ponto(PI / 2 - .1, .73); o.cachoeira(q[0], q[1] + 1, q[2] + 1.5, 12, q[1] + .6, 0);
		[x, z] = L(38, 320); mata(o.terra(x, z, 74, 36, 21, { perfil: "plato", rot: -.45, lado: "clara", beirada: "pedra", topo: "seco", lados: 46 }), 40);
		o.agulha(...L(21, 230), 7, 20, "clara", "mato"), o.agulha(...L(-11, 215), 5, 13, "clara", "mato"), o.agulha(...L(24.5, 208), 4, 12, "clara", "mato");
		for (const [a, d, rx, h, r] of [[95, 320, 80, 26, 1.4], [150, 340, 80, 26, .5], [-95, 330, 80, 30, -1.4], [-150, 330, 84, 28, -.6]]) { const [u, v] = L(a, d); mata(o.terra(u, v, rx, 36, h, { perfil: "plato", rot: r, lado: "clara", beirada: "pedra" }), 34); }
		for (const [a, d, s] of [[-42, 200, 5], [52, 190, 4.5], [55, 195, 3], [-3, 230, 3.6]]) o.pedra(...L(a, d), s, "clara"); veleiros(this, [[-19, 175, 11, 1]]);
	} },
	{ nome: "Arcos de Coral", dica: "Arcos de pedra rosada", agua: ["#17b3ad", .6], monta(o, L) {
		const A = (a, d, v, h, g, r, k = "coral") => o.arco(...L(a, d), v, h, g, r, k, { faixa: "creme", topo: "mato3", raso: 14, torto: .3 });
		A(-14, 200, 50, 25, 5, .25), A(13, 270, 60, 34, 6.5, -.3, "rosa"), A(33, 185, 34, 17, 3.8, -.7), A(-36, 250, 48, 28, 5.4, .8, "rosa"), A(96, 210, 60, 38, 7, 1.2), A(160, 200, 56, 34, 7, .2, "rosa"), A(-110, 220, 62, 42, 7.5, -1.1), A(-160, 280, 70, 44, 8, -.2);
		for (const [a, d, s, h] of [[2, 190, 6, 22], [-25, 160, 4, 11], [26, 200, 5, 16], [60, 180, 7, 26], [-70, 190, 7, 24], [130, 180, 6, 20], [-135, 170, 6, 18]]) o.agulha(...L(a, d), s, h, "rosa", "mato3", { faixa: "creme", raso: 13 });
		for (const [a, d] of [[-3, 280], [-60, 300], [75, 310], [175, 320]]) { const [x, z] = L(a, d), t = o.terra(x, z, 48, 20, 7, { topo: "areia2", lado: "coral", beirada: "areia", raso: 18 }); t.solta(12, (a, b, c) => o.palmeira(a, b, c, o.vai(7, 11)), 0, .7), t.solta(8, (a, b, c) => o.pedra(a, c, o.vai(1, 2.4), "rosa", { y: b, seca: 1 }), 0, .8); }
		for (let i = 0; i < 40; i++) { const a = o.vai(-180, 180), [x, z] = L(a, o.vai(95, 230)); if (longeDaRota(x, z)) coral(o, x, z, o.vai(2, 4.4)); }
	} },
	{ nome: "Ilhas do Sul", dica: "Areia clara e palmeiras", agua: ["#23c3bd", .75], monta(o, L) {
		const areal = (a, d, rx, rz, h, n, r) => { const [x, z] = L(a, d), t = o.terra(x, z, rx, rz, h, { perfil: "areia", topo: "areia", lado: "areia2", beirada: "areia", rot: r, raso: 30, lados: 36 }); t.solta(n, (a, b, c) => o.palmeira(a, b, c, o.vai(8, 13)), 0, .6), t.solta(n, (a, b, c) => o.arbusto(a, b + .4, c, o.vai(1, 2), o.vai(.8, 1.4), o.vai(1, 2)), 0, .55), t.solta(3, (a, b, c) => o.pedra(a, c, o.vai(.8, 1.7), "clara", { y: b, seca: 1 }), .5, .9); return t; };
		areal(-17, 185, 36, 14, 3.4, 13, .15), areal(20, 205, 42, 15, 4, 15, -.2), areal(1, 330, 64, 18, 5, 20, 0), areal(-52, 220, 40, 16, 4, 12, .7), areal(62, 210, 44, 16, 3.6, 14, -.9), areal(110, 260, 50, 20, 4, 14, 1.2), areal(158, 200, 44, 16, 4, 14, .3), areal(-150, 220, 50, 18, 4, 15, -.4), areal(-98, 230, 44, 18, 4, 13, 1.5);
		for (let i = 0; i < 5; i++) { const [x, z] = L(3.5 + i * 2.2, 188 + (i % 2) * 7); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) o.caixa(x + a * 1.7, -2, z + b * 1.7, .3, 4.4, .3, 0, "madeira2"); o.caixa(x, 2.2, z, 5.4, .3, 5.4, 0, "madeira"), o.caixa(x, 2.5, z, 3.6, 2.4, 3.6, 0, "creme"), o.caixa(x, 3.1, z + 1.82, 1, 1, .1, 0, "luz", 1), o.cone(x, 4.8, z, 3.7, .2, 2.6, 8, "seco"); i < 4 && o.caixa(x + 3.6, 2.2, z + (i % 2 ? -3 : 3), 6.4, .2, 1.1, i % 2 ? .7 : -.7, "madeira"); }
		const [x, z] = L(-9.5, 158); o.casco(x, .1, z, 5, .5, "coral"), o.casco(x + 12, .1, z - 8, 5, 2.2, "azul"); veleiros(this, [[36, 260, 11, 0], [-38, 170, 11, 3, "coral"]]);
	} },
	{ nome: "Baía dos Faróis", dica: "Cinco faróis e um naufrágio", agua: ["#0b7d86", .3], monta(o, L) {
		const F = (a, d, rx, rz, h, alt, c, n = 12) => { const [x, z] = L(a, d), t = o.terra(x, z, rx, rz, h, { topo: "musgo", lado: "pedra2", beirada: "pedra", rot: a * GRAU }); o.farol(x, t.H(0, .02), z, alt, c), o.casa(x + rx * .3, t.H(0, .32), z + 1, 4, .2, "branco", "telha2"), t.solta(n, (u, b, w) => Math.hypot(u - x, w - z) > 7 && o.pinheiro(u, b, w, o.vai(4.5, 8)), .3, .8); };
		F(-19, 225, 28, 15, 8, 28, { b: "azul" }), F(4, 330, 34, 18, 12, 34, { b: "vermelho", faixas: 4 }), F(21, 200, 22, 13, 6, 21, { a: "branco", b: "escuro", faixas: 2, teto: "vermelho" }), F(38, 290, 30, 16, 10, 26, { a: "amarelo", b: "branco" }), F(-46, 300, 32, 18, 12, 30, { a: "branco", b: "pinho" }), F(110, 240, 30, 16, 9, 30, { b: "vermelho" }), F(168, 270, 34, 18, 10, 32, { b: "azul", faixas: 4 }), F(-120, 260, 32, 16, 10, 28, { a: "coral", b: "branco" });
		o.naufragio(...L(-6.5, 172), 34, .35), o.pedra(...L(-13, 168), 4, "pedra2"), o.pedra(...L(-1, 164), 3, "pedra2"), o.pedra(...L(12, 180), 4.2, "pedra2"); for (const [a, d] of [[60, 180], [80, 210], [-75, 190], [-160, 180], [140, 190]]) o.pedra(...L(a, d), 5, "pedra2"), o.pedra(...L(a + 2.5, d + 5), 3, "pedra2");
	} },
	{ nome: "Costa da Bruma", dica: "Torres de pedra na neblina", agua: ["#4b9aa3", .4], nevoa: .56, monta(o, L) {
		for (const [a, d, s, h] of [[-24, 130, 8, 38], [-15, 175, 10, 56], [-7.5, 145, 5.5, 26], [6, 215, 12, 66], [15, 135, 7, 34], [25, 170, 10, 50], [34, 130, 6, 27], [58, 130, 8, 42], [82, 165, 11, 58], [112, 140, 8, 40], [140, 170, 10, 52], [165, 135, 7, 34], [-172, 180, 12, 60], [-145, 135, 7, 36], [-118, 165, 10, 50], [-88, 140, 8, 40], [-60, 150, 9, 47], [-38, 200, 11, 62]]) { const c = o.agulha(...L(a, d + 45), s, h * .72, "pedra", "musgo", { faixa: "pedra2", raso: 10 }); if (h > 32) for (let i = 0; i < 4; i++) (i % 2 ? o.seca : o.pinheiro)(c[0] + o.vai(-.45, .45) * s, c[1] - 1.2, c[2] + o.vai(-.45, .45) * s, o.vai(5, 8)); }
		for (let i = 0; i < 14; i++) { const [x, z] = L(i * 26, 100 + (i % 4) * 14); longeDaRota(x, z) && o.pedra(x, z, o.vai(1.8, 4), "pedra2"); }
	} },
	{ nome: "Fossa das Sombras", dica: "Água funda e cristais acesos", agua: ["#2b3a86", .68], monta(o, L) {
		const grupoP = (a, d, k) => { const [x, z] = L(a, d); for (let i = 0; i < 6; i++) { const b = i * 1.05 + a, q = i ? 9 * k : 0; o.agulha(x + cos(b) * q, z + sin(b) * q, (i ? 3.6 : 7) * k, (i ? o.vai(12, 25) : 44) * k, "preta", "preta2", { fina: true, faixa: "preta2", seca: i > 0, raso: 12 }); } for (let i = 0; i < 5; i++) o.cristal(x + cos(i * 1.3 + 1) * 13 * k, .6, z + sin(i * 1.3 + 1) * 13 * k, o.vai(4, 7) * k), o.pedra(x + cos(i * 1.3 + 1) * 13 * k, z + sin(i * 1.3 + 1) * 13 * k, 3.4 * k, "preta", { y: -.6 }); };
		for (const [a, d, k] of [[-20, 185, 1], [16, 205, 1.25], [-2, 300, 1.5], [36, 180, .85], [-44, 215, 1.2], [70, 190, 1.1], [105, 230, 1.3], [148, 190, 1.1], [-172, 230, 1.4], [-130, 190, 1.1], [-86, 200, 1.2]]) grupoP(a, d, k);
		o.arco(...L(5, 170), 34, 24, 4, .2, "preta", { faixa: "preta2", raso: 10 }); for (const [a, d] of [[1, 165], [9, 170], [-10, 150], [24, 150]]) o.pedra(...L(a, d), 3, "preta"), o.cristal(...L(a, d).flatMap((v, i) => i ? [1.4, v] : v), 4);
	} },
	{ nome: "Passagem das Rochas", dica: "O barco passa por baixo do arco", agua: ["#0c7290", .4], monta(o, L) {
		// paredões dos dois lados da rota e um arco gigante por cima dela
		for (let i = -3; i <= 3; i++) for (const l of [-1, 1]) { const s = i * 56 + (l > 0 ? 20 : 0), d = l > 0 ? 135 + abs(i) * 7 : 138 + 16 * cos(i * 1.7) + (i === 0 ? 26 : 0), h = o.vai(24, 38) * (abs(i) < 2 ? .62 : 1); o.agulha(s, l * d, o.vai(13, 18), h, "clara", "mato", { faixa: "pedra", raso: 10 }); if (o.r() < .75) o.agulha(s + 24, l * (d - 20), o.vai(4, 6), o.vai(11, 22), "clara", "mato", { faixa: "pedra" }); const t = o.terra(s + 10, l * (d + 62), 46, 28, h * (abs(i) < 2 ? .8 : .95), { perfil: "plato", lado: "clara", beirada: "pedra", topo: "mato" }); t.solta(12, (a, b, c) => o.pinheiro(a, b, c, o.vai(8, 13)), 0, .66); }
		o.arco(118, 6, 132, 56, 10, PI / 2, "clara", { faixa: "pedra", topo: "mato", raso: 12, fundo: 1.5 }); o.arco(-12, -150, 46, 25, 5.4, .15, "clara", { faixa: "pedra", topo: "mato" });
		for (const [s, l, k] of [[-30, -62, 4], [34, -72, 5], [60, -58, 3], [-90, -64, 4.5], [130, 72, 5], [-60, 84, 5], [20, 88, 4]]) o.pedra(s, l, k, "clara");
	} },
	{ nome: "Enseada Verde", dica: "Mata fechada e juncos", agua: ["#1f9a78", .55], monta(o, L) {
		const mata = (a, d, rx, rz, h, n, r = 0) => { const [x, z] = L(a, d), t = o.terra(x, z, rx, rz, h, { topo: "viva", lado: "musgo", beirada: "musgo", rot: r, raso: 12 }); t.solta(n, (u, b, w) => o.redonda(u, b, w, o.vai(6, 11), ["copa", "copa2", "copa3", "viva"]), 0, .86); for (let i = 0; i < 16; i++) { const q = t.ponto(i / 16 * 6.283, o.vai(1, 1.1)); o.junco(q[0], q[2], o.vai(2.5, 4.5)); } return t; };
		mata(-26, 190, 38, 20, 8, 36, .5), mata(21, 200, 42, 20, 9, 38, -.35), mata(-3, 270, 60, 26, 15, 56), mata(46, 230, 46, 26, 13, 44, -.9), mata(-55, 230, 50, 26, 14, 46, 1), mata(88, 220, 50, 26, 13, 44, 1.4), mata(135, 200, 44, 24, 10, 44, .8), mata(178, 230, 60, 26, 14, 50), mata(-130, 210, 48, 26, 12, 46, -.8), mata(-92, 240, 46, 26, 13, 40, 1.5);
		for (let i = 0; i < 26; i++) { const [x, z] = L(o.vai(-180, 180), o.vai(85, 150)); if (longeDaRota(x, z)) { o.junco(x, z, o.vai(2.4, 4)); for (let k = 0; k < 5; k++) o.cone(x + o.vai(-5, 5), .12, z + o.vai(-5, 5), o.vai(.7, 1.3), .5, .06, 8, k % 2 ? "copa2" : "viva"); } }
		const [x, z] = L(5, 178); o.cais(x, z - 8, 16, -1.3), o.casco(x - 5, .1, z + 4, 5, 1.8, "madeira");
	} },
	{ nome: "Recifes do Norte", dica: "Pedras baixas e muita espuma", agua: ["#13869c", .35], monta(o, L) {
		let k = 0; for (const [a, d] of [[-28, 120], [-21, 150], [-13, 128], [-5, 165], [4, 130], [12, 155], [20, 122], [29, 145], [42, 130], [65, 140], [90, 130], [118, 145], [142, 125], [168, 140], [-168, 130], [-142, 145], [-115, 130], [-88, 145], [-62, 128], [-44, 150]]) { const [x, z] = L(a, d); k++; if (!longeDaRota(x, z)) continue; for (let i = 0; i < 5; i++) o.pedra(x + o.vai(-11, 11), z + o.vai(-7, 7), o.vai(1.4, i ? 3.6 : 5.6), i % 2 ? "pedra2" : "pedra", { raso: 9, topo: o.r() < .3 ? "musgo" : null }); }
		for (const [a, d, rx, h] of [[-15, 320, 66, 62], [24, 340, 60, 48], [50, 345, 64, 56], [-160, 340, 70, 60], [-80, 340, 60, 50]]) { const [x, z] = L(a, d), t = o.terra(x, z, rx, rx * .55, h, { perfil: "pico", topo: "pedra", lado: "pedra2", beirada: "pedra", neve: .42, aneis: 10, lados: 40 }); t.solta(24, (u, b, w) => b < h * .3 && o.pinheiro(u, b, w, o.vai(6, 10)), .55, .85); }
		for (const [a, d, c] of [[-9, 108, "vermelho"], [15.5, 112, "pinho2"], [150, 105, "vermelho"], [-120, 108, "pinho2"]]) o.boiaMar(...L(a, d), c); const [x, z] = L(7, 215), t = o.terra(x, z, 14, 9, 5, { topo: "pedra", lado: "pedra2", beirada: "pedra2" }); o.farol(x, t.H(0, 0), z, 19, { b: "coral", faixas: 2 });
	} }
];
const longeDaRota = (s, l) => abs(l) > 62;
function coral(o, x, z, s) { const k = ["coral", "rosa", "creme"][floor(o.r() * 3)]; for (let i = 0; i < 5; i++) { const a = i * 1.26 + s, d = s * .3; o.bola(x + cos(a) * d, -.15, z + sin(a) * d, s * .34, s * o.vai(.22, .42), s * .34, k, { macia: true, aneis: 4, lados: 7, torto: .15 }); } o.beira(Array.from({ length: 10 }, (_, i) => [x + cos(i / 10 * 6.283) * s * .7, z + sin(i / 10 * 6.283) * s * .7]), s * 2.2, .5); }

// ---------- montagem: cada região é um grupo que desliza em volta do barco
const rumo = J.grupo(); rumo.rotation.y = RUMO; cena.add(rumo);
const velas = [];
function veleiros(regiao, lista) { for (const [a, d, L, f, k] of lista) velas.push({ regiao, a, d, L, f, k }); }
const naRota = (ang, d) => { // nada fica no caminho do barco: o que cairia na rota vai para o lado, à mesma distância
	const x = sin(ang * GRAU) * d, z = -cos(ang * GRAU) * d, s = cos(RUMO) * x - sin(RUMO) * z, l = sin(RUMO) * x + cos(RUMO) * z, livre = min(d * .8, d > 195 ? 128 : 84);
	return abs(l) >= livre ? [s, l] : [Math.sign(s) * sqrt(d * d - livre * livre), (l < 0 ? -1 : 1) * livre];
};
const feixe = material(`varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,
	`varying vec2 vU; void main(){ float a=(1.-vU.x)*(1.-vU.x)*(1.-smoothstep(.2,1.,abs(vU.y)))*smoothstep(.2,.6,uEscuro)*.62; gl_FragColor=vec4(${hex("#ffe9a8")}*a,a);${FIM}}`, { depthWrite: false, blending: 2 });
const brilho = (cor, forca, folga = .7) => material(`varying vec2 vU; void main(){ vU=uv; vec4 p=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); p.xy+=uv*s; p.z+=min(s*.3,${folga.toFixed(2)}); gl_Position=projectionMatrix*p; }`,
	`varying vec2 vU; void main(){ float d=length(vU), a=max(0.,1.-d); a=(a*a*.5+smoothstep(.16,.0,d)*.8)*${forca}; gl_FragColor=vec4(${hex(cor)}*a,a);${FIM}}`, { depthWrite: false, blending: 2 });
const luzFarol = brilho("#ffe3a6", "smoothstep(.2,.6,uEscuro)"), luzFarolGrande = brilho("#ffe3a6", "smoothstep(.2,.6,uEscuro)", 2), quadrado = geometria([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], [0, 1, 2, 0, 2, 3], { uv: [[-1, -1, 1, -1, 1, 1, -1, 1], 2] });
const geoFeixe = (() => { const p = [], uv = [], id = []; for (const e of [0, 1]) { const b = p.length / 3; for (let i = 0; i <= 8; i++) for (let j = -2; j <= 2; j++) { const x = i / 8 * 95, w = (1.1 + x * .085) * j / 2; p.push(x, e ? w : 0, e ? 0 : w), uv.push(i / 8, j / 2); if (i && j > -2) { const q = b + i * 5 + j + 2; id.push(q - 6, q - 1, q, q - 6, q, q - 5); } } } return geometria(p, id, { uv: [uv, 2] }); })();
// facho volumétrico: um cone de verdade; soma a poeira iluminada ao longo do olhar, então funciona de qualquer ângulo
const geoCone = (() => { const p = [], id = [], L = 12; for (let i = 0; i <= 1; i++) for (let j = 0; j < L; j++) { const a = j / L * 6.2832, w = (.7 + i * 9.6) * 1.06; p.push(i * 105, cos(a) * w, sin(a) * w); } for (let j = 0; j < L; j++) { const k = (j + 1) % L; id.push(j, k, L + j, L + j, k, L + k); j > 1 && id.push(0, j - 1, j, L, L + j, L + j - 1); } return geometria(p, id); })();
const feixeVol = material(`varying vec3 vL,vC,vW; void main(){ vL=position; vC=(inverse(modelMatrix)*vec4(uCam,1.)).xyz; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
	`uniform sampler2D uProf; uniform vec3 uTela; varying vec3 vL,vC,vW; void main(){ float acesa=smoothstep(.2,.6,uEscuro); if(acesa<.01) discard; vec3 d=vL-vC; float T=length(d); d/=T; const float k=.0914;
		// onde o olhar entra e sai do cone
		vec3 o=vC+vec3(7.66,0.,0.); float A=d.y*d.y+d.z*d.z-k*k*d.x*d.x, B2=o.y*d.y+o.z*d.z-k*k*o.x*d.x, C=o.y*o.y+o.z*o.z-k*k*o.x*o.x, D=B2*B2-A*C; float t0=0., t1=T; if(D>0.&&abs(A)>1e-6){ float q=sqrt(D), a=(-B2-q)/A, b=(-B2+q)/A; float lo=min(a,b), hi=max(a,b); if(A>0.) t0=max(0.,lo), t1=min(T,hi); else if(C>0.) t0=max(0.,lo>0.?lo:hi); }
		float z=texture2D(uProf,gl_FragCoord.xy/uTela.xy).w; if(z>.1) t1=min(t1,z*T/max(.1,-(viewMatrix*vec4(vW,1.)).z));
		if(t1<=t0) discard; float s=0., dt=(t1-t0)/14., g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
		for(int i=0;i<14;i++){ vec3 p=vC+d*(t0+(float(i)+g)*dt); if(p.x<0.||p.x>105.) continue; float r=length(p.yz)/(.7+p.x*k), f=1.-p.x/105.; s+=max(0.,1.-r*r)*f*f/(.7+p.x*.13)*(.55+.9*ruido(p.xz*.16+vec2(uT*.5,p.y*.3))); }
		float a=min(.85,s*dt*.17*(1.+1.4*uNevoa+uHora.z*.5))*acesa; gl_FragColor=vec4(${hex("#ffe9b4")}*a,a);${FIM}}`, { depthWrite: false, depthTest: false, blending: 2, side: 1 });
let triangulos = 0; const lampadas = [];
REGIOES.forEach((R, i) => {
	const o = oficina(4711 + i * 379); R.grupo = J.grupo(rumo), R.id = i, [R.mx, R.mz] = NO_MAR[i], R.marcos = []; for (const k of ["terra", "agulha", "casa", "arco", "cais", "naufragio", "cristal"]) { const f = o[k]; o[k] = (...a) => (R.marcos.push([k, ...a]), f(...a)); } // marcos: o que a carta desenha por cima das ilhas
	R.monta(o, naRota);
	if (i % 2 === 0) o.boiaMar(260, -46, i % 4 ? "pinho2" : "vermelho");
	const f = o.fecha(); triangulos += f.triangulos + (R.triangulosM || 0);
	if (pedido.has("medir")) { const q = f.malhas.flatMap((g) => [...g.attributes.position.array]); let perto = 1e9, longe = 0; for (let k = 0; k < q.length; k += 3) if (q[k + 1] > .3) { if (q[k + 1] < 12) perto = min(perto, abs(q[k + 2])); longe = max(longe, abs(q[k])); } console.warn(R.nome, "rota livre até", perto.toFixed(0), "m; comprimento", longe.toFixed(0), "m;", f.triangulos, "triângulos"); }
	// construções, chão simples e plantas simples; o visual completo troca as duas últimas por malha fina e árvores fractais
	R.simples = f.malhas.map((g) => { const m = poe(g, peleIlha, 2.5, R.grupo); m.layers.enable(2), m.layers.enable(3), m.frustumCulled = true; return m; }), R.chao = f.chao, R.plantas = f.plantas, R.emissores = f.emissores, R.farois = o.farois;
	poe(f.praia, pelePraia, 2.4, R.grupo).frustumCulled = true;
	for (const l of o.farois) {
		const g = J.grupo(R.grupo); g.position.set(l.x, l.y, l.z); const b = poe(quadrado, l.vidro ? luzFarolGrande : luzFarol, 4.6, g); b.scale.setScalar(l.h * .42);
		const v = poe(geoFeixe, feixe, 4.5, g); v.frustumCulled = b.frustumCulled = false; const c = poe(geoCone, feixeVol, 4.5, g); lampadas.push({ v, c, g, f: i + l.x * .1 });
	}
	R.cor = linear(V3(), rgb(R.agua?.[0] || "#0b8a91")), R.forca = R.agua?.[1] || 0;
});
for (const v of velas) { const o = oficina(77 + floor(v.f * 10)); o.veleiro(0, 0, v.L, 0, v.k || "branco"); v.m = poe(o.fecha().malhas[0], peleIlha, 2.6, v.regiao.grupo), v.m.layers.enable(2), v.m.layers.enable(3), v.m.frustumCulled = true, [v.x, v.z] = naRota(v.a, v.d), v.s = v.f % 2 < 1 ? 1 : -1; }

// ---------- visual completo de cada região, feito aos poucos: primeiro onde o barco está, depois as vizinhas
function* capricha(R) {
	const nivel = malhaFina(); let fina = null;
	if (nivel) { const g = yield* refina(R.chao, nivel); fina = poe(g, peleFina, 2.5, R.grupo), fina.visible = false, fina.frustumCulled = true, fina.layers.enable(2), fina.layers.enable(3); }
	yield; R.fina && (rumoFora(R.fina)), R.fina = fina, R.nivel = nivel;
	if (!R.bosque && Q.arvores === "fractais") { R.bosque = planta(R.plantas, R.grupo); yield; R.capim = planta(capinzal(R.chao, 40 + R.id, .11), R.grupo); for (const m of [...R.bosque, ...R.capim]) m.visible = false; yield; }
	apoio.sujo = true;
}
const rumoFora = (m) => { m.parent.remove(m), m.geometry.dispose(); };
let obra = null, obraDe = null;
const falta = (R) => !R.modelo && (R.nivel !== malhaFina() && malhaFina() > 0 || Q.arvores === "fractais" && !R.bosque);
const distancia = (R) => Math.hypot(R.mx - viagem.S, R.mz - viagem.L);
function trabalha(prazo) { // prazo em milésimos de segundo; Infinity termina na hora
	const fim = performance.now() + prazo;
	do {
		if (!obra) { const f = REGIOES.filter(falta); if (!f.length) return; const alvo = viagem.etapa !== "pesca" && falta(REGIOES[viagem.alvo]) ? REGIOES[viagem.alvo] : f.sort((a, b) => distancia(a) - distancia(b))[0]; obraDe = alvo, obra = capricha(alvo); if (prazo === Infinity && distancia(alvo) > 430 && viagem.etapa === "pesca") { obra = null; return; } }
		if (obra.next().done) obra = null;
	} while (performance.now() < fim);
}
function refazObra() { obra = null; }

// ======================================================== viagem
const viagem = { S: NO_MAR[0][0], L: NO_MAR[0][1], via: null, feito: 0, pula: 0, mx: 0, mz: 0, resta: 0, vmax: 25, andou: 0, vel: 0, nevoa: 0, etapa: "pesca", t: 0, dur: 0, alvo: 0 };
let regiaoAgora = REGIOES[0];
const PARTIDA = 1.7, CHEGADA = 1.9;
const noMeio = (i) => distancia(REGIOES[i]) < 55, longeDeTudo = () => distancia(regiaoAgora) > 470;
// pelo mapa: o próprio barco navega até lá, em linha reta, desviando das ilhas. Trecho longo: no meio ele entra num banco de neblina e corre pelo mesmo caminho
function viaja(i) {
	const v = viagem; if (v.etapa !== "pesca" || aPe.ligado || bordo.fase || pescaria.e === "puxa" || noMeio(i)) return false;
	const via = tracaCaminho([v.S, v.L], [REGIOES[i].mx, REGIOES[i].mz]), longa = via.total > TRILHO.direto;
	Object.assign(v, { alvo: i, etapa: linhaFora() ? "recolhe" : "navega", t: 0, via, feito: 0, resta: via.total, longa, pula: 0, meio: 6.5, dur: 8 + (longa ? 420 : via.total) / 22 }), pescaria.e = "livre"; return v.apressa = true;
}
const passouDoPonto = (v) => { const f = v.via.P.at(-1), g = rumoDe(f[0] - v.S, f[1] - v.L); return cos(g - bordo.g) < .2; };
function navega(dt) {
	const v = viagem; v.t += dt; if (v.etapa === "recolhe" && v.t > PARTIDA) v.etapa = "navega", v.t = 0; if (v.etapa !== "navega") return;
	acertaAndado(v); const m = v.meio, some = TRILHO.some;
	if (v.longa && v.t > m && v.pula < 1) { // dentro da neblina o barco corre pelo caminho, sem sumir do mapa
		if (!v.pula) v.de = v.feito; v.pula = min(1, max(1e-4, (v.t - m) / some)); const d = entre(v.de, v.via.total - TRILHO.chega, suave(0, 1, v.pula)), p = noCaminho(v.via, d), g = rumoDe(p.ds, p.dl), vira = volteia(g - bordo.g), q = max(8, leme.v);
		v.S = p.s, v.L = p.l, v.feito = d, bordo.g = g, leme.w = 0, [leme.wx, leme.wz] = frente(g).map((k) => k * q), pegada_.length = 0, quer.az += vira, cam.az += vira;
	}
	v.nevoa = v.longa ? suave(m - 2.4, m - .1, v.t) * (1 - suave(m + some + .3, m + some + 3.4, v.t)) : 0;
	const chegou = v.resta < 1.2 || v.resta < 9 && (abs(leme.v) < .7 || passouDoPonto(v)), perdeu = v.t > v.dur * 2 + 30; if (perdeu && !chegou) v.S = REGIOES[v.alvo].mx, v.L = REGIOES[v.alvo].mz; if (chegou || perdeu) v.etapa = "pesca", v.t = 0, v.nevoa = 0, v.via = null;
}
const corDaAgua = V3();
function mexeRegioes(t) {
	{ let R = regiaoAgora, m = distancia(R) - 25; for (const q of REGIOES) { const d = distancia(q); if (d < m) m = d, R = q; } regiaoAgora = R; } // a mais próxima, com uma folga para não ficar trocando na divisa
	{ let soma = 0, f = 0; corDaAgua.set(0, 0, 0); for (const R of REGIOES) { const w = 1 - suave(250, 540, distancia(R)); if (w > 0) soma += w, f += w * R.forca, corDaAgua.addScaledVector(R.cor, w); } if (soma > .001) U.uCorAgua.value.copy(corDaAgua).multiplyScalar(1 / soma); U.uForcaAgua.value = f / max(1, soma); }
	for (const R of REGIOES) { const d = distancia(R); R.grupo.position.set(R.mx - viagem.S, 0, R.mz - viagem.L), R.grupo.visible = d < 1500, R.longe = d > (ultra() ? 640 : 480);
		if (R.modelo) mexeEnseada(R, d);
		const fino = !R.longe && !!R.fina && malhaFina() > 0, mato = !R.longe && !!R.bosque && Q.arvores === "fractais"; R.simples[1].visible = !fino, R.simples[2].visible = !mato; if (R.fina) R.fina.visible = fino; if (R.bosque) for (const m of R.bosque) m.visible = mato; if (R.capim) for (const m of R.capim) m.visible = mato && Q.nivel !== "medio"; }
	U.uVi.value.set(viagem.mx, viagem.andou + bordo.rastro, viagem.mz);
	for (const l of lampadas) l.v.rotation.y = l.c.rotation.y = -t * .55 + l.f, l.c.visible = U.uEscuro.value > .2 && Q.volume === "sim", l.v.visible = U.uEscuro.value > .2 && !l.c.visible;
	for (const v of velas) if (v.regiao.grupo.visible) { const f = t * .012 + v.f; v.m.position.set(v.x + sin(f) * 16 * v.s, .06 * sin(t * .9 + v.f), v.z + cos(f) * 5), v.m.rotation.set(.05 * sin(t * .8 + v.f) + .06, v.s > 0 ? -.2 : PI + .2, .03 * sin(t * .7 + v.f * 2)); }
}
