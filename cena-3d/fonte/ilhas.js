// ======================================================== oficina de ilhas: terra, árvores, casas, faróis, rochas...
// Cada região vira uma malha só. Tudo é feito aqui, em código, com facetas grandes como as montanhas desenhadas do jogo.
// "luz": 0 comum, 1 janela ou lâmpada (acende à noite), 2 cristal (brilha roxo), 3 água caindo. "vento": quanto balança.
const TINTA = {
	mato: "#4f9277", mato2: "#3b7f70", mato3: "#7bb07c", seco: "#a8ad62", viva: "#5fae5c", musgo: "#5d8f5a",
	pedra: "#7d8f8c", pedra2: "#5f7478", clara: "#b9b79f", rosa: "#e59a7c", coral: "#d9705f", creme: "#f0c79a", preta: "#2f3a52", preta2: "#222b43", neve: "#eef6f2",
	areia: "#f3dfa9", areia2: "#e3c98d", pinho: "#1f6560", pinho2: "#2c7a6c", pinho3: "#184f55", tronco: "#7a5138", copa: "#4b9a4f", copa2: "#6db554", copa3: "#358050", palma: "#58a84d", palma2: "#8cc152",
	branco: "#f7e9cd", vermelho: "#b84f33", azul: "#2f6f9a", amarelo: "#efb64c", madeira: "#a8764a", madeira2: "#855a3a", escuro: "#1f3d49", telha: "#c4603f", telha2: "#a94a38", luz: "#ffdf92", cristal: "#a06bff", cristal2: "#5fd0ff", espuma: "#f2fffa"
};
const lin = {}; for (const k in TINTA) lin[k] = rgb(TINTA[k]).map((v) => (v / 255) ** 2.2);

function oficina(semente) {
	const r = J.sorteio(semente), P = [], N = [], C = [], X = [], praia = { p: [], u: [], id: [] };
	const vai = (a, b) => a + (b - a) * r(), quase = (v, q) => v * (1 + (r() - .5) * 2 * q);
	const cor = (c, q = .06) => { const b = typeof c === "string" ? lin[c] : c, m = 1 + (r() - .5) * 2 * q; return [b[0] * m, b[1] * m, b[2] * m * (1 + (r() - .5) * q)]; };
	const tri = (a, b, c, k, luz = 0, vento, norm) => {
		const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
		let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1;
		nx /= l, ny /= l, nz /= l;
		[a, b, c].forEach((q, i) => { P.push(...q), N.push(...(norm ? norm[i] : [nx, ny, nz])), C.push(...k), X.push(luz, vento ? vento[i] : 0); });
	};
	const quad = (a, b, c, d, k, luz, vento) => { tri(a, b, c, k, luz, vento && [vento[0], vento[1], vento[2]]), tri(a, c, d, k, luz, vento && [vento[0], vento[2], vento[3]]); };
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
		beira(cont, raso);
		return { x, z, ponto, H, alt, solta: (n, faz, t0 = 0, t1 = .8) => { for (let i = 0; i < n; i++) { const a = r() * 2 * PI, t = sqrt(t0 * t0 + r() * (t1 * t1 - t0 * t0)); faz(...ponto(a, t), a, t); } } };
	};

	// ---------- plantas
	const pinheiro = (x, y, z, s) => {
		const k = ["pinho", "pinho2", "pinho3"][floor(r() * 3)], v = s * .012; cone(x, y - .4, z, s * .05, s * .04, s * .3, 5, "tronco");
		for (const [h, rr, a] of [[.12, .27, .42], [.36, .21, .38], [.6, .145, .42]]) cone(x, y + s * h, z, s * rr * vai(.9, 1.1), 0, s * a, 7, k, 0, [v * h, v * (h + a)]);
	};
	const redonda = (x, y, z, s, k = ["copa", "copa2", "copa3"]) => {
		cone(x, y - .4, z, s * .06, s * .04, s * .5, 5, "tronco"); const c = k[floor(r() * k.length)];
		bola(x, y + s * .64, z, s * .3, s * .3, s * .3, c, { macia: true, vento: s * .008, torto: .12 }), bola(x + s * .16, y + s * .5, z + s * .1, s * .2, s * .18, s * .2, c, { macia: true, vento: s * .006, torto: .1, aneis: 4, lados: 7 });
		bola(x - s * .17, y + s * .52, z - s * .06, s * .19, s * .17, s * .19, c, { macia: true, vento: s * .006, torto: .1, aneis: 4, lados: 7 });
	};
	const palmeira = (x, y, z, s) => {
		const a = r() * 6.3, dx = cos(a) * s * .22, dz = sin(a) * s * .22; let q = [x, y - .4, z];
		for (let i = 0; i < 5; i++) { const t = (i + 1) / 5, p = [x + dx * t * t, y - .4 + s * .82 * t, z + dz * t * t]; cone(q[0], q[1], q[2], s * (.045 - .004 * i), s * (.041 - .004 * i), p[1] - q[1], 6, "madeira", 0, [s * .01 * (t - .2), s * .01 * t], p[0] - q[0], p[2] - q[2]); q = p; }
		for (let i = 0; i < 8; i++) {
			const b = a + i / 8 * 6.283 + vai(-.2, .2), L = s * vai(.38, .5), k = cor(i % 2 ? "palma" : "palma2", .08), pt = (t, w) => { const d = L * t, h = q[1] + L * (.34 * t - .72 * t * t), ww = L * .13 * w; return [q[0] + cos(b) * d - sin(b) * ww, h - abs(w) * L * .05, q[2] + sin(b) * d + cos(b) * ww]; };
			const v = s * .01; for (const [t0, w0, t1, w1] of [[0, .25, .4, 1], [.4, 1, .75, .8], [.75, .8, 1.05, .05]]) for (const l of [-1, 1]) quad(pt(t0, 0), pt(t1, 0), pt(t1, l * w1), pt(t0, l * w0), k, 0, [v * (1 + t0), v * (1 + 2 * t1), v * (1 + 2 * t1), v * (1 + t0)]);
		}
		for (let i = 0; i < 3; i++) bola(q[0] + cos(i * 2.1) * s * .04, q[1] - s * .03, q[2] + sin(i * 2.1) * s * .04, s * .028, s * .03, s * .028, "madeira2", { aneis: 3, lados: 5, macia: true, torto: 0 });
	};
	const seca = (x, y, z, s) => {
		const ramo = (p, a, el, L, w, nv) => { const q = [p[0] + cos(a) * cos(el) * L, p[1] + sin(el) * L, p[2] + sin(a) * cos(el) * L]; cone(p[0], p[1], p[2], w, w * .55, q[1] - p[1], 5, "escuro", 0, 0, q[0] - p[0], q[2] - p[2]); if (nv) for (let i = 0; i < 3; i++) ramo(q, a + vai(-1.4, 1.4) + i * 2, el * vai(.45, .8), L * .55, w * .55, nv - 1); };
		ramo([x, y - .4, z], r() * 6, 1.4, s * .5, s * .05, 2);
	};
	const junco = (x, z, s) => { for (let i = 0; i < 9; i++) { const a = x + vai(-1, 1) * s * .4, b = z + vai(-1, 1) * s * .4, h = s * vai(.6, 1.1), k = cor(i % 3 ? "copa2" : "viva", .1), w = s * .03, dx = vai(-.2, .2) * s; tri([a - w, -.4, b], [a + w, -.4, b], [a + dx, h, b], k, 0, [0, 0, s * .06]), tri([a, -.4, b - w], [a, -.4, b + w], [a + dx, h, b], k, 0, [0, 0, s * .06]); } };

	// ---------- construções
	const casa = (x, y, z, s, rot, parede = "branco", telhado = "telha") => {
		const lx = s * vai(1.05, 1.3), lz = s * .95, h = s * vai(.75, .95), top = h + s * .62; y -= .5;
		caixa(x, y, z, lx, h + .5, lz, rot, parede);
		const q = (a, b, c) => { const [u, v] = gira(a, c, rot); return [x + u, y + .5 + b, z + v]; }, e = 1.12, k = () => cor(telhado, .04), X2 = lx / 2 * e, Z2 = lz / 2 * e, hb = h - .06 * s;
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
	const pedra = (x, z, s, k = "pedra", o = {}) => { const y = o.y ?? s * .12; bola(x, y, z, s * vai(.8, 1.2), s * vai(.6, .9) * (o.alta || 1), s * vai(.8, 1.2), k, { torto: .3, aneis: 5, lados: 7, topo: o.topo }); if (!o.seca) beira(Array.from({ length: 12 }, (_, i) => [x + cos(i / 12 * 6.283) * s * 1.05, z + sin(i / 12 * 6.283) * s * 1.05]), o.raso || 4 + s * .4); };
	const agulha = (x, z, s, h, k = "pedra", topo = "musgo", o = {}) => { // rocha alta saindo do mar
		const L = 10, A = 9, f = r() * 9, pp = [], meio = o.faixa && lin[k].map((v, i) => v * .55 + lin[o.faixa][i] * .45), perfil = (t) => (o.fina ? entre(1, .12, t ** .8) : entre(1.05, .72, t) + .18 * sin(t * 5 + f)) * (t > .97 && !o.fina ? .55 : 1);
		const ix = vai(-.12, .12) * h, iz = vai(-.12, .12) * h;
		for (let i = 0; i <= A; i++) for (let j = 0; j < L; j++) { const t = i / A, a = j / L * 6.283 + (i % 2) * .2, d = s * perfil(t) * (1 + .22 * sin(a * 3 + f + t * 4) + .14 * (r() - .5)); pp.push([x + cos(a) * d + ix * t * t, -1.5 + (h + 1.5) * t + (i === A ? r() * h * .05 : 0), z + sin(a) * d + iz * t * t]); }
		for (let i = 0; i < A; i++) for (let j = 0; j < L; j++) { const a = pp[i * L + j], b = pp[i * L + (j + 1) % L], c = pp[(i + 1) * L + (j + 1) % L], d = pp[(i + 1) * L + j], kk = i === A - 1 && topo ? topo : i % 3 === 1 && o.faixa ? meio : k; tri(b, a, d, cor(kk, .09)), tri(b, d, c, cor(kk, .09)); }
		const c = [x + ix, h * (o.fina ? 1.12 : 1.03), z + iz]; for (let j = 0; j < L; j++) tri(pp[A * L + (j + 1) % L], pp[A * L + j], c, cor(topo || k, .07));
		o.seca || beira(Array.from({ length: 14 }, (_, i) => [x + cos(i / 14 * 6.283) * s * 1.12, z + sin(i / 14 * 6.283) * s * 1.12]), o.raso || 7);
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
	const cristal = (x, y, z, s) => { for (let i = 0; i < 5; i++) { const a = i * 1.3 + r(), h = s * vai(.6, 1.3), d = s * .22 * (i ? 1 : 0), k = i % 3 === 1 ? "cristal2" : "cristal", dx = cos(a) * s * .3 * (i ? 1 : 0), dz = sin(a) * s * .3 * (i ? 1 : 0); cone(x + cos(a) * d, y - .5, z + sin(a) * d, s * .13, s * .16, h * .7, 5, k, 2, 0, dx * .7, dz * .7), cone(x + cos(a) * d + dx * .7, y - .5 + h * .7, z + sin(a) * d + dz * .7, s * .16, 0, h * .3, 5, k, 2, 0, dx * .3, dz * .3); } };
	const cachoeira = (x, y, z, w, h, rot) => { const N = 9, q = (i, l) => { const t = i / N, [u, v] = gira(l * w * (.42 + .16 * t), 1.6 * suave(0, .25, t) + t * 1.5, rot); return [x + u, y - h * t * t * .25 - h * .75 * t, z + v]; }; for (let i = 0; i < N; i++) quad(q(i + 1, -1), q(i + 1, 1), q(i, 1), q(i, -1), lin.espuma, 3); for (let i = 0; i < 7; i++) bola(...q(N, vai(-1, 1)), w * .16, w * .11, w * .16, "espuma", { macia: true, aneis: 4, lados: 7, luz: 3 }); };
	const naufragio = (x, z, L, rot) => {
		const tomba = .42, q = (a, h, c) => { const y = h * cos(tomba) - c * sin(tomba), cc = c * cos(tomba) + h * sin(tomba), e = a * .16, [u, v] = gira(a * L, cc * L, rot); return [x + u, y * L + e * L - L * .05, z + v]; };
		const m = 12, pr = (t) => .15 * sqrt(max(0, 1 - abs(t * 2 - 1.05) ** 3));
		for (let i = 0; i < m; i++) { const t = i / m, u = (i + 1) / m, a = t - .5, b = u - .5; for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { if (r() < .2 && k > 1) continue; const f = (h) => .3 + .75 * sqrt(h), h0 = k / 4, h1 = (k + 1) / 4 - .02, p = [q(a, h0 * .2, s * pr(t) * f(h0)), q(b, h0 * .2, s * pr(u) * f(h0)), q(b, h1 * .2, s * pr(u) * f(h1)), q(a, h1 * .2, s * pr(t) * f(h1))], c = cor(k % 2 ? "madeira2" : "tronco", .12); quad(...p, c), quad(p[1], p[0], p[3], p[2], c); } }
		for (const [a, h] of [[-.2, .62], [.12, .75]]) { const p = q(a, 0, 0), t = q(a, h, 0); cone(p[0], p[1], p[2], L * .014, L * .009, t[1] - p[1], 6, "tronco", 0, 0, t[0] - p[0], t[2] - p[2]); const v = q(a - .15, h * .72, 0), w = q(a + .15, h * .78, 0); caixa((v[0] + w[0]) / 2, v[1], (v[2] + w[2]) / 2, L * .3, L * .012, L * .012, rot, "tronco"); const c = cor("clara", .05), e = q(a - .12, h * .7, 0), g = q(a + .1, h * .74, 0), o = q(a - .02, h * .34, .05); tri(e, g, o, c, 0, [0, 0, .6]), tri(g, e, o, c, 0, [0, 0, .6]); }
		beira(Array.from({ length: 18 }, (_, i) => { const [u, v] = gira(cos(i / 18 * 6.283) * L * .52, sin(i / 18 * 6.283) * L * .22, rot); return [x + u, z + v]; }), 7);
	};
	const boiaMar = (x, z, k = "vermelho") => { cone(x, -.8, z, 1.1, 1.25, 1.5, 10, k), cone(x, .7, z, .85, .32, 2.6, 6, "branco"), cone(x, 3.3, z, .4, .4, .5, 6, "luz", 1), cone(x, 3.8, z, .5, 0, .4, 6, k); beira(Array.from({ length: 12 }, (_, i) => [x + cos(i / 12 * 6.283) * 1.25, z + sin(i / 12 * 6.283) * 1.25]), 2); };

	return { r, vai, cor, tri, quad, caixa, cone, bola, beira, terra, pinheiro, redonda, palmeira, seca, junco, casa, farol, farois, cais, casco, veleiro, pedra, agulha, arco, basalto, cristal, cachoeira, naufragio, boiaMar, gira,
		fecha: () => ({ malha: geometria(P, null, { normal: [N, 3], color: [C, 3], aMais: [X, 2] }), praia: geometria(praia.p, praia.id, { aPraia: [praia.u, 3] }), triangulos: P.length / 9 }) };
}

// ---------- como a terra é pintada: luz em faixas suaves, pincelada, distância e hora do dia
const uEspelho = { value: 1 };
const peleIlha = material(`attribute vec2 aMais; uniform float uEspelho; varying vec3 vP,vN,vCor; varying vec2 vM;
	void main(){ vec3 q=position; vec4 p=modelMatrix*vec4(q,1.); vM=aMais; float so=1.+uAgitado*1.6+uHora.z*1.4;
	 p.x+=aMais.y*so*(sin(uT*1.3+p.x*.09+p.z*.07)+.45*sin(uT*2.9+p.x*.31)); p.z+=aMais.y*so*.5*cos(uT*1.1+p.z*.11);
	 vP=p.xyz; vN=mat3(modelMatrix)*normal; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, `
	uniform float uEspelho; uniform vec3 uLuz,uCorIlha,uAstro,uCorAstro; varying vec3 vP,vN,vCor; varying vec2 vM;
	void main(){
		if(uEspelho<0.&&vP.y<0.) discard;
		vec3 R=vP-uCam; float dist=length(R); if(uEspelho>0.&&dist<17.&&sorte(floor(gl_FragCoord.xy)*.017)>smoothstep(5.,17.,dist)) discard;
		vec3 N=normalize(vN), V=-R/dist; if(dot(N,V)<0.&&vM.x!=3.) N=-N;
		float d=dot(N,uLuz), so=mix(smoothstep(-.12,.2,d),clamp(d*.5+.5,0.,1.),.42);
		// pincelada: manchas compridas que clareiam e escurecem a tinta
		vec2 w=vec2(vP.x*.8+vP.z*.6,vP.y*1.7+vP.z*.35-vP.x*.2); float pin=ruido(w*vec2(.34,.9))*.6+ruido(w*vec2(1.1,2.8))*.4;
		float k=mix(.4,1.1,so)+.13*N.y+(pin-.5)*.2;
		vec3 c=vCor*k; c=mix(c*vec3(.72,.95,1.12),c,smoothstep(.1,.75,so));
		// contraluz do sol baixo nas bordas
		float bo=pow(1.-abs(dot(N,V)),3.)*max(0.,dot(-V,normalize(vec3(uAstro.x,.05,uAstro.z)))); c+=uCorAstro*bo*.22*(1.-uHora.z)*(1.-uHora.x*.6);
		c*=mix(1.,.62,smoothstep(1.,.1,vP.y)*step(-.5,vP.y)*(1.-step(.5,vM.x))); // pedra molhada na beira
		c*=uCorIlha; c=mix(c,${hex("#0e2c50")},uEscuro*.6);
		if(vM.x>.5&&vM.x<1.5){ float li=smoothstep(.25,.6,uEscuro); c=mix(mix(vCor*.55,vCor,.35),${hex("#ffcf6b")}*1.25,li); }
		else if(vM.x>1.5&&vM.x<2.5) c=mix(c,vCor*(1.05+.35*sin(uT*1.4+vP.x*.3+vP.z*.4)),.45+.5*uEscuro);
		else if(vM.x>2.5){ float q=ruido(vec2((vP.x+vP.z)*1.6,vP.y*.28+uT*2.4))*.6+ruido(vec2((vP.x-vP.z)*3.4,vP.y*.6+uT*3.6))*.4; c=mix(${hex("#7fd0d2")},${hex("#f7fffc")},smoothstep(.3,.55,q))*mix(vec3(1.),vec3(.2,.32,.5),uEscuro)*mix(vec3(1.),uCorIlha,.5); }
		c+=${hex("#b3cbff")}*uRaio.x*(.05+.12*max(0.,N.y));
		if(vM.x<.5||vM.x>1.5||uEscuro<.3) c=mix(c,uCorBruma,(1.-exp(-max(0.,dist-90.)/780.))*mix(1.,.62,smoothstep(0.,60.,vP.y))); else c=mix(c,uCorBruma,.12);
		c=nevoa(c,dist,vP.y);
		float re=uEspelho<0.?.5:1.; float ace=vM.x>.5&&vM.x<1.5?smoothstep(.25,.6,uEscuro)*.8:vM.x>1.5&&vM.x<2.5?.3*uEscuro:0.; // janelas, faróis e cristais acesos brilham no filtro
		gl_FragColor=vec4(c*re,uEspelho<0.?re:1.-ace*uBrilha*(1.-.6*uNevoa)); // no reflexo da água as ilhas ficam mais leves que o barco${FIM}}`, { vertexColors: true, blending: 0 }, { uEspelho });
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
