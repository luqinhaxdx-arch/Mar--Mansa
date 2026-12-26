// ======================================================== o salão dos aquários grandes: do terceiro tamanho em diante o porão abre um arco e o tanque fica num salão ao lado
// O cantinho do porão continua igual (escada, sofá, computador, troféus): só a parede da direita ganha o arco. O tubarão-baleia (12 m) é a medida do último tamanho.
// Medidas do porão, em metros perto do pescador: a origem é o meio do cantinho. O tanque tem as medidas dele, com o meio em PORAO.ox. Quem fala com o tanque usa noTq().
const ARCO = { meia: 2.55, alto: 3.02 }, noTq = () => [aPe.x - PORAO.ox, aPe.z];
function medeSalao(P, plano) { uPor.uArco.value = 0; // chamado por medePorao
	const S = plano.salao, [X, Z] = P.meio, T = P.tanque; P.salao = null, P.ox = 0, P.sofa = -T.a - 1.75, P.braco = P.prende = null, P.todasLuzes = P.luzes; const w = min(1, 1.95 / T.a) ** .85; uPor.uSala.value = [0, 0, 0, 0]; if (!S) { uPor.uOnde.value = [0, 0, 0, 1]; return; }
	const x0 = X + .42, x1 = x0 + S.frente + 2 * T.a + S.fundo, z = T.b + S.lado, nz = 2 * Math.round(z / 6.2), nx = Math.round((x1 - x0) / 6.2), vz = 2 * z / nz, vx = (x1 - x0) / nx; P.ox = x0 + S.frente + T.a, P.sofa = .9, P.salao = { x0, x1, z, alto: S.alto, frente: S.frente, vz, vx, nz, nx }; P.braco = bracoNoSalao, P.prende = prendeNoSalao;
	const L = []; for (let i = 0; i < nz; i++) { const u = -z + (i + .5) * vz; L.push([x0 + .55, 3.1, u], [x1 - .55, 3.1, u]); } for (let i = 0; i < nx; i++) for (const s of [-1, 1]) L.push([x0 + (i + .5) * vx, 3.1, s * (z - .55)]); P.salao.luzes = L, P.todasLuzes = [...P.luzes, ...L]; uPor.uSala.value = [x0, x1, z, 1], uPor.uVao.value = [vz, vx], uPor.uOnde.value = [P.ox, 0, 0, w];
}
const noCantinho = (x) => x < PORAO.meio[0] + .2, cabeNoPorao = (x, z) => { const S = PORAO.salao, [X, Z] = PORAO.meio; return abs(x) <= X && abs(z) <= Z || !!S && x > X && x < S.x1 && abs(z) < S.z && ateOVidro(x - PORAO.ox, z) > 0; };

// ---------- câmera: a parede do arco é parede de dentro, então ela não empurra: some quando fica na frente (uArco), como na casa. Seguram o braço só as de fora, o teto e o vidro
function prendeNoSalao(x, z, f) { const S = PORAO.salao, [X, Z] = PORAO.meio; return noCantinho(x) ? [max(x, f - X), limita(z, Z - f)] : [min(x, S.x1 - f), limita(z, S.z - f)]; }
function bracoNoSalao(p, d, cheio, folga, macio) {
	const S = PORAO.salao, [X, Z] = PORAO.meio, xm = X + .2, den = noCantinho(p.x), T_ = [S.x0 + folga, X - folga].map((x) => abs(d[0]) > 1e-4 ? max(0, (x - p.x) / d[0]) : 0), pior = (i) => max(...T_.map((t) => i ? p.y + d[1] * t : abs(p.z + d[2] * t))), passa = d[0] < 0 ? suave(5.45, 3.9, pior(0)) * suave(3.65, 3, pior(1)) : 0;
	const kz = den ? 0 : max(suave(xm, xm + 3, p.x), suave(3.4, 5, abs(p.z))), zl = entre(Z, S.z, kz), alto = den ? PORAO.alto : entre(entre(PORAO.alto, S.alto, kz), PORAO.alto, passa), x0 = den ? -X : S.x0 - 9 * passa; let q = cheio;
	const L = [[p.x, d[0], x0 + folga, S.x1 - folga], [p.y, d[1], .3, alto - .14 - folga], [p.z, d[2], folga - zl, zl - folga + (den && d[2] > .1 ? PORAO.recuo(p.x + d[0] / d[2] * (Z - p.z)) : 0)]], corta = (t) => { t = max(0, t); const k_ = macio * min(q, t), h = max(0, k_ - abs(q - t)); q = min(q, t) - (k_ ? h * h / (4 * k_) : 0); };
	for (const [o, v, lo, hi] of L) if (abs(v) > 1e-5) corta(((v > 0 ? hi : lo) - o) / v);
	if (!den && passa > 0 && abs(d[2]) > 1e-5) corta(max(T_[1], ((d[2] > 0 ? Z - folga : folga - Z) - p.z) / d[2])); // depois de passar a parede, vale a largura do cantinho
	if (p.x > X - 4) { // o vidro
		const { a, b, c } = PORAO.tanque, g = min(folga, max(.05, ateOVidro(p.x - PORAO.ox, p.z) - .12)), ox = p.x - PORAO.ox, oz = p.z; let t0 = 0, t1 = 99; for (const [o, v, h] of [[ox, d[0], a + g], [oz, d[2], b + g], [ox + oz, d[0] + d[2], c + g * 1.414], [ox - oz, d[0] - d[2], c + g * 1.414]]) { const v_ = abs(v) < 1e-5 ? 1e-5 : v, m = (-h - o) / v_, n = (h - o) / v_; t0 = max(t0, min(m, n)), t1 = min(t1, max(m, n)); } if (t1 > t0) corta(max(.1, t0)); }
	return max(0, q);
}
function cortaArco(c, p, dt) { // some a parede do arco quando ela está entre a câmera e ele, a não ser que o olhar passe pelo vão
	const S = PORAO.salao, X = PORAO.meio[0], u = uPor.uArco, faces = [X - .05, S.x0 + .1], dentro_ = c.x > X - .3 && c.x < S.x0 + .3, vao = faces.every((x) => { const t = limita2((x - c.x) / ((p.x - c.x) || 1e-3), 0, 1), z = entre(c.z, p.z, t), y = entre(c.y, p.y, t); return abs(z) < 1.75 && y < 2.45; }), tapa = dentro_ || (c.x < X + .2) !== (p.x < X + .2), quer_ = tapa && !vao ? 1 : 0; u.value = dt >= 1 ? quer_ : limita2(u.value + (quer_ ? 6.5 : -3.6) * dt, 0, 1);
}
function vistaDoSalao(c, olho, W, poe_) { // cuidando do aquário: de costas para o salão, com o vidro ao lado do painel. Na chegada: do sofá, passando pelo arco
	const F = porao, S = PORAO.salao, T = PORAO.tanque, meio_ = min(3.4, (T.y0 + T.y1) / 2);
	if (F.olha) { if (!F.vidro || F.olha < .02) { const [x, z] = noTq(), [gx, gz] = noVidro(x, z), [nx, nz] = foraDoVidro(gx, gz); F.vidro = [gx + PORAO.ox, gz, nx, nz]; } const [gx, gz, nx, nz] = F.vidro, R = nx < -.5 ? min(7, S.frente - 1) : 3.4, d = innerWidth < 900 ? 0 : 1.7; poe_([gx + nx * R, 2.5, gz + nz * R], [gx - nx * 4 - nz * d, meio_ - .2, gz - nz * 4 + nx * d], suave(0, 1, F.olha)); } else F.vidro = null;
	if (F.filme > 0) { const u = suave(4.4, .5, F.filme), w = suave(0, 1.7, F.filme); poe_([entre(-1.6, S.x0 + 1.2, u), entre(1.7, 2.1, u), entre(.9, -1.2, u)], [S.x0 + S.frente + 3, entre(1.9, meio_ + .6, u), entre(0, 3.5, u)], w); }
}
const foraDoVidro = (x, z) => { const { a, b, c } = PORAO.tanque, u = abs(x) - a, v = abs(z) - b, w = (abs(x) + abs(z) - c) * .7071, sx = Math.sign(x) || 1, sz = Math.sign(z) || 1; return w > u && w > v ? [sx * .7071, sz * .7071] : u > v ? [sx, 0] : [0, sz]; };

// ---------- a obra: paredões de pedra, colunas com lampião, vigas no teto e laje no chão
function arcoDoPorao(m) { // a moldura do arco, vista dos dois lados
	const { meia: w, alto: H } = ARCO, x = PORAO.meio[0] + .2, P = PEDRA_PORAO; m.com({ vento: 1 }, () => {
		for (const s of [-1, 1]) for (let i = 0; i < 4; i++) m.em(x, .26 + i * .5, s * (w + .2 + (i % 2) * .03), () => m.bloco(.72, .485, .44 + (i % 2) * .06, P[(i + (s > 0)) % 5], .04, { q: .04 }));
		const n = 13, no = (a) => [2.0 + 1.05 * max(0, sin(a)) ** .8, w * Math.sign(cos(a)) * abs(cos(a)) ** .8]; for (let i = 0; i < n; i++) { const a = no(PI * i / n), b = no(PI * (i + 1) / n), dy = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dy, dz), chave = i === 6, h = chave ? .56 : .44, ny = -dz / l, nz = dy / l; m.em(x, (a[0] + b[0]) / 2 + ny * h / 2, (a[1] + b[1]) / 2 + nz * h / 2, () => m.bloco(chave ? .84 : .74, h, l + .09, chave ? "#d6c9ae" : P[(i * 2) % 5], .04, { q: .04 }), { rx: Math.atan2(nz, ny) }); } // as pedras do arco seguem a curva; a do meio é a chave
	}); m.em(PORAO.salao.x0 + .16, 4.35, 0, () => leme3(m, .92), { ry: PI / 2 }); for (const s of [-1, 1]) m.em(PORAO.salao.x0 + .2, 4.2, s * 2.1, () => m.em(0, 0, 0, () => boiaSalva(m, .5), { ry: PI / 2 }));
}
function* obraDoSalao(m) {
	const { x0, x1, z, alto: H, vz, vx, nz, nx } = PORAO.salao, X_ = PORAO.meio[0], LB = H > 9 ? 1.05 : .7, cal = "#7d7466", T = PORAO.tanque, cx = (x0 + x1) / 2, lx = x1 - x0, { meia: aw, alto: ah } = ARCO;
	const muro = function* (eixo, plano, fora, a, b, vao) { let n = 0; const bota = (u0, u1, y, h) => u1 - u0 > .08 && m.em(...(eixo === "x" ? [(u0 + u1) / 2, y + h / 2, plano + fora * m.vai(.06, .1)] : [plano + fora * m.vai(.06, .1), y + h / 2, (u0 + u1) / 2]), () => m.bloco(...(eixo === "x" ? [u1 - u0 - .035, h - .035, .2] : [.2, h - .035, u1 - u0 - .035]), um_de(m, PEDRA_PORAO), .055, { q: .08 }));
		for (let y = 0, i = 0; y < H - .02; y += LB, i++) { const h = min(LB, H - y); for (let u = a - (i % 2 ? .8 : 0); u < b;) { const e = u + m.vai(1.5, 2.7) * LB, p = max(a, u), r = b - e < .6 ? b : e; if (vao && y < vao[1] && r > -vao[0] && p < vao[0]) bota(p, -vao[0], y, h), bota(vao[0], r, y, h); else bota(p, r, y, h); u = r === b ? b : e; } if (++n % 5 === 0) yield; } };
	const L = [["z", x0, -1, -z, z, [aw + .3, ah + .35]], ["z", x1, 1, -z, z], ["x", -z, -1, x0, x1], ["x", z, 1, x0, x1]]; for (const q of L) yield* comVento(m, () => muro(...q));
	m.com({ vento: 1 }, () => {
		const placa = (x, y, w_, a, b, d, c = cal) => m.em(x, y, w_, () => m.bloco(a, b, d, c, .002, { q: 0 })); placa(x1 + .22, H / 2, 0, .1, H + .5, 2 * z + .6), placa(cx, H / 2, -z - .22, lx + .5, H + .5, .1), placa(cx, H / 2, z + .22, lx + .5, H + .5, .1); for (const s of [-1, 1]) placa(x0 - .13, H / 2, s * (aw + .2 + z) / 2, .08, H + .5, z - aw - .2); placa(x0 - .13, (ah + .3 + H) / 2, 0, .08, H - ah - .3, 2 * aw + .5);
		// colunas de madeira com base de pedra, uma de cada lado de cada lampião, e as vigas
		const coluna = (x, w_, ry) => m.em(x, 0, w_, () => { m.em(0, .4, 0, () => m.bloco(.62, .8, .5, "#94876f", .06)), m.em(0, H / 2, 0, () => m.bloco(.4, H, .34, VIGA, .05)), m.em(0, H - .5, .3, () => m.bloco(.5, .3, .9, VIGA, .05)); if (H > 6) m.vara([0, H - 2.6, .1], [0, H - .5, 1.5], .13, VIGA, 6), m.em(0, 4.4, 0, () => m.bloco(.47, .12, .41, TOM.ferro, .015)); }, { ry });
		for (let i = 0; i <= nz; i++) { const u = -z + i * vz; if (i && i < nz) { if (abs(u) > aw + .5) coluna(x0 + .2, u, PI / 2); coluna(x1 - .2, u, -PI / 2); m.em(cx, H - .16, u, () => m.bloco(lx, .42, .34, VIGA, .04)); } } for (let i = 1; i < nx; i++) for (const s of [-1, 1]) coluna(x0 + i * vx, s * (z - .2), s > 0 ? PI : 0);
		for (const s of [-1, 0, 1]) m.em(cx + s * lx * .3, H + .1, 0, () => m.bloco(.3, .3, 2 * z, VIGA, .04)); const nt = Math.round(lx / 1.1); for (let i = 0; i < nt; i++) m.em(x0 + (i + .5) * lx / nt, H + .3, 0, () => m.bloco(lx / nt - .03, .1, 2 * z + .4, i % 2 ? "#8f6a4d" : "#86624a", .02)); placa(cx, H + .42, 0, lx + .6, .1, 2 * z + .6, TOM.escura);
	}); yield;
	m.com({ vento: 1 }, () => { // chão de lajes grandes. Embaixo do tanque não precisa
		m.em(cx, -.13, 0, () => m.bloco(lx + .9, .08, 2 * z + .4, "#75695a", .002, { q: 0 })); const lz = 1.55, nl = Math.round(2 * z / lz), q = 2 * z / nl; for (let j = 0; j < nl; j++) for (let x = x0 - .5 - (j % 2) * .9; x < x1;) { const e = x + m.vai(1.6, 2.5), a = max(x0 - .5, x), b = x1 - e < .7 ? x1 : e, w_ = -z + q * (j + .5); if (b - a > .1 && ateOVidro((a + b) / 2 - PORAO.ox, w_) > -1.6) m.em((a + b) / 2, -.06, w_, () => m.bloco(b - a - .035, .12, q - .035, um_de(m, LAJE), .03, { q: .07 })); x = b === x1 ? x1 : e; }
	}); yield;
}
function* comVento(m, faz) { const g = faz(); for (;;) { let r; m.com({ vento: 1 }, () => { r = g.next(); }); if (r.done) return; yield; } }
function barraDoSalao(m) { // o que não deixa passar, em blocos simples: serve só para o mapa de andar
	const { x0, x1, z, nz, nx, vz, vx } = PORAO.salao, w = ARCO.meia + .02, tira = (x, u, a, b) => m.em(x, 1, u, () => m.bloco(a, 2, b, "#000", .001, { q: 0 })), corre_ = (a, b, faz) => { const n = Math.ceil((b - a) / 5); for (let i = 0; i < n; i++) faz(a + (i + .5) * (b - a) / n, (b - a) / n); };
	corre_(w, z + .3, (u, l) => { for (const s of [-1, 1]) tira(x0 - .15, s * u, .7, l + .02); }), corre_(-z - .3, z + .3, (u, l) => tira(x1, u, .3, l + .02)), corre_(x0, x1, (u, l) => { for (const s of [-1, 1]) tira(u, s * z, l + .02, .3); });
	for (let i = 1; i < nz; i++) { const u = -z + i * vz; if (abs(u) > w + .5) tira(x0 + .25, u, .5, .6); tira(x1 - .25, u, .5, .6); } for (let i = 1; i < nx; i++) for (const s of [-1, 1]) tira(x0 + i * vx, s * (z - .25), .6, .5);
	m.em(PORAO.ox, 0, 0, () => ladosDoTanque(.1, (x, u, g, l) => { const n = Math.ceil(l / 5); m.em(x, .5, u, () => { for (let i = 0; i < n; i++) m.em((i + .5) * l / n - l / 2, 0, -.2, () => m.bloco(l / n + .06, 1, .5, "#000", .001, { q: 0 })); }, { ry: g }); }));
}
function moveisDoSalao(m) { // lampiões, bancos de frente para o vidro, passadeira e enfeites pendurados
	const S = PORAO.salao, { x0, x1, z, alto: H, luzes } = S, T = PORAO.tanque, gx = PORAO.ox - T.a, bx = gx - min(4.4, S.frente * .55);
	for (const [x, y, w] of luzes) { const f = abs(x - x0) < .6 ? [1, 0] : abs(x - x1) < .6 ? [-1, 0] : [0, -Math.sign(w)]; m.em(x, y - .02, w, () => lanterna(m, 1.25)), m.tubo([[x - f[0] * .5, y + .5, w - f[1] * .5], [x - f[0] * .1, y + .72, w - f[1] * .1], [x, y + .48, w]], .025, TOM.ferro, 6); }
	m.em((x0 - .2 + gx - .7) / 2, .004, 0, () => tapete(m, gx - .5 - x0, 2.5, "#3f7d8c", "#f0d7a2", { losangos: Math.max(3, Math.round((gx - x0) / 1.4)) }));
	const banco = (w) => m.em(bx, 0, w, () => { m.assento(0, .46, .05, [-.85, .85], { vista: .55 }); for (let i = 0; i < 4; i++) m.em(0, .43, -.18 + i * .13, () => m.bloco(2.4, .06, .115, TOM.madeiras[i % 3], .02)); for (const s of [-1, 1]) m.em(s * .95, .2, 0, () => m.bloco(.1, .4, .46, TOM.ripa, .02)), m.em(s * .95, .7, -.27, () => m.bloco(.08, .6, .07, TOM.ripa, .02), { rx: -.14 }); for (const y of [.68, .86]) m.em(0, y, -.27 - (y - .6) * .14, () => m.bloco(2.4, .13, .05, TOM.madeiras[1], .02), { rx: -.14 }); }, { ry: PI / 2 });
	for (const s of [-1, 1]) for (let u = 3.4; u < T.b - 1; u += 7.5) banco(s * u);
	// boias de vidro gigantes, penduradas em alturas diferentes na frente do vidro
	for (let i = 0; i < Math.round(z / 3.4); i++) { const w = (i % 2 ? 1 : -1) * (4.4 + i * 2.9), y = min(H - 1.2, 3.6 + (i * 1.7) % (H * .42)), r = m.vai(.28, .5), x = x0 + 1.5 + (i % 3) * .7; if (abs(w) > z - 1) continue; m.vara([x, H, w], [x, y + r, w], .014, TOM.corda, 4), m.em(x, y, w, () => flutuador(m, r, ["#5fb0a6", "#e0a13f", "#4f94a8", "#de624c", "#7cc0b4"][i % 5])); }
	// a bancada de consertar equipamento morava na parede que virou arco
}
function moveDoTanqueGrande(m) { // base de pedra, colunas finas de latão no vidro, viga em cima e luminárias
	const { a, b, y0, y1 } = PORAO.tanque, grosso = PORAO.salao.alto > 9 ? 1.5 : 1; m.com({ vento: 1 }, () => {
		const tampo = (y, sobra, h, c) => m.em(0, y, 0, () => m.recorte(cantosDoTanque(sobra), h, c), { rx: PI / 2 }); tampo(y0 / 2, -.05, y0 - .04, "#8b8070"); tampo(y0 - .05, .1, .1, TOM.madeiras[0]);
		ladosDoTanque(.03, (x, z, g, l) => m.em(x, 0, z, () => { const n = max(1, Math.round(l / 1.3)), w = l / n; for (let i = 0; i < n; i++) m.em((i - (n - 1) / 2) * w, .23, .02, () => m.bloco(w - .03, .44, .16, um_de(m, PEDRA_PORAO), .045, { q: .06 })); m.em(0, y0 - .02, .09, () => m.bloco(l + .1, .07, .1, TOM.latao, .015));
			const v = max(1, Math.round(l / (4.6 + grosso))); for (let i = 1; i < v; i++) m.em(-l / 2 + i * l / v, 0, .0, () => m.vara([0, y0, 0], [0, y1 + .1, 0], .045 * grosso, TOM.latao, 8)); m.em(0, y1 + .3, 0, () => m.bloco(l + .2, .42 * grosso, .3 * grosso, TOM.madeiras[0], .05)), m.em(0, y1 + .06, .02, () => m.bloco(l + .06, .06, .2, TOM.latao, .012)); }, { ry: g }));
		for (const [x, z] of cantosDoTanque(.03)) m.vara([x, y0 - .02, z], [x, y1 + .4, z], .085 * grosso, TOM.latao, 10), m.em(x, y1 + .4 + .3 * grosso, z, () => m.bola(.16 * grosso, .18 * grosso, .16 * grosso, TOM.latao, { n: 10, q: 0 })), m.em(x, y0 + .02, z, () => m.torno([[.15 * grosso, 0], [.15 * grosso, .08], [.09 * grosso, .16]], TOM.latao, 12));
	});
	const y = y1 + 1.5 * grosso, H = PORAO.salao.alto, n = Math.round(b / 2.6); for (let i = 0; i < n; i++) for (const s of [-.45, .45]) { const z = -b * .86 + i * b * 1.72 / (n - 1); m.vara([s * a, H, z], [s * a, y + .3, z], .02, TOM.corda, 4), m.em(s * a, y, z, () => { m.torno([[.62, 0], [.64, .04], [.55, .16], [.3, .34], [.12, .42], [.001, .43]], TOM.porta2, 16), m.torno([[.6, .01], [.3, .3], [.001, .34]], TOM.cal, 16), m.com({ luz: 2 }, () => m.em(0, .06, 0, () => m.bola(.2, .18, .2, "#cfeee4", { n: 8, q: 0 }))); }, { s: grosso * .8 }); }
}

// ---------- o fundo do mar em tamanho grande. F: as mesmas peças do aquário pequeno (pedra, coral, alga...), montadas maiores
function paisagemGrande(m, F) {
	const T = PORAO.tanque, { a, b } = T, H = T.y1 - T.y0, e = H / 1.5, G = F.maior, r = m.r, vai = m.vai, cores = ["#ef7f6d", "#f0a24e", "#a97fc9", "#e0709a", "#e7b56b", "#f3a7b4"], C2 = ["#8f9fa0", "#a3aca2", "#93a5a8", "#9aa9a6"], livre = (x, z) => ateOVidro(x, z) < -.7;
	for (let i = 0; i < 150; i++) { const x = vai(-a, a), z = vai(-b, b); if (livre(x, z)) m.em(x, F.ch(x, z), z, () => m.pedra(vai(.08, .3), vai(.05, .16), vai(.08, .26), um_de(m, C2.concat("#d8c39a", "#c58f74")), 6), { ry: vai(0, 6) }); }
	// o recife: morros de pedra no fundo e nas pontas, com um arco por onde eles passam
	for (const [u, w, s] of [[.62, -.72, 1], [.35, -.88, .7], [.7, -.3, .75], [.68, .12, .6], [.72, .5, .8], [.3, .86, .85], [.62, .8, 1.05], [-.35, -.9, .55], [-.42, .9, .5]]) { const x = u * a, z = w * b, q = s * e * .34; m.em(x, F.ch(x, z) + q * .3, z, () => { m.pedra(q * 1.3, q * 1.1, q * 1.2, C2[0], 14); for (let i = 0; i < 4; i++) { const g = i * 1.6 + r(), l = q * vai(.8, 1.15); m.em(cos(g) * l, -q * .12, sin(g) * l, () => m.pedra(q * vai(.45, .7), q * vai(.35, .7), q * vai(.45, .65), um_de(m, C2), 10), { ry: r() * 6 }); } }); F.estorva(x, z, q * 1.7, F.ch(x, z) + q * 1.4); for (let i = 0; i < 5; i++) { const g = r() * 6.3, l = q * vai(1.1, 1.8), px = x + cos(g) * l, pz = z + sin(g) * l; if (livre(px, pz)) G(e * vai(.45, .75), px, pz, () => i % 3 ? F.coral(0, 0, vai(.35, .6), um_de(m, cores), 6) : F.leque(0, 0, vai(.4, .55), um_de(m, ["#b5679f", "#e0709a", "#e7955b"]), r() * 3)); } }
	{ const x = -.05 * a, z = -.42 * b, R = e * .58; PEDRAS_ARCO.length = 0; for (let i = 0; i < 13; i++) { const t = i / 12, g = PI * (.98 - t * .96), q = R * (.3 + .06 * sin(i * 2.7)); PEDRAS_ARCO.push([x + .3 * R * sin(t * 5), F.ch(x, z) + sin(g) * R * 1.25, z + cos(g) * R * 1.35, q]); m.em(x + .3 * R * sin(t * 5), F.ch(x, z) + sin(g) * R * 1.25, z + cos(g) * R * 1.35, () => m.pedra(q * 1.05, q, q * 1.1, C2[i % 3], 12), { ry: i * 1.3 }); } for (const s of [-1, 1]) F.estorva(x, z + s * R * 1.35, R * .42, F.ch(x, z) + R), G(e * .55, x - R * .5, z + s * R * 1.5, () => F.coral(0, 0, .5, cores[s > 0 ? 0 : 2], 7)); }
	// jardim perto do vidro da frente, para quem está no salão
	for (let i = 0, n = Math.round(b * 1.1); i < n; i++) { const z = -b * .9 + i * 1.8 * b / (n - 1) + vai(-.5, .5), x = -a + vai(.8, 2.2) + (i % 3 === 0 ? 1.2 : 0), s = min(e, 5.5) * vai(.38, .62); if (!livre(x, z)) continue; G(s, x, z, () => [() => F.coral(0, 0, vai(.3, .5), um_de(m, cores), 6), () => F.cerebro(0, 0, vai(.14, .22), um_de(m, ["#e79a86", "#8fc08a", "#e7b56b"])), () => F.anemona(0, 0, .2, "#f3a7b4", "#c9607c"), () => F.leque(0, 0, vai(.35, .5), "#b5679f", r() * 3), () => F.capim(0, 0, 22, .3, "#6fbb5e")][i % 5]()); }
	// florestas de alga alta nas pontas e atrás
	for (const [u, w, n] of [[.2, -.82, 5], [.78, -.5, 4], [.82, .3, 4], [.1, .88, 5], [-.55, -.8, 3], [-.6, .78, 3], [.8, 0, 3]]) for (let i = 0; i < n; i++) { const x = u * a + vai(-1, 1) * e * .4, z = w * b + vai(-1, 1) * e * .5; if (livre(x, z)) G(e * .72, x, z, () => F.alga(0, 0, 7, vai(.8, 1.35), um_de(m, ["#5fae5c", "#3f9a63", "#58ab58", "#7cbf55"]), .034)); }
	F.farol(.34 * a, .3 * b, e * .72), F.bau(-.42 * a, .16 * b, min(4.2, e * .6));
	// canteiros de recife na areia do meio: corais em mesa, esponjas em tubo, leques e anêmonas, em grupos de cores que combinam
	const mesa = (c) => { m.torno([[.05, -.02], [.035, .1], [.05, .2], [.2, .27], [.36, .3], [.365, .315], [.2, .3], [.001, .285]], c, 18); }, esponja = (c) => { for (let i = 0; i < 6; i++) { const g = i * 1.1 + r(), q = .03 + .1 * (i > 0) * (.6 + .5 * r()), h = vai(.2, .46), w = vai(.035, .055), x = cos(g) * q, z = sin(g) * q; m.em(x, -.02, z, () => m.torno([[w * .8, 0], [w * .9, h * .5], [w * 1.15, h * .94], [w * 1.1, h], [w * .72, h * .97], [w * .6, h * .7]], c, 11), { rx: vai(-.14, .14), rz: vai(-.14, .14) }); } };
	const JARDIM = [["#ef7f6d", "#f0a24e", "#e0709a"], ["#a97fc9", "#5fb0c4", "#f3a7b4"], ["#e7b56b", "#de8a5a", "#7fb283"], ["#e0709a", "#a97fc9", "#f0a24e"]], nj = Math.round(a * b / 26);
	for (let i = 0; i < nj; i++) { const cx = vai(-.8, .75) * a, cz = (((i * .618) % 1) * 2 - 1) * .86 * b, s = min(e, 6) * vai(.42, .8), C = JARDIM[i % 4]; if (!livre(cx, cz) || ESTORVO.some(([x, z, q]) => Math.hypot(x - cx, z - cz) < q + s * .5)) continue; for (let j = 0, k_ = 5; j < k_; j++) { const g = j * 2.4 + r(), q = s * (j ? vai(.35, .75) : 0), x = cx + cos(g) * q, z = cz + sin(g) * q, c = C[j % 3], t = s * (j ? vai(.5, .85) : 1); if (!livre(x, z)) continue; G(t, x, z, () => [() => mesa(c), () => esponja(c), () => F.coral(0, 0, .42, c, 6), () => F.anemona(0, 0, .17, "#fbe3c4", c), () => F.cerebro(0, 0, .16, c)][(i + j) % 5]()); } }
	for (let i = 0; i < 26; i++) { const x = -a + vai(.6, a * .8), z = vai(-b, b) * .92; if (livre(x, z)) G(vai(2, 3.4), x, z, () => F.estrela(i % 2)); }
}
// ---------- onde cada um gosta de nadar: miúdo perto do vidro da frente e do recife; grande no meio e no alto
const PEDRAS_ARCO = []; // o arco de pedra do recife: [x, y, z, raio] de cada pedra, para ninguém passar por dentro dela
function rumoNoSalao(p) {
	const T = PORAO.tanque, H = T.y1 - T.y0, l = p.l, folga = .35 + l * .42, S = Math.random; for (let i = 0; i < 14; i++) {
		const perto_ = l < 1 ? min(2 * T.a, 2.5 + l * 5 + 4 * p.curioso) : 2 * T.a, x = -T.a + folga + S() * max(.5, perto_ - 2 * folga), z = (S() * 2 - 1) * (T.b - folga), teto_ = l < 1 ? min(H, 3.2 + 5 * l) : H; if (ateOVidro(x, z) > -folga) continue;
		const y = min(T.y1 - .3 - l * .24, max(T.y0 + .5 + l * .22, T.y0 + .4 + teto_ * min(1, max(0, p.faixa * .8 + S() * .3)))); if (ESTORVO.some(([a, b, r, h]) => y < h && Math.hypot(x - a, z - b) < r + corpoLargo(l) * .5) || PEDRAS_ARCO.some(([a, h, b, r]) => Math.hypot(x - a, y - h, z - b) < r + .3 + l * .4)) continue; if (Math.hypot(x - p.x, z - p.z) > 9 + l * 3 && i < 9 && p.x !== undefined) continue; p.vai = [x, y, z], p.prazo = 9 + S() * 14 + l * 2; return; } p.vai = [0, entre(T.y0, T.y1, .55), (S() - .5) * T.b], p.prazo = 9; }
const corpoLargo = (l) => l < .6 ? l : .6 + (l - .6) * .3;
function prendeCamera(c) { { const x = c.x - PORAO.ox, f = .1 - ateOVidro(x, c.z); if (f > 0) { const [nx, nz] = foraDoVidro(x, c.z); c.x += nx * f, c.z += nz * f; } } const [x, z] = prendeNoSalao(c.x, c.z, .1); c.x = x; if (noCantinho(c.x)) { const Z = PORAO.meio[1]; c.z = max(.1 - Z, min(Z - .1 + PORAO.recuo(c.x), c.z)); } else c.z = z; }
function ateOTanque(x, z, dx, dz, f) { // quanto dá para olhar em linha reta até o vidro grande
	const { a, b, c } = PORAO.tanque, ox = x - PORAO.ox; let t0 = 0, t1 = 99; for (const [o, v, h] of [[ox, dx, a + f], [z, dz, b + f], [ox + z, dx + dz, c + f * 1.414], [ox - z, dx - dz, c + f * 1.414]]) { if (abs(v) < 1e-6) { if (abs(o) >= h) return 99; continue; } const m = (-h - o) / v, n = (h - o) / v; t0 = max(t0, min(m, n)), t1 = min(t1, max(m, n)); } return t1 > t0 ? t0 : 99;
}

// ---------- como nadam no tanque grande: quanto maior, mais calmo, mais lento para virar e mais longe do vidro. Os miúdos abrem caminho para os gigantes
function entraNoSalao(p) { // chega pela superfície, perto do vidro, e desce até a altura dos olhos
	const T = PORAO.tanque, [x, z] = noVidro(...noTq()), [nx, nz] = foraDoVidro(x, z), l = p.l, q = .6 + l * .48; Object.assign(p, { x: x - nx * q, z: z - nz * q, y: T.y1 - l * .1, giro: Math.atan2(-nx, -nz), pressa: 1, vai: [x - nx * (q + .3) - nz * (2 + l), T.y0 + 1.2 + l * .3, z - nz * (q + .3) + nx * (2 + l)], prazo: 9 + l * 2 }); tomba(p.x, p.z);
}
function nadaNoSalao(p, dt, t) {
	const T = PORAO.tanque, l = p.l, g_ = corpoLargo(l), [px, pz] = noTq(); if ((p.prazo -= dt) <= 0) sorteiaRumo(p); let [ax, ay, az] = p.vai, vem = false;
	if (p.curioso < .4 && l < .5 && aPe.ritmo < .2 && ateOVidro(px, pz) < 1) { const [gx, gz] = noVidro(px, pz); if (Math.hypot(gx - p.x, gz - p.z, p.y - 1.5) < 3.4) { const [nx, nz] = foraDoVidro(gx, gz), lado = (p.curioso - .2) * 4.5, q = .2 + l * .55; vem = true, ax = gx - nx * q - nz * lado, az = gz - nz * q + nx * lado, ay = 1.25 + .3 * sin(p.fase * .13 + p.curioso * 20); } }
	let dx = ax - p.x, dy = ay - p.y, dz = az - p.z; const d = Math.hypot(dx, dy, dz) || 1; if (!vem && d < .25 + l * .5) sorteiaRumo(p); dx /= d, dy /= d, dz /= d;
	for (const q of aquario.peixes) { // quem é bem maior não desvia de miúdo; o miúdo desvia do corpo inteiro dele, não só do meio
		if (q === p || q.l * 3 < l || q.x === undefined) continue; const lim = (g_ + corpoLargo(q.l)) * .62 + .06, longe = lim + q.l * .42; let x = p.x - q.x, z = p.z - q.z; if (abs(x) > longe || abs(z) > longe) continue; const y = p.y - q.y; if (abs(y) > lim) continue;
		if (q.l > 1.2) { const c = cos(q.giro), s = -sin(q.giro), u = limita(x * c + z * s, q.l * .42); x -= c * u, z -= s * u; } const r = Math.hypot(x, y, z) || .01; if (r < lim) { const f = (lim - r) / lim * 2.4 / r; dx += x * f, dy += y * f, dz += z * f; } }
	for (const [a, b, r, h] of ESTORVO) { const m = r + g_ * .5 + .1, x = p.x - a, z = p.z - b; if (abs(x) > m || abs(z) > m || p.y - l * .14 > h + .1) continue; const q = Math.hypot(x, z) || .01; if (q < m) { const f = (m - q) / m * 3 / q; dx += x * f, dz += z * f, dy += (m - q) / m * 2; } }
	const cx = cos(p.giro), cz = -sin(p.giro), beira = min(1.5, .35 + l * .25); for (const [a, h, b, r] of PEDRAS_ARCO) { // as pedras do arco: desvia antes e contorna, por cima, por baixo ou pelo lado
		const m = r + g_ * .32 + beira, u = limita((a - p.x) * cx + (b - p.z) * cz, l * .42), x = p.x + cx * u - a, z = p.z + cz * u - b, y = p.y - h; if (abs(x) > m || abs(z) > m || abs(y) > m) continue; const q = Math.hypot(x, y, z) || .01, f = m - q; if (f <= 0) continue;
		const w = f / beira * 1.5 / q; dx += x * w, dy += y * w * 1.4, dz += z * w; const dentro = f - beira; if (dentro > 0) { const g = min(dentro, dt * (.25 + dentro * 2.5)) / q; p.x += x * g, p.y += y * g, p.z += z * g; } }
	{ const mg = l * .42 + .3, s = ateOVidro(p.x, p.z) + mg; if (s > 0 && !vem) { const [nx, nz] = foraDoVidro(p.x, p.z), f = s / mg * 2.4; dx -= nx * f, dz -= nz * f; } }
	if (p.pressa > 0) p.pressa -= dt * .8; else if (l < 1 && Math.random() < dt * .035) p.pressa = 1; const parado = vem && d < .12, quer_ = parado ? .02 : (.15 + .17 * min(1, d)) * (1 + .5 * min(l, 2) + .22 * max(0, l - 2)) * (1 + (l < 1 ? 2.1 : .5) * max(0, p.pressa)); p.v += (quer_ - p.v) * (1 - exp(-dt * 2.2 / max(1, sqrt(l))));
	let alvo_ = Math.atan2(-dz, dx); if (parado) alvo_ = Math.atan2(p.z - pz, px - p.x); const vira_ = volteia(alvo_ - p.giro), gira_ = limita(vira_ * 2.4, l > 1 ? 1.4 / l ** .72 : 2.6 - 1.2 * l); p.w += (gira_ - p.w) * (1 - exp(-dt * 9 / max(1, l))), p.giro = volteia(p.giro + p.w * dt);
	const s_ = limita(dy, .8) * .6 / (1 + l * .14); p.sobe += (s_ - p.sobe) * (1 - exp(-dt * 2.4 / max(1, sqrt(l)))); const freia = max(.25, 1 - abs(vira_) * .35), c = cos(p.giro), s = -sin(p.giro); p.x += c * p.v * freia * dt, p.z += s * p.v * freia * dt, p.y += (p.sobe * max(p.v, .09) + .012 * sin(t * 1.1 + p.fase * .1) * (parado ? 1 : 0)) * dt;
	for (const [e, m] of [[0, .05 + l * (l > 1.5 ? .22 : .12)], [.5, .04], [-.5, .04]]) { const x = p.x + c * l * e, z = p.z + s * l * e, f = ateOVidro(x, z) + m; if (f > 0) { const [nx, nz] = foraDoVidro(x, z); p.x -= nx * f, p.z -= nz * f; } }
	const alto = T.y1 - .08 - l * .17, baixo = chaoDoTanque(p.x, p.z) + .06 + l * .17; if (p.y > alto) p.y = max(alto, p.y - dt * (.5 + l * .12)); else if (p.y < baixo) p.y = min(baixo, p.y + dt * (.5 + l * .12));
	p.fase += dt * (3.2 / max(1, l ** .6) + 26 * p.v / (.5 + l) + abs(p.w) * 1.6), p.forca = entre(p.forca, (.055 + .22 * min(.5, p.v)) * (l > 3 ? .75 : 1) + abs(p.w) * .022, 1 - exp(-dt * 5));
}
function olhaTanque() { // quem está fora da vista não é desenhado
	const e = porao.aguaG.matrixWorld.clone().premultiply(camera.matrixWorldInverse).elements, ty = TAN(), tx = ty * camera.aspect, ky = sqrt(1 + ty * ty), kx = sqrt(1 + tx * tx);
	return (p) => { const r = p.l * .62 * ESCALA, x = e[0] * p.x + e[4] * p.y + e[8] * p.z + e[12], y = e[1] * p.x + e[5] * p.y + e[9] * p.z + e[13], z = -(e[2] * p.x + e[6] * p.y + e[10] * p.z + e[14]); return z > -r && abs(x) < z * tx + r * kx && abs(y) < z * ty + r * ky; };
}
