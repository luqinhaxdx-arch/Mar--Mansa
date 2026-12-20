var mmAmzNow = () => globalThis.mmWorldNow === 2;
function mmJacare(e, t, n, r, i, a, o, s = null, gold = !1) {
	e.save(), e.translate(t, n), e.rotate(s ?? -.05 + .05 * H(i * .61)), e.scale(r * o * .8, r * .8), e.globalAlpha = a, e.lineJoin = "round", mmArtJacare(e, i, gold), e.restore();
}
function mmBoto(e, t) {
	let { x: n, angle: r, dir: i, scale: a, beat: o } = t, g = t.gold;
	if (!g) return e.save(), e.translate(n, t.cy), e.scale(i * a, a), e.rotate(r), e.scale(-.74, .74), e.lineJoin = "round", mmArtBotoBody(e, o / 9), e.restore();
	let P = g ? "#f0b030" : "#d9808f", Q = g ? "#ffe07a" : "#f2b5bf", R = g ? "#fff6c8" : "#fbe1e4", S = g ? "#b0670c" : "#b55d6c";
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
