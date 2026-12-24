// ======================================================== chuva que bate nas coisas
// A cena é olhada de cima, na mesma direção em que a chuva cai: cada ponto do mapa guarda a altura da primeira coisa que a gota encontra.
// Com isso a gota para no telhado, no guarda-sol, na copa, no chão e no pescador, e o que está coberto continua seco. Vale para qualquer ilha com R.chaoAPe.
// São dois mapas: o da ilha, feito uma vez, e um pequeno do que se mexe (barco e pescador), refeito a cada quadro enquanto chove.
const VENTO_CHUVA = [-7, -24, 1.5]; // para onde a chuva cai, em metros por segundo
const INCLINA = [VENTO_CHUVA[0] / VENTO_CHUVA[1], VENTO_CHUVA[2] / VENTO_CHUVA[1]], TETO_Y = [-2, 26];
Object.assign(U, { uTeto: { value: null }, uTetoVivo: { value: null }, uMTeto: { value: new J.Matrix4() }, uMTetoVivo: { value: new J.Matrix4() }, uTetoOn: { value: V3() }, uTetoY: { value: V3(0, 1, 0) }, uFoco: { value: V3() }, uMolhado: { value: 0 } });
const GLSL_TETO = `
uniform sampler2D uTeto,uTetoVivo; uniform mat4 uMTeto,uMTetoVivo; uniform vec3 uTetoOn,uTetoY; uniform float uMolhado;
const vec2 INCLINA=vec2(${INCLINA.map((v) => v.toFixed(5)).join()});
// altura da primeira coisa que a gota que passa por p encontra (-50 = nada)
float tetoFixo(vec3 p){ if(uTetoOn.x<.5) return -50.; vec2 s=(uMTeto*vec4(p,1.)).xy; if(abs(s.x-.5)>.499||abs(s.y-.5)>.499) return -50.; float z=textureLod(uTeto,s,0.).x; return z>.998?-50.:uTetoOn.y-z*uTetoOn.z; }
float tetoVivo(vec3 p){ if(uTetoY.z<.5) return -50.; vec2 s=(uMTetoVivo*vec4(p,1.)).xy; if(abs(s.x-.5)>.499||abs(s.y-.5)>.499) return -50.; float z=textureLod(uTetoVivo,s,0.).x; return z>.998?-50.:uTetoY.x-z*uTetoY.y; }
// quanto este ponto está molhado: só o que pega chuva
float molhado(vec3 P,vec3 N){ if(uMolhado<.01) return 0.; return uMolhado*(1.-smoothstep(.3,.75,tetoFixo(P+N*.12)-P.y)); }
vec3 encharca(vec3 c,float w){ return mix(c,pow(c,vec3(1.22))*.7,w); }
`;
const teto = { alvo: null, vivo: null, feito: "", cam: new J.OrthographicCamera(-1, 1, 1, -1, -1, 1), clip: new J.Matrix4() };
// projeção inclinada como a chuva: x, z e alturas do quadro viram a imagem
const olhaDeCima = (m, x, z, l, a, y0, y1, [ix, iz]) => m.set(1 / l, -ix / l, 0, -x / l, 0, -iz / a, 1 / a, -z / a, 0, -2 / (y1 - y0), 0, 1 + 2 * y0 / (y1 - y0), 0, 0, 0, 1);
function mapeiaChuva() {
	const R = regiaoAgora, C = R.chaoAPe, tem = C && !R.longe && R.grupo.visible; U.uTetoOn.value.x = 0, U.uTetoY.value.z = 0;
	if (tempo.chuva < .02 && U.uMolhado.value < .01) return;
	const pinta = (alvo_, camada) => { const k = teto.cam; k.layers.set(camada), camada === 5 && k.layers.enable(6), k.projectionMatrix.copy(teto.clip), k.projectionMatrixInverse.copy(teto.clip).invert(), motor.setClearColor(0xffffff, 1), motor.setRenderTarget(alvo_), motor.clear(), motor.render(cena, k); };
	if (tem) {
		const [x0, x1, z0, z1] = C.caixa, W = R.modelo.matrixWorld, inv = W.clone().invert(), o = V3(0, 0, 0).applyMatrix4(inv), v = V3(...VENTO_CHUVA).applyMatrix4(inv).sub(o), chave = R.id + Q.arvores + aPe.ligado;
		olhaDeCima(teto.clip, (x0 + x1) / 2, (z0 + z1) / 2, (x1 - x0) / 2 + 3, (z1 - z0) / 2 + 3, ...TETO_Y, [v.x / v.y, v.z / v.y]), teto.clip.multiply(inv);
		if (teto.feito !== chave) {
			if (!teto.alvo) teto.alvo = new J.WebGLRenderTarget(2048, 1304, { type: 1016, format: 1030, minFilter: 1006, magFilter: 1006, generateMipmaps: false });
			U.uTeto.value = null, U.uPasso.value = 1, pinta(teto.alvo, 5), U.uPasso.value = 0, teto.feito = chave;
		}
		U.uTeto.value = teto.alvo.texture, U.uMTeto.value.copy(teto.clip).premultiply(VIES), U.uTetoOn.value.set(1, TETO_Y[1] * ESCALA, (TETO_Y[1] - TETO_Y[0]) * ESCALA);
	}
	const F = U.uFoco.value; aPe.ligado ? F.copy(U.uDono.value) : F.set(B.centro + bordo.x, 1.2, bordo.z); if (tempo.chuva < .02) return;
	const l = aPe.ligado ? 3 : B.meia[0] + 1.6, alto_ = max(9, 6.2 * B.tam); teto.vivo ??= new J.WebGLRenderTarget(256, 256, { type: 1015, minFilter: 1003, magFilter: 1003, generateMipmaps: false });
	olhaDeCima(teto.clip, F.x - INCLINA[0] * F.y, F.z - INCLINA[1] * F.y, l, l, F.y - 4, F.y + alto_, INCLINA), U.uTetoVivo.value = null;
	cena.overrideMaterial = matSombra, pinta(teto.vivo, 1), cena.overrideMaterial = null, U.uTetoVivo.value = teto.vivo.texture, U.uMTetoVivo.value.copy(teto.clip).premultiply(VIES), U.uTetoY.value.set(F.y + alto_, alto_ + 4, 1);
}

// ---------- o pingo quando bate: gotinhas que saltam e um anel que abre
const GLSL_PINGO = `
float pingo(vec2 u,float f,float seed,float inclina,float larga){ float a=0.; for(int i=0;i<5;i++){ float s=sorte(vec2(float(i)*1.7+.3,seed)), g=(float(i)+.2+.6*s)/5.*3.1416; vec2 p=vec2(cos(g)*(.45+.5*s)*larga*f,-.7+f*(1.5+1.5*s)*sin(g*.8+.3)-2.3*f*f); float r=.15*(1.-.55*f)*(.6+.7*s); a=max(a,1.-smoothstep(r*.55,r,length(u-p))); }
	vec2 q=vec2(u.x,(u.y+.7)/max(.24,inclina)); float an=(1.-f)*.75*(1.-smoothstep(.0,.1,abs(length(q)-.12-.8*f))); return max(a,an)*(1.-f*f); }
`;
const pingos = (() => {
	const p = [], a = [], id = [], r = J.sorteio(77), N = 1300;
	for (let i = 0; i < N; i++) { const s = [r(), r(), r(), i % 20 === 0 ? 1 : 0], v = i * 4; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(x, y, 0), a.push(...s); id.push(v, v + 1, v + 2, v, v + 2, v + 3); }
	const m = poe(geometria(p, id, { aGota: [a, 4] }), material(`attribute vec4 aGota; uniform vec3 uFoco; varying vec2 vU; varying vec4 vA; ${GLSL_TETO} void main(){
		float tt=uT*(1.7+.9*aGota.x)+aGota.y*17., n=mod(floor(tt),509.), f=fract(tt); vec2 e=vec2(sorte(vec2(n*.37+aGota.z,aGota.x*91.)),sorte(vec2(n*.73+3.,aGota.y*77.+aGota.z))), c=uFoco.xz-INCLINA*uFoco.y, b;
		float S=26.; if(aGota.w>.5) b=c+(e-.5)*(uAPeC>.5?2.2:9.); else b=c+mod(e*S-c,vec2(S))-S*.5; vec3 g=vec3(b.x,0.,b.y); float hf=tetoFixo(g), hv=tetoVivo(g), y=max(hf,hv), ok=aGota.w>.5?step(hf+.12,hv)*step(.15,hv):1.;
		// no mar aberto a água já tem os próprios anéis; na água rasa da praia os pingos são estes
		float na=0.; if(y<.12){ vec2 k=costa(g.xz); ok*=step(k.x,22.)*step(.5,uCostaOn); y=.14; na=1.; }
		vec3 P=vec3(b.x+INCLINA.x*y,y,b.y+INCLINA.y*y), V=uCam-P; float d=length(V), T=max((.13+.11*aGota.z)*(1.-.3*aGota.w),d*.007); vec4 q=viewMatrix*vec4(P,1.); q.y+=T*.7; q.xy+=position.xy*T; q.z+=.07;
		vU=position.xy; vA=vec4(ok*uChuva*smoothstep(34.,18.,d)*smoothstep(1.2,2.5,d),f,aGota.x*7.+n,V.y/d); gl_Position=vA.x<.01?vec4(2.,2.,2.,1.):projectionMatrix*q; }`.replace("uAPeC", "uAPe").replace("uniform vec3 uFoco;", "uniform vec3 uFoco; uniform float uAPe;"),
		`varying vec2 vU; varying vec4 vA; ${GLSL_PINGO} void main(){ float a=pingo(vU,vA.y,vA.z,vA.w,1.)*vA.x; if(a<.01) discard; gl_FragColor=vec4(mix(${hex("#f4fffc")},${hex("#a9cfe4")},uEscuro),a*.85);${FIM}}`, { depthWrite: false }), 6.9);
	m.total = N * 6; return m;
})();
function mexeChuva() { const v = tempo.chuva > .02; chuva.visible = pingos.visible = v; if (v) pingos.geometry.setDrawRange(0, Q.nivel === "leve" ? pingos.total * .5 : pingos.total), chuva.geometry.setDrawRange(0, Q.nivel === "leve" ? 1500 * 6 : Infinity); }
