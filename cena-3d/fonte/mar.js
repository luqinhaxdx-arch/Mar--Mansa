// ======================================================== superfície do mar
{
	const p = [0, 0, 0], id = [], voltas = 288, aneis = [];
	for (let r = .3; r < 2400; r *= r < 3 ? 1.09 : r < 110 ? 1.028 : 1.09) aneis.push(r);
	aneis.forEach((r, i) => {
		for (let j = 0; j < voltas; j++) {
			const a = j / voltas * 2 * PI, q = 1 + i * voltas + j, q2 = 1 + i * voltas + (j + 1) % voltas;
			p.push(cos(a) * r, 0, sin(a) * r);
			i ? id.push(q - voltas, q2 - voltas, q, q, q2 - voltas, q2) : id.push(0, q2, q);
		}
	});
	const g = new J.BufferGeometry();
	g.setAttribute("position", new J.Float32BufferAttribute(p, 3)), g.setIndex(id);
	poe(g, material(`varying vec3 vP; void main(){ vP=position; vP.xz+=uCentro.xz; vP.y=malha(vP.xz); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, `
	${GLSL_SOMBRA} uniform sampler2D uReflexo; uniform float uReflexoBom; uniform vec3 uBarco,uCasco,uBoia,uAstro,uCorAstro,uCorAgua; uniform float uForcaAgua; uniform vec2 uTrilha[16]; uniform vec4 uMancha[3]; varying vec3 vP;
	// linhas claras das cristas, como as faixas desenhadas do jogo, mas presas na água (não giram com a câmera)
	float relevo(vec2 p,float esc){
		vec2 q=p/esc; q+=.55*vec2(ruido(q*.7+uT*.05),ruido(q*.7+7.3-uT*.04));
		return ruido(q*.62+vec2(uT*.045,0.))*3.1+ruido(q*1.7-vec2(0.,uT*.06))*.8+mareta(p-uVi.xz)*.9/esc;
	}
	vec3 faixas(vec2 p,vec2 dx,vec2 dy,float esc,float e){
		float f=relevo(p,esc), w=abs(relevo(p+dx,esc)-f)+abs(relevo(p+dy,esc)-f)+1e-4, r=fract(f), d=min(r,1.-r)/w;
		// traço de pincel: engrossa, afina e some; de cima fica mais curto e leve
		float tr=ruido(p/esc*1.15+vec2(3.,uT*.05)), forca=smoothstep(mix(.18,.46,smoothstep(.2,.5,e)),.78,tr), g=.45+1.1*forca;
		float linha=(1.-smoothstep(g,g+.95,d))*(1.-smoothstep(.22,.6,w))*smoothstep(0.,.3,forca);
		return vec3(linha,mix(r,.5,smoothstep(.2,.7,w)),sorte(vec2(floor(f),3.)));
	}
	void main(){
		if(uCostaOn>.5){ vec2 k=costa(vP.xz); if(k.x<6.5&&k.y>.15) discard; } // aqui quem aparece é a água rasa de costa.js
		if(noCasco(vP)||noBote(vP)) discard;
		vec3 V=uCam-vP; vec2 M=vP.xz+uVi.xz; float dist=length(V.xz), e=V.y/max(length(V),.01);
		vec3 c=mix(${hex("#8fd6c9")},${hex("#61c8c3")},smoothstep(.002,.016,e));
		c=mix(c,${hex("#2aa9a7")},smoothstep(.012,.04,e)); c=mix(c,${hex("#0b8a91")},smoothstep(.035,.085,e));
		c=mix(c,${hex("#046c7d")},smoothstep(.08,.17,e)); c=mix(c,${hex("#0d8790")},smoothstep(.25,.75,e));
		float o=log2(max(dist,14.)/14.), i=floor(o), m=smoothstep(.25,.75,o-i);
		vec2 px=dFdx(vP.xz), py=dFdy(vP.xz); vec3 f=mix(faixas(M,px,py,2.6*exp2(i),e),faixas(M,px,py,2.6*exp2(i+1.),e),m);
		// cor de cada região (turquesa nas ilhas do sul, roxo na fossa...)
		c=mix(c,uCorAgua*(.35+.65*dot(c,vec3(.25,.65,.1))/.2),uForcaAgua*mix(1.,.45,smoothstep(.05,.004,e)));
		c*=.86+.26*f.y+.1*(f.z-.5);
		float al=altura(vP.xz);
		c+=mix(${hex("#0c9d9f")},uCorAgua,uForcaAgua)*max(0.,al)*.7;
		// entardecer e noite pintam a água com as mesmas camadas do jogo
		float g=smoothstep(.0,.3,e); float L=uEscuro;
		c=mix(c,g<.48?mix(${hex("#fd9171")},${hex("#b6597a")},g/.48):mix(${hex("#b6597a")},${hex("#473679")},(g-.48)/.52),uHora.y*(1.-uHora.z)*mix(.5,.3,g));
		c=mix(c,mix(${hex("#14406f")},${hex("#0a2a50")},g)+${hex("#1d6f86")}*max(0.,al)*.5,L*.84);
		c=mix(c,mix(mix(${hex("#5fe3da")},${hex("#e5fff2")},smoothstep(.09,.01,e)),${hex("#3f8fae")},L*.8),f.x*mix(.62,.5,smoothstep(.3,.8,e))*(1.-.35*L));
		// cristas brancas do mar agitado
		if(uAgitado>.03){ float cr=ruido(M*vec2(.9,1.5)+uT*.25)*.45+ruido(M*3.7-uT*.4)*.33+ruido(M*9.-uT*.7)*.22, lim=mix(1.,.5,uAgitado);
			c=mix(c,mix(${hex("#f2fff7")},${hex("#9fc3d6")},L),smoothstep(lim,lim+.09,al+cr*.5-.12)*smoothstep(.47,.53,cr)*.8*uAgitado*smoothstep(230.,90.,dist)); }
		// manchas de pesca (manchas.js): cardume agitado, água funda, pedras e algas
		for(int k=0;k<3;k++){ vec4 z=uMancha[k]; if(z.z<.5) continue; vec2 d=vP.xz-z.xy; float r=length(d)/z.z; if(r>1.5) continue; float tp=floor(z.w), dn=(1.-smoothstep(.6,1.,r+(ruido(M*.17+tp*9.)-.5)*.6))*fract(z.w)*1.02;
			if(tp<1.5){ float ch=ruido(M*2.4+uT*vec2(1.1,-.8))*.5+ruido(M*5.7-uT*vec2(1.5,-1.2))*.32+ruido(M*11.+uT*2.1)*.18; c=mix(c,c*vec3(.62,.86,.95),dn*.55); float bo=smoothstep(.57,.645,ch+.1*dn-.05)*dn*smoothstep(260.,60.,dist); c=mix(c,mix(${hex("#f4fff8")},${hex("#8fb9cc")},L),bo*.72); }
			else if(tp<2.5) c=mix(c,c*vec3(.2,.4,.62),dn*.82);
			else { float mo=smoothstep(.4,.6,ruido(M*.5+3.)), m2=smoothstep(.45,.62,ruido(M*1.3)); c=mix(c,mix(${hex("#2c7a5c")},mix(${hex("#3c4a34")},${hex("#6d6a3a")},m2),mo)*(1.-.7*L),dn*(.38+.34*mo)); } }
		// brilho do sol na água
		vec2 S=normalize(uAstro.xz), D=-V.xz/dist; float lado=abs(S.x*D.y-S.y*D.x), frente=step(0.,dot(S,D));
		float lg=.05+.12*smoothstep(150.,8.,dist), alvo=exp(-lado*lado/(lg*lg))*frente*smoothstep(.26,.1,e)*(1.-uHora.z*.93)*mix(1.,.8,uHora.x);
		vec2 gl=vec2(S.x*vP.x+S.y*vP.z,S.x*vP.z-S.y*vP.x)/max(1.,dist*.03);
		float br=ruido(gl*vec2(3.4,.8)+vec2(uT*.5,uT*.12))*.62+ruido(gl*vec2(7.,1.9)-uT*vec2(.4,.2))*.38;
		float cint=smoothstep(.7,.75,br+alvo*.13)*alvo, luzir=cint+alvo*.1*smoothstep(10.,120.,dist)+f.x*.1*(1.-.5*L); // luzir = quanto este ponto brilha no filtro
		c=mix(c,uCorAstro,alvo*.28*smoothstep(10.,120.,dist));
		c=mix(c,mix(uCorAstro,${hex("#fffee6")},.65-.4*uHora.y),cint*.95);
		// barco: reflexo, sombra e espuma em volta do casco
		vec2 uv=gl_FragCoord.xy/uTela.xy; float on=ruido(vP.xz*4.+uT*.8)-.5;
		float lg2=smoothstep(25.,180.,dist), on2=ruido(vec2(vP.x*.35,vP.z*.12)+uT*.35)-.5; vec2 ds=mix(vec2(on*.012,on*.004),vec2(on2*.008,abs(on2)*.045+on*.006),lg2); float forca=mix(.42,.34,smoothstep(25.,90.,dist)), lr=0.;
		if(uReflexoBom>.5){ // espelho d'água: entorta com a inclinação da onda, borra com a distância e a agitação, e reflete mais quanto mais rasante o olhar
			vec2 inc=vec2(altura(vP.xz+vec2(.35,0.))-al,altura(vP.xz+vec2(0.,.35))-al); ds=ds*.55+inc*vec2(.09,.13)*smoothstep(160.,12.,dist); lr=clamp(.35+dist*.004+uAgitado*1.6+abs(on)*.7,0.,4.); forca=mix(forca*1.02,.62,pow(1.-clamp(e,0.,1.),14.))*(1.-.3*uAgitado); }
		vec4 rf=(textureLod(uReflexo,uv+ds,lr)*2.+textureLod(uReflexo,uv+ds*1.5+vec2(.0012,.003),lr)+textureLod(uReflexo,uv+ds*.6-vec2(.0012,.003),lr))*.25; c=mix(c,rf.rgb/max(rf.a,.001)*mix(vec3(.62,.86,.9),vec3(.74,.92,.94),uReflexoBom),rf.a*forca*(1.-.4*uHora.z));
		vec4 s=uMSombra*vec4(vP,1.); vec2 b=vP.xz-uBarco.xy; float ca=cos(uBarco.z), sa=sin(uBarco.z);
		vec2 q=vec2(ca*b.x-sa*b.y,sa*b.x+ca*b.y); q.x-=uCasco.x;
		c*=1.-.34*(1.-.85*uEscuro)*(1.-sombraBarco(s.xyz,.002)); if(dist>40.) c*=1.-.3*(1.-.8*uEscuro)*(1.-sombraIlha(vP));
		float fx=q.x/uCasco.y, lz=uCasco.z*sqrt(max(0.,1.-pow(max(0.,fx),1.9)))*(1.-.36*smoothstep(-.5,-1.,fx));
		float dc=fx>1.?length(vec2(q.x-uCasco.y,q.y)):fx<-1.?length(vec2(q.x+uCasco.y,max(0.,abs(q.y)-uCasco.z*.64))):abs(q.y)-lz;
		c*=1.-.3*exp(-max(dc,0.)*2.2);
		float es=ruido(q*vec2(3.2,5.)+uT*vec2(.5,.2)); 
		c=mix(c,${hex("#edfff6")},.9*(1.-smoothstep(.0,.035,dc-.2*es*es+.02))*smoothstep(.3,.42,es));
		c=mix(c,${hex("#c8fff1")},.5*smoothstep(.055,.0,abs(dc-.36-.22*es-.05*sin(uT*1.3)))*step(.45,es));
		// rastro: duas ondas em V e a espuma do motor, enquanto o barco navega
		if(uVel>.01){ float kt=clamp(-q.x/4.5,0.,14.99); int it=int(kt); vec2 ta=uTrilha[it], tb=uTrilha[it+1]; float reto=(tb.x-ta.x)/4.5; q.y=(q.y-mix(ta.x,tb.x,smoothstep(0.,1.,fract(kt))))/sqrt(1.+reto*reto); float vale=mix(ta.y,tb.y,fract(kt)); /* o rastro segue por onde o barco passou */ float at=-q.x-uCasco.y, V=uVel; vec2 r=vec2(q.x+uVi.y,q.y); float bruma=ruido(r*vec2(.45,1.5))*.42+ruido(r*vec2(1.3,3.7))*.33+ruido(r*vec2(3.4,8.5))*.25;
			if(at>-uCasco.y*1.7){ float lado=abs(q.y), k=max(0.,at+uCasco.y*1.55), ab=uCasco.z*.55+k*.235, fim=exp(-k*.026)*vale;
				float fio=exp(-pow((lado-ab-.35*(bruma-.5)*min(k,4.))/(.1+k*.021),2.)); c=mix(c,mix(${hex("#effff8")},${hex("#8fc0d4")},uEscuro),smoothstep(.0,.05,bruma*.75+fio*.62-.72+.2*fim)*smoothstep(.03,.15,fio)*.9*V*vale);
				c+=${hex("#2fb7b0")}*.35*(1.-.7*uEscuro)*exp(-pow((lado-ab*.8)/(.4+k*.06),2.))*fim*V;
				if(at>0.){ float mei=uCasco.z*.5+at*.045, dn=(1.-smoothstep(mei*.5,mei,lado))*vale; c=mix(c,${hex("#8ff0e2")}*(1.-.75*uEscuro),dn*.4*exp(-at*.03)*V);
					c=mix(c,mix(${hex("#f4fffb")},${hex("#9cc6d8")},uEscuro),smoothstep(.0,.06,dn*.5*(.35+fim*.65)+.22*exp(-at*.12)+bruma*.8-.8)*step(.001,dn)*.92*V); } }
			c=mix(c,mix(${hex("#ffffff")},${hex("#a9cfdf")},uEscuro),V*smoothstep(.5,.0,dc)*smoothstep(-.2,.9,fx)*smoothstep(.3,.5,bruma)); }
		float rb=length(vP.xz-uBoia.xy); for(int k=0;k<3;k++){ float a=fract(uT*.42+float(k)/3.); 
			c=mix(c,${hex("#f5ffec")},uBoia.z*(1.-a)*.8*(1.-.5*uEscuro)*(1.-smoothstep(.012,.035,abs(rb-.14-a*.6)))); }
		// pingos de chuva
		if(uChuva>.02&&dist<70.){ for(int k=0;k<2;k++){ vec2 g2=M*(k==0?1.3:2.1)+float(k)*7.3, ci=floor(g2); float s0=sorte(ci), tt=uT*1.5+s0*13., a=fract(tt), s1=sorte(ci+floor(tt)*1.7);
			float d2=length(fract(g2)-.3-.4*vec2(s1,s0))/(k==0?1.3:2.1); c=mix(c,${hex("#cafaff")},uChuva*(1.-a)*.3*(1.-smoothstep(.012,.03+dist*.0012,abs(d2-a*.2)))*smoothstep(60.,18.,dist)*step(.5,s1)); } }
		// pontinhos de luz do mar à noite
		if(uHora.x>.05){ vec2 g3=M*.62+vec2(0.,uT*.05), ci=floor(g3); float s0=sorte(ci+2.), pis=pow(.5+.5*sin(s0*50.+uT*(.7+s0)),3.), d3=length(fract(g3)-.2-.6*vec2(sorte(ci+8.),sorte(ci+4.)));
			luzir+=uHora.x*step(.62,s0)*pis*(1.-smoothstep(.02,.1,d3))*smoothstep(75.,20.,dist);
			c+=uHora.x*step(.62,s0)*pis*(${hex("#00b4fe")}*.5*(1.-smoothstep(.0,.13,d3))+${hex("#72fff4")}*(1.-smoothstep(.02,.045,d3)))*smoothstep(75.,20.,dist); }
		// clarão do lampião em volta do barco
		if(uForcaLamp>.01){ vec2 dl=vP.xz-uLamp.xz; float fl=1./(1.+dot(dl,dl)*.16), tr=smoothstep(.42,.62,ruido(vP.xz*vec2(1.6,5.)+vec2(uT*.5,uT*.3)));
			c+=${hex("#ffa845")}*uForcaLamp*fl*(.13+.4*tr*smoothstep(.5,.1,e)); luzir+=uForcaLamp*fl*tr*.35*smoothstep(.5,.1,e); }
		c+=${hex("#b3cbff")}*uRaio.x*.09;
		c=mix(c,uCeu[0],.55*smoothstep(500.,2100.,dist)); { vec4 vg=vagaLuz(vP); c=mix(c,vg.rgb,vg.a); luzir+=vg.a*.55; } c=nevoa(c,dist,0.);
		gl_FragColor=vec4(c,1.-clamp(luzir,0.,1.)*(1.-.8*uNevoa)*uBrilha);${FIM}}`, { blending: 0 }), 2);
}

// ======================================================== peixes em silhueta
const peixes = []; let vulto, novoVulto; // vulto: a sombra do peixe fisgado, guiada por pescada.js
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
	const vs = `uniform vec3 uNado; varying vec3 vP; void main(){ vec3 p=position; float f=.5-p.x; p.z+=sin(uNado.x-f*4.5)*uNado.y*f*f; vP=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
		// vale a distância do ponto da água por onde ele é visto: cais, barco e gente na frente tampam o peixe, a água não
		vec3 R=vP-uCam; if(R.y<-.01&&uCam.y>.6){ float k=clamp((uCam.y-.55)/-R.y,0.,1.); vec4 s=projectionMatrix*viewMatrix*vec4(uCam+R*k*.985,1.); gl_Position.z=s.z/s.w*gl_Position.w; } }`;
	const fs = `uniform vec3 uNado; varying vec3 vP; void main(){
		// só aparecem através da superfície: somem na vista rasante e quanto mais fundo, mais fracos
		vec3 R=vP-uCam; float fundo=max(0.,-vP.y), a=smoothstep(.07,.34,-R.y/length(R))*.7*exp(-fundo*.17);
		if(vP.y>altura(vP.xz)||a<.01) discard;
		gl_FragColor=vec4(mix(${hex("#03384a")},${hex("#022538")},smoothstep(2.,8.,fundo))*(1.-.7*uEscuro),a*(uNado.z<0.?1.:max(0.,1.-uVel*5.))*(1.-uNevoa*.5)*abs(uNado.z));${FIM}}`;
	const cria = (g, tam, o, ref = peixes.length + 1) => {
		const m = material(vs, fs, { depthTest: true, depthWrite: false, stencilWrite: true, stencilFunc: 517, stencilRef: ref, stencilZPass: 7681, stencilFail: 7680, stencilZFail: 7680 });
		m.uniforms = { ...U, uNado: { value: new J.Vector3(0, .13, 1) } };
		const malha = poe(g, m, 4); malha.scale.setScalar(tam); peixes.push({ malha, nado: m.uniforms.uNado.value, tam, ...o });
	};
	const r = J.sorteio(903);
	// cardume pequeno, médios soltos e dois grandes lá embaixo
	for (let i = 0; i < 15; i++) cria(comum, .46 + r() * .24, { raio: 5.2 + r() * 1.8, fundo: 2 + r() * 1.7, vel: .15, fase: -3.5 + r() * .75, alto: .14, seed: r() * 9 });
	for (let i = 0; i < 7; i++) cria(alto, .34 + r() * .14, { raio: 3.4 + r() * 1.1, fundo: 1.2 + r() * .8, vel: -.19, fase: 6.6 + r() * .6, alto: .1, seed: r() * 9 });
	for (let i = 0; i < 4; i++) cria(comum, 1.2 + r() * .5, { raio: 7.5 + r() * 3, fundo: 3.4 + r() * 1.6, vel: -.085, fase: i * 1.6 + r(), alto: .25, seed: r() * 9 });
	cria(grande, 3.1, { raio: 9.5, fundo: 5.4, vel: .062, fase: 3.6, alto: .4, seed: 1 }), cria(grande, 4.6, { raio: 13, fundo: 7, vel: -.04, fase: 1.1, alto: .5, seed: 5 });
	cria(comum, 1, {}), vulto = peixes.pop(), vulto.malha.visible = false, vulto.geo = comum; novoVulto = (g, ref) => { cria(g, 1, {}, ref); const v = peixes.pop(); v.malha.visible = false; return v; };
}
function nada(t) {
	for (const p of peixes) {
		const a = p.fase + p.vel * t, raio = p.raio + .5 * sin(t * .21 + p.seed), s = Math.sign(p.vel);
		p.malha.position.set(cos(a) * raio, -p.fundo + p.alto * sin(t * .5 + p.seed), sin(a) * raio * .85);
		const folga = p.tam > 2 ? 5 + p.tam * 2.6 : 2 + p.tam * 1.4, some = suave(folga, folga + 4, lonjura(p.malha.position.x, p.malha.position.z)); // no raso ele vai sumindo: tubarão só no fundo, longe da areia
		p.malha.visible = some > .01, p.malha.rotation.y = -a - s * PI / 2 + .12 * sin(t * .7 + p.seed);
		p.nado.set(t * (2.2 + 3.4 / sqrt(p.tam)) + p.seed, .15, some);
	}
}

