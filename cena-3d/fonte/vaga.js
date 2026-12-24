// ======================================================== vaga: o quadrado de luz na água, colado no cais, onde o barco para
// É o único lugar para descer. Vale para qualquer ilha que preencha R.chaoAPe.vaga; o tamanho acompanha o barco que ele estiver usando.
// O barco atraca com a proa para o lado que já estiver mais perto (bordo.lado = 1 para o mar, -1 para a areia), então nunca precisa dar a volta.
const VAGA = { sobra: .75, tempo: [2, 5], rapido: 13 };
const ondePisa = () => (B.bordo.cai ?? B.bordo.banco[0] + .56 / B.tam) * B.tam; // do meio do barco até onde ele cai do pulo
const ajustePorta = () => min(.6, k(ondePisa()) * .5); // barco com o banco longe do meio: ele desce um pouco para o lado, dentro do vão da corda
function portaDe() { const A = aPe.regiao.chaoAPe.vaga, w = A.lado(.62 - 1.3, -bordo.lado * ajustePorta()); return [w[0], w[1], A.porta[2]]; }
// para que lado o cais aponta no mundo (a ilha pode estar girada): a marca e o barco ficam sempre paralelos a ele
const rumoDoCais = (R) => { R.modelo.updateWorldMatrix(true, false); const e = R.modelo.matrixWorld.elements; return volteia(R.chaoAPe.vaga.giro + Math.atan2(-e[2], e[0])); };
function berco() { // onde o barco fica amarrado
	const A = aPe.regiao.chaoAPe.vaga, l = bordo.lado, w = A.lado(k(B.meia[1] + B.folga), l * (k(ondePisa()) - ajustePorta())); aPe.regiao.modelo.updateWorldMatrix(true, false);
	const p = V3(w[0], 0, w[1]).applyMatrix4(aPe.regiao.modelo.matrixWorld); return { x: p.x, z: p.z, g: volteia(rumoDoCais(aPe.regiao) + (l < 0 ? PI : 0)) };
}
// o retângulo: meio, eixo do cais (F), eixo para fora (S), meio comprimento e meia largura
function quadro_(R) {
	const A = R.chaoAPe.vaga, L = (ondePisa() - ajustePorta() * ESCALA) - B.centro + B.meia[0] + VAGA.sobra, W = B.meia[1] + B.folga / 2 + VAGA.sobra, w = A.lado(k(W + .1), 0); R.modelo.updateWorldMatrix(true, false);
	const p = V3(w[0], 0, w[1]).applyMatrix4(R.modelo.matrixWorld), g = rumoDoCais(R); return { x: p.x, z: p.z, g, F: frente(g), S: lado_(g), L, W };
}
function naVaga(R) { // o barco entrou no quadrado? Quem chega de bico também vale
	const Q_ = quadro_(R), [fx, fz] = frente(bordo.g), x = B.centro * fx - Q_.x, z = B.centro * fz - Q_.z, a = x * Q_.F[0] + z * Q_.F[1], b = x * Q_.S[0] + z * Q_.S[1]; return abs(a) < Q_.L * .92 && b < max(Q_.W, B.meia[0] + 1.3 - Q_.W) + .5 && b > -Q_.W - 1;
}

// ---------- manobra: encosta girando no lugar, sem deixar a proa nem a popa bater no cais. Medidas a partir do berço: a = ao longo do cais, b = para fora
const encurva = (p0, m0, p1, m1, u) => { const u2 = u * u, u3 = u2 * u; return p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2); }, macio = (u) => u * u * u * (u * (u * 6 - 15) + 10);
const espaco = (d, l) => { const s = -sin(d) * l; return max(0, B.meia[0] * abs(s) + B.meia[1] * abs(cos(d)) - B.meia[1] - B.centro * s); }; // quanto o meio do barco precisa se afastar quando ele está torto (d = quanto falta girar)
function tracaRota(ida) {
	const b = bordo; if (!ida) b.lado = cos(volteia(b.g - rumoDoCais(aPe.regiao))) >= 0 ? 1 : -1;
	const V = berco(), l = b.lado, F = frente(V.g), g0 = V.g, S = l > 0 ? lado_(V.g) : lado_(V.g).map((v) => -v), R = { ida, V, F, S, l };
	if (ida) { // solta do cais, abre a proa para a água livre e entrega o leme já andando de leve
		for (const giro of l > 0 ? [.6, .9, .35, .1] : [1.25, 1, 1.5, .5]) { const d = -l * giro, h = frente(g0 + d), v = 4, T = l > 0 ? 2.5 : 3.3, ha = h[0] * F[0] + h[1] * F[1], hb = h[0] * S[0] + h[1] * S[1]; Object.assign(R, { T, a: [0, 0, ha * v * T * .42, ha * v * T], b: [0, 0, 2.3 + (B.meia[0] - 2.95) * .45, hb * v * T], d: [0, d], v });
			const [x, z, g] = pontoDaRota(R, 1), livre = [0, 4, 8, 12].every((q) => cabeAqui(x + h[0] * q, z + h[1] * q, g)); if (livre) break; }
	} else {
		const d = volteia(b.g - g0), a0 = -(V.x * F[0] + V.z * F[1]), b0 = max(0, -(V.x * S[0] + V.z * S[1]) - espaco(d, l)), T = min(VAGA.tempo[1], max(VAGA.tempo[0], 1.7 + Math.hypot(a0, b0) * .2 + abs(d) * 1.15));
		const va = (leme.wx * F[0] + leme.wz * F[1]) * T, vb = (leme.wx * S[0] + leme.wz * S[1]) * T; Object.assign(R, { T, a: [a0, limita(va, 3 * abs(a0) + 2), 0, 0], b: [b0, max(-3 * b0, min(3, vb)), 0, 0], d: [d, 0], v: 0 }); const [x, z] = pontoDaRota(R, 0); R.sobra = [-x, -z]; // o barco está sempre no centro do mundo quando a manobra começa
	}
	return R;
}
function pontoDaRota(R, u) { // u de 0 a 1
	const { V, F, S, l } = R, d = entre(R.d[0], R.d[1], macio(u)), a = encurva(...[R.a[0], R.a[1], R.a[2], R.a[3]], u), b = encurva(R.b[0], R.b[1], R.b[2], R.b[3], u) + espaco(d, l), w = R.sobra ? 1 - macio(min(1, u * 1.4)) : 0; // sobra: acerto miúdo para começar exatamente de onde o barco está
	return [V.x + F[0] * a + S[0] * b + (w ? R.sobra[0] * w : 0), V.z + F[1] * a + S[1] * b + (w ? R.sobra[1] * w : 0), volteia(V.g + d)];
}

// ---------- a luz: o contorno é pintado na própria água (vagaLuz em comum.js) e uma cortina clara sobe dele, mais alta de longe para servir de farol
const luzVaga = { justa: 0, v: 0, dentro: 0, cortina: null };
{
	const p = [], q = [], id = [], n = 9; for (let c = 0; c < 4; c++) for (let i = 0; i < n; i++) { const a = (c + i / (n - 1)) * PI / 2, sx = c === 0 || c === 3 ? 1 : -1, sz = c < 2 ? 1 : -1; for (const y of [0, 1]) p.push(cos(a), y, sin(a)), q.push(sx, sz); }
	const N = 4 * n; for (let i = 0; i < N; i++) { const a = i * 2, b = (i + 1) % N * 2; id.push(a, b, a + 1, a + 1, b, b + 1); }
	luzVaga.cortina = poe(geometria(p, id, { aCanto: [q, 2] }), material(`attribute vec2 aCanto; uniform mat4 uCVaga; varying vec3 vP; varying float vH,vL; void main(){ vL=smoothstep(16.,85.,length((uCVaga*vec4(0.,0.,0.,1.)).xyz-uCam)); vec2 m=aCanto*(uVaga.xy-.55)+position.xz*.38; vH=position.y; vec4 p=uCVaga*vec4(m.x,-.45+position.y*(2.3+4.2*vL),m.y,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
		`varying vec3 vP; varying float vH,vL; void main(){ float s=.75+.25*sin(vP.x*1.7+vP.z*1.3+uT*1.6), h=1.-vH; vec3 c=mix(mix(${hex("#ffb81c")},${hex("#ffdf8a")},max(uEscuro,1.-vL)),${hex("#9bffd0")},uVaga.w); gl_FragColor=vec4(c,min(.85,mix(h*h,h,.6*vL)*(.36+.7*vL)*s*(1.+.4*uEscuro*(1.-vL)))*uVaga.z);${FIM}}`, { depthWrite: false }, { uCVaga: { value: new J.Matrix4() } }), 6.1);
}
function mexeVaga(dt) {
	const b = bordo, L = luzVaga, R = regiaoAgora.chaoAPe?.vaga && regiaoAgora.grupo.visible ? regiaoAgora : aPe.regiao?.chaoAPe?.vaga && aPe.regiao.grupo.visible ? aPe.regiao : null, l = 1 - exp(-dt * 3); let quer_ = 0, d = 0;
	if (R) { const q = quadro_(R); // livre, a marca serve para os dois sentidos; com o barco atracando ou parado, ela se ajusta ao tamanho dele
		const ju = (b.rota ? !b.rota.ida : aPe.ligado) ? 1 : 0; L.justa = dt ? entre(L.justa, ju, 1 - exp(-dt * 1.6)) : ju; if (L.justa > .001 && aPe.regiao === R) { const p = berco(), c = B.centro * (b.lado < 0 ? -1 : 1), w = suave(0, 1, L.justa); q.x = entre(q.x, p.x + q.F[0] * c, w), q.z = entre(q.z, p.z + q.F[1] * c, w), q.L = entre(q.L, B.meia[0] + VAGA.sobra, w); }
		const M = L.cortina.material.uniforms.uCVaga.value; M.makeRotationY(q.g).setPosition(q.x, 0, q.z), U.uMVaga.value.copy(M).invert(), U.uVaga.value[0] = q.L, U.uVaga.value[1] = q.W; const longe = Math.hypot(q.x, q.z); d = !aPe.ligado && !b.fase && naVaga(R) ? 1 : 0; quer_ = aPe.ligado ? .3 : b.rota ? .3 : 1 - suave(190, 320, longe); if (b.rota && !b.rota.ida) d = 1; }
	L.v = dt ? entre(L.v, quer_, l) : quer_, L.dentro = dt ? entre(L.dentro, d, 1 - exp(-dt * 6)) : d; U.uVaga.value[2] = L.v < .01 ? 0 : L.v, U.uVaga.value[3] = L.dentro, L.cortina.visible = L.v > .32 && !aPe.ligado;
}
