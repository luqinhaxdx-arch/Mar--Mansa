// ======================================================== sentar: em banco, cadeira ou qualquer assento da ilha (nunca no chão)
// Quem desenha marca o assento no próprio desenho: m.assento(x, y, z, folga), com y no topo da tábua, a frente para +z e "folga" para os lados. R.chaoAPe.assentos guarda todos.
// Um assento solto (a cadeira de praia, em rotina.js) é só mais um na lista: { x, y, z, giro, folga }.
const ASSENTO = .75, SENTAR = { alcance: 2.6, sobe: .72, desce: .55 };
// cabe em pé aqui, sem encostar em nada?
function cabe(M, x, z, y, r = k(JEITO.raio)) { for (let i = floor((x - r - M.x0) / CELULA); i <= (x + r - M.x0) / CELULA; i++) for (let j = floor((z - r - M.z0) / CELULA); j <= (z + r - M.z0) / CELULA; j++) { if (i < 0 || j < 0 || i >= M.nx || j >= M.nz) return false; const q = i * M.nz + j; if (!(M.tipo[q] & 1 || M.tipo[q] & 2 && M.chao[q] > y + k(JEITO.degrau))) continue; const cx = M.x0 + i * CELULA, cz = M.z0 + j * CELULA; if (Math.hypot(x - min(cx + CELULA, max(cx, x)), z - min(cz + CELULA, max(cz, z))) < r) return false; } return true; }
// o assento que dá para usar daqui: na frente dele, com lugar para ficar em pé e caminho livre até lá
function assentoPerto() {
	const M = aPe.mapa; let melhor = null, md = k(SENTAR.alcance); if (aPe.senta || aPe.ar) return null;
	for (const A of aPe.regiao.chaoAPe.assentos || []) {
		if (Math.hypot(A.x - aPe.x, A.z - aPe.z) > md + 1.5) continue; const s = sin(A.giro), q = cos(A.giro), lado = min(A.folga[1], max(A.folga[0], (aPe.x - A.x) * q - (aPe.z - A.z) * s)), x = A.x + q * lado, z = A.z - s * lado;
		// lugar para ficar em pé antes de subir: reto na frente ou um pouco para o lado, quando o espaço é apertado
		for (const d_ of [0, .2, -.2, .4, -.4, .6, -.6]) for (let f = k(.9); f < k(2.3); f += .05) {
			const fx = x + s * f + q * d_, fz = z + q * f - s * d_, d = Math.hypot(fx - aPe.x, fz - aPe.z) + abs(d_) * .3; if (d > md) continue; const y = M.alturaEm(fx, fz); if (A.y - y > k(1.25) || A.y - y < k(.3) || !cabe(M, fx, fz, y)) continue;
			let livre = true; for (let u = .1; u < .95 && livre; u += .1) livre = cabe(M, entre(aPe.x, fx, u), entre(aPe.z, fz, u), aPe.y, k(JEITO.raio) * .82); if (livre) md = d, melhor = { A, x, z, fx, fz, giro: A.giro }; break; }
	}
	return melhor;
}
function senta(P) { if (!P || aPe.senta || aPe.ar) return; aPe.senta = { ...P, fase: "vai", t: 0, w: 0, quieto: 0 }; }
function levanta() { const S = aPe.senta; if (!S) return; if (S.fase === "vai" || S.fase === "vira") aPe.senta = null; else if (S.fase === "fica") S.fase = "desce", S.t = 0; }
// de que lado a câmera mostra ele e a vista ao mesmo tempo, sem parede no meio
function vistaDoBanco(S) { if (lar.dentro) { const p = V3(S.x, S.A.y + k(1.2), S.z), a = S.A.cama ? S.giro - .62 : S.giro + PI + (S.A.vista || .2), b = ladoLivreNoLar(p, a, 2.2), c = b + Math.sign(volteia(b - a)) * .3; return chaoLivre(p, c, 2.2) > 2 ? c : b; } let melhor = S.giro + PI, m = 0; const p = V3(S.x, S.A.y + k(1.2), S.z), cheio = k(JEITO.cam.dist); for (const d of [...(S.A.vista ? [S.A.vista] : []), .5, -.5, .85, -.85, 1.2, -1.2, 0, 1.6, -1.6]) { const l = livreAte(p, S.giro + PI + d, .13, cheio); if (l > m + .15) m = l, melhor = S.giro + PI + d; } return melhor; }
function mexeSenta(c, dt) {
	if (rotina.sono) c.pula && apressaSono(), c = { x: 0, y: 0, ox: c.ox, oy: c.oy }; const S = aPe.senta, forca = Math.hypot(c.x, c.y), mexeu_ = c.ox || c.oy || forca > .05 || c.pula; S.t += dt; S.quieto = mexeu_ || S.fase !== "fica" ? 0 : S.quieto + dt;
	if (S.fase === "vai") { const x = S.fx - aPe.x, z = S.fz - aPe.z, d = Math.hypot(x, z); if (forca > .4 || c.pula || S.t > 3.5) { aPe.senta = null; return; } if (d < .05) S.fase = "vira", S.t = 0; else { const v = min(1, .25 + d * 2.2) / d; caminha(x * v, z * v, false, dt); } return; }
	if (S.fase === "vira") { if (forca > .4) { aPe.senta = null; return; } const d = volteia(S.giro - aPe.giro); aPe.giro = volteia(aPe.giro + limita(d * (1 - exp(-dt * 9)), dt * 7)); caminha(0, 0, false, dt); aPe.x += (S.fx - aPe.x) * (1 - exp(-dt * 10)), aPe.z += (S.fz - aPe.z) * (1 - exp(-dt * 10)); if (abs(d) < .06 && aPe.ritmo < .1 && S.t > .25) S.fase = "sobe", S.t = 0, S.y0 = aPe.y, S.az = vistaDoBanco(S); return; }
	const alto = S.A.y - k(ASSENTO), sobe = S.fase === "sobe", u = S.fase === "fica" ? 1 : min(1, S.t / (sobe ? SENTAR.sobe : SENTAR.desce)), w = S.w = sobe ? suave(.18, 1, u) : S.fase === "fica" ? 1 : 1 - suave(.05, .9, u);
	aPe.prepara = sobe && u < .2 ? 1 : 0, aPe.vx = aPe.vz = 0, aPe.ritmo = aPe.corre = 0; const v = suave(.1, .8, w); aPe.x = entre(S.fx, S.x, v), aPe.z = entre(S.fz, S.z, v), aPe.giro = S.giro, aPe.y = entre(S.y0, alto, w) + k(.2) * sin(PI * w);
	if (S.az !== null) { if (c.ox || c.oy) S.az = null; else if (!S.solta) aPe.az = volteia(aPe.az + volteia(S.az - aPe.az) * (1 - exp(-dt * 2.4))), aPe.el += (.13 - aPe.el) * (1 - exp(-dt * 2.4)); }
	if (sobe && u >= 1) S.fase = "fica", S.t = 0, corpo.estica.v -= .5; else if (S.fase === "fica" && (forca > .4 || c.pula)) varaOcupa() ? vara.estado === "espera" && muda("recolhe") : levanta(); else if (S.fase === "desce" && u >= 1) aPe.y = S.y0, aPe.senta = null, aPe.hAntes = undefined, pousa(3);
	if (S.fase === "fica" && S.quieto > 8 && S.az !== null) S.solta = true, aPe.az = volteia(aPe.az + .03 * sin((S.quieto - 8) * .1) * dt); // parado há um tempo: a vista passeia bem devagar
}
