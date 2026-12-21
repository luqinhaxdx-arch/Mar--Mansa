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
	pile: [-.35, 3.62, .45], // caixinha de moedas (terraço, perto do pescador, como no Farol)
	spy: [-1.3, 3.62, .45], // onde ele fica com a luneta
	cat: [-2.45, 3.68, .15], // gato no terraço (na almofada)
	perch: [.3, 4.47, .5], // poleiro do papagaio/macaco
	dog: [3.15, 1.05, .3], // cachorro na proa
	ladder: [-3.46, 1.0, 1.12], // pé da escada (popa, por fora)
	smoke: [-2.1, 5.02, -.55], // chaminé
	lamp: [.34, 2.78, .8], // lampião ao lado da porta
	bell: [-3.0, 4.03, .87], // sino (no poste ao lado da escada)
	rod1: [-4.39, 1.32, 1.0], // porta-vara 1 (grade da popa)
	rod2: [-3.97, 1.32, 1.38], // porta-vara 2 (grade lateral da popa)
	flag: [-3.87, 5.78, -.25] // bandeira (mastro na ponta de trás do terraço)
};
function mmChDeckY(x) {
	return 1 + Math.max(0, x - 2.3) ** 2 * .07;
}
// contorno do casco num nível t (0 = fundo, 1 = convés); out afasta o contorno para fora (para-choque)
function mmChRing(t, out = 0) {
	let xs = -4.6 + (1 - t) * .2 - out, w = 1.5 - (1 - t) ** 1.5 * .14 + out, xb = 2.8 + 1.25 * t ** .8 + out, rc = .42, x1 = 1.6, h = [[xs, 0], [xs, (w - rc) * .5]];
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
		let az = Math.abs(z), ca = Math.min(1, (az / 1.5) ** (1 / .75)), xe = 1.6 + 2.45 * Math.sin(Math.acos(ca)) - .06, x0 = -4.6 + (az > 1.08 ? .42 - Math.sqrt(Math.max(0, .42 ** 2 - (az - 1.08) ** 2)) : 0) + .06, xm = Math.min(2.3, xe);
		K(e, C.plank, (x0 + xm) / 2, 1.006, z, xm - x0, .012, .02);
		xe > 2.3 && pl(e, C.plank, [2.3, 1.006, z], [xe, mmChDeckY(xe) + .006, z], .01, .01, 4);
	}
	// para-choque amarelo em volta do convés
	{
		let R = mmChRing(.985, .07);
		hl(e, C.mus, [...R, R[0], R[1]], .078, 170);
	}
	// boias amarelas penduradas (como na referência)
	for (let x of [-1.6, -1.22, .12, .5]) {
		fl(e, C.mus, x, .6, 1.6, .12, .12, .34, 12), G(e, C.mus, x, .77, 1.6, .12, .06, .12, 10), G(e, C.mus, x, .43, 1.6, .12, .06, .12, 10), fl(e, C.mus2, x, .6, 1.6, .126, .126, .05, 12);
		pl(e, 15261120, [x, .83, 1.6], [x, 1.0, 1.55], .012);
	}
	// plaquinha com o nome
	K(e, C.mus2, -3.2, .6, 1.49, 1.0, .22, .04, .05), K(e, 16769450, -3.2, .6, 1.505, .92, .15, .03, .04);
	for (let j = 0; j < 7; j++) K(e, T, -3.53 + j * .11, .6, 1.52, .06, .08, .012);
	// ---------- cabine ----------
	K(e, 12881242, -1.575, 1.03, -.3, 4.3, .05, 1.9); // piso
	K(e, Wc, -1.575, 2.22, -1.26, 4.35, 2.44, .1); // parede do fundo
	for (let j = 0; j < 17; j++) K(e, j % 2 ? C.inner : C.inner2, -3.6 + j * .253, 2.22, -1.19, .245, 2.4, .05); // forro de madeira
	for (let x of [-3.66, .51]) K(e, Wc, x, 2.22, -.3, .3, 2.44, 2.0, .14); // pontas arredondadas
	let fw = (x0, x1, y0, y1) => K(e, Wc, (x0 + x1) / 2, (y0 + y1) / 2, .63, x1 - x0, y1 - y0, .12);
	fw(-3.6, -.72, 1.0, 2.25), fw(-3.6, -.72, 2.95, 3.44), fw(-3.6, -2.63, 2.25, 2.95), fw(-1.87, -1.68, 2.25, 2.95), fw(-.92, -.72, 2.25, 2.95), fw(-.72, .22, 3.06, 3.44), fw(.22, .45, 1.0, 3.44);
	// rodapé escuro e friso de cima
	K(e, T, -2.25, 1.11, .7, 3.1, .2, .04, .02), K(e, T, .44, 1.11, .7, .44, .2, .04, .02), K(e, T, -1.575, 3.39, .7, 4.45, .07, .04, .02);
	// janelas largas (abertas: dá para vê-lo passando lá dentro)
	for (let x of [-2.25, -1.3]) {
		for (let y of [2.25, 2.95]) K(e, T, x, y, .71, .86, .08, .06, .03);
		for (let d of [-.4, .4]) K(e, T, x + d, 2.6, .71, .08, .78, .06, .03);
		K(e, T, x, 2.19, .74, .92, .05, .13, .02);
	}
	// ventilador redondo
	ml(e, T, -3.05, 2.62, .7, .19, .035), G(e, 2240831, -3.05, 2.62, .69, .17, .17, .02, 12);
	for (let j = 0; j < 4; j++) K(e, 10664904, -3.05, 2.62, .71, .05, .3, .015, .01).rotation.z = j * PI / 4 + .3;
	G(e, T, -3.05, 2.62, .72, .04, .04, .02, 8);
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
	K(e, 11879471, -1.6, 1.06, -.3, 1.6, .02, .7, .02); // tapete
	// ---------- teto e terraço ----------
	K(e, c, -1.575, 3.5, -.3, 4.7, .16, 2.34, .07); // borda do teto (cor do teto escolhida)
	K(e, T, -1.575, 3.405, -.3, 4.5, .04, 2.16), K(e, C.deck, -1.575, 3.59, -.3, 4.52, .03, 2.18, .015);
	for (let j = 0; j < 9; j++) K(e, C.plank, -1.575, 3.607, -1.3 + j * .25, 4.48, .008, .018);
	let post = (x, z) => pl(e, T, [x, 3.6, z], [x, 4.22, z], .026), rail = (x0, z0, x1, z1) => {
		pl(e, T, [x0, 4.22, z0], [x1, 4.22, z1], .032), pl(e, T, [x0, 3.93, z0], [x1, 3.93, z1], .018);
	};
	for (let x = -3.12; x < .7; x += .48) post(x, .8);
	post(.72, .8);
	for (let z = .32; z > -1.45; z -= .43) post(.72, z), post(-3.87, z);
	for (let x = -3.39; x < .7; x += .48) post(x, -1.4);
	rail(-3.12, .8, .72, .8), rail(.72, .8, .72, -1.4), rail(.72, -1.4, -3.87, -1.4), rail(-3.87, -1.4, -3.87, .32);
	for (let [x, z] of [[.72, .8], [.72, -1.4], [-3.87, -1.4]]) G(e, T, x, 4.22, z, .045);
	// escada por fora, na popa
	for (let x of [-3.62, -3.3]) pl(e, C.steel, [x, 1.0, .96], [x, 3.62, .96], .028), hl(e, C.steel, [[x, 3.6, .96], [x, 4.05, .96], [x, 4.2, .88], [x, 4.08, .78], [x, 3.62, .76]], .028, 12);
	for (let y = 1.3; y < 3.5; y += .3) pl(e, C.steel, [-3.62, y, .96], [-3.3, y, .96], .022);
	for (let y of [1.6, 3.0]) for (let x of [-3.62, -3.3]) pl(e, C.steel, [x, y, .96], [x, y, .69], .018);
	// barris, caixotes e baú (como a carga no teto da referência)
	for (let z of [-1.05, -.6]) {
		fl(e, 9067058, -3.45, 3.92, z, .2, .2, .6, 14), G(e, 7029798, -3.45, 4.22, z, .19, .02, .19, 12);
		for (let y of [3.72, 4.12]) fl(e, T, -3.45, y, z, .207, .207, .04, 14);
	}
	K(e, 12158546, -2.85, 3.83, -1.05, .5, .44, .5, .03), K(e, 12158546, -2.88, 4.24, -1.02, .38, .38, .38, .03);
	for (let [y, w] of [[3.83, .51], [4.24, .39]]) K(e, 9067058, -2.86, y, -1.04, w + .01, .06, w + .01, .01);
	K(e, 8014378, -.55, 3.83, -1.1, .7, .42, .44, .05), K(e, 8014378, -.55, 4.06, -1.1, .7, .12, .44, .06);
	for (let x of [-.8, -.3]) K(e, C.mus, x, 3.92, -1.1, .07, .58, .46, .02);
	K(e, C.mus, -.55, 3.9, -.87, .1, .12, .03, .02);
	// arvorezinha no vaso (como a da referência)
	fl(e, T, .15, 3.78, -.85, .26, .2, .36, 14), G(e, 6966058, .15, 3.96, -.85, .24, .03, .24, 12);
	hl(e, 8014378, [[.15, 3.92, -.85], [.05, 4.25, -.85], [.22, 4.55, -.85], [.12, 4.9, -.85]], .05, 10);
	for (let [x, y, sx] of [[.05, 4.5, .55], [.28, 4.72, .44], [.1, 4.98, .34]]) G(e, 6735416, x, y, -.85, sx, .1, sx * .8, 14), G(e, 8247360, x - .05, y + .05, -.78, sx * .8, .07, sx * .6, 12);
	// chaminé (cano fino) e varal
	pl(e, 2832960, [-2.1, 3.6, -.55], [-2.1, 4.78, -.55], .08), ml(e, C.mus, -2.1, 4.4, -.55, .085, .018).rotation.x = PI / 2;
	for (let j = 0; j < 3; j++) pl(e, 2832960, [-2.1 + .07 * Math.cos(j * 2.1), 4.76, -.55 + .07 * Math.sin(j * 2.1)], [-2.1 + .1 * Math.cos(j * 2.1), 4.92, -.55 + .1 * Math.sin(j * 2.1)], .012);
	fl(e, 2832960, -2.1, 4.94, -.55, .16, .17, .04, 14), G(e, 2832960, -2.1, 4.96, -.55, .12, .04, .12, 10); // chapeuzinho da chaminé
	for (let x of [-2.55, -.95]) pl(e, 9067058, [x, 3.6, -1.32], [x, 4.66, -1.32], .03);
	pl(e, 15261120, [-2.55, 4.6, -1.32], [-.95, 4.6, -1.32], .01);
	// almofada do gato, poleiro, holofote e mastro da bandeira
	fl(e, C.mus, -2.45, 3.65, .15, .3, .32, .08, 16), G(e, 16761932, -2.45, 3.69, .15, .27, .04, .27, 12);
	pl(e, 9067058, [.3, 3.6, .5], [.3, 4.47, .5], .03), pl(e, 9067058, [.3, 4.47, .25], [.3, 4.47, .75], .025), fl(e, C.mus, .3, 4.5, .75, .05, .04, .06, 8);
	pl(e, T, [.5, 3.6, -.55], [.5, 3.86, -.55], .04), K(e, T, .52, 3.95, -.55, .3, .2, .22, .05), G(e, 16773040, .68, 3.95, -.55, .03, .09, .09, 10);
	pl(e, i_, [-3.87, 3.6, -.25], [-3.87, 5.95, -.25], .036), G(e, u_, -3.87, 5.98, -.25, .065);
	// braço do sino e suporte do lampião
	pl(e, T, [-3.12, 4.18, .8], [-3.0, 4.18, .87], .018), pl(e, T, [.34, 2.96, .69], [.34, 2.96, .8], .02);
	// ---------- popa: grade, porta-varas e carga ----------
	for (let [x, z] of [[-4.47, -1.0], [-4.47, -.35], [-4.47, .35], [-4.47, 1.0], [-4.05, 1.38]]) pl(e, T, [x, 1.0, z], [x, 1.62, z], .026);
	hl(e, C.steel, [[-4.47, 1.62, -1.25], [-4.47, 1.62, .6], [-4.47, 1.62, .95], [-4.33, 1.62, 1.3], [-4.05, 1.62, 1.38], [-3.8, 1.62, 1.4]], .032, 24);
	for (let [x, y, z] of [mmChPts.rod1, mmChPts.rod2]) {
		let px = x < -4.2 ? -4.47 : -4.05;
		fl(e, T, x, y, z, .055, .045, .34, 10), ml(e, C.mus, x, y + .15, z, .058, .014).rotation.x = PI / 2;
		for (let dy of [-.1, .1]) K(e, T, (x + px) / 2, y + dy, z, x - px + .02, .05, .06, .01);
	}
	K(e, 12158546, -4.12, 1.24, -.88, .44, .44, .44, .03), K(e, 9067058, -4.12, 1.24, -.88, .45, .06, .45, .01);
	fl(e, 3989386, -4.12, 1.29, -.3, .17, .17, .54, 12);
	for (let y of [1.12, 1.46]) fl(e, T, -4.12, y, -.3, .175, .175, .035, 12);
	// ---------- proa: corrimão de inox, cunho e corda ----------
	for (let sg of [-1, 1]) {
		let q = [[2.2, 1.6, sg * 1.38], [3.2, 1.68, sg * 1.02], [3.85, 1.8, sg * .45], [4.0, 1.83, 0]];
		hl(e, C.steel, q, .036, 16);
		for (let [x, y, z] of q.slice(0, 3)) pl(e, T, [x, mmChDeckY(x), z], [x, y, z], .026);
	}
	pl(e, T, [4.0, mmChDeckY(4.0), 0], [4.0, 1.83, 0], .026);
	ml(e, 15261120, 3.3, mmChDeckY(3.3) + .04, -.55, .15, .045).rotation.x = PI / 2, ml(e, 15261120, 3.3, mmChDeckY(3.3) + .1, -.55, .1, .04).rotation.x = PI / 2;
	K(e, T, 3.55, mmChDeckY(3.55) + .05, .55, .26, .06, .08, .02);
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
	for (let x of [-2.25, -1.3]) {
		let q = g("chalana-blind", x, 2.92, .67);
		K(q, 16769450, 0, -.33, 0, .74, .66, .02, .01);
		for (let j = 0; j < 5; j++) K(q, 15255121, 0, -.06 - j * .13, .012, .74, .03, .01);
		yl(q), q.scale.y = .08, L.blinds.push(q);
		let rr = g("chalana-blind-roll", x, 2.92, .67);
		fl(rr, 15255121, 0, 0, 0, .04, .04, .78, 10).rotation.z = Math.PI / 2, yl(rr);
	}
	// cortininhas (dentro, nos lados da janela)
	L.curtains = [];
	for (let x of [-2.25, -1.3]) for (let s of [-1, 1]) {
		let q = g("chalana-curtain", x + .3 * s, 2.92, .5);
		G(q, s < 0 ? 16092341 : 16773837, 0, -.3, 0, .1, .32, .03, 8), yl(q), L.curtains.push(q);
	}
	// lampião ao lado da porta
	L.lamp = g("chalana-lamp", ...mmChPts.lamp);
	fl(L.lamp, i_, 0, .14, 0, .05, .1, .06, 8), G(L.lamp, 16773017, 0, 0, 0, .09, .13, .09, 10), fl(L.lamp, i_, 0, -.13, 0, .08, .06, .04, 8), yl(L.lamp);
	// sino
	L.bell = g("chalana-bell", ...mmChPts.bell);
	pl(L.bell, i_, [0, .15, 0], [0, .08, 0], .012), fl(L.bell, u_, 0, -.04, 0, .05, .12, .18, 12), G(L.bell, u_, 0, .05, 0, .06, .05, .06, 10), G(L.bell, i_, 0, -.15, 0, .03, .03, .03, 6), yl(L.bell);
	// âncora no costado da popa (desce ao chegar no ponto)
	L.anchor = g("chalana-anchor", -4.0, .64, 1.62);
	pl(L.anchor, 9677748, [0, .3, 0], [0, -.3, 0], .035), pl(L.anchor, 9677748, [-.16, .18, 0], [.16, .18, 0], .03), hl(L.anchor, 9677748, [[-.24, -.1, 0], [-.18, -.3, 0], [0, -.38, 0], [.18, -.3, 0], [.24, -.1, 0]], .035, 8), ml(L.anchor, 9677748, 0, .36, 0, .06, .02), yl(L.anchor);
	// roupinhas no varal
	L.clothes = [];
	[[-2.3, 16092341, "shirt"], [-1.85, 1540003, "sock"], [-1.5, 16766011, "shirt"], [-1.12, 15417121, "sock"]].forEach(([x, col, k]) => {
		let q = g("chalana-clothes", x, 4.6, -1.32);
		k === "shirt" ? (K(q, col, 0, -.2, 0, .34, .34, .03, .03), K(q, col, -.2, -.07, 0, .13, .13, .03, .02), K(q, col, .2, -.07, 0, .13, .13, .03, .02)) : (K(q, col, 0, -.14, 0, .1, .26, .03, .02), K(q, col, .05, -.27, 0, .19, .09, .03, .02));
		G(q, 16773837, 0, 0, .02, .03, .03, .03, 6), yl(q), L.clothes.push(q);
	});
	// vasinhos na beira do terraço (balançam com o vento)
	L.pots = [];
	[[-1.85, 16725568], [-.85, 16766011]].forEach(([x, col]) => {
		let q = g("chalana-pot", x, 3.62, .62);
		fl(q, 11879471, 0, .1, 0, .12, .09, .2, 12), G(q, 4882250, 0, .25, 0, .14, .1, .14, 10);
		for (let j = 0; j < 3; j++) G(q, col, -.08 + j * .08, .33 + (j % 2) * .04, .04, .05, .05, .04, 8);
		yl(q), L.pots.push(q);
	});
	// varas extras (aparecem quando o porta-vara é comprado e a vara equipada)
	L.rods = [mmChPts.rod1, mmChPts.rod2].map(([x, y, z], k) => {
		let q = g("chalana-rod", x, y, z), ink = e.ink?.["rod" + (k + 2)], col = ink?.[0] ?? [15417121, 1066599][k];
		pl(q, i_, [0, -.15, 0], [0, .3, 0], .03), pl(q, col, [0, .3, 0], [0, 1.75, 0], .02, .012), K(q, u_, 0, .02, .06, .08, .1, .1, .02);
		for (let j = 1; j < 5; j++) ml(q, s_, 0, .3 + j * .35, 0, .03, .008).rotation.y = Math.PI / 2;
		return yl(q), q.rotation.set(k ? .3 : -.12, 0, k ? .95 : .55), q.visible = (e.rods || 0) > k, q;
	});
	return L;
}
