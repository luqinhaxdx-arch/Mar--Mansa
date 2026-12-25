// ======================================================== oficina dos bichos: a técnica do gatinho, para qualquer espécie
// Uma espécie E = { ossos: { nome: [pai, ponto] }, formas: [osso, tipo, dados, fusão], caixa, alcance, casa, pintura (na placa de vídeo), miudos(junta) }.
// criaEspecie faz a pele uma vez só, aos poucos; novoBicho cria um bicho dela, com pele, olho e pintura próprios; vesteBicho faz a pele seguir os ossos.
// Medidas em metros da ilha, em pé, olhando para +z. Os giros dos ossos ficam fora da cena: só a malha pronta entra nela.
const comNomes = (O, F) => { const N = Object.keys(O); return [N, F.map(([o, ...r]) => [N.indexOf(o), ...r])]; };
const formasDe = () => { const F = []; return [F, (o, a, b, ra, rb, f = .03) => F.push([o, 0, [...a, ...b, ra, rb], f]), (o, c, r, f = .03) => F.push([o, 1, [...c, ...r], f])]; };
// até onde vai a pele, saindo de um ponto de dentro numa direção; e a direção da pele ali
const pelePara = (E, p, d) => { let a = 0, b = .3; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; distGato(p[0] + d[0] * m, p[1] + d[1] * m, p[2] + d[2] * m, E.formas) < 0 ? a = m : b = m; } return p.map((v, i) => v + d[i] * a); };
const viradaDaPele = (E, [x, y, z]) => { const e = .004, D = (a, b, c) => distGato(a, b, c, E.formas); return um([D(x + e, y, z) - D(x - e, y, z), D(x, y + e, z) - D(x, y - e, z), D(x, y, z + e) - D(x, y, z - e)]); };
function* criaEspecie(E) {
	const { P, N, I } = yield* peleDoGato(E.casa || .0095, E), [O, F] = yield* pesosDoGato(P, I, E); yield; const n0 = P.length / 3, R = [...P], RN = [...N], NN = [...N], T = [], C = [], Os = [...O], Fs = [...F];
	for (let i = 0; i < n0; i++) T.push(0, ...(E.marca?.(E.nomes[O[i * 4]]) || [0, 0])), C.push(1, 1, 1); // tipo 0: pele pintada pela posição de repouso; a marca diz se é rabo, asa...
	const junta = (Pn, Nn, Cn, In, tipo, Rn, osso, pesos, RNn) => { const b = P.length / 3, o = E.nomes.indexOf(osso); for (let i = 0; i < Pn.length / 3; i++) P.push(...Pn.slice(i * 3, i * 3 + 3)), NN.push(...Nn.slice(i * 3, i * 3 + 3)), C.push(...Cn.slice(i * 3, i * 3 + 3)), R.push(...(Rn || Pn).slice(i * 3, i * 3 + 3)), RN.push(...(RNn || Nn).slice(i * 3, i * 3 + 3)), T.push(tipo, o, 1), pesos ? (Os.push(...pesos[i][0].map((q) => E.nomes.indexOf(q))), Fs.push(...pesos[i][1])) : (Os.push(o, 0, 0, 0), Fs.push(1, 0, 0, 0)); for (const q of In) I.push(b + q); };
	const massa_ = (m, osso) => junta(m.P, m.N, m.C, m.I, 2, null, osso);
	const olho = (de, dir, rx, ry, rz, fundo, vira, osso, s) => { // calota encaixada no rosto; vira = quanto ela encara a frente em vez de seguir a pele
		const c = pelePara(E, de, um(dir)), nn_ = viradaDaPele(E, c), f = um(nn_.map((v, i) => entre(v, dir[i], vira))), dx = um(cruz([0, 1, 0], f)), dy = cruz(f, dx), Pn = [], Nn = [], Rn = [], In = [], A = 9, L = 20;
		for (let i = 0; i <= A; i++) for (let j = 0; j <= L; j++) { const q = i / A, a = j / L * 2 * PI, u = q * cos(a), v = q * sin(a), h = sqrt(max(0, 1 - q * q)), l = [u * rx, v * ry, h * rz - fundo], w = um([u / rx, v / ry, h / rz]); Pn.push(...[0, 1, 2].map((k_) => c[k_] + dx[k_] * l[0] + dy[k_] * l[1] + f[k_] * l[2])), Nn.push(...[0, 1, 2].map((k_) => dx[k_] * w[0] + dy[k_] * w[1] + f[k_] * w[2])), Rn.push(u, v, s); if (i && j) { const b = i * (L + 1) + j; In.push(b - L - 2, b - 1, b, b - L - 2, b, b - L - 1); } }
		junta(Pn, Nn, Pn.map(() => 1), In, 1, Rn, osso);
	};
	E.miudos({ junta, massa: massa_, olho }); yield; const g = geometria(P, I, { normal: [NN, 3], color: [C, 3], aRep: [R, 3], aRepN: [RN, 3], aTipo: [T, 3] });
	E.molde = g, E.P0 = Float32Array.from(P), E.N0 = Float32Array.from(NN), E.O = Uint8Array.from(Os), E.F = Float32Array.from(Fs), E.pele = peleDeBicho(E), E.pronta = true; return E;
}
// a pintura entra na mesma pele do pescador: E.pintura traz "vec3 pinta(vec3 r,vec3 n,vec3 t)" e "vec3 olhoDele(vec2 u,vec3 pele,out float lustro)"
function peleDeBicho(E) {
	const base = J.pele.material, m = base.clone(), f = base.fragmentShader, corte = f.lastIndexOf("void main(){"), corpo_ = f.slice(corte + 12).replaceAll("vCor", "cr").replace("if(dot(N,V)<0.) N=-N;", "").replace("uFantasma<1.&&", "false&&");
	m.vertexShader = base.vertexShader.replace("void main(){", "attribute vec3 aRep,aRepN,aTipo; varying vec3 vR,vRn,vT; void main(){ vR=aRep; vRn=aRepN; vT=aTipo;");
	m.fragmentShader = f.slice(0, corte) + `uniform vec3 uOlho,uManto[4]; varying vec3 vR,vRn,vT; float mancha_(vec3 r,vec3 c,vec3 t){ return 1.-length((r-c)/t); } ${E.pintura} void main(){ float lu=0.; vec3 cr=vT.x<.5||vT.x>2.5?pinta(vR,normalize(vRn),vT):vT.x<1.5?olhoDele(vR.xy,lu):vCor;
		` + corpo_.replaceAll("uMolhado", "0.").replace("c=nevoa(c,", `if(vT.x<.5||vT.x>2.5) c+=cr*(.1*pow(1.-abs(dot(N,V)),2.2)*(.5+.5*N.y)); else if(lu>0.) c=mix(c,cr*(.62+.38*(1.-uEscuro)),lu*.75)+lu*pow(max(0.,dot(N,normalize(uLuz+V))),60.)*.25; c=nevoa(c,`);
	return m;
}

function novoBicho(E, pai, manto) {
	const B = { E, o: {}, x: 0, y: 0, z: 0, giro: 0, M: new Float32Array(E.nomes.length * 12), mat: {}, olho: { value: V3() }, foraDoQuadro: 0 };
	for (const o of E.nomes) { const [p, c] = E.ossos[o], b = p ? E.ossos[p][1] : [0, 0, 0], q = B.o[o] = J.grupo(); q.removeFromParent(); q.position.set(c[0] - b[0], c[1] - b[1], c[2] - b[2]), q.casa = q.position.clone(), B.mat[o] = new J.Matrix4(); }
	const g = new J.BufferGeometry(), M = E.molde.attributes; for (const a of ["color", "aRep", "aRepN", "aTipo"]) g.setAttribute(a, M[a]); g.setIndex(E.molde.index); for (const [a, v] of [["position", E.P0], ["normal", E.N0]]) { const q = new J.Float32BufferAttribute(v, 3); q.setUsage?.(35048), g.setAttribute(a, q); }
	const mat = E.pele.clone(); mat.uniforms = { ...J.pele.material.uniforms, uOlho: B.olho, uManto: { value: manto.map((c) => V3(...tinta(c))) } }; g.boundingSphere = E.molde.boundingSphere || (E.molde.computeBoundingSphere(), E.molde.boundingSphere); g.boundingSphere.radius = E.raio || .8;
	B.raiz = J.grupo(pai), B.malha = poe(g, mat, 5, B.raiz), B.malha.layers.enable(1), B.malha.frustumCulled = true, B.sombra = poe(chaoMacio(), sombraDeBicho(), 4.05, B.raiz), B.sombra.frustumCulled = true; return B;
}
const juntaDe = (B, o) => { const q = B.o[o], p = B.E.ossos[o][0]; q.updateMatrix(); return p ? B.mat[o].multiplyMatrices(B.mat[p], q.matrix) : B.mat[o].copy(q.matrix); };
const giraDe = (B, o, x = 0, y = 0, z = 0) => B.o[o].rotation.set(x, y, z);
function vesteBicho(B) { // refaz a pele na posição dos ossos de agora
	const E = B.E, M = B.M, { P0, N0, O, F } = E, g = B.malha.geometry.attributes, A = g.position.array, B_ = g.normal.array;
	E.nomes.forEach((o, b) => { const e = juntaDe(B, o).elements, [x, y, z] = E.ossos[o][1], k_ = b * 12; for (let l = 0; l < 3; l++) M[k_ + l * 4] = e[l], M[k_ + l * 4 + 1] = e[4 + l], M[k_ + l * 4 + 2] = e[8 + l], M[k_ + l * 4 + 3] = e[12 + l] - e[l] * x - e[4 + l] * y - e[8 + l] * z; });
	for (let i = 0, n_ = P0.length / 3; i < n_; i++) { const a = i * 3, x = P0[a], y = P0[a + 1], z = P0[a + 2], u = N0[a], v = N0[a + 1], w = N0[a + 2]; let X = 0, Y = 0, Z = 0, U_ = 0, V = 0, W = 0;
		for (let j = i * 4, f = j + 4; j < f; j++) { const p = F[j]; if (p < .006) continue; const k_ = O[j] * 12; X += p * (M[k_] * x + M[k_ + 1] * y + M[k_ + 2] * z + M[k_ + 3]), Y += p * (M[k_ + 4] * x + M[k_ + 5] * y + M[k_ + 6] * z + M[k_ + 7]), Z += p * (M[k_ + 8] * x + M[k_ + 9] * y + M[k_ + 10] * z + M[k_ + 11]), U_ += p * (M[k_] * u + M[k_ + 1] * v + M[k_ + 2] * w), V += p * (M[k_ + 4] * u + M[k_ + 5] * v + M[k_ + 6] * w), W += p * (M[k_ + 8] * u + M[k_ + 9] * v + M[k_ + 10] * w); }
		A[a] = X, A[a + 1] = Y, A[a + 2] = Z, B_[a] = U_, B_[a + 1] = V, B_[a + 2] = W; }
	g.position.needsUpdate = g.normal.needsUpdate = true;
}
// ---------- sombra no chão, para o bicho não parecer flutuar longe do pescador (a sombra viva só existe perto dele)
let chaoMacio_; const chaoMacio = () => { if (!chaoMacio_) { chaoMacio_ = geometria([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], [0, 2, 1, 0, 3, 2]); chaoMacio_.computeBoundingSphere(); } return chaoMacio_; };
const sombraDeBicho = () => material(`varying vec2 vU; varying float vD; void main(){ vU=position.xz; vec4 w=modelMatrix*vec4(position,1.); vD=length(w.xyz-uCam); gl_Position=projectionMatrix*viewMatrix*w; }`, `uniform float uForca; varying vec2 vU; varying float vD; void main(){ float d=length(vU); if(d>1.) discard; gl_FragColor=vec4(${hex("#16382f")},uForca*pow(1.-d,1.4)*(1.-.45*uEscuro));${FIM}}`, { depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }, { uForca: { value: .4 } });
// ---------- perna de duas peças entre a junta de cima e o alvo, com a dobra para o lado da "dica"; a terceira peça (pé ou mão) fica no giro Qf
function pernaDe(B, p, pai, alvo, Qf, dica) {
	const o = B.o, r = o[p.ossos[0]], Qp = gastaRot(B.mat[pai]), P = r.position.clone().applyMatrix4(B.mat[pai]), [q1, q2] = dobra2(p, P, Qp, alvo, dica);
	r.quaternion.copy(qa.copy(Qp).invert().multiply(q1)), o[p.ossos[1]].quaternion.copy(qa.copy(q1).invert().multiply(q2)); if (p.ossos[2]) o[p.ossos[2]].quaternion.copy(qa.copy(q2).invert().multiply(Qf));
}
const medePerna = (E, nomes, mais) => { const p = nomes.map((o) => V3(...E.ossos[o][1])); return { ossos: nomes, d1: p[1].clone().sub(p[0]).normalize(), d2: p[2].clone().sub(p[1]).normalize(), L1: p[1].distanceTo(p[0]), L2: p[2].distanceTo(p[1]), fim: p[2], ...mais }; };
