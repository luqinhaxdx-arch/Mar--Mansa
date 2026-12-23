// ======================================================== oficina de ilhas: terra, árvores, casas, faróis, rochas...
// Cada região vira uma malha só. Tudo é feito aqui, em código, com facetas grandes como as montanhas desenhadas do jogo.
// "luz": 0 comum, 1 janela ou lâmpada (acende à noite), 2 cristal (brilha roxo), 3 água caindo. "vento": quanto balança.
const TINTA = {
	mato: "#4f9277", mato2: "#3b7f70", mato3: "#7bb07c", seco: "#a8ad62", viva: "#5fae5c", musgo: "#5d8f5a",
	pedra: "#7d8f8c", pedra2: "#5f7478", clara: "#b9b79f", rosa: "#e59a7c", coral: "#d9705f", creme: "#f0c79a", preta: "#2f3a52", preta2: "#222b43", neve: "#eef6f2",
	areia: "#f3dfa9", areia2: "#e3c98d", pinho: "#1f6560", pinho2: "#2c7a6c", pinho3: "#184f55", tronco: "#7a5138", copa: "#4b9a4f", copa2: "#6db554", copa3: "#358050", palma: "#58a84d", palma2: "#8cc152",
	branco: "#f7e9cd", vermelho: "#b84f33", azul: "#2f6f9a", amarelo: "#efb64c", madeira: "#a8764a", madeira2: "#855a3a", escuro: "#1f3d49", telha: "#c4603f", telha2: "#a94a38", luz: "#ffdf92", cristal: "#a06bff", cristal2: "#5fd0ff", espuma: "#f2fffa"
};
// de que é feito: 0 capim, 1 pedra, 2 areia, 3 neve, 4 parede, 5 madeira, 6 telha, 7 liso. Diz qual textura entra.
const FEITO = { mato: 0, mato2: 0, mato3: 0, seco: 0, viva: 0, musgo: 0, pedra: 1, pedra2: 1, clara: 1, preta: 1, preta2: 1, areia: 2, areia2: 2, neve: 3, branco: 4, creme: 4, amarelo: 4, rosa: 4, coral: 4, vermelho: 4, tronco: 5, madeira: 5, madeira2: 5, telha: 6, telha2: 6 };
const lin = {}; for (const k in TINTA) lin[k] = rgb(TINTA[k]).map((v) => (v / 255) ** 2.2), lin[k].m = FEITO[k] ?? 7;

function oficina(semente) {
	// três baldes: 0 construções, 1 chão e rochas (ganham malha fina), 2 plantas simples (dão lugar às fractais)
	const baldes = [0, 1, 2].map(() => ({ P: [], N: [], C: [], X: [], peca: [] })), plantas = [], emissores = []; let B = baldes[0];
	const r = J.sorteio(semente), praia = { p: [], u: [], id: [] };
	const vai = (a, b) => a + (b - a) * r(), quase = (v, q) => v * (1 + (r() - .5) * 2 * q);
	const cor = (c, q = .06) => { const b = typeof c === "string" ? lin[c] : c, m = 1 + (r() - .5) * 2 * q; const s = [b[0] * m, b[1] * m, b[2] * m * (1 + (r() - .5) * q)]; s.m = b.m ?? 1; return s; };
	const tri = (a, b, c, k, luz = 0, vento, norm) => {
		const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
		let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
		nx /= l, ny /= l, nz /= l;
		[a, b, c].forEach((q, i) => { B.P.push(q[0], q[1], q[2]), B.N.push(...(norm ? norm[i] : [nx, ny, nz])), B.C.push(k[0], k[1], k[2]), B.X.push(luz, vento ? vento[i] : 0, k.m ?? 7); });
	};
	const quad = (a, b, c, d, k, luz, vento) => { tri(a, b, c, k, luz, vento && [vento[0], vento[1], vento[2]]), tri(a, c, d, k, luz, vento && [vento[0], vento[2], vento[3]]); };
	// anotações para o visual completo; não gastam o sorteio, então as ilhas ficam no mesmo lugar em qualquer qualidade
	const sorteia = (x, z) => roda(sin(x * 12.9898 + z * 78.233) * 43758.5453, 1);
	const emite = (tipo, x, y, z, n, raio) => emissores.push({ tipo, x, y, z, n, raio });
	const anota = (tipo, x, y, z, s, tinta) => { const q = sorteia(x, z); plantas.push({ tipo, x, y, z, s, tinta, q }); if (tipo === "redonda" && q < .3) emite("folha", x, y + s * .6, z, 2, s * .4); if (q > .72 && tipo !== "junco") emite("vagalume", x, y + 1, z, 2, s * .5); };
	const gira = (x, z, a) => [cos(a) * x + sin(a) * z, -sin(a) * x + cos(a) * z];

	// caixa apoiada em y, girada; topo pode afinar
	const caixa = (x, y, z, lx, ly, lz, rot, k, luz = 0, afina = 1) => {
		const q = (sx, sy, sz) => { const [a, b] = gira(sx * lx / 2 * (sy ? afina : 1), sz * lz / 2 * (sy ? afina : 1), rot); return [x + a, y + sy * ly, z + b]; };
		const c = cor(k, .03);
		quad(q(-1, 0, 1), q(1, 0, 1), q(1, 1, 1), q(-1, 1, 1), c, luz), quad(q(1, 0, -1), q(-1, 0, -1), q(-1, 1, -1), q(1, 1, -1), c, luz);
		quad(q(1, 0, 1), q(1, 0, -1), q(1, 1, -1), q(1, 1, 1), c, luz), quad(q(-1, 0, -1), q(-1, 0, 1), q(-1, 1, 1), q(-1, 1, -1), c, luz), quad(q(-1, 1, 1), q(1, 1, 1), q(1, 1, -1), q(-1, 1, -1), c, luz);
	};
	// tronco de cone de y0 a y1
	const cone = (x, y0, z, r0, r1, alt, lados, k, luz = 0, vento, dx = 0, dz = 0) => {
		const f = r() * 6, v0 = vento ? vento[0] : 0, v1 = vento ? vento[1] : 0;
		for (let i = 0; i < lados; i++) {
			const a = f + i / lados * 2 * PI, b = f + (i + 1) / lados * 2 * PI, p = [x + cos(a) * r0, y0, z + sin(a) * r0], q = [x + cos(b) * r0, y0, z + sin(b) * r0], c = Array.isArray(k) ? k : cor(k, .045);
			const s = [x + dx + cos(b) * r1, y0 + alt, z + dz + sin(b) * r1], t = [x + dx + cos(a) * r1, y0 + alt, z + dz + sin(a) * r1];
			r1 > .01 ? (quad(q, p, t, s, c, luz, [v0, v0, v1, v1]), tri(s, t, [x + dx, y0 + alt, z + dz], c, luz, [v1, v1, v1])) : tri(q, p, t, c, luz, [v0, v0, v1]);
		}
	};
	// bola deformada: pedra (facetas) ou copa de árvore (macia)
	const bola = (x, y, z, rx, ry, rz, k, { torto = .22, macia = false, vento = 0, aneis = 5, lados = 8, luz = 0, topo } = {}) => {
		const s = r() * 99, p = [], nn = [];
		for (let i = 0; i <= aneis; i++) for (let j = 0; j <= lados; j++) {
			const a = i / aneis * PI, b = (j % lados) / lados * 2 * PI + (i % 2) * .3, d = 1 + torto * (sin(a * 3.1 + b * 2 + s) * .5 + sin(b * 3 + s * 2.3 + i) * .5) * sin(a);
			const nx = sin(a) * cos(b), ny = cos(a), nz = sin(a) * sin(b); nn.push([nx, ny, nz]), p.push([x + nx * rx * d, y + ny * ry * d, z + nz * rz * d]);
		}
		for (let i = 0; i < aneis; i++) for (let j = 0; j < lados; j++) {
			const a = i * (lados + 1) + j, b = a + 1, c = a + lados + 2, d = a + lados + 1, kk = topo && i < 2 ? topo : k;
			for (const t of [[a, c, b], [a, d, c]]) (i || t[1] !== c || t[2] !== b) && tri(p[t[0]], p[t[2]], p[t[1]], cor(kk, macia ? .035 : .07), luz, vento ? [vento, vento, vento] : 0, macia ? [nn[t[0]], nn[t[2]], nn[t[1]]] : 0);
		}
	};

	// linha da praia: raso turquesa e espuma em volta (contorno = pontos na beira da água)
	const beira = (pts, raso = 9, forca = 1) => {
		const m = pts.length, b0 = praia.p.length / 3; let cx = 0, cz = 0;
		for (const [x, z] of pts) cx += x / m, cz += z / m;
		pts.forEach(([x, z], i) => {
			const [ax, az] = pts[(i + m - 1) % m], [bx, bz] = pts[(i + 1) % m]; let nx = bz - az, nz = ax - bx; const l = Math.hypot(nx, nz) || 1; nx /= l, nz /= l;
			if (nx * (x - cx) + nz * (z - cz) < 0) nx = -nx, nz = -nz;
			for (const [k, u] of [[-1.6, -.15], [1.2, .12], [raso * .45, .45], [raso, 1]]) praia.p.push(x + nx * k, 0, z + nz * k), praia.u.push(u, raso, forca);
		});
		for (let i = 0; i < m; i++) for (let k = 0; k < 3; k++) { const a = b0 + i * 4 + k, b = b0 + (i + 1) % m * 4 + k; praia.id.push(a, b, a + 1, a + 1, b, b + 1); }
	};

	// pedaço de terra. perfil: colina, plato (paredão), areia, pico
	const terra = (x, z, rx, rz, alt, o = {}) => {
		const { rot = 0, perfil = "colina", topo = "mato", lado = "pedra", beirada = "clara", aneis = 8, lados = max(18, min(46, floor((rx + rz) * .55))), raso = 9, neve = 0, quebra = 1 } = o;
		const f = Array.from({ length: 6 }, () => r() * 2 * PI), g = r() * 50;
		const borda = (a) => 1 + quebra * (.13 * sin(a * 2 + f[0]) + .08 * sin(a * 3 + f[1]) + .055 * sin(a * 5 + f[2]) + .03 * sin(a * 9 + f[3]));
		const forma = { colina: (t) => (1 - t * t) ** 1.25, plato: (t) => 1 - suave(.7, .93, t) * .93 - .05 * t, areia: (t) => (1 - t * t) * .9 + .1 * (1 - t), pico: (t) => (1 - t) ** 1.35 }[perfil];
		const H = (a, t) => {
			const ox = cos(a) * t, oz = sin(a) * t, nv = sin(ox * 5 + g) * cos(oz * 4.3 + g * 2) * .5 + sin(ox * 9 + oz * 7 + g) * .25 + sin(oz * 13 - ox * 6 + g * 3) * .14;
			return alt * forma(t) * (1 + nv * (perfil === "areia" ? .25 : perfil === "plato" ? .16 : .55)) - 1.5 * suave(.86, 1, t) + .25;
		};
		const ponto = (a, t, y) => { const b = borda(a), [dx, dz] = gira(cos(a) * rx * t * b, sin(a) * rz * t * b, rot); return [x + dx, y ?? H(a, t), z + dz]; };
		const pp = []; for (let i = 0; i <= aneis; i++) for (let j = 0; j < lados; j++) {
			const t = perfil === "plato" ? [0, .3, .52, .68, .74, .8, .86, .93, 1][i] ?? i / aneis : i / aneis, jt = i && i < aneis ? (r() - .5) * .6 / aneis * (perfil === "plato" ? .25 : 1) : 0, ja = i ? (r() - .5) * .5 / lados * 2 * PI : 0;
			pp.push(ponto(j / lados * 2 * PI + ja, t + jt));
		}
		for (let i = 0; i < aneis; i++) for (let j = 0; j < lados; j++) {
			const a = pp[i * lados + j], b = pp[i * lados + (j + 1) % lados], c = pp[(i + 1) * lados + (j + 1) % lados], d = pp[(i + 1) * lados + j];
			for (const t of (i + j) % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) {
				if (i === 0 && t[0] !== a) continue;
				const m = (t[0][1] + t[1][1] + t[2][1]) / 3, ux = t[1][0] - t[0][0], uz = t[1][2] - t[0][2], uy = t[1][1] - t[0][1], vx = t[2][0] - t[0][0], vz = t[2][2] - t[0][2], vy = t[2][1] - t[0][1];
				const ny = abs(uz * vx - ux * vz) / (Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) || 1);
				const k = neve && m > alt * neve && ny > .35 ? "neve" : m < min(1.5, alt * .3) ? beirada : ny < (perfil === "plato" ? .8 : perfil === "pico" ? .72 : .5) ? lado : topo;
				tri(t[0], t[2], t[1], cor(k, .075));
			}
		}
		// contorno onde a terra encontra a água
		const cont = []; for (let j = 0; j < lados; j++) { const a = j / lados * 2 * PI; let u = 1; for (let t = .8; t <= 1; t += .02) if (H(a, t) < .1) { u = t; break; } const q = ponto(a, u, 0); cont.push([q[0], q[2]]); }
		beira(cont, raso); if (lado[0] !== "a" && raso < 20) cont.forEach(([u, v], i) => i % 4 === 0 && emite("espirro", u, 0, v, 4, 2.4));
		return { x, z, ponto, H, alt, solta: (n, faz, t0 = 0, t1 = .8) => { for (let i = 0; i < n; i++) { const a = r() * 2 * PI, t = sqrt(t0 * t0 + r() * (t1 * t1 - t0 * t0)); faz(...ponto(a, t), a, t); } } };
	};

	// ---------- plantas
	const pinheiro = (x, y, z, s) => {
		const k = ["pinho", "pinho2", "pinho3"][floor(r() * 3)], v = s * .012; anota("pinheiro", x, y, z, s, k); cone(x, y - .4, z, s * .05, s * .04, s * .3, 5, "tronco");
		for (const [h, rr, a] of [[.12, .27, .42], [.36, .21, .38], [.6, .145, .42]]) cone(x, y + s * h, z, s * rr * vai(.9, 1.1), 0, s * a, 7, k, 0, [v * h, v * (h + a)]);
	};
	const redonda = (x, y, z, s, k = ["copa", "copa2", "copa3"]) => {
		cone(x, y - .4, z, s * .06, s * .04, s * .5, 5, "tronco"); const c = k[floor(r() * k.length)]; anota("redonda", x, y, z, s, c);
		bola(x, y + s * .64, z, s * .3, s * .3, s * .3, c, { macia: true, vento: s * .008, torto: .12 }), bola(x + s * .16, y + s * .5, z + s * .1, s * .2, s * .18, s * .2, c, { macia: true, vento: s * .006, torto: .1, aneis: 4, lados: 7 });
		bola(x - s * .17, y + s * .52, z - s * .06, s * .19, s * .17, s * .19, c, { macia: true, vento: s * .006, torto: .1, aneis: 4, lados: 7 });
	};
	const palmeira = (x, y, z, s) => {
		anota("palmeira", x, y, z, s, sorteia(x, z) < .5 ? "palma" : "copa2"); const a = r() * 6.3, dx = cos(a) * s * .22, dz = sin(a) * s * .22; let q = [x, y - .4, z];
		for (let i = 0; i < 5; i++) { const t = (i + 1) / 5, p = [x + dx * t * t, y - .4 + s * .82 * t, z + dz * t * t]; cone(q[0], q[1], q[2], s * (.045 - .004 * i), s * (.041 - .004 * i), p[1] - q[1], 6, "madeira", 0, [s * .01 * (t - .2), s * .01 * t], p[0] - q[0], p[2] - q[2]); q = p; }
		for (let i = 0; i < 8; i++) {
			const b = a + i / 8 * 6.283 + vai(-.2, .2), L = s * vai(.38, .5), k = cor(i % 2 ? "palma" : "palma2", .08), pt = (t, w) => { const d = L * t, h = q[1] + L * (.34 * t - .72 * t * t), ww = L * .13 * w; return [q[0] + cos(b) * d - sin(b) * ww, h - abs(w) * L * .05, q[2] + sin(b) * d + cos(b) * ww]; };
			const v = s * .01; for (const [t0, w0, t1, w1] of [[0, .25, .4, 1], [.4, 1, .75, .8], [.75, .8, 1.05, .05]]) for (const l of [-1, 1]) quad(pt(t0, 0), pt(t1, 0), pt(t1, l * w1), pt(t0, l * w0), k, 0, [v * (1 + t0), v * (1 + 2 * t1), v * (1 + 2 * t1), v * (1 + t0)]);
		}
		for (let i = 0; i < 3; i++) bola(q[0] + cos(i * 2.1) * s * .04, q[1] - s * .03, q[2] + sin(i * 2.1) * s * .04, s * .028, s * .03, s * .028, "madeira2", { aneis: 3, lados: 5, macia: true, torto: 0 });
	};
	const seca = (x, y, z, s) => {
		const ramo = (p, a, el, L, w, nv) => { const q = [p[0] + cos(a) * cos(el) * L, p[1] + sin(el) * L, p[2] + sin(a) * cos(el) * L]; cone(p[0], p[1], p[2], w, w * .55, q[1] - p[1], 5, "escuro", 0, 0, q[0] - p[0], q[2] - p[2]); if (nv) for (let i = 0; i < 3; i++) ramo(q, a + vai(-1.4, 1.4) + i * 2, el * vai(.45, .8), L * .55, w * .55, nv - 1); };
		anota("seca", x, y, z, s, "escuro"), ramo([x, y - .4, z], r() * 6, 1.4, s * .5, s * .05, 2);
	};
	const arbusto = (x, y, z, rx, ry, rz) => { anota("arbusto", x, y, z, max(rx, ry) * 1.25, "viva"), bola(x, y, z, rx, ry, rz, "viva", { macia: true, aneis: 4, lados: 7, vento: .03 }); };
	const junco = (x, z, s) => { anota("junco", x, -.3, z, s * 1.1, "copa2"); for (let i = 0; i < 9; i++) { const a = x + vai(-1, 1) * s * .4, b = z + vai(-1, 1) * s * .4, h = s * vai(.6, 1.1), k = cor(i % 3 ? "copa2" : "viva", .1), w = s * .03, dx = vai(-.2, .2) * s; tri([a - w, -.4, b], [a + w, -.4, b], [a + dx, h, b], k, 0, [0, 0, s * .06]), tri([a, -.4, b - w], [a, -.4, b + w], [a + dx, h, b], k, 0, [0, 0, s * .06]); } };

	// ---------- construções
	const casa = (x, y, z, s, rot, parede = "branco", telhado = "telha") => {
		const lx = s * vai(1.05, 1.3), lz = s * .95, h = s * vai(.75, .95), top = h + s * .62; y -= .5;
		caixa(x, y, z, lx, h + .5, lz, rot, parede);
		const q = (a, b, c) => { const [u, v] = gira(a, c, rot); return [x + u, y + .5 + b, z + v]; }, e = 1.12, k = () => { const t = cor(telhado, .04); t.m = 6; return t; }, X2 = lx / 2 * e, Z2 = lz / 2 * e, hb = h - .06 * s; if (sorteia(x, z) < .4) { const [fx, fz] = gira(lx * .28, -lz * .2, rot); emite("fumaca", x + fx, y + h + s * .75, z + fz, 7, s * .1); }
		quad(q(-X2, hb, Z2), q(X2, hb, Z2), q(X2, top, 0), q(-X2, top, 0), k()), quad(q(X2, hb, -Z2), q(-X2, hb, -Z2), q(-X2, top, 0), q(X2, top, 0), k());
		const pr = cor(parede, .02); tri(q(-lx / 2, h, -lz / 2), q(-lx / 2, h, lz / 2), q(-lx / 2, top - .05 * s, 0), pr), tri(q(lx / 2, h, lz / 2), q(lx / 2, h, -lz / 2), q(lx / 2, top - .05 * s, 0), pr);
		const jan = (px, pz, w, ht, y0, luz, kk) => { const lado = abs(pz) > abs(px) * lz / lx; const b = cor(kk, .02), o = .02 * s; lado ? quad(...(pz > 0 ? [[-1, 0], [1, 0], [1, 1], [-1, 1]] : [[1, 0], [-1, 0], [-1, 1], [1, 1]]).map(([u, v]) => q(px + u * w / 2, y0 + v * ht, pz + Math.sign(pz) * o)), b, luz) : quad(...(px > 0 ? [[1, 0], [-1, 0], [-1, 1], [1, 1]] : [[-1, 0], [1, 0], [1, 1], [-1, 1]]).map(([u, v]) => q(px + Math.sign(px) * o, y0 + v * ht, pz + u * w / 2)), b, luz); };
		for (const l of [-1, 1]) jan(-lx * .27, l * lz / 2, s * .2, s * .24, h * .45, 1, "luz"), jan(lx * .27, l * lz / 2, s * .2, s * .24, h * .45, 1, "luz"), jan(l * lx / 2, 0, s * .22, s * .24, h * .45, 1, "luz");
		jan(0, lz / 2, s * .22, h * .62, 0, 0, "madeira2"); const [cx, cz] = gira(lx * .28, -lz * .2, rot); caixa(x + cx, y + .5 + h, z + cz, s * .16, s * .62, s * .16, rot, "clara");
	};
	const farois = [];
	const farol = (x, y, z, h, { a = "branco", b = "vermelho", faixas = 3, teto = "escuro" } = {}) => {
		const r0 = h * .115, r1 = h * .07, N = 12, na = faixas * 2 + 1; y -= .6; cone(x, y, z, r0 * 1.5, r0 * 1.4, h * .05, N, "pedra2");
		for (let i = 0; i < na; i++) { const t = i / na, u = (i + 1) / na; cone(x, y + h * (.04 + .74 * t), z, entre(r0, r1, t), entre(r0, r1, u), h * .74 / na, N, i % 2 ? b : a); }
		const t = y + h * .78; cone(x, t, z, r1 * 1.45, r1 * 1.55, h * .022, N, "escuro"); for (let i = 0; i < 10; i++) { const q = i / 10 * 6.283; caixa(x + cos(q) * r1 * 1.42, t + h * .02, z + sin(q) * r1 * 1.42, h * .006, h * .04, h * .006, 0, "escuro"); }
		cone(x, t + h * .06, z, r1 * 1.44, r1 * 1.44, h * .006, N, "escuro"), cone(x, t + h * .022, z, r1 * .8, r1 * .8, h * .1, 8, "luz", 1), cone(x, t + h * .122, z, r1 * 1.15, 0, h * .1, N, teto), bola(x, t + h * .222, z, h * .012, h * .014, h * .012, "amarelo", { aneis: 3, lados: 5 });
		quadPorta(x, y + h * .04, z, r0, h); farois.push({ x, y: t + h * .072, z, h });
	};
	const quadPorta = (x, y, z, r0, h) => { caixa(x, y, z + r0 * .96, h * .05, h * .085, h * .02, 0, "madeira2"); for (const v of [.3, .55]) caixa(x, y + h * v, z + entre(r0, h * .07, v + .05) * .99, h * .022, h * .035, h * .012, 0, "luz", 1); };
	const cais = (x, z, comp, rot, alt = 1.3) => {
		const [dx, dz] = gira(1, 0, rot); for (let i = 0; i < comp / 1.1; i++) { const t = i * 1.1; caixa(x + dx * t, alt - .18 + vai(-.03, .03), z + dz * t, .95, .2, 3, rot, i % 3 ? "madeira" : "madeira2"); }
		for (let i = 0; i <= comp / 5; i++) for (const l of [-1, 1]) { const [px, pz] = gira(i * 5, l * 1.5, rot); caixa(x + px, -2, z + pz, .35, alt + 2.8, .35, rot, "madeira2"); }
		const [fx, fz] = gira(comp - .6, 1.4, rot); caixa(x + fx, alt, z + fz, .16, 2.6, .16, rot, "escuro"), caixa(x + fx, alt + 2.6, z + fz, .5, .6, .5, rot, "luz", 1);
	};
	const casco = (x, y, z, L, rot, k = "branco", borda = "madeira") => { // barquinho
		const w = L * .2, sec = [[-.5, .75, .02], [-.2, 1, 0], [.15, .95, 0], [.38, .55, .05], [.5, .02, .1]], q = (i, s, h) => { const [u, v] = gira(sec[i][0] * L, s * w * sec[i][1] * (h ? 1 : .62), rot); return [x + u, y + (h ? L * (.13 + sec[i][2]) : -L * .05), z + v]; };
		for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const c = cor(k, .02), a = q(i, s, 0), b = q(i + 1, s, 0), d = q(i + 1, s, 1), e = q(i, s, 1); s > 0 ? quad(a, b, d, e, c) : quad(b, a, e, d, c); quad(q(i, -1, 1), q(i, 1, 1), q(i + 1, 1, 1), q(i + 1, -1, 1), cor(borda, .04)); }
		quad(q(0, -1, 0), q(0, 1, 0), q(0, 1, 1), q(0, -1, 1), cor(k, .02));
	};
	const veleiro = (x, z, L, rot, vela = "branco", kc = "branco") => {
		casco(x, .1, z, L, rot, kc); const q = (a, h, c = 0) => { const [u, v] = gira(a * L, c * L, rot); return [x + u, .1 + h * L, z + v]; }, v1 = cor(vela, .02), v2 = cor(vela, .02).map((v) => v * .86);
		const [mx, mz] = gira(.04 * L, 0, rot); cone(x + mx, .1, z + mz, L * .012, L * .008, L * 1.18, 5, "madeira2");
		for (const l of [1, -1]) { const pts = [q(.02, .22), q(-.46, .24, .07), q(.02, 1.14)], pt2 = [q(.07, 1.02), q(.07, .24, .05), q(.47, .2)]; l > 0 ? (tri(...pts, v1), tri(...pt2, v2)) : (tri(pts[1], pts[0], pts[2], v1), tri(pt2[1], pt2[0], pt2[2], v2)); }
		const b = cor("vermelho"); tri(q(.04, 1.18), q(-.1, 1.21), q(.04, 1.25), b), tri(q(-.1, 1.21), q(.04, 1.18), q(.04, 1.25), b);
	};
	// ---------- rochas
	const pedra = (x, z, s, k = "pedra", o = {}) => { const y = o.y ?? s * .12; bola(x, y, z, s * vai(.8, 1.2), s * vai(.6, .9) * (o.alta || 1), s * vai(.8, 1.2), k, { torto: .3, aneis: 5, lados: 7, topo: o.topo }); if (!o.seca && s > 1.6) emite("espirro", x, 0, z, 5, s * 1.1); if (!o.seca) beira(Array.from({ length: 12 }, (_, i) => [x + cos(i / 12 * 6.283) * s * 1.05, z + sin(i / 12 * 6.283) * s * 1.05]), o.raso || 4 + s * .4); };
	const agulha = (x, z, s, h, k = "pedra", topo = "musgo", o = {}) => { // rocha alta saindo do mar
		const L = 10, A = 9, f = r() * 9, pp = [], meio = o.faixa && lin[k].map((v, i) => v * .55 + lin[o.faixa][i] * .45), perfil = (t) => (o.fina ? entre(1, .12, t ** .8) : entre(1.05, .72, t) + .18 * sin(t * 5 + f)) * (t > .97 && !o.fina ? .55 : 1);
		const ix = vai(-.12, .12) * h, iz = vai(-.12, .12) * h;
		for (let i = 0; i <= A; i++) for (let j = 0; j < L; j++) { const t = i / A, a = j / L * 6.283 + (i % 2) * .2, d = s * perfil(t) * (1 + .22 * sin(a * 3 + f + t * 4) + .14 * (r() - .5)); pp.push([x + cos(a) * d + ix * t * t, -1.5 + (h + 1.5) * t + (i === A ? r() * h * .05 : 0), z + sin(a) * d + iz * t * t]); }
		for (let i = 0; i < A; i++) for (let j = 0; j < L; j++) { const a = pp[i * L + j], b = pp[i * L + (j + 1) % L], c = pp[(i + 1) * L + (j + 1) % L], d = pp[(i + 1) * L + j], kk = i === A - 1 && topo ? topo : i % 3 === 1 && o.faixa ? meio : k; tri(b, a, d, cor(kk, .09)), tri(b, d, c, cor(kk, .09)); }
		const c = [x + ix, h * (o.fina ? 1.12 : 1.03), z + iz]; for (let j = 0; j < L; j++) tri(pp[A * L + (j + 1) % L], pp[A * L + j], c, cor(topo || k, .07));
		o.seca || emite("espirro", x, 0, z, 8, s * 1.15), o.seca || beira(Array.from({ length: 14 }, (_, i) => [x + cos(i / 14 * 6.283) * s * 1.12, z + sin(i / 14 * 6.283) * s * 1.12]), o.raso || 7);
		return c;
	};
	const arco = (x, z, vao, alt, grosso, rot, k = "rosa", o = {}) => { // arco de pedra; vao = distância entre os pés
		const n1 = 22, L = 10, pp = [], f = r() * 9, meio = o.faixa && lin[k].map((v, i) => v * .55 + lin[o.faixa][i] * .45);
		for (let i = 0; i <= n1; i++) {
			const t = i / n1, a = PI * (1 - t), cx = cos(a) * vao / 2 * (1 + .06 * sin(t * 9 + f)), cy = sin(a) ** .8 * alt - 2 * (1 - sin(a)), g = grosso * (1 + .75 * abs(t * 2 - 1) ** 2.6 + .16 * sin(t * 13 + f) + (o.torto || 0) * (t - .5));
			const tx = -sin(a) * (1), ty = cos(a) * -1; // direção para fora
			for (let j = 0; j < L; j++) { const b = j / L * 6.283, d = g * (1 + .2 * sin(b * 3 + t * 8 + f) + .16 * (r() - .5)), u = cos(b) * d, v = sin(b) * d * (o.fundo || 1.1), [px, pz] = gira(cx + cos(a) * u, v, rot); pp.push([x + px, max(-2, cy + sin(a) * u), z + pz]); }
		}
		for (let i = 0; i < n1; i++) for (let j = 0; j < L; j++) { const a = pp[i * L + j], b = pp[i * L + (j + 1) % L], c = pp[(i + 1) * L + (j + 1) % L], d = pp[(i + 1) * L + j]; for (const t of [[a, b, d], [b, c, d]]) { const y = (t[0][1] + t[1][1] + t[2][1]) / 3, uy = (t[1][2] - t[0][2]) * (t[2][0] - t[0][0]) - (t[1][0] - t[0][0]) * (t[2][2] - t[0][2]), ny = uy / (Math.hypot(uy, (t[1][1] - t[0][1]) * (t[2][2] - t[0][2]) - (t[1][2] - t[0][2]) * (t[2][1] - t[0][1]), (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0])) || 1); tri(...t, cor(ny > .62 && o.topo && y > 3 ? o.topo : floor(y / (alt * .13)) % 3 === 1 && o.faixa ? meio : k, .08)); } }
		for (const l of [-1, 1]) { const [px, pz] = gira(l * vao / 2, 0, rot), s = grosso * 1.9; beira(Array.from({ length: 14 }, (_, i) => [x + px + cos(i / 14 * 6.283) * s, z + pz + sin(i / 14 * 6.283) * s]), o.raso || 9); }
	};
	const basalto = (x, z, s, h, qtd = 16, k = "pedra2") => { for (let i = 0; i < qtd; i++) { const a = i * 2.4, d = sqrt(i) * s * .92, hh = max(1.5, h * (1 - (d / (sqrt(qtd) * s)) ** 1.4 * .8) * vai(.8, 1.1)); cone(x + cos(a) * d, -1.5, z + sin(a) * d, s * .54, s * .54, hh + 1.5, 6, r() < .5 ? k : "pedra"), cone(x + cos(a) * d, hh, z + sin(a) * d, s * .5, s * .42, s * .1, 6, "mato3"); } const q = sqrt(qtd) * s; beira(Array.from({ length: 14 }, (_, i) => [x + cos(i / 14 * 6.283) * q, z + sin(i / 14 * 6.283) * q]), 8); };
	const cristal = (x, y, z, s) => { emite("faisca", x, y, z, 9, s * .7); for (let i = 0; i < 5; i++) { const a = i * 1.3 + r(), h = s * vai(.6, 1.3), d = s * .22 * (i ? 1 : 0), k = i % 3 === 1 ? "cristal2" : "cristal", dx = cos(a) * s * .3 * (i ? 1 : 0), dz = sin(a) * s * .3 * (i ? 1 : 0); cone(x + cos(a) * d, y - .5, z + sin(a) * d, s * .13, s * .16, h * .7, 5, k, 2, 0, dx * .7, dz * .7), cone(x + cos(a) * d + dx * .7, y - .5 + h * .7, z + sin(a) * d + dz * .7, s * .16, 0, h * .3, 5, k, 2, 0, dx * .3, dz * .3); } };
	const cachoeira = (x, y, z, w, h, rot) => { emite("cascata", x, .4, z + 3, 60, w * .55); const N = 9, q = (i, l) => { const t = i / N, [u, v] = gira(l * w * (.42 + .16 * t), 1.6 * suave(0, .25, t) + t * 1.5, rot); return [x + u, y - h * t * t * .25 - h * .75 * t, z + v]; }; for (let i = 0; i < N; i++) quad(q(i + 1, -1), q(i + 1, 1), q(i, 1), q(i, -1), lin.espuma, 3); for (let i = 0; i < 7; i++) bola(...q(N, vai(-1, 1)), w * .16, w * .11, w * .16, "espuma", { macia: true, aneis: 4, lados: 7, luz: 3 }); };
	const naufragio = (x, z, L, rot) => {
		const tomba = .42, q = (a, h, c) => { const y = h * cos(tomba) - c * sin(tomba), cc = c * cos(tomba) + h * sin(tomba), e = a * .16, [u, v] = gira(a * L, cc * L, rot); return [x + u, y * L + e * L - L * .05, z + v]; };
		const m = 12, pr = (t) => .15 * sqrt(max(0, 1 - abs(t * 2 - 1.05) ** 3));
		for (let i = 0; i < m; i++) { const t = i / m, u = (i + 1) / m, a = t - .5, b = u - .5; for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { if (r() < .2 && k > 1) continue; const f = (h) => .3 + .75 * sqrt(h), h0 = k / 4, h1 = (k + 1) / 4 - .02, p = [q(a, h0 * .2, s * pr(t) * f(h0)), q(b, h0 * .2, s * pr(u) * f(h0)), q(b, h1 * .2, s * pr(u) * f(h1)), q(a, h1 * .2, s * pr(t) * f(h1))], c = cor(k % 2 ? "madeira2" : "tronco", .12); quad(...p, c), quad(p[1], p[0], p[3], p[2], c); } }
		for (const [a, h] of [[-.2, .62], [.12, .75]]) { const p = q(a, 0, 0), t = q(a, h, 0); cone(p[0], p[1], p[2], L * .014, L * .009, t[1] - p[1], 6, "tronco", 0, 0, t[0] - p[0], t[2] - p[2]); const v = q(a - .15, h * .72, 0), w = q(a + .15, h * .78, 0); caixa((v[0] + w[0]) / 2, v[1], (v[2] + w[2]) / 2, L * .3, L * .012, L * .012, rot, "tronco"); const c = cor("clara", .05), e = q(a - .12, h * .7, 0), g = q(a + .1, h * .74, 0), o = q(a - .02, h * .34, .05); tri(e, g, o, c, 0, [0, 0, .6]), tri(g, e, o, c, 0, [0, 0, .6]); }
		beira(Array.from({ length: 18 }, (_, i) => { const [u, v] = gira(cos(i / 18 * 6.283) * L * .52, sin(i / 18 * 6.283) * L * .22, rot); return [x + u, z + v]; }), 7);
	};
	const boiaMar = (x, z, k = "vermelho") => { cone(x, -.8, z, 1.1, 1.25, 1.5, 10, k), cone(x, .7, z, .85, .32, 2.6, 6, "branco"), cone(x, 3.3, z, .4, .4, .5, 6, "luz", 1), cone(x, 3.8, z, .5, 0, .4, 6, k); beira(Array.from({ length: 12 }, (_, i) => [x + cos(i / 12 * 6.283) * 1.25, z + sin(i / 12 * 6.283) * 1.25]), 2); };

	const no = (b, f) => (...a) => { const v = B; B = baldes[b]; const i = B.P.length / 9, q = f(...a); if (v !== B) B.peca.push([i, B.P.length / 9]); B = v; return q; };
	return { emite, r, vai, cor, tri, quad, caixa, cone, bola, beira, terra: no(1, terra), pinheiro: no(2, pinheiro), redonda: no(2, redonda), palmeira: no(2, palmeira), seca: no(2, seca), junco: no(2, junco), arbusto: no(2, arbusto), casa, farol, farois, cais, casco, veleiro, pedra: no(1, pedra), agulha: no(1, agulha), arco: no(1, arco), basalto, cristal, cachoeira, naufragio, boiaMar, gira,
		fecha: () => ({ malhas: baldes.map((b) => geometria(b.P, null, { normal: [b.N, 3], color: [b.C, 3], aMais: [b.X, 3] })), chao: baldes[1], plantas, emissores, praia: geometria(praia.p, praia.id, { aPraia: [praia.u, 3] }), triangulos: baldes.reduce((s, b) => s + b.P.length / 9, 0) }) };
}

// ---------- como tudo na ilha é pintado: luz em faixas suaves, pincelada, sombra, distância e hora do dia
const GLSL_ILHA = GLSL_SOMBRA + `
uniform float uTexto,uRelevoOn; uniform vec3 uLuz,uCorIlha,uAstro,uCorAstro; uniform sampler2D uTexMato,uTexPedra,uTexAreia,uTexReboco,uTexMadeira,uTexTelha;
uniform float uAPe; uniform vec3 uDono;
void cortaPerto(float dist){ if(uAPe>.5){ if(uPasso<.5&&uEspelho>0.&&sorte(floor(gl_FragCoord.xy)*.017)>smoothstep(.7,1.9,dist)) discard; return; } if(uPasso<.5&&uEspelho>0.&&dist<17.&&sorte(floor(gl_FragCoord.xy)*.017)>smoothstep(5.,17.,dist)) discard; }
// cor já com textura -> cor na luz do momento. sol: quanto de sol direto chega; folha: quanto a luz atravessa
vec3 ilumina(vec3 cor,vec3 N,vec3 P,float pin,float sol,float ao,float folha){
	vec3 R=P-uCam; float dist=length(R); vec3 V=-R/dist; float d=dot(N,uLuz), so=mix(smoothstep(-.12,.2,d),clamp(d*.5+.5,0.,1.),.42);
	so*=mix(1.,sol,.8); float k=mix(.4,1.1,so)+.13*N.y+(pin-.5)*.2; k*=mix(.42,1.,ao);
	vec3 c=cor*k; c=mix(c*vec3(.72,.95,1.12),c,smoothstep(.1,.75,so)*mix(.5,1.,ao));
	vec3 A=normalize(vec3(uAstro.x,.05,uAstro.z)); float contra=max(0.,dot(-V,A)), bo=pow(1.-abs(dot(N,V)),3.)*contra; c+=uCorAstro*bo*.22*(.18+.82*min(1.,dot(cor,vec3(2.6))))*(1.-uHora.z)*(1.-uHora.x*.6)*ao;
	c+=cor*uCorAstro*folha*pow(contra,6.)*.3*(1.-uHora.z)*(1.-uHora.x*.8)*ao; // folha contra o sol: a luz atravessa
	return c; }
vec3 ambiente(vec3 c,vec3 N,vec3 P,float aceso){ float dist=length(P-uCam); c+=${hex("#b3cbff")}*uRaio.x*(.05+.12*max(0.,N.y));
	c=mix(c,uCorBruma,aceso>.5?.12:(1.-exp(-max(0.,dist-90.)/780.))*mix(1.,.62,smoothstep(0.,60.,P.y))); return nevoa(c,dist,P.y); }
vec3 noitece(vec3 c){ return mix(c*uCorIlha,${hex("#0e2c50")},uEscuro*.6); }
float pincel(vec3 L){ vec2 w=vec2(L.x*.8+L.z*.6,L.y*1.7+L.z*.35-L.x*.2); return ruido(w*vec2(.34,.9))*.6+ruido(w*vec2(1.1,2.8))*.4; }
vec4 tres(sampler2D t,vec3 p,vec3 w){ return texture2D(t,p.zy)*w.x+texture2D(t,p.xz)*w.y+texture2D(t,p.xy)*w.z; } // três lados: a textura não estica em paredão
vec3 pesos(vec3 n){ vec3 w=pow(abs(n),vec3(4.)); return w/(w.x+w.y+w.z); }
// inclina a superfície conforme a altura da textura, para cada pedrinha pegar luz do seu lado
vec3 saliencia(vec3 N,vec3 P,float h){ vec3 a=dFdx(P),b=dFdy(P),r1=cross(b,N),r2=cross(N,a); float d=dot(a,r1); vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(max(abs(d),1e-6)*N-g); }
vec3 saliencia2(vec3 N,vec3 P,vec2 dh){ vec3 a=dFdx(P),b=dFdy(P),r1=cross(b,N),r2=cross(N,a); float d=dot(a,r1); return normalize(max(abs(d),1e-6)*N-sign(d)*(dh.x*r1+dh.y*r2)); }
// de perto, a altura da pedra é lida de novo um ponto ao lado: sem isso as rachaduras saem em degraus de dois em dois pontos
float altPedra(vec3 p,vec3 w,vec3 a,vec3 b){ return textureGrad(uTexPedra,p.zy,a.zy,b.zy).a*w.x+textureGrad(uTexPedra,p.xz,a.xz,b.xz).a*w.y+textureGrad(uTexPedra,p.xy,a.xy,b.xy).a*w.z; }
vec2 degrau(vec3 p,vec3 w,vec3 a,vec3 b,float h){ return vec2(altPedra(p+a,w,a,b),altPedra(p+b,w,a,b))-h; }
`;
const peleIlha = material(`attribute vec3 aMais; uniform float uEspelho; varying vec3 vP,vN,vCor,vL,vNL; varying vec3 vM;
	void main(){ vec3 q=position; vec4 p=modelMatrix*vec4(q,1.); vM=aMais; vL=q; vNL=normal; float so=1.+uAgitado*1.6+uHora.z*1.4;
	 p.x+=aMais.y*so*(sin(uT*1.3+p.x*.09+p.z*.07)+.45*sin(uT*2.9+p.x*.31)); p.z+=aMais.y*so*.5*cos(uT*1.1+p.z*.11);
	 vP=p.xyz; vN=mat3(modelMatrix)*normal; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_ILHA + `
	varying vec3 vP,vN,vCor,vL,vNL; varying vec3 vM;
	void main(){
		if(uEspelho<0.&&vP.y<0.) discard;
		vec3 R=vP-uCam; float dist=length(R); cortaPerto(dist);
		vec3 N=normalize(vN), V=-R/dist; if(dot(N,V)<0.&&vM.x!=3.) N=-N; APOIO(N,vP)
		vec3 cor=vCor; float h=0.;
		if(uTexto>.5&&vM.x<.5){ vec3 n=normalize(vNL), T=abs(n.y)>.92?vec3(1.,0.,0.):normalize(vec3(n.z,0.,-n.x)), S=abs(n.y)>.92?vec3(0.,0.,1.):cross(n,T); vec2 u=vec2(dot(vL,T),dot(vL,S)); float m=vM.z; vec4 t=vec4(.5);
			if(m<.5) t=texture2D(uTexMato,vL.xz/11.); else if(m<1.5) t=tres(uTexPedra,vL/9.,pesos(n)); else if(m<2.5) t=texture2D(uTexAreia,vL.xz/12.); else if(m>3.5&&m<4.5) t=texture2D(uTexReboco,u/8.); else if(m>4.5&&m<5.5) t=texture2D(uTexMadeira,u/5.5); else if(m>5.5&&m<6.5) t=texture2D(uTexTelha,u/6.5);
			cor*=t.rgb*2.; h=t.a*.16; vec3 pa=dFdx(vL)/9., pb=dFdy(vL)/9.; vec2 dh=vec2(dFdx(h),dFdy(h)); if(dist<150.&&m>.5&&m<1.5) dh=degrau(vL/9.,pesos(n),pa,pb,t.a)*.16; N=mix(N,saliencia2(N,vP,dh),smoothstep(420.,120.,dist)*.8); }
		float ao=oclusao(), sol=sombraIlha(vP+N*.5);
		vec3 c=ilumina(cor,N,vP,pincel(vL),sol,ao,0.);
		c*=mix(1.,.62,smoothstep(1.,.1,vP.y)*step(-.5,vP.y)*(1.-step(.5,vM.x))); // molhado na beira
		c=noitece(c);
		if(vM.x>.5&&vM.x<1.5){ float li=smoothstep(.25,.6,uEscuro); c=mix(mix(vCor*.55,vCor,.35),${hex("#ffcf6b")}*1.25,li); }
		else if(vM.x>1.5&&vM.x<2.5) c=mix(c,vCor*(1.05+.35*sin(uT*1.4+vP.x*.3+vP.z*.4)),.45+.5*uEscuro);
		else if(vM.x>2.5){ float q=ruido(vec2((vP.x+vP.z)*1.6,vP.y*.28+uT*2.4))*.6+ruido(vec2((vP.x-vP.z)*3.4,vP.y*.6+uT*3.6))*.4; c=mix(${hex("#7fd0d2")},${hex("#f7fffc")},smoothstep(.3,.55,q))*mix(vec3(1.),vec3(.2,.32,.5),uEscuro)*mix(vec3(1.),uCorIlha,.5); }
		c=ambiente(c,N,vP,vM.x>.5&&vM.x<1.5&&uEscuro>.3?1.:0.);
		float re=uEspelho<0.?.5:1.; float ace=vM.x>.5&&vM.x<1.5?smoothstep(.25,.6,uEscuro)*.8:vM.x>1.5&&vM.x<2.5?.3*uEscuro:0.; // janelas, faróis e cristais acesos brilham no filtro
		gl_FragColor=vec4(c*re,uEspelho<0.?re:1.-ace*uBrilha*(1.-.6*uNevoa)); // no reflexo da água as ilhas ficam mais leves que o barco${FIM}}`, { vertexColors: true, blending: 0 });

// ---------- chão e rochas na malha fina: arredonda as facetas, empurra a superfície pelo mapa de relevo e mistura as texturas
const peleFina = material(`attribute vec4 aFeito; attribute float aRelevo; uniform float uEspelho,uRelevoOn; uniform sampler2D uRelevo; varying vec3 vP,vN,vCor,vL,vNL; varying vec4 vF; varying float vR;
	void main(){ vec3 n=normalize(normal), q=position, w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vF=aFeito; vR=aRelevo;
	 if(uRelevoOn>.5){ vec3 p=q/21.; float pd=textureLod(uRelevo,p.zy,1.).r*w.x+textureLod(uRelevo,p.xz,1.).r*w.y+textureLod(uRelevo,p.xy,1.).r*w.z; pd=pd*.75+.25*(textureLod(uRelevo,q.zy/8.,1.).r*w.x+textureLod(uRelevo,q.xz/8.,1.).r*w.y+textureLod(uRelevo,q.xy/8.,1.).r*w.z);
	  vec4 g=textureLod(uRelevo,q.xz/26.,1.); float pe=clamp(aFeito.y,0.,1.); q+=n*aRelevo*((pd-.5)*3.*pe+(g.g-.5)*1.5*aFeito.x+(g.b-.5)*.8*aFeito.z+(g.a-.5)*1.2*aFeito.w)*smoothstep(-1.2,.6,position.y); }
	 vec4 p=modelMatrix*vec4(q,1.); vL=q; vNL=n; vP=p.xyz; vN=mat3(modelMatrix)*n; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_ILHA + `
	uniform sampler2D uRelevo; varying vec3 vP,vN,vCor,vL,vNL; varying vec4 vF; varying float vR;
	void main(){
		if(uEspelho<0.&&vP.y<0.) discard;
		vec3 R=vP-uCam; float dist=length(R); cortaPerto(dist); vec3 n=normalize(vNL), N=normalize(vN), G=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(G,N)<0.) G=-G; if(uEspelho<0.) G=N;
		N=normalize(mix(N,G,uRelevoOn*.55)); APOIO(N,vP)
		vec4 f=vF; float in1=n.y; f.y+=f.x*smoothstep(.8,.52,in1); f.x*=smoothstep(.45,.75,in1); // onde é íngreme, a pedra aparece
		vec3 cor=vCor, w=pesos(n); float h=0.;
		if(uTexto>.5){ vec4 tp=tres(uTexPedra,vL/19.,w), tg=texture2D(uTexMato,vL.xz/12.), ta=texture2D(uTexAreia,vL.xz/14.); vec4 g2=texture2D(uTexMato,vL.zx/41.+.3), p2=tres(uTexPedra,vL.zyx/53.+.4,w.zyx);
			tp.rgb*=mix(vec3(1.),p2.rgb*2.,.55); tg.rgb*=mix(vec3(1.),g2.rgb*2.,.6);
			vec4 a=vec4(tg.a+.05,tp.a+.12,ta.a*.6+.1,.62)*step(.02,f)*1.+f*1.5; float m=max(max(a.x,a.y),max(a.z,a.w))-.28; vec4 q=max(a-m,0.)*step(.02,f); q/=q.x+q.y+q.z+q.w+1e-4;
			// onde a pedra vence no meio do capim, a tinta puxa para pedra
			vec3 pe=mix(cor,${hex("#8a8f80")}*dot(cor,vec3(.3,.6,.1))*3.2,.6*clamp(vF.x*q.y,0.,1.)); cor=pe*2.*(tp.rgb*q.y+tg.rgb*q.x+ta.rgb*q.z+vec3(.5)*q.w+vec3(.5)*(1.-q.x-q.y-q.z-q.w));
			h=tp.a*q.y*.75+tg.a*q.x*.42+ta.a*q.z*.12; float hr=tg.a*q.x*.42+ta.a*q.z*.12; vec3 pa=dFdx(vL)/19., pb=dFdy(vL)/19.; vec2 dh=vec2(dFdx(h),dFdy(h)), dr=vec2(dFdx(hr),dFdy(hr)); if(dist<150.&&q.y>.02) dh=mix(dh,degrau(vL/19.,w,pa,pb,tp.a)*q.y*.75+dr,smoothstep(150.,110.,dist)); N=mix(N,saliencia2(N,vP,dh),smoothstep(620.,160.,dist)); N=normalize(N); }
		float ao=oclusao(), sol=sombraIlha(vP+N*.6);
		vec3 c=ilumina(cor,N,vP,mix(pincel(vL),.5,uTexto*.6),sol,ao,0.);
		c*=mix(1.,.58,smoothstep(1.3,.1,vP.y+.5*ruido(vL.xz*.4))*(1.-f.z*.5)); // molhado na beira
		c=ambiente(noitece(c),N,vP,0.); float re=uEspelho<0.?.5:1.; gl_FragColor=vec4(c*re,re);${FIM}}`, { vertexColors: true, blending: 0 });
// Reparte cada triângulo do chão em muitos, arredondando pelo caminho. Trabalha aos poucos para não travar o jogo.
const Atributo = Object.getPrototypeOf(J.Float32BufferAttribute);
function* refina(chao, nivel) {
	const { P, C, X, peca } = chao, alvoAresta = nivel > 1 ? 1.25 : 2.3, planos = []; let nv = 0, ni = 0;
	for (const [i, f] of peca) {
		let ar = 0, area = 0; for (let t = i; t < f; t++) for (let k = 0; k < 3; k++) { const a = t * 9 + k * 3, b = t * 9 + (k + 1) % 3 * 3; ar += Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]); }
		ar /= max(1, (f - i) * 3); const n = max(1, min(nivel > 1 ? 7 : 4, Math.round(ar / alvoAresta))); planos.push([i, f, n, ar]), nv += (f - i) * (n + 1) * (n + 2) / 2, ni += (f - i) * n * n * 3;
	}
	const p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), c = new Float32Array(nv * 3), m = new Uint8Array(nv * 4), rl = new Float32Array(nv), id = new Uint32Array(ni); let v = 0, q = 0;
	for (const [ini, fim, N, ar] of planos) {
		const solda = new Map(), dono = []; // junta os cantos que se encostam: direção, cor e matéria médias
		for (let t = ini; t < fim; t++) {
			const a = t * 9, ux = P[a + 3] - P[a], uy = P[a + 4] - P[a + 1], uz = P[a + 5] - P[a + 2], vx = P[a + 6] - P[a], vy = P[a + 7] - P[a + 1], vz = P[a + 8] - P[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, mt = X[t * 9 + 2], k = mt === 0 || mt === 2 || mt === 3 ? mt : 1;
			for (let j = 0; j < 3; j++) {
				const b = a + j * 3, ch = Math.round(P[b] * 200) + "," + Math.round(P[b + 1] * 200) + "," + Math.round(P[b + 2] * 200); let s = solda.get(ch);
				if (!s) solda.set(ch, s = { n: [0, 0, 0], c: [0, 0, 0], m: [0, 0, 0, 0], k: 0 });
				s.n[0] += nx, s.n[1] += ny, s.n[2] += nz, s.c[0] += C[b], s.c[1] += C[b + 1], s.c[2] += C[b + 2], s.m[k]++, s.k++, dono.push(s);
			}
		}
		// de que lado é "fora"? pelo volume da peça: negativo quer dizer que os triângulos estão do avesso
		let vol = 0, ox = 0, oy = 1e9, oz = 0; for (let t = ini * 9; t < fim * 9; t += 3) ox += P[t] / (fim - ini) / 3, oz += P[t + 2] / (fim - ini) / 3, oy = min(oy, P[t + 1]);
		for (let a = ini * 9; a < fim * 9; a += 9) { const ax = P[a] - ox, ay = P[a + 1] - oy, az = P[a + 2] - oz, bx = P[a + 3] - ox, by = P[a + 4] - oy, bz = P[a + 5] - oz, cx = P[a + 6] - ox, cy = P[a + 7] - oy, cz = P[a + 8] - oz; vol += ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx); }
		for (const s of solda.values()) { const l = (Math.hypot(...s.n) || 1) * (vol < 0 ? -1 : 1); for (let j = 0; j < 3; j++) s.n[j] /= l, s.c[j] /= s.k; for (let j = 0; j < 4; j++) s.m[j] /= s.k; }
		const amp = min(1, ar * .16) * (nivel > 1 ? 1 : .8);
		for (let t = ini; t < fim; t++) {
			const S = [0, 1, 2].map((j) => dono[(t - ini) * 3 + j]), a = t * 9, base = v;
			for (let i = 0; i <= N; i++) for (let j = 0; j <= N - i; j++) {
				const w = [1 - (i + j) / N, i / N, j / N]; let x = 0, y = 0, z = 0, nx = 0, ny = 0, nz = 0;
				for (let k = 0; k < 3; k++) x += P[a + k * 3] * w[k], y += P[a + k * 3 + 1] * w[k], z += P[a + k * 3 + 2] * w[k], nx += S[k].n[0] * w[k], ny += S[k].n[1] * w[k], nz += S[k].n[2] * w[k];
				let dx = 0, dy = 0, dz = 0; for (let k = 0; k < 3; k++) { const s = S[k].n, d = ((x - P[a + k * 3]) * s[0] + (y - P[a + k * 3 + 1]) * s[1] + (z - P[a + k * 3 + 2]) * s[2]) * w[k]; dx -= d * s[0], dy -= d * s[1], dz -= d * s[2]; }
				p[v * 3] = x + dx * .6, p[v * 3 + 1] = y + dy * .6, p[v * 3 + 2] = z + dz * .6; const l = Math.hypot(nx, ny, nz) || 1; n[v * 3] = nx / l, n[v * 3 + 1] = ny / l, n[v * 3 + 2] = nz / l;
				for (let k = 0; k < 3; k++) c[v * 3 + k] = S[0].c[k] * w[0] + S[1].c[k] * w[1] + S[2].c[k] * w[2];
				for (let k = 0; k < 4; k++) m[v * 4 + k] = 255 * (S[0].m[k] * w[0] + S[1].m[k] * w[1] + S[2].m[k] * w[2]); rl[v++] = amp;
			}
			for (let i = 0, l = base; i < N; i++) { const g = N - i + 1; for (let j = 0; j < g - 1; j++) { id[q++] = l + j, id[q++] = l + g + j, id[q++] = l + j + 1; if (j < g - 2) id[q++] = l + j + 1, id[q++] = l + g + j, id[q++] = l + g + j + 1; } l += g; }
			if (t % 160 === 0) yield;
		}
		yield;
	}
	const g = new J.BufferGeometry(); g.setAttribute("position", new Atributo(p, 3)), g.setAttribute("normal", new Atributo(n, 3)), g.setAttribute("color", new Atributo(c, 3)), g.setAttribute("aFeito", new Atributo(m, 4, true)), g.setAttribute("aRelevo", new Atributo(rl, 1)), g.setIndex(new Atributo(id, 1)); return g;
}
const pelePraia = material(`attribute vec3 aPraia; varying vec3 vP,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); p.y=altura(p.xz)+.06+.0012*length(p.xz-uCam.xz); vP=p.xyz; vU=aPraia; gl_Position=projectionMatrix*viewMatrix*p; }`, `
	uniform vec3 uCorAgua; uniform float uForcaAgua; varying vec3 vP,vU;
	void main(){ float dist=length(vP-uCam), u=vU.x, m=u*vU.y; vec2 q=vP.xz+uVi.xz; float r1=ruido(q*.55+vec2(uT*.12,0.)), r2=ruido(q*1.7-vec2(0.,uT*.2)), v=u<0.?0.:1.;
		vec3 raso=mix(mix(${hex("#57dcc9")},uCorAgua*1.5,uForcaAgua*.6),${hex("#1c5878")},uEscuro*.86); raso=mix(raso,uCorBruma,uHora.y*.35);
		float a=(1.-smoothstep(.1,1.,u+(r1-.5)*.3))*.6;
		// espuma: a beirada branca e uma onda que chega e recua
		float on=fract(uT*.11+r1*.35), linha=1.-smoothstep(.0,.5+.02*dist*.1,abs(m-(1.-on)*vU.y*.55-r2*.8)-.12), fio=1.-smoothstep(.5,1.5+.004*dist,m+(r2-.4)*1.4-.5*sin(uT*.8+r1*6.)*(1.+uAgitado));
		float es=max(fio,linha*on*(1.-on)*3.2*smoothstep(.25,.6,r2+.2))*vU.z; vec3 br=mix(mix(${hex("#f4fff9")},uCorIlha2(),.35),${hex("#7fa9c6")},uEscuro*.85);
		vec3 c=mix(raso,br,clamp(es,0.,1.)); a=max(a,es*.95); c=mix(c,uCorBruma,(1.-exp(-max(0.,dist-90.)/900.))*.8); c=nevoa(c,dist,0.);
		gl_FragColor=vec4(c,a);${FIM}}`.replace("uCorIlha2()", "vec3(1.,.93,.85)"), { depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
