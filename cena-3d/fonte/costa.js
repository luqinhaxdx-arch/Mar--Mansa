// ======================================================== o mar chegando na ilha: água rasa, onda que quebra, sobe na areia e recua
// Vale para toda região feita com "terreno". Perto da areia o mar grande abre espaço (uCosta diz a distância até a areia) e quem aparece é esta faixa:
// a areia do fundo é a de verdade, a água só fica por cima. Tamanho, ritmo e espuma das ondas vêm do clima, então dá para ler o mar da praia.
const RASO = 24; // largura da faixa, em metros da cena
// uma onda na praia, em qualquer ponto. M = lugar no mar, s = metros até a areia (negativo = areia seca), fo = quanto o lugar é aberto (cais abriga)
const GLSL_COSTA = `
float praia(vec2 M,float s,float fo,out float lev,out float K,out float cara,out float tau,out vec2 R2){
	float ag=uAgitado, te=uHora.z, H=(.18+1.05*ag+.75*te)*fo, sb=3.+7.*ag+4.5*te, F0=fila(M), F=F0+max(s,-3.)/12., n=floor(F), x=(F-n)*12., y=12.-x, A=tamOnda(n,M), B=tamOnda(n+1.,M);
	float env=smoothstep(${RASO}.,13.,s)*(s>sb?mix(1.,.5,(s-sb)/(${RASO}.-sb)):mix(.2,1.,max(0.,s)/sb))*smoothstep(-2.5,0.,s), fr=exp(-y*y/2.);
	float q=smoothstep(sb+2.,sb-2.,s+(ruido(M*.3)-.5)*3.); // daqui para a areia ela já quebrou
	K=max(q*max(exp(-x/(1.1+3.2*ag+2.4*te))*(.6+.4*A),fr*.95)*mix(.78,1.,ag),(1.-q)*ag*exp(-x/.7)*.62*A)*smoothstep(${RASO}.,16.,s)*smoothstep(-2.,.5,s)*mix(.6,1.,fo);
	cara=env*B*exp(-y*y/5.);
	float n0=floor(F0), r=(.12+.27*ag+.3*te)*mix(.5,1.,fo)*(1.+(ruido(M*.28)-.5)*.7); tau=F0-n0; R2=vec2(tamOnda(n0,M),tamOnda(n0-1.,M))*r;
	lev=R2.x*(tau<.28?sin(tau/.28*1.5708):1.-smoothstep(.28,1.,tau))*exp(-max(s,0.)/6.);
	return H*env*(A*exp(-x/mix(1.6,2.5,ag))+B*fr); }
`;
const peleOnda = material(`attribute vec3 aPraia,aCosta; varying vec3 vP,vS,vC; varying vec2 vM; ${GLSL_COSTA}
	void main(){ vec4 p=modelMatrix*vec4(position,1.); vM=p.xz+uVi.xz; float lev,K,cara,tau; vec2 R2; float h=praia(vM,aPraia.x,aPraia.z,lev,K,cara,tau,R2), d=length(p.xz-uCam.xz), f=.02+.0004*d;
	 p.y=max(aPraia.y+f,h+lev+malha(p.xz)+f+.02); vec2 g=normalize((mat3(modelMatrix)*vec3(aCosta.x,0.,aCosta.y)).xz+1e-5); p.xz-=g*cara*h*.8; // a crista se debruça para a areia
	 vP=p.xyz; vS=aPraia; vC=vec3(aCosta.z,h,0.); gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_COSTA + `
	uniform sampler2D uReflexo; uniform vec3 uTela,uCorAgua; uniform float uForcaAgua,uTexto; varying vec3 vP,vS,vC; varying vec2 vM;
	void main(){ if(noCasco(vP)||noBote(vP)) discard; float dist=length(vP-uCam), s=vS.x, lev,K,cara,tau; vec2 M=vM, R2; float h=praia(M,s,vS.z,lev,K,cara,tau,R2), prof=h+lev-vS.y, L=uEscuro, ag=uAgitado, perto=smoothstep(170.,40.,dist);
		float r1=ruido(M*.9+vec2(uT*.09,-uT*.05)), r2=ruido(M*2.4-vec2(uT*.06,0.)), renda=mix(r1*.6+r2*.4,(1.-abs(r1*2.-1.))*.55+(1.-abs(r2*2.-1.))*.45,.55); if(perto>0.) renda+=(ruido(M*7.)-.5)*.2*perto;
		// água: quase transparente na beirada, turquesa no raso, e some dentro do mar grande
		vec3 c=mix(${hex("#a9eedb")},${hex("#45c9bf")},smoothstep(0.,.8,prof)); c=mix(c,${hex("#12989b")},smoothstep(3.,20.,s)*.75); c=mix(c,uCorAgua*1.4,uForcaAgua*.5); c=mix(c,${hex("#86b7a2")},.22*ag*smoothstep(15.,2.,s));
		c=mix(c,${hex("#0d7f8a")},clamp(cara*(.3+.85*ag),0.,.88)); c+=${hex("#5fd8c0")}*.5*smoothstep(.12,1.,h)*(1.-cara); // frente da onda funda, topo aceso
		c*=.93+.16*r1; c=mix(c,mix(${hex("#c98f9a")},uCorBruma,.4),uHora.y*(1.-L)*.52); c=mix(c,${hex("#1b5674")}*(.75+.5*smoothstep(.1,.9,h)),L*.86);
		vec3 V=(uCam-vP)/dist; float ras=pow(1.-clamp(V.y,0.,1.),4.);
		if(uTexto>.5){ vec4 rf=texture2D(uReflexo,gl_FragCoord.xy/uTela.xy+vec2(r1-.5,r2*.6)*.02); c=mix(c,rf.rgb/max(rf.a,.001)*vec3(.7,.9,.92),rf.a*.3*smoothstep(.0,.3,prof)*(1.-.5*ag)); }
		c=mix(c,uCeu[1],ras*.22*(1.-.4*L));
		float agua=smoothstep(-.004,.02+.0002*dist,prof), a=max(.16,1.-exp(-prof*2.7))*smoothstep(${RASO}.,7.,s); a=max(a,.92*smoothstep(.12,.45,h)*smoothstep(${RASO}.,17.,s));
		// espuma: a crista, a beirada que avança, a renda que fica para trás e o contorno de pedras e estacas
		float sobe=1.-smoothstep(.22,.42,tau); K=max(K,(1.-smoothstep(.0,.035+.05*ag+.0004*dist,prof))*mix(.5,1.,sobe)*.95); K=max(K,(.3+.34*ag)*(1.-tau)*smoothstep(5.,0.,s));
		K=max(K,smoothstep(1.+1.3*ag,.05,vC.x)*(.6+.25*sin(uT*1.4+M.x*.6)+.3*ag));
		float w=.1+.0016*dist, es=smoothstep(.96-K,.96-K+w,renda); vec3 br=mix(${hex("#fbfff6")},${hex("#86aeca")},L*.82); br=mix(br,uCorBruma,uHora.y*.3)*(.9+.12*renda); c=mix(c,br,es); a=max(a,es*.96);
		// areia molhada que a onda deixou
		float mol=max(smoothstep(-.015,.02,R2.x-vS.y)*step(.28,tau)*(1.-.45*tau),smoothstep(-.015,.02,R2.y-vS.y)*.55*(1.-tau)); vec3 cm=mix(${hex("#a87f52")},uCeu[1],.12+.3*ras)*mix(1.,.2,L);
		c=mix(cm,c,agua); a=mix(mol*.5,a,agua); { vec4 vg=vagaLuz(vP); c=mix(c,vg.rgb,vg.a); a=max(a,vg.a); } if(a<.012) discard;
		c=mix(c,uCorBruma,(1.-exp(-max(0.,dist-90.)/900.))*.8); c=nevoa(c,dist,0.); gl_FragColor=vec4(c,a);${FIM}}`, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });

// abrigo(x, z) = 0 a 1, quanto a onda chega; obstaculos = [x, z, raio] de pedras e estacas, em medidas da peça
function poeCosta(R, G, terrenos, { escala, abrigo, obstaculos }) {
	const faz = (t, fator) => {
		const [X0, X1, Z0, Z1] = t.caixa, e = t.passo / fator, nx = floor((X1 - X0) / e), nz = floor((Z1 - Z0) / e), novo = new Int32Array((nx + 1) * (nz + 1)).fill(-1), P = [], A = [], C = [], I = []; let n = 0;
		const serve = new Uint8Array(novo.length); for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = X0 + i * e, z = Z0 + j * e, d = t.aguaEm(x, z); serve[i * (nz + 1) + j] = d < 7 && d > -RASO * 1.7 / escala && t.chaoEm(x, z) < .78 ? 1 : 0; }
		const perto_ = obstaculos.filter(([x, z]) => x > X0 && x < X1 && z > Z0 && z < Z1), pega = (i, j) => { const k = i * (nz + 1) + j; if (novo[k] >= 0) return novo[k]; const x = X0 + i * e, z = Z0 + j * e, q = t.passo; let gx = t.aguaEm(x - q, z) - t.aguaEm(x + q, z), gz = t.aguaEm(x, z - q) - t.aguaEm(x, z + q); const l = Math.hypot(gx, gz) || 1; let pd = 9; for (const [a, b, c] of perto_) pd = min(pd, Math.hypot(x - a, z - b) - c);
			P.push(x, 0, z), A.push(-t.aguaEm(x, z) / max(.6, l / (2 * q)) * escala, t.chaoEm(x, z) * escala, abrigo(x, z)), C.push(gx / l, gz / l, pd * escala); return novo[k] = n++; };
		for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const k = i * (nz + 1) + j; if (!(serve[k] || serve[k + 1] || serve[k + nz + 1] || serve[k + nz + 2])) continue; const a = pega(i, j), b = pega(i + 1, j), c = pega(i + 1, j + 1), d = pega(i, j + 1); (floor(i / fator) + floor(j / fator)) % 2 ? I.push(a, c, b, a, d, c) : I.push(a, d, b, b, d, c); }
		const g = new J.BufferGeometry(); g.setIndex(new Atributo(new Uint32Array(I), 1)); for (const [k, v] of [["position", P], ["aPraia", A], ["aCosta", C]]) g.setAttribute(k, new Atributo(new Float32Array(v), 3));
		const m = poe(g, peleOnda, 2.55, G); m.frustumCulled = true; return m;
	};
	R.costa = { abrigo, simples: terrenos.map((t) => faz(t, 1)), fina: terrenos.map((t) => faz(t, 2)) };
	// onde a onda quebra saem respingos: um ponto a cada passo da beirada, com a direção do mar guardada no "raio"
	R.costa.beirada = []; for (const m of R.costa.simples) { const p = m.geometry.attributes.position.array, a = m.geometry.attributes.aPraia.array, c = m.geometry.attributes.aCosta.array, l = []; for (let k = 0; k < p.length; k += 3) if (abs(a[k]) < 1.2 && a[k + 2] > .7 && l.every(([x, z]) => Math.hypot(x - p[k], z - p[k + 2]) > 3.4)) l.push([p[k], p[k + 2], c[k], c[k + 1]]); R.costa.beirada.push(...l); }
	// distância até a areia num desenho pequeno, para o mar grande saber onde abrir espaço e onde acalmar. vermelho = metros / 60; verde = ainda há chão desenhado embaixo
	const x0 = -140, x1 = 150, z0 = -160, z1 = -30, w = 290, h = 130, tela_ = document.createElement("canvas"); tela_.width = w, tela_.height = h; const cx = tela_.getContext("2d"), im = cx.createImageData(w, h);
	for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + (i + .5) / w * (x1 - x0), z = z0 + (j + .5) / h * (z1 - z0), q = (j * w + i) * 4; let d = -99, l = 1; for (const t of terrenos) { const v = t.D(x, z); if (v > d) d = v, l = Math.hypot(t.D(x + .7, z) - t.D(x - .7, z), t.D(x, z + .7) - t.D(x, z - .7)) / 1.4; } im.data[q] = 255 * min(1, max(0, -d / max(.6, l) * escala / 60)), im.data[q + 1] = 255 * min(1, max(0, (d + 5) / 5)), im.data[q + 3] = 255; }
	cx.putImageData(im, 0, 0); const tx = new J.Texture(tela_); tx.generateMipmaps = false, tx.minFilter = tx.magFilter = 1006, tx.flipY = false, tx.needsUpdate = true;
	R.costa.mapa = tx, R.costa.quadro = new J.Matrix4().set(1 / (x1 - x0), 0, 0, -x0 / (x1 - x0), 0, 1, 0, 0, 0, 0, 1 / (z1 - z0), -z0 / (z1 - z0), 0, 0, 0, 1), costas.push(R);
}
const costas = [], RITMO = () => entre(6.6, 5, tempo.agitado) - .7 * tempo.temporal; // segundos entre uma onda e outra
function mexeCosta(t, dt, seco) {
	const o = U.uOnda.value; o[3] = RITMO(); o[0] = pedido.has("onda") ? +pedido.get("onda") : seco ? roda(t / o[3], 64) : roda(o[0] + dt / o[3], 64);
	let on = 0; for (const R of costas) { const perto_ = aPe.regiao === R && (aPe.ligado || bordo.perto), fina = Q.nivel !== "leve" && perto_; // do barco, a malha simples dá o mesmo desenho
		 for (const m of R.costa.fina) m.visible = fina; for (const m of R.costa.simples) m.visible = !fina; if (R.longe || !R.grupo.visible || R !== regiaoAgora) continue; // o mar abre espaço para a ilha mais perto
		R.modelo.updateWorldMatrix(true, false), U.uCosta.value = R.costa.mapa, U.uMCosta.value.copy(R.modelo.matrixWorld).invert().premultiply(R.costa.quadro), on = perto_ ? 2 : 1; if (R.bote) U.uMBote.value.copy(R.modelo.matrixWorld).multiply(R.bote).invert();
		if (on === 2) U.uCentro.value.set(R.costa.olho[0], 0, R.costa.olho[1]).applyMatrix4(R.modelo.matrixWorld), U.uCentro.value.y = 90; }
	if (on < 2) U.uCentro.value.set(0, 0, 0); U.uCostaOn.value = on;
}
