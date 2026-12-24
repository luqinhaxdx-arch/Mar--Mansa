// ======================================================== céu: cores do jogo, sol, lua, estrelas e nuvens de tempestade
const ceu = poe(new J.SphereGeometry(2500, 48, 32), material(
	`varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+uCam,1.); }`,
	`uniform vec3 uLua,uCadente; uniform float uFaseLua; varying vec3 vD;
	float giro(vec2 d,float esc,float sob){ return ruido(d*esc+vec2(sob,sob*.7)); }
	void main(){ vec3 d=normalize(vD); float e=degrees(asin(clamp(d.y,-1.,1.))), az=degrees(atan(d.x,-d.z)); vec2 h=normalize(d.xz);
	 float N=uHora.x,E=uHora.y,T=uHora.z, e0=e; e+=(ruido(vec2(az*.157,e*.9))-.5)*.5;
	 vec3 c=mix(uCeu[0],uCeu[1],smoothstep(0.,1.3,e));
	 c=mix(c,uCeu[2],smoothstep(1.,4.2,e)); c=mix(c,uCeu[3],smoothstep(3.6,8.,e));
	 c=mix(c,uCeu[4],smoothstep(7.,17.,e)); c=mix(c,uCeu[5],smoothstep(17.,60.,e));
	 // estrelas, com brilho piscando
	 if(N>.03){ vec2 q=vec2(az*cos(radians(e0)),e0)/1.05, i=floor(q); float s=sorte(i+3.), t=sorte(i+17.7), g=max(fwidth(q.x),fwidth(q.y));
	  vec2 o=vec2(.2+.6*sorte(i+9.1),.2+.6*sorte(i+5.3)); float r=.018+.07*t*t*t, dd=length(q-i-o);
	  c+=vec3(.85,.97,1.)*step(.42,s)*(1.-smoothstep(r,r+g*1.2,dd))*(.6+.4*sin(uT*1.8+s*60.))*N*(1.-T*.94)*smoothstep(.2,2.5,e0)*min(1.,.35+t);
	  vec2 a=uCadente.xy, p=vec2(az,e0)-a, dir=normalize(vec2(sign(sin(a.x*7.)),-.42)); float u=dot(p,dir), w=abs(dot(p,vec2(-dir.y,dir.x))), k=uCadente.z*9.;
	  if(uCadente.z>0.&&uCadente.z<1.) c+=vec3(.9,1.,1.)*smoothstep(k-3.4,k,u)*step(u,k)*(1.-smoothstep(.015,.05,w))*sin(uCadente.z*3.1416)*N*(1.-T); }
	 // sol
	 float a=degrees(acos(clamp(dot(d,uSol),-1.,1.))), sol=(1.-N)*(1.-T*.98); vec3 cs=mix(${hex("#ffda8c")},${hex("#ff9f63")},E);
	 c=mix(c,cs,.5*exp(-a*a/70.)*sol); c=mix(c,mix(${hex("#fff0be")},${hex("#ffd08a")},E),.75*exp(-a*a/16.)*sol); c=mix(c,${hex("#fffce4")},.6*exp(-a*a/4.)*sol);
	 c=mix(c,mix(${hex("#fffef5")},${hex("#fff3cf")},E),(1.-smoothstep(1.02,1.07,a))*sol);
	 // lua, com a fase de verdade do dia
	 float b=degrees(acos(clamp(dot(d,uLua),-1.,1.))), lua=N*(1.-T*.92);
	 if(b<16.&&lua>.01){ c=mix(c,${hex("#53cffa")},.16*exp(-b*b/40.)*lua); c=mix(c,${hex("#70cef9")},.42*exp(-b*b/9.)*lua); c=mix(c,${hex("#d1fffc")},.5*exp(-b*b/2.6)*lua);
	  vec3 X=normalize(cross(vec3(0,1,0),uLua)), Y=cross(uLua,X); vec2 m=vec2(-dot(d,X),dot(d,Y))/sin(radians(1.08)); float r=length(m);
	  float f=uFaseLua, k=cos(6.2832*f), borda=sqrt(max(0.,1.-m.y*m.y))*k; float acesa=f<.5?step(borda,m.x):step(m.x,-borda); if(abs(f-.5)<.03) acesa=1.;
	  float mancha=.10*smoothstep(.55,.62,ruido(m*2.3+4.))+.07*smoothstep(.6,.66,ruido(m*4.7+9.));
	  c=mix(c,mix(${hex("#3a628c")},${hex("#edfefb")}*(1.-mancha),acesa),(1.-smoothstep(.97,1.03,r))*lua); }
	 // nuvens de tempestade em três camadas recortadas
	 if(T>.002){ for(int i=0;i<3;i++){ float fi=float(i), o=uT*.012*(1.+fi*.4);
	  float gomos=abs(giro(h,26.+fi*9.,o*3.)*2.-1.)*.75+abs(giro(h,70.+fi*11.,o*5.)*2.-1.)*.3, larga=giro(h,7.,o+fi*5.)-.5;
	  float l=1.9+1.75*fi+larga*2.6-gomos*1.1+(1.-T)*9., m=smoothstep(l,l+.09,e0);
	  vec3 cb=i==0?${hex("#5c7d94")}:i==1?${hex("#3d5674")}:${hex("#283f60")}; cb=mix(cb,${hex("#0b1a34")},smoothstep(l,l+9.,e0)); cb+=${hex("#8fb1c4")}*.05*(1.-smoothstep(0.,.5,e0-l)); cb=mix(cb,cb*vec3(.3,.36,.5),N*.75);
	  c=mix(c,cb,m*min(1.,T*1.4)); } }
	 float rz=exp(-pow(abs(mod(az-uRaio.y+540.,360.)-180.)/26.,2.)); c+=${hex("#b3cbff")}*uRaio.x*(.05+.3*rz)*smoothstep(-2.,3.,e0);
	 c=mix(c,uCorNevoa,uNevoa*(1.-smoothstep(1.,13.+9.*uNevoa,e0))*.97); c=mix(c,uCorNevoa,uBanco*.98);
	 gl_FragColor=vec4(c,1.-uBrilha*(1.-uNevoa)*(.55*(1.-smoothstep(1.,1.3,a))*sol+.1*(1.-smoothstep(1.,1.3,b))*lua));${FIM}}`, { depthWrite: false, depthTest: false, blending: 0 }), 0);

// ======================================================== nuvens e serras: os desenhos do jogo numa volta de 360 graus
// As serras guardam só "que parte é" em cada canal; a cor entra ao vivo, então elas acompanham a hora do dia.
const VOLTA = 16384, PX_GRAU = VOLTA / 360, TELA = PX_GRAU * 44.6, ESC = TELA / 1160;
function painel(ALT, desenha, frag, ordem, cor) {
	const CHAO = ALT - 24, MEIO = VOLTA / 2, grupo = J.grupo(); cena.add(grupo);
	for (let k = 0; k < 2; k++) {
		const tl = document.createElement("canvas"); tl.width = MEIO, tl.height = ALT;
		const c = tl.getContext("2d");
		for (const volta of [-VOLTA, 0, VOLTA]) c.save(), c.translate(volta - k * MEIO, 0), desenha(c, CHAO), c.restore();
		const tx = new J.Texture(tl);
		cor && (tx.colorSpace = "srgb"), tx.anisotropy = 8, tx.generateMipmaps = true, tx.minFilter = 1008, tx.needsUpdate = true;
		const R = 1500, h = ALT / PX_GRAU * GRAU * R, baixo = -h * (ALT - CHAO) / ALT, p = [], uv = [], id = [];
		for (let i = 0; i <= 64; i++) {
			const a = (k + i / 64 - 1) * PI;
			for (const j of [0, 1]) p.push(sin(a) * R, baixo + j * h, -cos(a) * R), uv.push(i / 64 * (1 - 1 / MEIO) + .5 / MEIO, j);
			if (i) { const b = i * 2; id.push(b - 2, b, b - 1, b - 1, b, b + 1); }
		}
		const m = poe(geometria(p, id, { uv: [uv, 2] }), material(`uniform float uEspelho; varying vec2 vUv; varying float vE; void main(){ vUv=uv; vE=degrees(atan(position.y,1500.)); vec3 p=(modelMatrix*vec4(position,1.)).xyz; p.xz+=uCam.xz*.9; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
			`uniform sampler2D uArte; uniform vec3 uSerra[4],uCorNuvem; uniform float uEspelho; varying vec2 vUv; varying float vE; void main(){ vec4 t=texture2D(uArte,vUv); ${frag} if(uEspelho<0.) gl_FragColor.a*=.55; ${FIM}}`,
			{ depthWrite: false, depthTest: false }, { uArte: { value: tx } }), ordem, grupo); ordem > 1 && m.layers.enable(4); // só as serras entram no espelho d'água
	}
	return grupo;
}
const PARTES = 8, passo = VOLTA / PARTES, meioTela = VOLTA / 2 - TELA / 2;
const nuvens = painel(640, (c, CHAO) => {
	const r = J.sorteio(71), i = 287 * ESC, y = (f) => CHAO - i * (1 - f), l = ESC;
	for (let s = 0; s < PARTES; s++) {
		const x0 = meioTela + s * passo, g = s % 2 ? .12 : 0;
		c.globalAlpha = .8;
		J.nuvemRisco(c, x0 + TELA * (.27 + g), y(.3), -l * .8, .3), J.nuvemRisco(c, x0 + TELA * (.6 + g), y(.24), l * .8, -.2);
		J.nuvemRisco(c, x0 + TELA * .93, y(.5), l * .6, .12), J.nuvemRisco(c, x0 + TELA * .17, y(.56 - g), -l * .56, .15);
		for (let k = 0; k < 6; k++) c.globalAlpha = .86, J.nuvemFofa(c, x0 + TELA * r(), CHAO - i * (.08 + .05 * r()), l * (.25 + .5 * r()), r);
	}
	c.globalAlpha = 1;
}, `float p=(1.-uHora.x*.86)*(1.-uHora.z*.96); gl_FragColor=vec4(nevoa(t.rgb*uCorNuvem,900.,vE*7.),t.a*p);`, 1, true);
painel(384, (c, CHAO) => {
	const veste = (cont, esc, cores) => { for (let s = 0; s < PARTES; s++) c.save(), c.translate(meioTela + s * passo, 0), J.montanhas(c, TELA, CHAO, s * 2.7, cont + s % 3 * 2, esc, cores), c.restore(); };
	veste(9, ESC * 1.82, ["#ff0000", "#00ff00"]), veste(13, ESC * 1.04, ["#0000ff", "#000000"]);
}, `vec3 c=uSerra[0]*t.r+uSerra[1]*t.g+uSerra[2]*t.b+uSerra[3]*max(0.,1.-t.r-t.g-t.b);
	c=mix(c,mix(uCeu[0],uCeu[1],.3),(1.-smoothstep(-.1,2.1,vE))*mix(.66,.3,uEscuro)); c+=${hex("#b3cbff")}*uRaio.x*.12;
	gl_FragColor=vec4(nevoa(c,1100.,vE*5.),t.a);`, 1.2, false);

// ======================================================== raio e estrela cadente
const raio = poe(geometria(new Float32Array(3 * 2 * 60), Array.from({ length: 58 * 6 }, () => 0)), material(
	`void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(uCam.x,0.,uCam.z),1.); }`, `void main(){ gl_FragColor=vec4(.86,1.,1.,min(1.,uRaio.x*2.2));${FIM}}`, { depthWrite: false, depthTest: false }), 1.1);
function novoRaio(k) {
	const r = J.sorteio(k * 97 + 13), az = -cam.az + (r() - .5) * .62, R = 1350, p = [], id = [], alto = R * .19;
	U.uRaio.value.y = az / GRAU;
	const ramo = (a, y, ate, larg, filhos) => {
		const N = filhos ? 15 : 6;
		for (let i = 0; i <= N; i++) {
			const w = larg * (1 - .6 * i / N), b = p.length / 3;
			for (const s of [-1, 1]) p.push(sin(a + s * w) * R, y, -cos(a + s * w) * R);
			i && id.push(b - 2, b, b - 1, b - 1, b, b + 1);
			if (filhos && i % 5 === 3) ramo(a, y, y * .45, larg * .5, 0);
			a += (r() - .5) * .022 + (filhos ? .002 : .006 * Math.sign(r() - .5)), y += (ate - y) / (N + 1 - i) * (.7 + .5 * r());
		}
	};
	ramo(az, alto, -4, .0011, 1);
	raio.geometry.dispose(), raio.geometry = geometria(p, id);
}
function mexeCeu(t) {
	nuvens.rotation.y = -t * .0004 - viagem.andou * .00006, raio.visible = tempo.clarao > .02;
	const k = floor(t / 13), r = J.sorteio(k * 31 + 7), ini = r() * 9; // uma estrela cadente de vez em quando
	U.uCadente.value.set((-cam.az + (r() - .5) * .6) / GRAU, 4 + r() * 4, r() < .6 ? (t - k * 13 - ini) / 1.1 : 0);
}
