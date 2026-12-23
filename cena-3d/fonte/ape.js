// ======================================================== a pé: o pescador sai do barco e anda na ilha
// Teste de andar. O corpo é provisório (a cabeça é a do jogo); o personagem definitivo entra no lugar de criaPescador().
// Tudo aqui conta nas medidas da ilha, antes da ESCALA: k(x) passa de metros do pescador para elas.
const k = (metros) => metros / ESCALA;
const JEITO = { andar: 3.3, correr: 6.8, raio: .55, alto: PESCADOR.alto, degrau: .46, pisa: .32, cam: { dist: 8.6, el: .2, fov: 48, alvo: 2.7, menor: 2.4 }, mouse: .0024 };
const aPe = { ligado: false, regiao: null, mapa: null, gente: null, x: 0, y: 0, z: 0, vx: 0, vz: 0, giro: 0, passo: 0, ritmo: 0, corre: 0, az: 0, el: JEITO.cam.el, dist: 99, parado: 9, pivo: V3(), baixa: 0, pes: [{ dh: 0, inc: 0 }, { dh: 0, inc: 0 }] };

// ---------- mapa de onde dá para pisar, tirado do próprio desenho da ilha: serve para qualquer ilha que preencha R.chaoAPe
const CELULA = .1;
function mapaDeAndar(R) {
	const { terra, pisos, troncos, volumes, caixa: [x0, x1, z0, z1] } = R.chaoAPe, nx = Math.ceil((x1 - x0) / CELULA), nz = Math.ceil((z1 - z0) / CELULA), chao = new Float32Array(nx * nz), tipo = new Uint8Array(nx * nz); // tipo: 1 = parede, 2 = piso feito à mão (tem degrau)
	const alto = k(JEITO.alto + .05), pisa = k(JEITO.pisa), sobre = new Float32Array(nx * nz), ladeira = new Float32Array(nx * nz).fill(1), coberto = new Uint8Array(nx * nz), VX = VENTO_CHUVA[0] / VENTO_CHUVA[1], VZ = VENTO_CHUVA[2] / VENTO_CHUVA[1], altoDoPiso = (x, z) => { let y = -9; for (const p of pisos) { const u = x - p.x, v = z - p.z, c = cos(p.giro), s = sin(p.giro), h = p.y(c * u - s * v, s * u + c * v); if (h > y) y = h; } return y; };
	for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = x0 + (i + .5) * CELULA, z = z0 + (j + .5) * CELULA, q = i * nz + j, h = terra.chaoEm(x, z), p = altoDoPiso(x, z); chao[q] = max(h, p); if (p > h) tipo[q] = 2; else ladeira[q] = Math.hypot(1, (terra.chaoEm(x + .15, z) - terra.chaoEm(x - .15, z)) / .3, (terra.chaoEm(x, z + .15) - terra.chaoEm(x, z - .15)) / .3); if (p <= h && terra.aguaEm(x, z) < -.45) tipo[q] = 1; }
	const tapa = (x, y, z) => { const i = floor((x - x0) / CELULA), j = floor((z - z0) / CELULA); if (i < 0 || j < 0 || i >= nx || j >= nz) return; const q = i * nz + j, h = y - chao[q], sobe = pisa * ladeira[q] + (ladeira[q] - 1) * .12; // na ladeira, a mesma pedra fica mais alta na vertical
		if (h > sobe && h < alto) tipo[q] |= 1; else if (h > .02 && h <= sobe && h > sobre[q]) sobre[q] = h; // baixinho: ele pisa em cima; o resto, até a altura dele, é parede
		if (h > alto * .8) { const u = floor((x - VX * h - x0) / CELULA), v = floor((z - VZ * h - z0) / CELULA); if (u >= 0 && v >= 0 && u < nx && v < nz) coberto[u * nz + v] = 1; } }; // aqui embaixo não chove
	for (const [P, I] of R.chaoAPe.pecas) for (let t = 0; t < I.length; t += 3) { // risca cada peça do desenho no mapa
		const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ax = P[a], ay = P[a + 1], az = P[a + 2], ux = P[b] - ax, uy = P[b + 1] - ay, uz = P[b + 2] - az, vx = P[c] - ax, vy = P[c + 1] - ay, vz = P[c + 2] - az, n = Math.ceil(max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz), Math.hypot(ux - vx, uy - vy, uz - vz)) / (CELULA * .8)) || 1;
		for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) tapa(ax + (ux * i + vx * j) / n, ay + (uy * i + vy * j) / n, az + (uz * i + vz * j) / n);
	}
	for (const [x, z, r] of troncos) for (let i = floor((x - r - x0) / CELULA); i <= (x + r - x0) / CELULA; i++) for (let j = floor((z - r - z0) / CELULA); j <= (z + r - z0) / CELULA; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && Math.hypot(x0 + (i + .5) * CELULA - x, z0 + (j + .5) * CELULA - z) < r) tipo[i * nz + j] |= 1;
	for (let q = 0; q < sobre.length; q++) if (tipo[q] & 1) sobre[q] = min(sobre[q], pisa * .6);
	for (const [x, z, r] of R.chaoAPe.copas || []) for (let i = max(0, floor((x - r - x0) / CELULA)); i <= min(nx - 1, (x + r - x0) / CELULA); i++) for (let j = max(0, floor((z - r - z0) / CELULA)); j <= min(nz - 1, (z + r - z0) / CELULA); j++) if (Math.hypot(x0 + (i + .5) * CELULA - x, z0 + (j + .5) * CELULA - z) < r) coberto[i * nz + j] = 1;
	// pedras e miúdos em cima do chão, sem degrau entre uma casa e outra do mapa
	const sobreEm = (x, z) => { const u = (x - x0) / CELULA - .5, v = (z - z0) / CELULA - .5, i = floor(u), j = floor(v); if (i < 0 || j < 0 || i >= nx - 1 || j >= nz - 1) return 0; const s = u - i, t = v - j, q = i * nz + j; return (sobre[q] * (1 - t) + sobre[q + 1] * t) * (1 - s) + (sobre[q + nz] * (1 - t) + sobre[q + nz + 1] * t) * s; };
	const lisoEm = (x, z) => max(terra.chaoEm(x, z), altoDoPiso(x, z)), cobertoEm = (x, z) => { const i = floor((x - x0) / CELULA), j = floor((z - z0) / CELULA); return i >= 0 && j >= 0 && i < nx && j < nz && coberto[i * nz + j] ? 1 : 0; };
	return { x0, z0, nx, nz, chao, tipo, sobre, coberto, volumes, terra, altoDoPiso, sobreEm, lisoEm, cobertoEm, alturaEm: (x, z) => lisoEm(x, z) + sobreEm(x, z) };
}
// empurra para fora do que é sólido, sem grudar: escorrega pela parede
function desvia(M) {
	const r = k(JEITO.raio), deg = k(JEITO.degrau);
	for (let vez = 0; vez < 4; vez++) {
		let pior = 0, px = 0, pz = 0; const i0 = floor((aPe.x - r - M.x0) / CELULA), i1 = floor((aPe.x + r - M.x0) / CELULA), j0 = floor((aPe.z - r - M.z0) / CELULA), j1 = floor((aPe.z + r - M.z0) / CELULA);
		for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
			const q = i * M.nz + j, fora = i < 0 || j < 0 || i >= M.nx || j >= M.nz; if (!fora && !(M.tipo[q] & 1) && !(M.tipo[q] & 2 && M.chao[q] > aPe.y + deg)) continue;
			const cx = M.x0 + i * CELULA, cz = M.z0 + j * CELULA, dx = aPe.x - min(cx + CELULA, max(cx, aPe.x)), dz = aPe.z - min(cz + CELULA, max(cz, aPe.z)), d = Math.hypot(dx, dz), f = r - d; if (f > pior && d > 1e-6) pior = f, px = dx / d * f, pz = dz / d * f;
		}
		if (pior < 1e-4) return true; aPe.x += px, aPe.z += pz;
	}
	return false;
}

// ---------- corpo provisório: cada parte é uma peça solta, para mexer nas juntas
function criaPescador() {
	const peca = (pai, x, y, z, faz) => { const g = J.grupo(pai), m = massa(5); faz(m); g.position.set(x, y, z); const q = poe(m.geo(), J.pele.material, 5, g); q.layers.enable(1); return g; };
	const AZUL = "#24485a", AZUL2 = "#1d3c4c", CAMISA = "#e3a43f", BOTA = "#6b4534", raiz = J.grupo(), quadril = J.grupo(raiz);
	const tronco = peca(quadril, 0, 0, 0, (m) => {
		m.em(0, .28, 0, () => m.bola(.46, .46, .4, AZUL, { n: 14, q: 0, onde: (d) => 1 + .05 * max(0, d[2]) })); m.em(0, .62, 0, () => m.bola(.44, .42, .37, CAMISA, { n: 14, q: 0 }));
		m.em(0, .56, .33, () => m.bloco(.44, .42, .1, AZUL, .045, { q: 0 }), { rx: -.1 }); m.em(0, .5, .39, () => m.bloco(.24, .17, .05, AZUL2, .025, { q: 0 }), { rx: -.08 });
		for (const s of [-1, 1]) m.tubo([[s * .17, .72, .36], [s * .22, .9, .24], [s * .22, .98, .02], [s * .17, .86, -.26], [s * .1, .58, -.37]], .045, AZUL, 7), m.em(s * .17, .72, .39, () => m.bola(.045, .045, .03, "#f1c76a", { n: 6 }));
		m.em(0, .98, 0, () => m.aro(.29, .12, "#c8413b", { n: 20 }), { rx: PI / 2 }); m.em(.12, .86, .34, () => m.bola(.1, .13, .06, "#b53630", { n: 7 }), { rz: .3 });
	});
	const cabeca = J.grupo(tronco); cabeca.position.set(0, 1.46, 0);
	{ const b = J.criarBarco({}), c = b.boat.getObjectByName("fisher-head"); b.boat.updateMatrixWorld(true); c.parent.remove(c), criaRosto(c), c.position.set(0, 0, 0), c.rotation.set(0, .08, 0), c.traverse((o) => { if (o.isMesh) o.renderOrder = 5, o.frustumCulled = false, o.layers.enable(1); }); cabeca.add(c), b.boat.traverse((o) => o.isMesh && o.geometry.dispose()); }
	const braco = (s) => { const a = peca(tronco, s * .4, .84, 0, (m) => { m.bola(.17, .17, .17, CAMISA, { n: 9, q: 0 }), m.tubo([[0, 0, 0], [s * .05, -.2, 0], [s * .06, -.36, 0]], (t) => .155 - .02 * t, CAMISA, 10, { q: 0 }); }); a.rotation.z = s * .14; return [a, peca(a, s * .06, -.36, 0, (m) => { m.bola(.14, .14, .14, CAMISA, { n: 8, q: 0 }), m.tubo([[0, 0, 0], [0, -.2, 0]], .13, CAMISA, 10, { q: 0 }), m.em(0, -.2, 0, () => m.torno([[.1, -.05], [.15, -.045], [.155, .03], [.1, .04]], "#cf8f30", 12)), m.em(0, -.34, .01, () => m.bola(.12, .14, .13, "#c98a66", { n: 9 })), m.em(-s * .07, -.29, .08, () => m.bola(.045, .08, .05, "#c98a66", { n: 6 }), { rz: s * .5 }); })]; };
	const perna = (s) => { const c = peca(quadril, s * .21, .08, 0, (m) => { m.bola(.2, .2, .2, AZUL, { n: 9, q: 0 }), m.tubo([[0, 0, 0], [0, -.36, 0]], (t) => .195 - .025 * t, AZUL, 11, { q: 0 }); }); const l = [c, peca(c, 0, -.36, 0, (m) => { m.bola(.17, .17, .17, AZUL, { n: 8, q: 0 }), m.tubo([[0, 0, 0], [0, -.2, 0]], .165, AZUL, 11, { q: 0 }); m.torno([[.12, -.34], [.17, -.3], [.185, -.12], [.2, -.1], [.2, -.05], [.12, -.04]], BOTA, 13); })]; l.pe = peca(l[1], 0, -.3, 0, (m) => { m.em(0, -.03, .08, () => m.bola(.185, .13, .29, BOTA, { n: 10, onde: (d) => d[1] < -.3 ? .3 / -d[1] : 1 })), m.em(0, -.085, .08, () => m.bola(.2, .045, .31, "#3d2a26", { n: 9 })); }); return l; };
	const bracos = [braco(1), braco(-1)], pernas = [perna(1), perna(-1)]; vesteMolhado(tronco, 1.3), vesteMolhado(cabeca, 9, .75), pernas.forEach((p) => { vesteMolhado(p[0], .8), vesteMolhado(p[1], .44), vesteMolhado(p.pe, .14); });
	return { raiz, quadril, tronco, cabeca, bracos, pernas };
}
// cada pé procura o próprio chão: sobe na pedra, acompanha a ladeira, e o quadril desce o que o pé mais baixo precisar
const SOLA = [-.16, .08, .34];
function pisaNoChao(passos, dt) {
	const M = aPe.mapa, g = aPe.gente, s = sin(aPe.giro), q = cos(aPe.giro), l = dt ? 1 - exp(-dt * 24) : 1; let baixa = 0;
	const em = (lado, frente) => (M.alturaEm(aPe.x + (q * lado + s * frente) / ESCALA, aPe.z + (q * frente - s * lado) / ESCALA) - aPe.y) * ESCALA, lim = (v, m) => max(-m, min(m, v));
	const alvo = passos.map(([x, j, f], i) => { const lado = i ? -.21 : .21, z = -(PERNA * sin(x) + CANELA * sin(x + j)), [a, b, c] = SOLA.map((d) => em(lado, z + d)), P = aPe.pes[i], dh = lim(max(b, (a + c) / 2), .42), inc = lim(Math.atan2(c - a, SOLA[2] - SOLA[0]), .55); P.dh += (dh - P.dh) * l, P.inc += (inc - P.inc) * l; const firme = 1 - aPe.ritmo * suave(-.2, .5, cos(f)); baixa = min(baixa, P.dh * entre(.35, 1, firme)); return z; });
	aPe.baixa += (baixa - aPe.baixa) * l;
	g.pernas.forEach((par, i) => { const [x, j] = passos[i], P = aPe.pes[i], desce_ = PERNA * cos(x) + CANELA * cos(x + j) - P.dh + aPe.baixa, tras = -alvo[i], d = min(PERNA + CANELA - .004, max(.3, Math.hypot(desce_, tras)));
		const J2 = Math.acos(lim((d * d - PERNA * PERNA - CANELA * CANELA) / (2 * PERNA * CANELA), 1)), X = Math.atan2(tras, max(.05, desce_)) - Math.atan2(CANELA * sin(J2), PERNA + CANELA * cos(J2)); par[0].rotation.x = X, par[1].rotation.x = J2;
		{ const lado = i ? -.21 : .21, z = SOLA[1] + alvo[i], f = roda(passos[i][2], 2 * PI), P_ = aPe.pes[i], tocou = P_.f !== undefined && aPe.ritmo > .35 && P_.f < PI * .56 && f >= PI * .56 && f < PI; P_.f = f; if (dt) pisou(i, aPe.x + (q * lado + s * z) / ESCALA, aPe.z + (q * z - s * lado) / ESCALA, molha.t, tocou); }
		par.pe.rotation.x = lim(x + j - X - J2 - P.inc, .8); }); // o pé mantém o jeito do passo e só acompanha a inclinação do chão
}
// caminhada: o quadril sobe e desce pelo pé que está no chão, então o pé não afunda nem flutua
const PERNA = .36, CANELA = .43;
function mexeCorpo(t, dt) {
	const g = aPe.gente, a = aPe.ritmo, c = aPe.corre, p = aPe.passo, amp = (.5 + .28 * c) * a; let maior = 0;
	const passos = g.pernas.map((_, i) => { const f = p + i * PI, x = -amp * sin(f) - .1 * c * a, j = .06 + a * (.62 + .75 * c) * max(0, cos(f)) ** 1.4 + .12 * c * a; maior = max(maior, PERNA * cos(x) + CANELA * cos(x + j)); return [x, j, f]; });
	pisaNoChao(passos, dt);
	g.bracos.forEach(([cima, baixo], i) => { const f = p + i * PI; cima.rotation.x = (.42 + .4 * c) * a * sin(f) + .03 * sin(t * 1.7 + i), baixo.rotation.x = -.16 - a * (.2 + 1.05 * c) - .12 * a * sin(f); });
	const pulo = .13 * c * a * abs(cos(p)), ar = 1 + .012 * sin(t * 2.1) * (1 - a);
	g.quadril.position.y = maior - .08 + pulo + aPe.baixa, g.tronco.rotation.set(.05 * a + .15 * c * a, -.1 * a * sin(p), .035 * a * cos(p)), g.tronco.scale.set(1, ar, 1), g.cabeca.rotation.set(-.04 * a - .1 * c * a + .02 * sin(t * .9), .1 * a * sin(p) + .16 * sin(t * .37) * (1 - a), 0);
	g.raiz.position.set(aPe.x, aPe.y, aPe.z), g.raiz.rotation.y = aPe.giro, g.raiz.scale.setScalar(1 / ESCALA);
}

// ---------- comandos: teclado, mouse e controle entram pela mesma porta
const olhar = { x: 0, y: 0 }; let botaoAntes = false;
function comandos(dt) {
	const t = (...l) => l.some((x) => teclas.has(x)) ? 1 : 0; let x = t("d", "arrowright") - t("a", "arrowleft"), y = t("w", "arrowup") - t("s", "arrowdown"), corre = !!t("shift"), ox = olhar.x, oy = olhar.y; olhar.x = olhar.y = 0; let botao = false;
	for (const c of navigator.getGamepads?.() || []) if (c?.connected && c.mapping === "standard") { const morto = (a, b) => { const m = Math.hypot(a, b), q = m < .18 ? 0 : min(1, (m - .18) / .77) / m; return [a * q, b * q]; }, [a, b] = morto(c.axes[0], c.axes[1]), [e, f] = morto(c.axes[2], c.axes[3]); x += a, y -= b, ox += e * abs(e) ** .5 * 2.7 * dt, oy += f * abs(f) ** .5 * 1.7 * dt, corre ||= c.buttons[0].pressed || c.buttons[7].pressed || c.buttons[10].pressed, botao ||= c.buttons[3].pressed; }
	if (botao && !botaoAntes) trocaDeModo(); botaoAntes = botao;
	const m = Math.hypot(x, y); if (m > 1) x /= m, y /= m; return { x, y, corre, ox, oy };
}
const chaoDele = (M) => { const a = k(.24), s = sin(aPe.giro) * a, q = cos(aPe.giro) * a; return M.lisoEm(aPe.x, aPe.z) + (M.sobreEm(aPe.x, aPe.z) * 2 + M.sobreEm(aPe.x + s, aPe.z + q) + M.sobreEm(aPe.x - s, aPe.z - q)) / 4; };
const volteia = (a) => roda(a + PI, 2 * PI) - PI;
function andar(t, dt) {
	const c = comandos(dt), M = aPe.mapa; if (!aPe.ligado) return; aPe.az = volteia(aPe.az - c.ox), aPe.el = min(1.05, max(-.12, aPe.el + c.oy)); aPe.parado = c.ox || c.oy ? 0 : aPe.parado + dt;
	const forca = Math.hypot(c.x, c.y), s = sin(aPe.az), q = cos(aPe.az), dx = -s * c.y + q * c.x, dz = -q * c.y - s * c.x;
	// subida forte cansa um pouco
	const e = .35, sobe = forca > .05 ? (M.alturaEm(aPe.x + dx / forca * e, aPe.z + dz / forca * e) - M.alturaEm(aPe.x, aPe.z)) / e : 0, v = (aPe.ladeira = sobe, 1) * k(c.corre ? JEITO.correr : JEITO.andar) * (1 - .4 * min(1, max(0, sobe))), liso = 1 - exp(-dt * 11);
	aPe.vx += (dx * v - aPe.vx) * liso, aPe.vz += (dz * v - aPe.vz) * liso; if (forca > .05) aPe.giro = volteia(aPe.giro + volteia(Math.atan2(dx, dz) - aPe.giro) * (1 - exp(-dt * 12)));
	const ax = aPe.x, az = aPe.z, n = max(1, Math.ceil(Math.hypot(aPe.vx, aPe.vz) * dt / (CELULA * .7))); let bom = [ax, az];
	for (let i = 0; i < n; i++) { aPe.x += aPe.vx * dt / n, aPe.z += aPe.vz * dt / n; if (desvia(M)) bom = [aPe.x, aPe.z]; else { [aPe.x, aPe.z] = bom; break; } }
	const andou = Math.hypot(aPe.x - ax, aPe.z - az) * ESCALA, vel = dt ? andou / dt : 0, h = chaoDele(M); if (dt) aPe.vx = (aPe.x - ax) / dt, aPe.vz = (aPe.z - az) / dt;
	aPe.y += (h - aPe.y) * (1 - exp(-dt * (h > aPe.y ? 16 : 11))); if (h - aPe.y > k(.3)) aPe.y = h - k(.3);
	aPe.ritmo += (min(1, vel / (JEITO.andar * .8)) - aPe.ritmo) * (1 - exp(-dt * 10)), aPe.corre += (suave(JEITO.andar * 1.1, JEITO.correr * .92, vel) - aPe.corre) * (1 - exp(-dt * 8)), aPe.passo = roda(aPe.passo + andou / entre(1.75, 3.3, aPe.corre) * 2 * PI, 2 * PI);
	// sem mexer no mouse, a câmera vai voltando sozinha para trás dele
	if (aPe.parado > .9 && forca > .05) aPe.az = volteia(aPe.az + sin(volteia(aPe.giro + PI - aPe.az)) * 1.15 * forca * dt);
	mexeCorpo(t, dt);
}
// ---------- câmera de terceira pessoa: atrás dele, distância fixa; encurta se tiver parede ou morro no meio
function cameraAPe(dt) {
	const de = $("rosto").hidden || aPe.ritmo > .2 ? 0 : 1; aPe.retrato = dt >= 1 ? de : entre(aPe.retrato || 0, de, 1 - exp(-dt * 7)); const C = { ...JEITO.cam, dist: entre(JEITO.cam.dist, 4.3, aPe.retrato), alvo: entre(JEITO.cam.alvo, 2.3, aPe.retrato) }, M = aPe.mapa, p = aPe.pivo, alvoY = aPe.y + k(C.alvo); if (dt >= 1) p.set(aPe.x, alvoY, aPe.z); else p.x = aPe.x, p.z = aPe.z, p.y += (alvoY - p.y) * (1 - exp(-dt * 9));
	const ce = cos(aPe.el), d = [sin(aPe.az) * ce, sin(aPe.el), cos(aPe.az) * ce], cheio = k(C.dist), folga = k(.45); let livre = cheio;
	const bate = (x, y, z) => { if (y < M.alturaEm(x, z) + folga && y < M.terra.chaoEm(x, z) + folga + 2.2 || y < k(.6)) return true; for (const v of M.volumes) { const u = x - v.x, w = z - v.z; if (y > v.y1 + folga || y < v.y0) continue; if (v.r) { if (Math.hypot(u, w) < v.r + folga) return true; continue; } const c = cos(v.giro), s = sin(v.giro); if (abs(c * u - s * w) < v.w + folga && abs(s * u + c * w) < v.d + folga) return true; } return false; };
	for (let q = k(.6); q <= cheio; q += .08) if (bate(p.x + d[0] * q, p.y + d[1] * q, p.z + d[2] * q)) { livre = max(k(C.menor), q - .08); break; }
	aPe.dist = livre < aPe.dist ? entre(aPe.dist, livre, 1 - exp(-dt * 22)) : entre(aPe.dist, livre, 1 - exp(-dt * 3)); if (dt >= 1) aPe.dist = livre;
	const G = aPe.regiao.modelo.matrixWorld, q = aPe.dist, cam3 = V3(p.x + d[0] * q, p.y + d[1] * q, p.z + d[2] * q); cam3.y = max(cam3.y, M.alturaEm(cam3.x, cam3.z) + k(.4), k(.5)); cam3.applyMatrix4(G);
	const olho = V3(p.x, p.y + k(.35), p.z).applyMatrix4(G); camera.position.copy(cam3), camera.lookAt(olho), camera.updateMatrixWorld(), U.uCam.value.copy(cam3), U.uDono.value.set(aPe.x, aPe.y + k(1.7), aPe.z).applyMatrix4(G);
}

// ---------- barco amarrado no cais enquanto ele passeia
function amarra(t) {
	const A = aPe.regiao.chaoAPe.vaga, w = A.lado(k(B.meia[1] + .3)), p = V3(w[0], 0, w[1]).applyMatrix4(aPe.regiao.modelo.matrixWorld), g = A.giro - RUMO, b = barco.boat.rotation.y;
	pescadorDoBarco(false); // nos barcos de cabine o jogo religa o pescador a cada quadro
	boiando.position.set(p.x, -.14 + .05 * sin(t * 1.1) + (.12 + .22 * tempo.agitado) * sin(U.uOnda.value[0] * 2 * PI), p.z), boiando.rotation.x = .05 * tempo.agitado * sin(U.uOnda.value[0] * 2 * PI + 1), boiando.rotation.y = g - b, U.uBarco.value.set(p.x, p.z, g), U.uBoia.value.z = 0, boia.visible = false;
}
const pescadorDoBarco = (v) => { const c = barco.boat.getObjectByName("fisher-head"); if (c) c.parent.visible = v; };
const podeDescer = () => viagem.etapa === "pesca" && !!regiaoAgora.chaoAPe;
function desce(x, z, giro) {
	if (aPe.ligado || !podeDescer()) return; const R = aPe.regiao = regiaoAgora, C = R.chaoAPe; if (!R.deperto) montaDePerto(R), C.pecas.push([C.mais.P, C.mais.I]); aPe.mapa = C.mapa ??= mapaDeAndar(R), C.pecas = [], C.mais = null; mostraDePerto(R, true); aPe.gente ??= criaPescador(); R.modelo.add(aPe.gente.raiz), aPe.gente.raiz.visible = true;
	aPe.x = x ?? C.partida[0], aPe.z = z ?? C.partida[1], aPe.giro = giro ?? C.partida[2], aPe.y = chaoDele(aPe.mapa), aPe.vx = aPe.vz = aPe.ritmo = aPe.corre = 0, aPe.az = volteia(aPe.giro + PI), aPe.el = JEITO.cam.el, aPe.ligado = true, comecaSeco();
	desvia(aPe.mapa), pescadorDoBarco(false), U.uAPe.value = 1, camera.fov = JEITO.cam.fov, camera.updateProjectionMatrix(), mexeCorpo(0, 0), cameraAPe(1); document.body.classList.add("aterra"), avisa(); abre();
}
function embarca() {
	if (!aPe.ligado) return; aPe.ligado = false, aPe.gente.raiz.visible = false, mostraDePerto(aPe.regiao, false), pescadorDoBarco(true), U.uAPe.value = 0, boiando.rotation.set(0, 0, 0), boia.visible = true, camera.fov = 26, camera.updateProjectionMatrix(), document.pointerLockElement && document.exitPointerLock(); document.body.classList.remove("aterra"), avisa();
}
let trocando = false;
function trocaDeModo() { // escurece, troca e clareia
	if (trocando || !aPe.ligado && !podeDescer()) return; trocando = true; const v = document.getElementById("veu"); v.classList.add("fechado"); document.activeElement?.blur?.(); if (!aPe.ligado) prendeMouse();
	setTimeout(() => { aPe.ligado ? embarca() : desce(); setTimeout(() => { v.classList.remove("fechado"), trocando = false; }, 90); }, 280);
}
let avisoFim; function avisa() { const d = document.querySelector(".dica"); d.textContent = aPe.ligado ? "WASD anda · Shift corre · mouse gira a câmera · E volta para o barco · Esc solta o mouse" : "Arraste para girar · suba o ângulo para ver de cima · role o mouse para aproximar"; d.classList.toggle("vista", aPe.ligado); clearTimeout(avisoFim); if (aPe.ligado) avisoFim = setTimeout(() => d.classList.remove("vista"), 9000); document.getElementById("bPe").textContent = aPe.ligado ? "Voltar ao barco" : "Andar na ilha"; }
function prendeMouse() { if (matchMedia("(pointer:fine)").matches) try { tela.requestPointerLock?.()?.catch?.(() => {}); } catch { } }
document.addEventListener("pointermove", (e) => { if (!aPe.ligado || document.pointerLockElement !== tela) return; const l = (v) => max(-90, min(90, v)); olhar.x += l(e.movementX) * JEITO.mouse, olhar.y += l(e.movementY) * JEITO.mouse * .8; });
