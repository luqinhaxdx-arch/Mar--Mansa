// ======================================================== a casa por dentro: um cenário separado, com carregamento
// Enquanto ele está dentro, o mar e as ilhas não são desenhados: quadroLar() faz o quadro inteiro no lugar de quadro().
// Usa as medidas da ilha (antes da ESCALA): x para a direita, z positivo para a porta da rua. Os cômodos são as faces de dentro das paredes.
// Parede, chão e teto levam m.com({ vento: 1 }): são sólidos, nunca somem, e a câmera não passa por eles (solidos()). O resto se desmancha perto da câmera.
const LAR = {
	alto: 3.75, rodape: .2, meio: [6.5, 4.9], porta: [0, 4.9], porao: [.97, -4.87], chega: [0, 2.3, PI], // porao: a porta que desce; meio: do centro até as paredes de fora
	cam: { dist: 7.8, alvo: 2.5, el: .3, folga: .18, fov: [52, 58] }, // folga: distância da parede; fov: a lente, um pouco mais aberta quando falta espaço
	comodos: {
		sala: { nome: "Sala", caixa: [-6.5, 1.86, -.32, 4.9], cor: "#f5e4c0", luz: [-2.7, 2.95, 2.2] },
		cozinha: { nome: "Cozinha", caixa: [2.02, 6.5, -.82, 4.9], cor: "#f3dc9c", luz: [4.1, 2.95, 2.4] },
		corredor: { nome: "Corredor", caixa: [.08, 1.86, -4.9, -.32], cor: "#efe0c2", luz: [.97, 3.1, -2.6] },
		quarto: { nome: "Quarto", caixa: [-6.5, -.08, -4.9, -.48], cor: "#b9d8d3", luz: [-3.65, 1.35, -4.4] },
		banheiro: { nome: "Banheiro", caixa: [2.02, 6.5, -4.9, -.98], cor: "#d5e8e3", luz: [4.2, 3.1, -2.9] }
	},
	// centro, para que lado ela olha (para dentro), largura, altura e cômodo; mesma conta de janelas da casa por fora
	janelas: [[-3.6, 1.7, 4.9, 0, -1, 1.3, 1.15, "sala"], [4.2, 1.7, 4.9, 0, -1, 1.3, 1.15, "cozinha"], [-6.5, 1.7, 2.1, 1, 0, 1.25, 1.15, "sala"], [6.5, 1.75, 2, -1, 0, 1.2, 1.1, "cozinha"], [-3, 1.75, -4.9, 0, 1, 1.15, 1.15, "quarto"], [4.2, 2.15, -4.9, 0, 1, .95, .8, "banheiro"]],
	vista: { sobra: 1.4, longe: 22, perto: .5, porta: 2.75, fora: [3.4, 2.2] }, // janelas vivas: folga em volta do recorte, a que distância fica a paisagem e as medidas da casa por fora
	quadro: [-3.4, 2.56, 1.26], conchas: [-1.15, 1.12, -.17], relogio: [-6.5, 2.35, 3.5]
};
// paredes de dentro: eixo em que corre, linha do meio, de onde até onde vai e o vão [centro, largura, altura]
const DIVISAS = { quarto: ["z", 0, -4.9, -.32, [-2.2, 1.42, 2.45]], banheiro: ["z", 1.94, -4.9, -.9, [-2.3, 1.42, 2.45]], cozinha: ["z", 1.94, -.9, 4.9, [1.9, 2.3, 2.55]], tv: ["x", -.4, -6.5, .08], fogao: ["x", -.9, 1.94, 6.5], passagem: ["x", -.4, .08, 1.86, [.97, 1.78, 2.55]] };
const ALTOS = [[-6.34, -5.26, -.32, .1], [3.99, 4.81, -.82, -.03], [5.3, 6.4, -.82, -.2], [-2.2, -.52, -4.9, -4.15]]; // móveis altos, que também seguram a câmera: estante, geladeira, armário e guarda-roupa
Object.assign(LAR, { divisas: DIVISAS, altos: ALTOS });
// dentro: ele está na casa ou no porão; porao: só no porão. planta e aqui são as medidas e o cenário onde ele está agora; regiao, cena e coisas são sempre os da casa
const lar = { dentro: false, porao: false, troca: false, pronto: false, obra: null, ilha: null, cena: new J.Scene(), regiao: null, comodo: "sala", planta: LAR, aqui: null };
const PAREDES = Object.values(DIVISAS), uCorte = { value: Array(PAREDES.length * 2).fill(0) }; // de cada parede de dentro: quanto sumiu; e de que lado está a câmera (o que passa de 1 é quanto some também o que está encostado do lado dele)
const uLar = { uCorte, uAcesa: { value: 0 }, uDia: { value: 1 }, uCorDia: { value: V3(1, 1, 1) }, uSolLar: { value: V3() }, uFora: { value: V3() }, uVista: { value: null }, uOlho: { value: Array.from({ length: 6 }, () => V3()) }, uTvTela: { value: null }, uTv: { value: V3() }, uCorTv: { value: V3() }, uQuadro: { value: null }, uPonteiros: { value: V3() } }; // uFora: neblina, clarão do raio e tempestade do lado de fora
const comodoEm = (x, z) => { let bom, md = 1e9; for (const [n_, { caixa: [a, b, c, d] }] of Object.entries(lar.planta.comodos)) { const q = max(a - x, x - b, 0) + max(c - z, z - d, 0); if (q < md) md = q, bom = n_; } return bom; };

// ---------- luz de dentro: claridade que entra por cada janela, sol no chão e, no escuro, as lâmpadas
const v3 = (l) => `vec3(${l.map(n).join()})`, v4 = (l) => `vec4(${l.map(n).join()})`;
const peleLar = material(`attribute vec3 aMais; varying vec3 vP,vL,vN,vCor,vM; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vL=position; vN=mat3(modelMatrix)*normal; vCor=color; vM=aMais; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_SOMBRA + `
	varying vec3 vP,vL,vN,vCor,vM; uniform float uAcesa,uDia; uniform sampler2D uVista,uTvTela,uQuadro; uniform vec3 uOlho[6],uTv,uCorTv,uPonteiros; uniform vec3 uFora,uCorDia,uSolLar,uLuz,uDono,uCorAgua; uniform vec2 uCorte[${PAREDES.length}];
	float noComodo(vec3 p,vec4 c,float sobra){ vec2 d=max(max(c.xz-p.xz,p.xz-c.yw),0.); return 1.-smoothstep(0.,sobra,length(d)); }
	// pingos no vidro: os miúdos ficam parados, os grandes escorrem; cada um entorta a paisagem
	vec3 pingos(vec2 u){ vec2 desv=vec2(0.); float luz=0.; for(int k=0;k<3;k++){ float fk=float(k); vec2 g=u*(k==0?vec2(17.,17.):k==1?vec2(9.,5.):vec2(6.,3.2))+fk*3.7; float col=floor(g.x), v=k==0?0.:.12+.5*sorte(vec2(col,fk+3.)); g.y+=uT*v+5.*sorte(vec2(col,fk+9.)); vec2 id=floor(g), f=fract(g)-.5; float s=sorte(id+fk*7.); if(s>uChuva*(k==0?.75:.6)) continue;
		vec2 p=f-(vec2(sorte(id+4.),sorte(id+9.))-.5)*.5; p.y*=k==0?1.:.55; float r=length(p), a=(k==0?.12:.17)*(.6+.6*s), m=smoothstep(a,a*.55,r); if(k>0){ float ra=smoothstep(.05,.0,abs(p.x))*step(0.,p.y)*smoothstep(.45,.0,p.y); m=max(m,ra*.35); } desv+=p/a*m*.05; luz+=m*(.08+.3*smoothstep(a*.7,0.,length(p-vec2(-.3,.35)*a))); } return vec3(desv,luz); }
	void main(){
		float dist=length(vP-uCam), pt=sorte(floor(gl_FragCoord.xy)*.017);
		if(uPasso<.5||uPasso>1.5){ // parede de dentro na frente dele: some do rodapé para cima, junto com o que está encostado nela do lado da câmera
			vec3 q=(vP-vec3(0.,3.,0.))/${n(ESCALA)}; ${PAREDES.map(([eixo, meio, a, b], i) => `{ float m=${eixo === "x" ? "q.z" : "q.x"}-(${n(meio)}), u=${eixo === "x" ? "q.x" : "q.z"}, f=uCorte[${i}].x; if(u>${n(a - .12)}&&u<${n(b + .12)}&&abs(m)<${n(meio === -.9 ? .97 : .85)}){ if(vM.y>.5){ if(abs(m)<.2&&q.y>.21&&q.y<3.6&&abs(u)<${n((eixo === "x" ? LAR.meio[0] : LAR.meio[1]) - .1)}&&pt<max(f,1.-smoothstep(.5,1.3,dist))) discard; } else if(q.y>.045&&pt<f*(m*uCorte[${i}].y>-.02?1.:abs(uCorte[${i}].y)-1.)) discard; } }`).join("\n\t\t\t")}
		}
		if(vM.y<.5&&(uPasso<.5||uPasso>1.5)){ // móvel colado na câmera, ou entre ela e ele, abre um buraco
			if(pt>smoothstep(.75,1.5,dist)) discard;
			vec3 e=uDono-uCam, r=vP-uCam; float L=length(e), t=dot(r,e)/L; if(t>0.&&t<L-.9&&pt>max(.1*smoothstep(1.6,2.8,dist),smoothstep(.8,1.5,length(r-e*t/L)))) discard;
		}
		vec3 N=normalize(vN), V=normalize(uCam-vP); { vec3 G=cross(dFdx(vP),dFdy(vP)); if(dot(G,V)<0.) G=-G; if(dot(N,G)<0.) N=-N; }
		APOIO(N,vP)
		if(vM.x>.5&&vM.x<1.5){ // vidro: o céu e o mar lá de fora, com o horizonte no lugar certo
			vec3 e=vec3(0.), w0=vec3(0.), o=vec3(0.), r=vec3(0.); vec2 m=vec2(1.), cel=vec2(-1.);
			${LAR.janelas.map(([x, y, z, nx, nz, w, h], i) => `if(abs(vL.${nx ? "x" : "z"}-(${n(nx ? x : z)}))<.3&&abs(vL.${nx ? "z" : "x"}-(${n(nx ? z : x)}))<${n(w / 2 + .05)}){ e=uOlho[${i}]; w0=${v3([x, y, z])}; o=${v3([-nx, 0, -nz])}; r=${v3([nz, 0, -nx])}; m=vec2(${n(w * LAR.vista.sobra)},${n(h * LAR.vista.sobra)}); cel=vec2(${n(i % 3)},${n(floor(i / 3))}); }`).join("\n\t\t\t")}
			vec3 c; float y=-V.y; if(cel.x>-.5){ // a ilha de verdade: o vidro acha o ponto lá longe e procura onde ele estava na última imagem desta janela
				vec3 rd=vL-(uCam-vec3(0.,3.,0.))/${n(ESCALA)}; rd/=max(.05,dot(rd,o)); vec3 q=vL+rd*${n(LAR.vista.longe)}-e, P=e+q*(dot(w0-e,o)/max(.05,dot(q,o))); vec2 u=vec2(dot(P-w0,r),P.y-w0.y)/m+.5; vec3 pg=uChuva>.03?pingos(vec2(dot(vL-w0,r),vL.y-w0.y)*1.6):vec3(0.);
				u=clamp(u-pg.xy,.006,.994); c=texture2D(uVista,(cel+u)/vec2(3.,2.)).rgb*(1.-.12*min(1.,uChuva))+pg.z*mix(vec3(.16,.2,.26),vec3(.75,.85,.88),uDia);
			} else { c=y<0.?mix(uCorBruma,uCorAgua*1.3*mix(vec3(1.),vec3(.16,.24,.36),1.-uDia),smoothstep(0.,.25,-y)):mix(uCeu[0],uCeu[3],smoothstep(0.,.5,y)); c+=uFora.y*.35; c=mix(c,uCorNevoa,uFora.x*.7); }
			c+=.08*pow(max(0.,1.-abs(dot(N,V))),3.)*(uDia+.3*uAcesa); c+=vec3(.035)*step(.93,fract((vL.x+vL.z+vL.y*.7)*1.1))*uDia; c+=vec3(.05,.032,.016)*uAcesa*(1.-.6*abs(vL.y-1.7)); gl_FragColor=vec4(c,1.-.16*uDia*uBrilha);${FIM} return; }
		vec3 tinta=vCor; if(vM.x>2.5){
			if(vM.x<3.5){ vec2 u=vec2(vL.x-(${n(-3.4 - .12)}),vL.y-${n(.55 + .4)})/vec2(.56,.46)+.5; float tr=max(0.,1.-(uTv.x-uTv.y)*2.6), g=sorte(floor(u*vec2(110.,84.))+floor(uTv.x*24.)); u.x+=(sorte(vec2(floor(u.y*60.),floor(uTv.x*20.)))-.5)*(.002+.06*tr); // chuvisco ao trocar de canal
				vec3 c=pow(texture2D(uTvTela,u).rgb,vec3(2.2)); c=mix(c,vec3(g*.7),tr*.85+.025); c*=.9+.1*sin(u.y*330.); c*=1.-.9*dot(u-.5,u-.5); c+=.16*smoothstep(.3,.0,length((u-vec2(.24,.8))*vec2(1.,1.7)))*uDia; gl_FragColor=vec4(c*(1.05+.03*sin(uTv.x*37.)),1.-.4*uAcesa*uBrilha);${FIM} return; }
			if(vM.x<4.5){ vec2 u=vec2(vL.x,vL.y)-${`vec2(${n(LAR.quadro[0])},${n(LAR.quadro[1])})`}; u/=${n(LAR.quadro[2])}; vec2 a=u.y>-.36?vec2(u.x/1.02+.5,(u.y/.59+.5)*(296./384.)+88./384.):vec2(u.x/.8+.5,((u.y+.535)/.138+.5)*(88./384.)); if(N.z>.5) tinta=pow(texture2D(uQuadro,a).rgb,vec3(2.2)); }
			else { vec2 u=vec2(${n(LAR.relogio[2])}-vL.z,vL.y-${n(LAR.relogio[1])})/.25; float r=length(u), a=atan(u.x,u.y); tinta=${hex("#fbf3e0")}; float h=abs(fract(a/6.28318*12.+.5)-.5)/12.*6.28318*r; tinta=mix(tinta,${hex("#7a5a44")},smoothstep(.03,.018,h)*step(.74,r)*step(r,.9)); tinta=mix(tinta,${hex("#4a9aa8")},smoothstep(.02,.0,abs(r-.62)-.008));
				for(int i=0;i<2;i++){ float p=i==0?uPonteiros.x:uPonteiros.y; vec2 d=vec2(sin(p),cos(p)); float l=dot(u,d), t=abs(u.x*d.y-u.y*d.x); tinta=mix(tinta,i==0?${hex("#b94a45")}:${hex("#33454c")},smoothstep(.02,.0,t-(i==0?.055:.035)*(1.-l*.6))*step(-.12,l)*step(l,i==0?.5:.76)); } tinta=mix(tinta,${hex("#dba03c")},step(r,.08)); }
		}
		float so=uSombraOn>.5?sombraBarco((uMSombra*vec4(vP+N*.05,1.)).xyz,.0016):1., ao=oclusao(); vec3 luz=vec3(0.);
		{ float teto=max(0.,-N.y); vec3 base=mix(vec3(.13,.16,.27),mix(vec3(.62,.6,.6),uCorDia,.3)*.8,uDia); luz+=base*(.82+.18*N.y+.1*teto); } // claridade geral
		luz+=mix(vec3(.05,.06,.1),vec3(.34,.31,.25),max(uDia,uAcesa*.6))*max(0.,dot(N,uLuz))*so;
		${LAR.janelas.map(([x, y, z, nx, nz, w, h, c]) => `{ vec3 d=${v3([x + nx * .1, y, z + nz * .1])}-vL; float q=dot(d,d); vec3 l=d/sqrt(q); luz+=uCorDia*uDia*${n(w * h * 2.6)}*max(0.,-dot(l,${v3([nx, 0, nz])}))*max(0.,dot(N,l)*.75+.25)/(1.+q)*noComodo(vL+N*.06,${v4(LAR.comodos[c].caixa)},1.4)*mix(.75,1.,so);
			${nz < 0 || nx > 0 ? `{ float t=${nz < 0 ? `(${n(z)}-vL.z)/uSolLar.z` : `(${n(x)}-vL.x)/uSolLar.x`}; vec3 b=vL+uSolLar*t; vec2 u=vec2(${nz < 0 ? `b.x-(${n(x)})` : `b.z-(${n(z)})`},b.y-${n(y)}), k=abs(u)-vec2(${n(w / 2)},${n(h / 2)}); float bl=.02+.03*t, s=smoothstep(bl,-bl,max(k.x,k.y))*smoothstep(.02,.02+bl,abs(u.x))*smoothstep(.02,.02+bl,abs(u.y-${n(h * .12)})); luz+=vec3(1.25,1.02,.66)*uCorDia*s*step(.05,t)*max(0.,dot(N,uSolLar))*uSolLar.y*uDia*1.5*(1.-uFora.z)*(1.-uFora.x*.8)*noComodo(vL+N*.06,${v4(LAR.comodos[c].caixa)},.1); }` : ""} }`).join("\n\t\t")}
		if(uAcesa>0.){ ${Object.values(LAR.comodos).map(({ luz, caixa }) => `{ vec3 d=${v3(luz)}-vL; float q=dot(d,d); luz+=vec3(1.,.66,.35)*uAcesa*2.3*max(0.,dot(N,d/sqrt(q))*.72+.28)/(1.+q*.42)*noComodo(vL+N*.06,${v4(caixa)},1.2)*mix(.7,1.,so); }`).join("\n\t\t")} }
		if(uAcesa>0.){ vec3 d=vec3(-3.5,.95,.75)-vL; float q=dot(d,d); luz+=uCorTv*uAcesa*(1.1+.12*sin(uTv.x*9.)*sin(uTv.x*5.3))*max(0.,dot(N,d/sqrt(q))*.8+.2)*smoothstep(-.5,.5,vL.z-.1)/(1.+q*.9); } // a televisão ilumina de leve
		vec3 cor=tinta*(1.+(ruido(vL.xz*1.7+vL.y*2.1)-.5)*.07+(ruido(vec2(vL.x+vL.z*.8,vL.y)*vec2(9.,12.))-.5)*.05), c=cor*luz*mix(.42,1.,ao);
		c+=(pow(max(0.,dot(N,normalize(uLuz+V))),26.)*.05*so+pow(1.-abs(dot(N,V)),4.)*max(0.,N.y+.25)*.05)*max(uDia,uAcesa); c+=${hex("#b3cbff")}*uRaio.x*.05;
		float a=1.; if(vM.x>1.5&&vM.x<2.5) c=mix(c,vCor*${v3([1.5, 1.2, .8])},uAcesa), a=1.-.75*uAcesa*uBrilha;
		gl_FragColor=vec4(c,a);${FIM}}`, { vertexColors: true, blending: 0 }, uLar);

// ---------- paredes, chão e teto
function cascaDaCasa(m) {
	const H = LAR.alto, e = .08, R0 = LAR.rodape, [X, Z] = LAR.meio, xq = DIVISAS.quarto[1], xb = DIVISAS.cozinha[1], zt = DIVISAS.tv[1], zf = DIVISAS.fogao[1];
	// uma face de parede: eixo em que corre, plano, para que lado a espessura cresce, de a até b, com vãos [centro, largura, altura]
	const face = (id, eixo, plano, fora, a, b, cor, vaos = []) => m.com({ vento: 1 }, () => {
		const peca = (u0, u1, y0, y1, c, esp = e, sai = 0, q = 0) => u1 - u0 > .005 && m.em(...(eixo === "x" ? [(u0 + u1) / 2, (y0 + y1) / 2, plano + fora * (esp / 2 - sai)] : [plano + fora * (esp / 2 - sai), (y0 + y1) / 2, (u0 + u1) / 2]), () => eixo === "x" ? m.bloco(u1 - u0, y1 - y0, esp, c, .002, { q }) : m.bloco(esp, y1 - y0, u1 - u0, c, .002, { q })); let u = a;
		const cheio = (p, r) => { peca(p, r, 0, H, cor); peca(p, r, 0, R0, TOM.madeiras[2], e + .03, .03); peca(p, r, H - .14, H, TOM.madeiras[2], .05, .05); };
		for (const [c, w, h] of [...vaos].sort((p, q) => p[0] - q[0])) { cheio(u, c - w / 2), peca(c - w / 2, c + w / 2, h, H, cor), peca(c - w / 2, c + w / 2, H - .14, H, TOM.madeiras[2], .05, .05); for (const s of [-1, 1]) { const x = c + s * (w / 2 + .05); peca(x - .06, x + .06, 0, h + .06, TOM.madeiras[1], .06, .05, .03), peca(x - s * .05 - .02, x - s * .05 + .02, 0, h, TOM.madeiras[1], e + .02, .01, .03); } peca(c - w / 2, c + w / 2, h - .02, h + .02, TOM.madeiras[1], e + .02, .01, .03); peca(c - w / 2 - .14, c + w / 2 + .14, h, h + .13, TOM.madeiras[1], .07, .06, .03); u = c + w / 2; } cheio(u, b);
	});
	const { sala, cozinha, corredor, quarto, banheiro } = LAR.comodos, vaoQ = DIVISAS.quarto[4], vaoB = DIVISAS.banheiro[4], vaoC = DIVISAS.cozinha[4];
	face("tv", "x", zt + e, -1, -X, xq + e, sala.cor), face("frente", "x", Z, 1, -X - e, xb, sala.cor, [[0, 1.36, 2.4]]), face("esquerda", "z", -X, -1, zt, Z, sala.cor), face("cozinha", "z", xb - e, 1, zf, Z, sala.cor, [vaoC]);
	face("cozinha", "z", xb + e, -1, zf, Z, cozinha.cor, [vaoC]), face("frente", "x", Z, 1, xb, X + e, cozinha.cor), face("direita", "z", X, 1, zf, Z, cozinha.cor), face("fogao", "x", zf + e, -1, xb, X, cozinha.cor);
	face("quarto", "z", xq + e, -1, -Z, zt + e, corredor.cor, [vaoQ]), face("banheiro", "z", xb - e, 1, -Z, zf, corredor.cor, [vaoB]), face("fundo", "x", -Z, -1, xq, xb, corredor.cor);
	face("quarto", "z", xq - e, 1, -Z, zt, quarto.cor, [vaoQ]), face("tv", "x", zt - e, 1, -X, xq, quarto.cor), face("esquerda", "z", -X, -1, -Z, zt, quarto.cor), face("fundo", "x", -Z, -1, -X - e, xq, quarto.cor);
	face("banheiro", "z", xb + e, -1, -Z, zf, banheiro.cor, [vaoB]), face("fogao", "x", zf - e, 1, xb, X, banheiro.cor), face("direita", "z", X, 1, -Z, zf, banheiro.cor), face("fundo", "x", -Z, -1, xb, X + e, banheiro.cor);
	{ const [c, w, h] = DIVISAS.passagem[4]; m.com({ vento: 1 }, () => { m.em(c, (h + H) / 2, zt, () => m.bloco(w + .02, H - h, .16, corredor.cor, .002, { q: 0 })), m.em(c, h + .02, zt, () => m.bloco(w + .02, .13, .24, TOM.madeiras[1], .03)); }); }
	// miolo das paredes: tampa o rodapé, a faixa de cima e a ponta que encosta na parede de fora, para o corte ficar limpo quando a parede some
	m.com({ vento: 1 }, () => PAREDES.forEach(([eixo, meio, a, b, vao]) => { const p = (u0, u1, y0, y1, c, e_ = .15) => u1 - u0 > .02 && m.em(...(eixo === "x" ? [(u0 + u1) / 2, (y0 + y1) / 2, meio] : [meio, (y0 + y1) / 2, (u0 + u1) / 2]), () => eixo === "x" ? m.bloco(u1 - u0, y1 - y0, e_, c, .002, { q: 0 }) : m.bloco(e_, y1 - y0, u1 - u0, c, .002, { q: 0 })), F = (eixo === "x" ? X : Z) - .1;
		for (const [u, v] of vao ? [[a, vao[0] - vao[1] / 2], [vao[0] + vao[1] / 2, b]] : [[a, b]]) p(u, v, .02, .2, TOM.madeiras[2]); p(a, b, 3.605, 3.74, TOM.madeiras[2]); for (const [u, s] of [[a, 1], [b, -1]]) if (abs(u) < F && !(vao && abs(vao[0] - u) < vao[1] / 2 + .05)) { const N_ = [0, xb, zt, zf].reduce((m_, v) => abs(v - u) < abs(m_ - u) ? v : m_, 9) + s * .201; p(min(N_, N_ + s * .06), max(N_, N_ + s * .06), .2, 3.61, sala.cor); } if (a < -F) p(a, -F, .2, 3.61, sala.cor); if (b > F) p(F, b, .2, 3.61, sala.cor); }));
	// azulejo até a metade no banheiro
	for (const [id, eixo, p, f, a, b] of [["fogao", "x", zf - e, -1, xb + e, X], ["fundo", "x", -Z, 1, xb + e, X], ["direita", "z", X, -1, -Z, zf - e]]) m.com({ vento: 1 }, () => { for (let i = 0, N_ = Math.round((b - a) / .44), w = (b - a) / N_; i < N_; i++) for (let j = 0; j < 3; j++) m.em(...(eixo === "x" ? [a + w * (i + .5), .42 + j * .42, p + f * .012] : [p + f * .012, .42 + j * .42, a + w * (i + .5)]), () => m.bloco(...(eixo === "x" ? [w * .96, .4, .04] : [.04, .4, w * .96]), j === 2 ? "#79b4b8" : "#f4f1e6", .012, { q: .025 })); });
	// chão: tábuas na parte seca, ladrilho na cozinha e no banheiro
	m.com({ vento: 1 }, () => { m.em(0, -.14, 0, () => m.bloco(2 * X + .16, .08, 2 * Z + .16, TOM.escura, .01)); const tabuas = (x0, x1, z0, z1) => { const n_ = Math.round((z1 - z0) / .3), w = (z1 - z0) / n_; for (let j = 0; j < n_; j++) for (let x = x0 - (j * .73 % 1.7); x < x1; x += 1.7) { const a = max(x0, x), b = min(x1, x + 1.7); b - a > .03 && m.em((a + b) / 2, -.05, z0 + w * (j + .5), () => m.bloco(b - a - .012, .1, w - .012, um_de(m, TOM.madeiras), .014, { q: .06 })); } };
	tabuas(-X, xb, zt, Z), tabuas(-X, xq, -Z, zt), tabuas(xq, xb, -Z, zt);
	const ladrilho = (x0, x1, z0, z1, c) => { const a = Math.round((x1 - x0) / .5), b = Math.round((z1 - z0) / .5), w = (x1 - x0) / a, d = (z1 - z0) / b; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) m.em(x0 + w * (i + .5), -.05, z0 + d * (j + .5), () => m.bloco(w - .014, .1, d - .014, c[(i + j) % 2], .014, { q: .035 })); };
	ladrilho(xb, X, zf, Z, ["#efe0bf", "#d98d69"]), ladrilho(xb, X, -Z, zf, ["#f4efe2", "#93bfc3"]); });
	// teto de tábuas com vigas
	m.com({ vento: 1 }, () => { for (let i = 0; i < 26; i++) m.em(0, H + .05, (i - 12.5) * .38, () => m.bloco(2 * X + .1, .1, .37, i % 2 ? "#e6c391" : "#dcb680", .02)); for (const x of [-4.9, -1.3, 3.1, 5.2]) m.em(x, H - .08, 0, () => m.bloco(.2, .2, 2 * Z, TOM.ripa, .03)); });
	// forro por trás de tudo: nenhuma fresta entre as peças mostra o vazio
	m.com({ vento: 1 }, () => { m.em(0, H + .2, 0, () => m.bloco(2 * X + .5, .1, 2 * Z + .5, TOM.escura, .002)); for (const s of [-1, 1]) m.em(s * (X + .16), H / 2, 0, () => m.bloco(.1, H + .6, 2 * Z + .5, TOM.escura, .002)), m.em(0, H / 2, s * (Z + .16), () => m.bloco(2 * X + .5, H + .6, .1, TOM.escura, .002)); });
	// portas: a da rua fechada, igual à de fora; quarto e banheiro só têm o vão, sem folha; a do porão fica no fim do corredor
	m.com({ vento: 1 }, () => m.em(0, 0, Z + .06, () => folhaDePorta(m, 1.34, 2.38, [TOM.porta, "#63b0bd"], true), { ry: PI }));
	m.em((xq + xb) / 2, 0, .03 - Z, () => m.com({ vento: 1 }, () => { folhaDePorta(m, 1.1, 2.3, ["#a26a44", "#8f5c3b"]); for (const s of [-1, 1]) m.em(s * .6, 1.18, 0, () => m.bloco(.12, 2.36, .12, TOM.escura, .02)); m.em(0, 2.36, 0, () => m.bloco(1.34, .13, .13, TOM.escura, .02)); m.em(0, 1.62, .06, () => { m.bloco(.5, .26, .04, TOM.madeiras[0], .02), m.em(.02, 0, .015, () => peixeDePau(m, .42, TOM.porta, TOM.porta2)); }); }));
	// janelas, com cortina
	LAR.janelas.forEach(([x, y, z, nx, nz, w, h, c]) => m.em(x, y, z, () => { janela(m, w, h, { venezianas: false, flores: false }); if (c !== "banheiro") { m.vara([-w * .8, h / 2 + .3, .16], [w * .8, h / 2 + .3, .16], .02, TOM.ripa, 6); for (const s of [-1, 1]) m.pano((u, v) => [s * (w * .78 - u * w * .27), h / 2 + .3 - v * (h + .55), .16 + .035 * sin(u * 16)], 14, 2, c === "quarto" ? "#f1d9a0" : c === "cozinha" ? "#e78a6b" : "#f6efdc"); } }, { ry: Math.atan2(nx, nz) }));
	paredesDaCasa(m);
	{ for (const c of ["sala", "cozinha"]) { const [x, , z] = LAR.comodos[c].luz; m.em(x, 0, z, () => pendente(m, H)); } for (const c of ["corredor", "banheiro"]) { const [x, , z] = LAR.comodos[c].luz; m.em(x, H - .12, z, () => m.com({ luz: 2 }, () => m.bola(.2, .13, .2, "#ffeec0", { n: 9, q: 0 }))); } }
}
// ---------- monta tudo aos poucos; o mapa de andar é o mesmo da ilha, tirado das próprias peças
function* montaLar() {
	const G = J.grupo(lar.cena), casca = massa(23), dentro = massa(57); G.scale.setScalar(ESCALA), G.position.y = 3; cascaDaCasa(casca), yield; moveisDaCasa(dentro), yield; const coisas_ = coisasDaCasa(); yield;
	const a = poe(casca.geo(), peleLar, 2, G), b = poe(dentro.geo(), peleLar, 2.1, G); a.layers.enable(3), b.layers.enable(3), b.layers.enable(5); while (!fazGato(5)) yield; gato.onde === "casa" && G.add(gato.raiz), gato.raiz.position.set(gato.x, gato.y, gato.z), gato.raiz.rotation.y = gato.giro; lar.cena.updateMatrixWorld(true);
	const terra = { chaoEm: () => 0, aguaEm: () => 20, areia: () => 0, naTrilha: () => 0, passo: .5 }, C = { terra, assentos: dentro.assentos, pecas: [[casca.P, casca.I], [dentro.P, dentro.I], ...coisas_], pisos: [], troncos: [], volumes: [], caixa: [-6.9, 6.9, -5.3, 5.3] };
	lar.regiao = { nome: "Casa do pescador", modelo: G, chaoAPe: C, mato: [] }; C.mapa = yield* mapaDeAndar(lar.regiao); yield* medePoleiros(dentro.P, dentro.I, undefined); C.mapa.coberto.fill(1), C.pecas = [], C.pronta = true, lar.triangulos = (casca.I.length + dentro.I.length) / 3, lar.pronto = true;
}
const montaLarJa = () => { lar.obra ??= montaLar(); while (!lar.pronto && !lar.obra.next().done); };

// ---------- câmera. Primeiro, as contas de espaço livre, que as cenas com enquadramento próprio usam para escolher um lado aberto
const solidos = () => lar.planta.solidos ??= [...Object.values(lar.planta.divisas).flatMap(([eixo, meio, a, b, vao]) => (vao ? [[a, vao[0] - vao[1] / 2], [vao[0] + vao[1] / 2, b]] : [[a, b]]).filter(([u, v]) => v - u > .03).map(([u, v]) => eixo === "x" ? [u, v, meio - .08, meio + .08] : [meio - .08, meio + .08, u, v])), ...lar.planta.altos];
function raioNoLar(x, z, dx, dz, cheio, tudo = solidos()) { // quanto dá para andar em linha reta sem chegar perto de nada sólido
	const f = lar.planta.cam.folga, [X, Z] = lar.planta.meio, S_ = lar.planta.salao; let q = cheio; if (S_ && !noCantinho(x)) { if (dx) q = min(q, ((dx > 0 ? S_.x1 - f : S_.x0 + f) - x) / dx); if (dz) q = min(q, ((dz > 0 ? S_.z - f : f - S_.z) - z) / dz); q = min(q, ateOTanque(x, z, dx, dz, f)); } else { if (dx) q = min(q, ((dx > 0 ? X - f : f - X) - x) / dx); if (dz) q = min(q, ((dz > 0 ? Z - f : f - Z) - z) / dz); }
	for (const [a, b, c, d] of tudo) {
		const g = min(f, max(a - x, x - b, c - z, z - d) - .01); if (g < 0) continue; // encostado demais: a folga cede para o braço não começar já preso
		let t0 = 0, t1 = q; for (const [o, v, i, j] of [[x, dx, a - g, b + g], [z, dz, c - g, d + g]]) { if (abs(v) < 1e-6) { if (o <= i || o >= j) t1 = -1; continue; } const p = (i - o) / v, r = (j - o) / v; t0 = max(t0, min(p, r)), t1 = min(t1, max(p, r)); }
		if (t1 > t0) q = t0;
	}
	return max(0, q);
}
// olha também para os lados: encolhe aos poucos antes de uma quina, em vez de dar um tranco
function chaoLivre(p, az, cheio) { let q = cheio; for (let i = -6; i <= 6; i++) { const a = az + i * .07; q = min(q, raioNoLar(p.x, p.z, sin(a), cos(a), cheio) + abs(i) * .9); } return q; }
const livreNoLar = (p, az, el, cheio) => { const ce = cos(el); return chaoLivre(p, az, cheio * ce) / ce; };
function ladoLivreNoLar(p, az, quer_) { let bom = az, m = 0; for (let i = 0; i < 36; i++) { const a = az + (i % 2 ? 1 : -1) * floor((i + 1) / 2) * .1, l = chaoLivre(p, a, quer_); if (l > m + .02) m = l, bom = a; if (l >= quer_ - .01) break; } return volteia(bom); }
// A câmera guarda o ângulo e a distância que quem joga escolheu. As paredes de dentro não empurram: a que fica na frente some (cortaParedes).
// Só as paredes de fora, o chão e o teto seguram o braço. Como isso é uma caixa sem quinas para dentro, ele encolhe e estica sempre aos poucos, sem salto.
function bracoNoLar(p, d, cheio, folga, macio = 0) { if (lar.planta.braco) return lar.planta.braco(p, d, cheio, folga, macio); const { meio: [X, Z], alto } = lar.planta; let q = cheio; for (const [o, v, lo, hi] of [[p.x, d[0], folga - X, X - folga], [p.y, d[1], .3, alto - .14 - folga], [p.z, d[2], folga - Z, Z - folga + (d[2] > .1 && lar.planta.recuo ? lar.planta.recuo(p.x + d[0] / d[2] * (Z - p.z)) : 0)]]) { if (abs(v) < 1e-5) continue; const t = max(0, ((v > 0 ? hi : lo) - o) / v), k_ = macio * min(q, t), h = max(0, k_ - abs(q - t)); q = min(q, t) - (k_ ? h * h / (4 * k_) : 0); } return max(0, q); }
function cortaParedes(c, p, dt) { // some a parede entre a câmera e ele, e também a que a câmera está para atravessar
	PAREDES.forEach(([eixo, meio, a, b], i) => { const V = uCorte.value, [cu, cn, pu, pn] = eixo === "x" ? [c.x, c.z - meio, p.x, p.z - meio] : [c.z, c.x - meio, p.z, p.x - meio], entre_ = (u) => u > a - .7 && u < b + .7; let quer_ = 0, lado = Math.sign(V[i * 2 + 1]) || 1, junto = abs(V[i * 2 + 1]) - 1;
		if (!lar.porao) quer_ = +(cn * pn < 0 && entre_(cu + (pu - cu) * cn / (cn - pn)) || abs(cn) < .32 && cu > a - .2 && cu < b + .2); if (quer_ && (abs(cn) > .3 || V[i * 2] < .05)) lado = Math.sign(cn) || 1;
		const J_ = cn * pn < 0 && abs(pn) > 1.25 ? 1 : 0; junto = dt >= 1 || V[i * 2] < .05 ? J_ : max(0, limita(junto + limita(J_ - junto, 4 * dt), 1)); V[i * 2 + 1] = lado * (1 + junto); V[i * 2] = dt >= 1 ? quer_ : limita(V[i * 2] + (quer_ ? 6.5 : -3.6) * dt, 1); if (V[i * 2] < 0) V[i * 2] = 0; });
}
function cameraLar(dt) {
	const L_ = lar.planta, C = L_.cam, p = aPe.pivo, ja = dt >= 1, vai_ = (v) => ja ? 1 : 1 - exp(-dt * v), naCama_ = !!aPe.senta?.A.cama && aPe.senta.fase !== "vai", retrato = $("rosto").hidden && $("roupas").hidden || aPe.ritmo > .2 ? naCama_ ? .62 : 0 : 1; aPe.retrato = entre(aPe.retrato || 0, retrato, vai_(naCama_ ? 2.2 : 7)); const alvoY = aPe.y + k(entre(C.alvo, 2.3, aPe.retrato) + .25) - .3 * rotina.tomba, cheio = k(entre(C.dist * (L_.salao ? 1 + .3 * suave(L_.salao.x0, L_.salao.x0 + 3.5, aPe.x) : 1), 4.3, aPe.retrato)); // no salão ela fica um pouco mais longe
	if (L_.prende) [p.x, p.z] = L_.prende(aPe.x, aPe.z, .29); else p.x = limita(aPe.x, L_.meio[0] - .29), p.z = limita(aPe.z - .3 * rotina.tomba, L_.meio[1] - .29); p.y = ja ? alvoY : entre(p.y, alvoY, vai_(aPe.ar ? 3.5 : 9)); aPe.lado = 0;
	{ // andando de costas para uma parede de fora, a vista escorrega de leve para o lado que tem espaço; quem mexe na câmera manda, e parado ela não se move
		const v = (a) => bracoNoLar(p, [sin(aPe.az + a), 0, cos(aPe.az + a)], 3, C.folga), aperto = 1 - suave(.8, 2.4, v(0)), quer_ = ja || aPe.parado < .6 || aPe.ritmo < .15 || retrato || aPe.senta ? 0 : aperto * limita((v(.5) - v(-.5)) * 3 + (aPe.foge || 0) * .4, 1) * .65; aPe.foge = ja ? 0 : entre(aPe.foge || 0, quer_, vai_(3)); aPe.az = volteia(aPe.az + aPe.foge * dt * (ja ? 0 : 1)); }
	const ce = cos(aPe.el), d = [sin(aPe.az) * ce, sin(aPe.el), cos(aPe.az) * ce], livre = bracoNoLar(p, d, cheio, C.folga, .5); aPe.dist = min(bracoNoLar(p, d, cheio, .1), entre(aPe.dist, livre, vai_(livre < aPe.dist ? 20 : 4)));
	const q = aPe.dist, c = V3(p.x + d[0] * q, p.y + d[1] * q, p.z + d[2] * q), lift = L_.porCima ? max(0, L_.porCima(c.x, c.z) - c.y) : 0; aPe.sobe = entre(aPe.sobe || 0, lift, vai_(9)); if (!L_.porCima) aPe.sobe = 0; c.y += aPe.sobe; // o aquário não segura a câmera: ela passa por cima dele
	const W = lar.aqui.modelo.matrixWorld, f = max(0, 2 - q), lado = ($("roupas").hidden || innerWidth < 900 ? 0 : .5 * aPe.retrato) + .4 * (1 - suave(.7, 2.3, q)) * (1 - aPe.retrato), olho = V3(p.x - d[0] * f, p.y - d[1] * f, p.z - d[2] * f), lx = d[2] / ce * lado, lz = -d[0] / ce * lado; // perto demais, ela olha por cima do ombro dele
	c.x += lx, c.z += lz, olho.x += lx, olho.z += lz; if (L_.prende) prendeCamera(c), cortaArco(c, p, dt); else { const [X, Z] = L_.meio; c.x = limita(c.x, X - .1), c.z = max(.1 - Z, min(Z - .1 + (L_.recuo ? L_.recuo(c.x) : 0), c.z)); } cortaParedes(c, p, dt); { const l = Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z), F = U.uFantasma; aPe.some_ = l < .8 || aPe.some_ && l < .98; F.value = ja ? +!aPe.some_ : max(0, limita(F.value + (aPe.some_ ? -7 : 5) * dt, 1)); } // colada nele, ele some de uma vez, sem ficar pela metade
	 c.applyMatrix4(W), olho.applyMatrix4(W); L_.filma?.(c, olho, W, dt);
	camera.fov = entre(...C.fov, 1 - suave(.6, 3, q)), camera.updateProjectionMatrix(), camera.position.copy(c), camera.lookAt(olho), camera.updateMatrixWorld(), U.uCam.value.copy(c), U.uDono.value.set(aPe.x, aPe.y + k(1.7), aPe.z).applyMatrix4(W);
}
function sombraDeDentro(C) { // a sombra dos móveis e dele, com a luz de sempre
	const q = camSombra, l = U.uLuz.value; const S_ = lar.planta.salao, [ox, oz] = S_ ? [2 * Math.round(aPe.x / 2) * ESCALA, 2 * Math.round(aPe.z / 2) * ESCALA] : [0, 0]; q.position.copy(l).multiplyScalar(26).add(V3(ox, 3, oz)), q.lookAt(ox, 3, oz), q.left = -15.8, q.right = 15.8, q.bottom = -12, q.top = 12, q.far = 60, q.updateProjectionMatrix(), q.updateMatrixWorld(); U.uMSombra.value.multiplyMatrices(q.projectionMatrix, q.matrixWorldInverse).premultiply(VIES);
	C.overrideMaterial = matSombra, motor.setClearColor(0xffffff, 1), motor.setRenderTarget(sombra), motor.clear(), camSombra.layers.enable(5), motor.render(C, camSombra), camSombra.layers.set(1), C.overrideMaterial = null;
}

// ---------- um quadro inteiro lá dentro
function quadroLar(t, dt, seco, c) {
	if (lar.porao) return quadroPorao(t, dt, seco, c); U.uT.value = t, mede(), passaTempo(seco ? 0 : dt, seco); const L = tempo.escuro, h = tempo.hora, D = uLar.uCorDia.value;
	uLar.uDia.value = 1 - .93 * suave(0, 1, L), uLar.uAcesa.value = suave(.22, .55, max(L, tempo.nevoa * .3)); D.copy(U.uCeu.value[1]).lerp(U.uCorAstro.value, .55); { const q = max(D.x, D.y, D.z, .001); D.multiplyScalar(1 / q); } uLar.uSolLar.value.set(entre(-.3, -.75, suave(7, 17, h)), entre(.5, .72, sin(PI * min(1, max(0, (h - 6) / 12)))), .62).normalize();
	// o pescador usa a pele de sempre: aqui dentro o escuro, a neblina e o raio não chegam nele do mesmo jeito
	const N_ = U.uHora.value; lar.fora = [L, U.uNevoa.value, U.uRaio.value.x, U.uForcaLamp.value, N_.clone()]; uLar.uFora.value.set(U.uNevoa.value, U.uRaio.value.x, N_.z); U.uEscuro.value = L * .5, N_.set(N_.x * .4, N_.y * .5, N_.z * .3), U.uNevoa.value = 0, U.uRaio.value.x *= .3, U.uEspelho.value = 1, U.uCostaOn.value = 0; lar.comodo = comodoEm(aPe.x, aPe.z);
	molhaTudo(t, dt, seco); andar(t, seco ? 0 : dt, c); if (!lar.dentro || lar.porao) return; mexeRosto(t, seco ? 0 : dt, seco); cameraLar(seco ? 1 : dt), mexeVistas(t, seco ? 0 : dt, seco), mexeCasaViva(t, seco), mexeGato(t, seco ? 0 : dt);
	{ const W = lar.regiao.modelo.matrixWorld, a = V3(...LAR.comodos[lar.comodo].luz).applyMatrix4(W), p = U.uDono.value, q = a.clone().sub(p); q.multiplyScalar(min(1, 2.4 / q.length())), U.uLamp.value.copy(p).add(q), U.uForcaLamp.value = uLar.uAcesa.value * .8; const cb = cabecaDele(); if (cb) cb.updateWorldMatrix(true, false), U.uCabeca.value.copy(cb.matrixWorld).invert(); }
	sombraDeDentro(lar.cena);
	pintaEspelho(), preparaApoio(lar.cena); U.uBrilha.value = Q.brilho === "nao" ? 0 : 1, camera.layers.set(0), motor.setClearColor(L > .5 ? 0x07141f : 0x12303a, 1), motor.setRenderTarget(null), motor.clear(), motor.render(lar.cena, camera), passaFiltro(t);
}

// ---------- entrar e sair
function portaPerto() {
	if (aPe.ar || aPe.senta || bordo.fase || varaOcupa() || cata.A) return null; if (lar.porao) return escadaPerto(); if (lar.dentro) { const d = Math.hypot(aPe.x - LAR.porta[0], aPe.z - LAR.porta[1]), e = Math.hypot(aPe.x - LAR.porao[0], aPe.z - LAR.porao[1]); return d < k(2.6) ? { porta: true, d, txt: "Sair de casa" } : e < k(2.4) ? { porta: true, desce: true, d: e, txt: "Descer ao porão" } : null; }
	const P = aPe.regiao.chaoAPe.porta; if (!P) return null; const d = Math.hypot(aPe.x - P.x, aPe.z - P.z); return d < k(1.9) && abs(aPe.y - P.y) < k(.5) ? { porta: true, d, txt: "Entrar na casa" } : null;
}
function poeEle(R, x, z, giro) { // muda o pescador de cenário, em pé e parado
	aPe.regiao = R, aPe.mapa = R.chaoAPe.mapa, R.modelo.add(aPe.gente.raiz), aPe.gente.raiz.visible = true; Object.assign(aPe, { x, z, giro, vx: 0, vz: 0, ritmo: 0, corre: 0, vy: 0, prepara: 0, querPular: 0, ar: false, senta: null, hAntes: undefined, az: volteia(giro + PI), parado: 9 }); desvia(aPe.mapa), aPe.y = chaoDele(aPe.mapa), comecaSeco(), corpo.gesto = null, convida(null), mexeCorpo(U.uT.value, 0);
}
function entraNoLar(x = LAR.chega[0], z = LAR.chega[1], giro = LAR.chega[2]) { montaLarJa(), fechaCadeira(), arrumaCasa(), arrumaSala(), vara.estado !== "costas" && limpaMaos(), lar.ilha = aPe.regiao, lar.dentro = true, lar.aqui = lar.regiao, U.uAPe.value = 1, poeEle(lar.regiao, x, z, giro), cabe(aPe.mapa, aPe.x, aPe.z, aPe.y, k(JEITO.raio) - .02) || poeEle(lar.regiao, ...LAR.chega), aPe.el = LAR.cam.el, camera.near = .12, camera.far = 160, cameraLar(1), vista.nova = true, tv.L = [], arrumaConchas(), gatoEntraEmCasa(), avisa(); }
function saiDoLar() { fechaCadeira(), U.uFantasma.value = 1, gato.vendo = false, gato.visto = 0; const R = lar.ilha, P = R.chaoAPe.porta; lar.dentro = false, tv.lendo = 0, mostraPrevisao(null), aPe.lado = 0, camera.near = .3, camera.far = 4000, camera.fov = JEITO.cam.fov, camera.updateProjectionMatrix(), poeEle(R, P.x, P.z, P.giro), voltaAchados(R), gatoSaiDeCasa(), aPe.el = JEITO.cam.el, aPe.az = foraDaParede(P.giro + PI), cameraAPe(1), avisa(); }
// ao sair, a casa está logo atrás dele: a câmera começa de lado, no primeiro ângulo com espaço livre
function foraDaParede(az) { const p = V3(aPe.x, aPe.y + k(JEITO.cam.alvo), aPe.z), cheio = k(JEITO.cam.dist); let bom = az, m = 0; for (const d of [0, .5, -.5, .8, -.8, 1.1, -1.1, 1.4, -1.4, 1.7, -1.7]) { const l = livreAte(p, az + d, JEITO.cam.el, cheio); if (l > m + .3) m = l, bom = az + d; } return volteia(bom); }
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function trocaCenario(txt, faz) { // tela de carregamento: fecha, prepara o outro lado sem travar, abre
	if (trocando) return; trocando = lar.troca = true; const v = $("veu"); $("carrega").querySelector("b").textContent = txt, v.classList.add("fechado", "carregando"), document.activeElement?.blur?.(), convida(null); await espera(300); const ini = performance.now();
	try { await faz(); } catch (e) { console.error(e); } await espera(max(60, 750 - (performance.now() - ini))); v.classList.remove("fechado", "carregando"), trocando = lar.troca = false, guarda();
}
function usaPorta() {
	if (lar.porao) return trocaCenario("Subindo para a casa", async () => saiDoPorao()); if (lar.dentro && aPe.perto?.desce) return descePorao();
	if (lar.dentro && gato.meu && gato.pronto) return perguntaSaida(); if (lar.dentro) return trocaCenario("Voltando para a ilha", async () => saiDoLar());
	trocaCenario("Entrando na casa", async () => { lar.obra ??= montaLar(); while (!lar.pronto) { const fim = performance.now() + 14; while (!lar.pronto && performance.now() < fim) lar.obra.next(); await espera(0); } if (!lar.aquecida) lar.aquecida = true, await motor.compileAsync?.(lar.cena, camera); entraNoLar(); });
}
