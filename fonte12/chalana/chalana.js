// ===== Chalana: casa flutuante (barco 3 do jogo) =====
// Modelo próprio, inspirado na casa-barco de referência: casco chato (pontão) com para-choque amarelo,
// cabine comprida branca com janelas largas, terraço no teto com carga, plantas e varal.
// Só o "traço" é o do jogo (formas arredondadas, luz assada, cores chapadas); casco e cores são novos.
// O pescador continua no banquinho em x = 1,38, a porta fica em x = -.25 e a escotilha em x = 2,175,
// assim a caminhada até a porta e o café continuam iguais. Eixo x: proa em +x, popa em -x; a câmera vê o lado +z.
const mmChC = {
	wall: 0xf4efe4, // paredes da cabine
	trim: 0x3b5166, // molduras, grades e postes (azul-ardósia)
	steel: 0xc8d3dc, // corrimãos e escada (inox)
	mus: 0xf2b134, // para-choque e boias (amarelo-mostarda)
	mus2: 0xc98a22,
	glass: 0x23627f,
	deck: 0xd9a066, // assoalho
	plank: 0x9c6a3c,
	inner: 0x9a6a3e, // forro de madeira por dentro
	inner2: 0x7f5532
};
// pontos usados pelo jogo (pets, caixinha, luneta, varas, etc.), no espaço do barco
const mmChPts = {
	pile: [-.62, 3.62, .18], // meio da caixinha de moedas (terraço, acima da porta, perto do pescador)
	spy: [-1.85, 3.62, .45], // onde ele fica com a luneta
	cat: [-2.75, 4.0, .45], // gato no terraço, em cima do caixotinho (na almofada), ao lado das moedas que ele vigia
	perch: [.3, 4.47, .5], // poleiro do papagaio/macaco
	dog: [3.25, 1.05, .3], // cachorro na proa
	ladder: [-4.46, 1.0, 1.12], // pé da escada (popa, por fora)
	smoke: [-3.3, 5.02, -.55], // chaminé
	lamp: [.34, 2.78, .8], // lampião ao lado da porta
	bell: [-3.98, 4.03, .87], // sino (no poste ao lado da escada)
	gull: [-3.45, 4.25, .8], // onde a gaivota pousa (corrimão do terraço)
	rod1: [-5.74, 1.32, 1.0], // porta-vara 1 (grade da popa)
	rod2: [-5.32, 1.32, 1.38], // porta-vara 2 (grade lateral da popa)
	flag: [-5.05, 5.78, -.25] // bandeira (mastro na ponta de trás do terraço)
};
// caixinha no terraço: 15 pilhas de moedas [x, z], na altura do piso do terraço (3,62)
const mmChPile = Array.from({ length: 15 }, (e, t) => [-1.15 + t % 5 * .265, .51 - .33 * Math.floor(t / 5)]);
// pets na Chalana: cada bicho tem o seu lugar
const mmChPet = (e) => e === "dog" ? mmChPts.dog : e === "cat" ? mmChPts.cat : mmChPts.perch;
// janela de desenho do barco (em unidades do barco): começa em x0 e tem largura w (o Farol usa -4,5 e 9)
const mmChWin = [-6.95, 11.65];
function mmChDeckY(x) {
	return 1 + Math.max(0, x - 2.4) ** 2 * .065;
}
// contorno do casco num nível t (0 = fundo, 1 = convés); out afasta o contorno para fora (para-choque)
function mmChRing(t, out = 0) {
	let xs = -5.95 + (1 - t) * .2 - out, w = 1.5 - (1 - t) ** 1.5 * .14 + out, xb = 2.9 + 1.3 * t ** .8 + out, rc = .42, x1 = 1.7, h = [[xs, 0], [xs, (w - rc) * .5]];
	for (let k = 0; k <= 4; k++) {
		let a = k / 4 * Math.PI / 2;
		h.push([xs + rc - rc * Math.cos(a), w - rc + rc * Math.sin(a)]);
	}
	h.push([-1.4, w], [x1, w]);
	for (let k = 1; k <= 10; k++) {
		let a = k / 10 * Math.PI / 2;
		h.push([x1 + (xb - x1) * Math.sin(a), w * Math.cos(a) ** .75]);
	}
	return [...h, ...h.slice(1, -1).reverse().map(([x, z]) => [x, -z])].map(([x, z]) => [x, -.3 + (mmChDeckY(x) + .3) * t, z]);
}
function mmChalana(e, t, n) {
	let [r, i, a, o, s] = n, c = p_[t.roof || 0], C = mmChC, T = C.trim, Wc = C.wall, L = mmChRing(0).length, PI = Math.PI;
	let band = (t0, t1, col) => {
		let A = mmChRing(t0), B = mmChRing(t1), f = [];
		for (let j = 0; j < L; j++) {
			let q = (j + 1) % L;
			f.push([j, j + L, q], [q, j + L, q + L]);
		}
		gl(e, col, [...A, ...B], f);
	};
	// ---------- casco chato (pontão) ----------
	band(0, .14, s), band(.14, .28, s), band(.28, .34, o), band(.34, .6, r), band(.6, .84, r), band(.84, .89, a), band(.89, 1, i);
	{
		let R = mmChRing(1), f = [];
		for (let j = 0; j < L; j++) f.push([0, j + 1, (j + 1) % L + 1]);
		gl(e, C.deck, [[-.3, 1, 0], ...R], f);
	}
	for (let z = -1.25; z <= 1.26; z += .25) {
		let az = Math.abs(z), ca = Math.min(1, (az / 1.5) ** (1 / .75)), xe = 1.7 + 2.5 * Math.sin(Math.acos(ca)) - .06, x0 = -5.95 + (az > 1.08 ? .42 - Math.sqrt(Math.max(0, .42 ** 2 - (az - 1.08) ** 2)) : 0) + .06, xm = Math.min(2.4, xe);
		K(e, C.plank, (x0 + xm) / 2, 1.006, z, xm - x0, .012, .02);
		xe > 2.4 && pl(e, C.plank, [2.4, 1.006, z], [xe, mmChDeckY(xe) + .006, z], .01, .01, 4);
	}
	// para-choque amarelo em volta do convés
	{
		let R = mmChRing(.985, .07);
		hl(e, C.mus, [...R, R[0], R[1]], .078, 170);
	}
	// boias amarelas penduradas (como na referência)
	for (let x of [-2.9, -2.52, .12, .5]) {
		fl(e, C.mus, x, .6, 1.6, .12, .12, .34, 12), G(e, C.mus, x, .77, 1.6, .12, .06, .12, 10), G(e, C.mus, x, .43, 1.6, .12, .06, .12, 10), fl(e, C.mus2, x, .6, 1.6, .126, .126, .05, 12);
		pl(e, 15261120, [x, .83, 1.6], [x, 1.0, 1.55], .012);
	}
	// plaquinha com o nome
	K(e, C.mus2, -4.4, .6, 1.49, 1.0, .22, .04, .05), K(e, 16769450, -4.4, .6, 1.505, .92, .15, .03, .04);
	for (let j = 0; j < 7; j++) K(e, T, -4.73 + j * .11, .6, 1.52, .06, .08, .012);
	// ---------- cabine ----------
	K(e, 12881242, -2.175, 1.03, -.3, 5.5, .05, 1.9); // piso
	K(e, Wc, -2.175, 2.22, -1.26, 5.55, 2.44, .1); // parede do fundo
	for (let j = 0; j < 22; j++) K(e, j % 2 ? C.inner : C.inner2, -4.8 + j * .253, 2.22, -1.19, .245, 2.4, .05); // forro de madeira
	for (let x of [-4.86, .51]) K(e, Wc, x, 2.22, -.3, .3, 2.44, 2.0, .14); // pontas arredondadas
	let fw = (x0, x1, y0, y1) => K(e, Wc, (x0 + x1) / 2, (y0 + y1) / 2, .63, x1 - x0, y1 - y0, .12);
	fw(-4.8, -.72, 1.0, 2.25), fw(-4.8, -.72, 2.95, 3.44), fw(-4.8, -3.58, 2.25, 2.95), fw(-2.82, -2.63, 2.25, 2.95), fw(-1.87, -1.68, 2.25, 2.95), fw(-.92, -.72, 2.25, 2.95), fw(-.72, .22, 3.06, 3.44), fw(.22, .45, 1.0, 3.44);
	// rodapé escuro e friso de cima
	K(e, T, -2.76, 1.11, .7, 4.1, .2, .04, .02), K(e, T, .44, 1.11, .7, .44, .2, .04, .02), K(e, T, -2.175, 3.39, .7, 5.65, .07, .04, .02);
	// janelas largas (abertas: dá para vê-lo passando lá dentro)
	for (let x of [-3.2, -2.25, -1.3]) {
		for (let y of [2.25, 2.95]) K(e, T, x, y, .71, .86, .08, .06, .03);
		for (let d of [-.4, .4]) K(e, T, x + d, 2.6, .71, .08, .78, .06, .03);
		K(e, T, x, 2.19, .74, .92, .05, .13, .02);
	}
	// ventilador redondo
	ml(e, T, -4.2, 2.62, .7, .19, .035), G(e, 2240831, -4.2, 2.62, .69, .17, .17, .02, 12);
	for (let j = 0; j < 4; j++) K(e, 10664904, -4.2, 2.62, .71, .05, .3, .015, .01).rotation.z = j * PI / 4 + .3;
	G(e, T, -4.2, 2.62, .72, .04, .04, .02, 8);
	// batente da porta e soleira
	K(e, T, -.75, 2.06, .7, .06, 2.0, .05, .02), K(e, T, .25, 2.06, .7, .06, 2.0, .05, .02), K(e, T, -.25, 3.08, .7, 1.06, .06, .05, .02), K(e, C.mus2, -.25, 1.04, .62, .96, .05, .2, .02);
	// janela da ponta da proa
	K(e, T, .67, 2.6, -.3, .05, .72, 1.02, .05), K(e, C.glass, .69, 2.6, -.3, .03, .58, .88, .04), K(e, 12577266, .705, 2.72, -.45, .01, .12, .4, .01).rotation.x = .5;
	// ---------- dentro da cabine ----------
	K(e, 8215100, -.25, 1.5, -.95, 1.3, .9, .5, .03), K(e, 15328472, -.25, 1.97, -.95, 1.36, .06, .56, .02); // armário e tampo
	K(e, 3095109, .05, 2.02, -.92, .5, .05, .4, .02);
	for (let x of [-.08, .18]) ml(e, 5595243, x, 2.05, -.92, .08, .015).rotation.x = PI / 2;
	fl(e, d_, -.08, 2.15, -.92, .11, .13, .18, 12), pl(e, i_, [-.08, 2.24, -.92], [-.08, 2.3, -.92], .02), pl(e, d_, [.04, 2.15, -.92], [.15, 2.23, -.92], .025); // chaleira do café
	K(e, 9069119, -.25, 2.95, -1.02, 1.3, .5, .3, .03);
	for (let x of [-.58, .08]) K(e, 10975823, x, 2.95, -.86, .6, .42, .03, .02), G(e, u_, x + (x < 0 ? .2 : -.2), 2.95, -.84, .03);
	K(e, 12749394, -1.3, 1.86, -.82, 1.0, .06, .56, .02); // mesa
	for (let x of [-1.72, -.88]) pl(e, 9069119, [x, 1.05, -.82], [x, 1.83, -.82], .035);
	fl(e, 15262162, -1.3, 1.94, -.78, .26, .17, .1, 14); // fruteira: maçã, laranja, banana e pera
	G(e, d_, -1.42, 2.04, -.78, .1), G(e, 16751150, -1.2, 2.03, -.74, .09);
	for (let j = 0; j < 3; j++) G(e, 16769357, -1.34 + j * .05, 2.08 + j * .015, -.7, .045, .14, .045, 8).rotation.z = 1.2 - j * .25;
	G(e, 10212426, -1.13, 2.06, -.84, .07, .095, .07, 10);
	for (let y of [2.35, 2.85]) K(e, 9069119, -2.25, y, -1.02, 1.1, .05, .3, .02); // estante
	for (let j = 0; j < 4; j++) fl(e, [2788492, d_, C.mus, 7049018][j], -2.62 + j * .25, 2.48, -1.0, .07, .08, .2, 10);
	for (let j = 0; j < 6; j++) K(e, [3890058, 11879471, 4882250, 14263094, 6966412, 3108723][j], -2.65 + j * .12, 2.99 - (j % 3) * .015, -1.0, .09, .24 - (j % 3) * .03, .2, .01);
	K(e, 7031343, -1.3, 2.75, -1.14, .6, .4, .03, .02), K(e, 12575724, -1.3, 2.75, -1.12, .52, .32, .02), G(e, 15895592, -1.3, 2.75, -1.1, .14, .07, .02, 10); // quadro de peixe
	pl(e, i_, [-1.75, 3.42, -.4], [-1.75, 3.15, -.4], .012), fl(e, C.mus, -1.75, 3.1, -.4, .06, .16, .12, 12), G(e, 16773040, -1.75, 3.03, -.4, .06); // luminária
	K(e, 11879471, -2.1, 1.06, -.3, 2.6, .02, .7, .02); // tapete
	// sofazinho atrás da janela da popa, com almofadas e um abajur
	K(e, 3108723, -3.2, 1.32, -.95, 1.3, .36, .55, .06), K(e, 3108723, -3.2, 1.78, -1.12, 1.3, .6, .18, .07);
	for (let x of [-3.83, -2.57]) K(e, 2318167, x, 1.5, -.95, .14, .44, .58, .05);
	K(e, 4882250, -3.48, 1.55, -.95, .5, .12, .46, .05), K(e, 4882250, -2.92, 1.55, -.95, .5, .12, .46, .05);
	K(e, 16761932, -3.55, 1.76, -1.0, .3, .28, .1, .05).rotation.z = .15, K(e, 15255121, -2.85, 1.76, -1.0, .3, .28, .1, .05).rotation.z = -.12;
	pl(e, 9069119, [-4.25, 1.05, -.95], [-4.25, 1.9, -.95], .025), fl(e, 16773837, -4.25, 2.0, -.95, .08, .16, .2, 12); // abajur
	K(e, 7031343, -3.2, 2.75, -1.14, .5, .34, .03, .02), K(e, 6735416, -3.2, 2.75, -1.12, .42, .26, .02); // quadrinho
	pl(e, i_, [-3.6, 3.42, -.4], [-3.6, 3.15, -.4], .012), fl(e, C.mus, -3.6, 3.1, -.4, .06, .16, .12, 12), G(e, 16773040, -3.6, 3.03, -.4, .06); // luminária 2
	// ---------- teto e terraço ----------
	K(e, c, -2.163, 3.5, -.3, 5.875, .16, 2.34, .07); // borda do teto (cor do teto escolhida)
	K(e, T, -2.163, 3.405, -.3, 5.675, .04, 2.16), K(e, C.deck, -2.163, 3.59, -.3, 5.695, .03, 2.18, .015);
	for (let j = 0; j < 9; j++) K(e, C.plank, -2.163, 3.607, -1.3 + j * .25, 5.655, .008, .018);
	let post = (x, z) => pl(e, T, [x, 3.6, z], [x, 4.22, z], .026), rail = (x0, z0, x1, z1) => {
		pl(e, T, [x0, 4.22, z0], [x1, 4.22, z1], .032), pl(e, T, [x0, 3.93, z0], [x1, 3.93, z1], .018);
	};
	for (let x = -4.1; x < .6; x += .48) post(x, .8);
	post(.72, .8);
	for (let z = .32; z > -1.45; z -= .43) post(.72, z), post(-5.05, z);
	for (let x = -4.81; x < .7; x += .48) post(x, -1.4);
	rail(-4.1, .8, .72, .8), rail(.72, .8, .72, -1.4), rail(.72, -1.4, -5.05, -1.4), rail(-5.05, -1.4, -5.05, .32);
	for (let [x, z] of [[.72, .8], [.72, -1.4], [-5.05, -1.4]]) G(e, T, x, 4.22, z, .045);
	// escada por fora, na popa
	for (let x of [-4.62, -4.3]) pl(e, C.steel, [x, 1.0, .96], [x, 3.62, .96], .028), hl(e, C.steel, [[x, 3.6, .96], [x, 4.05, .96], [x, 4.2, .88], [x, 4.08, .78], [x, 3.62, .76]], .028, 12);
	for (let y = 1.3; y < 3.5; y += .3) pl(e, C.steel, [-4.62, y, .96], [-4.3, y, .96], .022);
	for (let y of [1.6, 3.0]) for (let x of [-4.62, -4.3]) pl(e, C.steel, [x, y, .96], [x, y, .69], .018);
	// barris, caixotes e baú (como a carga no teto da referência)
	for (let z of [-1.05, -.6]) {
		fl(e, 9067058, -4.65, 3.92, z, .2, .2, .6, 14), G(e, 7029798, -4.65, 4.22, z, .19, .02, .19, 12);
		for (let y of [3.72, 4.12]) fl(e, T, -4.65, y, z, .207, .207, .04, 14);
	}
	K(e, 12158546, -4.05, 3.83, -1.05, .5, .44, .5, .03), K(e, 12158546, -4.08, 4.24, -1.02, .38, .38, .38, .03);
	for (let [y, w] of [[3.83, .51], [4.24, .39]]) K(e, 9067058, -4.06, y, -1.04, w + .01, .06, w + .01, .01);
	// mais um caixote e um rolo de corda (o terraço ficou maior)
	K(e, 12158546, -1.45, 3.8, -1.12, .42, .38, .4, .03), K(e, 9067058, -1.45, 3.8, -1.12, .43, .05, .41, .01);
	ml(e, 15261120, -2.0, 3.66, -1.0, .17, .05).rotation.x = PI / 2, ml(e, 15261120, -2.0, 3.74, -1.0, .11, .045).rotation.x = PI / 2;
	K(e, 8014378, -.55, 3.83, -1.1, .7, .42, .44, .05), K(e, 8014378, -.55, 4.06, -1.1, .7, .12, .44, .06);
	for (let x of [-.8, -.3]) K(e, C.mus, x, 3.92, -1.1, .07, .58, .46, .02);
	K(e, C.mus, -.55, 3.9, -.87, .1, .12, .03, .02);
	// arvorezinha no vaso (como a da referência)
	fl(e, T, .15, 3.78, -.85, .26, .2, .36, 14), G(e, 6966058, .15, 3.96, -.85, .24, .03, .24, 12);
	hl(e, 8014378, [[.15, 3.92, -.85], [.05, 4.25, -.85], [.22, 4.55, -.85], [.12, 4.9, -.85]], .05, 10);
	for (let [x, y, sx] of [[.05, 4.5, .55], [.28, 4.72, .44], [.1, 4.98, .34]]) G(e, 6735416, x, y, -.85, sx, .1, sx * .8, 14), G(e, 8247360, x - .05, y + .05, -.78, sx * .8, .07, sx * .6, 12);
	// chaminé (cano fino) e varal
	pl(e, 2832960, [-3.3, 3.6, -.55], [-3.3, 4.78, -.55], .08), ml(e, C.mus, -3.3, 4.4, -.55, .085, .018).rotation.x = PI / 2;
	for (let j = 0; j < 3; j++) pl(e, 2832960, [-3.3 + .07 * Math.cos(j * 2.1), 4.76, -.55 + .07 * Math.sin(j * 2.1)], [-3.3 + .1 * Math.cos(j * 2.1), 4.92, -.55 + .1 * Math.sin(j * 2.1)], .012);
	fl(e, 2832960, -3.3, 4.94, -.55, .16, .17, .04, 14), G(e, 2832960, -3.3, 4.96, -.55, .12, .04, .12, 10); // chapeuzinho da chaminé
	for (let x of [-3.55, -1.95]) pl(e, 9067058, [x, 3.6, -1.32], [x, 4.66, -1.32], .03);
	pl(e, 15261120, [-3.55, 4.6, -1.32], [-1.95, 4.6, -1.32], .01);
	// almofada do gato, poleiro, holofote e mastro da bandeira
	K(e, 12158546, -2.75, 3.79, .45, .56, .34, .44, .03), K(e, 9067058, -2.75, 3.79, .45, .57, .05, .45, .01); // caixotinho
	fl(e, C.mus, -2.75, 3.97, .45, .3, .32, .07, 16), G(e, 16761932, -2.75, 4.01, .45, .27, .04, .27, 12);
	pl(e, 9067058, [.3, 3.6, .5], [.3, 4.47, .5], .03), pl(e, 9067058, [.3, 4.47, .25], [.3, 4.47, .75], .025), fl(e, C.mus, .3, 4.5, .75, .05, .04, .06, 8);
	pl(e, T, [.5, 3.6, -.55], [.5, 3.86, -.55], .04), K(e, T, .52, 3.95, -.55, .3, .2, .22, .05), G(e, 16773040, .68, 3.95, -.55, .03, .09, .09, 10);
	pl(e, i_, [-5.05, 3.6, -.25], [-5.05, 5.95, -.25], .036), G(e, u_, -5.05, 5.98, -.25, .065);
	// braço do sino e suporte do lampião
	pl(e, T, [-4.1, 4.18, .8], [-3.98, 4.18, .87], .018), pl(e, T, [.34, 2.96, .69], [.34, 2.96, .8], .02);
	// ---------- popa: grade, porta-varas e carga ----------
	for (let [x, z] of [[-5.82, -1.0], [-5.82, -.35], [-5.82, .35], [-5.82, 1.0], [-5.4, 1.38]]) pl(e, T, [x, 1.0, z], [x, 1.62, z], .026);
	hl(e, C.steel, [[-5.82, 1.62, -1.25], [-5.82, 1.62, .6], [-5.82, 1.62, .95], [-5.68, 1.62, 1.3], [-5.4, 1.62, 1.38], [-5.15, 1.62, 1.4]], .032, 24);
	for (let [x, y, z] of [mmChPts.rod1, mmChPts.rod2]) {
		let px = x < -5.55 ? -5.82 : -5.4;
		fl(e, T, x, y, z, .055, .045, .34, 10), ml(e, C.mus, x, y + .15, z, .058, .014).rotation.x = PI / 2;
		for (let dy of [-.1, .1]) K(e, T, (x + px) / 2, y + dy, z, x - px + .02, .05, .06, .01);
	}
	K(e, 12158546, -5.42, 1.24, -.88, .44, .44, .44, .03), K(e, 9067058, -5.42, 1.24, -.88, .45, .06, .45, .01);
	fl(e, 3989386, -5.42, 1.29, -.3, .17, .17, .54, 12);
	for (let y of [1.12, 1.46]) fl(e, T, -5.42, y, -.3, .175, .175, .035, 12);
	// ---------- proa: corrimão de inox, cunho e corda ----------
	for (let sg of [-1, 1]) {
		let q = [[2.3, 1.6, sg * 1.38], [3.3, 1.68, sg * 1.08], [3.9, 1.8, sg * .6], [4.12, 1.83, 0]];
		hl(e, C.steel, q, .036, 16);
		for (let [x, y, z] of q.slice(0, 3)) pl(e, T, [x, mmChDeckY(x), z], [x, y, z], .026);
	}
	pl(e, T, [4.12, mmChDeckY(4.12), 0], [4.12, 1.83, 0], .026);
	ml(e, 15261120, 3.35, mmChDeckY(3.35) + .04, -.55, .15, .045).rotation.x = PI / 2, ml(e, 15261120, 3.35, mmChDeckY(3.35) + .1, -.55, .1, .04).rotation.x = PI / 2;
	K(e, T, 3.6, mmChDeckY(3.6) + .05, .65, .26, .06, .08, .02);
	// banquinho (personalizável, igual ao Farol), cabide da vara e base da escotilha
	let f = t.bench || 0, p = [l_, 1090457, 14168882, 3225955][f];
	if (fl(e, o_, 1.38, 1.19, 0, .143, .21, .415), fl(e, u_, 1.38, 1.036, 0, .335, .34, .085), K(e, i_, 1.38, 1.352, 0, .786, .13, .889, .053), f) {
		K(e, s_, 1.38, 1.408, 0, .81, .076, .91, .038), K(e, p, 1.38, 1.486, 0, .804, .143, .907, .068), K(e, p, 1, 1.747, 0, .156, .656, .892, .077).rotation.z = .14;
		for (let z of [-.33, .33]) G(e, u_, .915, 1.796, z, .037);
	} else for (let j = -1; j <= 1; j++) K(e, l_, 1.38 + j * .253, 1.45, 0, .238, .125, .869, .03);
	fl(e, u_, 1.79, 1.016, -.48, .18, .186, .074), pl(e, o_, [1.79, 1.022, -.48], [1.924, 1.506, -.48], .109), pl(e, u_, [1.912, 1.46, -.48], [1.924, 1.51, -.48], .12), K(e, u_, 2.175, 1.008, .672, .87, .074, .908, .036), K(e, i_, 2.175, 1.05, .672, .801, .036, .826);
}
// Porta da Chalana: abre para dentro, girando na dobradiça (a do Farol corre de lado).
// O jogo chama door.mmHinge(N) com N de 0 (fechada) a 1 (aberta).
function mmChDoor(t, e) {
	let n = al(t, -.72, 1.064, .64);
	n.name = "cabin-door", K(n, 11892286, .47, .99, 0, .92, 1.98, .08, .03);
	for (let j = -1; j <= 1; j++) K(n, 13208142, .47 + j * .29, .66, .045, .25, 1.1, .02, .01);
	K(n, mmChC.trim, .47, 1.55, .05, .46, .52, .03, .07), K(n, mmChC.glass, .47, 1.55, .062, .36, .42, .03, .06), K(n, 12577266, .4, 1.62, .08, .05, .2, .01, .01).rotation.z = .5;
	G(n, u_, .82, .95, .07, .045), K(n, u_, .82, .95, .05, .05, .16, .03, .02), yl(n);
	n.mmHinge = (N) => {
		n.rotation.y = 1.75 * N;
	};
	let r = al(t, 2.175, 1.075, .254);
	r.name = "hold-hatch", K(r, c_, 0, 0, .408, .797, .065, .81, .027);
	for (let x of [-.25, 0, .25]) K(r, l_, x, .04, .413, .233, .025, .769);
	return K(r, i_, 0, .083, .69, .229, .068, .054), yl(r), {
		door: n,
		lid: r
	};
}
// Peças que se mexem (cada uma vira uma malha só; ficam fora do casco "assado").
function mmChalanaLive(t, e) {
	let L = {}, g = (name, x, y, z) => {
		let q = al(t, x, y, z);
		return q.name = name, q;
	};
	// persianas de enrolar (descem na chuva): scale.y vai de .08 (enrolada) a 1 (fechada)
	L.blinds = [];
	for (let x of [-3.2, -2.25, -1.3]) {
		let q = g("chalana-blind", x, 2.92, .67);
		K(q, 16769450, 0, -.33, 0, .74, .66, .02, .01);
		for (let j = 0; j < 5; j++) K(q, 15255121, 0, -.06 - j * .13, .012, .74, .03, .01);
		yl(q), q.scale.y = .08, L.blinds.push(q);
		let rr = g("chalana-blind-roll", x, 2.92, .67);
		fl(rr, 15255121, 0, 0, 0, .04, .04, .78, 10).rotation.z = Math.PI / 2, yl(rr);
	}
	// cortininhas (dentro, nos lados da janela)
	L.curtains = [];
	for (let x of [-3.2, -2.25, -1.3]) for (let s of [-1, 1]) {
		let q = g("chalana-curtain", x + .3 * s, 2.92, .5);
		G(q, s < 0 ? 16092341 : 16773837, 0, -.3, 0, .1, .32, .03, 8), yl(q), L.curtains.push(q);
	}
	// lampião ao lado da porta
	L.lamp = g("chalana-lamp", ...mmChPts.lamp);
	{
		// armação escura + vidro apagado + vidro aceso (o jogo troca um pelo outro)
		let fr = al(L.lamp), off = al(L.lamp), on = al(L.lamp);
		fl(fr, i_, 0, .14, 0, .05, .1, .06, 8), fl(fr, i_, 0, -.13, 0, .08, .06, .04, 8), pl(fr, i_, [0, .17, 0], [0, .17, -.12], .015), yl(fr);
		G(off, 12436385, 0, 0, 0, .09, .13, .09, 10), G(off, 7300660, 0, -.03, .02, .025, .04, .025, 6), yl(off);
		G(on, 16775351, 0, 0, 0, .095, .135, .095, 10), G(on, 16777215, 0, -.02, .03, .04, .06, .04, 8), yl(on);
		on.visible = !1, L.lampOff = off, L.lampOn = on;
	}
	// sino
	L.bell = g("chalana-bell", ...mmChPts.bell);
	pl(L.bell, i_, [0, .15, 0], [0, .08, 0], .012), fl(L.bell, u_, 0, -.04, 0, .05, .12, .18, 12), G(L.bell, u_, 0, .05, 0, .06, .05, .06, 10), G(L.bell, i_, 0, -.15, 0, .03, .03, .03, 6), yl(L.bell);
	// âncora no costado da popa (desce ao chegar no ponto)
	L.anchor = g("chalana-anchor", -5.35, .64, 1.62);
	pl(L.anchor, 9677748, [0, .3, 0], [0, -.3, 0], .035), pl(L.anchor, 9677748, [-.16, .18, 0], [.16, .18, 0], .03), hl(L.anchor, 9677748, [[-.24, -.1, 0], [-.18, -.3, 0], [0, -.38, 0], [.18, -.3, 0], [.24, -.1, 0]], .035, 8), ml(L.anchor, 9677748, 0, .36, 0, .06, .02), yl(L.anchor);
	// corrente (do convés até a âncora: estica quando ela desce) e respingos na água
	L.chain = g("chalana-chain", -5.35, 1.0, 1.62);
	fl(L.chain, 3816772, 0, -.5, 0, .026, .026, 1, 6);
	for (let j = 0; j < 9; j++) K(L.chain, 10133674, 0, -.055 - j * .11, 0, j % 2 ? .03 : .085, .085, j % 2 ? .085 : .03, .01);
	yl(L.chain), L.chain.scale.y = .001, L.chain.visible = !1;
	L.splash = g("chalana-splash", -5.35, .3, 1.62), L.drops = [];
	for (let j = 0; j < 7; j++) {
		let q = al(L.splash);
		G(q, j % 3 ? 15201279 : 16777215, 0, 0, 0, .05, .07, .05, 6), yl(q), L.drops.push(q);
	}
	L.ring = al(L.splash), ml(L.ring, 15201279, 0, 0, 0, .2, .025).rotation.x = Math.PI / 2, yl(L.ring), L.splash.visible = !1;
	// roupinhas no varal
	L.clothes = [];
	[[-3.3, 16092341, "shirt"], [-2.85, 1540003, "sock"], [-2.5, 16766011, "shirt"], [-2.12, 15417121, "sock"]].forEach(([x, col, k]) => {
		let q = g("chalana-clothes", x, 4.6, -1.32);
		k === "shirt" ? (K(q, col, 0, -.2, 0, .34, .34, .03, .03), K(q, col, -.2, -.07, 0, .13, .13, .03, .02), K(q, col, .2, -.07, 0, .13, .13, .03, .02)) : (K(q, col, 0, -.14, 0, .1, .26, .03, .02), K(q, col, .05, -.27, 0, .19, .09, .03, .02));
		G(q, 16773837, 0, 0, .02, .03, .03, .03, 6), yl(q), L.clothes.push(q);
	});
	// vasinhos na beira do terraço (balançam com o vento)
	L.pots = [];
	[[-3.75, 16725568], [-2.25, 16766011], [-1.55, 16092341]].forEach(([x, col]) => {
		let q = g("chalana-pot", x, 3.62, .62);
		fl(q, 11879471, 0, .1, 0, .12, .09, .2, 12), G(q, 4882250, 0, .25, 0, .14, .1, .14, 10);
		for (let j = 0; j < 3; j++) G(q, col, -.08 + j * .08, .33 + (j % 2) * .04, .04, .05, .05, .04, 8);
		yl(q), L.pots.push(q);
	});
	// varas extras (aparecem quando o porta-vara é comprado e a vara equipada)
	L.rods = [mmChPts.rod1, mmChPts.rod2].map(([x, y, z], k) => {
		let q = g("chalana-rod", x, y, z), [c0, c1, c2] = mmChRodCols(e.rodSt?.[k] ?? 0);
		pl(q, c2, [0, -.15, 0], [0, .3, 0], .03), pl(q, c0, [0, .3, 0], [0, 1.75, 0], .02, .012), K(q, c1, 0, .02, .06, .08, .1, .1, .02), G(q, c1, 0, .04, .1, .045);
		for (let j = 1; j < 5; j++) ml(q, s_, 0, .3 + j * .35, 0, .03, .008).rotation.y = Math.PI / 2;
		return yl(q), q.rotation.set(k ? .3 : -.12, 0, k ? .72 : .48), q.visible = (e.rods || 0) > k, q;
	});
	return L;
}
// ===== Chalana: bônus, compra e varas extras =====
const mmChK = { val: 1.75, cap: 2.5, price: 1e5, need: 1500, amz: 30, rods: [6e4, 12e4] };
// espécies da Amazônia já pescadas (requisito da Chalana)
function mmChAmzN(b) {
	return Object.keys(b?.known || {}).filter((k) => globalThis.mmSpecies?.[k]?.amazon).length;
}
// estilos de vara (os mesmos da vara principal: Tradicional, Bambu, Coral, Estelar) e quais o jogador tem
function mmChRodCols(i) {
	return [[x_, D_, M_], [16764523, 7361323, 12546599], [16725346, A_, 11674180], [5172986, 9970428, 4072303]][i] || [x_, D_, M_];
}
function mmChRodOwned(b) {
	return [0, 1, 2, 3].filter((i) => !i || b?.unlocked?.includes("rod-" + i));
}
// Sorteia um peixe para uma vara extra, do mesmo jeito que o jogo sorteia o da vara principal
// (mesmo lugar, mesma hora e clima, mesmas raridades e o bônus da fisgada perfeita), mas com sorte própria.
// Fica de fora só a Relíquia (peixe único), que continua sendo da vara do pescador.
function mmRodPick(G, grade, salt) {
	let bk = G.book, tn = bk.turns, rt = u(bk.paths, tn), noRoute = rt === null, now = G.t, sd = (G.seed ^ salt) >>> 0, rnd = se(sd, tn), pos = G.p.dist, wx = F(G.origin + now * 1e3), eq = G.equipment?.(now) || [0, 0, 0, 0, 0];
	let pick = (rk, x) => n(rt) ? me(rk, wx, pos, x, rt) : noRoute ? de(G.seed, rk, wx, pos, now, x) : pe(G.seed, tn, rk, d(wx, pos), pos, now, x, rt, ee);
	let rk = re(rnd(), !1, !1, c(rt) === 136), N = pick(rk, rnd()), kgR = rnd() ** 1.6, vr = ie(rnd()), bo = he(grade, eq[2] || 0) / 100, ce = bo + ((eq[6] || 0) & 2 ? .35 : 0);
	if (ce && N) {
		let q = se(sd ^ 351890115, tn), a = q(), b = q(), x = q(), o = q(), lo = f[0].chance + f[1].chance, hi = f[2].chance + f[3].chance + f[4].chance;
		if (N.rank < 2 && a * lo < hi * ce) {
			let w = b * hi;
			for (let k = 2; k <= 4; k++) if (w -= f[k].chance, w < 0) {
				let z = pick(k, x);
				z?.rank === k && (N = z);
				break;
			}
		}
		!vr && o * .9868 < .0132 * bo && (vr = ie(q() * .0132));
	}
	if (!N || N.id === 136) N = G.p.fish && p[G.p.fish.id] && G.p.fish.id !== 136 ? p[G.p.fish.id] : p[0];
	return { id: N.id, kg: Math.round((N.lo + (N.hi - N.lo) * kgR) * 1e3) / 1e3, variant: vr, escaped: !1 };
}
// Registra a captura de uma vara extra igual ao land() do jogo: espécie, variante, recorde, total,
// histórico e baú. Não mexe em lendas, combo, turno nem no plano da vara principal.
function mmRodLand(G, k, fish, grade, at) {
	let bk = G.book, c0 = Math.round(G.origin + 1e3 * at), id = fish.id, kg = fish.kg, vr = fish.variant;
	let fresh = !bk.known[id], kn = bk.known[id] ??= { at: c0, best: kg, first: kg, firstVariant: vr, count: 0, forms: {} }, nf = !kn.forms[vr] && !fresh, fm = kn.forms[vr] ??= { at: c0, best: kg, first: kg, count: 0 };
	for (let x of [kn, fm]) x.count++, x.best = Math.max(x.best, kg);
	let h = {
		...fish,
		at: c0,
		dist: G.p.dist,
		grade,
		fresh,
		newForm: nf,
		item: dg(bk, (G.seed ^ Math.imul(bk.total + 7, 2246822507) ^ Math.imul(k + 1, 3266489909)) >>> 0, G.boxBoost?.(at)),
		mmRod: k + 1
	};
	bk.total++, bk.history.unshift(h), bk.history.length > 50 && bk.history.pop(), G.onCatch(h, 99);
	return h;
}
// ---------- estado das varas extras (só na memória; o que é salvo é a captura) ----------
const mmRods = { list: [], last: -1, hit: null, hitK: -1 };
globalThis.mmRodsState = mmRods;
const mmRodT = { cast: 1.6, bite: 3, reel: 1.9, gap: 4 };
// média de segundos entre peixes de UMA vara extra: metade do ritmo da vara principal
function mmRodCycle(P) {
	return 2 * 3600 / Math.max(1, mmFishH(P));
}
function mmRodWait(P) {
	return Math.max(8, mmRodCycle(P) * (.55 + .9 * Math.random()) - mmRodT.cast - mmRodT.reel - 1.5);
}
function mmRodsOn(G) {
	let P = globalThis.mmCoins?.S;
	return P && P.ch && P.active && G.book.gear?.chalana ? Math.min(2, P.rods || 0) : 0;
}
// pode pescar agora? (barco parado, linha principal na água, sem tubarão pegando a linha)
function mmRodFishing(G, s) {
	let ph = s?.phase, sl = G.book.sharkLine;
	return !G.paused && (ph === "wait" || ph === "bite" || ph === "reel" || ph === "cast" && s.f > .6) && !(sl && G.t < sl.back + 2);
}
function mmRodSet(r, ph, at, dur) {
	r.ph = ph, r.at = at, r.dur = dur;
}
// chamado no fim de cada tick do jogo (inclusive quando a aba volta depois de um tempo fora)
globalThis.mmRodsTick = (G, s) => {
	let P = globalThis.mmCoins?.S, n = P ? mmRodsOn(G) : 0, now = G.t, R = mmRods;
	R.hit && !R.hit.hidden && performance.now() - (R.drawAt || 0) > 400 && (R.hit.hidden = !0);
	let dt = R.last < 0 ? 0 : now - R.last;
	R.last = now;
	if (!(dt >= 0) || dt > 2e5) dt = 0;
	if (!n) {
		R.list.length = 0;
		return;
	}
	while (R.list.length < n) {
		let k = R.list.length;
		R.list.push({ k, ph: "up", at: now, dur: 0, left: mmRodWait(P) * (.35 + .3 * k), drop: Math.random() * 6.28, fish: null, grade: 2 });
	}
	R.list.length = n;
	let on = mmRodFishing(G, s);
	// voltou de um tempo fora (aba escondida, celular bloqueado): conta as capturas sem animação
	if (dt > 30) {
		let budget = Math.min(dt, 86400) * .97;
		for (let r of R.list) {
			let b = budget, guard = 0;
			if (r.ph === "bite" || r.ph === "reel") r.fish && mmRodLand(G, r.k, r.fish, 2, now), r.fish = null, r.left = mmRodWait(P), b -= 2;
			while (b > 0 && guard++ < 600) {
				if (b < r.left) {
					r.left -= b;
					break;
				}
				b -= r.left + mmRodT.cast + mmRodT.reel + 1.5;
				mmRodLand(G, r.k, mmRodPick(G, 2, Math.imul(G.book.total + 11, 2654435761) ^ (r.k + 1) * 40503), 2, now);
				r.left = mmRodWait(P);
			}
			mmRodSet(r, on ? "wait" : "up", now, 0);
		}
		return;
	}
	for (let r of R.list) {
		let el = now - r.at;
		switch (r.ph) {
			case "up":
				r.left -= dt, on && mmRodSet(r, "cast", now, mmRodT.cast);
				break;
			case "cast":
				r.left -= dt, on ? el >= r.dur && mmRodSet(r, "wait", now, 0) : mmRodSet(r, "up", now, 0);
				break;
			case "wait":
				if (r.left -= dt, !on) {
					mmRodSet(r, "up", now, 0);
					break;
				}
				if (r.left <= 0) {
					// mordidas com pelo menos 4 s de distância entre si e da vara principal
					let ab = G.p.atBite, other = R.list.find((o) => o !== r && (o.ph === "bite" || o.ph === "reel" && now - o.at < 1));
					if (Math.abs(now - ab) < mmRodT.gap || now > ab && now < G.p.end + 1 || other) {
						r.left = mmRodT.gap * .5;
						break;
					}
					r.fish = mmRodPick(G, 2, Math.imul(G.book.total + 3, 2654435761) ^ (r.k + 1) * 97 ^ Math.floor(now * 10)), r.tap = !1, mmRodSet(r, "bite", now, mmRodT.bite), globalThis.mmHaptic?.(1);
				}
				break;
			case "bite":
				if (r.tap || el >= r.dur || !on) {
					let g = r.tap ? 4 : 2;
					// a fisgada perfeita melhora o peixe do mesmo jeito que na vara principal
					r.tap && (r.fish = mmRodPick(G, 4, Math.imul(G.book.total + 3, 2654435761) ^ (r.k + 1) * 97 ^ Math.floor(r.at * 10))), r.grade = g;
					on ? mmRodSet(r, "reel", now, mmRodT.reel) : (mmRodLand(G, r.k, r.fish, g, now), r.fish = null, r.left = mmRodWait(P), mmRodSet(r, "up", now, 0));
				}
				break;
			case "reel":
				el >= r.dur && (mmRodLand(G, r.k, r.fish, r.grade, now), r.fish = null, r.left = mmRodWait(P), mmRodSet(r, on ? "cast" : "up", now, mmRodT.cast));
				break;
		}
	}
};
// toque no "!" de uma vara extra
function mmRodStrike(k) {
	let r = mmRods.list[k];
	if (!r || r.ph !== "bite" || r.tap) return !1;
	return r.tap = !0, globalThis.mmHaptic?.(2), !0;
}
globalThis.mmRodStrike = mmRodStrike;
// ---------- 3D: vara vergando ----------
const mmRodTipL = il(0, 1.75, 0), mmRodBasketL = il(-5.42, 1.55, -.88);
globalThis.mmRodsPose = (a, I) => {
	let L = a.mmCL, t = I.t;
	if (!L?.rods) return;
	mmChLive(a, I);
	for (let r of L.rods) {
		let k = L.rods.indexOf(r), s = mmRods.list[k], el = s ? t - s.at : 0, b = 0;
		s?.ph === "bite" ? b = .1 + .16 * Math.abs(H(el * V * 3 / 1.9)) : s?.ph === "reel" ? b = .3 * (1 - W((el / s.dur - .25) * 1.5)) : s?.ph === "wait" || s?.ph === "cast" ? b = .015 * H(t * 1.3 + k * 2) : 0;
		r.rotation.set(k ? .3 : -.12, 0, (k ? .72 : .48) + b), r.updateWorldMatrix(!0, !1);
		s && (s.tipW = r.localToWorld(mmRodTipL.clone()));
	}
	a.boat.updateWorldMatrix(!0, !1), mmRods.basketW = a.boat.localToWorld(mmRodBasketL.clone());
};
// ---------- 2D: linha, boia, peixe e o "!" (a mesma animação da vara do pescador) ----------
function mmRodHitEl(canvas) {
	let h = mmRods.hit;
	if (h?.isConnected) return h;
	let host = document.getElementById("mmCoinHit")?.parentElement || canvas.parentElement;
	if (!host) return null;
	h = mmRods.hit = document.createElement("button"), h.id = "mmRodHit", h.type = "button", h.hidden = !0, h.setAttribute("aria-label", "Fisgar o peixe da vara extra"), h.innerHTML = "<b>!</b>", host.append(h);
	let go = (e) => {
		e.stopPropagation(), e.preventDefault(), mmRodStrike(mmRods.hitK) && (h.hidden = !0);
	};
	return h.addEventListener("pointerdown", go), h.addEventListener("click", (e) => e.stopPropagation()), h;
}
globalThis.mmRodsDraw = (e, I, m, ge, proj) => {
	let list = mmRods.list, hit = mmRods.hit, bit = -1;
	mmRods.drawAt = performance.now();
	if (!I.chalana || !list.length) {
		hit && !hit.hidden && (hit.hidden = !0);
		return;
	}
	let bob = globalThis.mmBob, bw = mmRods.basketW ? proj(mmRods.basketW) : null, t = I.t;
	for (let r of list) {
		if (r.ph === "up" || !r.tipW) continue;
		let tip = proj(r.tipW), el = t - r.at, ph = r.ph, f = ph === "wait" ? 0 : nl(el / r.dur), F = Object.create(I);
		F.castX = (tip[0] - I.X) / I.u - (1.05 + .45 * r.k), F.phase = ph, F.f = f, F.elapsed = ph === "wait" ? el : 0, F.dropPhase = r.drop, F.retract = 0, F.sharkLine = null, F.landing = null, F.depart = !1;
		F.cast = ph === "cast" ? W((f - .18) * 1.82) : ph === "reel" ? 1 - W((f - .26) * 1.6) : 1;
		F.tug = ph === "bite" ? -Math.abs(H(el / 1.9 * V * 3)) * .62 : ph === "reel" ? H(V * f) * .66 : 0;
		bw && (F.basketX = bw[0], F.basketY = bw[1]);
		let dr = (ph === "bite" || ph === "reel") && r.fish ? pf(r.fish.id, f, t, ph, r.fish.variant, !1, r.fish.kg) : null;
		$_(e, F, m, ge, { x: tip[0], y: tip[1] }, dr);
		if (ph === "bite") {
			bit = r.k;
			let [bx, by] = globalThis.mmBob || tip, s = I.u, R0 = s * .36 * (1 + .12 * Math.abs(H(el * 7))), y0 = by - s * 1.45;
			e.save(), e.globalAlpha = W(el * 6) * (r.tap ? 0 : 1), e.beginPath(), e.arc(bx, y0, R0, 0, tl), e.fillStyle = "#ffd84a", e.fill(), e.lineWidth = Math.max(1, s * .07), e.strokeStyle = "#7a3d12", e.stroke();
			e.beginPath(), e.moveTo(bx - s * .1, y0 + R0 * .85), e.lineTo(bx, y0 + R0 * 1.45), e.lineTo(bx + s * .1, y0 + R0 * .85), e.fill();
			e.fillStyle = "#5a2508", e.font = "900 " + Math.round(R0 * 1.45) + "px Nunito, sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText("!", bx, y0 + R0 * .06), e.restore();
			r.hitXY = [bx, y0 + s * .6];
		}
	}
	globalThis.mmBob = bob;
	let h = mmRodHitEl(e.canvas);
	if (!h) return;
	if (bit < 0 || list[bit].tap) {
		h.hidden || (h.hidden = !0);
		return;
	}
	let c = e.canvas, k = c.clientWidth / (c.width || 1), [x, y] = list[bit].hitXY, w = Math.max(56, I.u * 2.6 * k), hh = Math.max(56, I.u * 3.4 * k);
	mmRods.hitK = bit, h.style.cssText = "left:" + Math.round(x * k - w / 2) + "px;top:" + Math.round(y * k - hh * .55) + "px;width:" + Math.round(w) + "px;height:" + Math.round(hh) + "px", h.hidden = !1;
};
// ---------- loja: aba Barcos ----------
function mmBuyCh(P, B) {
	if (P.chalana || (B.total || 0) < mmChK.need || mmChAmzN(B) < mmChK.amz || P.coins < mmChK.price) return !1;
	return P.coins -= mmChK.price, P.chalana = !0, !0;
}
function mmBuyRod(P, B) {
	let n = P.rods || 0;
	if (!P.chalana || n >= 2 || P.coins < mmChK.rods[n]) return !1;
	P.coins -= mmChK.rods[n], P.rods = n + 1, P.rodSt ??= [0, 0];
	return P.ch && (B.gear.rods = P.rods, B.gear.rodSt = [...P.rodSt]), !0;
}
// troca a cor (estilo) de uma vara extra entre as que o jogador já tem (os baús dão novas)
function mmRodInk(P, B, k) {
	let own = mmChRodOwned(B), st = P.rodSt ??= [0, 0], cur = st[k] ?? 0;
	st[k] = own[(own.indexOf(cur) + 1) % own.length] ?? 0, P.ch && P.rods && (B.gear.rodSt = [...st]);
}
function mmRodsHTML(P, B, St, fmt) {
	let n = P.rods || 0, own = mmChRodOwned(B), names = ng.rod, row = (k) => k < n ? `<button type="button" class="mmBuy mmRodInk" data-rodink="${k}" ${own.length > 1 ? "" : "disabled"} title="${own.length > 1 ? "Trocar a cor da vara" : "Novas cores de vara vêm nos baús"}">Vara extra ${k + 1}: ${names[P.rodSt?.[k] ?? 0]}</button>` : k === n ? `<button type="button" class="mmBuy" data-rods="${k + 1}" ${P.coins >= mmChK.rods[k] ? "" : "disabled"}>Porta-vara ${k ? "II" : "I"} ${St}${fmt(mmChK.rods[k])}</button>` : "";
	return `<div class="mmFoot chRods"><span class="mmNeed ok">Varas extras: ${n} de 2${n && own.length < 2 ? " · cores novas vêm nos baús" : ""}</span>${row(0)}${row(1)}</div>`;
}
function mmFleetHTML(P, B, caught, St, fmt) {
	let cur = P.active ? P.ch ? 2 : 1 : 0, pend = P.pending == null ? null : P.pending === 2 ? 2 : P.pending ? 1 : 0, amz = mmChAmzN(B);
	let card = (k) => {
		let name = ["Clássico", "Farol", "Chalana"][k], own = k === 0 || (k === 1 ? P.farol : P.chalana), use = cur === k, sch = pend === k, price = k === 1 ? nd : mmChK.price, need, can = !0;
		let desc = ["Convés aberto e caixa térmica", "Cabine, banco de pesca e porão interno", "Casa flutuante com terraço, cozinha e porta-varas"][k], sp = [["×1", "×1", "1 pet"], ["×1,3", "×1,5", "2 pets"], ["×1,6", "×1,75", "3 pets"]][k];
		if (own) need = `<span class="mmNeed ok">${use ? "Em uso" : "Disponível"}</span>`;
		else if (k === 1) {
			let ok = caught >= 100;
			can = ok && P.coins >= nd, need = `<span class="mmNeed ${ok ? "ok" : ""}">${ok ? "✓ 100 capturas" : caught + " / 100 capturas"}</span>`;
		} else {
			let a = caught >= mmChK.need, b = amz >= mmChK.amz;
			can = a && b && P.coins >= mmChK.price, need = `<span class="mmNeed ${a ? "ok" : ""}">${a ? "✓ " : ""}${fmt(Math.min(caught, mmChK.need))} / ${fmt(mmChK.need)} capturas</span><span class="mmNeed ${b ? "ok" : ""}">${b ? "✓ " : ""}${Math.min(amz, mmChK.amz)} / ${mmChK.amz} espécies da Amazônia</span>`;
		}
		let btn = own ? `<button class="mmBuy" data-ship="${k}" ${sch || use && pend == null ? "disabled" : ""}>${sch ? "Troca agendada" : use ? pend == null ? "Equipado" : "Cancelar troca" : "Usar barco"}</button>` : `<button class="mmBuy" data-ship="${k}" ${can ? "" : "disabled"}>Comprar ${St}${fmt(price)}</button>`;
		let extra = k === 1 ? "<p>Inclui quatro bancos e quatro cores de teto.</p>" : k === 2 ? "<p>Porta-varas na popa: até 2 varas extras que pescam sozinhas, na metade do ritmo da sua vara. Toque no “!” para uma fisgada perfeita.</p>" + (P.chalana ? mmRodsHTML(P, B, St, fmt) : "") : "";
		return `<article class="shipChoice"><canvas width="740" height="438" data-k="${k}" aria-label="Prévia do barco ${name}"></canvas><div><h3>${name}</h3><p>${desc}</p><div class="shipSpecs"><span>Velocidade ${sp[0]}</span><span>Visitas ${sp[1]}</span><span>${sp[2]}</span><span>${fmt(mmCapFor(P, P.upg.caixa, k > 0, k === 2))} moedas</span></div>${extra}<div class="mmFoot">${need}${btn}</div></div></article>`;
	};
	return `<div class="shipList">${[2, 1, 0].map(card).join("")}</div><p class="mmLead shipNote">${P.pending == null ? "As trocas são gratuitas. Ao trocar para um barco menor, as moedas que não cabem na caixinha vão para sua carteira." : "A troca será feita quando o barco estiver parado e a linha livre."}</p>`;
}

// Cartão da captura na Chalana: o barco é alto e o cartão no centro cobriria o terraço (pets e moedas).
// mmChRoofX = ponta direita do terraço em pixels do canvas do jogo (null fora da Chalana).
function mmCardX(a, b, own) {
	let x = globalThis.mmChRoofX;
	return own || x == null ? a / 2 : Math.max(a / 2, Math.min(x + 214 * b, a - 216 * b));
}
function mmCardShift(cv, game) {
	let x = globalThis.mmChRoofX, m = 0;
	if (x != null && game.width) {
		let k = game.clientWidth / game.width, l = parseFloat(cv.style.left) || 0, half = (parseFloat(cv.style.width) || cv.clientWidth) * 207 / 560;
		m = Math.max(0, Math.min(game.offsetLeft + x * k + half + 6, innerWidth - half - 6) - l);
	}
	let s = m ? m.toFixed(1) + "px" : "";
	cv.style.marginLeft !== s && (cv.style.marginLeft = s);
}

// ===== Chalana: rotina do pescador na viagem (janelas da cabine ou luneta no terraço) e lanches =====
// Só desenho: lê o tempo da viagem e mexe no boneco. Nada aqui muda tempo de pesca, mordida, viagem ou moedas.
const mmChP0 = [-.25, 1.64, -.436], mmChWalkV = 1.15, mmChClimbV = .85, mmChTurn = .55;
function mmChHash(a, b = 0) {
	let x = (Math.floor((a || 0) * 997) ^ Math.imul(b + 1, 668265261)) | 0;
	x = Math.imul(x ^ x >>> 15, 739982445), x = Math.imul(x ^ x >>> 12, 695872825), x ^= x >>> 15;
	return (x >>> 0) / 4294967296;
}
// monta a linha do tempo: passos {to, climb, back, face} (andar/subir) ou {hold, look, sweep, spy, lean} (parado)
function mmChTrack(steps, p0 = mmChP0, h0 = Math.PI / 2) {
	let S = [], t = 0, p = p0, odo = 0, hy = 0, wrap = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI)), H = h0;
	for (let s of steps) {
		let g = { t0: t, a: p, b: p, odo, hy, kind: "hold", look: s.look, sweep: s.sweep || 0, spy: s.spy || 0, lean: s.lean || 0, care: s.care || 0, lamp: s.lamp || 0 }, h;
		if (s.hold != null) g.t1 = t + s.hold, h = s.look;
		else {
			let dx = s.to[0] - p[0], dz = s.to[2] - p[2], len = s.climb ? Math.abs(s.to[1] - p[1]) : Math.hypot(dx, dz);
			Object.assign(g, { b: s.to, len, kind: s.climb ? "climb" : "walk", back: !!s.back, t1: t + (s.dur ?? len / (s.climb ? mmChClimbV : mmChWalkV)) });
			h = s.climb ? Math.PI / 2 : s.face ?? Math.atan2(-dz, dx);
			s.climb ? hy += len : odo += (s.back ? -1 : 1) * len, p = s.to;
		}
		g.H = H = H + wrap(h - H), S.push(g), t = g.t1;
	}
	return { S, T: t, p0, h0 };
}
function mmChRaw(K, t) {
	let S = K.S, s = t <= 0 ? null : S.find((e) => t < e.t1);
	if (!s) return { p: K.p0, kind: "hold", odo: t <= 0 ? 0 : S.at(-1).odo, hy: t <= 0 ? 0 : S.at(-1).hy, s: null };
	let f = nl((t - s.t0) / Math.max(1e-6, s.t1 - s.t0)), p = [0, 1, 2].map((i) => s.a[i] + (s.b[i] - s.a[i]) * f);
	return { p, kind: s.kind, f, s, odo: s.odo + (s.kind === "walk" ? (s.back ? -1 : 1) * s.len * f : 0), hy: s.hy + (s.kind === "climb" ? s.len * f : 0) };
}
// pose suavizada (média numa janela curta: cantos arredondados, partidas e paradas macias)
function mmChPose(K, t) {
	let x = 0, y = 0, z = 0, ww = 0, cw = 0, sw = 0, W0 = 0;
	for (let k = -3; k <= 3; k++) {
		let w = 4 - Math.abs(k), q = mmChRaw(K, t + k * .1);
		x += w * q.p[0], y += w * q.p[1], z += w * q.p[2], ww += w * (q.kind === "walk"), cw += w * (q.kind === "climb"), W0 += w;
		q.s?.spy && (sw += w * W(q.f * (q.s.t1 - q.s.t0) / .9) * W((1 - q.f) * (q.s.t1 - q.s.t0) / .9));
	}
	let q = mmChRaw(K, t), th = K.h0, lean = 0, look = 0;
	K.S.forEach((s, i) => {
		let d = s.H - (i ? K.S[i - 1].H : K.h0);
		d && (th += d * W(i ? (t - s.t0) / mmChTurn + .5 : t / mmChTurn));
	});
	if (q.s?.kind === "hold") {
		let d = q.s.t1 - q.s.t0, n = Math.max(1, Math.round(d / 7)), e = W(q.f * d / .8) * W((1 - q.f) * d / .8);
		th += q.s.sweep * Math.sin(2 * Math.PI * n * q.f), lean = q.s.lean * e, look = e;
	}
	// perto da escada a altura não é suavizada: quem dá o ritmo do corpo são os pés (mmChClimbAt)
	// na escada: u = quanto já subiu (na descida, o mesmo movimento ao contrário)
	let cs = q.s?.kind === "climb" ? q.s : null, cl = cs && { u: cs.b[1] > cs.a[1] ? q.hy - cs.hy : cs.len - (q.hy - cs.hy), H: cs.len, base: Math.min(cs.a[1], cs.b[1]) };
	return { x: x / W0, y: cw ? q.p[1] : y / W0, z: z / W0, ww: ww / W0, cw: cw / W0, spy: sw / W0, odo: q.odo, hy: q.hy, cl, th, lean, look, care: q.s?.care ? look : 0, lamp: q.s?.lamp ? look : 0, hold: q.s?.kind === "hold" ? q.s : null };
}
// escada da popa: degraus em 1,3 .. 3,4 (de 0,3 em 0,3). Corpo do pescador 0,557 acima do tornozelo.
// u = quanto o corpo subiu desde o convés (0 .. 2,39). Os pés pisam nos degraus, um de cada vez:
// cada pé sobe dois degraus enquanto o outro segura; o corpo espera o primeiro pé antes de subir.
var mmChRungTop = 1.687 + 2.39;
// partes do pescador: o boneco pode ser remontado (roupa, barco); usa sempre as peças atuais
function mmChRig(R, P) {
	if (!R || R.man !== P.man || R.head !== P.head || R.boat !== P.boat) return P;
	return Object.assign(R, P);
}
function mmChClimbAt(u, H) {
	let s = -.3 + u * (H + .3) / H, b = (s + Math.sqrt(s * s + .0064)) / 2 - .0052 * (1 - u / H),
		lv = (k) => k < 0 ? 0 : .29 + .3 * k, seq = [[-1, 0, 2, 4, 6, 7], [-1, 1, 3, 5, 7]],
		feet = seq.map((L, f) => {
			for (let i = 0; i < L.length - 1; i++) {
				let s0 = -.3 + .3 * (2 * i + f), g = W((s - s0) / .28);
				if (s < s0 + .28 || i === L.length - 2) return { y: lv(L[i]) + (lv(L[i + 1]) - lv(L[i])) * g, back: .09 * Math.sin(Math.PI * nl((s - s0) / .28)), on: L[g > .5 ? i + 1 : i] };
			}
		});
	return { b, feet };
}
// pernas: o mesmo passo do Farol (andar); na escada os pés vão aos degraus (mmChClimbAt, em mmChMan)
function mmChLegs(odo, env, hy, cw) {
	let amp = .41, ph = odo / 1.3, leg = (sd) => {
		let u = ((ph + (sd > 0 ? 0 : .5)) % 1 + 1) % 1;
		if (u < .5) return [amp * (1 - 4 * u), 0];
		u = (u - .5) * 2;
		return [amp * (((-8 * u + 12) * u - 2) * u - 1), Math.sin(Math.PI * u) ** 2];
	}, c0 = -.075, foot = (da, db) => {
		let a = -1.47 + da, c = a + 1.395 + db;
		return .17 + .488 * Math.sin(a) + .083 * Math.sin(c) - .367 * Math.cos(c) + .08 * Math.sin(c0) - .069 * Math.cos(c0) - .045;
	}, e = env * (1 - cw), legs = [-1, 1].map((sd) => {
		let [o, l] = leg(sd);
		return { sd, da: Math.asin(e * o) + .25 * e * l, db: -1.1 * e * l };
	});
	return { legs, j: e * leg(1)[0] / amp, g: (1 - cw) * .813 * (foot(0, 0) - Math.min(...legs.map((q) => foot(q.da, q.db)))) };
}
// janelas da cabine: passa pelas três, para e olha para fora
function mmChCabin(A) {
	let y = 1.687, pts = [[-.55, y, .02], [-1.3, y, -.08], [-2.25, y, -.08], [-3.2, y, -.08], [-.55, y, .02], mmChP0], len = 0, p = mmChP0;
	for (let q of pts) len += Math.hypot(q[0] - p[0], q[2] - p[2]), p = q;
	let free = A - len / mmChWalkV - .8;
	if (free < 2.4) return null;
	let [a, b, c] = [.28, .24, .48].map((k, i) => Math.min([3.5, 3, 6][i], free * k)), L = -Math.PI / 2;
	return mmChTrack([{ hold: .4, look: Math.PI / 2 }, { to: pts[0] }, { to: pts[1] }, { hold: a, look: L, lean: -.06 }, { to: pts[2] }, { hold: b, look: L, sweep: .25 }, { to: pts[3] }, { hold: c, look: L, lean: -.08, sweep: .2 }, { to: pts[4] }, { to: pts[5] }, { hold: .4, look: Math.PI / 2 }]);
}
// luneta: sai pela porta, sobe a escada da popa, olha a paisagem no terraço e volta antes de chegar
function mmChSpy(A, sx, sz) {
	let y = 1.687, Y = 4.29, Yc = mmChRungTop, P = Math.PI / 2, go = [{ hold: .4, look: P }, { to: [-.25, y, .25] }, { to: [-.25, y, 1.12] }, { to: [-4.46, y, 1.2] }, { hold: .35, look: P }, { to: [-4.46, Yc, 1.2], climb: 1 }, { to: [-4.46, Y, .5] }],
		top = sx < -3 ? [] : [{ to: [-4.0, Y, .05] }, { to: [-2.35, Y, .0] }], back = [...top].reverse(),
		trip = (look) => mmChTrack([...go, ...top, { to: [sx, Y, sz] }, { hold: look, look: .08, sweep: .32, spy: 1 }, ...back, { to: [-4.46, Y, .5] }, { hold: .45, look: P }, { to: [-4.46, Yc, 1.2], face: P, back: 1 }, { to: [-4.46, y, 1.2], climb: 1 }, { to: [-.25, y, 1.12] }, { to: [-.25, y, .25] }, { to: mmChP0 }, { hold: .4, look: P }]),
		look = Math.min(18, A - trip(0).T);
	return look >= 4 ? Object.assign(trip(look), { door: 1 }) : null;
}
// escolhe a rotina desta viagem (a mesma do começo ao fim): viagens longas, metade luneta e metade cabine
function mmChTrip(P, dur) {
	let key = P.start + ":" + dur;
	if (mmChTrip.k === key) return mmChTrip.v;
	let A = dur - 1.7, r = mmChHash(P.start, 3), K = dur >= 26 && r < .5 ? mmChSpy(A, -1.9, .32) || mmChSpy(A, -3.55, .22) : null;
	K || !(dur >= 26 || r < .7) || (K = mmChCabin(A));
	return mmChTrip.k = key, mmChTrip.v = K;
}
// lanche (Chalana): quando ele busca comida em vez de café, pode ser maçã, banana ou sanduíche
function mmChSnack(n, R, P) {
	let h = R.apple, k = n.mmCup === h && P ? Math.floor(mmChHash(P.start, 7) * 3) : 0;
	if (!k && !R.sn) return;
	if (!R.sn) {
		let b = al(h), w = al(h);
		hl(b, 16769357, [[-.19, .1, 0], [-.08, -.02, 0], [.07, -.04, 0], [.2, .05, 0]], .05, 8), G(b, 7029798, -.2, .11, 0, .025), G(b, 7029798, .21, .06, 0, .02), yl(b);
		K(w, 14723168, 0, -.05, 0, .28, .05, .22, .015), K(w, 6735416, 0, -.015, 0, .31, .025, .25), K(w, 16766011, .01, .01, 0, .29, .02, .23), K(w, 15893368, -.01, .03, 0, .28, .025, .21), K(w, 14723168, 0, .065, 0, .28, .05, .22, .015), yl(w);
		R.sn = [b, w];
	}
	h.children[0].visible = !k, R.sn[0].visible = k === 1, R.sn[1].visible = k === 2;
}
function mmChScope(s) {
	let q = al(s, -.239, .03, .6), g = al(q);
	g.rotation.x = Math.PI / 2;
	fl(g, u_, 0, .06, 0, .06, .06, .12, 8), fl(g, 5913122, 0, .29, 0, .08, .072, .36, 8), fl(g, u_, 0, .48, 0, .088, .088, .05, 8), fl(g, u_, 0, .65, 0, .1, .088, .3, 8), fl(g, i_, 0, .805, 0, .105, .105, .025, 8);
	return yl(q), q.visible = !1, q;
}
// cuidar das varas extras: de vez em quando, na espera, ele levanta do banco, vai até um porta-vara,
// ajeita a vara e volta a sentar (longe do café, do cochilo e da mordida)
const mmChBench = [1.38, 1.502, .014];
function mmChRodTrack(k) {
	let y = 1.687, at = k ? [-4.8, y, 1.15] : [-5.15, y, 1.08], rod = k ? mmChPts.rod2 : mmChPts.rod1, look = Math.atan2(-(rod[2] - at[2]), rod[0] - at[0]);
	return mmChTrack([{ hold: .5, look: 0 }, { to: [1.38, y, .36], dur: 1.2, face: -.7 }, { to: [1.05, y, 1.1] }, { to: [at[0] + .6, y, 1.12] }, { to: at }, { hold: 3.8, look, care: 1, sweep: .12 },
		{ to: [at[0] + .6, y, 1.12] }, { to: [1.05, y, 1.1] }, { to: [1.38, y, .36] }, { to: mmChBench, dur: 1.2, face: 0 }, { hold: .5, look: 0 }], mmChBench, 0);
}
function mmChCare(t, R) {
	let P = globalThis.mmGame?.p, w = P?.phases?.wait;
	if (!w) return null;
	let key = P.start + ":" + w;
	if (R.careK === key) return R.careV;
	R.careK = key, R.careV = null;
	R.rodObjs ??= R.boat.children.filter((q) => q.name === "chalana-rod");
	let rods = R.rodObjs.filter((q) => q.visible).length;
	if (!rods || mmChHash(P.start, 13) >= .45) return null;
	let k = rods > 1 && mmChHash(P.start, 19) < .5 ? 1 : 0, K = mmChRodTrack(k), T = K.T,
		w0 = t.t - t.elapsed, a = 4 + (18 - (w0 + 4) % 40 + 40) % 40, dp = P.dropPhase, nap = dp < 2.7 ? 34 + dp * 12 : Infinity, cof = dp <= 5.16 && a + 11 <= Math.min(w - 2, nap), s0 = 6 + 8 * mmChHash(P.start, 17);
	cof && s0 + T > a - 1.5 && s0 < a + 11.5 && (s0 = a + 11.5);
	return s0 + T > Math.min(w - 5, nap - 2) ? null : R.careV = Object.assign(K, { s0, rod: R.rodObjs[k] });
}
// antes do controle do pescador: na ida às varas, ele "guarda" a vara principal no suporte como faz para o café
function mmChPre(t, a, R) {
	let el = t.elapsed || 0, J = null;
	if (a === "wait" && !t.sharkLine && !globalThis.mmChStill) for (let K of [mmChCare(t, R), mmChLampJob(t, R)]) K && el > K.s0 && el < K.s0 + K.T && (J = K);
	if (!(R.care = J)) return;
	let tt = el - J.s0;
	return R.careE = .145 * Math.min(W(tt / .8), W((J.T - tt) / .8));
}
function mmChMan(t, n, a, x, R) {
	let P = globalThis.mmGame?.p;
	mmChSnack(n, R, P);
	R.scope && (R.scope.visible = !1);
	if (!P || globalThis.mmChStill) return;
	let K = null, tt = 0;
	if (a === "travel") K = mmChTrip(P, P.phases?.travel || 0), tt = (t.elapsed || 0) - .7;
	else if (a === "wait" && R.care) K = R.care, tt = (t.elapsed || 0) - K.s0;
	if (!K || tt <= 0 || tt >= K.T) return;
	let q = mmChPose(K, tt), o = R.man, s = R.head, L = mmChLegs(q.odo, q.ww, q.hy, q.cw), V3 = R.arms.position.constructor,
		sit = K === R.care, D = sit ? nl((q.y - 1.502) / .185) : 1, ee = sit ? W(R.careE / .145) : 1;
	R.gv || (R.gv = new V3(), R.tv = new V3(), R.scope = mmChScope(s));
	o.visible = !0, R.ex.inside = !1;
	o.position.set(q.x, q.y + L.g * D, q.z), o.rotation.y = q.th, o.rotation.z = o.rotation.z * (1 - D) + D * (-.079 + .048 * L.j - .12 * q.cw + q.lean);
	// escada: o corpo sobe no ritmo dos pés; cada pé vai até o degrau (cinemática inversa da perna)
	let CL = q.cl && mmChClimbAt(q.cl.u, q.cl.H);
	if (CL) {
		o.position.y += q.cl.base + CL.b - (q.cl.base + q.cl.u);
		o.updateMatrixWorld(!0);
		let P = o.parent, l1 = .488, l2 = .3763, zf = o.position.z - .084;
		L.legs.forEach((g) => {
			let f = CL.feet[g.sd > 0 ? 0 : 1], z = (f.y < .29 ? rl(zf, 1.04, f.y / .29) : 1.04) + f.back,
				v = o.worldToLocal(P.localToWorld(R.tv.set(o.position.x, q.cl.base - .557 + f.y, z))), x = v.x, y = v.y - .17,
				d = nl(Math.hypot(x, y), .2, l1 + l2 - 1e-4), A = Math.atan2(y, x) + Math.acos(nl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)),
				C = Math.atan2(y - l1 * Math.sin(A), x - l1 * Math.cos(A)) + 1.3484;
			g.da = A + 1.47, g.db = C - A - 1.395;
		});
	}
	R.legs(D, L.j, L);
	sit ? s.rotation.y = rl(s.rotation.y, 1.51, D) : s.rotation.x -= .25;
	q.hold && !q.spy && !q.care && (s.rotation.y += .3 * q.look * Math.sin(2 * Math.PI * (tt - q.hold.t0) / 3.1));
	let gv = R.gv.set(.21 - .24 * L.j, .108, .493);
	// braços: soltos ao andar; os dois à frente na escada; o outro braço meio baixo com a luneta ou na vara
	R.joint.rotation.z = rl(R.joint.rotation.z, rl(rl(rl(rl(rl(-.54 - .24 * L.j, .9, q.cw), -.3, q.spy), -.8, K.door || sit ? 0 : q.look), -.25, q.care), .12, q.lamp), ee);
	// alvos da mão em coordenadas do corpo (ou da cabeça/da vara), passados para o espaço do braço
	s.updateWorldMatrix(!0, !1), R.arms.updateWorldMatrix(!0, !1);
	let arm = (from, x, y, z) => (from.updateWorldMatrix(!0, !1), R.arms.worldToLocal(from.localToWorld(R.tv.set(x, y, z))));
	if (CL) {
		// mãos nos degraus: seguram um degrau enquanto o corpo sobe e passam para o de cima
		let yb = q.cl.base + CL.b, v = (yb + 1.16 - 1.3) / .3, m = Math.floor(v), hy = Math.min(4.1, 1.33 + .3 * (m + W((v - m - .75) / .25))),
			w = o.parent.worldToLocal(o.localToWorld(R.tv.set(.32, 1.3, .2)));
		w.y = hy, gv.lerp(R.arms.worldToLocal(o.parent.localToWorld(w)), q.cw);
	} else q.cw > .01 && gv.lerp(arm(o, .32, 1.3, .2), q.cw); // pé da escada
	!K.door && !sit && q.look > .01 && gv.lerp(arm(o, .3, .55, .3), q.look); // mão por dentro, abaixo do parapeito
	q.care > .01 && gv.lerp(arm(K.rod, 0, .42 + .07 * Math.sin(2 * Math.PI * (tt - q.hold.t0) / 1.4), 0), q.care); // ajeitando a vara extra
	if (q.lamp > .01) {
		// acendendo o lampião: a mão vai até o vidro; na metade da parada ele acende
		R.lampObj ??= R.boat.getObjectByName("chalana-lamp");
		let hf = (tt - q.hold.t0) / (q.hold.t1 - q.hold.t0);
		R.lampObj && gv.lerp(arm(R.lampObj, .06, -.08 + .04 * Math.sin(2 * Math.PI * hf * 2), .16), q.lamp);
		hf > .5 && (mmChLamp.lit = !0, mmChLamp.dark = 0);
	}
	if (q.spy > .01) R.scope.visible = !0, R.scope.scale.setScalar(Math.max(.01, q.spy)), gv.lerp(arm(s, -.239, -.08, 1.06), q.spy);
	n.coffee = ee, n.turn = 0, n.grip = gv;
	K.door ? R.door.mmHinge?.(W((1.05 - Math.hypot(q.x + .25, q.z - .63)) / .45)) : R.door.mmHinge?.(0);
}

// ===== Chalana: peças vivas (lampião, âncora, fumaça, sino, varal, vasinhos, persianas) e bichos na viagem =====
// Tudo aqui é só visual: não muda mordida, fisgada, puxada, viagem nem moedas.
const mmChLamp = { lit: !1, init: !1, dark: 0, k: 0 }, mmChBellS = { at: -1e9, n: 0 };
// ida até o lampião (sai do banco, acende e volta a sentar)
function mmChLampTrack() {
	let y = 1.687, at = [.8, y, 1.1], lp = mmChPts.lamp, look = Math.atan2(-(lp[2] - at[2]), lp[0] - at[0]);
	return mmChTrack([{ hold: .5, look: 0 }, { to: [1.38, y, .36], dur: 1.2, face: -.7 }, { to: [1.05, y, 1.1] }, { to: at }, { hold: 2.6, look, lamp: 1 },
		{ to: [1.05, y, 1.1] }, { to: [1.38, y, .36] }, { to: mmChBench, dur: 1.2, face: 0 }, { hold: .5, look: 0 }], mmChBench, 0);
}
// quando escurece e o lampião está apagado, ele vai acender no primeiro tempo livre da espera (longe do café, das varas, do cochilo e da mordida)
function mmChLampJob(t, R) {
	let P = globalThis.mmGame?.p, w = P?.phases?.wait;
	if (!w) return null;
	let key = P.start + ":" + w, need = mmChLamp.init && !mmChLamp.lit && (t.weather?.light || 0) > .15;
	// já marcado: só vai se ainda precisar (ou se já saiu do banco)
	if (R.lampK === key) return R.lampV && (need || (t.elapsed || 0) > R.lampV.s0) ? R.lampV : null;
	if (!need || (t.weather?.light || 0) <= .2) return null;
	R.lampK = key, R.lampV = null;
	let K = mmChLampTrack(), T = K.T, el = t.elapsed || 0, w0 = t.t - el, a = 4 + (18 - (w0 + 4) % 40 + 40) % 40, dp = P.dropPhase,
		nap = dp < 2.7 ? 34 + dp * 12 : Infinity, cof = dp <= 5.16 && a + 11 <= Math.min(w - 2, nap), C = mmChCare(t, R), s0 = Math.max(el + .4, 1.2);
	for (let k = 0; k < 3; k++) cof && s0 + T > a - 1.5 && s0 < a + 11.5 && (s0 = a + 11.5), C && s0 + T > C.s0 - .5 && s0 < C.s0 + C.T + .5 && (s0 = C.s0 + C.T + .5);
	return s0 + T > Math.min(w - 4, nap - 2) ? null : R.lampV = Object.assign(K, { s0 });
}
// âncora: 0 = guardada no costado, 1 = no fundo. Desce ao chegar no ponto (depois da viagem) e sobe antes de partir.
function mmChAnchorDown(I) {
	let P = globalThis.mmGame?.p, ph = I.phase, el = I.elapsed || 0, tr = P?.phases?.travel || 0;
	if (ph === "travel") return 0;
	if (ph === "cast") return tr > 0 ? W(el / 1.1) : 1;
	if (ph === "hold") return tr > 0 ? 1 - W((el - (P.phases.hold - 2.3)) / 2) : 1;
	return 1;
}
// som curto de sino (usa o mesmo áudio do jogo: fica mudo se o som estiver desligado)
function mmChBellSfx(n) {
	if (bm?.state !== "running") return;
	let t0 = bm.currentTime;
	for (let k = 0; k < n; k++) for (let [f, g, d] of [[1046, .07, 1.4], [2093, .028, .8], [2865, .02, .5], [5600, .008, .25]]) {
		let o = bm.createOscillator(), a = bm.createGain(), t = t0 + k * .36;
		o.frequency.value = f * (k % 2 ? .994 : 1), a.gain.setValueAtTime(1e-4, t), a.gain.exponentialRampToValueAtTime(g, t + .008), a.gain.exponentialRampToValueAtTime(1e-4, t + d), o.connect(a).connect(xm), o.start(t), o.stop(t + d + .05);
	}
}
// peixe raro ou melhor pescado agora (não conta peixe que escapou nem pesca acumulada fora do jogo)
globalThis.mmChOnCatch = (e, t) => {
	if (!e || e.escaped || !(t < 4.8) || document.hidden || globalThis.mmChStill || performance.now() - (globalThis.mmChOn || -1e9) > 1500) return;
	let r = globalThis.mmSpecies?.[e.id]?.rank ?? 0;
	r >= 2 && (mmChBellS.at = performance.now(), mmChBellS.n = r >= 4 ? 3 : 2, mmChBellSfx(mmChBellS.n));
};
function mmChLive(a, I) {
	if (globalThis.mmChStill) return;
	let L = a.mmCL, t = I.t || 0, dt = nl(t - (L.lt ?? t)), now = performance.now(), w = I.wind || { gust: 0, power: 0 }, We = I.weather || {}, M = mmChLamp, dk = We.light || 0;
	L.lt = t, globalThis.mmChOn = now;
	// lampião: acende quando escurece (ele vai acender; se ficar muito tempo sem poder, acende assim mesmo) e apaga sozinho de manhã
	M.init || (M.init = !0, M.lit = dk > .2, M.k = +M.lit);
	dk < .1 && (M.lit = !1);
	!M.lit && dk > .2 ? (M.dark += dt) > 90 && (M.lit = !0) : M.dark = 0;
	let k0 = M.k;
	M.k += ((M.lit ? 1 : 0) - M.k) * Math.min(1, dt * 2.2);
	let fk = M.k > .02 && M.k < .97 && M.lit && k0 < M.k ? .55 + .45 * Math.abs(Math.sin(now * .031) * Math.sin(now * .017)) : 1;
	L.lampOn.visible = M.k * fk > .45, L.lampOff.visible = !L.lampOn.visible, globalThis.mmChLampK = M.k * fk * (.93 + .07 * Math.sin(t * 13.1) * Math.sin(t * 7.7));
	// âncora e corrente
	let d = mmChAnchorDown(I), A = L.anchor, ay = .64 - 1.95 * d, wl = .3;
	A.position.y = ay, A.rotation.z = d > .02 && d < .98 ? .12 * Math.sin(t * 5.3) * d : .04 * Math.sin(t * 1.2) * (d > .5);
	A.visible = ay + .36 > wl - .02;
	let top = Math.max(ay + .36, wl - .05), len = 1 - top;
	L.chain.visible = len > .03, L.chain.scale.y = Math.max(.001, len);
	// respingo quando a âncora entra (ou sai) da água
	let under = ay < wl - .1;
	L.wasUnder != null && under !== L.wasUnder && dt > 0 && dt < .5 && (L.splAt = t), L.wasUnder = under;
	let sa = t - (L.splAt ?? -9), on = sa >= 0 && sa < .9;
	if (L.splash.visible = on) {
		L.splash.position.y = wl, L.ring.scale.setScalar(.4 + 2.2 * sa), L.ring.visible = sa < .8;
		L.drops.forEach((q, j) => {
			let an = j / L.drops.length * 2 * Math.PI + .4, v = .9 + .35 * (j % 3), r = .12 + v * sa * .55;
			q.position.set(Math.cos(an) * r, (1.9 + .5 * (j % 2)) * sa - 4.2 * sa * sa, Math.sin(an) * r * .6), q.scale.setScalar(Math.max(.01, 1 - sa / .9));
		});
	}
	// roupinhas no varal e vasinhos balançam com o vento
	L.clothes.forEach((q, j) => q.rotation.x = .18 * w.power + .1 * w.gust + (.08 + .22 * w.power) * Math.sin(t * (2.1 + .37 * j) + j * 1.7));
	L.pots.forEach((q, j) => q.rotation.z = (.012 + .03 * w.power) * Math.sin(t * (1.6 + .21 * j) + j * 2.3));
	// chuva forte: as persianas descem; as cortinas balançam
	let rain = Math.max(We.storm || 0, We.shower || 0), bt = W((rain - .3) / .25);
	L.bl = (L.bl ?? bt) + (bt - (L.bl ?? bt)) * Math.min(1, dt * .9);
	L.blinds.forEach((q) => q.scale.y = .08 + .92 * L.bl);
	L.curtains.forEach((q, j) => q.rotation.z = (.03 + .16 * rain) * Math.sin(t * (2.4 + .3 * (j % 3)) + j));
	// sino: balança quando sai peixe raro (o som toca na hora da captura)
	let ba = (now - mmChBellS.at) / 1e3;
	L.bell.rotation.z = ba >= 0 && ba < 4.5 ? .5 * Math.exp(-1.1 * ba) * Math.sin(ba * 8.6) : .02 * Math.sin(t * 1.3) * w.power;
	// fumaça na chaminé enquanto ele usa o fogão da cabine (café ou comida); na viagem a chaminé já solta fumaça
	let ca = I.coffeeAge ?? -1, sk = I.phase === "wait" && ca >= .8 && ca < 8.5 ? 1 : 0;
	L.sk = (L.sk ?? 0) + (sk - (L.sk ?? 0)) * Math.min(1, dt * (sk ? .7 : .35)), globalThis.mmChSmoke = L.sk;
}
// bichos na viagem: o cachorro vai para a ponta da proa (orelhas ao vento) e o gato se espreguiça lá em cima
globalThis.mmChPetPose = (kind, n, I, o) => {
	let P = globalThis.mmGame?.p, D = P?.phases?.travel || 0, el = I.elapsed || 0, t = I.t || 0, go = I.phase === "travel" && D >= 6 && !globalThis.mmChStill;
	if (!n?.root) return;
	if (kind === "dog") {
		let f = go ? W((el - .6) / 1.8) * W((D - el - 1.4) / 1.8) * (1 - o) : 0, h = mmChPts.dog, x = rl(h[0], 3.72, f), mv = f > .03 && f < .97, e = f * (1 - mv * .6);
		f > 0 && (n.root.position.set(x, mmChDeckY(x) + (mv ? .05 * Math.abs(Math.sin(t * 11)) : 0), rl(h[2], .02, f)), n.root.rotation.y = rl(n.root.rotation.y, 1.4, f));
		n.earL && (n.earL.rotation.x = e * (1.05 + .22 * Math.sin(t * 17)), n.earL.rotation.z -= .25 * e);
		n.earR && (n.earR.rotation.x = e * (1.05 + .22 * Math.sin(t * 17 + 1.3)), n.earR.rotation.z += .25 * e);
		n.head && (n.head.rotation.x -= .12 * e);
	} else if (kind === "cat") {
		let st = (a) => {
			let u = (el - a) / 3.2;
			return u > 0 && u < 1 ? W(u / .3) * W((1 - u) / .3) : 0;
		}, s = go ? Math.max(st(1.2), D > 20 ? st(D / 2) : 0) : 0, y = W((s - .5) * 3);
		n.mmBz ??= n.body?.scale.z ?? 1;
		n.root.rotation.x = .12 * s, n.body && (n.body.scale.z = n.mmBz * (1 + .14 * s));
		if (s < .001) return;
		// espreguiçada com bocejo: estica para cima, levanta o focinho e o rabo
		n.root.scale.y *= 1 + .16 * s, n.head && (n.head.rotation.x -= .5 * s), n.tail && (n.tail.rotation.x = -.7 * s);
		n.jaw && (n.jaw.rotation.x = Math.max(n.jaw.rotation.x, .6 * y)), n.mouth && (n.mouth.scale.y = Math.max(n.mouth.scale.y, y), n.mouth.visible = n.mouth.visible || y > .05);
	}
};
