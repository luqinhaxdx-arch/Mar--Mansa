// ======================================================== onde o barco bate: um mapa por região, tirado do próprio desenho das ilhas
// Cada casa guarda a distância até a pedra mais próxima; quem não é alcançado pelo mar aberto (miolo da ilha) também conta como sólido.
// É feito aos poucos, começando pela região mais perto, e serve para qualquer ilha nova sem nenhum ajuste.
const FUNDEIO = { casa: 1.25, n: 720, meio: 450, fundo: -.62, teto: 5.6, max: 31, borda: .6 };
function* riscaRaso(R) {
	const { casa, n, meio, fundo, teto } = FUNDEIO, solido = new Uint8Array(n * n), topo = new Uint8Array(n * n), G = R.grupo, inv = new J.Matrix4(), M4 = new J.Matrix4(), v = V3(), pecas = [], foraDaqui = new Set([R.deperto, R.fina, ...(R.bosque || []), ...(R.capim || []), ...velas.map((l) => l.m)]);
	const junta = (o) => { if (foraDaqui.has(o)) return; if (o.isMesh && !o.geometry.isInstancedBufferGeometry && !o.isInstancedMesh && (o.layers.mask & 8) && o.geometry.attributes.position) pecas.push(o); for (const f of o.children) junta(f); };
	G.updateWorldMatrix(true, true), inv.copy(G.matrixWorld).invert(), junta(G); const lista = pecas.map((o) => [o.geometry.attributes.position.array, o.geometry.index?.array || null, M4.multiplyMatrices(inv, o.matrixWorld).clone()]);
	const marca_ = (x, y, z) => { if (y < fundo) return; const i = floor((x + meio) / casa), j = floor((z + meio) / casa); if (i < 0 || j < 0 || i >= n || j >= n) return; const q = i * n + j; if (y < teto) solido[q] = 1; const h = min(255, max(0, y * 3)); if (h > topo[q]) topo[q] = h; };
	let conta_ = 0; for (const [P, I, m] of lista) {
		const W = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) { v.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(m), W[i] = v.x, W[i + 1] = v.y, W[i + 2] = v.z; if (i % 9000 === 8997) yield; }
		for (let t = 0; t < (I ? I.length : P.length / 3); t += 3) {
			if (++conta_ % 1500 === 0) yield; const a = (I ? I[t] : t) * 3, b = (I ? I[t + 1] : t + 1) * 3, c = (I ? I[t + 2] : t + 2) * 3, ay = W[a + 1], by = W[b + 1], cy = W[c + 1]; if (max(ay, by, cy) < fundo) continue;
			const ax = W[a], az = W[a + 2], ux = W[b] - ax, uy = by - ay, uz = W[b + 2] - az, wx = W[c] - ax, wy = cy - ay, wz = W[c + 2] - az, k_ = Math.ceil(max(Math.hypot(ux, uz, min(abs(uy), 9)), Math.hypot(wx, wz, min(abs(wy), 9)), Math.hypot(ux - wx, uz - wz)) / (casa * .7)) || 1;
			for (let i = 0; i <= k_; i++) for (let j = 0; i + j <= k_; j++) marca_(ax + (ux * i + wx * j) / k_, ay + (uy * i + wy * j) / k_, az + (uz * i + wz * j) / k_);
		}
	}
	yield;
	// o mar entra a partir das quatro bordas; onde ele não chega vira sólido
	const molha_ = new Uint8Array(n * n), fila_ = new Int32Array(n * n); let a = 0, b = 0; const poe_ = (q) => { if (!solido[q] && !molha_[q]) molha_[q] = 1, fila_[b++] = q; };
	for (let i = 0; i < n; i++) poe_(i), poe_((n - 1) * n + i), poe_(i * n), poe_(i * n + n - 1);
	while (a < b) { const q = fila_[a++], j = q % n; if (q >= n) poe_(q - n); if (q < n * (n - 1)) poe_(q + n); if (j) poe_(q - 1); if (j < n - 1) poe_(q + 1); if (a % 40000 === 0) yield; }
	yield;
	// distância até o sólido, em duas passadas
	const D = new Float32Array(n * n), r2 = casa * Math.SQRT2; for (let q = 0; q < n * n; q++) D[q] = molha_[q] ? 1e3 : 0; yield;
	for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { const q = i * n + j; let d = D[q]; if (!d) continue; if (i) { d = min(d, D[q - n] + casa); if (j) d = min(d, D[q - n - 1] + r2); if (j < n - 1) d = min(d, D[q - n + 1] + r2); } if (j) d = min(d, D[q - 1] + casa); D[q] = d; } if (i % 60 === 59) yield; }
	for (let i = n - 1; i >= 0; i--) { for (let j = n - 1; j >= 0; j--) { const q = i * n + j; let d = D[q]; if (!d) continue; if (i < n - 1) { d = min(d, D[q + n] + casa); if (j) d = min(d, D[q + n - 1] + r2); if (j < n - 1) d = min(d, D[q + n + 1] + r2); } if (j < n - 1) d = min(d, D[q + 1] + casa); D[q] = d; } if (i % 60 === 0) yield; }
	const curto = new Uint8Array(n * n); for (let q = 0; q < n * n; q++) curto[q] = min(248, D[q] * 8); R.raso = { D: curto, topo };
}
let obraRasa = null; const perguntaRaso = { x: 0, z: 0 };
const faltaRaso = (R) => abs(ladoDe(R)) < PASSO * .5 + 330 && !R.raso, ladoDe = (R) => roda(R.id * PASSO - viagem.S + VOLTA_MAR / 2, VOLTA_MAR) - VOLTA_MAR / 2;
function trabalhaRaso(prazo) { // milésimos de segundo por quadro; Infinity termina o que falta aqui perto
	const fim = performance.now() + prazo; do { if (!obraRasa) { const f = REGIOES.filter(faltaRaso).sort((a, b) => abs(ladoDe(a)) - abs(ladoDe(b)))[0]; if (!f) return; obraRasa = riscaRaso(f); } if (obraRasa.next().done) obraRasa = null; } while (performance.now() < fim);
}
// distância até a pedra mais próxima num ponto do mundo (0 = dentro dela)
function lonjura(x, z) {
	const s = cos(RUMO) * x - sin(RUMO) * z, l = sin(RUMO) * x + cos(RUMO) * z + viagem.L; let d = FUNDEIO.max;
	for (const R of REGIOES) { if (!R.raso) continue; const u = (s - ladoDe(R) + FUNDEIO.meio) / FUNDEIO.casa - .5, w = (l + FUNDEIO.meio) / FUNDEIO.casa - .5, n = FUNDEIO.n, i = floor(u), j = floor(w); if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) continue; const a = u - i, b = w - j, q = i * n + j, D = R.raso.D; d = min(d, max(0, atePartida(R, s - ladoDe(R), l)), ((D[q] * (1 - b) + D[q + 1] * b) * (1 - a) + (D[q + n] * (1 - b) + D[q + n + 1] * b) * a) / 8); }
	return d;
}
function alturaSolida(x, z) { // quão alta é a pedra ali (para a câmera); -9 = mar
	const s = cos(RUMO) * x - sin(RUMO) * z, l = sin(RUMO) * x + cos(RUMO) * z + viagem.L; let h = -9;
	for (const R of REGIOES) { if (!R.raso) continue; const i = floor((s - ladoDe(R) + FUNDEIO.meio) / FUNDEIO.casa), j = floor((l + FUNDEIO.meio) / FUNDEIO.casa), n = FUNDEIO.n; if (i < 1 || j < 1 || i >= n - 1 || j >= n - 1) continue; const q = i * n + j; h = max(h, alturaDaFrota(R, s - ladoDe(R), l)); if (R.raso.D[q] < 9) h = max(h, max(R.raso.topo[q], R.raso.topo[q + 1], R.raso.topo[q - 1], R.raso.topo[q + n], R.raso.topo[q - n]) / 3); }
	return h;
}
