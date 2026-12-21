// Fantasias completas (21/12/2026). Entram antes de z_ (pescador), no mesmo escopo das
// primitivas: G (elipsoide), fl (cilindro), pl (cápsula entre 2 pontos), hl (tubo), ml (toro),
// K (caixa arredondada), gl (triângulos), al (grupo). gear.suit = 1..5 (0 = sem fantasia).
var mmSuits = [null, {
	id: "boto", name: "Boto Encantado", rare: "Lendária",
	cloth: [16052454, 16052454, 15262420, 15591644, 16092341, 14244975],
	scarf: 1,
	hull: [16316902, 14244975, 16092341, 16052454, 2905958],
	flag: [16092341, 16316902],
	rod: [16316902, 16092341]
}, {
	id: "mata", name: "Guardião da Floresta", rare: "Épica",
	cloth: [4104762, 15325616, 15325616, 8017202, 3046962, 2648876],
	scarf: 0,
	hull: [4094266, 2774317, 13214042, 9131322, 2304302],
	flag: [3046962, 16234538],
	rod: [9289290, 5142058]
}, {
	id: "viking", name: "Pescador Viking", rare: "Épica",
	cloth: [8014634, 4020864, 4020864, 5981750, 13153440, 11046770],
	scarf: 0,
	hull: [9198132, 6110238, 14240570, 5913628, 3088430],
	flag: [14240570, 16380390],
	rod: [7029800, 12618302]
}, {
	id: "rainha", name: "Rainha das Águas", rare: "Épica",
	cloth: [2864064, 8378590, 8378590, 2064282, 15986421, 14274534],
	scarf: 1,
	hull: [2002856, 1336422, 16049089, 15320170, 1265255],
	flag: [2864064, 16049089],
	rod: [2864064, 15986421]
}, {
	id: "natal", name: "Natal no Mar", rare: "Sazonal",
	cloth: [14169146, 14169146, 14169146, 11872816, 3107642, 1990442],
	scarf: 1,
	hull: [12597547, 9118496, 16052712, 15320170, 3107642],
	flag: [3107642, 16052712],
	rod: [16052712, 14169146]
}];
var mmSuitOf = (t) => t && t.suit > 0 && mmSuits[t.suit] ? t.suit : 0;
// ponto na superfície do tronco: a = ângulo (0 = frente, +x), y = altura
function mmTorso(a, y, k = 1.02) {
	let q = Math.sqrt(Math.max(0, 1 - ((y - .51) / .553) ** 2)) * k;
	return [-.04 + .455 * U(a) * q, y, .486 * H(a) * q];
}
// folha / placa achatada deitada no tronco, virada para fora
function mmFlat(e, c, a, y, sx, sy, sz, tilt = 0) {
	let m = G(e, c, ...mmTorso(a, y), sx, sy, sz, 10);
	return m.rotation.order = "YXZ", m.rotation.set(-.15, V / 2 - a, tilt), m;
}
function mmSuitBody(e, f, s, crew) {
	if (s === 1) {
		// Boto: paletó branco com lapela, botões de pérola rosa, flor na lapela
		for (let k = -1; k <= 1; k += 2) {
			let m = mmFlat(e, 15262420, .42 * k, .72, .07, .2, .03, -.35 * k);
		}
		for (let j = 0; j < 3; j++) G(e, 16092341, ...mmTorso(0, .36 + j * .13, 1.04), .042);
		let p = mmTorso(.62, .7, 1.05);
		for (let j = 0; j < 5; j++) G(e, 16760795, p[0] + .05 * U(j * 1.256), p[1] + .05 * H(j * 1.256), p[2] + .02, .045, .045, .03, 8);
		G(e, 16768106, p[0], p[1], p[2] + .035, .03);
		fl(e, 15262420, -.04, .27, 0, .5, .5, .07, 24);
	} else if (s === 2) {
		// Guardião: colete de folhas, cinto de cipó, colar de sementes
		let cols = [3046962, 4104762, 5817915, 2648876];
		for (let row = 0; row < 4; row++) for (let j = -5; j <= 5; j++) {
			let a = j * .27 + (row % 2) * .13;
			mmFlat(e, cols[(row + j + 8) % 4], a, .38 + row * .12, .085, .14, .025, .25 * Math.sign(j || 1));
		}
		ml(e, 9131322, -.04, .3, 0, .48, .035).rotation.x = V / 2;
		ml(e, 7029800, -.03, .84, 0, .37, .016).rotation.x = V / 2;
		for (let j = -4; j <= 4; j++) {
			let a = j * .22, y = .8 - .05 * Math.cos(j * .4);
			G(e, [14169146, 16234538, 3046962, 8017202][(j + 8) % 4], -.03 + .4 * U(a), y, .4 * H(a), .04);
		}
		G(e, 16234538, .37, .74, 0, .07, .09, .04);
	} else if (s === 3) {
		// Viking: colete de pele, gola de pelo, cinto largo com fivela de bronze
		ml(e, 13153440, -.03, .84, 0, .36, .12, tl, 22).rotation.x = V / 2;
		for (let j = 0; j < 14; j++) {
			let a = j * tl / 14;
			G(e, j % 2 ? 12232328 : 14272436, -.03 + .4 * U(a), .87 + .03 * H(j * 2.1), .4 * H(a), .13, .1, .13, 8);
		}
		for (let k = -1; k <= 1; k += 2) mmFlat(e, 13153440, .5 * k, .55, .1, .3, .04, -.1 * k);
		fl(e, 4204060, -.04, .31, 0, .5, .505, .12, 24);
		K(e, 12618302, .45, .31, 0, .05, .12, .17, .02), K(e, 7029800, .47, .31, 0, .02, .06, .09, .01);
		for (let j = 0; j < 3; j++) G(e, 12618302, ...mmTorso(.8 - j * .1, .55 + j * .1, 1.04), .035);
	} else if (s === 4) {
		// Rainha das Águas: corpete com escamas brilhantes, colar de pérolas, conchas nos ombros
		for (let row = 0; row < 4; row++) for (let j = -6; j <= 6; j++) {
			let a = j * .22 + (row % 2) * .11;
			mmFlat(e, row % 2 ? 4644305 : 3460550, a, .3 + row * .1, .07, .06, .02);
		}
		for (let j = -6; j <= 6; j++) {
			let a = j * .19;
			G(e, 16316664, -.03 + .41 * U(a), .8 - .07 * Math.cos(j * .3) - .02 * Math.abs(j) * 0, .41 * H(a), .036);
		}
		G(e, 16760795, .4, .7, 0, .06);
		for (let k = -1; k <= 1; k += 2) {
			let q = al(e, .02, .86, .38 * k);
			q.rotation.x = -.6 * k;
			for (let j = 0; j < 5; j++) G(q, j % 2 ? 16371663 : 16052454, 0, .06 * U((j - 2) * .5), .06 * H((j - 2) * .5) * k, .05, .14, .03, 8).rotation.x = (j - 2) * .45 * k;
		}
	} else if (s === 5) {
		// Natal: casaco vermelho com pelo branco, cinto preto e fivela dourada
		fl(e, 1907492, -.04, .33, 0, .5, .505, .11, 24);
		K(e, 15253050, .46, .33, 0, .04, .13, .15, .02), K(e, 1907492, .475, .33, 0, .02, .07, .08, .01);
		for (let j = 0; j < 7; j++) G(e, 16316664, ...mmTorso(0, .2 + j * .095, 1.05), .07, .06, .07, 8);
		fl(e, 16316664, -.04, .18, 0, .5, .48, .1, 24);
	}
}
// luzinhas, pérolas etc. que seguem o cachecol (pescoço)
function mmSuitScarf(e, s) {
	let path = [[-.13, .92, -.324], [-.344, .89, -.22], [-.46, .887, .134], [-.32, .86, .422], [0, .84, .452], [.24, .84, .375], [.39, .91, .136]];
	if (s === 5) {
		let c = [16725568, 16766011, 4174591, 5099851];
		for (let j = 0; j < path.length; j++) {
			let p = path[j];
			G(e, c[j % 4], p[0] * 1.12, p[1] + .04, p[2] * 1.12, .045, .06, .045, 8);
		}
	} else if (s === 4) for (let j = 0; j < path.length - 1; j++) for (let k = 0; k < 2; k++) {
		let a = path[j], b = path[j + 1], t = k / 2;
		G(e, 16316664, (a[0] + (b[0] - a[0]) * t) * 1.13, a[1] + (b[1] - a[1]) * t + .05, (a[2] + (b[2] - a[2]) * t) * 1.13, .03);
	}
}
// chapéu da fantasia (y = grupo do chapéu, g = cabeça)
function mmSuitHat(y, g, s, crew) {
	if (s === 1) {
		// chapéu panamá branco com fita e flor rosa (o boto esconde o furinho no chapéu)
		fl(y, 16316902, 0, .0, 0, .96, 1, .045, 32);
		ml(y, 15262420, 0, .02, 0, .97, .03, tl, 32).rotation.x = V / 2;
		fl(y, 16316902, 0, .27, 0, .5, .64, .46, 32);
		G(y, 15722976, 0, .5, -.02, .45, .07, .5, 22);
		fl(y, 16092341, 0, .11, 0, .655, .665, .13, 32);
		let q = al(y, -.55, .13, .3);
		q.rotation.y = -1;
		for (let j = 0; j < 5; j++) G(q, 16760795, .07 * U(j * 1.256), .07 * H(j * 1.256), 0, .06, .06, .03, 8);
		G(q, 16768106, 0, 0, .02, .04);
	} else if (s === 2) {
		// palha trançada com pena de arara
		fl(y, 16104045, 0, .061, 0, 1.058, 1.095, .08, 32), fl(y, 16767629, 0, .267, 0, .441, .62, .415, 28);
		for (let e = 0; e < 5; e++) ml(y, 14387264, 0, .108, 0, .704 + e * .088, .016).rotation.x = V / 2;
		fl(y, 3046962, 0, .199, 0, .54, .6, .126, 32);
		let q = al(y, -.52, .2, -.2);
		q.rotation.z = .55, q.rotation.x = -.35;
		G(q, 14169146, 0, .3, 0, .07, .32, .025, 10), G(q, 16234538, 0, .55, 0, .055, .1, .022, 8), G(q, 2654138, 0, .68, 0, .05, .12, .02, 8);
		pl(q, 9131322, [0, -.02, 0], [0, .62, .0], .012);
		let r = al(y, -.5, .2, .1);
		r.rotation.z = .9, r.rotation.x = .2;
		G(r, 2654138, 0, .2, 0, .05, .22, .02, 8), G(r, 16234538, 0, .38, 0, .04, .08, .018, 8);
	} else if (s === 3) {
		// capacete com chifres
		G(y, 10134702, 0, .1, 0, .64, .58, .62, 24);
		fl(y, 12618302, 0, .06, 0, .67, .68, .14, 30);
		K(y, 12618302, 0, .38, 0, .1, .1, 1.1, .04).rotation.x = 0;
		for (let j = 0; j < 12; j++) G(y, 15912026, .675 * H(j * tl / 12), .06, .675 * U(j * tl / 12), .028);
		for (let k = -1; k <= 1; k += 2) {
			let P = [[.55, .18, 0], [.78, .24, .02], [.95, .4, .04], [1.02, .62, .05], [.98, .82, .04]], R = [.13, .11, .085, .06, .03];
			for (let j = 0; j < 4; j++) pl(y, 15853256, [P[j][0] * k, P[j][1], P[j][2]], [P[j + 1][0] * k, P[j + 1][1], P[j + 1][2]], R[j], R[j + 1], 10), G(y, 15853256, P[j + 1][0] * k, P[j + 1][1], P[j + 1][2], R[j + 1]);
			G(y, 12618302, .6 * k, .18, 0, .14, .14, .14, 10);
		}
	} else if (s === 4) {
		// Dona Rosa: tiara de concha; Seu Chico: coroa de coral
		ml(y, 15320170, 0, .05, 0, .6, .035, tl, 30).rotation.x = V / 2;
		if (crew) {
			let q = al(y, 0, .22, .48);
			q.rotation.x = -.3;
			for (let j = 0; j < 9; j++) {
				let a = (j - 4) * .27;
				G(q, j % 2 ? 16371663 : 16760795, .2 * H(a), .2 * U(a), 0, .075, .25, .04, 10).rotation.z = -a;
			}
			G(q, 16316664, 0, .02, .06, .1);
			for (let k = -1; k <= 1; k += 2) G(q, 16316664, .3 * k, -.04, .02, .055);
			for (let k = -1; k <= 1; k += 2) G(y, 16316664, .45 * k, .1, .42, .045);
		} else {
			for (let j = 0; j < 7; j++) {
				let a = j * tl / 7, x = .6 * H(a), z = .6 * U(a), h = j % 2 ? .3 : .42;
				pl(y, 16739179, [x, .06, z], [x * 1.05, .06 + h, z * 1.05], .07, .025, 8);
				G(y, 16316664, x * 1.06, .1 + h, z * 1.06, .05);
			}
		}
	} else if (s === 5) {
		// gorro de Papai Noel com a ponta caída e pompom
		ml(y, 16316664, 0, .05, 0, .63, .11, tl, 30).rotation.x = V / 2;
		let P = [[0, .05, 0], [0, .35, -.03], [-.05, .6, -.08], [-.2, .76, -.18], [-.4, .76, -.32], [-.55, .6, -.4]], R = [.6, .5, .36, .22, .13, .08];
		for (let j = 0; j < P.length - 1; j++) pl(y, 14169146, P[j], P[j + 1], R[j], R[j + 1], 20), G(y, 14169146, ...P[j + 1], R[j + 1]);
		G(y, 16316664, -.58, .52, -.42, .15);
	}
}
// enfeites no barco Clássico (n = grupo do casco)
function mmSuitBoat(n, s, cabin) {
	if (cabin) return;
	let half = P_.slice(0, 12), rim = (x, side, up = 0) => {
		let z = 0;
		for (let j = 0; j < half.length - 1; j++) {
			let [x0, z0] = half[j], [x1, z1] = half[j + 1];
			if (x >= x0 && x <= x1) { z = x1 > x0 ? z0 + (z1 - z0) * (x - x0) / (x1 - x0) : z1; break; }
		}
		return [x * 1.016, 1.0 + .022 * x * x + .14 * Math.max(0, x - 1.5) ** 2 + up, z * 1.03 * side];
	};
	if (s === 2) {
		// cipós e folhas pendurados na borda
		for (let side of [1, -1]) {
			let pts = [];
			for (let x = -2.3; x <= 2.3; x += .23) {
				let p = rim(x, side, -.06 - .08 * Math.abs(H(x * 2.7)));
				pts.push(p);
			}
			hl(n, 3046962, pts, .03, 40);
			for (let j = 0; j < pts.length; j += 2) {
				let p = pts[j], m = G(n, j % 4 ? 4104762 : 5817915, p[0], p[1] - .07, p[2] + .03 * side, .1, .05, .03, 8);
				m.rotation.z = .5 * H(j);
			}
		}
		for (let x of [-1.6, .2, 1.5]) {
			let p = rim(x, 1, -.12);
			for (let j = 0; j < 5; j++) G(n, [16725568, 16766011, 16092341][j % 3], p[0] + .05 * U(j * 1.256), p[1] + .05 * H(j * 1.256), p[2] + .06, .04, .04, .02, 8);
		}
	} else if (s === 3) {
		// escudos redondos na lateral
		let cols = [14240570, 16380390, 3964060, 15912026];
		for (let side of [1, -1]) for (let j = 0; j < 6; j++) {
			let x = -1.9 + j * .72, p = rim(x, side, -.18), q = al(n, p[0], p[1], p[2] + .03 * side);
			q.rotation.y = side > 0 ? 0 : V;
			fl(q, cols[j % 4], 0, 0, 0, .23, .23, .04, 20).rotation.x = V / 2;
			ml(q, 7029800, 0, 0, .02, .225, .02, tl, 20);
			G(q, 12618302, 0, 0, .04, .07, .07, .04);
		}
	} else if (s === 4) {
		// conchas e pérolas na borda
		for (let side of [1, -1]) for (let j = 0; j < 8; j++) {
			let x = -2.1 + j * .6, p = rim(x, side, -.14);
			if (j % 2) G(n, 16316664, p[0], p[1], p[2] + .03 * side, .06);
			else {
				let q = al(n, p[0], p[1], p[2] + .04 * side);
				q.rotation.y = side > 0 ? 0 : V;
				for (let k = 0; k < 5; k++) G(q, k % 2 ? 16371663 : 16760795, .07 * H((k - 2) * .42), .07 * U((k - 2) * .42), 0, .035, .1, .02, 8).rotation.z = -(k - 2) * .42;
			}
		}
	} else if (s === 5 || s === 1) {
		// cordão de luzinhas (Natal) ou de pérolas rosas (Boto)
		for (let side of [1, -1]) {
			let pts = [];
			for (let x = -2.35; x <= 2.45; x += .2) pts.push(rim(x, side, .02 - .05 * Math.abs(H(x * 3.2))));
			hl(n, s === 5 ? 1907492 : 16092341, pts, .012, 48);
			let c = s === 5 ? [16725568, 16766011, 4174591, 5099851, 16747775] : [16760795, 16316664];
			for (let j = 0; j < pts.length; j++) G(n, c[j % c.length], pts[j][0], pts[j][1] - .045, pts[j][2], .04, .055, .04, 8);
		}
	}
}
// bandeira da fantasia (mesma malha da bandeira normal, com emblema próprio)
function mmSuitFlag(e, s) {
	let r = (e, t) => [-e * .15, .048 * H(e * .92) + .084 * t * e / 7 + .09 * e / 7 - t * .41, .12 * H(e * .9)], [c0, c1] = mmSuits[s].flag;
	for (let i = 0; i < 7; i++) {
		let n = s === 3 ? 3 : 1;
		for (let o = 0; o < n; o++) {
			let col = s === 3 ? (o % 2 ? c1 : c0) : i === 0 ? c1 : c0, a = o / n, b = (o + 1) / n;
			gl(e, col, [r(i, a), r(i + 1, a), r(i + 1, b), r(i, b)], [[0, 1, 2], [0, 2, 3]]);
		}
	}
	let z = .135, d = (x, y, sx, sy, c, rot = 0) => {
		let m = G(e, c, x, y, z - .01, sx, sy, .02, 12);
		return m.rotation.z = rot, m;
	};
	if (s === 1) {
		// boto rosa saltando
		d(-.52, -.17, .2, .075, 16316902, .35), d(-.35, -.11, .06, .03, 16316902, .9), d(-.69, -.24, .07, .045, 16316902, -.6), d(-.52, -.1, .03, .05, 16316902, -.2);
		G(e, 1907492, -.42, -.13, z + .01, .012);
	} else if (s === 2) {
		// folha com sol
		G(e, 16234538, -.6, -.1, z, .07, .07, .02, 12);
		d(-.45, -.2, .13, .05, 5817915, .6), d(-.45, -.2, .1, .01, 3046962, .6);
	} else if (s === 3) {
		// sol nórdico
		G(e, 15912026, -.5, -.17, z + .01, .08, .08, .02, 12);
		for (let j = 0; j < 8; j++) d(-.5 + .12 * U(j * V / 4), -.17 + .12 * H(j * V / 4), .035, .012, 15912026, j * V / 4);
	} else if (s === 4) {
		// concha
		for (let j = 0; j < 7; j++) {
			let a = (j - 3) * .3;
			d(-.5 + .1 * H(a), -.22 + .1 * U(a), .025, .09, j % 2 ? 16371663 : 16760795, -a);
		}
		G(e, 16316664, -.5, -.23, z + .01, .03);
	} else if (s === 5) {
		// pinheirinho com estrela
		for (let j = 0; j < 3; j++) d(-.5, -.27 + j * .07, .11 - j * .03, .05, 5099851);
		G(e, 16766011, -.5, -.05, z + .01, .03);
	}
}
// Peças avulsas novas (21/12/2026): chapéu 6 = seringueiro, chapéu 7 = gorro com orelhas
function mmNewHat(y, h) {
	if (h === 6) {
		fl(y, 8014634, 0, .0, 0, .95, .99, .05, 32);
		ml(y, 6110238, 0, .02, 0, .96, .03, tl, 32).rotation.x = V / 2;
		fl(y, 9198132, 0, .26, 0, .5, .62, .44, 28);
		G(y, 7029800, 0, .48, -.02, .44, .07, .5, 20);
		fl(y, 3876374, 0, .1, 0, .63, .635, .12, 28);
		for (let k = 0; k < 3; k++) G(y, [14169146, 16234538, 3046962][k], -.6, .1, .15 - k * .12, .035);
	} else if (h === 7) {
		G(y, 2846896, 0, .12, 0, .66, .6, .64, 22);
		for (let k = 0; k < 3; k++) ml(y, 14240570, 0, .22 + k * .13, 0, .655 - k * .05 - k * k * .045, .03, tl, 26).rotation.x = V / 2;
		fl(y, 16380390, 0, .05, 0, .68, .69, .15, 28);
		for (let k = -1; k <= 1; k += 2) {
			G(y, 2846896, .6 * k, -.22, .02, .13, .3, .24, 12);
			G(y, 16380390, .62 * k, -.42, .03, .1, .07, .17, 10);
			pl(y, 16380390, [.62 * k, -.45, .04], [.6 * k, -.75, .08], .018);
			G(y, 14240570, .6 * k, -.78, .08, .05);
		}
		G(y, 16380390, 0, .74, 0, .17);
	}
}
// camisa "Folhagem": folhas estampadas no tronco
function mmLeafShirt(e) {
	for (let row = 0; row < 3; row++) for (let j = -4; j <= 4; j++) {
		let a = j * .33 + (row % 2) * .16;
		mmFlat(e, (row + j) % 2 ? 2648876 : 5817915, a, .42 + row * .14, .08, .12, .02, .5 * (j % 2 ? 1 : -1));
	}
}
