// ======================================================== oficina dos peixes: de uma ficha (peixes.js) sai um peixe inteiro
// Corpo: uma pele só, do focinho ao rabo, feita de anéis que seguem o contorno de cima, o de baixo e a largura. Nadadeiras: folhas finas com raios.
// Pintura: uma imagem por espécie, pintada ponto a ponto. Variação de cor é só outra pintura no mesmo corpo. O nado é feito na placa de vídeo.
// Medidas: comprimento 1, focinho em x = .5, rabo em x = -.5, y para cima. t = 0 no focinho e 1 no fim do corpo; d = 0 nas costas e 1 na barriga.
const curvaDe = (P) => { // passa pelos pontos sem criar barriga entre eles
	const n = P.length, h = [], m = [], g = [0]; for (let i = 0; i + 1 < n; i++) h.push(P[i + 1][0] - P[i][0]), m.push((P[i + 1][1] - P[i][1]) / h[i]); g[0] = m[0], g[n - 1] = m[n - 2]; for (let i = 1; i + 1 < n; i++) g[i] = m[i - 1] * m[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / m[i - 1] + (h[i] + 2 * h[i - 1]) / m[i]);
	return (x) => { if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1]; let i = 0; while (x > P[i + 1][0]) i++; const s = (x - P[i][0]) / h[i], a = s * s * (3 - 2 * s); return P[i][1] * (1 - a) + P[i + 1][1] * a + h[i] * (g[i] * s * (1 - s) * (1 - s) - g[i + 1] * s * s * (1 - s)); };
};
const APERTO = 1.35, ANEIS_P = 52, GOMOS_ = 17, TELA_P = [640, 224];
// ---------- corpo
function corpoDe(E) { // devolve ponto(t, v, lado): v = 0 nas costas e 1 na barriga, contando pela volta
	const c = curvaDe(E.cima), b = curvaDe(E.baixo), l = curvaDe(E.larg), C = E.corpo || .82, nariz = E.nariz || .045, [sp, sq] = E.secao || [.92, 0], G = E.guelra;
	const F = { C, X: (t) => .5 - C * t, topo: c, fundo: b, larg: l };
	F.ponta = (t) => t >= nariz ? 1 : sqrt(1 - (1 - t / nariz) ** 2); F.meio = (t) => { const m = (c(0) + b(0)) / 2; return entre(m, (c(t) + b(t)) / 2, min(1, t / nariz)); }; F.alto = (t) => (c(t) - b(t)) / 2 * F.ponta(t);
	F.naGuelra = (d) => G ? G.t + (G.c ?? .05) * (1 - (2 * (d - .52)) ** 2) : 9; // a borda da tampa da guelra
	F.ponto = (t, v, s) => { const a = v * PI, q = sin(a), d = (1 - cos(a)) / 2; let w = l(t) * F.ponta(t) * q ** sp * (1 + sq * cos(a)); if (G) { const g = F.naGuelra(d), k_ = suave(.12, .3, d) * (1 - suave(.86, .97, d)); w *= 1 + (G.alta ?? .09) * k_ * suave(g - .13, g - .005, t) * (1 - suave(g, g + .022, t)); } if (E.boca && t < E.boca.t * 1.1) { const o = E.boca, y = F.meio(t) + F.alto(t) * cos(a), yb = entre(o.y0, o.y1, t / o.t), l = (o.g || .0042) * 3.2; w *= 1 - .07 * exp(-(((y - yb) / l) ** 2)) * (1 - suave(.6, 1.1, t / o.t)); } return [F.X(t), F.meio(t) + F.alto(t) * cos(a), s * w]; };
	F.vira = (t, v, s) => { const e = .004, A = F.ponto(min(1, t + e), v, s), B_ = F.ponto(max(0, t - e), v, s), C_ = F.ponto(t, min(1, v + e), s), D_ = F.ponto(t, max(0, v - e), s), n = um(cruz(menos(A, B_), menos(C_, D_))); return n[2] * s < 0 ? n.map((q) => -q) : n; };
	F.vDe = (d) => Math.acos(1 - 2 * d) / PI; return F;
}
const novaPeca = () => ({ P: [], N: [], U: [], M: [], C: [], I: [] });
function pontoP(o, p, n, u, m, c) { o.P.push(...p), o.N.push(...n), o.U.push(...u), o.M.push(...m), o.C.push(...c); return o.P.length / 3 - 1; }
function moldaCorpo(o, F, menor) {
	const ANEIS = menor ? 28 : ANEIS_P, GOMOS_P = menor ? 10 : GOMOS_, L = 2 * GOMOS_P, base = o.P.length / 3, B1 = [1, 1, 1], M0 = [0, 0, 0];
	for (let i = 0; i <= ANEIS; i++) { const s = i / ANEIS, t = max(1e-4, s ** APERTO); for (let j = 0; j < L; j++) { const lado = j < GOMOS_P ? 1 : -1, v = (lado > 0 ? j : L - j) / GOMOS_P, p = F.ponto(t, v, v === 0 || v === 1 ? 0 : lado); let n = v === 0 ? [0, 1, 0] : v === 1 ? [0, -1, 0] : F.vira(t, v, lado); if (v === 0 || v === 1) { const e = .006, q = v ? -1 : 1, f = (x) => F.meio(x) + q * F.alto(x), dy = (f(min(1, t + e)) - f(max(0, t - e))) / (F.X(min(1, t + e)) - F.X(max(0, t - e))); n = um([-dy * q, q, 0]); } if (!i) n = [1, 0, 0]; pontoP(o, p, n, [s, v, 0], M0, B1); } }
	for (let i = 0; i < ANEIS; i++) for (let j = 0; j < L; j++) { const a = base + i * L + j, b = base + i * L + (j + 1) % L; o.I.push(a, b, a + L, b, b + L, a + L); }
	const c = pontoP(o, [F.X(1) - .004, F.meio(1), 0], [-1, 0, 0], [1, .5, 0], M0, B1), u = base + ANEIS * L; for (let j = 0; j < L; j++) o.I.push(c, u + j, u + (j + 1) % L);
}
// ---------- olho: calota lustrosa, um pouco para fora. u e v dizem o lugar dentro do olho, para a pintura
function moldaOlho(o, c, n, r, alto = .42) {
	const dx = um(cruz([0, 1, 0], n)), dy = cruz(n, dx), A = 6, L = 22, base = o.P.length / 3; for (let i = 0; i <= A; i++) for (let j = 0; j <= L; j++) { const q = i / A, a = j / L * 2 * PI, u = q * cos(a), v = q * sin(a), h = sqrt(max(0, 1 - q * q)), p = [0, 1, 2].map((k_) => c[k_] + (dx[k_] * u + dy[k_] * v) * r + n[k_] * r * alto * (h - .28)), w = um([0, 1, 2].map((k_) => (dx[k_] * u + dy[k_] * v) * .62 + n[k_] * (h + .12))); pontoP(o, p, w, [u * Math.sign(n[2] || 1), v, 1], [0, 0, 0], [1, 1, 1]); }
	for (let i = 0; i < A; i++) for (let j = 0; j < L; j++) { const a = base + i * (L + 1) + j; o.I.push(a, a + 1, a + L + 1, a + 1, a + L + 2, a + L + 1); }
}
// ---------- nadadeira: raiz(u), rumo(u, v) e tamanho(u). raios = quantos riscos; serra = pontas entre os raios; mexe = [para o lado, para cima, atraso]
function moldaFolha(o, { raiz, rumo, tam, raios = 10, cor, borda, serra = .05, mexe = [0, 0, 0], passos = 5, grossa = 0, liso = false, folha = false }) {
	if (grossa && !folha) { for (const l of [1, -1]) moldaFolha(o, { raiz, rumo, tam, raios, cor, borda, serra, mexe, passos, liso, grossa: -grossa * l, folha: true }); return; } const incha = -grossa; // grossa: duas folhas, uma de cada lado, que se juntam na beira
	const nu = max(6, raios * 2), base = o.P.length / 3, c0 = tinta(cor[0]), c1 = tinta(cor[1]), cb = borda && tinta(borda), G = [];
	for (let i = 0; i <= nu; i++) { const u = i / nu, h = tam(u) * (1 - serra * (i % 2)); for (let j = 0; j <= passos; j++) { const v = j / passos, r = raiz(u), d = rumo(u, v); G.push([r[0] + d[0] * h * v, r[1] + d[1] * h * v, r[2] + d[2] * h * v]); } }
	for (let i = 0; i <= nu; i++) for (let j = 0; j <= passos; j++) { const g = (a, b) => G[limita2(a, 0, nu) * (passos + 1) + limita2(b, 0, passos)], u = i / nu, v = j / passos, n = um(cruz(menos(g(i + 1, j), g(i - 1, j)), menos(g(i, j + 1), g(i, j - 1)))), k_ = cb ? suave(.72, .95, v) : 0, c = c0.map((a, q) => { const m = entre(a, c1[q], v ** .8); return cb ? entre(m, cb[q], k_) : m; }); { const q = incha * max(.16, sqrt(max(0, sin(PI * u))) * (1 - v) ** .6), a = g(i, j); pontoP(o, incha ? [a[0] + n[0] * q, a[1] + n[1] * q, a[2] + n[2] * q] : a, incha < 0 ? n.map((w) => -w) : n, [u * raios, v, liso ? 3 : 2], [mexe[0] * v * v, mexe[1] * v, mexe[2] + u * 1.2], c); } }
	for (let i = 0; i < nu; i++) for (let j = 0; j < passos; j++) { const a = base + i * (passos + 1) + j, b = a + passos + 1; o.I.push(a, b, a + 1, b, b + 1, a + 1); }
}
const MOLDES_P = {
	costas(o, F, { de, ate, h, deita = .5, lado = 1, ...r }) { // nas costas (lado 1) ou na barriga (lado -1); h: [[u, altura]]
		const H = curvaDe(h); moldaFolha(o, { mexe: [.05, 0, 0], ...r, tam: H, raiz: (u) => { const t = entre(de, ate, u); return [F.X(t), F.meio(t) + lado * F.alto(t) * .94, 0]; }, rumo: (u, v) => [-deita * (.6 + .5 * v), lado, 0] }); },
	par(o, F, { t, d, tam, larga = .05, abre = .55, desce = .35, leque = .5, forma = [[0, 1], [.35, .92], [1, .35]], curva = 0, ...r }) { // duas iguais: peitorais e pélvicas
		const H = curvaDe(forma), v0 = F.vDe(d); for (const s of [1, -1]) moldaFolha(o, { mexe: [.12 * s, .1, 1], ...r, tam: (u) => tam * H(u), raiz: (u) => { const p = F.ponto(t + larga * .25 * u, min(1, v0 + larga * u), s); p[2] *= .93; return p; }, rumo: (u, v) => { const a = -desce - leque * (u - .3) - curva * v; return [-cos(a) * cos(abre), sin(a), s * sin(abre) * (1 - .35 * v)]; } }); },
	peito(o, F, { t, d, tam, corda = .1, varre = .8, cai = .35, forma, mexe = [0, .06, 1], ...r }) { // de tubarão: a raiz corre ao longo do corpo e a nadadeira abre para o lado, varrida para trás
		const H = curvaDe(forma), v0 = F.vDe(d); for (const s of [1, -1]) moldaFolha(o, { mexe, ...r, tam: (u) => tam * H(u), raiz: (u) => { const p = F.ponto(t + corda * u, v0, s); p[2] *= .86; return p; }, rumo: (u, v) => [-varre * (.7 + .5 * v), -cai * (1 - .25 * v), s * (1 - .12 * v)] }); },
	cauda(o, F, { lobo, meio, abre = .75, abreB = abre, curva = .3, sobe = 1, forma = 1.6, ...r }) { // dois lobos que nascem no fim do corpo
		const x = F.X(1) + .012, y = F.meio(1), a = F.alto(1); moldaFolha(o, { raios: 18, passos: 7, serra: .03, ...r, tam: (u) => { const q = abs(2 * u - 1); return entre(meio, lobo * (u < .5 ? sobe : 1), q ** forma); }, raiz: (u) => [x, y + a * (1 - 2 * u) * .95, 0], rumo: (u, v) => { const q = 1 - 2 * u, g = (q > 0 ? abre : abreB) * Math.sign(q) * abs(q) ** .8 * (1 + curva * (.4 - v)); return [-cos(g), sin(g), 0]; } }); },
	pinulas(o, F, { de, ate, n, tam = .02, lados = [1, -1], cor }) { for (const lado of lados) for (let i = 0; i < n; i++) { const t = entre(de, ate, n > 1 ? i / (n - 1) : 0); moldaFolha(o, { raios: 3, passos: 2, serra: 0, cor, tam: (u) => tam * (1 - .75 * u), raiz: (u) => { const q = t + u * .016; return [F.X(q), F.meio(q) + lado * F.alto(q) * .93, 0]; }, rumo: () => [-1, lado * .75, 0] }); } }
};
// ---------- arraia: a pele de cima e a de baixo de um disco com asas, mais o rabo comprido
function moldaArraia(o, E) {
	const R = E.arraia, S = R.asa, frente_ = curvaDe(R.frente), tras_ = curvaDe(R.tras), NZ = 26, NC = 30, base = o.P.length / 3; const perfil = (c) => sin(PI * min(1, max(0, c)) ** .62) ** .75;
	const pt = (z, c, cima) => { const a = frente_(z), b = tras_(z), q = perfil(c), x = entre(a, b, c), corpo_ = R.alto * exp(-((z / R.gordo) ** 2)) * (1 - .45 * suave(.45, 1, c)), asa_ = .022 * (1 - z / S) ** .7; return [x, (corpo_ + asa_) * q * (cima ? 1 : -.42) + .05 * z * z, z]; };
	for (const cima of [1, 0]) for (const s of [1, -1]) { const b0 = o.P.length / 3; for (let i = 0; i <= NZ; i++) { const z = S * (i / NZ) ** 1.5; for (let j = 0; j <= NC; j++) { const c = (1 - cos(PI * j / NC)) / 2, e = .004, p = pt(z, c, cima), a = menos(pt(min(S, z + e), c, cima), pt(max(0, z - e), c, cima)), b = menos(pt(z, min(1, c + e), cima), pt(z, max(0, c - e), cima)); let n = um(cruz(a, b)); if (j === 0) n = [1, 0, 0]; else if (j === NC) n = [-1, 0, 0]; else if (cima ? n[1] < 0 : n[1] > 0) n = n.map((q) => -q); if (!i) n = um([n[0], n[1], 0]); pontoP(o, [p[0], p[1], s * p[2]], [n[0], n[1], s * n[2]], [c, cima ? .5 * i / NZ : .5 + .5 * i / NZ, 0], [0, (z / S) ** 1.7, z * 1.6 - p[0] * 1.2], [1, 1, 1]); } } for (let i = 0; i < NZ; i++) for (let j = 0; j < NC; j++) { const a = b0 + i * (NC + 1) + j, b = a + NC + 1; o.I.push(a, b, a + 1, b, b + 1, a + 1); } }
	const L = 8, c = tinta(E.cores.rabo), b1 = o.P.length / 3, n_ = 26; for (let i = 0; i <= n_; i++) { const u = i / n_, x = tras_(0) + .06 - u * R.rabo, r = .0145 * (1 - u) ** .7 + .0025, y = .022 * (1 - u) + .012; for (let j = 0; j < L; j++) { const a = j / L * 2 * PI; pontoP(o, [x, y + cos(a) * r, sin(a) * r], [0, cos(a), sin(a)], [0, 0, 3], [0, 0, 0], c); } } for (let i = 0; i < n_; i++) for (let j = 0; j < L; j++) { const a = b1 + i * L + j, b = b1 + i * L + (j + 1) % L; o.I.push(a, b, a + L, b, b + L, a + L); }
	const X = tras_(0); moldaFolha(o, { cor: [E.cores.rabo, E.cores.asa], raios: 9, serra: .02, tam: (u) => .085 * (1 - .6 * u * u), raiz: (u) => [X + .035 - .06 * u, .03, 0], rumo: () => [-.8, .8, 0] });
	for (const s of [1, -1]) moldaFolha(o, { cor: [E.cores.asa, E.cores.rabo], raios: 10, serra: .02, tam: (u) => .16 * sqrt(max(.1, 1 - (1.5 * u - .75) ** 2)), raiz: (u) => [X + .06, .008, s * (.02 + .07 * u)], rumo: (u) => [-1, -.05, s * (.1 + .45 * u)] });
	for (const s of [1, -1]) moldaOlho(o, [R.olho[0], R.olho[1], s * R.olho[2]], um([.35, .25, s]), E.olho.r, .6);
}
// ---------- pintura: cada espécie recebe um ponto do corpo e devolve a cor (0 a 255) e quanto brilha como prata
const misto = (a, b, k_) => { k_ = k_ < 0 ? 0 : k_ > 1 ? 1 : k_; return [a[0] + (b[0] - a[0]) * k_, a[1] + (b[1] - a[1]) * k_, a[2] + (b[2] - a[2]) * k_]; };
const bolinha = (p, x, y, r, m = .25) => 1 - suave(r * (1 - m), r * (1 + m), Math.hypot(p.x - x, p.y - y));
function* pintaPele(E, F, troca) {
	const [L, A] = E.tela_ || TELA_P.map((q) => E.menor ? q / 2 : q), cada = Math.ceil(9e3 / L), tl = document.createElement("canvas"); tl.width = L, tl.height = A; const cx = tl.getContext("2d"), im = cx.createImageData(L, A), D = im.data, K = {}; for (const k_ in E.cores) K[k_] = rgb(troca?.[k_] || E.cores[k_]);
	const bo = E.boca, ol = E.olho, vo = F && F.vDe(ol.d), po = F && F.ponto(ol.t, vo, 1), es = E.escama;
	for (let j = 0; j < A; j++) { if (j % cada === cada - 1) yield; for (let i = 0; i < L; i++) {
		const s = (i + .5) / L, v = (j + .5) / A, o = (j * L + i) * 4; let c, br;
		if (E.arraia) { const cima = v < .5, z = E.arraia.asa * ((cima ? v : v - .5) * 2) ** 1.5; c = E.pinta({ c: s, z, x: entre(E.arraia.f(z), E.arraia.g(z), s), cima, K }), br = c[3] || 0; }
		else {
			const t = s ** APERTO, d = (1 - cos(v * PI)) / 2, y = F.meio(t) + F.alto(t) * (1 - 2 * d), x = F.X(t), arco = v * (F.alto(t) + F.larg(t)) * 1.35, p = { t, d, x, y, v, arco, K, F, alto: F.alto(t) }; c = E.pinta(p), br = c[3] ?? .4;
			const corpo_ = suave(F.naGuelra(d), F.naGuelra(d) + .05, t);
			if (es) { const q = es[0], a = arco / q, l = floor(a), u = x / q + (l % 2) * .5, fu = u - floor(u) - .5, fv = a - l, m = sqrt(fu * fu * 1.4 + (fv - .0) ** 2 * .55), k_ = es[1] * corpo_ * suave(.05, .2, d) * (1 - .6 * suave(.7, 1, d)); const f = 1 + k_ * (suave(.42, .62, m) * -.22 + (1 - suave(.1, .4, m)) * .09); c = [c[0] * f, c[1] * f, c[2] * f]; }
			if (E.guelra) { const g = t - F.naGuelra(d), k_ = suave(.14, .32, d) * (1 - suave(.66, .9, d)), g2 = g + .075 - .03 * d; const f = 1 - .3 * k_ * exp(-((g / .009) ** 2)) - .1 * k_ * suave(0, .012, g) * (1 - suave(.012, .07, g)) - .1 * k_ * exp(-((g2 / .008) ** 2)) * suave(.3, .5, d); c = [c[0] * f, c[1] * f, c[2] * f * (1 + .03 * k_)]; }
			if (bo && t < bo.t * 1.15) { const yb = entre(bo.y0, bo.y1, min(1, t / bo.t)), k_ = exp(-(((y - yb) / (bo.g || .0042)) ** 2)) * (1 - suave(bo.t * .92, bo.t * 1.04, t)); c = misto(c, K.boca || [58, 44, 52], k_ * .82); const lb = exp(-(((y - yb + .011) / .007) ** 2)) * (1 - suave(bo.t * .7, bo.t, t)); c = misto(c, [255, 246, 236], lb * .16); }
			if (!ol.lugar) { const r = Math.hypot(x - po[0], y - po[1]) / ol.r; if (r < 1.7) c = misto(c, K.volta || misto(c, [30, 48, 62], .45), (1 - suave(1.05, 1.5, r)) * .75); if (r > 1) { const f = 1 + .06 * (1 - suave(1.4, 2.2, r)); c = [c[0] * f, c[1] * f, c[2] * f]; } }
		}
		D[o] = c[0], D[o + 1] = c[1], D[o + 2] = c[2], D[o + 3] = 128 + 127 * min(1, max(0, br));
	} }
	cx.putImageData(im, 0, 0); const T = new J.Texture(tl); T.flipY = false, T.generateMipmaps = true, T.minFilter = 1008, T.magFilter = 1006, T.anisotropy = 8, T.needsUpdate = true; return T;
}
// ---------- junta tudo. Feito uma vez por espécie, aos poucos, só quando ela aparece
function* montaPeixe(E, menor) { // menor: pintura com metade do tamanho, para os peixes pequenos do aquário grande. Na pescaria ela é refeita inteira
	if (E.pronto && !(E.menor && !menor)) return E; E.menor = !!menor && !E.tela_; const o = novaPeca(); let F = null;
	if (E.arraia) E.arraia.f = curvaDe(E.arraia.frente), E.arraia.g = curvaDe(E.arraia.tras), moldaArraia(o, E);
	else { F = corpoDe(E), moldaCorpo(o, F, E.menor); yield; const v = F.vDe(E.olho.d); for (const s of [1, -1]) { const ol = E.olho; if (ol.lugar) { moldaOlho(o, [ol.lugar[0], ol.lugar[1], s * ol.lugar[2]], um([ol.para[0], ol.para[1], s * ol.para[2]]), ol.r, ol.alto); continue; } const p = F.ponto(E.olho.t, v, s), n = um(F.vira(E.olho.t, v, s).map((q, i) => q * .55 + (i === 2 ? s * .6 : i ? .02 : .08))); moldaOlho(o, p, n, E.olho.r, E.olho.alto); } for (const [q, f] of E.nadadeiras) MOLDES_P[q](o, F, f); E.extra?.(o, F); }
	yield; const g = E.geo = geometria(o.P, o.I, { normal: [o.N, 3], color: [o.C, 3], aU: [o.U, 3], aMexe: [o.M, 3] }); g.computeBoundingSphere(); E.tela = yield* pintaPele(E, F), E.pronto = true; return E; // o corpo fica pronto antes da pintura: a silhueta na água já usa ele
}
const correPeixe = (E) => { if (!E.pronto || E.menor) for (const _ of montaPeixe(E)); return E; };
// ---------- nado: a onda corre do meio para o rabo. nado = [fase, força, dobra, nadadeiras]; jeito = [quanto só o rabo mexe, ondas no corpo]
const GLSL_NADO = `attribute vec3 aU,aMexe; uniform vec2 uJeito; varying vec3 vU;
void nada(inout vec3 q,inout vec3 n,vec4 k){ float r=clamp(.5-q.x,0.,1.5), a=k.y*pow(r,uJeito.x), f=k.x-r*uJeito.y, da=k.y*uJeito.x*pow(max(r,.001),uJeito.x-1.);
	q.z+=a*sin(f)+k.z*r*r; n.x+=(da*sin(f)-a*uJeito.y*cos(f)+2.*k.z*r)*n.z; float g=sin(k.x*.9-aMexe.z*1.6); q.z+=aMexe.x*k.w*g; q.y+=aMexe.y*k.w*g; if(aU.z<.5&&aMexe.y>0.) n.z-=sign(q.z)*1.6*sqrt(aMexe.y)*k.w*g*n.y; n=normalize(n); }`;
// cor do corpo (imagem), do olho (desenhado aqui) ou da nadadeira (cor do ponto, com os raios)
const GLSL_COR_P = `uniform sampler2D uEscama; uniform vec3 uIris; varying vec3 vU;
vec3 corDoPeixe(vec3 cor,out float prata,out float lustro){ prata=0.; lustro=0.; if(vU.z<.5){ vec4 q=texture2D(uEscama,vU.xy); prata=clamp((q.a-.502)*2.01,0.,1.); return pow(q.rgb,vec3(2.2)); }
	if(vU.z<1.5){ float r=length(vU.xy); lustro=1.; vec3 c=mix(uIris*1.15,uIris*.62,smoothstep(.62,.86,r)); c=mix(c,vec3(.012,.018,.03),1.-smoothstep(.6,.65,r)); c=mix(c,vec3(.02,.03,.045),smoothstep(.87,.95,r)); float b=1.-smoothstep(.15,.2,length(vU.xy-vec2(.2,.26))); b=max(b,.75*(1.-smoothstep(.07,.105,length(vU.xy-vec2(-.2,-.24))))); return mix(c,vec3(1.),b); }
	if(vU.z<2.5){ float l=abs(fract(vU.x)-.5)*2.; return cor*mix(1.,mix(.72,1.1,smoothstep(.15,.6,l)),1.-.45*vU.y); } return cor; }`;
let peleDoPeixe_; function peleDoPeixe() { // a mesma luz do pescador e do barco, com brilho de escama
	if (peleDoPeixe_) return peleDoPeixe_; const base = J.pele.material, m = base.clone(), f = base.fragmentShader, corte = f.lastIndexOf("void main(){");
	m.vertexShader = base.vertexShader.replace("void main(){", GLSL_NADO + " uniform vec4 uNado; void main(){ vec3 q_=position, n_=normal; nada(q_,n_,uNado); vU=aU;").replace("vec4(position,1.)", "vec4(q_,1.)").replace("*normal", "*n_");
	m.fragmentShader = f.slice(0, corte) + GLSL_COR_P + ` void main(){ float prata,lustro; vec3 cr=corDoPeixe(vCor,prata,lustro);` + f.slice(corte + 12).replaceAll("vCor", "cr").replace("if(dot(N,V)<0.) N=-N;", "if(vU.z>1.5&&dot(N,V)<0.) N=-N;").replace("uFantasma<1.&&", "false&&").replaceAll("uMolhado", ".35").replace("c=nevoa(c,", `
		{ float cl=1.-.62*uEscuro; vec3 R=reflect(-V,N); if(prata>0.){ float fx=smoothstep(-.12,.3,R.y)*(1.-smoothstep(.45,.95,R.y)); c=mix(c,c*1.2+vec3(.05,.065,.07)*cl,prata*fx); c+=prata*cl*(pow(max(0.,dot(N,normalize(uLuz+V))),16.)*.34*so*vec3(1.,.97,.9)+pow(1.-abs(dot(N,V)),2.6)*.16*vec3(.75,.95,1.)+.028*cos(vec3(0.,2.1,4.2)+R.y*5.+vU.x*7.)); }
		if(vU.z>1.5&&vU.z<2.5) c+=cr*.3*max(0.,-dot(N,uLuz))*cl*so; if(lustro>0.) c=mix(c,cr*(.42+.58*cl),.8)+pow(max(0.,dot(N,normalize(uLuz+V))),50.)*.3*cl; } c=nevoa(c,`);
	return peleDoPeixe_ = m;
}
const vestePeixe = (E, mais) => ({ ...J.pele.material.uniforms, uEscama: { value: E.tela }, uIris: { value: V3(...tinta(E.olho.cor || "#e8d48a")) }, uJeito: { value: E.jeito || [2.2, 4.2] }, ...mais });
function criaPeixe3D(E) { // um peixe para a mão, para o ar ou para o barco
	correPeixe(E); const m = peleDoPeixe().clone(), nado = [0, .05, 0, .5]; m.uniforms = vestePeixe(E, { uNado: { value: nado } }); const g = J.grupo(), cx = J.grupo(g), q = poe(E.geo, m, 5, cx); q.layers.enable(1); return { g, cx, malha: q, nado, E, s: 1 };
}
