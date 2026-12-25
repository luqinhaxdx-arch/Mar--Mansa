// ======================================================== a vegetação da Enseada das Velas: só existe nessa ilha
// Tudo ali cresceu com o vento, que sopra sempre para o mesmo lado (-x, o mesmo vento da chuva):
// veleira = árvore de tronco de mastro, com folhas grandes que enchem como velas; leque = folhas em leque, de frente para o vento;
// vergada = arbusto deitado pelo vento; lirio = lírio-vela; flamula = capim de bandeirinhas; almofada = montinho florido da costa.
const COR_VELAS = {
	veleira: ["#e0873f", "#cf5b41", "#f0b04e", "#f6dfb4", "#dc6f4a", "#eaa04a"], leque: ["#5fae98", "#74bc9a", "#4f9f92"], vergada: ["#86b592", "#72a78c", "#9cc49a", "#7fae84"],
	lirio: ["#fffaf0", "#fff1d6", "#ffd9c8"], flamula: ["#f08a62", "#f3b557", "#e8705a", "#fbe3b4"], almofada: ["#f29bb0", "#f6b3bd", "#e88aa8", "#f7c6c0"]
};
const CASCA_VELAS = "#b98a68", BROTO = "#a4dba0", BROTO2 = "#c2e6a4";
// uma folha-vela: presa numa verga que sai do tronco em P, para o lado "az", com comprimento L. Pende da verga e estufa com o vento
function velaViva(m, P, az, L, { sobe = .5, desce = .85, barriga = .16, cor = [1, 1, 1], nu = 8, nw = 5, ve = .03, fino = true, casca = CASCA_VELAS, grosso = .02 } = {}) {
	const d = [cos(az), 0, sin(az)], n = [-sin(az), 0, cos(az)], b = typeof cor === "string" ? tinta(cor) : cor, V = (u) => [P[0] + d[0] * L * u, P[1] + L * (sobe * u - .2 * u * u), P[2] + d[2] * L * u];
	const f = (u, w) => { const p = V(.06 + .94 * u), q = L * desce * (.16 + .84 * sin(min(1, u * 1.12) * PI / 2)) * (1 - .3 * suave(.82, 1, u)) * w * (1 - .1 * sin(PI * u) * w) * (1 + .075 * w * abs(sin(u * PI * nu / 2))), e = L * barriga * sin(PI * min(1, .06 + w * .84)) * sin(PI * (.12 + .8 * u)); return [p[0] + n[0] * e + d[0] * L * .1 * w * u, p[1] - q, p[2] + n[2] * e + d[2] * L * .1 * w * u]; };
	m.tubo([0, .3, .65, 1.05].map(V), (t) => L * grosso * (1.5 - t), casca, fino ? 6 : 4);
	const ids = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nw; j++) { const u = i / nu, w = j / nw, e = .02, A = menos(f(u + e, w), f(u - e, w)), B_ = menos(f(u, w + e), f(u, w - e)); let g = um(cruz(A, B_)); if (g[2] < 0) g = [-g[0], -g[1], -g[2]]; g = um([g[0], g[1] * .6 + .5, g[2]]); const beira = w > .99 || u > .99, t = (.74 + .36 * w) * (fino && i % 2 ? .9 : 1.03) * (beira ? 1.13 : 1) * (u < .08 ? .82 : 1); ids.push(m.v(f(u, w), g, b.map((c) => c * t), ve * (.15 + .85 * w * (.4 + .6 * u)))); }
	for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) { const a = i * (nw + 1) + j; m.f4(ids[a], ids[a + 1], ids[a + nw + 2], ids[a + nw + 1]); }
	// nervuras: é folha, não pano. Saem da verga e vão até a ponta de cada gomo
	if (fino) { const veia = typeof cor === "string" ? "#" + rgb(cor).map((v) => Math.round(v * .8).toString(16).padStart(2, "0")).join("") : "#c4c4c4"; for (let i = 2; i < nu; i += 2) m.tubo(Array.from({ length: nw + 1 }, (_, j) => f(i / nu, j / nw)), (t) => L * .0085 * (1.2 - t * .8), veia, 3, { vento: (t) => ve * (.15 + .85 * t * (.4 + .6 * i / nu)) }); }
}
const rosinha = (m, p, r, c, n_ = 6) => { for (let i = 0; i < n_; i++) { const a = i * 2.4 + p[0] * 31 + p[1] * 17, h = .25 + .75 * i / n_, d = um([cos(a) * (1.2 - h), h, sin(a) * (1.2 - h)]), l = [-sin(a), .12, cos(a)], t = r * m.vai(.85, 1.2), k = c.map((v) => v * (.74 + .4 * h)), n = um([d[0] * .5, .8, d[2] * .5]), A = m.v(p, n, k.map((v) => v * .75)), B_ = m.v(soma3(soma3(p, d, t * .55), l, t * .34), n, k, .004), C = m.v(soma3(p, d, t * 1.15), n, k.map((v) => v * 1.22), .008), D = m.v(soma3(soma3(p, d, t * .55), l, -t * .34), n, k, .004); m.f3(A, B_, C), m.f3(A, C, D); } };
const brotos = (m, p, r, q) => { for (let i = 0; i < q; i++) { const a = i * 2.4 + p[1] * 9; rosinha(m, [p[0] + cos(a) * r * .5, p[1] + m.vai(-.5, .5) * r, p[2] + sin(a) * r * .5], r * 1.7, tinta(i % 2 ? BROTO : BROTO2)); } };
Object.assign(MOLDES, {
	veleira(m, fino) {
		const T = (t) => [-.012 + .05 * sin(t * 3.4) - .1 * t * t, -.04 + 1.02 * t, .018 * sin(t * 5)], F = { nu: fino ? 8 : 3, nw: fino ? 5 : 2, fino, ve: .016 };
		m.tubo(Array.from({ length: fino ? 9 : 5 }, (_, i, a) => T(i / (fino ? 8 : 4))), (t) => .03 * (1 - t * .78), CASCA_VELAS, fino ? 8 : 5); if (fino) { for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3; m.tubo([[cos(a) * .015, .05, sin(a) * .015], [cos(a) * .045, .0, sin(a) * .045], [cos(a) * .075, -.035, sin(a) * .075]], (t) => .017 * (1 - t * .6), CASCA_VELAS, 5); } for (const t of [.14, .24, .33]) m.em(...T(t), () => m.aro(.031 * (1 - t * .6), .0045, "#e6cf9d", { n: 10, lados: 4 }), { rx: PI / 2 }); }
		// [altura no tronco, para que lado, tamanho]: as grandes vão com o vento, as pequenas equilibram do outro lado
		for (const [t, az, L] of [[.4, PI - .3, .4], [.47, .5, .26], [.55, PI + .5, .36], [.62, -.55, .24], [.68, PI - .55, .3], [.76, .25, .19], [.81, PI + .2, .24], [.92, PI - .1, .15]]) { const p = T(t); m.com({ folha: 1 }, () => velaViva(m, p, az + m.vai(-.12, .12), L * m.vai(.92, 1.08), { ...F, sobe: .5 + .3 * t, grosso: .022 })); fino && brotos(m, p, .03 * (1.2 - .5 * t), 3); }
	},
	leque(m, fino) {
		m.tubo([[0, -.06, 0], [.01, .1, 0], [0, .22, 0]], (t) => .055 - .012 * t, CASCA_VELAS, 7); const N = fino ? 9 : 6, S = fino ? 7 : 3;
		for (let i = 0; i < N; i++) { const a = (i / (N - 1) - .5) * 2.5, z = (i % 2 ? 1 : -1) * .012, h = .5 - .07 * abs(a), P = (t) => { const c = a + a * .28 * t * t; return [sin(c) * t * (h + .42), .18 + cos(c) * t * (h + .42), z * (1 + 2 * t)]; };
			m.tubo([0, .25, .5].map(P), (t) => .013 - .004 * t, "#a9c58a", 5); m.com({ folha: 1 }, () => { const id = []; for (let k = 0; k <= S; k++) { const t = .42 + .58 * k / S, p = P(t), q = P(t + .02), d = um(menos(q, p)), l = [-d[1], d[0], 0], w = .085 * sin(PI * min(1, .13 + .8 * (t - .42) / .58)) ** .7 * (k % 2 && fino ? .9 : 1.06); for (const s of [-1, 0, 1]) id.push(m.v([p[0] + l[0] * w * s, p[1] + l[1] * w * s, p[2] + (s ? .022 : 0)], um([l[0] * s * .3 + d[0] * .1, .55, .8]), [1, 1, 1].map((v) => v * (s ? .74 + .34 * t : 1.32)), .02 * t * t)); } for (let k = 0; k < S; k++) for (let s = 0; s < 2; s++) m.f4(id[k * 3 + s], id[k * 3 + s + 1], id[k * 3 + s + 4], id[k * 3 + s + 3]); }); }
	},
	vergada(m, fino) {
		m.tubo([[.3, -.08, 0], [.16, .12, 0], [-.12, .22, .02], [-.45, .3, 0]], (t) => .04 - .024 * t, CASCA_VELAS, 6);
		nuvemDeFolhas(m, [[.2, .15, .02, .2, .7], [-.04, .25, .1, .24, .68], [-.06, .24, -.13, .22, .68], [-.33, .34, .02, .25, .6], [-.6, .39, .07, .19, .58], [-.8, .41, -.02, .13, .55]], fino ? 40 : 8, [-.2, .2, 0], .34, .016);
		// folhas compridas, todas penteadas para o lado que o vento sopra
		m.com({ folha: 1 }, () => { const B_ = [[.2, .15, .02, .2, .7], [-.04, .25, .1, .24, .68], [-.06, .24, -.13, .22, .68], [-.33, .34, .02, .25, .6], [-.6, .39, .07, .19, .58], [-.8, .41, -.02, .13, .55]]; for (let i = 0; i < (fino ? 210 : 30); i++) { const [x, y, z, R, c] = B_[i % 6], a = m.r() * 6.283, h = m.vai(-.3, 1), q = sqrt(1 - h * h), d = [cos(a) * q, h, sin(a) * q], p = [x + d[0] * R * .95, y + d[1] * R * c * .95, z + d[2] * R * .95], v = um([-1 + d[0] * .45, .22 + d[1] * .55, d[2] * .6]), l = um(cruz(v, d)), t = R * m.vai(.5, .8) * (fino ? 1 : 1.6), k = .66 + .42 * suave(-.4, 1, h) + m.vai(-.08, .1), n = um([d[0] * .6, d[1] * .6 + .5, d[2] * .6]), g = (s, w, e) => m.v(soma3(soma3(p, v, t * s), l, t * w), n, [k * e, k * e, k * e], .016 + .012 * s); const A = g(0, 0, .8), E = g(.45, .2, 1), F = g(1, 0, 1.28), G = g(.45, -.2, .92); m.f3(A, E, F), m.f3(A, F, G); } });
	},
	lirio(m) {
		m.com({ vento: .012 }, () => { for (let i = 0; i < 6; i++) { const a = i * 1.05 + .4, L = m.vai(.3, .44), dx = cos(a), dz = sin(a), id = []; for (const [t, l, h] of [[.1, .3, .12], [.5, 1, .3], [.85, .6, .27]]) for (const s of [-1, 0, 1]) id.push(m.v([dx * L * t - dz * s * l * .1, h * L * 1.9 + abs(s) * .02, dz * L * t + dx * s * l * .1], um([-dz * s * .4, .9, dx * s * .4]), tinta(s ? "#5a9f86" : "#7dbb96"))); const p = m.v([dx * L, L * .42, dz * L], [0, 1, 0], tinta("#7dbb96")); for (let r = 0; r < 2; r++) for (let s = 0; s < 2; s++) m.f4(id[r * 3 + s], id[r * 3 + s + 1], id[r * 3 + s + 4], id[r * 3 + s + 3]); m.f3(id[6], id[7], p), m.f3(id[7], id[8], p); } });
		for (const [x, z, h, g, s] of [[0, 0, .92, .1, 1], [.17, .1, .7, -.5, .85], [-.16, .08, .62, .6, .8], [.03, -.17, .78, -.2, .9]]) { m.tubo([[x * .3, 0, z * .3], [x * .8, h * .55, z * .8], [x, h, z]], .014, "#7dbb96", 5, { vento: (t) => .04 * t }); // o copo branco é uma velinha: alto de um lado, de ponta fina
			m.em(x, h - .03, z, () => { m.com({ folha: 1, vento: .04 }, () => { const N = 8, K = 4, id = [], f = (u, w) => { const c = (u - .5) * 3.6, r = .022 + .085 * sin(min(1, w * 1.25) * PI * .62) * (1 - .55 * suave(.6, 1, w)); return [sin(c) * r * (1 - .6 * suave(.7, 1, w)) - .05 * w * w, w * .3 * (1 - .52 * abs(u * 2 - 1) ** 1.6), -cos(c) * r]; }; for (let i = 0; i <= N; i++) for (let j = 0; j <= K; j++) { const c = (i / N - .5) * 3.6, t = .82 + .24 * j / K; id.push(m.v(f(i / N, j / K), um([sin(c) * .4, .6, .55]), [t, t, t])); } for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j; m.f4(id[a], id[a + 1], id[a + K + 2], id[a + K + 1]); } }); m.com({ vento: .04 }, () => m.em(-.004, .085, -.01, () => m.bola(.017, .075, .017, "#f1b840", { n: 5 }))); }, { ry: g, s: s * 1.15, rz: .12 }); }
	},
	flamula(m) {
		for (let i = 0; i < 7; i++) { const a = i * 2.4, R = .05 + .13 * m.r(), h = m.vai(.72, 1.05), x = cos(a) * R, z = sin(a) * R, P = (t) => [x * (1 + .4 * t) - .2 * h * t * t, h * t, z * (1 + .4 * t)]; m.tubo([0, .35, .7, 1].map(P), (t) => .011 * (1 - t * .6), "#a9bf7c", 4, { vento: (t) => .07 * t * t });
			m.com({ folha: 1 }, () => { for (let k = 0; k < 5; k++) { const t = .5 + k * .115, p = P(t), s = .115 * (1.25 - t * .55), v = .07 * t * t, o = m.vai(-.35, .35), n = [.1, .6, .75], c = .84 + .22 * t; m.f3(m.v(p, n, [c, c, c].map((q) => q * .84), v), m.v([p[0] + .015, p[1] - s * .62, p[2]], n, [c, c, c].map((q) => q * .9), v), m.v([p[0] - s * 1.15, p[1] - s * .42, p[2] + s * o], n, [c * 1.1, c * 1.1, c * 1.1], v * 1.35)); } }); }
		for (let i = 0; i < 6; i++) { const a = i * 1.05 + .5, h = m.vai(.25, .4), w = .025, dx = cos(a), dz = sin(a); m.com({ vento: .02 }, () => m.f3(m.v([dx * .03 - dz * w, 0, dz * .03 + dx * w], [0, 1, 0], tinta("#7da870")), m.v([dx * .03 + dz * w, 0, dz * .03 - dx * w], [0, 1, 0], tinta("#7da870")), m.v([dx * .2 - .06, h, dz * .2], [0, 1, 0], tinta("#b9cf88")))); }
	},
	almofada(m) {
		m.em(0, 0, 0, () => m.bola(.34, .2, .32, "#6fae80", { n: 7, tom: (d) => .7 + .4 * d[1], onde: (d) => 1 + .06 * sin(d[0] * 9) * sin(d[2] * 8) }));
		for (let i = 0; i < 17; i++) { const a = i * 2.4, q = .29 * sqrt((i + .5) / 17), x = cos(a) * q, z = sin(a) * q, y = .2 * sqrt(max(.05, 1 - (q / .35) ** 2)), h = m.vai(.09, .17); m.vara([x, y - .03, z], [x * 1.16, y + h, z * 1.16], .006, "#8fbf83", 3); m.com({ folha: 1, vento: .015 }, () => m.em(x * 1.16, y + h, z * 1.16, () => m.bola(.045, .036, .045, [1, 1, 1], { n: 4, q: .06, tom: (d) => .84 + .22 * d[1] }))); }
	}
});

// ---------- a Vela-mãe: a maior árvore da ilha, no alto do morro. É ela que se vê de longe, como o farol nas Ilhas do Norte
// Tem um oco entre as raízes e galhos deitados: lugares guardados para bichos que vão morar ali
const VELA_MAE = { alto: 13.4, tronco: .82, oco: .55 };
function velaMae(m) {
	const T = (t) => [.35 * sin(t * 3.1) - 1.5 * t * t, -.3 + VELA_MAE.alto * t, .25 * sin(t * 4.4)], R = (t) => .74 * (1 - t) ** .8 + .07 + .34 * max(0, 1 - t * 9) ** 2, C = CASCA_VELAS, C2 = "#a67858", nT = 26, nA = 20, id = [];
	for (let i = 0; i <= nT; i++) for (let j = 0; j <= nA; j++) { const t = (i / nT) ** 1.25, a = j / nA * 2 * PI, p = T(t), s = 1 + .07 * sin(a * 5 + t * 6) + .035 * sin(a * 11 + t * 15), r = R(t) * s, c = tinta(j % 4 < 2 ? C : C2).map((v) => v * (.86 + .24 * min(1, t * 4)) * (1 + .1 * sin(a * 5 + t * 6))); id.push(m.v([p[0] + cos(a) * r, p[1], p[2] + sin(a) * r], [cos(a), .08, sin(a)], c)); }
	for (let i = 0; i < nT; i++) for (let j = 0; j < nA; j++) { const a = i * (nA + 1) + j; m.f4(id[a], id[a + nA + 1], id[a + nA + 2], id[a + 1]); }
	for (let i = 0; i < 8; i++) { const a = i * .785 + .39 + .1 * sin(i * 3), L = 1.5 + .45 * sin(i * 2.3); m.tubo([[cos(a) * .55, .95, sin(a) * .55], [cos(a) * .9, .32, sin(a) * .9], [cos(a + .12) * L, .02, sin(a + .12) * L], [cos(a + .3) * L * 1.35, -.24, sin(a + .3) * L * 1.35]], (t) => .24 * (1 - t * .72), i % 2 ? C : C2, 8); }
	// o oco, virado para a trilha
	m.em(.02, .52, .92, () => { m.torno([[.001, .0], [.3, .0], [.36, .05]], "#4a342c", 14), m.aro(.36, .085, C2, { n: 16, lados: 7 }); }, { rx: PI / 2 - .12, s: .92 });
	for (const [t, r] of [[.2, .06], [.215, .06], [.23, .06], [.34, .05], [.355, .05]]) m.em(...T(t), () => m.aro(R(t) * 1.04, r, TOM.corda, { n: 22, lados: 6 }), { rx: PI / 2 });
	const G = [[.3, PI - .35, 5.4, "#d9693f"], [.36, .45, 3.7, "#f0b04e"], [.44, PI + .5, 5, "#efa148"], [.5, -.5, 3.4, "#cf5b41"], [.56, PI - .5, 4.3, "#f6dfb4"], [.62, .3, 2.9, "#e0873f"], [.68, PI + .3, 3.7, "#d9693f"], [.75, -.35, 2.2, "#f6dfb4"], [.8, PI - .2, 2.8, "#f0b04e"], [.88, PI + .4, 2, "#cf5b41"], [.95, PI, 1.4, "#efa148"]];
	for (const [t, az, L, cor] of G) { const p = T(t); velaViva(m, p, az, L, { cor, nu: 14, nw: 9, ve: .11, sobe: .42 + .3 * t, desce: .74, barriga: .17, grosso: .026 }); for (let i = 0; i < 7; i++) { const a = i * 2.4 + t * 20, r = R(t) + .16; rosinha(m, [p[0] + cos(a) * (r - .2), p[1] + m.vai(-.3, .3), p[2] + sin(a) * (r - .2)], m.vai(.4, .62), tinta(i % 2 ? BROTO : BROTO2), 8); } }
	// dois galhos deitados, baixos e lisos, bons de pousar
	for (const [t, a, L] of [[.2, .75, 2.3], [.24, PI - .9, 2.6]]) { const p = T(t); m.tubo([0, .4, .8, 1].map((u) => [p[0] + cos(a) * L * u, p[1] + .5 * u - .25 * u * u, p[2] + sin(a) * L * u]), (u) => .15 * (1 - u * .62), C2, 7); brotos(m, [p[0] + cos(a) * L, p[1] + .3, p[2] + sin(a) * L], .22, 5); }
	return { oco: [.02, .5, 1.1], galhos: [[.2, .75, 1.5], [.24, PI - .9, 1.7]].map(([t, a, u]) => { const p = T(t); return [p[0] + cos(a) * u, p[1] + .42, p[2] + sin(a) * u]; }) };
}
