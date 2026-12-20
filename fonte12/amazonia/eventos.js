// Maré Mansa · Amazônia: eventos do rio.
// Piracema: o Fishing Rush da Amazônia (Jacaré Dourado). Enquanto dura, cardumes saltam rio acima.
// Pororoca: na parte baixa do rio (Boca do Rio-Mar, Encontro das Águas, Igapó) as ondas ficam mais fortes que numa tempestade. Só visual.
// Encontro das Águas: de tempos em tempos a faixa escura do Rio Negro avança sobre o Solimões. Só visual.
var mmEvSeen = {};
function mmEvHash(e, t) {
	let n = Math.sin(e * 12.9898 + t * 78.233) * 43758.5453;
	return n - Math.floor(n);
}
// pororoca: a cada 12 min (tempo de jogo), dura 36 s
function mmPoro(t, d) {
	if (mmJPlace(d) > 2) return null;
	let s = Math.floor(t / 720), a = t - (s * 720 + 40 + mmEvHash(s, 3) * 600);
	return a >= 0 && a < 36 ? { slot: s, age: a, p: a / 36 } : null;
}
// força do mar durante a pororoca: igual ao mar agitado da tempestade, só que mais forte
function mmPoroSea(t, d) {
	let e = mmPoro(t, d);
	return e ? 1.6 * Math.min(1, e.age / 5, (36 - e.age) / 7) : 0;
}
// encontro das águas: a cada 9 min, dura 50 s
function mmEnc(t, d) {
	if (mmJPlace(d) !== 1) return 0;
	let s = Math.floor(t / 540), a = t - (s * 540 + 30 + mmEvHash(s, 7) * 420);
	return a >= 0 && a < 50 ? Math.min(1, a / 8, (50 - a) / 8) : 0;
}
function mmEvToast(k, s, a, b) {
	if (mmEvSeen[k] === s || document.hidden) return;
	mmEvSeen[k] = s, globalThis.mmLegToast?.(a, b, "Rio");
}
// piracema: peixes saltando rio acima
function mmJPiracema(e, t) {
	let { w: n, H: i, Y: a, t: s, jungle: c, weather: l, u: k, budget: B } = t;
	if (!c || !globalThis.mmRushOn) return;
	let h = a - i, m = l.light;
	e.save();
	for (let j = 0; j < (B ? 7 : 16); j++) {
		let r = mmEvHash(j, 1), z = (s * (.36 + .16 * r) + r) % 1, x = n * (((mmEvHash(j, 2) - s * (.025 + .02 * r)) % 1.25 + 1.25) % 1.25 - .12), y = i + h * (.5 + .45 * mmEvHash(j, 4)), sz = k * (.6 + .35 * r) * (.6 + .6 * (y - i) / h);
		if (z < .5) {
			let q = z / .5, hy = Math.sin(Math.PI * q) * sz * 2.6, dx = -sz * 4.5 * q;
			e.save(), e.globalAlpha = c, e.translate(x + dx, y - hy), e.rotate(-Math.cos(Math.PI * q) * .8), J(e, Md(r > .5 ? "#dcd6bc" : "#b8844e", "#05080a", m * .6), 0, 0, sz, sz * .32), Y(e, Md("#7a5a32", "#05080a", m * .7), sz * .8, 0, sz * 1.45, -sz * .38, sz * 1.45, sz * .38), J(e, Md("#fff6e0", "#20242a", m * .7), -sz * .3, -sz * .08, sz * .42, sz * .1), e.restore();
			q < .25 && (e.globalAlpha = c * (1 - q / .25) * .7, J(e, "#e8f4ea", x, y, sz * (1 + 2 * q), sz * .25));
		} else if (z < .72) {
			let q = (z - .5) / .22;
			e.globalAlpha = c * (1 - q) * .75, e.beginPath(), e.ellipse(x - sz * 4.5, y, sz * (.8 + 2.4 * q), sz * (.25 + .6 * q), 0, 0, 6.3), e.strokeStyle = "#e8f4ea", e.lineWidth = Math.max(1, sz * .12), e.stroke();
		}
	}
	e.restore();
}
// pororoca: não desenha nada; só avisa. As ondas vêm da própria física da água (mmPoroSea).
function mmJPororoca(e, t) {
	let { t: s, dist: d, jungle: c } = t;
	c && mmPoro(s, d) && mmEvToast("poro", mmPoro(s, d).slot, "Pororoca!", "A onda do mar sobe o rio com estrondo. Segure o chapéu!");
}
// encontro das águas: espuma e redemoinhos na divisa entre as duas águas
function mmJEncontro(e, t, bx) {
	let { H: i, Y: a, t: s, dist: d, jungle: c, weather: l, u: k, budget: B } = t, K = mmEnc(s, d);
	if (!c || K < .01) return;
	mmEvToast("enc", Math.floor(s / 540), "Encontro das Águas", "O Rio Negro e o Solimões correm lado a lado sem se misturar. Repare na divisa passando pelo barco.");
	let h = a - i, m = l.light, foam = Md("#efe6d0", "#40464e", m * .7);
	e.save(), e.globalAlpha = c * K * .8, e.lineCap = "round";
	for (let j = 0; j < (B ? 6 : 14); j++) {
		let f = (j + .5) / 14, y = i + h * f, x = bx(f), r = k * (.12 + .3 * f), q = s * (1.2 + mmEvHash(j, 5)) + j;
		e.beginPath(), e.ellipse(x, y, r * 1.6, r * .4, 0, q, q + 4.2), e.strokeStyle = foam, e.lineWidth = Math.max(1, k * .05), e.stroke();
	}
	e.restore();
}
