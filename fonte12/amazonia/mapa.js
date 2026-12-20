var mmAh = [[900, 290], [904, 239], [835, 198], [798, 149], [695, 132], [611, 100], [505, 110], [399, 99], [313, 130], [210, 148], [178, 199], [112, 239], [110, 290], [139, 337], [148, 389], [235, 420], [298, 463], [407, 465], [505, 487], [602, 464], [710, 461], [776, 420], [862, 389], [873, 337]],
	mmAmzLab = [[-32, 24, "right"], [0, -24, "center"], [10, -22, "left"], [-12, -22, "center"], [14, 28, "left"], [18, 6, "left"], [18, 4, "left"], [-10, 30, "right"], [0, -24, "center"], [0, -24, "center"], [-8, -26, "right"], [-20, 5, "right"]];
var mmAmzMapCv;
function mmAmzMap() {
	if (mmAmzMapCv) return mmAmzMapCv;
	let e = document.createElement("canvas");
	e.width = 2e3, e.height = 1120;
	let n = e.getContext("2d"), r = Kd(2424), P = (e) => rh(e, 2), RW = 2 * Math.PI;
	n.scale(2, 2), n.lineJoin = "round", n.lineCap = "round";
	X(n, qd(n, 0, 560, [0, "#0e3a25"], [.5, "#185330"], [1, "#0b301f"]), 0, 0, 1e3, 560);
	let crowns = ["#1b5a33", "#226739", "#2c7640", "#164c2b", "#37843f", "#1f6236", "#2a6e35"];
	for (let e = 0; e < 1700; e++) {
		let t = r() * 1030 - 15, i = r() * 590 - 15, a = 3.5 + r() ** 2 * 8, o = crowns[Math.floor(r() * crowns.length)], c = r() * RW;
		J(n, "#061c1066", t + 2, i + 3, a * 1.5, a * 1.2);
		for (let e = 0; e < 3; e++) J(n, o, t + Math.cos(c + e * 2.1) * a * .55, i + Math.sin(c + e * 2.1) * a * .45, a, a * .88);
		J(n, "#a6dc6a24", t - a * .4, i - a * .45, a * .62, a * .5);
	}
	for (let e = 0; e < 26; e++) oh(n, "#e9ffd012", 1, e * 40, 0, e * 40, 560), oh(n, "#e9ffd012", 1, 0, e * 40, 1e3, e * 40);
	let river = (e, t, i) => {
		for (let [a, o] of [[t + 12, "#051a0e80"], [t + 4, "#6f8f4699"], [t, i], [Math.max(1.5, t * .2), "#ffffff16"]]) n.beginPath(), e(), n.strokeStyle = o, n.lineWidth = a, n.stroke();
	};
	for (let [e, t, i, a, o, s] of [
		[900, 290, 960, 330, 1010, 300],
		[611, 100, 598, 40, 650, -10],
		[210, 148, 165, 70, 110, -10],
		[148, 389, 60, 420, -10, 470],
		[505, 487, 520, 530, 500, 570],
		[776, 420, 860, 470, 1010, 520],
		[313, 130, 268, 60, 300, -10]
	]) river(() => (n.moveTo(e, t), n.quadraticCurveTo(i, a, o, s)), e === 900 ? 34 : 9, e === 900 ? "#9a7444" : e === 614 || e === 768 ? "#26322d" : "#86663b");
	let water = ["#9a7444", "#9a7444", "#2a3530", "#3c6a49", "#7c603a", "#8a6a3e", "#31413b", "#9a7a48", "#3d8c87", "#8f6c40", "#1f2b2a", "#8a6a3e"], seg = (e, t, i = 0) => {
		n.beginPath();
		for (let a = 0; a <= 40; a++) {
			let o = e + (t - e) * a / 40, [s, c] = P(o);
			if (i) {
				let [e, t] = P(o + .02), a = Math.hypot(e - s, t - c) || 1;
				s += -(t - c) / a * i, c += (e - s) / a * i;
			}
			n.lineTo(s, c);
		}
	};
	for (let [e, t] of [[40, "#051a0e8c"], [31, "#6f8f46aa"], [27, "#c2a5664d"]]) {
		seg(0, 24.01), n.strokeStyle = t, n.lineWidth = e, n.stroke();
	}
	for (let e = 0; e < 12; e++) seg(e * 2 - .05, e * 2 + 2.05), n.strokeStyle = water[e], n.lineWidth = 24, n.stroke(), seg(e * 2 - .05, e * 2 + 2.05, -3), n.strokeStyle = "#ffffff12", n.lineWidth = 9, n.stroke();
	seg(2.2, 3.9, 6), n.strokeStyle = "#1d2622", n.lineWidth = 11, n.stroke();
	for (let e = 0; e < 9; e++) {
		let [t, i] = P(5.6 + e * .32), a = (e % 3 - 1) * 7;
		J(n, "#2f7d34", t + a, i - a * .6, 6.5, 4.6), J(n, "#7cc552", t + a - .8, i - a * .6 - .8, 5.4, 3.7), Y(n, "#3c6a49", t + a, i - a * .6, t + a + 6, i - a * .6 - 2, t + a + 6, i - a * .6 + 1.4), e % 4 == 1 && J(n, "#ff9ccf", t + a - 1, i - a * .6 - 1, 2.2, 1.8);
	}
	for (let e = 0; e < 7; e++) {
		let [t, i] = P(16.6 + e * .12);
		oh(n, "#effffbcc", 2.2, t - 9, i - 2 + e % 2 * 3, t + 9, i + 2 - e % 2 * 3);
	}
	for (let e = 0; e < 6; e++) {
		let [t, i] = P(16.4 + e * .25);
		J(n, "#5f6a66", t + (e % 2 ? 14 : -14), i + 3, 5, 3.5), J(n, "#8e9a94", t + (e % 2 ? 13 : -15), i + 2, 3.4, 2.2);
	}
	for (let e = 0; e < 3; e++) {
		let [t, i] = P(14.7 + e * .28);
		J(n, "#e8cf8e", t + 16, i - 14 + e * 2, 13, 6), J(n, "#3d6b3c", t + 14 + e * 3, i - 16 + e * 2, 3.4, 2.6), J(n, "#86a65a", t + 14 + e * 3, i - 16.5 + e * 2, 2.2, 1.6);
	}
	for (let e = 0; e < 26; e++) {
		let [t, i] = P(19.4 + r() * 2.2), a = t + r() * 70 - 35, o = i + r() * 50 - 25, s = n.createRadialGradient(a, o, 0, a, o, 5);
		s.addColorStop(0, "#f4ff8cee"), s.addColorStop(1, "#d8ff5a00"), J(n, s, a, o, 5, 5), J(n, "#fbffd0", a, o, .9, .9);
	}
	{
		let [e, t] = P(12.9);
		n.save(), n.translate(e + 3, t + 2), n.rotate(-.3), Z(n, "#ffa7c6", "M-11 2Q-4-7 7-4Q11-3 14-6Q13-1 9 0Q2 2-4 4Q-8 5-11 2Z"), Z(n, "#ffd3e2", "M-8 0Q-2-5 6-3Q1-2-8 0Z"), n.restore();
	}
	{
		let [e, t] = P(10.6);
		n.save(), n.translate(e + 15, t - 4), n.rotate(.4), Z(n, "#2f4a24", "M-16 0Q-12-3-4-3L8-3Q14-2 17 0Q14 2 8 3L-4 3Q-12 3-16 0Z"), J(n, "#d9e27a", 9, -1.5, 1.1, .9), n.restore();
	}
	{
		let [e, t] = P(23.4);
		n.save(), n.translate(e + 14, t + 4), X(n, "#6b4a2c", -2, -3, 18, 5), X(n, "#4a321d", 1, 2, 2, 6), X(n, "#4a321d", 11, 2, 2, 6), n.restore();
		let i = e + 52, a = t + 26;
		for (let [e, t, r] of [[-7, 0, "#5a3a22"], [7, 0, "#5a3a22"], [0, 2, "#6b4a2c"]]) Y(n, r, i + e - 3, a + 10, i + e * .3, a - 20, i + e + 3, a + 10);
		for (let [e, t, r, o] of [[0, -34, 26, "#164c2b"], [-12, -28, 16, "#226739"], [13, -29, 17, "#1f6236"], [0, -38, 18, "#2c7640"], [-4, -42, 9, "#5aa04f55"]]) J(n, o, i + e, a + t, r, r * .7);
	}
	for (let e of t.slice(24)) {
		let [t, i] = P(e.mid), a = mmAmzLab[e.id - 24], o = t + a[0], s = i + a[1];
		n.textAlign = a[2], n.font = "900 14px Nunito", n.strokeStyle = "#0b2616", n.lineWidth = 5, n.strokeText(e.name, o, s), n.fillStyle = eh, n.fillText(e.name, o, s);
	}
	n.save(), n.translate(345, 300);
	for (let e = 0; e < 8; e++) n.rotate(Math.PI / 4), Y(n, e % 2 ? "#2d6b3e" : "#1c4f2d", -9, 0, 0, e % 2 ? -33 : -50, 10, 0), Y(n, $m, 0, 0, 0, e % 2 ? -33 : -50, 9, 0);
	n.restore(), n.textAlign = "center", n.font = "bold 13px Georgia,serif", n.fillStyle = eh;
	for (let [e, t, i] of [["N", 345, 236], ["S", 345, 372], ["O", 281, 305], ["L", 409, 305]]) n.fillText(e, t, i);
	for (let e = 0; e <= 1; e++) {
		n.beginPath();
		for (let e = 0; e <= 480; e++) n.lineTo(...P(e / 20));
		e ? (n.setLineDash([7, 10]), n.strokeStyle = "#ffe6a4", n.lineWidth = 2.4) : (n.setLineDash([]), n.strokeStyle = "#0a24184d", n.lineWidth = 5), n.stroke();
	}
	return n.setLineDash([]), mmAmzMapCv = e;
}
