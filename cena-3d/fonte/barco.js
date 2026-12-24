// ======================================================== barco e pescador (os modelos do jogo, com luz ao vivo)
const alvoTx = (l, a) => { const r = new J.WebGLRenderTarget(l, a); r.texture.generateMipmaps = false; return r; };
let sombra = alvoTx(1024, 1024), reflexo = alvoTx(8, 8); const matBarco = {};
sombra.texture.type = 1015, sombra.texture.minFilter = sombra.texture.magFilter = 1003;
U.uSombra.value = sombra.texture, U.uReflexo.value = reflexo.texture;
const camSombra = new J.OrthographicCamera(-6, 6, 6, -6, .1, 30);
camSombra.layers.set(1);
const VS_PELE = `uniform float uEspelho; varying vec3 vP,vN,vCor; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`;
J.pele.material = material(VS_PELE, `
	${GLSL_SOMBRA} uniform vec3 uLuz; uniform float uMolhado; uniform mat4 uCabeca; varying vec3 vP,vN,vCor;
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
		vec3 Lp=uLamp-vP; float dl=dot(Lp,Lp); c+=vCor*${hex("#ffb765")}*uForcaLamp*(.25+.75*max(0.,dot(N,normalize(Lp))))*2.6/(1.+dl*.62);
		c+=${hex("#b3cbff")}*uRaio.x*.12; float mb=uMolhado*.55*smoothstep(-.2,.7,N.y); c=mix(c,pow(max(c,0.),vec3(1.2))*.72,mb)+uCeu[1]*mb*.3*pow(1.-abs(dot(N,V)),3.); c=nevoa(c,length(uCam-vP),vP.y);
		gl_FragColor=vec4(clamp(c,0.,1.),1.);${FIM}}`, { vertexColors: true });
J.pele.material.uniforms = { ...U, uEspelho };
const matSombra = material(`varying float vZ; void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); vZ=gl_Position.z*.5+.5; }`,
	`varying float vZ; void main(){ gl_FragColor=vec4(vZ,0.,0.,1.); }`, { transparent: false });

const BARCOS = [
	{ nome: "Clássico", tipo: {}, casco: [.08, 2.17, .85], meia: [2.95, 1.12], centro: 0, linha: 5.74, olho: 1.35, luz: [-2.797, 2.035, -.42], bordo: { deque: [.72, .62, .05], banco: [.03, 1, .05], tam: 1, peso: 1 } },
	{ nome: "Farol", tipo: { cabin: true }, casco: [-.1, 3.35, 1.2], meia: [3.9, 1.6], centro: 0, linha: 7, olho: 1.9, luz: [.402, 4.3, -.64], bordo: { deque: [2.2, 1.15, 0], banco: [1.57, 1.5, .01], tam: 1, peso: .6 } },
	{ nome: "Chalana", tipo: { cabin: true, chalana: true }, casco: [-.9, 4.7, 1.35], meia: [6, 1.9], centro: -.9, linha: 7, olho: 1.9, luz: [.34, 2.78, .8], bordo: { deque: [2.2, 1.1, 0], banco: [1.57, 1.5, .01], tam: 1, peso: .4 } }
]; // bordo: onde ele pisa e senta (medidas do barco), o tamanho dele ali e quanto o barco sente o pulo
const boiando = J.grupo(); cena.add(boiando);
let barco, qual, B, lampiao;
const luzLamp = brilho("#ffb14e", "uForcaLamp"), halo = poe(quadrado, luzLamp, 6.2); halo.scale.setScalar(2.1);
const fisica = { y: 0, vy: 0, pitch: 0, vp: 0, roll: 0, vr: 0 };
function trocaBarco(i) {
	if (bordo.fase) return; pescaria.e = "livre";
	qual = i % BARCOS.length, B = BARCOS[qual];
	if (barco) boiando.remove(barco.boat), barco.boat.traverse((o) => o.geometry?.dispose());
	barco = J.criarBarco(B.tipo), boiando.add(barco.boat), criaRosto(barco.boat.getObjectByName("fisher-head")), barco.varaDele = barco.boat.getObjectByName("fisher-forearm").parent.children.find((o) => !o.isMesh && !o.name);
	lampiao = null;
	if (!qual) { // lampião de vidro pendurado no mastro, como no desenho de hoje
		lampiao = J.grupo(barco.boat); const g = J.grupo(lampiao);
		J.cilindro(g, 0x112337, 0, .3, 0, .018, .018, .14, 6), J.cilindro(g, 0xb3632d, 0, .2, 0, .06, .15, .1, 8), J.cilindro(g, 0xde8435, 0, -.16, 0, .13, .14, .05, 8), J.bola(g, 0xfff0b0, 0, .01, 0, .1, .15, .1, 10);
		for (let k = 0; k < 4; k++) J.cilindro(g, 0x311f2a, cos(k * PI / 2) * .115, .02, sin(k * PI / 2) * .115, .012, .012, .32, 5);
		J.pintar(g), lampiao.position.set(...B.luz);
	}
	barco.boat.traverse((o) => { if (o.isMesh) o.renderOrder = 5, o.frustumCulled = false, o.layers.enable(1); });
	if (!limpaCostura.nao) limpaCostura(); mesmoCorpo(), vesteDoBarco(), U.uCasco.value.set(...B.casco), medeCasco();
	const b = document.getElementById("bBarco"); if (b) b.querySelector("span").textContent = B.nome;
}
// no modelo do jogo ele senta com o pescoço encolhido e, nos barcos de cabine, é menor. Aqui tem sempre o corpo de quem anda na ilha: assim nada estica nem cresce quando ele sai do barco
const IGUALA = { sobe: .15, frente: .17 };
function mesmoCorpo() { const o = barco.boat.getObjectByName("fisher-head")?.parent; if (o && o.scale.x < .99) o.scale.setScalar(1), o.position.x += IGUALA.frente; } // um passo à frente, para o chapéu não encostar na cabine
function igualaCorpo() { const c = barco.boat.getObjectByName("fisher-head"); if (c) c.position.y += IGUALA.sobe; } // o jogo repõe a cabeça a cada quadro
// quando a vara vai para trás (lançamento, espera em pé), braços e vara abrem para o lado direito dele e passam longe do rosto e da aba.
// O jogo refaz a pose a cada quadro: soltaVara devolve a pose dele antes da conta, abreVara abre depois e leva a ponta (e a linha) junto
const ABRE = { junta: null, vara: null, q1: new J.Group().quaternion, q2: new J.Group().quaternion, antes: new J.Matrix4(), de: .95, ate: 1.5, gira: .46, tomba: .22, aba: .46 };
function soltaVara() { if (ABRE.junta) ABRE.junta.quaternion.copy(ABRE.q1), ABRE.vara.quaternion.copy(ABRE.q2), ABRE.junta = null; }
function abreVara(ponta) {
	const v = barco.varaDele, j = v.parent?.parent; if (!j || v.parent !== barco.boat.getObjectByName("fisher-forearm")?.parent) return; const w = suave(ABRE.de, ABRE.ate, j.rotation.z + v.rotation.z); if (w <= 0) return;
	ABRE.junta = j, ABRE.vara = v, ABRE.q1.copy(j.quaternion), ABRE.q2.copy(v.quaternion), v.updateWorldMatrix(true, false), ABRE.antes.copy(v.matrixWorld).invert();
	j.rotation.y -= ABRE.gira * w, j.rotation.x += ABRE.tomba * w, v.rotation.x += ABRE.aba * w, v.updateWorldMatrix(true, false), ponta.applyMatrix4(ABRE.antes).applyMatrix4(v.matrixWorld);
}
// no modelo do jogo a manga e a calça têm dois tons que se cruzam e a emenda saía rasgada: aqui viram um tom só, e a camisa entra na calça
function limpaCostura() {
	const s = barco.boat.getObjectByName("fisher-head"), o = s?.parent; if (!o) return; const tom = (c, i) => [Math.atan2(c.getY(i), c.getX(i)), Math.atan2(c.getZ(i), c.getX(i))], mesmo = (a, b) => abs(a[0] - b[0]) < .06 && abs(a[1] - b[1]) < .06, luz_ = (c, i) => Math.hypot(c.getX(i), c.getY(i), c.getZ(i)), pinta = (c, de, ate, m) => { const l = luz_(m, 0), q = [m.getX(0) / l, m.getY(0) / l, m.getZ(0) / l], L_ = luz_(c, de); for (let i = de; i < ate; i++) { const v = l * luz_(c, i) / L_; c.setXYZ(i, q[0] * v, q[1] * v, q[2] * v); } c.needsUpdate = true; };
	const br = o.getObjectByName("fisher-shoulder")?.children[0], an = o.getObjectByName("fisher-forearm")?.children[0]; if (br && an) { const c = an.geometry.attributes.color, base = br.geometry.attributes.color, manga = tom(c, 150); if (abs(manga[0] - tom(base, 0)[0]) < .3) { let n = 150; while (n < c.count && mesmo(tom(c, n), manga)) n++; if (n < 230) pinta(c, 150, n, base); } }
	const corpo_ = o.children.find((q) => q.isMesh); if (!corpo_) return; const { position: p, color: c } = corpo_.geometry.attributes, calca = tom(c, 0); for (const ini of [208, 774]) if (c.count > 2000 && !mesmo(tom(c, ini), calca) || c.count > 2000) { let n = ini; while (n < ini + 58 && c.getX(n) < c.getZ(n)) n++; pinta(c, ini, n, c); }
	const camisa = c.count > 2000 ? 1132 : 0; for (let i = camisa; i < min(camisa + 294, c.count); i++) /* no Farol e na Chalana as pernas são outra peça e a camisa vem primeiro */ if (c.getX(i) > c.getZ(i) * 4 && p.getY(i) < .5) { const f = entre(1, .86, suave(.5, .4, p.getY(i))); p.setX(i, p.getX(i) * f), p.setZ(i, p.getZ(i) * f); } p.needsUpdate = true;
}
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

