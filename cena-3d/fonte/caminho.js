// ======================================================== caminho: o barco acha sozinho por onde passar entre as ilhas, de qualquer ponto do mar
// O mar vira um quadriculado; cada casa sabe a distância até a pedra mais próxima (raso.js). O caminho é o mais curto que passa longe delas.
const TRILHO = { casa: 20, folga: 14, bom: 30, direto: 640, chega: 190, some: 1.9 }; // direto = até essa distância ele navega o tempo todo; some = segundos dentro da neblina
const noMar = { nx: 0, nz: 0, vao: null };
// distância até a pedra mais próxima num ponto do mapa do mar, sem depender de onde o barco está
function vaoEm(s, l) {
	let d = FUNDEIO.max; const n = FUNDEIO.n;
	for (const R of REGIOES) { if (!R.raso) continue; const u = (s - R.mx + FUNDEIO.meio) / FUNDEIO.casa - .5, w = (l - R.mz + FUNDEIO.meio) / FUNDEIO.casa - .5, i = floor(u), j = floor(w); if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) continue; const a = u - i, b = w - j, q = i * n + j, D = R.raso.D; d = min(d, max(0, atePartida(R, s - R.mx, l - R.mz)), ((D[q] * (1 - b) + D[q + 1] * b) * (1 - a) + (D[q + n] * (1 - b) + D[q + n + 1] * b) * a) / 8); }
	return d;
}
// para viajar, o vaivém dos veleiros também conta como lugar ocupado
function vaoDeViagem(s, l) { let d = vaoEm(s, l); for (const v of velas) { const x = s - v.regiao.mx - v.x, z = l - v.regiao.mz - v.z; if (abs(x) < 60 && abs(z) < 45) d = min(d, max(1, Math.hypot(max(0, abs(x) - 17), max(0, abs(z) - 6)) - v.L * .42)); } return d; }
function medeMar() { // uma vez só, quando todas as regiões já têm o mapa de batida
	if (noMar.vao) return; trabalhaRaso(Infinity, true); const c = TRILHO.casa, nx = noMar.nx = Math.ceil(2 * MAR.x / c) + 1, nz = noMar.nz = Math.ceil(2 * MAR.z / c) + 1, v = noMar.vao = new Float32Array(nx * nz);
	for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) v[i * nz + j] = vaoDeViagem(i * c - MAR.x, j * c - MAR.z);
}
const passaLivre = (a, b, folga) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 5); for (let i = 1; i < n; i++) if (vaoDeViagem(entre(a[0], b[0], i / n), entre(a[1], b[1], i / n)) < folga) return false; return true; };
function tracaCaminho(de, ate) { // devolve os pontos do mar por onde passar, já sem as quinas que sobram
	medeMar(); const { nx, nz, vao } = noMar, c = TRILHO.casa, N = nx * nz, casaDe = ([s, l]) => max(0, min(nx - 1, Math.round((s + MAR.x) / c))) * nz + max(0, min(nz - 1, Math.round((l + MAR.z) / c))), a = casaDe(de), b = casaDe(ate);
	const custo = new Float32Array(N).fill(1e9), veio = new Int32Array(N).fill(-1), fila_ = [], pesa = [], bi = floor(b / nz), bj = b % nz;
	const poe_ = (q, f) => { let i = fila_.length; fila_.push(q), pesa.push(f); while (i) { const p = (i - 1) >> 1; if (pesa[p] <= pesa[i]) break; [fila_[p], fila_[i]] = [fila_[i], fila_[p]], [pesa[p], pesa[i]] = [pesa[i], pesa[p]], i = p; } };
	const tira_ = () => { const q = fila_[0], u = fila_.pop(), f = pesa.pop(); if (fila_.length) { fila_[0] = u, pesa[0] = f; for (let i = 0; ;) { let m = i; for (const k of [2 * i + 1, 2 * i + 2]) if (k < fila_.length && pesa[k] < pesa[m]) m = k; if (m === i) break; [fila_[m], fila_[i]] = [fila_[i], fila_[m]], [pesa[m], pesa[i]] = [pesa[i], pesa[m]], i = m; } } return q; };
	const feito = new Uint8Array(N); custo[a] = 0, poe_(a, 0);
	while (fila_.length) { const q = tira_(); if (feito[q]) continue; feito[q] = 1; if (q === b) break; const i = floor(q / nz), j = q % nz;
		for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) { const u = i + x, w = j + z; if (!x && !z || u < 0 || w < 0 || u >= nx || w >= nz) continue; const p = u * nz + w; if (feito[p]) continue; const v = vao[p], g = custo[q] + (x && z ? 1.4142 : 1) * (v < 1 ? 400 : v < TRILHO.folga ? 40 : 1 + max(0, TRILHO.bom - v) * .06); if (g < custo[p]) custo[p] = g, veio[p] = q, poe_(p, g + Math.hypot(u - bi, w - bj)); } }
	const L = [ate]; for (let q = veio[b]; q >= 0 && q !== a; q = veio[q]) L.push([floor(q / nz) * c - MAR.x, (q % nz) * c - MAR.z]); L.push(de), L.reverse();
	const R = [L[0]]; for (let i = 0; i < L.length - 1;) { let k = i + 1; for (let j = min(L.length - 1, i + 60); j > i + 1; j--) if (passaLivre(L[i], L[j], 18)) { k = j; break; } R.push(L[k]), i = k; } return medeCaminho(R);
}
function medeCaminho(P) { const C = [0]; for (let i = 1; i < P.length; i++) C.push(C[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, C, total: C.at(-1) }; }
function noCaminho(K, d) { // ponto e direção depois de andar d
	const { P, C } = K; let i = 1; while (i < P.length - 1 && C[i] < d) i++; const a = P[i - 1], b = P[i], t = max(0, min(1, (d - C[i - 1]) / max(1e-6, C[i] - C[i - 1]))), m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { s: entre(a[0], b[0], t), l: entre(a[1], b[1], t), ds: (b[0] - a[0]) / m, dl: (b[1] - a[1]) / m };
}
const rumoDe = (ds, dl) => Math.atan2(sin(RUMO) * ds - cos(RUMO) * dl, cos(RUMO) * ds + sin(RUMO) * dl); // direção no mapa -> giro do barco
// anda a marca do caminho até o ponto mais próximo do barco, sem voltar atrás
function acertaAndado(v) { const K = v.via; let m = 1e9, d_ = v.feito; for (let d = v.feito; d <= min(K.total, v.feito + 45); d += 1.5) { const p = noCaminho(K, d), q = Math.hypot(p.s - v.S, p.l - v.L); if (q < m) m = q, d_ = d; } v.feito = d_; const f = K.P.at(-1); v.resta = K.total - d_ < 12 ? Math.hypot(f[0] - v.S, f[1] - v.L) : K.total - d_; }
