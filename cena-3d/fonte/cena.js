// Maré Mansa 3D · etapa 1: cena de teste (mar, barco, pescador e câmera em volta).
// Não lê nem grava nada no navegador: o save do jogo não é tocado.
import * as J from "../gerado/jogo-atual.js";

const { PI, sin, cos, sqrt, abs, max, min, exp, floor } = Math;
const pedido = new URLSearchParams(location.search);
const entre = (a, b, t) => a + (b - a) * t;
const suave = (a, b, x) => (x = min(1, max(0, (x - a) / (b - a))), x * x * (3 - 2 * x));

const tela = document.getElementById("mar");
const motor = new J.WebGLRenderer({ canvas: tela, antialias: true, stencil: true, powerPreference: "high-performance" });
const cena = new J.Scene();
const camera = new J.PerspectiveCamera(26, 1, .3, 4000);

// ======================================================== ondas (a mesma conta no JS e na placa de vídeo)
const ONDAS = [ // direção x, direção z, comprimento, altura
	[.96, .28, 10.5, .15], [.25, .97, 7.3, .095], [-.74, .67, 4.7, .05], [.71, -.7, 3.1, .028]
].map(([x, z, comp, alt], i) => ({ x, z, k: 2 * PI / comp, a: alt, w: sqrt(9.81 * 2 * PI / comp) * .42, f: i * 1.9 }));
function altura(x, z, t) {
	let h = 0;
	for (const o of ONDAS) { const s = sin((o.x * x + o.z * z) * o.k - o.w * t + o.f); h += o.a * (s + .22 * s * s - .11); }
	return h;
}
const n = (v) => v.toFixed(5);
const GLSL_BASE = `
precision highp float;
uniform float uT; uniform vec3 uCam; uniform vec3 uCorte; uniform vec3 uSol;
float altura(vec2 p){ float h=0., s;
${ONDAS.map((o) => `s=sin(dot(p,vec2(${n(o.x)},${n(o.z)}))*${n(o.k)}-${n(o.w)}*uT+${n(o.f)}); h+=${n(o.a)}*(s+.22*s*s-.11);`).join("\n")}
return h*(1.-smoothstep(60.,220.,length(p))); }
float sorte(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(sorte(i),sorte(i+vec2(1,0)),f.x),mix(sorte(i+vec2(0,1)),sorte(i+vec2(1,1)),f.x),f.y); }
vec3 hex(float r,float g,float b){ return pow(vec3(r,g,b)/255.,vec3(2.2)); }
`;
const hex = (s) => `hex(${[1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) + ".").join()})`;
const FIM = "\n#include <colorspace_fragment>\n";

const U = {
	uT: { value: 0 }, uCam: { value: new J.Vector3() }, uCorte: { value: new J.Vector3(0, 1, 2) }, // direção x, z e distância do corte
	uSol: { value: new J.Vector3() }, uLuz: { value: new J.Vector3(-.45, .86, .45).normalize() },
	uSombra: { value: null }, uMSombra: { value: new J.Matrix4() }, uReflexo: { value: null }, uTela: { value: new J.Vector3(1, 1, 1) },
	uBarco: { value: new J.Vector3(0, 0, 0) }, uCasco: { value: new J.Vector3(0, 2.4, .86) }, uBoia: { value: new J.Vector3() }
};
const FI_SOL = -8 * PI / 180, EL_SOL = 6.1 * PI / 180;
U.uSol.value.set(sin(FI_SOL) * cos(EL_SOL), sin(EL_SOL), -cos(FI_SOL) * cos(EL_SOL));
const material = (vertexShader, fragmentShader, extra = {}) =>
	new J.ShaderMaterial({ uniforms: U, vertexShader: GLSL_BASE + vertexShader, fragmentShader: GLSL_BASE + fragmentShader, transparent: true, side: 2, ...extra });
const poe = (geo, mat, ordem) => { const m = new J.Mesh(geo, mat); m.renderOrder = ordem; m.frustumCulled = false; cena.add(m); return m; };

// ======================================================== céu, com as cores do dia no Mar Aberto
const ceu = poe(new J.SphereGeometry(2500, 48, 32), material(
	`varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+uCam,1.); }`,
	`varying vec3 vD; void main(){ vec3 d=normalize(vD); float e=degrees(asin(clamp(d.y,-1.,1.)));
	 e+=(ruido(vec2(atan(d.x,-d.z)*9.,e*.9))-.5)*.5;
	 vec3 c=mix(${hex("#fff1c6")},${hex("#f7edc9")},smoothstep(0.,1.3,e));
	 c=mix(c,${hex("#b5dcd8")},smoothstep(1.,4.2,e)); c=mix(c,${hex("#65b9cb")},smoothstep(3.6,8.,e));
	 c=mix(c,${hex("#247f9e")},smoothstep(7.,17.,e)); c=mix(c,${hex("#155a80")},smoothstep(17.,60.,e));
	 float a=degrees(acos(clamp(dot(d,uSol),-1.,1.)));
	 c=mix(c,${hex("#ffda8c")},.5*exp(-a*a/70.)); c=mix(c,${hex("#fff0be")},.75*exp(-a*a/16.)); c=mix(c,${hex("#fffce4")},.6*exp(-a*a/4.));
	 c=mix(${hex("#fffef5")},c,smoothstep(1.02,1.07,a));
	 gl_FragColor=vec4(c,1.);${FIM}}`, { depthWrite: false, depthTest: false }), 0);

// ======================================================== horizonte: os desenhos do jogo numa volta de 360 graus
function horizonte() {
	const LARG = 16384, MEIO = LARG / 2, ALT = 1024, CHAO = 1000, TELA = LARG * 44.6 / 360, l = TELA / 1160;
	const desenha = (c) => {
		const casa = (fi) => MEIO + fi / 360 * LARG, telas = 8, passo = LARG / telas, r = J.sorteio(71);
		const i = 287 * l; // altura do céu na tela do jogo
		c.globalAlpha = 1;
		for (let s = 0; s < telas; s++) {
			const x0 = casa(0) - TELA / 2 + s * passo, g = s % 2 ? .12 : 0;
			const y = (f) => CHAO - i * (1 - f);
			c.globalAlpha = .8;
			J.nuvemRisco(c, x0 + TELA * (.27 + g), y(.3), -l * .8, .3), J.nuvemRisco(c, x0 + TELA * (.6 + g), y(.24), l * .8, -.2);
			J.nuvemRisco(c, x0 + TELA * .93, y(.5), l * .6, .12), J.nuvemRisco(c, x0 + TELA * .17, y(.56 - g), -l * .56, .15);
			for (let k = 0; k < 6; k++) c.globalAlpha = .86, J.nuvemFofa(c, x0 + TELA * r(), CHAO - i * (.08 + .05 * r()), l * (.25 + .5 * r()), r);
			c.globalAlpha = 1;
		}
		c.globalAlpha = 1;
		const veste = (w, cont, esc, cores) => { for (let s = 0; s < telas; s++) c.save(), c.translate(casa(0) - TELA / 2 + s * passo, 0), J.montanhas(c, w, CHAO, s * 2.7, cont + s % 3 * 2, esc, cores), c.restore(); };
		veste(TELA, 9, l * 1.82, ["#92bbbb", "#bfd1c4"]), veste(TELA, 13, l * 1.04, ["#6fa6ab", "#80b3b4"]);
		const v = c.createLinearGradient(0, CHAO - i * .26, 0, CHAO);
		v.addColorStop(0, "#fff6d800"), v.addColorStop(1, "#fff4d4a8"), c.fillStyle = v, c.fillRect(-LARG, CHAO - i * .26, LARG * 3, i * .27);
		// ilha à esquerda e farol à direita, como na tela de hoje; as outras em volta
		for (const [fi, tipo, esc] of [[-17.7, 0, .84], [17, 1, .77], [52, 2, .8], [88, 4, .75], [121, 3, .7], [152, 0, .62], [-158, 2, .85], [-121, 4, .62], [-86, 3, .78], [-52, 0, .55]])
			c.globalAlpha = .93, J.ilha(c, casa(fi), CHAO, l * esc, tipo, 24 + tipo * 137 + abs(fi) * 7 | 0, 0);
		c.globalAlpha = 1;
		for (const [fi, e] of [[10.6, .57], [7.4, .3], [70, .5], [139, .45], [-102, .55], [-138, .3], [-35, .38]]) J.veleiro(c, casa(fi), CHAO, l * e);
	};
	for (let k = 0; k < 2; k++) {
		const tl = document.createElement("canvas"); tl.width = MEIO, tl.height = ALT;
		const c = tl.getContext("2d");
		for (const volta of [-LARG, 0, LARG]) c.save(), c.translate(volta - k * MEIO, 0), desenha(c), c.restore();
		const tx = new J.Texture(tl);
		tx.colorSpace = "srgb", tx.anisotropy = 8, tx.generateMipmaps = true, tx.minFilter = 1008, tx.needsUpdate = true, tx.premultiplyAlpha = false;
		const R = 1500, h = ALT / (LARG / 360) * PI / 180 * R, baixo = -h * (ALT - CHAO) / ALT, p = [], uv = [], id = [];
		for (let i = 0; i <= 64; i++) {
			const a = (k + i / 64 - 1) * PI;
			for (const j of [0, 1]) p.push(sin(a) * R, baixo + j * h, -cos(a) * R), uv.push(i / 64 * (1 - 1 / MEIO) + .5 / MEIO, j);
			if (i) { const b = i * 2; id.push(b - 2, b, b - 1, b - 1, b, b + 1); }
		}
		const g = new J.BufferGeometry();
		g.setAttribute("position", new J.Float32BufferAttribute(p, 3)), g.setAttribute("uv", new J.Float32BufferAttribute(uv, 2)), g.setIndex(id);
		const m = material(`varying vec2 vUv; void main(){ vUv=uv; vec3 p=position; p.xz+=uCam.xz*.9; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
			`uniform sampler2D uArte; varying vec2 vUv; void main(){ gl_FragColor=texture2D(uArte,vUv);${FIM}}`,
			{ depthWrite: false, depthTest: false });
		m.uniforms = { ...U, uArte: { value: tx } };
		poe(g, m, 1);
	}
}
horizonte();

// ======================================================== superfície do mar
{
	const p = [0, 0, 0], id = [], voltas = 288, aneis = [];
	for (let r = .3; r < 2400; r *= r < 3 ? 1.09 : r < 40 ? 1.028 : 1.09) aneis.push(r);
	aneis.forEach((r, i) => {
		for (let j = 0; j < voltas; j++) {
			const a = j / voltas * 2 * PI, q = 1 + i * voltas + j, q2 = 1 + i * voltas + (j + 1) % voltas;
			p.push(cos(a) * r, 0, sin(a) * r);
			i ? id.push(q - voltas, q2 - voltas, q, q, q2 - voltas, q2) : id.push(0, q2, q);
		}
	});
	const g = new J.BufferGeometry();
	g.setAttribute("position", new J.Float32BufferAttribute(p, 3)), g.setIndex(id);
	poe(g, material(`varying vec3 vP; void main(){ vP=position; vP.y=altura(vP.xz); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, `
	uniform sampler2D uSombra,uReflexo; uniform mat4 uMSombra; uniform vec3 uTela,uBarco,uCasco,uBoia; varying vec3 vP;
	// linhas claras das cristas, como as faixas desenhadas do jogo, mas presas na água (não giram com a câmera)
	float relevo(vec2 p,float esc){
		vec2 q=p/esc; q+=.55*vec2(ruido(q*.7+uT*.05),ruido(q*.7+7.3-uT*.04));
		return ruido(q*.62+vec2(uT*.045,0.))*3.1+ruido(q*1.7-vec2(0.,uT*.06))*.8+altura(p)*.9/esc;
	}
	vec3 faixas(vec2 p,vec2 dx,vec2 dy,float esc,float e){
		float f=relevo(p,esc), w=abs(relevo(p+dx,esc)-f)+abs(relevo(p+dy,esc)-f)+1e-4, r=fract(f), d=min(r,1.-r)/w;
		// traço de pincel: engrossa, afina e some; de cima fica mais curto e leve
		float tr=ruido(p/esc*1.15+vec2(3.,uT*.05)), forca=smoothstep(mix(.18,.46,smoothstep(.2,.5,e)),.78,tr), g=.45+1.1*forca;
		float linha=(1.-smoothstep(g,g+.95,d))*(1.-smoothstep(.22,.6,w))*smoothstep(0.,.3,forca);
		return vec3(linha,mix(r,.5,smoothstep(.2,.7,w)),sorte(vec2(floor(f),3.)));
	}
	void main(){
		if(dot(vP.xz,uCorte.xy)>uCorte.z) discard;
		vec3 V=uCam-vP; float dist=length(V.xz), e=V.y/max(length(V),.01);
		vec3 c=mix(${hex("#8fd6c9")},${hex("#61c8c3")},smoothstep(.002,.016,e));
		c=mix(c,${hex("#2aa9a7")},smoothstep(.012,.04,e)); c=mix(c,${hex("#0b8a91")},smoothstep(.035,.085,e));
		c=mix(c,${hex("#046c7d")},smoothstep(.08,.17,e)); c=mix(c,${hex("#0d8790")},smoothstep(.25,.75,e));
		float o=log2(max(dist,14.)/14.), i=floor(o), m=smoothstep(.25,.75,o-i);
		vec2 px=dFdx(vP.xz), py=dFdy(vP.xz); vec3 f=mix(faixas(vP.xz,px,py,2.6*exp2(i),e),faixas(vP.xz,px,py,2.6*exp2(i+1.),e),m);
		c*=.86+.26*f.y+.1*(f.z-.5);
		c+=${hex("#0c9d9f")}*max(0.,altura(vP.xz))*.7;
		c=mix(c,mix(${hex("#5fe3da")},${hex("#e5fff2")},smoothstep(.09,.01,e)),f.x*mix(.62,.5,smoothstep(.3,.8,e)));
		// brilho do sol na água
		vec2 S=normalize(uSol.xz), D=-V.xz/dist; float lado=abs(S.x*D.y-S.y*D.x), frente=step(0.,dot(S,D));
		float lg=.05+.12*smoothstep(150.,8.,dist), alvo=exp(-lado*lado/(lg*lg))*frente*smoothstep(.5,.12,e);
		vec2 gl=vec2(S.x*vP.x+S.y*vP.z,S.x*vP.z-S.y*vP.x)/max(1.,dist*.03);
		float br=ruido(gl*vec2(3.4,.8)+vec2(uT*.5,uT*.12))*.62+ruido(gl*vec2(7.,1.9)-uT*vec2(.4,.2))*.38;
		c=mix(c,${hex("#fff4bc")},alvo*.28*smoothstep(10.,120.,dist));
		c=mix(c,${hex("#fffee6")},smoothstep(.7,.75,br+alvo*.13)*alvo*.95);
		// barco: reflexo, sombra e espuma em volta do casco
		vec2 uv=gl_FragCoord.xy/uTela.xy; float on=ruido(vP.xz*4.+uT*.8)-.5;
		vec2 ds=vec2(on*.012,on*.004); vec4 rf=(texture2D(uReflexo,uv+ds)*2.+texture2D(uReflexo,uv+ds*1.5+vec2(.0012,.003))+texture2D(uReflexo,uv+ds*.6-vec2(.0012,.003)))*.25; c=mix(c,rf.rgb/max(rf.a,.001)*vec3(.62,.86,.9),rf.a*.42);
		vec4 s=uMSombra*vec4(vP,1.); vec2 b=vP.xz-uBarco.xy; float ca=cos(uBarco.z), sa=sin(uBarco.z);
		vec2 q=vec2(ca*b.x-sa*b.y,sa*b.x+ca*b.y); q.x-=uCasco.x;
		if(all(lessThan(abs(s.xy-.5),vec2(.5)))) c*=1.-.34*step(texture2D(uSombra,s.xy).r,.999)*step(texture2D(uSombra,s.xy).r+.002,s.z);
		float fx=q.x/uCasco.y, lz=uCasco.z*sqrt(max(0.,1.-pow(max(0.,fx),1.9)))*(1.-.36*smoothstep(-.5,-1.,fx));
		float dc=fx>1.?length(vec2(q.x-uCasco.y,q.y)):fx<-1.?length(vec2(q.x+uCasco.y,max(0.,abs(q.y)-uCasco.z*.64))):abs(q.y)-lz;
		c*=1.-.3*exp(-max(dc,0.)*2.2);
		float es=ruido(q*vec2(3.2,5.)+uT*vec2(.5,.2)); 
		c=mix(c,${hex("#edfff6")},.9*(1.-smoothstep(.0,.035,dc-.2*es*es+.02))*smoothstep(.3,.42,es));
		c=mix(c,${hex("#c8fff1")},.5*smoothstep(.055,.0,abs(dc-.36-.22*es-.05*sin(uT*1.3)))*step(.45,es));
		float rb=length(vP.xz-uBoia.xy); for(int k=0;k<3;k++){ float a=fract(uT*.42+float(k)/3.); 
			c=mix(c,${hex("#f5ffec")},(1.-a)*.8*(1.-smoothstep(.012,.035,abs(rb-.14-a*.6)))); }
		c=mix(c,${hex("#fbeec8")},.55*smoothstep(500.,2100.,dist));
		gl_FragColor=vec4(c,1.);${FIM}}`), 2);
}

// ======================================================== corte da água: a parede azul-esverdeada da tela de hoje
{
	const p = [], id = [], N = 420;
	for (let i = 0; i <= N; i++) {
		const x = Math.sinh((i / N * 2 - 1) * 4.2) * 5;
		p.push(x, 0, 0, x, 1, 0);
		if (i) { const b = i * 2; id.push(b - 2, b, b - 1, b - 1, b, b + 1); }
	}
	const g = new J.BufferGeometry();
	g.setAttribute("position", new J.Float32BufferAttribute(p, 3)), g.setIndex(id);
	poe(g, material(`varying vec3 vC; void main(){ vec2 d=uCorte.xy, q=d*uCorte.z+vec2(d.y,-d.x)*position.x; float h=altura(q);
		vC=vec3(position.x,position.y>.5?0.:h+70.,atan(d.x,d.y)); gl_Position=projectionMatrix*viewMatrix*vec4(q.x,position.y>.5?h:-70.,q.y,1.); }`, `
	varying vec3 vC; void main(){ float y=vC.y, x=vC.x, a=x+vC.z*14.;
		vec3 c=mix(${hex("#25bdb0")},${hex("#0f9d9c")},smoothstep(0.,2.6,y)); c=mix(c,${hex("#077488")},smoothstep(2.,5.2,y));
		c=mix(c,${hex("#04405f")},smoothstep(4.6,8.4,y)); c=mix(c,${hex("#031b38")},smoothstep(7.6,12.,y));
		c=mix(c,${hex("#48e6cd")},.62*exp(-x*x/34.-y*y/7.));
		// raios de luz descendo em leque
		float fe=(x+3.)/(y+13.)*13.+vC.z*14.; float r=smoothstep(.6,.66,ruido(vec2(fe*.95,uT*.05)))*(.65+.35*sin(fe*3.+uT*.4));
		c=mix(c,${hex("#7df0dc")},.17*r*(1.-smoothstep(1.,10.5,y)));
		// riscos de luz logo abaixo da superfície e a linha clara da borda
		float w=fwidth(y); float on=y-.32-.16*sin(a*1.1+uT*.6)-.12*sin(a*2.3-uT*.5);
		c=mix(c,${hex("#a0ffeb")},.3*(1.-smoothstep(.01,.01+w*1.5,abs(on))));
		c=mix(c,${hex("#70ffdb")},.5*(1.-smoothstep(.05,.12,y))); c=mix(c,${hex("#e2fff6")},.9*(1.-smoothstep(.022,.022+w*1.5,y)));
		gl_FragColor=vec4(c,1.);${FIM}}`), 3);
}

// ======================================================== peixes em silhueta
const peixes = [];
{
	const corpo = [[.5, .008], [.46, .05], [.38, .095], [.24, .14], [.08, .155], [-.08, .135], [-.22, .095], [-.34, .05], [-.41, .028]];
	const molde = (alto, fino, tubarao) => {
		const p = [], id = [], R = 10;
		corpo.forEach(([x, r], i) => {
			for (let j = 0; j < R; j++) {
				const a = j / R * 2 * PI; p.push(x, sin(a) * r * alto, cos(a) * r * fino);
				if (i) { const b = i * R + j, c = i * R + (j + 1) % R; id.push(b - R, c - R, b, b, c - R, c); }
			}
		});
		const chapa = (...pts) => { const b = p.length / 3; pts.forEach((q) => p.push(...q)); for (let k = 2; k < pts.length; k++) id.push(b, b + k - 1, b + k); };
		const c = tubarao ? 1.45 : 1;
		chapa([-.39, .02, 0], [-.5, .1 * c, 0], [-.6, .19 * c, 0], [-.5, .02, 0]), chapa([-.39, -.02, 0], [-.5, .02, 0], [-.58, -.15, 0], [-.5, -.09, 0]);
		tubarao ? chapa([.16, .12, 0], [.0, .32, 0], [-.06, .33, 0], [-.05, .11, 0]) : chapa([.2, .12 * alto, 0], [.05, .21 * alto, 0], [-.16, .17 * alto, 0], [-.2, .08 * alto, 0]);
		for (const s of [-1, 1]) chapa([.2, -.03, s * .08], [.04, -.09, s * (tubarao ? .34 : .2)], [-.02, -.09, s * (tubarao ? .33 : .19)], [.06, -.04, s * .08]);
		chapa([-.14, -.1 * alto, 0], [-.24, -.17 * alto, 0], [-.27, -.07 * alto, 0]);
		const g = new J.BufferGeometry(); g.setAttribute("position", new J.Float32BufferAttribute(p, 3)), g.setIndex(id); return g;
	};
	const comum = molde(1, .62), alto = molde(1.35, .5), grande = molde(.88, .8, true);
	const vs = `uniform vec3 uNado; varying vec3 vP; void main(){ vec3 p=position; float f=.5-p.x; p.z+=sin(uNado.x-f*4.5)*uNado.y*f*f; vP=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
	const fs = `uniform vec3 uNado; varying vec3 vP; void main(){
		vec3 R=vP-uCam; float ate=uCorte.z-dot(uCam.xz,uCorte.xy), an=dot(R.xz,uCorte.xy), k=ate/min(an,-.0001), fundo=max(0.,-vP.y), a;
		float atras=uCorte.z-dot(vP.xz,uCorte.xy); vec3 q=uCam+R*k;
		bool pelaParede=ate<0. && k<1. && q.y<altura(q.xz);
		if(pelaParede) a=.8*exp(-max(0.,atras-2.)*.075)*smoothstep(-.1,1.,atras);
		else a=smoothstep(.1,.42,-R.y/length(R))*.66*exp(-fundo*.17)*(ate<0.?smoothstep(-.1,1.,atras):1.);
		if(vP.y>altura(vP.xz)||a<.01) discard;
		gl_FragColor=vec4(mix(${hex("#03384a")},${hex("#022538")},smoothstep(2.,8.,fundo)),a);${FIM}}`;
	const cria = (g, tam, o) => {
		const m = material(vs, fs, { depthTest: false, depthWrite: false, stencilWrite: true, stencilFunc: 517, stencilRef: peixes.length + 1, stencilZPass: 7681, stencilFail: 7680, stencilZFail: 7680 });
		m.uniforms = { ...U, uNado: { value: new J.Vector3(0, .13, 0) } };
		const malha = poe(g, m, 4); malha.scale.setScalar(tam); peixes.push({ malha, nado: m.uniforms.uNado.value, tam, ...o });
	};
	const r = J.sorteio(903);
	// cardume pequeno, médios soltos e dois grandes lá embaixo
	for (let i = 0; i < 15; i++) cria(comum, .46 + r() * .24, { raio: 5.2 + r() * 1.8, fundo: 2 + r() * 1.7, vel: .15, fase: -3.5 + r() * .75, alto: .14, seed: r() * 9 });
	for (let i = 0; i < 7; i++) cria(alto, .34 + r() * .14, { raio: 3.4 + r() * 1.1, fundo: 1.2 + r() * .8, vel: -.19, fase: 6.6 + r() * .6, alto: .1, seed: r() * 9 });
	for (let i = 0; i < 4; i++) cria(comum, 1.2 + r() * .5, { raio: 7.5 + r() * 3, fundo: 3.4 + r() * 1.6, vel: -.085, fase: i * 1.6 + r(), alto: .25, seed: r() * 9 });
	cria(grande, 3.1, { raio: 9.5, fundo: 5.4, vel: .062, fase: 3.6, alto: .4, seed: 1 }), cria(grande, 4.6, { raio: 13, fundo: 7, vel: -.04, fase: 1.1, alto: .5, seed: 5 });
}
function nada(t) {
	for (const p of peixes) {
		const a = p.fase + p.vel * t, raio = p.raio + .5 * sin(t * .21 + p.seed), s = Math.sign(p.vel);
		p.malha.position.set(cos(a) * raio, -p.fundo + p.alto * sin(t * .5 + p.seed), sin(a) * raio * .85);
		p.malha.rotation.y = -a - s * PI / 2 + .12 * sin(t * .7 + p.seed);
		p.nado.set(t * (2.2 + 3.4 / sqrt(p.tam)) + p.seed, .15, 0);
	}
}

// ======================================================== barco e pescador (os modelos do jogo, com luz ao vivo)
const alvoTx = (l, a) => { const r = new J.WebGLRenderTarget(l, a); r.texture.generateMipmaps = false; return r; };
const sombra = alvoTx(1024, 1024), reflexo = alvoTx(8, 8);
sombra.texture.type = 1015, sombra.texture.minFilter = sombra.texture.magFilter = 1003;
U.uSombra.value = sombra.texture, U.uReflexo.value = reflexo.texture;
const camSombra = new J.OrthographicCamera(-6, 6, 6, -6, .1, 30);
camSombra.layers.set(1);
const uEspelho = { value: 1 };
const VS_PELE = `uniform float uEspelho; varying vec3 vP,vN,vCor; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`;
J.pele.material = material(VS_PELE, `
	uniform float uEspelho; uniform vec3 uLuz; uniform sampler2D uSombra; uniform mat4 uMSombra; varying vec3 vP,vN,vCor;
	void main(){
		if(uEspelho<0.&&vP.y<.02) discard;
		vec3 N=normalize(vN), V=normalize(uCam-vP); if(dot(N,V)<0.) N=-N;
		vec4 s=uMSombra*vec4(vP+N*.035,1.); float so=0.;
		for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) so+=step(texture2D(uSombra,s.xy+vec2(i,j)/900.).r+.0022,s.z);
		so=1.-so/9.;
		// mesma receita de luz do jogo de hoje; a segunda luz é o sol do horizonte, para o barco ficar bonito também por trás
		vec3 L2=normalize(vec3(uSol.x,.62,uSol.z)); float t=dot(N,uLuz), t2=dot(N,L2);
		float k=clamp(.36+.17*N.y+max(.62*max(t,0.)*mix(.35,1.,so),.5*max(t2,0.))+.08*t,.19,1.25);
		float b=pow(max(0.,dot(N,normalize(uLuz+V))),26.)*.1*so;
		float borda=pow(1.-abs(dot(N,V)),4.)*max(0.,N.y+.25)*.2, baixo=clamp(-N.y,0.,1.)*.035;
		vec3 c=vec3(vCor.r*k*1.11+b+borda+.004, vCor.g*(k*.93+.09)+b*.9+borda+baixo*.52+.008, vCor.b*(k*.76+.26)+b*.72+borda+baixo+.015);
		c+=${hex("#3fd6c4")}*.09*max(0.,-N.y+.2)*smoothstep(1.4,0.,vP.y);
		gl_FragColor=vec4(clamp(c,0.,1.),1.);${FIM}}`, { vertexColors: true });
J.pele.material.uniforms = { ...U, uEspelho };
const matSombra = material(`varying float vZ; void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); vZ=gl_Position.z*.5+.5; }`,
	`varying float vZ; void main(){ gl_FragColor=vec4(vZ,0.,0.,1.); }`, { transparent: false });

const BARCOS = [
	{ nome: "Clássico", tipo: {}, casco: [.08, 2.17, .85], meia: [2.95, 1.12], centro: 0, linha: 5.74, olho: 1.35 },
	{ nome: "Farol", tipo: { cabin: true }, casco: [-.1, 3.35, 1.2], meia: [3.9, 1.6], centro: 0, linha: 7, olho: 1.9 },
	{ nome: "Chalana", tipo: { cabin: true, chalana: true }, casco: [-.9, 4.7, 1.35], meia: [6, 1.9], centro: -.9, linha: 7, olho: 1.9 }
];
const boiando = J.grupo(); cena.add(boiando);
let barco, qual, B;
const fisica = { y: 0, vy: 0, pitch: 0, vp: 0, roll: 0, vr: 0 };
function trocaBarco(i) {
	qual = i % BARCOS.length, B = BARCOS[qual];
	if (barco) boiando.remove(barco.boat), barco.boat.traverse((o) => o.geometry?.dispose());
	barco = J.criarBarco(B.tipo), boiando.add(barco.boat);
	barco.boat.traverse((o) => { if (o.isMesh) o.renderOrder = 5, o.frustumCulled = false, o.layers.enable(1); });
	U.uCasco.value.set(...B.casco);
	const b = document.getElementById("bBarco"); if (b) b.querySelector("span").textContent = B.nome;
}
function flutua(t, dt) {
	const [L] = B.meia, l = L * .72, w = B.meia[1] * .75, g = -.22, ca = cos(g), sa = sin(g);
	const h = (x, z) => altura(ca * x + sa * z, -sa * x + ca * z, t);
	const f = h(l, 0), a = h(-l, 0), e = h(0, w), d = h(0, -w), m = h(0, 0);
	const alvo = [.24 * (f + a) + .3 * m + .11 * (e + d), (f - a) / (2 * l), (d - e) / (2 * w) * .8];
	for (let i = max(1, min(8, Math.ceil(dt * 120))), s = dt / i; i--;) {
		fisica.vy += ((alvo[0] - fisica.y) * 52 - fisica.vy * 9) * s, fisica.y += fisica.vy * s;
		fisica.vp += ((alvo[1] - fisica.pitch) * 38 - fisica.vp * 7.5) * s, fisica.pitch += fisica.vp * s;
		fisica.vr += ((alvo[2] - fisica.roll) * 30 - fisica.vr * 6) * s, fisica.roll += fisica.vr * s;
	}
}

// linha de pesca, boia e anzol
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
const linhaAr = faixa(28, "#e9f4ea", .0085, 6), linhaAgua = faixa(20, "#d9fff8", .009, 6, { a: ".62", m: { depthTest: false, depthWrite: false } });
const boia = J.grupo(); cena.add(boia);
{
	const g = J.grupo(boia);
	J.bola(g, 0xffbf49, 0, .1, 0, .118, .1, .118), J.bola(g, 0xe8401f, 0, .055, 0, .13, .125, .13, 20), J.bola(g, 0xfffbe6, 0, -.03, 0, .127, .12, .127, 20);
	J.cilindro(g, 0x06293a, 0, .2, 0, .014, .014, .16, 8), J.bola(g, 0xfd4b18, 0, .3, 0, .045, .06, .045);
	J.pintar(g), g.children[0].renderOrder = 6, g.children[0].layers.enable(1);
}
const isca = poe(new J.SphereGeometry(1, 12, 8), material(`void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`, `void main(){ gl_FragColor=vec4(${hex("#eea24d")},.95);${FIM}}`, { depthTest: false, depthWrite: false }), 6);
isca.scale.set(.045, .075, .045);

// ======================================================== câmera em volta do barco
const NORMAL = { az: 0, el: .09, dist: 28 };
const num = (k, p) => pedido.has(k) ? +pedido.get(k) : p;
const quer = { az: num("az", 0) * PI / 180, el: pedido.has("el") ? num("el") * PI / 180 : NORMAL.el, dist: num("dist", NORMAL.dist) }, cam = { ...quer };
let girar = pedido.has("girar"), mexeu = -99;
const LIM = { el: [.035, 1.36], dist: [7, 60] };
const prende = () => { quer.el = min(LIM.el[1], max(LIM.el[0], quer.el)), quer.dist = min(LIM.dist[1], max(LIM.dist[0], quer.dist)); };
const dedos = new Map();
tela.addEventListener("pointerdown", (e) => { tela.setPointerCapture(e.pointerId), dedos.set(e.pointerId, [e.clientX, e.clientY]), tela.classList.add("pegou"), document.body.classList.add("mexeu"); });
tela.addEventListener("pointermove", (e) => {
	const d = dedos.get(e.pointerId); if (!d) return;
	const antes = dedos.size === 2 ? Math.hypot(...[0, 1].map((k) => [...dedos.values()][0][k] - [...dedos.values()][1][k])) : 0;
	if (dedos.size === 1) quer.az -= (e.clientX - d[0]) * .0062, quer.el += (e.clientY - d[1]) * .0045, mexeu = performance.now();
	d[0] = e.clientX, d[1] = e.clientY;
	if (antes) quer.dist *= antes / max(1, Math.hypot(...[0, 1].map((k) => [...dedos.values()][0][k] - [...dedos.values()][1][k])));
	prende();
});
for (const n of ["pointerup", "pointercancel"]) tela.addEventListener(n, (e) => { dedos.delete(e.pointerId), dedos.size || tela.classList.remove("pegou"); });
tela.addEventListener("wheel", (e) => { e.preventDefault(), quer.dist *= exp(max(-120, min(120, e.deltaY)) * .0012), prende(); }, { passive: false });
const volta = () => { const v = Math.round(quer.az / (2 * PI)) * 2 * PI; Object.assign(quer, NORMAL, { az: v }), liga(false); };
const liga = (v) => { girar = v, document.getElementById("bGirar").setAttribute("aria-pressed", v); };
tela.addEventListener("dblclick", volta);
const teclas = new Set();
addEventListener("keydown", (e) => {
	const k = e.key.toLowerCase(); teclas.add(k);
	if (k.startsWith("arrow")) e.preventDefault();
	if (e.repeat) return;
	k === "v" && volta(), k === "g" && liga(!girar), k === "b" && trocaBarco(qual + 1), k === "h" && document.body.classList.toggle("limpo");
});
addEventListener("keyup", (e) => teclas.delete(e.key.toLowerCase())), addEventListener("blur", () => teclas.clear());
document.getElementById("bNormal").onclick = volta, document.getElementById("bGirar").onclick = () => liga(!girar);
document.getElementById("bBarco").onclick = () => trocaBarco(qual + 1), document.getElementById("bTela").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});

function posicionaCamera(dt) {
	const v = dt * 1.5;
	if (teclas.has("arrowleft")) quer.az -= v; if (teclas.has("arrowright")) quer.az += v;
	if (teclas.has("arrowup")) quer.el += v * .6; if (teclas.has("arrowdown")) quer.el -= v * .6;
	if (teclas.has("+") || teclas.has("=")) quer.dist *= exp(-v); if (teclas.has("-")) quer.dist *= exp(v);
	if (girar && !dedos.size && performance.now() - mexeu > 900) quer.az += dt * .2;
	prende();
	const s = 1 - exp(-dt * 9); for (const k in cam) cam[k] += (quer[k] - cam[k]) * s;
	const perto = suave(26, 9, cam.dist), alto = suave(.15, .6, cam.el), estreita = min(1, camera.aspect / 1.5);
	const D = cam.dist * (B.meia[0] > 5 ? 1.22 : 1) / max(.55, estreita), ay = entre(entre(.75, B.olho, perto), .6, alto), ax = entre(1.1 + B.centro, .3 + B.centro, perto) * (1 - alto);
	const c = camera.position.set(ax + sin(cam.az) * cos(cam.el) * D, ay + sin(cam.el) * D, cos(cam.az) * cos(cam.el) * D);
	c.y = max(c.y, altura(c.x, c.z, U.uT.value) + .45);
	camera.lookAt(ax, ay, 0), camera.updateMatrixWorld();
	U.uCam.value.copy(c);
	// corte da água: rente ao barco na vista baixa; some para trás da câmera quando ela sobe
	const dx = sin(cam.az), dz = cos(cam.az), g = barco.boat.rotation.y, frente = abs(dx * cos(g) - dz * sin(g)), lado = sqrt(max(0, 1 - frente * frente));
	const rente = max(B.meia[0] * frente + B.meia[1] * lado + abs(B.centro) * frente, dx * boia.position.x + dz * boia.position.z + .3) + .2;
	U.uCorte.value.set(dx, dz, entre(rente, D * 1.15 + 4, suave(.2, .5, cam.el) ** 1.6));
}

// ======================================================== quadro a quadro
let larg = 0, alt = 0;
function mede() {
	const w = innerWidth, h = innerHeight, r = min(devicePixelRatio || 1, w * h > 2.5e6 ? 1.25 : 2);
	if (w * r === larg && h * r === alt) return;
	larg = w * r, alt = h * r, motor.setPixelRatio(r), motor.setSize(w, h, false), camera.aspect = w / h, camera.updateProjectionMatrix();
	reflexo.setSize(Math.ceil(larg / 2), Math.ceil(alt / 2)), U.uTela.value.set(floor(larg), floor(alt), 1);
}
const VIES = new J.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), ponta = new J.Vector3(), anzol = new J.Vector3();
function quadro(t, dt) {
	U.uT.value = t, mede(), flutua(t, dt);
	boiando.position.set(0, fisica.y - .17, 0);
	ponta.copy(barco.update(t, 1, .05 * sin(t * 2.1), 0, { weather: {}, pitch: fisica.pitch, roll: fisica.roll, dp: fisica.vp, dy: fisica.vy }, "wait", (t * .1) % 1, 0, 9));
	const g = barco.boat.rotation.y, bx = B.linha + .18 * sin(t * 1.29), bz = .35 + .15 * sin(t * .4);
	boia.position.set(bx, altura(bx, bz, t) + .05 + .02 * sin(t * 3.1), bz), boia.rotation.set(.12 * sin(t * 1.7), 0, -.14 * sin(3 * t));
	U.uBarco.value.set(0, 0, g), U.uBoia.value.set(bx, bz, 0);
	nada(t), posicionaCamera(dt);
	const by = boia.position.y + .34;
	linhaAr((k, p) => p.set(entre(ponta.x, bx, k), entre(ponta.y, by, k) - sin(PI * k) * (.28 + .05 * sin(t * 2)), entre(ponta.z, bz, k)));
	anzol.set(bx + .3 * sin(t * .97), -3 - .2 * sin(t * 1.45), bz + .2 * cos(t * .8));
	linhaAgua((k, p) => p.set(entre(bx, anzol.x, k) + sin(PI * k) * .16 * cos(t * 1.41), entre(boia.position.y - .1, anzol.y, k), entre(bz, anzol.z, k)));
	isca.position.copy(anzol);

	const L = U.uLuz.value; camSombra.position.set(B.centro + L.x * 14, 1.4 + L.y * 14, L.z * 14), camSombra.lookAt(B.centro, 1.4, 0);
	const m = B.meia[0] > 3 ? 7.5 : 5; camSombra.left = camSombra.bottom = -m, camSombra.right = camSombra.top = m, camSombra.updateProjectionMatrix(), camSombra.updateMatrixWorld();
	U.uMSombra.value.multiplyMatrices(camSombra.projectionMatrix, camSombra.matrixWorldInverse).premultiply(VIES);
	cena.overrideMaterial = matSombra, motor.setClearColor(0xffffff, 1), motor.setRenderTarget(sombra), motor.clear(), motor.render(cena, camSombra);
	cena.overrideMaterial = null, uEspelho.value = -1, camera.layers.set(1), motor.setClearColor(0, 0), motor.setRenderTarget(reflexo), motor.clear(), motor.render(cena, camera);
	uEspelho.value = 1, camera.layers.set(0), motor.setRenderTarget(null), motor.render(cena, camera);
}

trocaBarco(num("barco", 0)), liga(girar);
if (pedido.has("limpo")) document.body.classList.add("limpo");
{ const t = num("t", 12); flutua(t, .01), fisica.y = altura(0, 0, t); for (let i = 0; i < 90; i++) flutua(t, 1 / 60); }
const fps = document.getElementById("fps");
let antes, conta = 0, desde;
function anda(agora) {
	requestAnimationFrame(anda);
	antes ??= agora, desde ??= agora;
	const dt = min(.05, max(.001, (agora - antes) / 1000)); antes = agora;
	anda.t = (anda.t ?? num("t", 12)) + (pedido.has("parado") ? 0 : dt);
	quadro(anda.t, dt);
	if (++conta && agora - desde > 1000) fps.textContent = Math.round(conta * 1000 / (agora - desde)) + " quadros por segundo", conta = 0, desde = agora;
}
if (pedido.has("medir")) { // ?medir no endereço: tempo de verdade de cada quadro na placa de vídeo
	const gl = motor.getContext(), px = new Uint8Array(4), roda = (k) => { const i = performance.now(); while (k--) quadro(12 + k / 60, 1 / 60), gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - i; };
	roda(20), document.title = "medida: " + (roda(120) / 120).toFixed(2) + " ms por quadro em " + larg + "x" + alt;
}
requestAnimationFrame(anda);
document.body.classList.add("pronto");
