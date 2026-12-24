// ======================================================== barco e pescador (os modelos do jogo, com luz ao vivo)
const alvoTx = (l, a) => { const r = new J.WebGLRenderTarget(l, a); r.texture.generateMipmaps = false; return r; };
let sombra = alvoTx(1024, 1024), reflexo = alvoTx(8, 8); const matBarco = {};
sombra.texture.type = 1015, sombra.texture.minFilter = sombra.texture.magFilter = 1003;
U.uSombra.value = sombra.texture, U.uReflexo.value = reflexo.texture;
const camSombra = new J.OrthographicCamera(-6, 6, 6, -6, .1, 30);
camSombra.layers.set(1);
const VS_PELE = `uniform float uEspelho; varying vec3 vP,vN,vCor; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`;
J.pele.material = material(VS_PELE, `
	${GLSL_SOMBRA} uniform vec3 uLuz; uniform vec4 uAguaLuz; uniform float uMolhado; uniform mat4 uCabeca; varying vec3 vP,vN,vCor;
	void main(){
		if(uEspelho<0.&&vP.y<.02) discard;
		vec3 N=normalize(vN), V=normalize(uCam-vP); if(dot(N,V)<0.) N=-N;
		vec4 s=uMSombra*vec4(vP+N*.035,1.); float so=sombraBarco(s.xyz,.0022), ao=oclusao();
		// no rosto, a borda da sombra do chapéu riscava a testa: ali ela vira um sombreado macio, que nasce embaixo da aba e some antes dos olhos
		{ vec3 h=(uCabeca*vec4(vP,1.)).xyz; vec3 e=(h-vec3(0.,0.,.04))/vec3(.62,.595,.57); float r=(1.-smoothstep(1.2,1.3,dot(e,e)))*smoothstep(-.05,.2,h.z)*smoothstep(-.16,-.04,h.y)*(1.-smoothstep(.4,.46,h.y)); so=mix(so,smoothstep(.46,.1,h.y),r); }
		// mesma receita de luz do jogo de hoje; a segunda luz é o sol do horizonte, para o barco ficar bonito também por trás
		vec3 L2=normalize(vec3(uSol.x,.62,uSol.z)); float t=dot(N,uLuz), t2=dot(N,L2);
		float k=clamp(.36+.17*N.y+max(.62*max(t,0.)*mix(.35,1.,so),.5*max(t2,0.))+.08*t,.19,1.25)*mix(.45,1.,ao);
		float b=pow(max(0.,dot(N,normalize(uLuz+V))),26.)*.1*so;
		float borda=pow(1.-abs(dot(N,V)),4.)*max(0.,N.y+.25)*.2, baixo=clamp(-N.y,0.,1.)*.035;
		vec3 c=vec3(vCor.r*k*1.11+b+borda+.004, vCor.g*(k*.93+.09)+b*.9+borda+baixo*.52+.008, vCor.b*(k*.76+.26)+b*.72+borda+baixo+.015);
		c+=${hex("#3fd6c4")}*.09*max(0.,-N.y+.2)*smoothstep(1.4,0.,vP.y);
		// entardecer, noite (o mesmo véu azul do jogo) e a luz quente do lampião
		c*=mix(vec3(1.),vec3(1.08,.88,.84),uHora.y*(1.-uHora.z)); c=mix(c,${hex("#132449")},uEscuro*.47);
		vec3 Lp=uLamp-vP; float dl=dot(Lp,Lp); c+=vCor*${hex("#ffb765")}*uForcaLamp*(.25+.75*max(0.,dot(N,normalize(Lp))))*2.6/(1.+dl*.62); if(uAguaLuz.w>0.){ vec3 a=uAguaLuz.xyz-vP; float q=dot(a,a); c+=(vCor*.75+.05)*vec3(.24,.80,.92)*uAguaLuz.w*max(0.,dot(N,a/sqrt(q))*.8+.2)/(1.+q*.16); } // a luz do aquário
		c+=${hex("#b3cbff")}*uRaio.x*.12; float mb=uMolhado*.55*smoothstep(-.2,.7,N.y); c=mix(c,pow(max(c,0.),vec3(1.2))*.72,mb)+uCeu[1]*mb*.3*pow(1.-abs(dot(N,V)),3.); c=nevoa(c,length(uCam-vP),vP.y);
		gl_FragColor=vec4(clamp(c,0.,1.),1.);${FIM}}`, { vertexColors: true });
J.pele.material.uniforms = { ...U, uEspelho };
const matSombra = material(`varying float vZ; void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); vZ=gl_Position.z*.5+.5; }`,
	`varying float vZ; void main(){ gl_FragColor=vec4(vZ,0.,0.,1.); }`, { transparent: false });

// tam: quanto o barco cresce em relação ao desenho do jogo. A régua é a porta: a do Farol e a da Chalana ficam do tamanho da porta da casa (4,4 m de altura para um pescador de 3,1 m).
// casco, meia, centro e olho já são contados com o barco crescido; cabine (de, até, meia largura, altura), luz e bordo são medidas do desenho (antes de crescer).
// bordo: onde ele cai do pulo (cai = ao longo do barco, borda = perto da beirada), pisa e senta; muda = peças da proa que saem do caminho [caixa onde estão, para onde vão]; lado = corredor até a porta; banco = altura do assento em metros de verdade; peso = quanto o barco sente o pulo
const BARCOS = [
	{ nome: "Clássico", tipo: {}, tam: 1, casco: [.08, 2.17, .85], meia: [2.95, 1.12], centro: 0, linha: 5.74, olho: 1.35, longe: 1, folga: .3, luz: [-2.797, 2.035, -.42], bordo: { deque: [.72, .62, .05], banco: [.03, 1, .05], borda: 0, tam: 1, peso: 1 } },
	{ nome: "Farol", tipo: { cabin: true }, tam: 1.82, casco: [-.1, 3.35, 1.2], meia: [3.9, 1.6], centro: 0, linha: 10.6, olho: 1.75, longe: 1.4, folga: .45, cabine: [-2.1, .57, 1.1, 4.01], luz: [.402, 4.3, -.64], bordo: { deque: [3.158, 1.15, 0], banco: [2.85, 0, .01], cai: 1.79, borda: .85, lado: 1.2, tam: 1, peso: .45, passo: [.36, .31], muda: [[[1.58, 2.1, .85, 1.56, -.7, -.27], (v) => (v.x += .89, v.z -= .145), "apoio"], [[2.58, 3.43, 1.22, 1.38, -.76, .76], (v) => (v.x = .62 + (v.x - 2.59) * .53, v.y = 1.06 + (v.y - 1.23) * 1.45, v.z *= .9)]] } },
	{ nome: "Chalana", tipo: { cabin: true, chalana: true }, tam: 2.3, casco: [-.9, 4.7, 1.35], meia: [5.3, 1.9], centro: -.9, linha: 13.6, olho: 1.65, longe: 1.85, folga: .6, cabine: [-4.6, .7, 1.2, 3.7], luz: [.34, 2.78, .8], bordo: { deque: [3.543, 1.05, 0], banco: [3.3, 0, .01], cai: 1.71, borda: .95, lado: 1.12, tam: 1, peso: .3, passo: [.29, .25], muda: [[[1.58, 2.1, .85, 1.56, -.7, -.27], (v) => (v.x += 1.34, v.z -= .125), "apoio"], [[3.14, 3.56, 1.04, 1.21, -.76, -.35], (v) => (v.x += .3, v.z -= .06)]] } }
];
const ASSENTO_BARCO = .55, CONVES = 1.0; // altura do banquinho em cima do convés, em metros, e a altura do convés no desenho
for (const b of BARCOS) { const s = b.tam; b.casco = b.casco.map((v) => v * s), b.meia = b.meia.map((v) => v * s), b.centro *= s, b.olho *= s; }
const boiando = J.grupo(); cena.add(boiando);
let barco, qual, B, lampiao;
const luzLamp = brilho("#ffb14e", "uForcaLamp"), halo = poe(quadrado, luzLamp, 6.2); halo.scale.setScalar(2.1);
const fisica = { y: 0, vy: 0, pitch: 0, vp: 0, roll: 0, vr: 0 };
function trocaBarco(i) {
	if (bordo.fase) return; pescaria.e = "livre";
	qual = i % BARCOS.length, B = BARCOS[qual];
	if (barco) saiDoConves(), boiando.remove(barco.boat), barco.boat.traverse((o) => o.geometry?.dispose());
	barco = J.criarBarco(B.tipo), boiando.add(barco.boat), barco.lanche = ["coffee-mug", "galley-coffee", "galley-apple"].map((q) => barco.boat.getObjectByName(q)).filter(Boolean), barco.homem = barco.boat.getObjectByName("fisher-head").parent, barco.varaDele = barco.boat.getObjectByName("fisher-forearm").parent.children.find((o) => !o.isMesh && !o.name);
	lampiao = null;
	if (!qual) { // lampião de vidro pendurado no mastro, como no desenho de hoje
		lampiao = J.grupo(barco.boat); const g = J.grupo(lampiao);
		J.cilindro(g, 0x112337, 0, .3, 0, .018, .018, .14, 6), J.cilindro(g, 0xb3632d, 0, .2, 0, .06, .15, .1, 8), J.cilindro(g, 0xde8435, 0, -.16, 0, .13, .14, .05, 8), J.bola(g, 0xfff0b0, 0, .01, 0, .1, .15, .1, 10);
		for (let k = 0; k < 4; k++) J.cilindro(g, 0x311f2a, cos(k * PI / 2) * .115, .02, sin(k * PI / 2) * .115, .012, .012, .32, 5);
		J.pintar(g), lampiao.position.set(...B.luz);
	}
	barco.boat.scale.setScalar(B.tam), conves.scale.setScalar(ESCALA / B.tam); if (qual) barco.homem.scale.setScalar(1 / B.tam), arrumaConves(), arrumaPorta(); else barco.piso = null;
	barco.boat.traverse((o) => { if (o.isMesh) o.renderOrder = 5, o.frustumCulled = false, o.layers.enable(1); });
	escondeGuia(), U.uCasco.value.set(...B.casco), medeCasco();
	const b = document.getElementById("bBarco"); if (b) b.querySelector("span").textContent = B.nome;
}
// o boneco que vem no modelo do barco é só um guia invisível (veja tripula.js)
const escondeGuia = () => { barco.homem.visible = barco.varaDele.visible = false; for (const q of barco.lanche) q.visible = false; /* a caneca e a maçã do modelo saem: agora ele leva de casa (rotina.js) */ const a = barco.boat.getObjectByName("hold-hatch"); if (a) a.rotation.x = 0; }; // o alçapão fica fechado: ele agora está atrás do pescador // o jogo religa ele a cada quadro
// quando a vara vai para trás (lançamento, espera em pé), braços e vara abrem para o lado direito dele e passam longe do rosto e da aba.
// O jogo refaz a pose a cada quadro: soltaVara devolve a pose dele antes da conta, abreVara abre depois e leva a ponta (e a linha) junto
const ABRE = { junta: null, vara: null, q1: new J.Group().quaternion, q2: new J.Group().quaternion, antes: new J.Matrix4(), de: .95, ate: 1.5, gira: .46, tomba: .22, aba: .46 };
function soltaVara() { if (ABRE.junta) ABRE.junta.quaternion.copy(ABRE.q1), ABRE.vara.quaternion.copy(ABRE.q2), ABRE.junta = null; }
function abreVara(ponta) {
	const v = barco.varaDele, j = v.parent?.parent; if (!j || v.parent !== barco.boat.getObjectByName("fisher-forearm")?.parent) return; const w = suave(ABRE.de, ABRE.ate, j.rotation.z + v.rotation.z); if (w <= 0) return;
	ABRE.junta = j, ABRE.vara = v, ABRE.q1.copy(j.quaternion), ABRE.q2.copy(v.quaternion), v.updateWorldMatrix(true, false), ABRE.antes.copy(v.matrixWorld).invert();
	j.rotation.y -= ABRE.gira * w, j.rotation.x += ABRE.tomba * w, v.rotation.x += ABRE.aba * w, v.updateWorldMatrix(true, false), ponta.applyMatrix4(ABRE.antes).applyMatrix4(v.matrixWorld);
}
const cascoDele = () => { let m; barco.boat.traverse((o) => { if (o.isMesh && o.geometry.attributes.position.count > (m?.geometry.attributes.position.count || 7000)) m = o; }); return m; };
const noDesenho = (m, i, v) => v.fromBufferAttribute(m.geometry.attributes.position, i).applyMatrix4(m.matrixWorld).applyMatrix4(noDesenho.inv);
// Arruma a proa dos barcos de cabine. O barco cresceu, o pescador não: o banquinho volta para o tamanho dele e vai para perto da proa, para a linha e o peixe
// não passarem por cima do convés. Só mexe em peças que cabem inteiras na caixa pedida: assim nenhuma tábua é puxada junto
function arrumaConves() {
	const Q_ = B.bordo, m = cascoDele(), p = m.geometry.attributes.position, ix = m.geometry.index, n = p.count, v = V3(); barco.boat.updateMatrixWorld(true), noDesenho.inv = barco.boat.matrixWorld.clone().invert(); const volta_ = m.matrixWorld.clone().invert().multiply(barco.boat.matrixWorld);
	const pai = new Int32Array(n).map((_, i) => i), dono = (i) => { while (pai[i] !== i) i = pai[i] = pai[pai[i]]; return i; }; for (let t = 0; t < ix.count; t += 3) { const a = dono(ix.getX(t)); pai[dono(ix.getX(t + 1))] = a, pai[dono(ix.getX(t + 2))] = a; }
	const D = new Float32Array(n * 3), C = new Map(); for (let i = 0; i < n; i++) { noDesenho(m, i, v).toArray(D, i * 3); const d = dono(i); let c = C.get(d); if (!c) C.set(d, c = { i: [], c: [9, -9, 9, -9, 9, -9] }); c.i.push(i); for (let k_ = 0; k_ < 3; k_++) c.c[k_ * 2] = min(c.c[k_ * 2], D[i * 3 + k_]), c.c[k_ * 2 + 1] = max(c.c[k_ * 2 + 1], D[i * 3 + k_]); }
	const acha = (q) => [...C.values()].filter(({ c }) => c[0] >= q[0] && c[1] <= q[1] && c[2] >= q[2] && c[3] <= q[3] && c[4] >= q[4] && c[5] <= q[5]).flatMap((c) => c.i), poe_ = (L, f) => { for (const i of L) v.fromArray(D, i * 3), f(v), v.applyMatrix4(volta_), p.setXYZ(i, v.x, v.y, v.z); };
	const banco = acha([.98, 1.78, .97, 1.6, -.46, .46]), pecas = Q_.muda.map(([q, f, nome]) => [acha(q), f, q, nome]);
	poe_(acha([.53, .545, .9, 4, -1.2, 1.2]), (w) => w.x -= .05); // filetes da parede que atravessavam a frente da cabine do Farol voltam para dentro
	const moldura = acha([1.72, 2.63, .95, 1.08, .19, 1.15]), tampa = barco.boat.getObjectByName("hold-hatch").children[0].geometry.attributes.position; for (const L of [banco, moldura, ...pecas.map((q) => q[0])]) poe_(L, (w) => w.y -= 9); // mede o convés sem os móveis
	{ // o alçapão era reto num convés que sobe para a proa: uma ponta enterrava e a outra abria um vão. Ele passa a acompanhar o convés
		const h = medePiso(true), [a, b, c, d] = [[1.76, .24], [2.59, .24], [1.76, 1.1], [2.59, 1.1]].map((q) => h(...q)), rx = (b + d - a - c) / 1.66, rz = (c + d - a - b) / 1.72, meio = (a + b + c + d) / 4, sobe = (x, z) => meio + rx * (x - 2.175) + rz * (z - .67) - 1.02;
		poe_(moldura, (w) => w.y += sobe(w.x, w.z)); for (let i = 0; i < tampa.count; i++) tampa.setY(i, tampa.getY(i) + sobe(tampa.getX(i) + 2.175, tampa.getZ(i) + .254)); tampa.needsUpdate = true; }
	barco.piso = medePiso();
	const sx = Q_.banco[0], xc = sx - .19 / B.tam, alto = pisoDoBarco(sx, 0), assento = ASSENTO_BARCO / B.tam, l = 1.3 / B.tam; Q_.banco[1] = alto + assento, Q_.deque[1] = pisoDoBarco(Q_.deque[0], 0), Object.assign(barco.boat, { assento: Q_.banco[1] + .002, avante: xc });
	poe_(banco, (w) => { w.x = xc + (w.x - 1.38) * l, w.z *= l, w.y = alto + (w.y > 1.085 ? .085 + (w.y - 1.085) * (assento - .085) / .425 : w.y - 1); });
	for (const [L, f, q, nome] of pecas) { const c = V3((q[0] + q[1]) / 2, 1.23, (q[4] + q[5]) / 2), d = c.clone(); f(d); const sobe_ = pisoDoBarco(d.x, d.z) - pisoDoBarco(c.x, c.z); poe_(L, (w) => { f(w); if (nome || q[2] < 1.1) w.y += sobe_; }); if (nome) barco.boat[nome].add(d.sub(c)), barco.boat[nome].y += sobe_; }
	p.needsUpdate = true;
}
// As portas das duas cabines abrem para fora, com dobradiça do lado da popa. A do Farol era de correr e ficava pendurada longe da parede, sobrando para fora: agora encaixa no batente
function arrumaPorta() {
	const n = barco.boat.getObjectByName("cabin-door"), farol = qual === 1, abre_ = farol ? 2.65 : 2; if (farol) { for (const o of n.children) o.position.x += .7; n.position.x = -.95, n.position.z = .612; }
	// o lado de dentro também ganha maçaneta e janela, porque agora aparece com a porta aberta
	for (const o of [...n.children]) if (o.isMesh) { const g = o.geometry.clone(), a = g.attributes, ix = g.index; for (let i = 0; i < a.position.count; i++) a.position.setZ(i, -a.position.getZ(i)), a.normal.setZ(i, -a.normal.getZ(i)); for (let i = 0; i < ix.count; i += 3) { const b = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)), ix.setX(i + 2, b); } const e = new o.constructor(g, o.material); e.position.copy(o.position), n.add(e); }
	n.mmHinge = (w) => { n.rotation.y = -abre_ * w; };
}
// altura do convés em cada ponto, tirada do desenho, para os pés dele pisarem na tábua
function medePiso(semTampa) {
	const x0 = -1.2, z0 = -1.6, c = .05, nx = 112, nz = 64, H = new Float32Array(nx * nz).fill(CONVES), v = V3(); barco.boat.updateMatrixWorld(true), noDesenho.inv = barco.boat.matrixWorld.clone().invert();
	for (const m of [cascoDele(), semTampa ? null : barco.boat.getObjectByName("hold-hatch").children[0]]) { if (!m) continue; const ix = m.geometry.index, V = new Float32Array(m.geometry.attributes.position.count * 3); for (let i = 0; i < V.length / 3; i++) noDesenho(m, i, v).toArray(V, i * 3);
		for (let t = 0; t < ix.count; t += 3) { const [a, b, d] = [0, 1, 2].map((q) => ix.getX(t + q) * 3), alto = max(V[a + 1], V[b + 1], V[d + 1]); if (alto > 1.215 || alto < CONVES) continue; const ax = V[a], az = V[a + 2], bx = V[b] - ax, bz = V[b + 2] - az, dx = V[d] - ax, dz = V[d + 2] - az, k_ = bx * dz - dx * bz; if (abs(k_) < 1e-7) continue;
			const lim = (q, o, n) => [max(0, Math.ceil((min(V[a + q], V[b + q], V[d + q]) - o) / c)), min(n - 1, floor((max(V[a + q], V[b + q], V[d + q]) - o) / c))], [i0, i1] = lim(0, x0, nx), [j0, j1] = lim(2, z0, nz);
			for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const x = x0 + i * c - ax, z = z0 + j * c - az, u = (x * dz - dx * z) / k_, w = (bx * z - x * bz) / k_; if (u < 0 || w < 0 || u + w > 1) continue; const y = V[a + 1] + (V[b + 1] - V[a + 1]) * u + (V[d + 1] - V[a + 1]) * w; if (y > H[i * nz + j]) H[i * nz + j] = y; } } }
	return (x, z) => { const u = min(nx - 1.01, max(0, (x - x0) / c)), w = min(nz - 1.01, max(0, (z - z0) / c)), i = floor(u), j = floor(w), a = u - i, b = w - j; return entre(entre(H[i * nz + j], H[(i + 1) * nz + j], a), entre(H[i * nz + j + 1], H[(i + 1) * nz + j + 1], a), b); };
}
const pisoDoBarco = (x, z) => barco.piso ? barco.piso(x, z) : B.bordo.deque[1]; // medidas do desenho
// meia largura do casco por comprimento e altura, tirada do desenho: a água usa para não aparecer dentro do barco
function medeCasco() {
	const nx = 96, ny = 22, W = Array.from({ length: nx * ny }, () => []), M = V3(), inv = new J.Matrix4(); let m; barco.boat.updateMatrixWorld(true); barco.boat.traverse((o) => { if (o.isMesh && o.geometry.attributes.position.count > (m?.geometry.attributes.position.count || 7000)) m = o; });
	inv.copy(barco.boat.matrixWorld).invert().multiply(m.matrixWorld); const p = m.geometry.attributes.position, ix = m.geometry.index, V = new Float32Array(p.count * 3), X = (i) => (i + .5) / nx * 12 - 7, Y = (j) => (j + .5) / ny * 1.75 - .5; for (let i = 0; i < p.count; i++) M.fromBufferAttribute(p, i).applyMatrix4(inv).toArray(V, i * 3);
	for (let t = 0, q = ix ? ix.count : p.count; t < q; t += 3) {
		const [a, b, c] = [0, 1, 2].map((k_) => (ix ? ix.getX(t + k_) : t + k_) * 3), ax = V[a], ay = V[a + 1], bx = V[b], by = V[b + 1], cx = V[c], cy = V[c + 1], d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (abs(d) < 1e-9 || max(V[a + 2], V[b + 2], V[c + 2]) < .02) continue;
		const i0 = max(0, Math.ceil((min(ax, bx, cx) + 7) / 12 * nx - .5)), i1 = min(nx - 1, floor((max(ax, bx, cx) + 7) / 12 * nx - .5)), j0 = max(0, Math.ceil((min(ay, by, cy) + .5) / 1.75 * ny - .5)), j1 = min(ny - 1, floor((max(ay, by, cy) + .5) / 1.75 * ny - .5));
		for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const x = X(i), y = Y(j), u = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / d, v = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / d; if (u < -1e-6 || v < -1e-6 || u + v > 1.000001) continue; const z = V[a + 2] + (V[b + 2] - V[a + 2]) * u + (V[c + 2] - V[a + 2]) * v; if (z > .02) W[i * ny + j].push(z); }
	}
	const tl = document.createElement("canvas"); tl.width = nx, tl.height = ny; const cx_ = tl.getContext("2d"), im = cx_.createImageData(nx, ny); for (let i = 0; i < nx; i++) { let w = 0; for (let j = 0; j < ny; j++) { const L = W[i * ny + j]; if (L.length) { if (!w) w = Y(j) < .5 ? min(...L) : 0; else { let bom = w, md = .13; for (const z of L) { const e = abs(z - w - .012); if (e < md) md = e, bom = z; } w = bom; } } im.data[(j * nx + i) * 4] = w * 127.5, im.data[(j * nx + i) * 4 + 3] = 255; } }
	U.uDentro.value?.dispose(); cx_.putImageData(im, 0, 0); const T = new J.Texture(tl); T.generateMipmaps = false, T.minFilter = T.magFilter = 1006, T.flipY = false, T.needsUpdate = true, U.uDentro.value = T;
}
function flutua(dt) {
	const [L] = B.meia, l = L * .72, w = B.meia[1] * .75, g = bordo.g, ca = cos(g), sa = sin(g), ox = bordo.x, oz = bordo.z, vel = viagem.vel + bordo.vel;
	const h = (x, z) => altura(ox + ca * x + sa * z, oz - sa * x + ca * z);
	const f = h(l, 0), a = h(-l, 0), e = h(0, w), d = h(0, -w), m = h(0, 0);
	const alvo = [.24 * (f + a) + .3 * m + .11 * (e + d) + .1 * vel, (f - a) / (2 * l) * (1 - .35 * vel) + .062 * vel, (d - e) / (2 * w) * .8 - .2 * limita(leme.w, .8) * vel];
	for (let i = max(1, min(8, Math.ceil(dt * 120))), s = dt / i; i--;) {
		fisica.vy += ((alvo[0] - fisica.y) * 52 - fisica.vy * 9) * s, fisica.y += fisica.vy * s;
		fisica.vp += ((alvo[1] - fisica.pitch) * 38 - fisica.vp * 7.5) * s, fisica.pitch += fisica.vp * s;
		fisica.vr += ((alvo[2] - fisica.roll) * 30 - fisica.vr * 6) * s, fisica.roll += fisica.vr * s;
	}
}

// linha de pesca e boia (debaixo da água nada aparece)
const faixa = (N, cor, larg, ordem, extra) => {
	const g = new J.BufferGeometry(), id = []; g.setAttribute("position", new J.Float32BufferAttribute(new Float32Array(N * 6), 3));
	for (let i = 1; i < N; i++) id.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1);
	g.setIndex(id);
	const m = poe(g, material(`void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `void main(){ gl_FragColor=vec4(${hex(cor)},${extra?.a || "1."});${FIM}}`, extra?.m), ordem);
	const p = new J.Vector3(), q = new J.Vector3(), d = new J.Vector3(), v = new J.Vector3();
	return (curva) => {
		const a = g.attributes.position;
		for (let i = 0; i < N; i++) {
			curva(i / (N - 1), p), curva(min(1, i / (N - 1) + .01), q), i === N - 1 && (q.copy(p), curva(.99, d), q.add(p).sub(d));
			d.subVectors(q, p), v.subVectors(camera.position, p);
			const esp = larg * max(.4, v.length() / 24); d.cross(v).normalize().multiplyScalar(esp);
			a.setXYZ(i * 2, p.x + d.x, p.y + d.y, p.z + d.z), a.setXYZ(i * 2 + 1, p.x - d.x, p.y - d.y, p.z - d.z);
		}
		a.needsUpdate = true;
	};
};
const linhaAr = faixa(28, "#e9f4ea", .0085, 6);
const boia = J.grupo(); cena.add(boia);
{
	const g = J.grupo(boia);
	J.bola(g, 0xffbf49, 0, .1, 0, .118, .1, .118), J.bola(g, 0xe8401f, 0, .055, 0, .13, .125, .13, 20), J.bola(g, 0xfffbe6, 0, -.03, 0, .127, .12, .127, 20);
	J.cilindro(g, 0x06293a, 0, .2, 0, .014, .014, .16, 8), J.bola(g, 0xfd4b18, 0, .3, 0, .045, .06, .045);
	J.pintar(g), g.children[0].renderOrder = 6, g.children[0].layers.enable(1);
}

