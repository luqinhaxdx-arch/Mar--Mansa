// ======================================================== partículas: tudo se mexe na placa de vídeo, sem conta no processador
// Cada região tem as suas (fumaça das casas, espirro nas pedras, névoa da cachoeira, folhas caindo, vaga-lumes, faíscas dos cristais)
// (raio acima de 100 = versão miúda, das regiões modeladas à mão) e em volta do barco há sempre pólen de dia e luzinhas à noite. "Poucas" desenha uma parte da mesma lista, já embaralhada.
const TIPOS = { fumaca: 0, espirro: 1, cascata: 2, folha: 3, vagalume: 4, faisca: 5, polen: 6, borrifo: 7 };
const peleParticula = material(`attribute vec4 aLugar,aSorte; attribute float aTipo; varying vec2 vU; varying vec4 vC; varying float vZ,vT; uniform vec3 uCorAstro; uniform float uAPe;
	void main(){ float t=aTipo+.5, f=0., T=1., a=0.; vec3 o=aLugar.xyz, cor=vec3(1.); float R=aLugar.w, som=0.; vU=uv; vT=aTipo+(t<2.&&t>1.||t>7.?.4*aSorte.x:0.); float mi=step(100.,R); R-=100.*mi; vec4 S=aSorte; float ve=1.+uAgitado+uHora.z;
	 if(t<1.){ f=fract(uT*.055+S.x); o+=vec3((f*7.+f*f*9.)*ve*.8+S.y*.6,f*9.*(1.-.35*f)+.2,S.z*.8+sin(f*5.+S.w*6.)*f*1.4); T=(.4+f*2.)*mix(1.,1.5,mi); a=mix(.15,.12,mi)*smoothstep(0.,.1,f)*(1.-f)*(1.-f); cor=mix(vec3(.72,.76,.76),${hex("#38506e")},uEscuro*.85); }
	 else if(t<2.){ float k=fila((modelMatrix*vec4(aLugar.xyz,1.)).xz+uVi.xz)+S.x*.06, n=floor(k); f=fract(k)*uOnda.w/1.5; float g=6.2832*fract(S.y+n*.37), fo=(.45+1.1*uAgitado+.75*uHora.z)*(.55+.7*fract(S.z+n*.61)); // cada onda que chega bate na pedra
	  o.xz+=vec2(cos(g),sin(g))*(R*(.8+.25*S.w)+f*1.3*fo); o.y=altura((modelMatrix*vec4(o,1.)).xz)+fo*(5.2*f-4.6*f*f); T=(.45+1.*f)*(.7+.6*S.w)*(.7+.5*uAgitado); a=f<1.2?smoothstep(7.,17.,distance((modelMatrix*vec4(o,1.)).xyz,uCam))*mix(.6,.95,uAgitado)*(1.-f*f/1.44)*smoothstep(0.,.05,f):0.; cor=mix(vec3(.97,1.,.98),${hex("#7d9db6")},uEscuro); }
	 else if(t>6.5){ // borrifo da crista que está quebrando; o "raio" é a direção do mar
	  float sb=2.+7.*uAgitado+4.5*uHora.z, sc=12.*(1.-fract(fila((modelMatrix*vec4(o,1.)).xz+uVi.xz)))+12.*step(.62,S.w); f=fract(uT*.75+S.x); vec2 d=vec2(cos(R),sin(R)); o.xz+=d*(sc-.4-f*.8)+vec2(-d.y,d.x)*(S.y-.5)*7.; float H=(.18+1.05*uAgitado+.75*uHora.z)*.75*mix(.25,1.,sc/sb);
	  o.y=H*.8+(2.6*f-2.4*f*f)*(.25+.5*uAgitado+.6*uHora.z)*(.4+S.z); T=(.3+.7*f)*(.6+.7*S.z)*(.8+.5*uHora.z); a=.95*smoothstep(.25,.8,uAgitado)*(1.-f*f)*smoothstep(0.,.12,f)*step(sc,sb)*smoothstep(1.,3.,sc)*smoothstep(6.,16.,distance((modelMatrix*vec4(o,1.)).xyz,uCam)); cor=mix(vec3(.97,1.,.98),${hex("#7d9db6")},uEscuro); }
	 else if(t<3.){ f=fract(uT*.16+S.x); o+=vec3((S.y-.5)*2.*R,f*7.5*S.w+.2,(S.z-.2)*7.+f*4.); T=1.6+f*4.; a=.2*sin(3.1416*f); cor=mix(vec3(.93,1.,1.),${hex("#6f93b5")},uEscuro); }
	 else if(t<4.){ f=fract(uT*.05*(1.+.4*S.w)+S.x); o+=vec3((S.y-.5)*2.*R+f*8.*ve+sin(f*16.+S.z*6.)*.9,-f*R*2.1,(S.z-.5)*2.*R+cos(f*13.+S.y*6.)*.8); T=mix(.34,.13,mi); a=smoothstep(0.,.06,f)*smoothstep(1.,.9,f); cor=mix(${hex("#7fae4e")},${hex("#e2a64a")},S.w)*mix(1.,.3,uEscuro); vU.x*=.4+.6*abs(sin(uT*2.6+S.x*20.)); vU.x/=max(.3,abs(cos(uT*1.7+S.y*9.))); }
	 else if(t<5.){ o+=vec3(sin(uT*.31+S.x*40.)*2.+S.y*R,1.2+1.3*sin(uT*.43+S.z*30.)+S.w*2.5,cos(uT*.27+S.y*40.)*2.+S.z*R); T=mix(.85,.36,mi)*(1.-uAPe*.62*smoothstep(60.,12.,distance((modelMatrix*vec4(o,1.)).xz,uCam.xz))); a=uHora.x*(1.-uHora.z)*pow(.5+.5*sin(uT*(1.1+S.w)+S.x*50.),3.); cor=${hex("#e4ff7a")}*1.25; som=1.; }
	 else if(t<6.){ f=fract(uT*.08+S.x); o+=vec3((S.y-.5)*2.4*R+sin(uT+S.z*9.)*.4,f*R*2.6,(S.z-.5)*2.4*R); T=.75*(1.-.5*f); a=sin(3.1416*f)*(.3+.7*uEscuro)*(.6+.4*sin(uT*5.+S.w*40.)); cor=mix(${hex("#b48cff")},${hex("#7fe0ff")},step(.5,S.w))*1.2; som=1.; }
	 else { vec3 cx=vec3(44.,11.,44.); o=mod(S.xyz*cx+vec3(uT*.7*ve,sin(uT*.2+S.w*30.)*.6,uT*.22)-uCam-uVi*vec3(1.,0.,1.),cx)-cx*.5+uCam; o.y=.5+mod(S.y*11.+sin(uT*.23+S.x*20.),11.)*.8; float d=length(o-uCam); T=.022+.03*S.w*S.w; a=smoothstep(6.,11.,d)*smoothstep(27.,19.,d)*max(0.,.25+.6*sin(uT*.9+S.w*60.))*(1.-uHora.z)*(1.-uNevoa*.8)*mix(.75,.55,uHora.x); cor=mix(uCorAstro,${hex("#9dfff0")},uHora.x); som=1.; }
	 vec4 w=t>6.&&t<7.?vec4(o,1.):modelMatrix*vec4(o,1.), e=viewMatrix*w; float dist=length(w.xyz-uCam); vZ=-e.z; e.xy+=uv*T*(t>6.&&t<7.?1.:max(1.,dist*mix(.0024,.0011,mi)/T)); if(som<.5) cor=mix(cor,uCorNevoa,clamp(uNevoa*(1.-exp(-dist*.008)),0.,1.)); a*=1.-som*clamp(uNevoa*dist*.004,0.,1.);
	 vC=vec4(cor*a,som>.5?0.:a); gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*e; }`,
	`uniform sampler2D uProf; uniform vec3 uTela; varying vec2 vU; varying vec4 vC; varying float vZ,vT;
	void main(){ float d=length(vU); if(d>1.) discard; float z=texture2D(uProf,gl_FragCoord.xy/uTela.xy).w, m=z>.1?smoothstep(0.,1.6,z-vZ+.8):1.; // some aos poucos ao encostar numa pedra, sem linha de corte
	 if(vT>.9&&vT<1.5||vT>6.9){ // respingo: um punhado de gotas soltas, cada uma do seu tamanho
	  vec2 q=vU*3.1+4., c=floor(q); float g=fract(vT)*97., r=sorte(c+g), s=(1.-smoothstep(.5,1.,d))*step(.3,r), e=length(q-c-.5-.28*vec2(sorte(c+g+3.)-.5,sorte(c+g+7.)-.5)*2.), R=.05+.17*fract(r*7.)*(1.-.5*d); s*=1.-smoothstep(R,R+.05+fwidth(q.x),e); gl_FragColor=vec4(vC.rgb,vC.a)*s*m;${FIM} return; }
	 if(vT<2.5) d+=(ruido(vU*1.7+vZ*.01+vec2(uT*.3,vT*7.))-.5)*(vT<.5?.5:.9)+(ruido(vU*5.+uT*.4)-.5)*(vT<.5?.0:.35); d=max(d,0.); float s=vT>2.5&&vT<3.5?step(d,.8):vT>3.5&&vT<6.5?(1.-d)*(1.-d)*.6+smoothstep(.3,.0,d):smoothstep(1.,.15,d); gl_FragColor=vec4(vC.rgb,vC.a)*s*m;${FIM}}`,
	{ depthWrite: false, blending: 5, blendEquation: 100, blendSrc: 201, blendDst: 205, blendEquationAlpha: 100, blendSrcAlpha: 201, blendDstAlpha: 205 });
function particulas(emissores, grupo, semente) {
	const r = J.sorteio(semente), l = []; for (const e of emissores) for (let i = 0; i < e.n; i++) l.push([e.raio > 99 && e.tipo === "fumaca" ? 0 : r(), e.x, e.y, e.z, e.raio, TIPOS[e.tipo], e.raio > 99 && e.tipo === "fumaca" ? r() * .3 / e.n + i / e.n : r(), r(), r(), r()]);
	if (!l.length) return null; l.sort((a, b) => a[0] - b[0]);
	const g = new J.BufferGeometry(), b = quadrado.attributes; g.setAttribute("position", b.position), g.setAttribute("uv", b.uv), g.setIndex(quadrado.index);
	for (const [k, i, q] of [["aLugar", 1, 4], ["aTipo", 5, 1], ["aSorte", 6, 4]]) { const t = new Atributo(new Float32Array(l.flatMap((v) => v.slice(i, i + q))), q); t.isInstancedBufferAttribute = true, t.meshPerAttribute = 1, g.setAttribute(k, t); }
	g.isInstancedBufferGeometry = true, g.instanceCount = l.length; const m = poe(g, peleParticula, 6.8, grupo); m.total = l.length; return m;
}
const poeira = particulas([{ tipo: "polen", x: 0, y: 0, z: 0, raio: 1, n: 520 }], cena, 5);
for (const R of REGIOES) R.particulas = particulas(R.emissores, R.grupo, 90 + R.id);
function mexeParticulas() { const k = { nao: 0, poucas: .4, muitas: 1 }[Q.particulas]; for (const m of [poeira, ...REGIOES.map((R) => R.particulas)]) if (m) m.visible = k > 0, m.geometry.instanceCount = Math.ceil(m.total * k); for (const R of REGIOES) if (R.particulas && R.longe) R.particulas.visible = false; }
