// ======================================================== tripulante: o pescador é um só, na ilha e no barco
// Fora do barco e dentro dele é sempre aPe.gente. A bordo ele mora em "convés", um grupo preso no barco com a mesma escala da ilha,
// e mexeCorpo() faz a pose igual em terra. O boneco que vem no modelo do barco nunca aparece: serve só de guia para o balanço, a cabeça e a vara.
const conves = J.grupo(), aBordo = { giro: PI / 2, x: 0, z: 0, entrando: true, dentro: 0, larga: 0, anda: 0 };
function varaNaMao() { const G = aPe.gente, g = vara.g; if (g && g.parent !== G.tronco) G.tronco.add(g); }
function saiDoConves() { varaNaMao(), aBordo.larga = aBordo.anda = 0; if (conves.parent) conves.removeFromParent(); } // antes de trocar de barco
function tripulaBarco(t, dt) {
	const g = aPe.gente, V = vara, b = bordo, A = aBordo, Q_ = B.bordo, E = qual ? leme.dentro : 0, [sx, sy, sz] = Q_.banco, S = B.tam, esc = S / ESCALA; // medidas do desenho do barco; "esc" passa para as da ilha
	if (conves.parent !== barco.boat) barco.boat.add(conves); if (g.raiz.parent !== conves) conves.add(g.raiz), A.giro = PI / 2, A.x = sx, A.z = sz, A.y = null;
	// nos barcos de cabine: levanta, dá a volta pela lateral e entra; para pescar, faz o caminho de volta
	if (E !== A.dentro) A.entrando = E > A.dentro; A.dentro = E; const D_ = A.anda = suave(.03, .24, E), lado = suave(.2, .36, E), tras = suave(.3, .76, E), porta = suave(.71, .95, E); // levanta, dá um passo para o lado do banco, vai pelo corredor e entra
	const x = entre(sx + .56 / S * D_, -.25, tras), z = sz + (qual ? .6 * lado + (Q_.lado - .6) * suave(.12, .55, tras) : 0) - 1.6 * porta, h = pisoDoBarco(x, z), y = A.y = dt && A.y !== null ? entre(A.y, h, 1 - exp(-dt * 13)) : h, vx = dt ? (x - A.x) / dt * S : 0, vz = dt ? (z - A.z) / dt * S : 0, vel = Math.hypot(vx, vz); A.x = x, A.z = z;
	{ const quer_ = E < (A.entrando ? .17 : .34) || vel < .25 ? E < .5 ? PI / 2 : A.giro : Math.atan2(vx, vz); A.giro = dt ? volteia(A.giro + limita(volteia(quer_ - A.giro) * (1 - exp(-dt * 10)), dt * 9)) : E ? A.giro : PI / 2; }
	const l = dt ? 1 - exp(-dt * 11) : 1; aPe.ritmo += (min(1, vel / (JEITO.andar * .8)) * (E > 0 ? 1 : 0) - aPe.ritmo) * l, aPe.corre += (suave(JEITO.andar * 1.1, JEITO.correr * .92, vel) - aPe.corre) * l, aPe.passo = roda(aPe.passo + vel * dt / cicloDe(aPe.corre, 0) * 2 * PI, 2 * PI);
	Object.assign(aPe, { x: x * esc, z: z * esc, y: E ? y * esc : (sy * S - BANCO) / ESCALA, giro: A.giro, vx: vx / ESCALA, vz: vz / ESCALA, vy: 0, ar: false, prepara: 0, senta: D_ < .5 ? { A: {}, w: 1 } : null });
	Object.assign(b, { piso: E ? { ...pisoLiso(y * esc), alturaEm: (u, w) => pisoDoBarco(u / esc, w / esc) * esc } : pisoLiso(y * esc), casa: 1, tam: Q_.tam, pose: E > 0 && D_ < 1 ? { senta: 1 - suave(0, .3, D_), y: y * esc, h: entre((sy - y) * S / Q_.tam + .24, .765, D_), inclina: .46 * sin(PI * D_), vira: 0, olha: 0, pes: [0, 1].map(() => ({ z: .47 * (1 - D_), y: 0, gira: 0 })), mao: 0, apoia: 0, abre: 0, braco: 0 } : null });
	Object.assign(V, { estado: "segura", tira: 1, abre: 1, colo: 0 }), V.v.abre = 1; A.larga = suave(0, .145, E), varaNaMao();
	mexeCorpo(t, dt), g.raiz.visible = E < .942; Object.assign(b, { piso: null, casa: 0, pose: null }), aPe.senta = null;
	// longe das mãos, a vara fica apoiada no convés
	if (A.larga > 0) { const [p, q] = varaDoBarco(barco.boat); barco.boat.add(V.g), V.g.position.copy(p), V.g.quaternion.copy(q), V.g.scale.multiplyScalar(1 / S); }
	barco.boat.updateWorldMatrix(true, true), V.fim.getWorldPosition(ponta);
}
// quanto a vara do barco verga: balanço do lançamento, peixe beliscando e peixe puxando
function vergaDoBarco(t) {
	const p = pescaria, u = p.dur ? min(1, p.t / p.dur) : 0; if (p.e === "lanca") return u < .22 ? .5 * sin(PI * u / .22) : u < .5 ? -.8 * sin(PI * (u - .22) / .28) : 0;
	if (p.e === "morde") return suave(0, .25, u) * (.35 + .35 * max(0, sin(t * 15))); if (p.e === "puxa") return (1 - suave(.5, .92, u)) * (.85 + .3 * sin(t * 9) + .5 * (p.peixe?.peso || 0)); return 0;
}
