var mmAmzNow = () => globalThis.mmWorldNow === 2;
function mmJacare(e, t, n, r, i, a, o, s = null, gold = !1) {
	e.save(), e.translate(t, n), e.rotate(s ?? -.05 + .05 * H(i * .61)), e.scale(r * o * .8, r * .8), e.globalAlpha = a;
	let D = gold ? "#b0670c" : "#2a3321", B = gold ? "#f0b030" : "#4d5d34", L = gold ? "#fff2a8" : "#cfc190", S = gold ? "#7c4406" : "#1a2015", w = H(2.6 * i), v = .5 + .5 * H(i * .7);
	e.save(), e.translate(44, 2), e.rotate(.13 * w), Z(e, D, "M0 -13Q40 -11 72 -5Q98 -1 128 2Q98 6 72 8Q40 12 0 12Z"), Z(e, B, "M2 -11Q40 -9 72 -4Q98 0 126 2Q90 -2 70 -2Q40 -5 2 -6Z");
	for (let t = 0; t < 8; t++) Y(e, S, 4 + t * 15, -11.5 + t * 1.15, 10 + t * 15, -19.5 + t * 2, 16 + t * 15, -10.5 + t * 1.2);
	e.restore(), Z(e, S, "M22 8Q34 26 20 32L8 30Q16 21 9 10Z"), Z(e, D, "M-72 -8Q-40 -21 0 -19Q32 -17 48 -11L48 12Q20 20 -20 19Q-56 17 -74 8Z"), Z(e, L, "M-72 6Q-40 16 -10 17Q26 17 48 10L48 14Q20 22 -20 21Q-56 19 -74 9Z"), Z(e, B, "M-68 -9Q-30 -20 10 -19Q32 -17 46 -12Q10 -15 -68 -6Z");
	for (let t = 0; t < 11; t++) J(e, S, -62 + t * 10.5, -17.5 + .6 * Math.abs(t - 5), 3.4, 2.4), J(e, B, -62.6 + t * 10.5, -18.4 + .6 * Math.abs(t - 5), 1.4, 1);
	Z(e, S, "M-50 10Q-43 27 -57 31L-66 29Q-57 22 -61 12Z"), e.save(), e.translate(-72, 0), e.rotate(-.05 * v), Z(e, D, "M2 -11Q-20 -15 -40 -10Q-60 -7 -68 -3Q-64 2 -40 1Q-20 2 2 5Z"), Z(e, B, "M0 -10Q-20 -13 -40 -9Q-58 -6 -66 -3Q-50 -6 -40 -6Q-20 -8 0 -6Z");
	for (let t = 0; t < 8; t++) Y(e, "#f4f0dc", -61 + t * 7, .5, -58.5 + t * 7, 4.5, -56 + t * 7, .5);
	e.save(), e.rotate(.12 * v), Z(e, L, "M2 5Q-25 5 -64 1Q-62 6 -40 8Q-20 11 2 12Z");
	for (let t = 0; t < 7; t++) Y(e, "#f4f0dc", -58 + t * 7, 3, -55.5 + t * 7, -.5, -53 + t * 7, 3);
	e.restore(), J(e, D, -10, -12, 8.5, 6.5), J(e, gold ? "#fff6b0" : "#e8c43a", -10, -14, 3.4, 2.8), J(e, "#111", -10, -14, 1, 2.5), J(e, D, -63, -5, 3.6, 2.6), J(e, S, -64, -6.5, 1, .8), e.restore(), e.restore();
}
function mmBoto(e, t) {
	let { x: n, angle: r, dir: i, scale: a, beat: o } = t, g = t.gold, P = g ? "#f0b030" : "#d9808f", Q = g ? "#ffe07a" : "#f2b5bf", R = g ? "#fff6c8" : "#fbe1e4", S = g ? "#b0670c" : "#b55d6c";
	e.save(), e.translate(n, t.cy), e.scale(i * a, a), e.rotate(r), e.save(), e.translate(-42, 4), e.rotate(.44 * H(o - .82) - .24 * r), Z(e, S, "M8-9Q-19-5-37 4Q-53-5-70-1Q-58 11-41 10Q-45 19-59 25Q-38 30-28 12Q-12 6 9 8Z"), e.restore(), Z(e, S, "M14 8Q6 24 -6 28Q4 14 2 8Z"), Z(e, P, "M-46 4Q-30-12 0-16Q22-20 38-15Q52-11 55-4Q68-4 86-1Q88 2 84 4Q68 6 55 6Q40 16 10 16Q-25 16-46 6Z"), Z(e, R, "M-40 7Q-20 14 10 15Q36 15 52 6Q62 6 82 3Q68 7 55 8Q40 18 10 18Q-25 17-40 7Z"), Z(e, Q, "M-30-6Q0-16 36-13Q10-10-30-2Z"), Y(e, S, -8, -15, 4, -21, 16, -16), Z(e, S, "M20 9Q14 24 2 28Q10 16 8 9Z"), J(e, "#3a1a22", 45, -6, 1.7, 1.7), J(e, "#ffffff", 45.5, -6.6, .6, .6), e.restore();
}
function mmGullPal(e, t) {
	if (e.world !== 2) return null;
	return Math.floor(t.slot || 0) % 2 ? {
		k: 2,
		wf: "#15151a",
		wn: "#1f1f26",
		tip: "#0c0c10",
		bd: "#1a1a1f",
		bl: "#fff4d0",
		bk: "#26262c",
		bs: "#0e0e12",
		hd: "#1c1c22",
		ft: "#5a7ad0"
	} : {
		k: 1,
		wf: "#2c6fd1",
		wn: "#e0322a",
		tip: "#1d4fa8",
		bd: "#d42a22",
		bl: "#e5402e",
		bk: "#f2c230",
		bs: "#2c6fd1",
		hd: "#e0322a",
		ft: "#5a4a48"
	};
}
