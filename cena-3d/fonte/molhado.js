// ======================================================== molhar e secar: roupa, bota, pegadas e respingo nos pés
// Regras: na chuva a roupa molha de cima para baixo e só seca depois que ela passa (mais rápido com sol). Embaixo de telhado, guarda-sol ou árvore ele não molha.
// Na beira do mar a bota molha até onde a água chegou; saindo, deixa pegada molhada por alguns segundos. A onda seguinte apaga as pegadas.
const molha = { roupa: 0, bota: 0, linha: 0, t: 0, agua: [-9, -9], anel: 0 };
const uRoupa = { value: 0 }, uBota = { value: V3() }; // bota: quanto está molhada, até que altura
const TEMPO = { molhar: 7, secar: 24, bota: 16, pegada: 9, marca: 24 };

// a pele do pescador é a do barco mais a água. base = altura da peça a partir da sola; peso = quanto o pano escurece
function peleMolhada(base, peso = 1) {
	const m = J.pele.material.clone(), f = J.pele.material.fragmentShader, corte = f.lastIndexOf("void main(){"), antes = f.slice(0, corte), corpo = f.slice(corte + 12).replaceAll("vCor", "cr");
	m.uniforms = { ...J.pele.material.uniforms, uRoupa, uBota, uDoChao: { value: V3(base, peso, 0) } };
	m.vertexShader = J.pele.material.vertexShader.replace("void main(){", "varying vec3 vL; void main(){ vL=position;");
	m.fragmentShader = antes + `varying vec3 vL; uniform float uRoupa; uniform vec3 uBota,uDoChao; void main(){ vec3 cr=vCor; float agua=uBota.x*smoothstep(.035,-.035,uDoChao.x+vL.y-uBota.y+(ruido(vL.xz*11.+vL.y*3.)-.5)*.09);
		float pano=ruido(vL.xy*5.+vL.z*3.7+uDoChao.x*3.)*.5+ruido(vL.zy*13.+vL.x*5.)*.2+(.5+.5*normalize(vN).y)*.3, chuva_=smoothstep(.95-uRoupa*1.2,1.13-uRoupa*1.2,pano)*min(1.,uRoupa*8.), mo=max(agua,chuva_*uDoChao.y); float rg=cr.r/max(cr.g,.001), gb=cr.g/max(cr.b,.001), pl=smoothstep(.22,.3,cr.r)*smoothstep(1.45,1.8,rg)*(1.-smoothstep(3.2,3.9,rg))*(1.-smoothstep(2.6,3.4,gb)); cr=mix(cr,pow(cr,vec3(1.3))*.56,mo*(1.-.9*pl)); // pele molhada brilha, mas não muda de cor
		` + corpo.replace("c=nevoa(c,", "c+=mo*(pow(max(0.,dot(N,normalize(uLuz+V))),34.)*.2*so*(1.-uEscuro*.6)+uCeu[1]*(.015+.17*pow(1.-abs(dot(N,V)),3.)*max(0.,N.y*.6+.4))); c=nevoa(c,");
	return m;
}
const vesteMolhado = (o, base, peso) => { const p = peleMolhada(base, peso); o.traverse((q) => { if (q.isMesh) q.material = p; }); };
// pescador do barquinho aberto também se molha; nas cabines ele está protegido
function vesteDoBarco() { const c = !qual && barco.boat.getObjectByName("fisher-head"); if (c) vesteMolhado(c.parent, 9, 1), vesteMolhado(c, 9, .75); }

// ---------- a onda da praia, na mesma conta da placa de vídeo, para saber se a água chegou no pé
const fr = Math.fround, sorteJS = (x, y) => { x = fr(x * 123.34), y = fr(y * 456.21); x = fr(x - floor(x)), y = fr(y - floor(y)); const d = fr(x * fr(x + 45.32) + y * fr(y + 45.32)); x = fr(x + d), y = fr(y + d); const p = fr(x * y); return p - floor(p); };
const ruidoGL = (x, y) => { const i = floor(x), j = floor(y); let s = x - i, t = y - j; s = s * s * (3 - 2 * s), t = t * t * (3 - 2 * t); return entre(entre(sorteJS(i, j), sorteJS(i + 1, j), s), entre(sorteJS(i, j + 1), sorteJS(i + 1, j + 1), s), t); };
const filaJS = (x, y) => U.uOnda.value[0] + (ruidoGL(x * .022, y * .022) - .5) * 1.5 + .15 * sin(x * .09 + y * .07), tamOndaJS = (n_, x, y) => { n_ = roda(n_, 64); return entre(.5, 1, sorteJS(n_ * .37, 3)) * (.55 + .75 * ruidoGL(x * .04 + n_ * 5.3, y * .04 + n_ * 5.3)); };
// altura da água em cima do chão, em metros (negativa = seco)
function aguaEmCima(x, z, chao) {
	const R = aPe.regiao, T = aPe.mapa.terra, e = T.passo; if (!R.costa) return -9; const d = T.aguaEm(x, z); if (d > 4) return -9;
	const s = -d / max(.6, Math.hypot(T.aguaEm(x - e, z) - T.aguaEm(x + e, z), T.aguaEm(x, z - e) - T.aguaEm(x, z + e)) / (2 * e)) * ESCALA, fo = R.costa.abrigo(x, z), w = V3(x, 0, z).applyMatrix4(R.modelo.matrixWorld), mx = w.x + U.uVi.value.x, mz = w.z + U.uVi.value.z, ag = tempo.agitado, te = U.uHora.value.z;
	const H = (.18 + 1.05 * ag + .75 * te) * fo, sb = 3 + 7 * ag + 4.5 * te, F0 = filaJS(mx, mz), F = F0 + max(s, -3) / 12, n_ = floor(F), a = (F - n_) * 12, y = 12 - a, env = (s > sb ? entre(1, .5, (s - sb) / (RASO - sb)) : entre(.2, 1, max(0, s) / sb)) * suave(-2.5, 0, s);
	const n0 = floor(F0), tau = F0 - n0, r = (.12 + .27 * ag + .3 * te) * entre(.5, 1, fo) * (1 + (ruidoGL(mx * .28, mz * .28) - .5) * .7), lev = tamOndaJS(n0, mx, mz) * r * (tau < .28 ? sin(tau / .28 * 1.5708) : 1 - suave(.28, 1, tau)) * exp(-max(s, 0) / 6);
	return H * env * (tamOndaJS(n_, mx, mz) * exp(-a / entre(1.6, 2.5, ag)) + tamOndaJS(n_ + 1, mx, mz) * exp(-y * y / 2)) + lev + .02 - chao * ESCALA;
}

// ---------- pegadas: a marca do solado no chão, escura quando a bota está molhada
const PEGADAS = 96, pegadas = { i: 0, l: [], malha: null };
function peleInstancia(n_, campos, mat, ordem) { // n_ quadradinhos com dados que mudam
	const g = new J.BufferGeometry(), b = quadrado.attributes, o = {}; g.setAttribute("position", b.position), g.setAttribute("uv", b.uv), g.setIndex(quadrado.index);
	for (const k_ of campos) { const t = new Atributo(new Float32Array(n_ * 4).fill(-99), 4); t.isInstancedBufferAttribute = true, t.meshPerAttribute = 1, t.setUsage?.(35048), g.setAttribute(k_, t), o[k_] = t; }
	g.isInstancedBufferGeometry = true, g.instanceCount = n_; const m = poe(g, mat, ordem); m.dados = o; m.visible = false; return m;
}
pegadas.malha = peleInstancia(PEGADAS, ["aOnde", "aComo", "aChao"], material(`attribute vec4 aOnde,aComo,aChao; varying vec2 vU; varying vec4 vC; varying float vL; void main(){ // aOnde: lugar e giro; aComo: nascimento, molhada, vida, pé; aChao: inclinação e se é areia
	float id=uT-aComo.x, s=sin(aOnde.w), c=cos(aOnde.w); vec2 q=uv*vec2(.27,.42), d=(vec2(c,-s)*q.x+vec2(s,c)*q.y)/${ESCALA.toFixed(2)}; vec3 p=aOnde.xyz+vec3(d.x,.012-(aChao.x*d.x+aChao.y*d.y)/aChao.z,d.y); vec4 w=modelMatrix*vec4(p,1.);
	vU=q*vec2(aComo.w,1.); float dist=length(w.xyz-uCam); vL=dist; vC=vec4(aComo.y*(1.-smoothstep(${n(TEMPO.pegada * .35)},${n(TEMPO.pegada)},id)),aChao.w*(1.-smoothstep(aComo.z*.45,aComo.z,id)),id,smoothstep(60.,35.,dist)); gl_Position=id<0.||id>aComo.z||aChao.z<.1?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w; }`,
	`varying vec2 vU; varying vec4 vC; varying float vL; float oval(vec2 p,vec2 r){ float k=length(p/r); return (k-1.)*min(r.x,r.y); }
	void main(){ float g=(ruido(vU*26.+vC.z*0.)-.5)*.018, e=min(oval(vU-vec2(.012,.085),vec2(.145,.215)),oval(vU-vec2(-.005,-.2),vec2(.115,.125)))+g, w=.012+.0012*vL, den=1.-smoothstep(-w,w,e), sola=.5+.5*sin(vU.y*92.), halo=1.-smoothstep(-.01,.075,e);
	// areia afundada: fundo escuro, com a sombra da borda do lado da luz; molhada: tudo mais escuro, com a umidade em volta
	float bor=den*smoothstep(-.05,-.005,e); vec3 seca=mix(vec3(1.),mix(vec3(.8,.75,.68),vec3(.66,.59,.5),bor*.8+sola*den*.18*step(vL,16.)),den*vC.y), mol=mix(vec3(1.),vec3(.6,.53,.46),(den*.85+halo*.25)*vC.x);
	gl_FragColor=vec4(mix(vec3(1.),seca*mol,vC.w),1.); }`, { depthWrite: false, blending: 5, blendEquation: 100, blendSrc: 200, blendDst: 202, blendEquationAlpha: 100, blendSrcAlpha: 200, blendDstAlpha: 201, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 2.52);
function marcaPegada(i, x, z, t, funda) {
	const M = aPe.mapa, T = M.terra, piso = M.altoDoPiso(x, z) > T.chaoEm(x, z), pedra = M.sobreEm(x, z) > .02, b = T.aguaEm(x, z) - T.areia(x, z), areia = !piso && !pedra && b < -.15 ? 1 : 0, molhou = molha.bota * (.4 + .6 * molha.bota); if (funda > .05 || !areia && (molhou < .12 || !piso && !pedra && T.naTrilha(x, z) > .8)) return;
	const e = .12, nx = -(M.alturaEm(x + e, z) - M.alturaEm(x - e, z)) / (2 * e), nz = -(M.alturaEm(x, z + e) - M.alturaEm(x, z - e)) / (2 * e), D = pegadas.malha.dados, q = pegadas.i * 4, vida = areia ? TEMPO.marca * (1 - .5 * tempo.chuva) : TEMPO.pegada; if (pedra && Math.hypot(nx, nz) > .5) return;
	D.aOnde.array.set([x, M.alturaEm(x, z), z, aPe.giro + (i ? -.12 : .12)], q), D.aComo.array.set([t, molhou, vida, i ? -1 : 1], q), D.aChao.array.set([nx, nz, 1, areia], q); for (const k_ in D) D[k_].needsUpdate = true;
	pegadas.l[pegadas.i] = { x, z, y: M.alturaEm(x, z), t, vida, praia: b < 0 && T.aguaEm(x, z) < 4 }, pegadas.i = (pegadas.i + 1) % PEGADAS, pegadas.malha.visible = true;
}
function apagaPegadas(t) { let mudou = false; const A = pegadas.malha.dados.aComo; pegadas.l.forEach((p, i) => { if (!p || !p.praia || t - p.t > p.vida || (i + floor(t * 60)) % 4) return; if (aguaEmCima(p.x, p.z, p.y) > .015) { p.vida = min(p.vida, t - p.t + .7), p.praia = false, A.array[i * 4 + 2] = p.vida, A.array[i * 4 + 1] = 0, mudou = true; } }); if (mudou) A.needsUpdate = true; }

// ---------- respingo do pé na água
const CHAPINHAS = 28, chapinha = { i: 0, malha: peleInstancia(CHAPINHAS, ["aOnde", "aComo"], material(`attribute vec4 aOnde,aComo; varying vec2 vU; varying vec4 vA; void main(){ float f=(uT-aOnde.w)/aComo.y; vec4 w=modelMatrix*vec4(aOnde.xyz,1.); vec3 V=uCam-w.xyz; float d=length(V), T=aComo.x; vec4 q=viewMatrix*w; q.y+=T*.7; q.xy+=uv*T; q.z+=.12; vU=uv; vA=vec4(aComo.w,f,aComo.z,V.y/d); gl_Position=f<0.||f>1.?vec4(2.,2.,2.,1.):projectionMatrix*q; }`,
	`varying vec2 vU; varying vec4 vA; ${GLSL_PINGO} void main(){ float a=max(pingo(vU,vA.y,vA.z,vA.w,1.),pingo(vU*vec2(-1.1,1.15)+vec2(0.,.1),vA.y,vA.z+3.7,vA.w,.8)*vA.x)*min(1.,vA.x+.35); if(a<.01) discard; gl_FragColor=vec4(mix(${hex("#f6fff8")},${hex("#9cc4da")},uEscuro),a*.92);${FIM}}`, { depthWrite: false }), 6.85) };
function respinga(x, y, z, t, tam, forca) { const D = chapinha.malha.dados, q = chapinha.i * 4; D.aOnde.array.set([x, y, z, t], q), D.aComo.array.set([tam, .5 + .15 * forca, (chapinha.i * 7.3 + t) % 31, forca], q), D.aOnde.needsUpdate = D.aComo.needsUpdate = true, chapinha.i = (chapinha.i + 1) % CHAPINHAS, chapinha.malha.visible = true; }

// ---------- a cada quadro
function molhaTudo(t, dt, seco) {
	const m = U.uMolhado, c = tempo.chuva, a = aPe.ligado, abrigo = a ? aPe.mapa.cobertoEm(aPe.x, aPe.z) : qual ? 1 : 0, sol = (1 - .55 * tempo.noite) * (1 - .8 * tempo.temporal) * (1 - .5 * tempo.nevoa); molha.t = t;
	if (seco) { m.value = pedido.has("molhado") ? num("molhado") : c, uRoupa.value = molha.roupa = pedido.has("roupa") ? num("roupa") : abrigo ? 0 : c; return; }
	m.value = c > .1 ? min(1, m.value + dt * c / 9) : max(0, m.value - dt * (.4 + .6 * sol) / 36);
	molha.roupa = c > .08 && !abrigo ? min(1, molha.roupa + dt * c / TEMPO.molhar) : max(0, molha.roupa - dt * (c > .08 ? .15 : .35 + .65 * sol) / TEMPO.secar);
	if (c > .3 && !abrigo) molha.bota = max(molha.bota, molha.roupa * .7), molha.linha = max(molha.linha, .5 * molha.roupa); else molha.bota = max(0, molha.bota - dt / TEMPO.bota); if (molha.bota < .02) molha.linha = 0;
	if (a) apagaPegadas(t); uRoupa.value = molha.roupa, uBota.value.set(suave(0, .45, molha.bota), molha.linha, 0);
}
// um pé tocou o chão, ou está parado na água. pos = [x, z] de cada pé, nas medidas da ilha
function pisou(i, x, z, t, tocou) {
	if (bordo.piso) { molha.agua[i] = -9; return; }
	const y = aPe.mapa.alturaEm(x, z), f = aguaEmCima(x, z, y); molha.agua[i] = f;
	if (f > .025) { if (tocou) respinga(x, y + (f + .03) / ESCALA, z, t, .32 + .2 * aPe.corre + min(.15, f * .4), .5 + .5 * aPe.corre); molha.bota = 1, molha.linha = min(1.1, max(molha.linha, f + .06)); }
	else if (tocou) marcaPegada(i, x, z, t, f);
	if (!tocou && f > .04 && aPe.ritmo < .1 && t - molha.anel > 1.1) molha.anel = t, respinga(x, y + (f + .03) / ESCALA, z, t, .2, 0);
}
function comecaSeco() { pegadas.l = []; for (const m of [pegadas.malha, chapinha.malha]) { aPe.regiao.modelo.add(m), m.visible = false; for (const k_ in m.dados) m.dados[k_].array.fill(-99), m.dados[k_].needsUpdate = true; } }
