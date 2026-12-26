// Peças que todos os arquivos usam: ondas, cores, luz e a caixa de ferramentas dos sombreadores.
// Os arquivos desta pasta são juntados nesta ordem por montar.mjs e dividem os mesmos nomes:
// comum → qualidade → luz → texturas → clima → ceu → mar → ilhas → arvores → chuva → capricho → plantas → costa → deperto → enseada → regioes → barco → vida → particulas → molhado → rosto → corpo → sentar → ape → filtro → casa → guarda → cena
// Só guarda.js grava no navegador, com um nome próprio: o save do jogo de hoje não é lido nem tocado.
const { PI, sin, cos, sqrt, abs, max, min, exp, floor } = Math;
const pedido = new URLSearchParams(location.search);
const entre = (a, b, t) => a + (b - a) * t;
const suave = (a, b, x) => (x = min(1, max(0, (x - a) / (b - a))), x * x * (3 - 2 * x));
const roda = (a, b) => (a % b + b) % b, GRAU = PI / 180;
const limita = (v, m) => max(-m, min(m, v)); // entre -m e m

const tela = document.getElementById("mar");
const motor = new J.WebGLRenderer({ canvas: tela, antialias: true, stencil: true, powerPreference: "high-performance" });
const cena = new J.Scene();
const camera = new J.PerspectiveCamera(26, 1, .3, 4000);

// ======================================================== ondas (a mesma conta no JS e na placa de vídeo)
// direção x, direção z, comprimento, altura no mar calmo, altura a mais no mar agitado
const ONDAS = [
	[.96, .28, 10.5, .15, .15], [.25, .97, 7.3, .095, .08], [-.74, .67, 4.7, .05, .045], [.71, -.7, 3.1, .028, .03], [.88, -.47, 23, .02, .42]
].map(([x, z, comp, a, mais], i) => ({ x, z, k: 2 * PI / comp, a, mais, w: sqrt(9.81 * 2 * PI / comp) * .42, f: i * 1.9 }));
const fases = ONDAS.map(() => 0), alturas = ONDAS.map((o) => o.a);
// o barco fica sempre no meio; quem anda é o mar (dx, dz = quanto o barco já navegou)
function acertaOndas(t, dx, dz, agitado, corre = 0) { // corre: com o barco rápido as marolinhas passariam batendo depressa demais, então baixam
	ONDAS.forEach((o, i) => { fases[i] = roda((o.x * dx + o.z * dz) * o.k - o.w * t + o.f, 2 * PI), alturas[i] = (o.a + o.mais * agitado) * (o.k > 1 ? 1 - .7 * corre : 1); });
}
function altura(x, z) {
	let h = 0;
	for (let i = 0; i < ONDAS.length; i++) { const o = ONDAS[i], s = sin((o.x * x + o.z * z) * o.k + fases[i]); h += alturas[i] * (s + .22 * s * s - .11); }
	return h;
}

// ======================================================== cores
const n = (v) => v.toFixed(5);
const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mist = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const linear = (v, c) => v.set(...c.map((x) => (x / 255) ** 2.2));
const hex = (s) => `hex(${rgb(s).map((v) => v + ".").join()})`;
const FIM = "\n#include <colorspace_fragment>\n";
const V3 = (x = 0, y = 0, z = 0) => new J.Vector3(x, y, z);

const U = {
	uT: { value: 0 }, uCam: { value: V3() }, uFase: { value: fases }, uAlt: { value: alturas }, uVi: { value: V3() },
	uSol: { value: V3() }, uLua: { value: V3() }, uAstro: { value: V3() }, uLuz: { value: V3(-.45, .86, .45).normalize() }, uFaseLua: { value: .25 },
	uCeu: { value: Array.from({ length: 6 }, () => V3()) }, uSerra: { value: Array.from({ length: 4 }, () => V3()) },
	uCorAstro: { value: V3() }, uCorIlha: { value: V3() }, uCorBruma: { value: V3() }, uCorNevoa: { value: V3() }, uCorNuvem: { value: V3() }, uCorAgua: { value: V3() },
	// noite, entardecer, tempestade, claridade que falta (o "light" do jogo)
	uHora: { value: V3() }, uEscuro: { value: 0 }, uAgitado: { value: 0 }, uChuva: { value: 0 }, uNevoa: { value: 0 }, uRaio: { value: V3() }, uForcaAgua: { value: 0 },
	uSombra: { value: null }, uMSombra: { value: new J.Matrix4() }, uReflexo: { value: null }, uTela: { value: V3(1, 1, 1) },
	uBarco: { value: V3() }, uCasco: { value: V3(0, 2.4, .86) }, uBoia: { value: V3() }, uVel: { value: 0 }, uTrilha: { value: new Float32Array(32) }, uMancha: { value: new Float32Array(12) }, uDentro: { value: null }, uMDentro: { value: new J.Matrix4() }, uMBote: { value: new J.Matrix4().makeTranslation(0, -999, 0) }, uMVaga: { value: new J.Matrix4() }, uVaga: { value: [4, 2, 0, 0] }, uLamp: { value: V3() }, uForcaLamp: { value: 0 }, uAguaLuz: { value: [0, 0, 0, 0] }, uBrilha: { value: 0 },
	// uEspelho: -1 enquanto desenha o reflexo. uPasso: 0 imagem, 1 mapa de sombra das ilhas, 2 profundidade
	uEspelho: { value: 1 }, uPasso: { value: 0 }, uTexto: { value: 0 }, uRelevoOn: { value: 0 }, uOclusao: { value: 0 }, uSuave: { value: 0 }, uSombraOn: { value: 0 }, uTamSombra: { value: 1024 }, uReflexoBom: { value: 0 },
	// ondas da praia: [fase, -, -, segundos entre ondas]; uCostaOn: 0 sem costa modelada por perto, 1 visto do barco, 2 a pé
	uOnda: { value: [0, 0, 0, 6.6] }, uCosta: { value: null }, uMCosta: { value: new J.Matrix4() }, uCostaOn: { value: 0 }, uCentro: { value: V3() },
	uAPe: { value: 0 }, uFantasma: { value: 1 }, uDono: { value: V3() }, uCabeca: { value: new J.Matrix4() }, uAO: { value: null }, uProf: { value: null }, uSombraIlha: { value: null }, uMIlha: { value: new J.Matrix4() },
	uTexMato: { value: null }, uTexPedra: { value: null }, uTexAreia: { value: null }, uTexReboco: { value: null }, uTexMadeira: { value: null }, uTexTelha: { value: null }, uRelevo: { value: null }, uFolhas: { value: null }, uCadente: { value: V3() }
};
const GLSL_BASE = `
precision highp float;
uniform float uT,uFase[${ONDAS.length}],uAlt[${ONDAS.length}],uEscuro,uAgitado,uChuva,uNevoa,uForcaLamp,uVel,uBrilha,uPasso; uniform vec3 uCam,uSol,uHora,uCorBruma,uCorNevoa,uRaio,uLamp,uVi,uCeu[6];
uniform vec4 uOnda; uniform sampler2D uCosta; uniform mat4 uMCosta; uniform float uCostaOn; uniform vec3 uCentro;
vec2 costa(vec2 p){ vec2 u=(uMCosta*vec4(p.x,0.,p.y,1.)).xz; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) return vec2(60.,0.); vec4 t=texture2D(uCosta,u); return vec2(t.x*60.,t.y); }
float mareta(vec2 p){ float h=0., s; // as ondas do mar aberto
${ONDAS.map((o, i) => `s=sin(dot(p,vec2(${n(o.x)},${n(o.z)}))*${n(o.k)}+uFase[${i}]); h+=uAlt[${i}]*(s+.22*s*s-.11);`).join("\n")}
return h*(1.-smoothstep(60.,220.+uCentro.y,length(p-uCentro.xz))); }
// o desenho das ondas: a crista curta só entra onde a malha da água tem pontos para ela; senão, com o barco andando, a água treme
float malha(vec2 p){ float r=length(p-uCentro.xz), h=0., s;
${ONDAS.map((o, i) => `s=sin(dot(p,vec2(${n(o.x)},${n(o.z)}))*${n(o.k)}+uFase[${i}]); h+=uAlt[${i}]*(s+.22*s*s-.11)*(1.-smoothstep(${n(2 * PI / o.k * 3)},${n(2 * PI / o.k * 9)},r));`).join("\n")}
return h*(1.-smoothstep(60.,220.+uCentro.y,r))*(uCostaOn>1.5?smoothstep(14.,60.,costa(p).x):1.); }
uniform sampler2D uDentro; uniform mat4 uMDentro,uMBote;
// dentro do casco não tem água: a largura do barco em cada altura vem do próprio desenho dele
bool noCasco(vec3 p){ vec3 l=(uMDentro*vec4(p,1.)).xyz; vec2 u=vec2((l.x+7.)/12.,(clamp(l.y,-.45,1.15)+.5)/1.75); if(u.x<0.||u.x>1.||abs(l.z)>1.7||l.y>1.2) return false; float w=texture2D(uDentro,u).r*2.; return w>.05&&abs(l.z)<w-.012; }
// o mesmo para o bote parado no cais: a conta do casco de bote() em enseada.js, com o comprimento valendo 1
bool noBote(vec3 p){ vec3 l=(uMBote*vec4(p,1.)).xyz; float t=l.x+.5; if(t<.0||t>1.||abs(l.z)>.2||l.y<-.05||l.y>.24) return false; float a=abs(t*2.-1.), w=.2*(t>.45?max(0.,1.-pow((t-.45)/.55,2.7)):1.-.3*pow((.45-t)/.45,2.)), q=max(0.,(t-.62)/.38), ke=.00625+.1*q*q, bo=.135+.05*a*a+(t>.5?.035*a*a:0.), u=(l.y-ke)/(bo-ke); return u>-.1&&u<1.&&abs(l.z)<w*pow(sin(min(1.,.1+max(u,0.))*1.5708),.62)-.004; }
float altura(vec2 p){ return mareta(p)*(uCostaOn>1.5?smoothstep(14.,60.,costa(p).x):1.); } // que se acalmam perto da areia
float sorte(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(sorte(i),sorte(i+vec2(1,0)),f.x),mix(sorte(i+vec2(0,1)),sorte(i+vec2(1,1)),f.x),f.y); }
vec3 hex(float r,float g,float b){ return pow(vec3(r,g,b)/255.,vec3(2.2)); }
// a vaga do cais pintada na água: contorno arredondado que respira e setas de luz andando para o cais. uVaga = meio comprimento, meia largura, força, barco dentro
uniform mat4 uMVaga; uniform vec4 uVaga;
vec4 vagaLuz(vec3 p){ if(uVaga.z<=0.) return vec4(0.); vec2 q=(uMVaga*vec4(p.x,0.,p.z,1.)).xz, d=abs(q)-uVaga.xy+.55; if(max(d.x,d.y)>2.) return vec4(0.);
 float s=length(max(d,0.))+min(max(d.x,d.y),0.)-.55+(ruido(q*1.3+uT*.4)-.5)*.1, lg=length(p-uCam), w=.02+.0012*lg, gr=.1+.0022*max(0.,lg-20.), pulsa=.86+.14*sin(uT*2.4);
 float linha=1.-smoothstep(gr,gr+w,abs(s+gr+.02)), brilho=exp(-abs(s+.12)*2.3)*.42, seta=fract((q.y+abs(fract(q.x*.55)-.5)*.9)*.62+uT*.42); seta=smoothstep(.0,.12,seta)*(1.-smoothstep(.2,.42,seta))*step(s,-.32)*(.2+.1*uVaga.w);
 float dentro=step(s,0.)*(.1+.07*uVaga.w); float ld=smoothstep(20.,80.,lg)*(1.-uEscuro); vec3 c=mix(mix(${hex("#ffd873")},${hex("#ffb81c")},ld),${hex("#8dffc6")},uVaga.w); return vec4(mix(c,vec3(1.,1.,.94),linha*.45*(1.-.8*ld)),clamp(max(linha*.95,brilho+dentro+seta)*pulsa,0.,1.)*uVaga.z); }
// ondas da praia: cada uma tem número, tamanho e pedaços mais altos ou baixos
float fila(vec2 M){ return uOnda.x+(ruido(M*.022)-.5)*1.5+.15*sin(M.x*.09+M.y*.07); }
float tamOnda(float n,vec2 M){ n=mod(n,64.); return mix(.5,1.,sorte(vec2(n*.37,3.)))*(.55+.75*ruido(M*.04+n*5.3)); }
// neblina: encorpa com a distância e fica deitada na água
vec3 nevoa(vec3 c,float dist,float y){ float f=uNevoa*(1.-exp(-dist*mix(.0012,.0105,uNevoa*uNevoa)))*exp(-max(y,0.)*mix(.05,.016,uNevoa)); return mix(c,uCorNevoa,clamp(f*1.04,0.,1.)); }
`;
const material = (vertexShader, fragmentShader, extra = {}, mais) =>
	new J.ShaderMaterial({ uniforms: mais ? { ...U, ...mais } : U, vertexShader: GLSL_BASE + vertexShader, fragmentShader: GLSL_BASE + fragmentShader, transparent: true, side: 2, ...extra });
// passe de tela cheia: um retângulo com um sombreador, para filtros e para pintar texturas
const cenaFiltro = new J.Scene(), camFiltro = new J.OrthographicCamera(-1, 1, 1, -1, 0, 1), chapaFiltro = new J.Mesh(new J.PlaneGeometry(2, 2));
chapaFiltro.frustumCulled = false, cenaFiltro.add(chapaFiltro);
const passe = (frag, unis, extra) => new J.ShaderMaterial({
	uniforms: { uDe: { value: null }, uPx: { value: new J.Vector3() }, ...unis }, depthTest: false, depthWrite: false, blending: 0, ...extra,
	vertexShader: "varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: "precision highp float; varying vec2 vU; uniform sampler2D uDe; uniform vec3 uPx;\n" + frag
});
const roda1 = (mat, de, para, l, a) => { mat.uniforms.uDe.value = de, mat.uniforms.uPx.value.set(1 / l, 1 / a, mat.uniforms.uPx.value.z), chapaFiltro.material = mat, motor.setRenderTarget(para), motor.render(cenaFiltro, camFiltro); };
const alvo = (l, a, o = {}) => new J.WebGLRenderTarget(l, a, { generateMipmaps: false, ...o });
const poe = (geo, mat, ordem, pai = cena) => { const m = new J.Mesh(geo, mat); m.renderOrder = ordem; m.frustumCulled = false; pai.add(m); return m; };
const geometria = (p, id, mais = {}) => {
	const g = new J.BufferGeometry(); g.setAttribute("position", new J.Float32BufferAttribute(p, 3)), id && g.setIndex(id);
	for (const [k, [v, t]] of Object.entries(mais)) g.setAttribute(k, new J.Float32BufferAttribute(v, t));
	return g;
};
