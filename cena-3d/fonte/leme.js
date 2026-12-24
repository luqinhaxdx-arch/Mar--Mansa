// ======================================================== leme: o jogador dirige o barco pelo mar
// O barco continua no meio da cena e quem desliza é o mundo: viagem.S e viagem.L são o lugar do barco no mapa do mar (leste e sul).
// bordo.g é sempre o rumo do barco. W = velocidade no mundo; ela escorrega um pouco para o lado nas curvas, como barco de verdade.
const LEME = { vmax: 25, re: 4.5, acelera: 8.5, freia: 15, solta: .42, gira: .74, escorrega: 2.1 };
const leme = { v: 0, w: 0, wx: 0, wz: 0, seg: 0, dentro: 0, bateu: 0, gas: 0, freio: 0, curva: 0, livre: false, parado: 99, aviso: 0 };
const noLeme = () => !aPe.ligado && !bordo.rota && viagem.etapa === "pesca", frente = (g) => [cos(g), -sin(g)], lado_ = (g) => [sin(g), cos(g)];
// anda no mundo: devolve para S e L e para a água o mesmo deslocamento
function deslizaMundo(dx, dz) { viagem.S += cos(RUMO) * dx - sin(RUMO) * dz, viagem.L += sin(RUMO) * dx + cos(RUMO) * dz, viagem.mx += dx, viagem.mz += dz; }
function rebase() { if (!bordo.x && !bordo.z) return; deslizaMundo(bordo.x, bordo.z), bordo.x = bordo.z = 0; } // o barco volta a ser o meio da cena
const circulos = (g) => { const [L, w] = B.meia, [fx, fz] = frente(g), p = L - w * .95; return [[p, w * .72], [p * .5, w], [0, w], [-p * .5, w], [-p, w]].map(([a, r]) => [(a + B.centro) * fx, (a + B.centro) * fz, r + .12]); };
const cabeAqui = (x, z, g, folga = 0) => circulos(g).every(([cx, cz, r]) => lonjura(x + cx, z + cz) - FUNDEIO.borda > r + folga);
function barreira(dt) { // empurra para fora do que é sólido e tira a velocidade que ia contra a pedra
	const b = bordo, l = leme; let batida = 0; const empurra = (nx, nz, f, cx, cz) => { deslizaMundo(nx * f, nz * f); const contra = l.wx * nx + l.wz * nz; if (contra < 0) l.wx -= nx * contra * 1.18, l.wz -= nz * contra * 1.18, batida = max(batida, -contra); l.w += limita((cx * nz - cz * nx) * -.09 * f, .05) + limita((cx * nz - cz * nx) * -.004 * max(0, -contra), .05); };
	for (let vez = 0; vez < 3; vez++) { let pior = null, falta_ = 1e-3; for (const [cx, cz, r] of circulos(b.g)) { const f = r - (lonjura(cx, cz) - FUNDEIO.borda); if (f > falta_) falta_ = f, pior = [cx, cz]; } if (!pior) break; const [cx, cz] = pior, e = .7; let nx = lonjura(cx + e, cz) - lonjura(cx - e, cz), nz = lonjura(cx, cz + e) - lonjura(cx, cz - e), m = Math.hypot(nx, nz); if (m < 1e-3) { const [fx, fz] = frente(b.g); nx = -fx, nz = -fz, m = 1; } empurra(nx / m, nz / m, min(1.2, falta_), cx, cz); }
	for (const v of velas) { if (!v.regiao.grupo.visible || distancia(v.regiao) > 560) continue; const lx = v.m.position.x + ladoDe(v.regiao), lz = v.m.position.z + fundoDe(v.regiao), x = cos(RUMO) * lx + sin(RUMO) * lz, z = -sin(RUMO) * lx + cos(RUMO) * lz, R_ = v.L * .42; for (const [cx, cz, r] of circulos(b.g)) { const dx = cx - x, dz = cz - z, d = Math.hypot(dx, dz) || 1; if (d < R_ + r) empurra(dx / d, dz / d, min(1.2, R_ + r - d), cx, cz); } }
	if (batida > 1.2 && l.bateu <= 0) l.bateu = .5, fisica.vr += .05 * min(10, batida), fisica.vp -= .035 * min(10, batida), sente("surpreso", 1);
	l.bateu = max(0, l.bateu - dt);
}
// x = leme (-1 esquerda, 1 direita), gas e freio de 0 a 1
function mexeLeme(x, gas, freio, dt, vmax = LEME.vmax) {
	const l = leme, b = bordo; l.gas = gas, l.freio = freio; const n = max(1, Math.ceil(dt * 90)), h = dt / n;
	for (let i = 0; i < n; i++) {
		const [fx, fz] = frente(b.g), [sx, sz] = lado_(b.g); let vf = l.wx * fx + l.wz * fz, vs = l.wx * sx + l.wz * sz; const antes_ = vf;
		if (gas > .02) vf += gas * LEME.acelera * max(0, 1 - max(0, vf) / (vmax * (.25 + .75 * gas))) ** .7 * h * (vf < 0 ? 2.4 : 1); else if (freio < .02) vf *= exp(-LEME.solta * h), vf -= Math.sign(vf) * min(abs(vf), .5 * h);
		if (freio > .02) vf > .15 ? vf = max(0, vf - freio * LEME.freia * h) : l.freou || gas > .02 ? 0 : vf += (-LEME.re * freio - vf) * (1 - exp(-1.6 * h)); if (antes_ > .15 && vf <= .15 && freio > .02) l.freou = true;
		vs *= exp(-LEME.escorrega * h); const forca_ = min(1, .28 * (gas > .02 ? 1 : 0) + abs(vf) / 6), alvo_ = -x * LEME.gira * forca_ * entre(1, .74, min(1, abs(vf) / 25)) * (vf < -.4 ? -1 : 1); l.w += (alvo_ - l.w) * (1 - exp(-(abs(x) > .05 ? 3.2 : 4.4) * h));
		l.wx = fx * vf + sx * vs, l.wz = fz * vf + sz * vs; b.g = volteia(b.g + l.w * h), l.v = vf;
		// na beira do mapa, a maré segura
		for (const [onde, fim_, ex, ez] of [[viagem.S, MAR.x, cos(RUMO), -sin(RUMO)], [viagem.L, MAR.z, sin(RUMO), cos(RUMO)]]) { const d_ = ex * l.wx + ez * l.wz, passou = (abs(onde) - fim_ + 45) / 35; if (passou > 0 && d_ * onde > 0) { const k_ = d_ * min(1, passou); l.wx -= ex * k_, l.wz -= ez * k_; if (l.aviso <= 0) recado("A maré puxa de volta"), l.aviso = 9; } }
		deslizaMundo(l.wx * h, l.wz * h), barreira(h);
	}
	if (freio < .02) l.freou = false; l.aviso -= dt; const v = Math.hypot(l.wx, l.wz); if (v < .05 && gas < .02 && freio < .02) l.wx = l.wz = l.v = 0; viagem.andou += max(0, l.v) * dt;
}
// quem manda no barco neste quadro: o jogador, a viagem pelo mapa ou ninguém
function guiaBarco(c, dt) {
	const l = leme; if (!dt) return; if (viagem.etapa === "navega" && viagem.t > 1 && (c.gas > .3 || c.freio > .3 || abs(c.x) > .5)) viagem.etapa = "pesca", viagem.t = 0, viagem.via = null, recado("Você assumiu o leme"); const solto = noLeme(), piloto = viagem.etapa === "navega" ? pilota(dt) : null;
	if (solto || piloto) { if (solto && (c.gas > .05 || c.freio > .05 || abs(c.x) > .3 && abs(l.v) > .5)) acorda(); piloto ? mexeLeme(piloto.x, piloto.gas, piloto.freio, dt, viagem.vmax) : podeGuiar() ? mexeLeme(c.x, c.gas, c.freio, dt) : mexeLeme(0, 0, abs(l.v) > .1 ? .6 : 0, dt); }
	else if (!bordo.rota) l.wx = l.wz = l.v = l.w = 0; // recolhendo a linha antes da viagem, ou a pé
	const anda_ = bordo.rota ? 0 : abs(l.v); l.parado = anda_ > .6 || c.gas > .05 && solto ? 0 : l.parado + dt; const quer_ = !bordo.rota && !aPe.ligado && (viagem.etapa === "navega" || l.parado < .8 && (anda_ > 1.6 || c.gas > .05)); l.dentro = min(1, max(0, l.dentro + dt * (quer_ ? 1 : -1) * (B.bordo.passo || [.62, .42])[quer_ ? 0 : 1]));
	const seg = quer_ || !aPe.ligado && !bordo.rota && l.seg > .5 && !linhaFora() ? 1 : 0; l.seg += (seg - l.seg) * (1 - exp(-dt * 1.9)); if (seg === 1 && l.seg > .995) l.seg = 1; if (seg === 0 && l.seg < .005) l.seg = 0;
	viagem.vel = bordo.rota || aPe.ligado ? 0 : max(0, l.v) / 26; anotaRastro();
}
// piloto da viagem pelo mapa: mira um pouco à frente no caminho traçado (caminho.js) e alivia nas curvas; com pedra por perto segue o traçado mais de perto
function pilota() {
	const v = viagem, aperto = 1 - suave(12, 30, vaoEm(v.S, v.L)), aqui = noCaminho(v.via, v.feito), la = noCaminho(v.via, min(v.via.total, v.feito + 34)), curva = abs(volteia(rumoDe(la.ds, la.dl) - rumoDe(aqui.ds, aqui.dl))), p = noCaminho(v.via, min(v.via.total, v.feito + 10 + leme.v * entre(.75, .15, aperto))), erro = volteia(rumoDe(p.s - v.S, p.l - v.L) - bordo.g), falta_ = v.resta, x = limita(-erro * 2.4 + leme.w * .6, 1), quer_ = min(v.vmax * min(entre(1, .3, suave(.35, 1.5, abs(erro))), entre(1, .4, aperto * suave(.3, 1.2, curva))), sqrt(9 * max(0, falta_ - .5)) + .6);
	return { x, gas: leme.v < quer_ - .3 ? (abs(erro) > 1 ? .4 : 1) : 0, freio: leme.v > quer_ + .4 ? min(1, (leme.v - quer_) * .5) : 0 };
}

// ---------- rastro na água: guarda por onde o barco passou e entrega ao desenho do mar a curva atrás dele
const TRILHA = 16, PASSO_TRILHA = 4.5, pegada_ = [];
function anotaRastro() { const x = viagem.mx + bordo.x, z = viagem.mz + bordo.z, u = pegada_[pegada_.length - 1]; if (!u || Math.hypot(u[0] - x, u[1] - z) > 1.4) { pegada_.push([x, z]); if (pegada_.length > 70) pegada_.shift(); } }
function curvaRastro() {
	const x = viagem.mx + bordo.x, z = viagem.mz + bordo.z, [fx, fz] = frente(bordo.g), [sx, sz] = lado_(bordo.g), T = U.uTrilha.value; let i = pegada_.length - 1, a0 = 0, l0 = 0, vale = 1;
	for (let j = 0; j < TRILHA; j++) { const alvo_ = j * PASSO_TRILHA; let l = l0; while (i >= 0 && vale) { const dx = pegada_[i][0] - x, dz = pegada_[i][1] - z, a = -(dx * fx + dz * fz), b = dx * sx + dz * sz; if (a < a0 - .5) { vale = 0; break; } if (a >= alvo_) { l = entre(l0, b, a > a0 ? (alvo_ - a0) / (a - a0) : 1); break; } a0 = a, l0 = b, l = b, i--; } if (i < 0) vale = 0; T[j * 2] = l, T[j * 2 + 1] = vale ? 1 : 0; }
}
