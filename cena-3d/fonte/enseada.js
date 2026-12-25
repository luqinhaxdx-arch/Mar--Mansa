// ======================================================== Ilhas do Norte: a enseada do começo do jogo
// Dois braços de terra abraçam o barco: à direita a prainha com a casa do pescador, o cais e o farol no morro; à esquerda o bosque.
// Tudo aqui usa as medidas de quem olha da vista normal: x para a direita, z negativo para o fundo, em metros.
const TOM = {
	cal: "#fbf0d8", cal2: "#e6dac2", vermelho: "#de624c", vermelho2: "#b94a45", telhas: ["#ea8059", "#e2744f", "#d9694c", "#ef8d66", "#cf5f49"], madeiras: ["#d9a066", "#cf955c", "#c48a55", "#b97f4e"], escura: "#75534a", ripa: "#a97351",
	porta: "#5aa7b5", porta2: "#3a7f94", ferro: "#3d5a66", latao: "#e8b552", vidro: "#ffe9a8", corda: "#e6cf9d", pedras: ["#b9c4b8", "#a7b5ae", "#8fa5a4", "#c6cdbd", "#9aaca6"], amarelo: "#f1bf5b"
};
const um_de = (m, l) => l[floor(m.r() * l.length)];

// ---------- peças pequenas
const janela = (m, w, h, { venezianas = true, flores = true, redonda = false } = {}) => { // de frente para +z
	if (redonda) { m.com({ luz: 1 }, () => m.em(0, 0, .02, () => m.torno([[w * .5, 0], [.001, .02]], TOM.vidro, 18), { rx: PI / 2 })); m.em(0, 0, .05, () => m.aro(w * .53, .065, TOM.cal2, { n: 20 })); m.bloco(w, .045, .05, TOM.cal2, .015), m.bloco(.045, w, .05, TOM.cal2, .015); return; }
	m.com({ luz: 1 }, () => m.bloco(w, h, .04, TOM.vidro, .01, { q: 0 }));
	for (const s of [-1, 1]) m.em(s * (w / 2 + .04), 0, .04, () => m.bloco(.1, h + .18, .13, TOM.madeiras[1], .025)), m.em(0, s * (h / 2 + .04), .04, () => m.bloco(w + .18, .1, .13, TOM.madeiras[1], .025));
	m.em(0, 0, .035, () => { m.bloco(.05, h, .06, TOM.madeiras[0], .015), m.em(0, h * .12, 0, () => m.bloco(w, .05, .06, TOM.madeiras[0], .015)); }); m.em(0, h / 2 + .15, .07, () => m.bloco(w + .34, .08, .2, TOM.ripa, .025));
	if (venezianas) for (const s of [-1, 1]) m.em(s * (w / 2 + .1 + w * .27), 0, .05, () => { const a = w * .5; for (const l of [-1, 1]) m.em(l * a * .44, 0, 0, () => m.bloco(a * .16, h + .12, .08, TOM.porta2, .02)); for (const l of [-1, 0, 1]) m.em(0, l * h * .5, 0, () => m.bloco(a, .1, .08, TOM.porta2, .02)); for (let i = 0; i < 9; i++) m.em(0, -h * .43 + i * h * .108, .005, () => m.bloco(a * .78, h * .085, .035, TOM.porta, .012), { rx: -.5 }); }, { ry: -s * .14 });
	if (flores) m.em(0, -h / 2 - .2, .18, () => { m.bloco(w + .3, .24, .3, TOM.madeiras[2], .04), m.em(0, .02, .16, () => m.bloco(w + .34, .05, .04, TOM.ripa, .015)); m.finge(() => { for (let i = 0; i < 9; i++) { const x = (i / 8 - .5) * (w + .12); m.em(x, .16 + m.vai(-.03, .05), m.vai(-.06, .08), () => m.bola(.11, .1, .11, i % 2 ? "#7fb283" : "#8fbf7f", { n: 5 })); m.em(x + m.vai(-.05, .05), .27 + m.vai(-.03, .06), m.vai(.0, .13), () => m.bola(.065, .05, .065, um_de(m, ["#f2a08a", "#fff3dc", "#f1bf5b", "#e2664f"]), { n: 5 })); } }), floreira(m, w); });
};
const lanterna = (m, s = 1) => m.em(0, 0, 0, () => { m.torno([[.13, -.2], [.15, -.17], [.15, -.13], [.1, -.12]], TOM.ferro, 8); m.com({ luz: 1 }, () => m.torno([[.1, -.13], [.115, 0], [.1, .13]], TOM.vidro, 8)); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; m.vara([cos(a) * .125, -.15, sin(a) * .125], [cos(a) * .125, .15, sin(a) * .125], .014, TOM.ferro, 5); } m.torno([[.17, .12], [.16, .15], [.07, .24], [.03, .26], [.001, .27]], TOM.ferro, 8); m.em(0, .31, 0, () => m.aro(.05, .012, TOM.ferro, { n: 10, lados: 5 })); }, { s });
const barril = (m, c = 1) => { m.torno([[.001, .0], [.27, 0], [.31, .16], [.335, .36], [.31, .56], [.27, .72], [.24, .72], [.24, .68], [.001, .68]], TOM.madeiras[c], 12); for (const [y, r] of [[.1, .3], [.24, .328], [.48, .328], [.62, .3]]) m.torno([[r, y - .025], [r + .012, y - .02], [r + .012, y + .02], [r, y + .025]], TOM.ferro, 12); };
const caixote = (m, a = .6, dentro) => { const h = a * .72; m.em(0, h * .5, 0, () => m.bloco(a * .9, h * .9, a * .9, TOM.escura, .02)); for (const [x, z, g] of [[0, 1, 0], [0, -1, 0], [1, 0, PI / 2], [-1, 0, PI / 2]]) m.em(x * a * .47, 0, z * a * .47, () => { for (let i = 0; i < 3; i++) m.em(0, h * (.17 + i * .33), 0, () => m.bloco(a, h * .27, .045, TOM.madeiras[i % 3], .015)); }, { ry: g }); for (const x of [-1, 1]) for (const z of [-1, 1]) m.em(x * a * .47, h * .5, z * a * .47, () => m.bloco(.08, h * 1.04, .08, TOM.ripa, .02)); dentro && m.em(0, h, 0, dentro); };
const rolo = (m, R = .3) => { const p = []; for (let i = 0; i <= 70; i++) { const t = i / 70, a = t * 6.283 * 5, r = R - .035 * (floor(t * 5) % 2) - .02 * t; p.push([cos(a) * r, .04 + .055 * t * 5 * .6, sin(a) * r]); } m.tubo(p, .035, TOM.corda, 5); };
const boiaSalva = (m, R = .34) => { m.aro(R, R * .3, 0, { cores: [TOM.vermelho, TOM.cal, TOM.vermelho, TOM.cal, TOM.vermelho, TOM.cal, TOM.vermelho, TOM.cal], lados: 9 }); m.aro(R * 1.32, .016, TOM.corda, { n: 20, lados: 5 }); };
const parede_pedras = (m, w, h, d, tam = .36, cores = TOM.pedras) => { m.em(0, h / 2, 0, () => m.bloco(w - .1, h, d - .1, "#8c9c98", .03)); const lado = (L, prof, g) => { for (let y = 0, i = 0; y < h - .05; y += tam * .7, i++) for (let x = -L / 2 + (i % 2 ? .1 : 0); x < L / 2 - .08;) { const a = min(L / 2 - x, tam * m.vai(.8, 1.5)); m.em(x + a / 2, y + tam * .34, prof / 2 - .04, () => m.bloco(a * .94, tam * .62, .2, um_de(m, cores), .06, { q: .06 }), {}); x += a; } }; for (const [L, p, g] of [[w, d, 0], [w, d, PI], [d, w, PI / 2], [d, w, -PI / 2]]) m.em(0, 0, 0, () => lado(L, p), { ry: g }); };

// ---------- telhado de telhas soltas; a cumeeira corre em x
const telhado = (m, w, d, y, alto, aba = .45, col = 15, lin = 8, telhas = TOM.telhas) => {
	const beiral = d / 2 + aba, desce = alto * beiral / (d / 2), ang = Math.atan2(desce, beiral), L = Math.hypot(desce, beiral), W = w + aba * 1.5;
	for (const g of [0, PI]) m.em(0, y + alto, 0, () => m.em(0, .02, 0, () => {
		m.em(0, -.09, L / 2, () => m.bloco(W, .09, L, TOM.escura, .02)); const lt = L / lin, a = W / col;
		for (let i = 0; i < lin; i++) for (let j = 0; j < col + (i % 2); j++) { const x = -W / 2 + a * (j + (i % 2 ? 0 : .5)), k = um_de(m, telhas), meio = i % 2 && (j === 0 || j === col); m.em(x + (meio ? (j ? -a / 4 : a / 4) : 0), .02 + m.vai(-.01, .014), lt * (i + .5) + .02, () => m.bloco(a * (meio ? .46 : .95), .1, lt * 1.22, k, .04, { q: .05 }), { rx: -.085, rz: m.vai(-.02, .02) }); }
		m.em(0, -.12, L + .02, () => m.bloco(W + .06, .16, .07, TOM.cal2, .025), { rx: -ang }); // testeira
		for (const s of [-1, 1]) m.em(s * (W / 2 + .02), -.07, L / 2, () => m.bloco(.08, .2, L + .06, TOM.cal2, .025));
		for (let i = 0; i < 9; i++) m.em((i / 8 - .5) * (W - .5), -.17, L - .28, () => m.bloco(.1, .12, .62, TOM.ripa, .02));
	}, { rx: ang }), { ry: g });
	for (let i = 0; i < 12; i++) m.em(-W / 2 + W / 12 * (i + .5), y + alto + .07, 0, () => m.em(0, 0, 0, () => m.torno([[.15, -W / 24 * 1.08], [.165, -W / 24 * .8], [.15, W / 24 * 1.02]], um_de(m, telhas), 9), { rz: PI / 2 }));
};

// ---------- a casinha
function casinha(m) {
	const w = 6.6, d = 4.2, h = 3.05, alto = 1.95, y0 = .42; parede_pedras(m, w + .3, y0, d + .3);
	m.em(0, y0, 0, () => {
		m.em(0, h / 2, 0, () => m.bloco(w, h, d, TOM.cal, .07, { q: 0 })); for (const x of [-1, 1]) for (const z of [-1, 1]) m.em(x * (w / 2 - .02), h / 2, z * (d / 2 - .02), () => m.bloco(.22, h, .22, TOM.madeiras[2], .04)); // esteios
		for (const z of [-1, 1]) m.em(0, h - .12, z * d / 2, () => m.bloco(w + .1, .18, .12, TOM.madeiras[2], .03)), m.em(0, .1, z * d / 2, () => m.bloco(w + .06, .2, .1, TOM.cal2, .03));
		// reboco descascado: uns tijolinhos à mostra
		for (const [x, y, n] of [[-2.85, .5, 5], [2.75, 2.5, 4], [1.25, 2.6, 3]]) for (let i = 0; i < n; i++) m.em(x + (i % 2) * .27 - .1 + (floor(i / 2) % 2) * .1, y + floor(i / 2) * .13, d / 2 + .01, () => m.bloco(.24, .1, .05, um_de(m, ["#d98a68", "#cc7a5c", "#e09a78"]), .02));
		// empenas de tábuas, com janelinha redonda
		for (const s of [-1, 1]) m.em(s * (w / 2 - .06), h, 0, () => { m.recorte([[-d / 2, 0], [d / 2, 0], [0, alto - .04]], .1, TOM.cal2); const n = 8; for (let i = 0; i < n; i++) { const y = alto * (i + .5) / n, c = d * (1 - (i + .62) / n) - .1; c > .2 && m.em(0, y - .02, .07, () => m.bloco(c, alto / n * .9, .07, i % 2 ? "#f3e4c6" : "#eedcba", .025, { q: .03 })); } m.em(0, alto * .36, .12, () => janela(m, .62, 0, { redonda: true })); }, { ry: s * PI / 2 });
		telhado(m, w, d, h, alto, .45, 17);
		// chaminé de pedra
		m.em(1.65, h + .55, -.75, () => { m.em(0, .9, 0, () => m.bloco(.66, 1.8, .66, "#94a39e", .05)); for (let y = 0; y < 7; y++) for (let k = 0; k < 4; k++) for (const l of [-1, 1]) m.em(0, .12 + y * .25, 0, () => m.em(l * .18 + (y % 2 ? .06 : -.06), 0, .34, () => m.bloco(m.vai(.28, .36), .22, .1, um_de(m, TOM.pedras), .045, { q: .06 })), { ry: k * PI / 2 }); m.em(0, 1.88, 0, () => m.bloco(.94, .16, .94, "#c6cdbd", .05)); m.em(0, 1.96, 0, () => m.torno([[.2, 0], [.17, .34], [.21, .36], [.21, .42], [.13, .42], [.13, .1]], "#cf7355", 10)); });
		// frente: porta, janelas
		for (const x of [-2.1, 2.1]) m.em(x, 1.5, d / 2 + .01, () => janela(m, .84, .9)); for (const s of [-1, 1]) m.em(s * (w / 2 + .01), 1.5, s * .1, () => janela(m, .8, .9, { flores: s < 0 }), { ry: s * PI / 2 }); for (const x of [-1.5, 1.3]) m.em(x, 1.5, -d / 2 - .01, () => janela(m, .8, .9, { flores: false }), { ry: PI });
		m.em(0, 0, d / 2 + .02, () => {
			for (let i = 0; i < 5; i++) m.em((i - 2) * .265, 1.16, .03, () => m.bloco(.255, 2.3, .08, i % 2 ? TOM.porta : "#63b0bd", .025)); for (const s of [-1, 1]) m.em(s * .75, 1.2, .04, () => m.bloco(.15, 2.42, .17, TOM.madeiras[1], .035)); m.em(0, 2.42, .04, () => m.bloco(1.76, .17, .19, TOM.madeiras[1], .035));
			for (const y of [.5, 1.95]) m.em(-.12, y, .085, () => m.bloco(1.02, .07, .03, TOM.ferro, .012)); m.em(.52, 1.1, .12, () => m.bola(.055, .055, .055, TOM.latao, { n: 6 })); m.em(0, 1.6, .09, () => janela(m, .44, 0, { redonda: true }));
			m.em(0, 2.72, .5, () => { for (const [g, s] of [[.5, 1], [-.5, -1]]) for (let i = 0; i < 4; i++) m.em(s * .58, .1, -.4 + i * .28, () => m.bloco(1.32, .08, .32, um_de(m, TOM.telhas), .035), { rz: -g }); m.em(0, .43, .02, () => m.torno([[.07, -.6], [.075, .6]], TOM.telhas[1], 8), { rx: PI / 2 }); for (const s of [-1, 1]) m.vara([s * .98, -.12, .4], [s * .9, -.7, -.42], .045, TOM.ripa, 6), m.em(s * .98, -.14, 0, () => m.bloco(.09, .09, 1.05, TOM.ripa, .02)); });
			m.em(1.04, 1.62, .24, () => lanterna(m, 1.05)); m.tubo([[1.04, 1.92, .02], [1.04, 2.04, .14], [1.04, 1.97, .24]], .02, TOM.ferro, 5);
		});
		
	});
	// varanda de tábuas, com degraus
	m.em(0, 0, d / 2 + .15 + .85, () => {
		for (let i = 0; i < 19; i++) m.em((i - 9) * .362, y0 - .06, m.vai(-.015, .015), () => m.bloco(.342, .09, 1.7, um_de(m, TOM.madeiras), .025)); m.em(0, y0 - .2, .8, () => m.bloco(6.88, .17, .1, TOM.ripa, .03)); for (let i = 0; i < 5; i++) m.em((i - 2) * 1.64, y0 / 2 - .2, .72, () => m.bloco(.18, y0 + .2, .18, TOM.escura, .03));
		for (const [y, z] of [[.19, 1.02], [.02, 1.34]]) m.em(0, y, z, () => { m.bloco(2, .1, .38, TOM.madeiras[0], .03), m.em(0, -.13, 0, () => m.bloco(1.8, .2, .28, TOM.escura, .02)); });
		// guarda-corpo dos dois lados da escada
		for (const s of [-1, 1]) { for (const x of [1.12, 2.22, 3.32]) m.em(s * x, y0 + .42, .74, () => { m.bloco(.11, .86, .11, TOM.madeiras[2], .03), m.em(0, .47, 0, () => m.bola(.075, .075, .075, TOM.madeiras[0], { n: 6 })); }); for (const y of [.3, .74]) m.em(s * 2.22, y0 + y, .74, () => m.bloco(2.2, .075, .06, TOM.madeiras[0], .02)); m.em(s * 3.32, y0 + .74, 0, () => m.bloco(.06, .075, 1.5, TOM.madeiras[0], .02)); for (let i = 0; i < 2; i++) m.em(s * (1.67 + i * 1.1), y0 + .52, .74, () => m.bloco(.6, .05, .035, TOM.ripa, .01), { rz: s * .62 }); }
		m.em(-1.67, y0 + .5, .86, () => boiaSalva(m, .24));
		// banco, vasos, varas de pesca, balde
		m.em(2.2, y0, -.35, () => { m.assento(0, .445, .06, [.1, .32], { vista: -1.3 }); for (let i = 0; i < 3; i++) m.em(0, .42, i * .13 - .13, () => m.bloco(1.25, .05, .115, TOM.porta, .018)); for (let i = 0; i < 2; i++) m.em(0, .64 + i * .17, -.26, () => m.bloco(1.25, .13, .045, TOM.porta, .018), { rx: -.12 }); for (const s of [-1, 1]) { m.em(s * .55, .2, .1, () => m.bloco(.07, .42, .07, TOM.porta2, .015)), m.em(s * .55, .42, -.24, () => m.bloco(.07, .86, .07, TOM.porta2, .015)); } m.em(-.3, .5, -.12, () => m.bola(.2, .16, .1, TOM.amarelo, { n: 7 }), { rx: -.3 }); });
		m.finge(() => vaso(m)), m.em(-3, y0, .4, () => vaso(m, "folhas", "samambaia", 1), { s: 1.1 }), m.finge(() => vaso(m)); m.em(-2.45, y0, -.5, () => barril(m));
		for (const [x, a, c] of [[-3.12, .1, TOM.escura], [-2.98, .02, "#b94a45"], [-2.86, -.07, TOM.madeiras[2]]]) { m.vara([x, y0, -.35], [x + a * 2.2, y0 + 2.02, -.78], .022, c, 5), m.vara([x, y0, -.35], [x + a * .5, y0 + .5, -.43], .035, TOM.corda, 6); m.em(x + a * .55, y0 + .56, -.37, () => m.torno([[.06, -.03], [.06, .03]], TOM.ferro, 8), { rx: PI / 2 }); }
	});
	// lado da casa: lenha empilhada debaixo de um telhadinho e rede pendurada
	m.em(w / 2 + .62, 0, -.95, () => { for (let y = 0; y < 5; y++) for (let i = 0; i < 6 - (y > 3 ? 2 : 0); i++) m.em(m.vai(-.04, .04), .14 + y * .21, -.62 + i * .245 + (y % 2) * .1, () => { m.torno([[.105, -.36], [.11, .36]], um_de(m, ["#8a6248", "#75534a", "#96694a"]), 8), m.torno([[.105, .36], [.001, .362]], "#e6b987", 8); }, { rz: -PI / 2 }); for (const z of [-.86, .92]) m.em(.3, .75, z, () => m.bloco(.1, 1.5, .1, TOM.ripa, .02)); for (let i = 0; i < 5; i++) m.em(.02, 1.56, -.8 + i * .42, () => m.bloco(1.05, .06, .4, um_de(m, TOM.madeiras), .02), { rz: -.2 }); });
}

// ---------- o farol
function farolzinho(m) {
	const N = 28, R = (y) => 1.12 + .72 * max(0, 1 - y / 10.4) ** 1.7, faixa = 10.4 / 7;
	for (let l = 0; l < 3; l++) for (let i = 0, q = 15 - l; i < q; i++) m.em(0, .16 + l * .3, 0, () => m.em(0, 0, 2.3 - l * .16, () => m.bloco(.94 - l * .05, .32, .55, um_de(m, TOM.pedras), .09, { q: .07 })), { ry: (i + l * .5) / q * 6.283 }); m.torno([[2.2, 0], [2.12, .85], [1.9, .95], [1.7, 1]], "#b3beb2", N);
	m.em(0, .95, 0, () => {
		for (let i = 0; i < 7; i++) { const p = []; for (let k = 0; k <= 3; k++) { const y = faixa * (i + k / 3); p.push([R(y), y]); } m.torno(p, i % 2 ? TOM.cal : TOM.vermelho, N); if (i) { const y = faixa * i, r = R(y); m.torno([[r, y - .075], [r + .055, y - .055], [r + .055, y + .055], [r, y + .075]], TOM.cal2, N); } }
		// tijolinhos marcados de leve no reboco
		for (let i = 0; i < 26; i++) { const y = m.vai(.4, 9.8), a = m.r() * 6.283, v = floor(y / faixa) % 2; if (abs(y % faixa - faixa / 2) > .5) continue; m.em(0, y, 0, () => m.em(0, 0, R(y) - .015, () => m.bloco(.34, .13, .06, v ? "#efe1c3" : "#cb5746", .025)), { ry: a }); }
		// janelas subindo em volta, com moldura e pingadeira
		for (const [y, a] of [[5.3, .12], [7.5, -.35], [5.2, 1.9], [8.2, 2.7], [4.6, -2.2]]) m.em(0, y, 0, () => m.em(0, 0, R(y) - .02, () => { m.com({ luz: 1 }, () => m.bloco(.4, .62, .1, TOM.vidro, .02, { q: 0 })); for (const s of [-1, 1]) m.em(s * .25, 0, .03, () => m.bloco(.12, .78, .17, TOM.cal2, .03)); m.em(0, -.4, .06, () => m.bloco(.74, .11, .28, TOM.cal2, .03)); for (let k = 0; k < 5; k++) { const t = (k - 2) * .42; m.em(sin(t) * .27, .32 + cos(t) * .12, .04, () => m.bloco(.17, .15, .19, k % 2 ? TOM.cal : TOM.cal2, .03), { rz: -t }); } m.em(0, .02, .06, () => { m.bloco(.035, .6, .04, TOM.ferro, .01), m.bloco(.4, .035, .04, TOM.ferro, .01); }); }), { ry: a });
		// o farol não tem porta: ele serve para se achar no mar. O sorteio é gasto do mesmo jeito para o resto da ilha não mudar
		m.finge(() => {
		m.em(0, 1.45, R(0) - .62, () => m.bloco(2.3, 3.1, 1.3, TOM.cal2, .1)); m.em(0, 0, R(0) - .06, () => { for (let i = 0; i < 4; i++) m.em((i - 1.5) * .22, .82 + (i % 3 ? .1 : 0), .12, () => m.bloco(.21, 1.6 + (i % 3 ? .2 : 0), .1, i % 2 ? TOM.porta : "#63b0bd", .025)); for (const s of [-1, 1]) for (let y = 0; y < 5; y++) m.em(s * .54, .16 + y * .32, .1, () => m.bloco(y % 2 ? .26 : .2, .3, .34, um_de(m, TOM.pedras), .05)); for (let k = 0; k < 7; k++) { const t = (k - 3) * .46; m.em(sin(t) * .54, 1.62 + cos(t) * .45, .1, () => m.bloco(.27, .26, .36, um_de(m, TOM.pedras), .05), { rz: -t }); } for (const y of [.45, 1.3]) m.em(-.06, y, .18, () => m.bloco(.62, .06, .03, TOM.ferro, .01)); m.em(.3, .85, .2, () => m.bola(.05, .05, .05, TOM.latao, { n: 6 })); m.em(.84, 1.2, .2, () => lanterna(m, .7)); m.tubo([[.6, 1.42, .1], [.74, 1.52, .18], [.84, 1.42, .2]], .02, TOM.ferro, 5); }, { s: 1.85 }); for (let i = 0; i < 4; i++) m.em(0, -.12 - i * .24, R(0) + .45 + i * .3, () => m.bloco(2.3 + i * .2, .24, .8, um_de(m, TOM.pedras), .06));
		});
		// varanda: mãos-francesas, piso, guarda-corpo
		m.em(0, 10.4, 0, () => {
			m.torno([[1.12, -.35], [1.2, -.22], [1.22, -.05], [1.5, .12], [1.66, .16]], TOM.cal2, N); for (let i = 0; i < 14; i++) m.em(0, 0, 0, () => m.em(0, -.12, 1.32, () => { m.bloco(.12, .3, .4, TOM.ferro, .03), m.em(0, -.22, -.12, () => m.bloco(.1, .22, .16, TOM.ferro, .03)); }), { ry: i / 14 * 6.283 });
			m.torno([[1.62, .1], [1.8, .12], [1.84, .18], [1.84, .26], [1.78, .3], [.8, .3]], TOM.ferro, N); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; m.vara([cos(a) * 1.7, .28, sin(a) * 1.7], [cos(a) * 1.7, 1.12, sin(a) * 1.7], .032, TOM.ferro, 6), m.em(cos(a) * 1.7, 1.18, sin(a) * 1.7, () => m.bola(.058, .058, .058, TOM.latao, { n: 5 })); } for (const y of [.55, .82, 1.08]) m.em(0, y, 0, () => m.aro(1.7, y > 1 ? .042 : .024, TOM.ferro, { n: 32, lados: 6 }), { rx: PI / 2 });
			// sala da luz
			m.torno([[1.02, .28], [1.02, .84], [1.08, .86], [1.08, .96], [.9, .98]], TOM.vermelho, 20); for (let i = 0; i < 8; i++) m.em(0, .57, 0, () => m.em(0, 0, 1.01, () => m.bloco(.5, .34, .05, TOM.vermelho2, .02)), { ry: i / 8 * 6.283 });
			m.com({ luz: 1 }, () => { m.torno([[.88, .96], [.88, 2.3]], "#fff0bd", 20); }); m.em(0, 1.62, 0, () => { for (let i = 0; i < 5; i++) m.em(0, (i - 2) * .22, 0, () => m.aro(.9, .02, TOM.latao, { n: 20, lados: 4 }), { rx: PI / 2 }); });
			for (let i = 0; i < 10; i++) { const a = (i + .5) / 10 * 6.283; m.vara([cos(a) * .92, .94, sin(a) * .92], [cos(a) * .92, 2.32, sin(a) * .92], .042, TOM.ferro, 6); }
			// cúpula com gomos, bola e peixe de cata-vento
			m.torno([[.9, 2.28], [1.2, 2.3], [1.27, 2.36], [1.25, 2.44], [1.1, 2.5]], TOM.cal2, N); const cup = Array.from({ length: 9 }, (_, i) => { const a = i / 8 * PI / 2; return [1.14 * cos(a) + .001, 2.48 + 1.02 * sin(a)]; }); m.torno(cup, TOM.vermelho, N); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; m.tubo(cup.map(([r, y]) => [cos(a) * (r + .012), y + .012, sin(a) * (r + .012)]), .035, TOM.vermelho2, 5); }
			m.torno([[.24, 3.44], [.26, 3.5], [.15, 3.6], [.13, 3.74], [.2, 3.78], [.001, 3.9]], TOM.cal2, 12); m.em(0, 3.98, 0, () => m.bola(.14, .14, .14, TOM.latao, { n: 8 })); m.vara([0, 4, 0], [0, 4.95, 0], .026, TOM.ferro, 6); m.em(0, 4.74, 0, () => m.recorte([[.46, 0], [.3, .13], [.05, .17], [-.2, .06], [-.42, .19], [-.36, 0], [-.42, -.19], [-.2, -.06], [.05, -.15], [.3, -.11]], .04, TOM.latao), { ry: .35 }); m.em(0, 4.4, 0, () => { m.bloco(.62, .025, .025, TOM.ferro, .01), m.bloco(.025, .025, .62, TOM.ferro, .01); });
		});
	});
}

// ---------- barquinho de madeira. L = comprimento
function bote(m, L, casco = TOM.vermelho, faixa = TOM.cal, remos = true) {
	const W = L * .2, q = (t, u, s, e = 0) => { const a = abs(t * 2 - 1), w = W * (t > .45 ? max(0, 1 - ((t - .45) / .55) ** 2.7) : 1 - .3 * ((.45 - t) / .45) ** 2), ke = .02 + L * .1 * max(0, (t - .62) / .38) ** 2, bo = L * (.135 + .05 * a * a + (t > .5 ? .035 * (t * 2 - 1) ** 2 : 0)); return [(t - .5) * L + (t > .8 ? u * .05 * L * (t - .8) * 5 : 0), ke + (bo - ke) * u + e, s * max(.012, w * sin(min(1, .1 + u) * PI / 2) ** .62 - e)]; };
	for (const s of [-1, 1]) { for (const [a, b, c] of [[0, .3, TOM.ferro], [.3, .62, casco], [.62, .66, TOM.cal2], [.66, .97, faixa]]) m.pano((u, w) => q(u, a + (b - a) * w, s), 16, 3, c); m.pano((u, w) => q(u, w * .97, s, .035), 14, 4, TOM.madeiras[3]); m.tubo(Array.from({ length: 15 }, (_, i) => { const p = q(i / 14, 1, s); return [p[0], p[1], p[2]]; }), L * .012 + .012, TOM.madeiras[0], 7); for (let i = 1; i < 7; i++) m.tubo([.06, .4, .7, .95].map((u) => q(i / 7.5, u, s, .05)), .022, TOM.ripa, 5); for (let i = 0; i < 4; i++) { const p = q(.2 + i * .17, .82, s); m.em(p[0], p[1], p[2] + s * .012, () => m.bola(.026, .026, .02, TOM.latao, { n: 5 })); } }
	const p = q(0, 1, 1), b = q(0, 0, 1); m.pano((u, w) => { const k = q(0, w, u * 2 - 1 || .01); return [k[0], k[1], abs(k[2]) * (u * 2 - 1)]; }, 6, 4, casco); m.em(p[0], p[1], 0, () => m.bloco(.07, .1, p[2] * 2 + .05, TOM.madeiras[0], .02));
	for (const t of [.16, .45, .72]) { const k = q(t, .7, 1); m.em(k[0], k[1], 0, () => m.bloco(L * .075, .05, k[2] * 2, TOM.madeiras[1], .015)); } m.em((.5) * L + .02, L * .2, 0, () => m.bloco(.08, .16, .08, TOM.madeiras[2], .025));
	m.pano((u, w) => { const k = q(u * .97, .1, 1); return [k[0], k[1] + .012, k[2] * (1 - w * 2)]; }, 14, 2, TOM.madeiras[1]); // assoalho
	if (remos) for (const s of [-1, 1]) { m.vara([-.4 * L, L * .17, s * W * .3], [.3 * L, L * .185, s * W * .42], .024, TOM.madeiras[0], 6); m.em(.36 * L, L * .187, s * W * .43, () => m.bloco(L * .15, .025, .13, TOM.vermelho, .012), { ry: -s * .05 }); }
}

// ---------- cais: começa na areia e entra na água na direção +x
function caisinho(m, C = 13, alt = 1.05) {
	for (let i = 0, x = 0; x < C; i++, x += .36) m.em(x, alt + m.vai(-.012, .012), m.vai(-.05, .05), () => m.bloco(.33, .09, 2.1, um_de(m, TOM.madeiras), .025, { q: .08 }), { ry: m.vai(-.025, .025) }); for (const z of [-.72, .72]) m.em(C / 2, alt - .14, z, () => m.bloco(C, .18, .14, TOM.ripa, .03));
	const estacas = []; for (let x = .6, i = 0; x < C + .2; x += 2.45, i++) for (const s of [-1, 1]) { const topo = alt + .46 + m.vai(-.08, .1), z = s * 1.12; estacas.push([x, z, topo]); m.em(x, 0, z, () => { m.torno([[.15, -2.4], [.15, .28]], "#5d5a50", 9), m.torno([[.15, .28], [.14, topo - .05], [.11, topo], [.001, topo + .02]], TOM.ripa, 9); m.torno([[.165, topo - .22], [.175, topo - .19], [.175, topo - .09], [.165, topo - .06]], TOM.cal, 9); if (i % 2 === 0) for (let k = 0; k < 3; k++) m.em(0, alt - .3 + k * .06, 0, () => m.aro(.165, .03, TOM.corda, { n: 12, lados: 5 }), { rx: PI / 2 }); }, { rz: m.vai(-.03, .03) }); if (s > 0) m.vara([x, alt - .15, -1.05], [x, -.3, 1.05], .055, TOM.escura, 6); }
	for (let i = 1; i + 2 < estacas.length; i++) { const a = estacas[i], b = estacas[i + 2]; if (i === 5) continue; /* sem corda aqui: é por onde ele entra no barco */ m.tubo(Array.from({ length: 9 }, (_, k) => { const t = k / 8; return [entre(a[0], b[0], t), entre(a[2], b[2], t) - .14 - sin(PI * t) * .26, a[1]]; }), .028, TOM.corda, 5); }
	const f = estacas[estacas.length - 1]; m.em(C - .2, alt + .04, -.72, () => { m.vara([0, 0, 0], [0, 2.35, 0], .06, TOM.ripa, 7), m.tubo([[0, 2.2, 0], [.1, 2.42, .12], [.16, 2.4, .36]], .025, TOM.ferro, 6); m.em(.16, 2.04, .37, () => lanterna(m, 1.15)); });
	m.em(C - 1.3, alt + .05, .62, () => rolo(m)); m.em(C - 2.2, alt + .05, -.66, () => caixote(m, .62, () => { for (let i = 0; i < 6; i++) m.em((i % 3 - 1) * .15, .02, floor(i / 3) * .2 - .1, () => m.bola(.2, .055, .075, i % 2 ? "#8fb6bd" : "#a9c9c8", { n: 6 }), { ry: m.vai(-.5, .5) }); }), { ry: .2 }); m.em(C - 3.2, alt + .05, -.6, () => { m.torno([[.13, 0], [.17, .3], [.19, .31], [.15, .3], [.12, .03], [.001, .03]], TOM.porta, 12); m.tubo([[-.17, .3, 0], [-.1, .46, 0], [.1, .46, 0], [.17, .3, 0]], .012, TOM.ferro, 5); }); m.em(4.6, alt + .05, .64, () => barril(m, 0));
	for (const z of [-.24, .24]) m.vara([C + .1, -.9, z - .1], [C + .06, alt + .3, z - .1], .035, TOM.ripa, 6); for (let i = 0; i < 4; i++) m.vara([C + .09, -.1 + i * .3, -.36], [C + .09, -.1 + i * .3, .16], .028, TOM.madeiras[0], 6);
	return estacas;
}

// passarela que liga o cais à areia: sai de lado, do vão entre as duas primeiras estacas, e desce até "fim"
const PASSARELA = { x: 1.83, larga: 1.94, plano: 4.4, fim: 7.6, postes: [3.6, 6.4] };
function passarela(m, alt, baixo) {
	const { x, larga, plano, fim } = PASSARELA, y = (z) => entre(alt, baixo, max(0, (z - plano) / (fim - plano))), inc = Math.atan2(alt - baixo, fim - plano);
	for (let z = 1.2; z < fim; z += .36) m.em(x, y(z) + m.vai(-.012, .012), -z, () => m.bloco(larga, .09, .33, um_de(m, TOM.madeiras), .025, { q: .08 }), { ry: m.vai(-.025, .025), rx: z > plano ? -inc : 0 });
	for (const s of [-1, 1]) { m.em(x + s * .7, alt - .14, -(1 + plano) / 2, () => m.bloco(.14, .18, plano - .9, TOM.ripa, .03)), m.em(x + s * .7, (alt + baixo) / 2 - .14, -(plano + fim) / 2, () => m.bloco(.14, .18, Math.hypot(fim - plano, alt - baixo), TOM.ripa, .03), { rx: -inc });
		const topo = []; for (const z of PASSARELA.postes) { const h = y(z) + .46; topo.push([x + s * 1.06, h - .14, -z]), m.em(x + s * 1.06, 0, -z, () => { m.torno([[.13, -2], [.13, .2]], "#5d5a50", 9), m.torno([[.13, .2], [.12, h - .05], [.09, h], [.001, h + .02]], TOM.ripa, 9), m.torno([[.145, h - .22], [.155, h - .19], [.155, h - .09], [.145, h - .06]], TOM.cal, 9); }, { rz: m.vai(-.03, .03) }); }
		const l = [[x + s * 1.22, alt + .32, -1.12], ...topo]; for (let i = 0; i < 2; i++) m.tubo(Array.from({ length: 9 }, (_, q) => { const t = q / 8; return [entre(l[i][0], l[i + 1][0], t), entre(l[i][1], l[i + 1][1], t) - sin(PI * t) * .2, entre(l[i][2], l[i + 1][2], t)]; }), .028, TOM.corda, 5); }
}

// ---------- coisas da praia
function varal(m, C = 5.2) {
	for (const s of [-1, 1]) m.em(s * C / 2, 0, 0, () => { m.vara([0, -.3, 0], [0, 2.1, 0], .06, TOM.ripa, 7), m.em(0, 1.98, 0, () => m.bloco(.09, .09, .74, TOM.madeiras[1], .025)), m.vara([s * .02, 1.4, 0], [s * .85, -.1, 0], .02, TOM.corda, 5), m.vara([0, 1.55, 0], [0, 1.95, .3], .025, TOM.ripa, 5); }, { rz: -s * .03 });
	const y = (x, k = 0) => 2 - .24 * (1 - (x / (C / 2)) ** 2) - .02 * k; for (const z of [-.3, .3]) m.tubo(Array.from({ length: 13 }, (_, i) => { const x = (i / 12 - .5) * C; return [x, y(x, 0), z]; }), .014, TOM.cal2, 5);
	m.finge(() => { // as roupas de verdade, com física, estão em deperto.js; aqui só o mesmo sorteio de antes
	const prende_ = (x) => m.em(x, y(x) + .01, .3, () => m.bloco(.035, .1, .05, TOM.madeiras[0], .01));
	m.com({ vento: .035 }, () => {
		for (const [x, w, h, c] of [[-1.95, .8, 1.05, (u, v) => floor(v * 6 + .01) % 2 ? TOM.cal : TOM.porta], [.05, .95, 1.15, () => TOM.amarelo], [2, .72, .9, (u, v) => floor(v * 5 + .01) % 2 ? TOM.vermelho : TOM.cal]]) { m.pano((u, v) => [x + (u - .5) * w, y(x + (u - .5) * w) - v * h, .3 + .07 * sin(u * 8 + v * 3) * v + .05 * v], 10, 12, c), prende_(x - w * .42), prende_(x + w * .42); }
		m.em(-1, y(-1) - .02, .3, () => m.recorte([[-.2, 0], [.2, 0], [.52, -.2], [.42, -.42], [.26, -.32], [.27, -.82], [-.27, -.82], [-.26, -.32], [-.42, -.42], [-.52, -.2]], .05, TOM.vermelho)), prende_(-1.15), prende_(-.85); m.em(1.08, y(1.08) - .02, .3, () => m.recorte([[-.26, 0], [.26, 0], [.32, -.82], [.05, -.84], [0, -.34], [-.05, -.84], [-.32, -.82]], .05, TOM.porta2)), prende_(.88), prende_(1.28);
	}); });
	varal.corda = y;
	m.em(.4, 0, .95, () => { m.torno([[.24, 0], [.33, .3], [.36, .31], [.3, .3], [.22, .06], [.001, .06]], TOM.corda, 12); m.em(0, .26, 0, () => m.bola(.26, .12, .26, TOM.cal, { n: 7 })), m.em(.1, .33, .05, () => m.bola(.14, .09, .12, TOM.vermelho, { n: 6 })); });
}
function guardaSol(m) {
	m.em(0, 0, 0, () => { m.vara([0, -.3, 0], [0, 2.8, 0], .045, TOM.cal, 8); m.em(0, .3, 0, () => { m.em(0, 2.5, 0, () => m.bola(.07, .09, .07, TOM.latao, { n: 6 })); /* pano acima do chapéu dele */ const G = 8, f = (u, w, g) => { const a = (g + w) / G * 6.283, r = 1.62 * u * (1 - .05 * sin(w * PI)), q = 1 + .0 * w; return [cos(a) * r, 2.46 - .62 * abs(u) ** 1.9 + .06 * sin(w * PI) * u * (1 - u) * 3, sin(a) * r * q]; }; for (let g = 0; g < G; g++) { const c = g % 2 ? TOM.cal : TOM.vermelho; m.pano((u, w) => f(u, w, g), 7, 5, c), m.pano((u, w) => { const p = f(1, w, g); return [p[0], p[1] - .2 * u * (.55 + .45 * sin(w * PI)), p[2]]; }, 1, 6, g % 2 ? "#f0e2c6" : TOM.vermelho2); m.tubo([0, .25, .5, .75, 1].map((u) => { const p = f(u, 0, g); return [p[0] * .995, p[1] - .025, p[2] * .995]; }), .016, TOM.escura, 5), m.vara([0, 1.55, 0], (() => { const p = f(.6, 0, g); return [p[0], p[1] - .03, p[2]]; })(), .012, TOM.escura, 4); } }); }, { rz: .13, rx: .1 });
	m.em(1.25, .05, .5, () => m.pano((u, v) => [(u - .5) * 1.05, .02 * sin(v * 9 + u * 3), (v - .5) * 2.1], 6, 16, (u, v) => floor(v * 8 + .01) % 2 ? TOM.cal : TOM.porta), { ry: .15 }); m.em(-1.15, 0, .4, () => { m.assento(0, .37, .2, [0, 0], { reclina: 1 }); for (const s of [-1, 1]) m.vara([s * .36, 0, .55], [s * .36, .95, -.55], .035, TOM.madeiras[0], 6), m.vara([s * .36, 0, -.5], [s * .36, .5, .4], .035, TOM.madeiras[1], 6); m.pano((u, v) => [(u - .5) * .66, .92 - .74 * v + .1 * v * v - .16 * sin(v * PI), -.52 + .98 * v], 6, 12, (u) => floor(u * 6 + .01) % 2 ? TOM.cal : TOM.amarelo); m.vara([-.36, .94, -.54], [.36, .94, -.54], .03, TOM.madeiras[0], 6); }, { ry: .35 });
	m.em(.3, 0, 1.75, () => { m.em(0, .13, 0, () => m.bola(.17, .17, .17, TOM.cal, { n: 9, q: 0, tom: (d) => sin(Math.atan2(d[2], d[0]) * 3) > 0 ? 1 : .8 })); });
	m.em(2.55, 0, 1.3, () => { for (const [x, z, r, h] of [[0, 0, .3, .42], [-.4, .1, .17, .36], [.4, .1, .17, .36], [0, .38, .17, .3]]) m.em(x, 0, z, () => { m.torno([[r * 1.08, 0], [r * .82, h], [r * .5, h], [r * .5, h - .06], [.001, h - .06]], "#e6c386", 10); for (let k = 0; k < 5; k++) m.em(cos(k * 1.257) * r * .68, h + .03, sin(k * 1.257) * r * .68, () => m.bloco(.08, .08, .08, "#ecca90", .02)); }); m.vara([0, .3, 0], [0, .85, 0], .012, TOM.escura, 4); m.com({ vento: .02 }, () => m.em(.13, .76, 0, () => m.recorte([[-.13, .08], [.14, 0], [-.13, -.08]], .015, TOM.vermelho))); });
}
const estrela = (m, s, c) => m.com({}, () => { for (let k = 0; k < 5; k++) m.em(0, .03, 0, () => m.em(s * .5, 0, 0, () => m.bola(s * .55, s * .16, s * .19, c, { n: 5 })), { ry: k * 1.257 }); });
const cercaDe = (m, T, pts) => { for (let i = 0; i < pts.length; i++) { const [x, z] = pts[i], y = T.H(x, z); m.em(x, y, z, () => { m.em(0, .38, 0, () => m.bloco(.14, 1.1, .14, TOM.madeiras[i % 3], .035)), m.em(0, .95, 0, () => m.torno([[.095, 0], [.001, .1]], TOM.madeiras[i % 3], 4)); }, { rz: m.vai(-.06, .06), ry: m.vai(-.2, .2) }); if (i) { const [a, b] = pts[i - 1], q = T.H(a, b); for (const h of [.38, .72]) { const p0 = [a, q + h + m.vai(-.03, .03), b], p1 = [x, y + h + m.vai(-.03, .03), z]; m.em((a + x) / 2, (p0[1] + p1[1]) / 2, (b + z) / 2, () => m.bloco(Math.hypot(x - a, z - b) + .12, .1, .06, TOM.madeiras[(i + 1) % 3], .02), { ry: Math.atan2(-(z - b), x - a), rz: Math.atan2(p1[1] - p0[1], Math.hypot(x - a, z - b)) }); } } } };

// ---------- escala: a régua é o pescador (3,1 em pé, chapéu de 1,6). ESCALA aumenta tudo e afasta do olho na mesma medida, então a vista do barco não muda.
// Vãos de passagem, já na escala: 2,5 de largura por 4,3 de altura, para caber skin e chapéu maiores sem ninguém se abaixar.
const ESCALA = 1.9, OLHO = [1.1, 24], PESCADOR = { alto: 3.1, chapeu: 1.6 };
const naEscala = (x, z) => [OLHO[0] + ESCALA * (x - OLHO[0]), OLHO[1] + ESCALA * (z - OLHO[1])];
// boneco em pé só para conferir medida: ?regua no endereço
function regua(m, k = 1, chapeu = PESCADOR.chapeu) { m.em(0, 0, 0, () => {
	for (const s of [-1, 1]) m.vara([s * .22, .1, 0], [s * .2, .9, 0], .17, "#24485a", 9), m.em(s * .22, .09, .08, () => m.bola(.19, .11, .3, "#5b3f35", { n: 7 })), m.tubo([[s * .42, 1.75, 0], [s * .62, 1.35, .05], [s * .6, 1, .12]], .13, "#e0a03c", 8), m.em(s * .6, .92, .13, () => m.bola(.14, .14, .14, "#c98a66", { n: 7 }));
	m.em(0, 1.35, 0, () => m.bola(.47, .62, .4, "#24485a", { n: 10 })); m.em(0, 1.85, 0, () => m.aro(.3, .12, TOM.vermelho, { n: 16 }), { rx: PI / 2 }); m.em(0, 2.3, 0, () => m.bola(.5, .5, .48, "#c98a66", { n: 11 })); m.em(0, 2.13, .2, () => m.bola(.42, .27, .34, "#efe9df", { n: 9 })); m.em(0, 2.3, .5, () => m.bola(.1, .09, .1, "#c07a58", { n: 6 })); for (const s of [-1, 1]) m.em(s * .18, 2.42, .43, () => m.bola(.045, .06, .04, "#22333c", { n: 5 }));
	m.torno([[.001, 2.52], [chapeu / 2 / k, 2.48], [chapeu / 2 / k, 2.55], [.5, 2.68], [.43, 3.05], [.36, 3.1], [.001, 3.1]], TOM.amarelo, 20);
}, { s: k / ESCALA }); }

// ---------- montagem
function enseada(R, o) {
	const G = R.modelo = J.grupo(R.grupo); G.rotation.y = -RUMO; const gira2 = (x, z) => [cos(RUMO) * x - sin(RUMO) * z, sin(RUMO) * x + cos(RUMO) * z], paraRegiao = (x, z) => gira2(...naEscala(x, z)), G2 = J.grupo(R.grupo);
	G2.rotation.y = -RUMO, G.scale.setScalar(ESCALA); { const [u, v] = paraRegiao(0, 0); G.position.set(u, 0, v); } const m = massa(77), r = J.sorteio(303), vai = (a, b) => a + (b - a) * r();
	const casa = [24.5, -103.5, .16], farol = [44, -119], cais = [9.5, -99.5], doVaral = [15.6, -106.5];
	const D_ = terreno({ semente: 2, escala: ESCALA, manchas: [[18, -112, 21, 13, .12], [40, -108, 26, 19, -.15], [64, -96, 26, 19, -.45], [88, -80, 20, 14, -.6]], morros: [[45, -121, 27, 9.6, 17], [72, -100, 24, 6.5, 17], [90, -80, 15, 3.5, 12], [22, -117, 15, 2.6, 10]],
		pisos: [[casa[0], casa[1] + .6, 4.1, 1.45], [farol[0], farol[1], 3], [doVaral[0], doVaral[1], 2.4], [LAGO.x, LAGO.z, 3.7]], pocos: [[LAGO.x, LAGO.z, LAGO.r, .5]], areia: (x, z) => 2.4 + 8 * suave(-111, -101, z + max(0, x - 44) * -.5) * suave(-1, 9, x) * suave(78, 54, x), trilhas: [[[24, -100], [22, -97], [17, -98.5], [11, -101]], [[26, -99.6], [32, -101], [36, -107], [38, -112], [44, -116]]] });
	const E_ = terreno({ semente: 5, escala: ESCALA, manchas: [[-33, -112, 16, 11, .25], [-55, -103, 25, 18, .35], [-81, -95, 22, 17, .42]], morros: [[-58, -107, 24, 8, 15], [-83, -97, 19, 6, 15], [-36, -113, 12, 2, 9]], areia: (x, z) => 2 + 5 * suave(-110, -101, z) * suave(-50, -36, x) });
	const T = (x, z) => D_.D(x, z) > E_.D(x, z) ? D_ : E_, H = (x, z) => T(x, z).H(x, z), malhas = [];
	const poeM = (g, pele, ordem = 2.5) => { const q = poe(g, pele, ordem, G); q.frustumCulled = true, q.layers.enable(2), q.layers.enable(3), q.layers.enable(5), malhas.push(q); return q; };
	for (const t of [D_, E_]) poeM(t.chao, peleSolo);

	const molhados = [], naFaixa = (d) => d > -10; // pedras e estacas dentro da faixa da costa ganham espuma lá, não um anel solto
	// construções
	m.em(casa[0], 1.42, casa[1], () => casinha(m), { ry: casa[2] }); const fy = H(...farol); m.em(farol[0], fy - .25, farol[1], () => farolzinho(m), { ry: -.22, s: .78 });
	const giraCais = -.98, estacas = (() => { let e; m.em(cais[0], 0, cais[1], () => { e = caisinho(m); }, { ry: giraCais }); return e; })(), noCais = (x, z) => [cais[0] + cos(giraCais) * x + sin(giraCais) * z, cais[1] - sin(giraCais) * x + cos(giraCais) * z];
	{ const [x, z] = noCais(11, -2.35); m.em(x, -.12, z, () => bote(m, 3.2, TOM.porta, TOM.cal), { ry: giraCais + .1 }); R.bote = new J.Matrix4().makeRotationY(giraCais + .1).setPosition(x, -.12, z).scale(V3(3.2, 3.2, 3.2)); const a = noCais(10.95, -1.2); m.tubo([[a[0], 1.1, a[1]], [(a[0] + x + .8) / 2, .55, (a[1] + z + 1.3) / 2], [x + .8, .45, z + 1.3]], .02, TOM.corda, 5); }
	m.em(33.5, H(33.5, -95.8) + .02, -95.8, () => bote(m, 3.1, TOM.vermelho, TOM.cal), { ry: .35, rx: .16 }); m.em(doVaral[0], H(...doVaral), doVaral[1], () => varal(m), { ry: .12 }); m.em(41, H(41, -96.2), -96.2, () => guardaSol(m), { ry: -.25 });
	m.em(30.4, H(30.4, -101) - .02, -101, () => { caixote(m, .75), m.em(.1, .55, 0, () => caixote(m, .55), { ry: .4 }), m.em(.85, 0, .15, () => barril(m, 0)); }); m.em(19.3, H(19.3, -100.3), -100.3, () => { m.vara([0, -.3, 0], [0, 1.5, 0], .06, TOM.ripa, 7), m.em(.1, 1.3, .06, () => m.recorte([[-.5, .17], [.42, .17], [.62, 0], [.42, -.17], [-.5, -.17]], .07, TOM.madeiras[0]), { rz: .04 }), m.em(-.08, .92, .07, () => m.recorte([[.42, .14], [-.38, .14], [-.56, 0], [-.38, -.14], [.42, -.14]], .07, TOM.madeiras[2]), { rz: -.05 }); });
	cercaDe(m, D_, [[29.9, -105.6], [31.4, -105.2], [33.4, -106.3], [34.8, -108.2]]), cercaDe(m, D_, [[19.6, -106.2], [18.8, -108.4], [19.4, -110.6], [21.4, -111.9], [24, -112.3], [26.6, -111.9]]);
	desenhaLago(R, G, m, H);
	// degraus de pedra subindo para o farol e pedras do caminho
	for (const t of D_ && [[[25, -99.2], [22, -97], [17, -98.5], [12, -100.6]], [[27.5, -99.6], [32, -101], [36, -107], [38, -112], [43.4, -115.6]]]) for (let i = 0; i + 1 < t.length; i++) { const novo = t[i][0] === 17 ? noCais(PASSARELA.x, -PASSARELA.fim - .3) : t[i + 1]; const L = Math.hypot(t[i + 1][0] - t[i][0], t[i + 1][1] - t[i][1]), n = Math.round(L / .95); for (let k = 0; k < n; k++) { const x = entre(t[i][0], novo[0], k / n) + vai(-.2, .2), z = entre(t[i][1], novo[1], k / n) + vai(-.2, .2); const giro = r() * 6; m.em(x, H(x, z) + .02, z, () => m.em(0, 0, 0, () => m.bola(vai(.3, .42), .1, vai(.24, .34), um_de(m, TOM.pedras), { n: 7, onde: (d) => 1 + .1 * sin(d[0] * 5 + d[2] * 4 + k) }), { ry: giro }), { rx: Math.atan((H(x, z - .3) - H(x, z + .3)) / .6), rz: Math.atan((H(x + .3, z) - H(x - .3, z)) / .6) }); } }
	for (const [x, z, s, c] of [[37, -94.5, .22, "#e8876a"], [28, -95.4, .18, TOM.amarelo], [47, -95, .2, "#f2a08a"]]) m.finge(() => m.em(x, H(x, z), z, () => estrela(m, s, c), { ry: x })); for (let i = 0; i < 40; i++) { const x = vai(6, 60), z = vai(-104, -86), d = D_.D(x, z); if (d > .3 && d < 5) m.em(x, H(x, z) + .01, z, () => m.bola(vai(.05, .12), .05, vai(.05, .1), um_de(m, ["#fff3dc", "#e9d3ae", "#c9cdbf", "#f3c9ae"]), { n: 5 })); }

	// pedras em grupinhos, na beira e na água
	const grupo = (x, z, s, n) => { for (let i = 0; i < n; i++) { const a = i * 2.1 + r() * 2, q = i ? s * vai(.8, 1.5) : 0, k = i ? s * vai(.3, .6) : s, px = x + cos(a) * q, pz = z + sin(a) * q * .8, d = T(px, pz).D(px, pz), y = max(-.25, H(px, pz)); m.em(px, y + k * .16, pz, () => m.pedra(k * vai(1, 1.35), k * vai(.62, .85), k, um_de(m, TOM.pedras), i ? 9 : 13), { ry: r() * 6 }); if (d < k * .8 && naFaixa(d)) molhados.push([px, pz, k * 1.02]); else if (d < k * .8) { const [u, v] = paraRegiao(px, pz); o.beira(Array.from({ length: 26 }, (_, j) => [u + cos(j / 26 * 6.283) * k * 1.12 * ESCALA, v + sin(j / 26 * 6.283) * k * ESCALA]), 2.2, .8); } if (!i && s > 1.1 && d < 1.5) { const [u, v] = paraRegiao(px, pz); o.emite("espirro", u, 0, v, 3, k * 1.25 * ESCALA); } } };
	for (const [x, z, s, n] of [[-3.5, -110, 1.3, 5], [1, -105.4, .9, 4], [52, -86.8, 1.7, 6], [60, -81.5, 1.2, 5], [72, -76, 1.8, 6], [84, -66.5, 1.5, 5], [-17.5, -110.5, 1.2, 5], [-22, -104, .8, 4], [-37, -96.4, 1.7, 6], [-46, -88.5, 1.3, 5], [-61, -85.5, 1.8, 6], [-75, -78.5, 1.4, 5], [36, -113.5, .9, 4], [58, -104, 1.1, 4], [-48, -98, .9, 4], [-66, -92, 1.2, 4], [20, -124, 1.4, 5], [48, -128, 1.7, 5], [-50, -120, 1.6, 5], [-78, -106, 1.5, 5]]) grupo(x, z, s, n);
	for (const e of estacas) { const [x, z] = noCais(e[0], e[1]); if (D_.D(x, z) < .4) naFaixa(D_.D(x, z)) ? molhados.push([x, z, .16]) : o.beira(Array.from({ length: 20 }, (_, j) => { const [u, v] = paraRegiao(x, z); return [u + cos(j / 20 * 6.283) * .38, v + sin(j / 20 * 6.283) * .38]; }), .8, .7); }
	if (pedido.has("regua")) { // o de sempre na praia e no cais; o maior, como uma skin grande, nas portas
		const p = noCais(7, 0), f = [farol[0] + sin(-.22) * 2.1, farol[1] + cos(-.22) * 2.1]; m.em(casa[0] + sin(casa[2]) * 2.75, 1.84, casa[1] + cos(casa[2]) * 2.75, () => regua(m, 1.15, 2.1), { ry: casa[2] }); m.em(p[0], 1.1, p[1], () => regua(m)); m.em(35.5, H(35.5, -96), -96, () => regua(m)); m.em(f[0], fy - .25 + .95 * .78, f[1], () => regua(m, 1.15, 2.1), { ry: -.22 });
	}
	const finalDaRampa = H(...noCais(PASSARELA.x, -PASSARELA.fim)) + .02; m.em(cais[0], 0, cais[1], () => passarela(m, 1.05, finalDaRampa), { ry: giraCais });
	for (const z of PASSARELA.postes) for (const s of [-1, 1]) { const [x, y] = noCais(PASSARELA.x + s * 1.06, -z); if (D_.D(x, y) < .4) naFaixa(D_.D(x, y)) ? molhados.push([x, y, .16]) : o.beira(Array.from({ length: 20 }, (_, j) => { const [u, v] = paraRegiao(x, y); return [u + cos(j / 20 * 6.283) * .34, v + sin(j / 20 * 6.283) * .34]; }), .8, .7); }
	{ const a = noCais(1, 0), b = noCais(13, 0), bx = b[0] - a[0], bz = b[1] - a[1]; poeCosta(R, G, [D_, E_], { escala: ESCALA, obstaculos: molhados, abrigo: (x, z) => { const t = min(1, max(0, ((x - a[0]) * bx + (z - a[1]) * bz) / (bx * bx + bz * bz))); return entre(.38, 1, suave(3.5, 10, Math.hypot(x - a[0] - bx * t, z - a[1] - bz * t))); } }); R.costa.olho = [34, -66];
		for (const [x, z, gx, gz] of R.costa.beirada) { const [u, v] = paraRegiao(x, z), q = gira2(gx, gz); o.emite("borrifo", u, 0, v, 7, roda(Math.atan2(q[1], q[0]), 2 * PI)); } for (const [x, z, k] of molhados) if (k < .2) { const [u, v] = paraRegiao(x, z); o.emite("espirro", u, 0, v, 2, .35); } }
	const tocas = [[12, -109.8, .6], [51, -95.4, -1.2]]; for (const [x, z, g] of tocas) tocaDeCoelho(m, x, H(x, z) - .03, z, g);
	{ const alto = (i) => [...noCais(estacas[i][0], estacas[i][1]), estacas[i][2] + .02]; R.fauna = { tocas, coelhos: 3, gaivotas: 3, ceu: { x: 24, z: -74, r: 13, y: 9.5 }, poleiros: [alto(estacas.length - 1), alto(2), alto(7), [52, -86.8], [60, -81.5], [-3.5, -110]], areia: [[31, -90.5, 1.6], [47, -89.5, 1.4]], buracos: [[27, -94.4], [37.4, -91.4], [43.4, -86.6], [54, -82]], borboletas: 6, pombinhas: 5, bando: [[44.5, -96.6, 1.5], [39.5, -89.5, 1.5], [33.5, -92.6, 1.3]], ceuDoBando: { x: 38, z: -84, r: 7, y: 4.6 } }; for (const [x, z] of R.fauna.buracos) tocaDeCaranguejo(m, x, H(x, z) - .005, z); }
	poeM(m.geo(), peleCapricho); R.triangulosM = m.I.length / 3 + D_.triangulos + E_.triangulos;

	// ---------- plantas: em grupos, com clareiras, para o morro não ficar com cara de escova
	const L = { pinho: [], manso: [], redonda: [], arbusto: [], capim: [], flor: [] }, ocupado = [[casa[0], casa[1], 4.6], [casa[0], casa[1] + 4, 3.4], [farol[0], farol[1], 4.4], [doVaral[0], doVaral[1], 3.4], [44, -112, 3.2], [36, -103, 2.2]];
	const cores = { pinho: ["#6aa890", "#5c9c88", "#558f82", "#74b096"], manso: ["#93c27f", "#84b67b", "#a3c987"], redonda: ["#9cc886", "#8abb7c", "#aed08c", "#7fb283"], arbusto: ["#8fc084", "#7cb07f", "#a5cb88"], capim: ["#a9cf86", "#bcd992", "#93c083"], flor: ["#fff3dc", "#f2a08a", "#f1bf5b", "#f6c9b4"] };
	const planta_ = (tipo, x, z, s, folga = 0) => { const t = T(x, z), d = t.D(x, z); if (d < t.areia(x, z) + folga || t.naTrilha(x, z) < .8 + folga * .4 || ocupado.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + folga * .4)) return false; const c = tinta(um_de({ r }, cores[tipo])).map((v) => v * vai(.93, 1.07)); L[tipo].push([x, t.H(x, z) - .05, z, s, c, r() * 6.283]); return true; };
	const bosque = (tipo, x, z, n, R_, s0, s1, junto = 1.7) => { const p = []; for (let i = 0, k = 0; i < n && k < n * 12; k++) { const a = r() * 6.283, q = R_ * sqrt(r()), u = x + cos(a) * q, v = z + sin(a) * q * .75; if (p.every(([c, d]) => Math.hypot(c - u, d - v) > junto) && planta_(tipo, u, v, vai(s0, s1) * (1.08 - .3 * q / R_), .7)) p.push([u, v]), i++; } };
	for (const [x, z, n, q] of [[8, -113, 6, 6], [56, -121, 8, 7], [66, -112, 9, 8], [80, -98, 11, 9], [92, -84, 7, 7], [30, -122, 5, 6], [-46, -112, 9, 8], [-58, -112, 11, 8], [-70, -104, 10, 9], [-86, -101, 12, 9], [-34, -117, 5, 5]]) bosque("pinho", x, z, n, q, 6.2, 9.2);
	for (const [x, z, n, q] of [[30, -112, 3, 4], [54, -107, 4, 5], [68, -95, 5, 6], [84, -78, 3, 5], [14, -116, 3, 4], [-40, -106, 4, 5], [-54, -98, 4, 6], [-73, -93, 5, 6]]) bosque("redonda", x, z, n, q, 4.6, 6.2, 2.9);
	for (const [x, z, s] of [[31.6, -108.6, 6.4], [50, -100, 6], [60, -97, 5.2], [6, -109.4, 5.4], [-29, -106.6, 5.6], [-62, -92, 6], [76, -84, 5.6]]) planta_("manso", x, z, s);
	for (let i = 0; i < 900 && L.arbusto.length < 90; i++) { const esq = r() < .42, x = esq ? vai(-96, -20) : vai(0, 100), z = vai(-130, -72), t = T(x, z), b = t.D(x, z) - t.areia(x, z); if (b > .2 && b < (r() < .7 ? 2.4 : 12)) planta_("arbusto", x, z, vai(.9, 2), .1); } for (const [x, z, s] of [[20.5, -100.6, 1.1], [20.2, -102, 1.4], [29.1, -101.4, 1], [29.2, -104.6, 1.4], [41, -116.6, 1.3], [47, -116.4, 1.5], [47.6, -120, 1.6]]) L.arbusto.push([x, H(x, z) - .05, z, s, tinta(cores.arbusto[floor(r() * 3)]), r() * 6]);
	for (let i = 0; i < 16000 && L.capim.length < 2100; i++) { const esq = r() < .4, x = esq ? vai(-98, -18) : vai(-2, 102), z = vai(-132, -70), t = T(x, z), b = t.D(x, z) - t.areia(x, z); if (b < -1.1 || b > 1.4 && r() < .72 || t.D(x, z) < 1.4) continue; if (t.naTrilha(x, z) < .8 || Math.hypot(x - casa[0], z - casa[1] - 1) < 3.9 || Math.hypot(x - farol[0], z - farol[1]) < 2.7) continue; L.capim.push([x, t.H(x, z) - .04, z, vai(.28, .62) * (b < .8 ? 1.15 : 1), tinta(cores.capim[floor(r() * 3)]), r() * 6]); }
	for (let k = 0; k < 26; k++) { const esq = r() < .35, x = esq ? vai(-70, -26) : vai(6, 66), z = vai(-118, -88), c = floor(r() * 4); for (let i = 0; i < 9; i++) { const u = x + vai(-1.4, 1.4), v = z + vai(-1, 1), t = T(u, v); if (t.D(u, v) > t.areia(u, v) + .3 && t.naTrilha(u, v) > .9 && Math.hypot(u - casa[0], v - casa[1] - 1) > 3.8) L.flor.push([u, t.H(u, v) - .03, v, vai(.5, .85), tinta(cores.flor[c]), r() * 6]); } }
	for (const k in L) { const f = k === "capim" || k === "flor" ? .55 : k === "arbusto" ? 1.3 : 2.4; L[k] = L[k].filter((p) => foraDaToca(R.fauna, p[0], p[2], f * .6) && !noLago(p[0], p[2], f) && Math.hypot(p[0] - LAGO.x - LAGO.placar[0], p[2] - LAGO.z - LAGO.placar[1]) > (f < 1 ? .4 : 1.6)); } // tirados só no fim, para o resto da mata não mudar de lugar
	tufosDaToca(R.fauna, H, L.capim, cores.capim.map(tinta)); R.fauna.flores = { flor: L.flor };
	R.verde = { fino: [], simples: [], miudo: [] }; const vale = (lista) => { for (const q of lista) q.layers.enable(5); return lista; };
	for (const k of ["pinho", "manso", "redonda", "arbusto"]) { const v = k === "arbusto" ? 1 : 2; for (let i = 0; i < v; i++) { const l = L[k].filter((_, j) => j % v === i); R.verde.fino.push(...vale(semeia(molde(k, true, i), l, G))), R.verde.simples.push(...vale(semeia(molde(k, false, i), l, G))); } } R.verde.miudo.push(...semeia(molde("capim"), L.capim, G, true), ...semeia(molde("flor"), L.flor, G, true)); for (const q of R.verde.miudo) q.layers.enable(3);

	// ---------- ilhotas em volta, no mesmo jeito, mais simples porque ficam longe
	const longe = { pinho: [], redonda: [] }; [[140, 230, 28, 17, 8], [-150, 250, 38, 20, 9], [-105, 200, 26, 16, 7], [-62, 310, 40, 22, 12], [172, 380, 54, 26, 14]].forEach(([ang, d, rx, rz, h], i) => {
		const [s, l] = naRota(ang, d), x = cos(RUMO) * s + sin(RUMO) * l, z = -sin(RUMO) * s + cos(RUMO) * l, a = ang * GRAU, g = [cos(a), sin(a)], t = terreno({ semente: 11 + i, passo: 2.1, raso: 11, manchas: [[x, z, rx * .72, rz, a], [x + g[0] * rx * .5, z + g[1] * rx * .5, rx * .55, rz * .75, a], [x - g[0] * rx * .52, z - g[1] * rx * .52, rx * .5, rz * .7, a]], morros: [[x, z, rz * 1.6, h * .75], [x + g[0] * rx * .55, z + g[1] * rx * .55, rz * 1.2, h * .4]], areia: () => 2.6 });
		const q = poe(t.chao, peleSolo, 2.5, G2); q.frustumCulled = true, q.layers.enable(2), q.layers.enable(3); poe(t.praia, pelePraia, 2.4, G2).frustumCulled = true; R.triangulosM += t.triangulos;
		for (let k = 0, n = 0; n < rx * .9 && k < 900; k++) { const u = x + vai(-rx, rx) * 1.2, v = z + vai(-rx, rx) * 1.2; if (t.D(u, v) > 5 && ruidoJS(u * .07, v * .07) > .42) longe[r() < .8 ? "pinho" : "redonda"].push([u, t.H(u, v) - .1, v, r() < .8 ? vai(9, 15) : vai(7, 10), tinta(cores.pinho[floor(r() * 4)]), r() * 6]), n++; }
	}); R.verde.longe = [...semeia(molde("pinho", false), longe.pinho, G2), ...semeia(molde("redonda", false), longe.redonda, G2)];

	varalVivo(R, G, doVaral[0], H(...doVaral), doVaral[1], .12, varal.corda); R.paraPerto = { terra: D_, casa, farol, G };
	// para andar a pé: pisos feitos à mão (medidas da peça), troncos, paredes para a câmera, onde ele desce e onde o barco fica
	{ const P = PASSARELA, tab = .045, fB = fy - .25, dir = [-cos(giraCais), sin(giraCais)], ini = noCais(6.6, -.2); R.chaoAPe = { terra: D_, assentos: m.assentos, pecas: [[m.P, m.I]], caixa: [-6, 104, -134, -64], pisos: [
		{ x: cais[0], z: cais[1], giro: giraCais, y: (u, v) => u > -.16 && u < 13.05 && abs(v) < 1.03 ? 1.05 + tab : abs(u - P.x) < P.larga / 2 && v < -1 && v > -P.fim - .15 ? entre(1.05, finalDaRampa, max(0, (-v - P.plano) / (P.fim - P.plano))) + tab : -9 },
		{ x: casa[0], z: casa[1], giro: casa[2], y: (u, v) => abs(u) < 3.42 && v > 2.1 && v < 3.95 ? 1.83 : abs(u) < 1 && v >= 3.95 && v < 4.68 ? entre(1.83, 1.45, (v - 3.95) / .73) : -9 }],
		troncos: [...tocas.map(([x, z]) => [x, z, .74]), [LAGO.x, LAGO.z, LAGO.r + .42], ...[-1, -.5, 0, .5, 1].map((s) => [LAGO.x + LAGO.placar[0] + cos(LAGO.gira) * s * .84, LAGO.z + LAGO.placar[1] - sin(LAGO.gira) * s * .84, .2]), ...L.pinho.map((p) => [p[0], p[2], p[3] * .15]), ...L.manso.map((p) => [p[0], p[2], p[3] * .055]), ...L.redonda.map((p) => [p[0], p[2], p[3] * .06]), ...L.arbusto.map((p) => [p[0], p[2], p[3] * .36]), ...[-1, 1].flatMap((s) => Array.from({ length: 41 }, (_, i) => [...noCais(P.x + s * 1.08, -entre(P.postes[0], P.postes[1], i / 40)), .11]))], // por último, a corda da passarela: segura de poste a poste
		copas: [...L.pinho.map((p) => [p[0], p[2], p[3] * .2]), ...L.manso.map((p) => [p[0], p[2], p[3] * .36]), ...L.redonda.map((p) => [p[0], p[2], p[3] * .28])],
		volumes: [{ x: casa[0], z: casa[1], giro: casa[2], w: 3.4, d: 2.2, y0: 0, y1: 5.2 }, { x: casa[0] + sin(casa[2]) * 3, z: casa[1] + cos(casa[2]) * 3, giro: casa[2], w: 3.4, d: .1, y0: 9, y1: 9 }, { x: farol[0], z: farol[1], r: 1.55, y0: 0, y1: fB + 13 }],
		partida: [...ini, Math.atan2(dir[0], dir[1])], vaga: { giro: giraCais, lado: (w, dx = 0) => noCais(6.72 - dx, 1.3 + w), porta: [...noCais(6.72, .62), 1.05 + tab] },
		porta: { x: casa[0] + sin(casa[2]) * 2.75, z: casa[1] + cos(casa[2]) * 2.75, y: 1.83, giro: casa[2] } }; } // onde ele fica para entrar em casa, e para onde olha ao sair

	// luzes acesas à noite, fumaça, folhas e vaga-lumes
	const noCasa = (x, y, z) => [casa[0] + cos(casa[2]) * x + sin(casa[2]) * z, 1.42 + y, casa[1] - sin(casa[2]) * x + cos(casa[2]) * z], emite = (tipo, p, n, raio) => { const [u, v] = paraRegiao(p[0], p[2]); o.emite(tipo, u, p[1] * ESCALA, v, n, raio); }, lc = noCais(12.8, -.35);
	R.luzes = [noCasa(1, 1.9, 2.9), noCasa(-1.6, 1.5, 3.1), [lc[0], 3, lc[1]], LAGO.luz]; emite("fumaca", noCasa(1.65, 5.5, -.75), 12, 100.3);
	for (const k of ["redonda", "manso"]) for (const p of L[k]) if (r() < .5) emite("folha", [p[0], p[1] + p[3] * .7, p[2]], 2, 100 + p[3] * .35 * ESCALA); for (const p of L.arbusto) if (r() < .4) emite("vagalume", p, 2, 102.5);
	{ const [u, v] = paraRegiao(...farol); o.farois.push({ x: u, y: (fy - .25 + 12.97 * .78) * ESCALA, z: v, h: 12 * ESCALA, vidro: 2 }); }
	R.sombra = { caixa: [-100, 106, -134, -64], alto: 24 }; R.triangulosM += [...R.verde.fino, ...R.verde.miudo].reduce((s, q) => s + q.triangulos, 0);
}
const ruidoJS = (x, y) => .5 + .25 * sin(x * 2.1 + 1.3 * sin(y * 1.7)) + .25 * sin(y * 2.7 + 1.1 * sin(x * 1.3 + 2));
function mexeEnseada(R, d) { // de longe, plantas simples; os níveis mais leves também
	const v = R.verde, fino = d < 400 && Q.arvores === "fractais"; for (const q of v.fino) q.visible = fino; for (const q of v.simples) q.visible = !fino && !R.longe; for (const q of v.miudo) q.visible = fino && Q.nivel !== "leve" && (Q.nivel !== "medio" || aPe.ligado); for (const q of v.longe) q.visible = !R.longe;
	if (R.mexe && !R.longe) R.mexe(R, U.uT.value);
}
