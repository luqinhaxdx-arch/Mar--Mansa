var mmJCol = ["#7a5a32", "#6e5230", "#2a2a20", "#3f5a36", "#6f5634", "#7a5c36", "#33382e", "#80643c", "#3d6a62", "#7c5e38", "#22261f", "#765838"],
	mmJPlace = (e) => Math.floor(q(e, 24) / 2),
	mmJMist = (e) => W((e.hour - 4.2) / 1.2) * (1 - W((e.hour - 8.2) / 1.6)) + .35 * e.storm;
var mmJFC = [], mmJDq = () => mmJBudget ? 1 : Math.min(2, globalThis.devicePixelRatio || 1), mmJBudget = 0;
function mmJCrown2(e, x, y, R, a, b, c, k, flat, tex) {
	// copa com volume: bolhas de folhagem, cada uma com luz em cima e sombra embaixo (como as nuvens)
	let P = [[x, y + R * .12, R * .78]], n = flat ? 7 : 6, f = (i) => q(Math.sin((i + k * 97) * 12.9898) * 43758.55, 1);
	for (let i = 0; i < n; i++) {
		let t = Math.PI * (1.02 + .96 * i / (n - 1)), rx = flat ? 1.05 : .62, ry = flat ? .22 : .5;
		P.push([x + Math.cos(t) * R * rx, y + Math.sin(t) * R * ry + R * .1, R * (flat ? .36 : .42) * (.8 + .4 * f(i))]);
	}
	P.push([x - R * .55, y + R * .4, R * .45], [x + R * .55, y + R * .38, R * .45]), flat && P.push([x - R * .95, y + R * .25, R * .3], [x + R * .95, y + R * .22, R * .3]);
	P.sort((u, v) => u[1] - v[1]);
	flat && (e.save(), e.translate(x, y), e.scale(1, .62), e.translate(-x, -y));
	for (let [px, py, r] of P) {
		let g = e.createLinearGradient(0, py - r, 0, py + r);
		g.addColorStop(0, c), g.addColorStop(.38, b), g.addColorStop(1, a), e.fillStyle = g, e.beginPath(), e.arc(px, py, r, 0, tl), e.fill();
	}
	flat && e.restore();
	// textura de folhas: pontinhos claros no alto e fendas escuras
	if (tex) for (let i = 0; i < 7; i++) {
		let u = f(i + 20), v = f(i + 40);
		J(e, i % 3 ? c : a, x + (u - .5) * R * (flat ? 1.8 : 1.2), y + (v - .6) * R * (flat ? .3 : .7), R * .12, R * .06, u * 3);
	}
}
function mmJCrown(e, x, y, R, a, b, c, k) {
	J(e, a, x, y + R * .2, R * 1.08, R * .78), J(e, a, x - R * .62, y + R * .28, R * .55, R * .46), J(e, a, x + R * .66, y + R * .24, R * .52, R * .44), J(e, b, x - R * .32, y - R * .1, R * .58, R * .5), J(e, b, x + R * .3, y - R * .18, R * .55, R * .48), J(e, b, x + R * .2 * (k - .5), y - R * .42, R * .45, R * .38), J(e, c, x - R * .4, y - R * .28, R * .26, R * .17), J(e, c, x + R * .1, y - R * .56, R * .22, R * .14);
}
function mmJTile(L, n, lq, can) {
	let dq = mmJDq(), key = Math.round(n) + "|" + lq + "|" + dq, C = mmJFC[L];
	if (C && C.key === key) return C;
	// só a luz mudou: repinta uma camada por quadro e as outras esperam a vez (sem engasgo)
	if (C && can && !can.v && C.key.split("|")[0] == Math.round(n) && C.dq === dq) return C;
	can && (can.v = 0);
	let [gs, y0, ys, r0, rs, c1, c2, c3] = [[.08, .3, .15, .06, .035, "#8db3a3", "#a0c2b0", "#bdd6c6"], [.12, .18, .13, .085, .045, "#447f53", "#579463", "#79b27c"], [.16, .13, .09, .095, .045, "#1c4a2e", "#27603a", "#3c7a46"]][L], g = Math.max(4, Math.round(n * gs)), N = Math.max(8, Math.min(40, Math.floor(4096 / (g * dq)))), H = Math.max(2, Math.ceil(n)), cv = C?.cv || document.createElement("canvas"), m = lq / 16 * .55, D = (c) => Md(c, "#0c1a20", m);
	cv.width = N * g * dq, cv.height = H * dq;
	let e = cv.getContext("2d");
	e.setTransform(dq, 0, 0, dq, 0, 0);
	let f = (i) => q(Math.sin(i * 12.9898 + L * 78.233) * 43758.5453, 1);
	c1 = D(c1), c2 = D(c2), c3 = D(c3), e.clearRect(0, 0, N * g, H), X(e, L === 2 ? D("#10281a") : c1, 0, n * (1 - y0 - (L === 2 ? .02 : 0)), N * g, H);
	let T = [];
	for (let i = -3; i < N + 3; i++) {
		let j = q(i, N), k = f(j), s = .55 * (.5 + .5 * Math.sin(j * 6.2832 * 3 / N + L)) + .45 * f(j + 91), x = i * g + g * .35 * (f(j + 17) - .5), y = n * (1 - y0 - ys * s), R = n * (r0 + rs * f(j + 33));
		T.push([x, y, R, k, j]);
	}
	if (L === 2) {
		e.lineCap = "round";
		for (let [x, y, R, k, j] of T) {
			e.strokeStyle = D(k > .5 ? "#4a3d2c" : "#3a3024"), e.lineWidth = Math.max(1, R * .1), e.beginPath(), e.moveTo(x + R * .2 * (k - .5), y), e.lineTo(x + R * .3 * (k - .5), H), e.stroke();
			e.strokeStyle = D("#2f6a3a"), e.lineWidth = Math.max(1, R * .03);
			for (let t = 0; t < 3; t++) {
				let a = x + R * (-.7 + .7 * t + .2 * f(j + t)), b = y + R * .6, c = b + n * (.04 + .07 * f(j + t * 5));
				e.beginPath(), e.moveTo(a, b), e.quadraticCurveTo(a + R * .12, (b + c) / 2, a - R * .05, c), e.stroke();
			}
		}
	}
	for (let [x, y, R, k, j] of T) {
		if (L === 1 && k > .9) {
			let t = n * (1 - y0 - ys - .15), w = R * 2.1;
			e.strokeStyle = D("#b9ab90"), e.lineWidth = Math.max(1, R * .14), e.beginPath(), e.moveTo(x, y), e.lineTo(x, t), e.moveTo(x, t + R * .25), e.lineTo(x - w * .4, t + R * .02), e.moveTo(x, t + R * .25), e.lineTo(x + w * .42, t), e.stroke();
			mmJCrown2(e, x, t, w * .62, D("#3a6a3a"), D("#5f9450"), D("#a8cc7a"), k, 1, 1);
			continue;
		}
		if (L === 2 && k > .9) {
			let t = n * (1 - .34 - .08 * f(j + 5)), u = x + R * .25;
			e.strokeStyle = D("#5a4a34"), e.lineWidth = Math.max(1, R * .12), e.beginPath(), e.moveTo(x, H), e.quadraticCurveTo(x + R * .3, (t + H) / 2, u, t), e.stroke(), e.strokeStyle = D("#2e7a3c"), e.lineWidth = Math.max(1, R * .09);
			for (let i = 0; i < 9; i++) {
				let a = -2.9 + i * .36, b = R * (.95 + .2 * (i % 2)), mx = u + Math.cos(a) * b * .55, my = t + Math.sin(a) * b * .55 - R * .3, ex = u + Math.cos(a) * b, ey = t + Math.sin(a) * b * .6 + R * .35;
				e.strokeStyle = D(i % 2 ? "#2e7a3c" : "#3f8f48"), e.lineWidth = Math.max(1, R * .07), e.beginPath(), e.moveTo(u, t), e.quadraticCurveTo(mx, my, ex, ey), e.stroke();
				// folíolos caindo de cada lado da folha
				e.lineWidth = Math.max(.6, R * .035);
				for (let j = 1; j < 6; j++) {
					let z = j / 6, px = (1 - z) ** 2 * u + 2 * (1 - z) * z * mx + z * z * ex, py = (1 - z) ** 2 * t + 2 * (1 - z) * z * my + z * z * ey, l = R * .28 * (1 - z * .5);
					e.beginPath(), e.moveTo(px, py), e.lineTo(px - l * .35, py + l), e.moveTo(px, py), e.lineTo(px + l * .35, py + l), e.stroke();
				}
			}
			J(e, D("#3a2a1a"), u, t + R * .08, R * .16, R * .16);
			continue;
		}
		let a = c1, b = c2, c = c3, v = f(j + 55);
		// variedade de espécies: copas mais azuladas ou mais verde-limão
		v < .3 ? (a = Md(a, D("#1f4a4a"), .35), b = Md(b, D("#2f6a62"), .35), c = Md(c, D("#5a9a8a"), .35)) : v > .76 && (a = Md(a, D("#4a6a1a"), .3), b = Md(b, D("#7a9a2a"), .3), c = Md(c, D("#b8d060"), .35));
		L === 1 && k > .82 && k < .87 && (j % 2 ? (a = D("#b45f8e"), b = D("#d07ca8"), c = D("#efb2d2")) : (a = D("#c9a22e"), b = D("#e2bf45"), c = D("#f6dc82")));
		mmJCrown2(e, x, y, R, a, b, c, k, 0, L > 0);
	}
	return mmJFC[L] = { cv, g, N, key, dq, w: N * g };
}
function mmJSky(e, t) {
	let { H: n, w: r, h: i, dist: a, t: o, jungle: s, weather: c, budget: B } = t;
	if (!s) return;
	mmJBudget = B ? 1 : 0, e.save(), e.globalAlpha = s;
	let l = c.light, k = Math.min(r / 1300, i / 820);
	mmKSky(e, t);
	e.globalAlpha = s;
	let can = { v: 1 };
	for (let t = 0; t < 3; t++) {
		let T = mmJTile(t, n, Math.round(l * 16), can), _ = a * [.25, .6, 1.4][t] * 1.6, x = -q(_, T.N) * T.g;
		for (; x < r; x += T.w) e.drawImage(T.cv, x, 0, T.w, T.cv.height / T.dq);
		t || (e.globalAlpha = s * .4, X(e, qd(e, n * .45, n, [0, "#dfeee400"], [1, Md("#dfeee4", "#22364a", l)]), 0, n * .45, r, n * .55), e.globalAlpha = s);
	}
	X(e, Md("#4a3a22", "#0a1214", l * .6), 0, n - 2.2 * k, r, 2.2 * k + 1);
	let x = mmJMist(c);
	x > .01 && (e.globalAlpha = s * Math.min(1, x) * (1 - .55 * l) * .85, X(e, qd(e, n * .62, n + 1, [0, "#eef4ea00"], [.55, "#eef4eaa8"], [1, "#f2f7eee8"]), 0, n * .62, r, n * .38 + 1)), e.globalAlpha = s * l * .7, X(e, qd(e, n * .35, n, [0, "#04101c00"], [.5, "#04101c70"], [1, "#04101cc0"]), 0, n * .35, r, n * .65 + 2), c.storm > .02 && (e.globalAlpha = s * c.storm * .5, X(e, qd(e, n * .3, n, [0, "#1e2a3000"], [.5, "#4a5a5a70"], [1, "#7a8a84a0"]), 0, n * .3, r, n * .7 + 2)), e.restore();
}
function mmJWater(e, t) {
	let { w: n, h: r, H: i, Y: a, dist: o, t: s, jungle: c, weather: l, u: k, sun: B } = t;
	if (!c) return;
	let p = q(o, 24), z = Math.floor(p / 2), f = p / 2 - z, d = mmJCol[z], m = l.light, h = a - i;
	f > .82 && (d = Md(d, mmJCol[(z + 1) % 12], (f - .82) / .18)), d = Md(d, "#05080a", m * .7), e.save(), e.globalAlpha = c * .8, X(e, qd(e, i, a + 90, [0, Md(d, Md("#cfe3c8", "#16242c", m), .5)], [.35, d], [1, Md(d, "#000000", .35)]), 0, i, n, h + 91), e.globalAlpha = c * (1 - .5 * m), X(e, qd(e, i, i + h * .4, [0, "#0c2414"], [1, Md(d, "#000000", .1)]), 0, i, n, h * .4);
	let g = (1 - m) * (1 - l.storm);
	if (g > .02 && (e.globalAlpha = c * g * .55, e.save(), e.translate(B, i + h * .08), e.scale(n * .16, h * .5), Zd(e, 0, 0, 1, [[0, "#fff6d0"], [.4, "#ffe9a060"], [1, "#ffe9a000"]]), e.restore()), z === 1 && f < .9) {
		e.globalAlpha = c * .55 * Math.min(1, f * 6, (.9 - f) * 8), e.fillStyle = Md("#16120c", "#020304", m), e.beginPath(), e.moveTo(0, i);
		let mmEK = .2 * mmEnc(s, o), bx = (f) => n * (.46 + mmEK + .05 * jp(s * .4 + f * 20.4) + .24 * f);
		for (let t = 0; t <= 12; t++) e.lineTo(bx(t / 12), i + h * t / 12);
		e.lineTo(0, a + 60), e.fill(), mmJEncontro(e, t, bx);
	}
	if (z === 8 || z === 7 && f > .8) {
		e.globalAlpha = c * .5 * (1 - m * .6), e.strokeStyle = "#f2fbf6", e.lineCap = "round";
		for (let t = 0; t < 18; t++) {
			let r = q(t * .618 + s * .05, 1), o = i + h * (.05 + .5 * q(t * .37, 1)), a = n * (q(t * .173 - s * .02, 1.2) - .1);
			e.lineWidth = Math.max(1, k * .03 * (1 + r)), e.beginPath(), e.moveTo(a, o), e.lineTo(a + k * (.5 + r), o), e.stroke();
		}
	}
	let v = z === 3 ? 1 - W((f - .85) / .15) : z === 2 && f > .7 ? W((f - .7) / .3) : 0;
	e.globalAlpha = c;
	for (let t = 0; t < 16; t++) {
		let r = q(t * .4142, 1), l = i + h * (.06 + .9 * r ** 1.6), u = k * (.08 + .3 * r), p = n * (q(t * .7071 - o * (.25 + r) + s * .002, 1.3) - .15);
		J(e, Md(["#6b4a1e", "#8a6224", "#4f6b22", "#a0702a"][t % 4], "#05080a", m * .7), p, l, u, u * .32, .4 * jp(t));
	}
	if (v > .01) for (let t = 0; t < 11; t++) {
		let r = q(t * .381 + .2, 1), l = i + h * (.08 + .85 * r ** 1.4), u = k * (.35 + 1.25 * r) * (t % 3 ? 1 : .75), p = n * (q(t * .577 - o * (.22 + r * .9), 1.4) - .2), f = u * (.22 + .2 * r);
		e.globalAlpha = c * v, J(e, Md("#24502a", "#04080a", m * .7), p + u * .05, l + f * .25, u, f), J(e, Md("#4f9a3e", "#08120c", m * .7), p, l, u, f), J(e, Md("#79c255", "#0c1a10", m * .7), p - u * .08, l - f * .12, u * .72, f * .6), Y(e, Md("#24502a", "#04080a", m * .7), p, l, p + u, l - f * .25, p + u, l + f * .25), t % 4 == 1 && (J(e, Md("#ffd2e6", "#3a3040", m * .6), p - u * .2, l - f * .4, u * .16, u * .1), J(e, Md("#ff8fbf", "#30283a", m * .6), p - u * .2, l - f * .55, u * .1, u * .08));
	}
	e.restore(), mmJPororoca(e, t), mmJPiracema(e, t);
}
function mmJNear(e, t, n) {
	if (!t.jungle) return;
	let r = mmJCol[mmJPlace(t.dist)];
	e.save(), e.clip(n.sea), e.globalAlpha = t.jungle * .42, X(e, Md(r, "#05080a", t.weather.light * .7), 0, t.Y - t.u * 2, t.w, t.h), e.restore();
}
function mmJUnder(e, t) {
	let { w: n, h: r, Y: i, t: a, dist: o, jungle: s, weather: c, u: k, budget: B } = t;
	if (!s) return;
	let l = c.light, z = mmJPlace(o), d = mmJCol[z];
	e.save(), e.globalAlpha = s, X(e, qd(e, i - k, r, [0, Md(Md(d, "#a8c474", .5), "#06100c", l * .75)], [.4, Md(Md(d, "#2f5a36", .52), "#04080a", l * .75)], [1, Md(Md(d, "#0c140a", .75), "#020304", l * .6)]), 0, i - k * 2, n, r - i + k * 2);
	let F = B ? 1 : 3;
	for (let t = 0; t < F; t++) {
		let c = t % 2 ? 1 : -1, u = n * (q(t * .37 + a * .012 * c - o * .3, 1.4) - .2), p = i + (r - i) * (.3 + .17 * t), m = Md(Md(d, "#141a0c", .7), "#020304", l * .6);
		e.globalAlpha = s * (.42 - .08 * t) * (1 - .6 * l);
		for (let j = 0; j < 9; j++) {
			let f = u + k * (q(j * .618, 1) - .5) * 2.6, g = p + k * (q(j * .382, 1) - .5) * .9 + k * .08 * jp(a * 2 + j), h = k * (.09 + .04 * q(j * .7, 1));
			J(e, m, f, g, h, h * .38), Y(e, m, f - c * h * .8, g, f - c * h * 1.5, g - h * .42, f - c * h * 1.5, g + h * .42);
		}
	}
	let f = (1 - l) * (1 - c.storm);
	if (f > .02) {
		e.globalCompositeOperation = "lighter";
		for (let t = 0; t < 6; t++) {
			let o = n * (q(t * .23 + a * .004, 1.2) - .1), c = k * (.4 + .3 * jp(t * 9));
			e.globalAlpha = s * f * (.08 + .05 * jp(a * .5 + t)), Y(e, "#fff0a0", o - c, i, o + c, i, o + c * 3.4, r, o + c * .4, r);
		}
		e.globalCompositeOperation = "source-over";
	}
	let u = [3, 4, 10, 6, 7, 2, 1, 2, 3, 3, 9, 5][z] + (B ? -1 : 0), p = Md("#2a1e10", "#05070a", l * .6), m = Md("#3a2a16", "#06080a", l * .6);
	for (let t = 0; t < u; t++) {
		let g = q(t * .618, 1), a = n * (q(t * .4142 + .1 - o * (.3 + g * .5), 1.3) - .15), c = k * (.16 + .32 * g), h = i - k * .2, A = s * (.5 + .45 * g);
		p = Md(Md("#22160a", d, .6 * (1 - g)), "#05070a", l * .6), m = Md(Md("#2e2010", d, .5 * (1 - g)), "#06080a", l * .6);
		e.globalAlpha = A, Y(e, p, a - c, h, a + c, h, a + c * 1.3, r, a - c * 1.3, r), e.globalAlpha = A * .45, Y(e, Md(Md("#7a6040", d, .5), "#07090b", l * .6), a - c, h, a - c * .5, h, a - c * .62, r, a - c * 1.3, r), e.globalAlpha = A, e.strokeStyle = p, e.lineCap = "round";
		for (let t = 0; t < 2; t++) {
			let n = t ? 1 : -1, o = i + (r - i) * (.16 + .2 * t + .1 * g);
			e.lineWidth = Math.max(1, c * .42), e.beginPath(), e.moveTo(a, o + c), e.quadraticCurveTo(a + n * c * 2.4, o, a + n * c * (3.8 + 2 * g), o - c * (1.4 + g)), e.stroke();
		}
		e.strokeStyle = m;
		for (let t = 0; t < 4; t++) {
			let n = t % 2 ? 1 : -1, o = i + (r - i) * (.35 + .15 * t);
			e.lineWidth = Math.max(1, c * (.35 - t * .06)), e.beginPath(), e.moveTo(a + n * c * .8, o), e.quadraticCurveTo(a + n * c * 3, o + (r - o) * .3, a + n * c * (4 + t * 1.5), r), e.stroke();
		}
		e.lineWidth = Math.max(1, c * .12);
		for (let t = 0; t < 3; t++) e.beginPath(), e.moveTo(a + (t - 1) * c * 1.6, i), e.quadraticCurveTo(a + (t - 1) * c * 2.2 + k * .2 * jp(g * 9 + t), i + k * (.6 + .3 * t), a + (t - 1) * c * 1.9, i + k * (1 + .45 * t)), e.stroke();
	}
	if (z === 3) {
		e.globalAlpha = s * .7, e.strokeStyle = Md("#3f6a2a", "#06080a", l * .6), e.lineWidth = Math.max(1, k * .05);
		for (let t = 0; t < 9; t++) {
			let a = n * (q(t * .577 - o * .45, 1.2) - .1);
			e.beginPath(), e.moveTo(a, i), e.bezierCurveTo(a + k * .4 * jp(t), i + (r - i) * .3, a - k * .4, i + (r - i) * .6, a + k * .2 * jp(t * 3), r), e.stroke();
		}
	}
	for (let t = 0; t < (B ? 18 : 44); t++) {
		let o = q(t * .618, 1);
		e.globalAlpha = s * (.18 + .3 * o) * (1 - .5 * l), J(e, "#e8dcb0", n * q(t * .7071 + a * .004 * (1 + o), 1), i + (r - i) * q(t * .3819 - a * .006 * (.5 + o), 1), 1 + o * 1.6, 1 + o * 1.6);
	}
	e.restore();
}
function mmJAir(e, t) {
	let { w: n, h: r, H: i, Y: a, t: o, dist: s, jungle: c, weather: l, u: k, budget: B } = t;
	if (!c) return;
	e.save();
	let u = mmJMist(l), d = a - i;
	u > .01 && (e.globalAlpha = c * Math.min(1, u) * (1 - .6 * l.light) * .55, X(e, qd(e, i - d * .15, i + d * .7, [0, "#eef4ea00"], [.35, "#eef4eac0"], [1, "#eef4ea00"]), 0, i - d * .15, n, d * .85));
	let f = W((l.light - .3) * 2.2) * (1 - .8 * l.storm);
	if (f > .01) for (let t = 0; t < (B ? 12 : 28); t++) {
		let r = q(t * .618, 1), l = n * q(t * .4142 + o * .006 * (1 + t % 3) * (t % 2 ? 1 : -1) + .03 * jp(o * .7 + t) - s * .05, 1), u = i * (.62 + .3 * q(t * .3819, 1)) + d * (.5 * q(t * .7071, 1) ** 2) + k * .25 * jp(o * .9 + t * 2), p = (.5 + .5 * jp(o * (1.4 + r) + t * 7)) ** 3;
		if (p < .03) continue;
		let m = k * (.18 + .2 * r);
		e.globalAlpha = c * f * p, Zd(e, l, u, m, [[0, "#f4ff9a"], [.3, "#d8ff6a90"], [1, "#c8ff5000"]]), J(e, "#fdffe0", l, u, m * .14, m * .14);
	}
	e.restore();
}
