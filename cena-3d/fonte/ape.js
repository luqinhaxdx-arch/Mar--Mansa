// ======================================================== a pé: o pescador sai do barco e anda na ilha
// Teste de andar. O corpo é provisório (a cabeça é a do jogo); o personagem definitivo entra no lugar de criaPescador().
// Tudo aqui conta nas medidas da ilha, antes da ESCALA: k(x) passa de metros do pescador para elas.
const k = (metros) => metros / ESCALA;
const JEITO = { andar: 3.3, correr: 6.8, raio: .55, alto: PESCADOR.alto, degrau: .66, pisa: .32, cam: { dist: 8.6, el: .2, fov: 48, alvo: 2.7, menor: 2.4 }, mouse: .0024, pulo: 7.1, peso: 25, prepara: .07 };
const aPe = { ligado: false, regiao: null, mapa: null, gente: null, x: 0, y: 0, z: 0, vx: 0, vz: 0, giro: 0, passo: 0, ritmo: 0, corre: 0, az: 0, lado: 0, el: JEITO.cam.el, dist: 99, parado: 9, pivo: V3(), ar: false, vy: 0, prepara: 0, querPular: 0, senta: null, perto: null };

// ---------- mapa de onde dá para pisar, tirado do próprio desenho da ilha: serve para qualquer ilha que preencha R.chaoAPe
const CELULA = .1;
function* mapaDeAndar(R, C_ = R.chaoAPe) { // C_: só a parte que interessa, como o segundo andar de uma casa
	const terra = R.chaoAPe.terra, { pisos, troncos, volumes, caixa: [x0, x1, z0, z1] } = C_, degraus = pisos.filter((p) => p.pe), nx = Math.ceil((x1 - x0) / CELULA), nz = Math.ceil((z1 - z0) / CELULA), chao = new Float32Array(nx * nz), tipo = new Uint8Array(nx * nz); // tipo: 1 = parede, 2 = piso feito à mão (tem degrau)
	const alto = k(JEITO.alto + .05), pisa = k(JEITO.pisa), sobre = new Float32Array(nx * nz), ladeira = new Float32Array(nx * nz).fill(1), coberto = new Uint8Array(nx * nz), teto = new Float32Array(nx * nz).fill(99), VX = VENTO_CHUVA[0] / VENTO_CHUVA[1], VZ = VENTO_CHUVA[2] / VENTO_CHUVA[1], altoDoPiso = (x, z) => { let y = -9; for (const p of pisos) { const u = x - p.x, v = z - p.z, c = cos(p.giro), s = sin(p.giro), h = p.y(c * u - s * v, s * u + c * v); if (h > y) y = h; } return y; };
	for (let i = 0; i < nx; i++, i % 12 || (yield)) for (let j = 0; j < nz; j++) { const x = x0 + (i + .5) * CELULA, z = z0 + (j + .5) * CELULA, q = i * nz + j, h = terra.chaoEm(x, z), p = altoDoPiso(x, z); chao[q] = max(h, p); if (p > h) tipo[q] = 2; else ladeira[q] = Math.hypot(1, (terra.chaoEm(x + .15, z) - terra.chaoEm(x - .15, z)) / .3, (terra.chaoEm(x, z + .15) - terra.chaoEm(x, z - .15)) / .3); if (p <= h && terra.aguaEm(x, z) < -.45) tipo[q] = 1; }
	const beira = new Float32Array(nx * nz).fill(-99); for (let i = 2; i < nx - 2; i++) for (let j = 2; j < nz - 2; j++) { const q = i * nz + j; if (tipo[q] & 2) continue; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const w = q + a * nz + b; if (tipo[w] & 2 && chao[w] > beira[q]) beira[q] = chao[w]; } } yield;
	const tapa = (x, y, z) => { const i = floor((x - x0) / CELULA), j = floor((z - z0) / CELULA); if (i < 0 || j < 0 || i >= nx || j >= nz) return; const q = i * nz + j, h = y - chao[q], sobe = pisa * ladeira[q] + (ladeira[q] - 1) * .12; if (y - beira[q] < .04 && y - beira[q] > -.24) return; // na ladeira, a mesma pedra fica mais alta na vertical; ponta de tábua que passa da beira do piso não é parede
		if (h > sobe && h < alto) tipo[q] |= 1; else if (h > .02 && h <= sobe && h > sobre[q]) sobre[q] = h; // baixinho: ele pisa em cima; o resto, até a altura dele, é parede
		if (h >= alto && y < teto[q]) teto[q] = y; // o que está em cima da cabeça, para o pulo não atravessar
		if (h > alto * .8) { const u = floor((x - VX * h - x0) / CELULA), v = floor((z - VZ * h - z0) / CELULA); if (u >= 0 && v >= 0 && u < nx && v < nz) coberto[u * nz + v] = 1; } }; // aqui embaixo não chove
	for (const [P, I] of C_.pecas) for (let t = 0; t < I.length; t += 3) { if (t % 2400 === 2397) yield; // risca cada peça do desenho no mapa
		const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ax = P[a], ay = P[a + 1], az = P[a + 2], ux = P[b] - ax, uy = P[b + 1] - ay, uz = P[b + 2] - az, vx = P[c] - ax, vy = P[c + 1] - ay, vz = P[c + 2] - az, n = Math.ceil(max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz), Math.hypot(ux - vx, uy - vy, uz - vz)) / (CELULA * .8)) || 1;
		for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) tapa(ax + (ux * i + vx * j) / n, ay + (uy * i + vy * j) / n, az + (uz * i + vz * j) / n);
	}
	for (const [x, z, r] of troncos) for (let i = floor((x - r - x0) / CELULA); i <= (x + r - x0) / CELULA; i++) for (let j = floor((z - r - z0) / CELULA); j <= (z + r - z0) / CELULA; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && Math.hypot(x0 + (i + .5) * CELULA - x, z0 + (j + .5) * CELULA - z) < r) tipo[i * nz + j] |= 1;
	for (let q = 0; q < sobre.length; q++) if (tipo[q] & 1) sobre[q] = min(sobre[q], pisa * .6);
	for (const [x, z, r] of C_.copas || []) for (let i = max(0, floor((x - r - x0) / CELULA)); i <= min(nx - 1, (x + r - x0) / CELULA); i++) for (let j = max(0, floor((z - r - z0) / CELULA)); j <= min(nz - 1, (z + r - z0) / CELULA); j++) if (Math.hypot(x0 + (i + .5) * CELULA - x, z0 + (j + .5) * CELULA - z) < r) coberto[i * nz + j] = 1;
	// pedras e miúdos em cima do chão, sem degrau entre uma casa e outra do mapa
	const sobreEm = (x, z) => { const u = (x - x0) / CELULA - .5, v = (z - z0) / CELULA - .5, i = floor(u), j = floor(v); if (i < 0 || j < 0 || i >= nx - 1 || j >= nz - 1) return 0; const s = u - i, t = v - j, q = i * nz + j; return (sobre[q] * (1 - t) + sobre[q + 1] * t) * (1 - s) + (sobre[q + nz] * (1 - t) + sobre[q + nz + 1] * t) * s; };
	const lisoEm = (x, z) => max(terra.chaoEm(x, z), altoDoPiso(x, z)), cobertoEm = (x, z) => { const i = floor((x - x0) / CELULA), j = floor((z - z0) / CELULA); return i >= 0 && j >= 0 && i < nx && j < nz && coberto[i * nz + j] ? 1 : 0; };
	const noDegrau = (x, z) => { for (const p of degraus) { const u = x - p.x, v = z - p.z, c = cos(p.giro), s = sin(p.giro), h = p.pe(c * u - s * v, s * u + c * v); if (h > -1) return h; } return null; }; // na escada o corpo sobe pela rampa e os pés pisam nos degraus
	return { x0, z0, nx, nz, chao, tipo, sobre, coberto, teto, volumes, terra, altoDoPiso, sobreEm, lisoEm, cobertoEm, sala: C_.sala, alturaEm: degraus.length ? (x, z) => noDegrau(x, z) ?? lisoEm(x, z) + sobreEm(x, z) : (x, z) => lisoEm(x, z) + sobreEm(x, z) };
}
// empurra para fora do que é sólido, sem grudar: escorrega pela parede
function desvia(M) {
	const r = k(JEITO.raio), deg = k(JEITO.degrau), alto_ = k(JEITO.alto) - .02;
	for (let vez = 0; vez < 4; vez++) {
		let pior = 0, px = 0, pz = 0; const i0 = floor((aPe.x - r - M.x0) / CELULA), i1 = floor((aPe.x + r - M.x0) / CELULA), j0 = floor((aPe.z - r - M.z0) / CELULA), j1 = floor((aPe.z + r - M.z0) / CELULA);
		for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
			const q = i * M.nz + j, fora = i < 0 || j < 0 || i >= M.nx || j >= M.nz; if (!fora && !(M.tipo[q] & 1) && !(M.tipo[q] & 2 && M.chao[q] > aPe.y + deg) && !(aPe.ar && M.teto[q] < aPe.y + alto_)) continue;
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
const chaoDele = (M) => { const a = k(.24), s = sin(aPe.giro) * a, q = cos(aPe.giro) * a; return M.lisoEm(aPe.x, aPe.z) + (M.sobreEm(aPe.x, aPe.z) * 2 + M.sobreEm(aPe.x + s, aPe.z + q) + M.sobreEm(aPe.x - s, aPe.z - q)) / 4; };
const volteia = (a) => roda(a + PI, 2 * PI) - PI;
function andar(t, dt, c) { aPe.az = volteia(aPe.az - c.ox), aPe.el = min(1.05, max(-.12, aPe.el + c.oy)); aPe.parado = c.ox || c.oy ? 0 : aPe.parado + dt;
	if (bordo.fase) mexeBordo(c, dt); else if (aPe.senta) mexeSenta(c, dt); else if (cata.A) catando(c, dt); else if (rotina.A) rotinando(c, dt); else if (varaOcupa()) pescando(c, dt); else {
		const ve = aPe.az + aPe.lado, s = sin(ve), q = cos(ve), forca = Math.hypot(c.x, c.y); aPe.querPular = c.pula ? .14 : max(0, aPe.querPular - dt); caminha(-s * c.y + q * c.x, -q * c.y - s * c.x, c.corre, dt);
		// sem mexer no mouse, a câmera vai voltando sozinha para trás dele
		if (aPe.parado > .9 && forca > .05) aPe.az = volteia(aPe.az + sin(volteia(aPe.giro + PI - aPe.az)) * (lar.dentro ? .5 * suave(.9, 2.2, aPe.parado) : 1.15) * forca * dt); // dentro de casa, bem de leve
	}
	if (!aPe.ligado) return; mexeCorpo(t, dt); if (dt && bordo.fase) convida(null), convidaVara(); else if (dt) { mexeCadeira(dt); const P = varaOcupa() || cata.A || rotina.A ? null : assentoPerto(), C = achadoPerto(); const Pt = [portaPerto(), tvPerto(), pontoPerto(), tanquePerto(), bauPerto(), bauDaLoja(), cafePerto(), pcPerto(), varasPerto(), estantePerto(), lagoPerto(), gatoPerto(), vasoPerto()].reduce((a, b) => !b || a && a.d <= b.d ? a : b, null); convida(noCarinho() ? gatoPerto() : rotina.sono ? PULAR : rotina.A ? null : C && (!P || C.d < k(1)) ? C : Pt && (!P || Pt.d < k(1.3)) ? Pt : P || Pt || barcoPerto() || podeGole()), olhaAgua(dt), convidaVara(); }
}
// anda, corre, pula e cai. (dx, dz) = para onde, de 0 a 1 de força
function caminha(dx, dz, corre, dt) {
	const M = aPe.mapa, forca = Math.hypot(dx, dz), e = .35, sobe = forca > .05 && !aPe.ar ? (M.lisoEm(aPe.x + dx / forca * e, aPe.z + dz / forca * e) - M.lisoEm(aPe.x, aPe.z)) / e : 0; aPe.ladeira = sobe;
	// subida forte cansa um pouco, descida segura o passo; no ar quase não dá para mudar de direção
	const v = k(corre ? JEITO.correr : JEITO.andar) * (1 - .4 * min(1, max(0, sobe))) * (1 - .25 * min(1, max(0, -sobe))), liso = 1 - exp(-dt * (aPe.ar ? 3.2 : forca > .05 ? 11 : 9));
	if (forca > .05 && !aPe.ar && aPe.ritmo < .06) aPe.passo = 2 * PI * .68; // arranca com um pé já saindo do chão
	aPe.vx += (dx * v - aPe.vx) * liso, aPe.vz += (dz * v - aPe.vz) * liso; if (forca > .05) aPe.giro = volteia(aPe.giro + volteia(Math.atan2(dx, dz) - aPe.giro) * (1 - exp(-dt * (aPe.ar ? 5 : 12))));
	const ax = aPe.x, az = aPe.z, n = max(1, Math.ceil(Math.hypot(aPe.vx, aPe.vz) * dt / (CELULA * .7))); let bom = [ax, az];
	for (let i = 0; i < n; i++) { aPe.x += aPe.vx * dt / n, aPe.z += aPe.vz * dt / n; if (desvia(M)) bom = [aPe.x, aPe.z]; else { [aPe.x, aPe.z] = bom; break; } }
	const andou = Math.hypot(aPe.x - ax, aPe.z - az) * ESCALA, vel = dt ? andou / dt : 0, h = chaoDele(M), antes = aPe.hAntes ?? h; if (dt) aPe.vx = (aPe.x - ax) / dt, aPe.vz = (aPe.z - az) / dt;
	if (!aPe.ar) {
		if (antes - h > k(.36) || aPe.y - h > k(.42)) aPe.ar = true, aPe.vy = 0; // passou da beirada: cai
		else { const d = h - antes; if (abs(d) < andou / ESCALA * 1.7 + 1e-4) aPe.y += d; aPe.y += (h - aPe.y) * (1 - exp(-dt * (h > aPe.y ? 17 : 13))); if (h - aPe.y > k(.3)) aPe.y = h - k(.3); }
		if (!aPe.ar && aPe.prepara <= 0 && aPe.querPular > 0) aPe.prepara = JEITO.prepara, aPe.querPular = 0;
		if (!aPe.ar && aPe.prepara > 0 && (aPe.prepara -= dt) <= 0) aPe.ar = true, aPe.vx *= 1 - .3 * min(1, max(0, -sobe)), aPe.vz *= 1 - .3 * min(1, max(0, -sobe)), aPe.vy = k(JEITO.pulo), corpo.estica.v += .9, molha.roupa < .45 && sente("feliz", .9);
	}
	if (aPe.ar) {
		aPe.prepara = 0; const y0 = aPe.y, g = k(JEITO.peso) * (aPe.vy < 0 ? 1.7 : 1); aPe.noAr = (aPe.noAr || 0) + dt, aPe.noAr > .75 && cara.pedido !== "surpreso" && sente("surpreso", .6); aPe.y += aPe.vy * dt - g * dt * dt / 2, aPe.vy -= g * dt; const te = tetoEm(M) - k(JEITO.alto); if (aPe.y > te && te > h - .3) aPe.y = max(h, te), aPe.vy = min(0, aPe.vy);
		if (aPe.y <= h) { if (aPe.vy <= 0) { const v_ = -aPe.vy * ESCALA; aPe.ar = false, aPe.vy = 0; aPe.y = max(aPe.y, y0 >= h - .02 ? h : h - k(.3)); pousa(v_); } else aPe.y = h; }
	}
	trocaDeAndar(); if (!aPe.ar) aPe.noAr = 0; aPe.hAntes = h; const l = 1 - exp(-dt * 10);
	if (!aPe.ar) aPe.ritmo += (min(1, vel / (JEITO.andar * .8)) - aPe.ritmo) * l, aPe.corre += (suave(JEITO.andar * 1.1, JEITO.correr * .92, vel) - aPe.corre) * (1 - exp(-dt * 8)), aPe.passo = roda(aPe.passo + andou / cicloDe(aPe.corre, corpo.rampa) * 2 * PI, 2 * PI);
}
const tetoEm = (M) => { const r = k(JEITO.raio) * .8; let y = 99; for (let i = floor((aPe.x - r - M.x0) / CELULA); i <= (aPe.x + r - M.x0) / CELULA; i++) for (let j = floor((aPe.z - r - M.z0) / CELULA); j <= (aPe.z + r - M.z0) / CELULA; j++) if (i >= 0 && j >= 0 && i < M.nx && j < M.nz) y = min(y, M.teto[i * M.nz + j]); return y; };
// tecla E: levanta, senta no banco mais perto ou volta para o barco
function acao() { if (bordo.rota) return apressa(); if (trocando || bordo.fase) return; if (!aPe.ligado && aPe.perto?.gole) return daGole(); if (!aPe.ligado) return podeDescer() || recado("Aqui não há onde descer"), saiDoBarco(); if (rotina.sono) return apressaSono(); if (noCarinho()) return aPe.perto?.da ? daPeixinho() : paraCarinho(); if (cata.A || rotina.A) return; if (aPe.perto?.gole) return daGole(); if (varaOcupa()) return pegaOuGuarda(); if (aPe.senta) levanta(); else if (aPe.perto?.gato) fazCarinho(); else if (aPe.perto?.ponto) usaPonto(aPe.perto); else if (aPe.perto?.achado) cataIsso(aPe.perto); else if (aPe.perto?.barco) entraNoBarco(); else if (aPe.perto?.porta) usaPorta(); else if (aPe.perto?.tv) tv.lendo = 1, tv.L = previsao(); else if (aPe.perto?.tanque) cuidaDoTanque(); else if (aPe.perto?.bau) abreBau(aPe.perto); else if (aPe.perto?.tesouro) abreTesouro(); else if (aPe.perto?.cafe) serveCafe(); else if (aPe.perto?.pc) usaPc(); else if (aPe.perto?.lago) treinar(); else if (aPe.perto?.vaso) cuidaDoVaso(aPe.perto); else if (aPe.perto?.estante) usaEstante(); else if (aPe.perto?.varas) abre("varas"), focaMenu(); else if (aPe.perto) senta(aPe.perto); else if (!lar.dentro) trocaDeModo(); }
function convida(P) { aPe.perto = P; const S = aPe.senta, txt = S ? S.fase === "fica" && (P?.gole || P?.sono) ? P.txt : S.fase === "fica" && S.t < 5 && !S.A.cama ? "Levantar" : "" : P ? P.txt ?? (P.achado ? "Pegar" : "Sentar") : ""; if (txt !== convida.txt) { convida.txt = txt; const b = $("bAcao"); b.hidden = !txt; if (txt) b.querySelector("span").textContent = txt; } const v = !!S && S.quieto > 6; if (v !== convida.v) convida.v = v, document.body.classList.toggle("admira", v); }
// ---------- câmera de terceira pessoa: atrás dele, distância fixa; encurta se tiver parede ou morro no meio
// até onde a câmera pode ir nesta direção sem entrar em parede ou morro
function livreAte(p, az, el, cheio) {
	if (lar.dentro) return livreNoLar(p, az, el, cheio);
	const M = aPe.mapa, folga = k(.45), casa = paredeDoBarco(), paredes = casa ? [...M.volumes, casa] : M.volumes, ce = cos(el), d = [sin(az) * ce, sin(el), cos(az) * ce];
	const S_ = M.sala, bate = S_ ? (x, y, z) => { const u = x - S_.x, w = z - S_.z, c = cos(S_.giro), s = sin(S_.giro), a = c * u - s * w; return abs(a) > S_.w - .1 || abs(s * u + c * w) > S_.d - .1 || y > S_.teto(a) - .1 || y < M.alturaEm(x, z) + .1; } : (x, y, z) => { if (y < M.alturaEm(x, z) + folga && y < M.terra.chaoEm(x, z) + folga + 2.2 || y < k(.6)) return true; for (const v of paredes) { const u = x - v.x, w = z - v.z; if (y > v.y1 + folga || y < v.y0) continue; if (v.r) { if (Math.hypot(u, w) < v.r + folga) return true; continue; } const c = cos(v.giro), s = sin(v.giro); if (abs(c * u - s * w) < v.w + folga && abs(s * u + c * w) < v.d + folga) return true; } return false; };
	for (let q = k(.6); q <= cheio; q += .08) if (bate(p.x + d[0] * q, p.y + d[1] * q, p.z + d[2] * q)) return max(k(JEITO.cam.menor), q - .08); return cheio;
}
function cameraAPe(dt) {
	const de = $("rosto").hidden || aPe.ritmo > .2 ? 0 : 1; aPe.retrato = dt >= 1 ? de : entre(aPe.retrato || 0, de, 1 - exp(-dt * 7)); const C = { ...JEITO.cam, dist: entre(JEITO.cam.dist, 4.3, aPe.retrato), alvo: entre(JEITO.cam.alvo, 2.3, aPe.retrato) }, M = aPe.mapa, p = aPe.pivo, alvoY = aPe.y + k(C.alvo); if (dt >= 1) p.set(aPe.x, alvoY, aPe.z); else p.x = aPe.x, p.z = aPe.z, p.y += (alvoY - p.y) * (1 - exp(-dt * (aPe.ar ? 3.5 : 9)));
	const ce = cos(aPe.el), d = [sin(aPe.az) * ce, sin(aPe.el), cos(aPe.az) * ce], cheio = k(C.dist); let livre = cheio;
	livre = livreAte(p, aPe.az, aPe.el, cheio);
	aPe.dist = livre < aPe.dist ? entre(aPe.dist, livre, 1 - exp(-dt * 22)) : entre(aPe.dist, livre, 1 - exp(-dt * 3)); if (dt >= 1) aPe.dist = livre;
	const G = aPe.regiao.modelo.matrixWorld, q = aPe.dist, cam3 = V3(p.x + d[0] * q, p.y + d[1] * q, p.z + d[2] * q); cam3.y = max(cam3.y, M.alturaEm(cam3.x, cam3.z) + k(.4), k(.5)); cam3.applyMatrix4(G);
	const olho = V3(p.x, p.y + k(.35), p.z).applyMatrix4(G); camera.position.copy(cam3), camera.lookAt(olho), camera.updateMatrixWorld(), U.uCam.value.copy(cam3), U.uDono.value.set(aPe.x, aPe.y + k(1.7), aPe.z).applyMatrix4(G); bordo.fase || filmaGatoFora(dt);
}

// ---------- barco amarrado no cais enquanto ele passeia
function amarra(t) {
	const p = berco(), g = p.g, b = barco.boat.rotation.y; bordo.g = g;
	boiando.position.set(p.x, alturaNoCais(t) + bordo.desce.x, p.z), boiando.rotation.x = .05 * tempo.agitado * sin(U.uOnda.value[0] * 2 * PI + 1) + bordo.rola.x, boiando.rotation.y = g - b, U.uBarco.value.set(p.x, p.z, g), U.uBoia.value.z = 0, boia.visible = false;
}
const podeDescer = () => viagem.etapa === "pesca" && !!regiaoAgora.chaoAPe && pescaria.e !== "puxa";
function desce(x, z, giro, cima = false) {
	if (aPe.ligado || !podeDescer()) return; const R = aPe.regiao = regiaoAgora, C = R.chaoAPe; prontaIlha(R, Infinity), aPe.mapa = cima && C.cima && naLoja(R, x, z) ? C.cima : C.mapa; if (C.loja) arrumaBauDaLoja(R); arrumaCafe(R); mostraDePerto(R, true); varaNaMao(), R.modelo.add(aPe.gente.raiz), aPe.gente.raiz.visible = true;
	aPe.x = x ?? C.partida[0], aPe.z = z ?? C.partida[1], aPe.giro = giro ?? C.partida[2], aPe.y = chaoDele(aPe.mapa), aPe.vx = aPe.vz = aPe.ritmo = aPe.corre = aPe.vy = aPe.prepara = aPe.querPular = 0, aPe.ar = false, aPe.senta = null, aPe.hAntes = undefined, aPe.az = volteia(aPe.giro + PI), aPe.el = JEITO.cam.el, aPe.ligado = true, comecaSeco(), limpaMaos();
	desvia(aPe.mapa), U.uAPe.value = 1, camera.fov = JEITO.cam.fov, camera.updateProjectionMatrix(), mexeCorpo(0, 0), cameraAPe(1); document.body.classList.add("aterra"), avisa(); abre();
}
function embarca() {
	if (!aPe.ligado) return; guardaNoBarco(), aPe.ligado = false, aPe.senta = null, convida(null), limpaMaos(), boia.scale.setScalar(1), mostraDePerto(aPe.regiao, false), bordo.perto = false, U.uAPe.value = 0, boiando.rotation.set(0, 0, 0), boia.visible = true, saiDaVaga(), camera.fov = 26, camera.updateProjectionMatrix(), document.pointerLockElement && document.exitPointerLock(); document.body.classList.remove("aterra"), avisa();
}
let trocando = false;
function trocaDeModo() { if (lar.dentro) return; // do barco ou do lado dele, vai com movimento; de longe, atalho: escurece, troca e clareia
	if (bordo.rota) return apressa(); if (bordo.fase) return; if (!aPe.ligado) return saiDoBarco(); if (!trocando && barcoPerto()) return entraNoBarco();
	if (trocando || !aPe.ligado && !podeDescer()) return; trocando = true; const v = document.getElementById("veu"); v.classList.add("fechado"); document.activeElement?.blur?.(); if (!aPe.ligado) prendeMouse();
	setTimeout(() => { aPe.ligado ? embarca() : desce(); setTimeout(() => { v.classList.remove("fechado"), trocando = false; }, 90); }, 280);
}
let avisoFim; function avisa() { // a dica de baixo: some sozinha
	const d = document.querySelector(".dica"), pad = mando.usou === "controle"; d.textContent = lar.dentro ? pad ? "Analógico anda · RT corre · A senta e usa a porta" : "WASD anda · Shift corre · E senta e usa a porta" : aPe.ligado ? pad ? "Analógico anda · RT corre · A pula ou age · LB pega a vara · X lança" : "WASD anda · Shift corre · Espaço pula · V pega a vara · X lança · E senta, pega, entra na casa e no barco" : pad ? "RT acelera · LT freia · analógico vira · X lança a linha · B pesca automática" : "W acelera · S freia · A e D viram · X lança a linha · B pesca automática · arraste para girar a câmera";
	d.classList.add("vista"), clearTimeout(avisoFim), avisoFim = setTimeout(() => d.classList.remove("vista"), 11000); document.getElementById("bPe").textContent = aPe.ligado ? "Voltar ao barco" : "Andar na ilha";
}
function prendeMouse() { if (matchMedia("(pointer:fine)").matches) try { tela.requestPointerLock?.()?.catch?.(() => {}); } catch { } }
document.addEventListener("pointermove", (e) => { if (!aPe.ligado && !bordo.rota || document.pointerLockElement !== tela) return; const l = (v) => max(-90, min(90, v)); olhar.x += l(e.movementX) * JEITO.mouse, olhar.y += l(e.movementY) * JEITO.mouse * .8; });
