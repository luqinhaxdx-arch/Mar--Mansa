// ======================================================== o porão: outro cenário, embaixo da casa, com o aquário no meio (aquario.js)
// Mesmas medidas da casa: x para a direita, z positivo para a parede da escada. O aquário fica sempre no ponto zero e o cômodo cresce junto com ele.
// Cantos: computador (fundo, à direita) e varas (parede da escada), em computador.js. Falta o lote dos troféus (parede da esquerda).
const PLANOS = [ // meio: do centro até as paredes. tanque: metade do comprimento, metade da largura, canto cortado, areia e linha d'água. cabe: quantos peixes; porte: até que tamanho
	{ meio: [6.2, 4.9], tanque: { a: 1.95, b: 1.18, corte: .64, y0: .5, y1: 1.98 }, cabe: 10, porte: 0 },
	{ meio: [7.3, 5.7], tanque: { a: 2.85, b: 1.55, corte: .84, y0: .5, y1: 2.24 }, cabe: 20, porte: 1 },
	// daqui para cima o tanque fica no salão (salao.js). salao: espaço na frente, dos lados e atrás do vidro, e a altura do teto
	{ meio: [7.3, 5.7], tanque: { a: 4.2, b: 8, corte: 1.9, y0: .5, y1: 4.7 }, cabe: 45, porte: 2, salao: { frente: 5.2, lado: 3.8, fundo: 3.2, alto: 7 } },
	{ meio: [7.3, 5.7], tanque: { a: 8.5, b: 16, corte: 3.6, y0: .5, y1: 8.6 }, cabe: 90, porte: 3, salao: { frente: 7, lado: 4.4, fundo: 3.6, alto: 12 } },
	{ meio: [7.3, 5.7], tanque: { a: 15, b: 30, corte: 6.4, y0: .5, y1: 14.5 }, cabe: 200, porte: 4, salao: { frente: 9.5, lado: 5, fundo: 4, alto: 19 } }
];
const VAO_ESCADA = { larga: 1.5, alto: 2.75, degrau: [.235, .28], sai: .62 }; // sai: quanto a escada avança para dentro do cômodo
const PORAO = { alto: 3.75, cam: { ...LAR.cam, el: .24 }, divisas: {}, altos: [], comodos: {} }, porao = { cena: new J.Scene(), regiao: null, obra: null, pronto: false, nivel: -1, chegando: 0, filme: 0, olha: 0, vistos: 0 };
const uPor = { uTq: { value: [1, 1, 1, 0] }, uTy: { value: [0, 1] }, uEle: { value: V3() }, uCamL: { value: V3() }, uLamps: { value: Array.from({ length: 4 }, () => V3()) }, uEsc: { value: [0, 5, .75, 2.5] }, uTopo: { value: V3() }, uFogo: { value: V3() }, uInteiro: { value: 0 }, uSujo: { value: [0, 0] }, uPano: { value: [0, 0, 0, 0] }, uOnde: { value: [0, 0, 0, 1] }, uSala: { value: [0, 0, 0, 0] }, uVao: { value: [6, 6] }, uArco: { value: 0 } }; // uOnde: o meio do tanque e quanto a água é menos densa nos grandes; uSala e uVao: o salão e a distância entre os lampiões
function medePorao(nivel) {
	const { meio: [X, Z], tanque: T } = PLANOS[nivel], xs = -X + 1.75, P = PORAO; T.c = T.a + T.b - T.corte; Object.assign(P, { meio: [X, Z], tanque: T, xs, porta: [xs, Z - .45], chega: [xs, Z - 1.3, PI], marca: [xs, 1.2, Z - .12], solidos: null, comodos: { porao: { nome: "Aquário", caixa: [-X, X, -Z, Z] } } });
	P.luzes = [[-X + 2.3, 2.98, -Z + 1.6], [X - 1.9, 2.98, -Z + 1.6], [-X + 2.6, 2.98, Z - 1.6], [X - 1.9, 2.98, Z - 1.6]]; uPor.uFogo.value.set(-X + .95, .55, 1.55); P.luzes.forEach((l, i) => uPor.uLamps.value[i].set(...l)); medeSalao(P, PLANOS[nivel]); uPor.uTq.value = [T.a, T.b, T.c, 0], uPor.uTy.value = [T.y0, T.y1], uPor.uEsc.value = [xs, Z, VAO_ESCADA.larga / 2, VAO_ESCADA.alto];
}
// distância até o vidro, por cima: negativa dentro da água
const ateOVidro = (x, z) => { const { a, b, c } = PORAO.tanque; x = abs(x), z = abs(z); return max(x - a, z - b, (x + z - c) * .7071); };
// a câmera pode ficar do outro lado do aquário e olhar através dele; em cima dele, ela sobe
PORAO.recuo = (x) => 1.5 * (1 - suave(.2, .52, abs(x - PORAO.xs))); // o vão da escada também dá lugar para a câmera
PORAO.porCima = (x, z) => { if (PORAO.salao) return 0; const d = ateOVidro(x, z) - .12; return d > 1.5 ? 0 : entre(PORAO.tanque.y1 + .78, .4, suave(0, 1.5, d)); };

// ---------- luz do porão: lampiões, claridade da escada e a luz do aquário, que dança nas paredes
const GLSL_TANQUE = `
uniform vec4 uTq,uEsc,uPano,uOnde,uSala; uniform vec2 uVao; uniform vec2 uTy,uSujo; uniform vec3 uEle,uCamL,uLamps[4],uTopo,uFogo;
// a renda de luz que a água desenha. Repete a cada 1, sem emenda
float renda(vec2 p,float t){ p=mod(p*6.28318,6.28318)-250.; vec2 i=p; float c=1.; for(int n=0;n<RENDA_N;n++){ float tt=t*(1.-3.5/float(n+1)); i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x)); c+=1./length(vec2(p.x/(sin(i.x+tt)/.005),p.y/(cos(i.y+tt)/.005))); } c=1.17-pow(c/float(RENDA_N),1.4); return min(2.6,pow(abs(c),8.)); }
void faixa(float p,float v,float h,inout vec2 t){ v=abs(v)<1e-5?1e-5:v; float a=(-h-p)/v, b=(h-p)/v; t=vec2(max(t.x,min(a,b)),min(t.y,max(a,b))); }
// de onde até onde o olhar passa por dentro da água: os oito lados, a areia e a superfície
vec2 naAgua(vec3 o,vec3 d){ vec2 t=vec2(0.,1e3); faixa(o.x,d.x,uTq.x,t); faixa(o.z,d.z,uTq.y,t); faixa(o.x+o.z,d.x+d.z,uTq.z,t); faixa(o.x-o.z,d.x-d.z,uTq.z,t); faixa(o.y-(uTy.x+uTy.y)*.5,d.y,(uTy.y-uTy.x)*.5,t); return t; }
`.replace(/RENDA_N/g, nivelInicial === "leve" ? 3 : 4);
const pelePorao = material(`attribute vec3 aMais; varying vec3 vP,vL,vN,vCor,vM; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vL=position; vN=mat3(modelMatrix)*normal; vCor=color; vM=aMais; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_SOMBRA + GLSL_TANQUE + `
	varying vec3 vP,vL,vN,vCor,vM; uniform vec3 uLuz,uDono; uniform float uInteiro,uArco;
	void main(){
		float dist=length(vP-uCam), pt=sorte(floor(gl_FragCoord.xy)*.017);
		if(uArco>0.&&uSala.w>0.&&vL.x>uSala.x-(vL.y>.55&&abs(vL.z-uEsc.y+2.25)<.72?1.1:abs(vL.z)<2.75?.68:.5)&&vL.x<uSala.x+.42&&abs(vL.z)<uEsc.y-.02&&vL.y>.03&&vL.y<3.72&&pt<uArco*1.01) discard;
		if(vM.y<.5&&(uPasso<.5||uPasso>1.5)){ // móvel colado na câmera, ou entre ela e ele, abre um buraco
			if(pt>smoothstep(.75,1.5,dist)) discard;
			vec3 e=uDono-uCam, r=vP-uCam; float L=length(e), t=dot(r,e)/L; if(uInteiro<.5&&t>0.&&t<L-.9&&pt>max(.1*smoothstep(1.6,2.8,dist),smoothstep(.8,1.5,length(r-e*t/L)))) discard;
		}
		vec3 N=normalize(vN), V=normalize(uCam-vP); { vec3 G=cross(dFdx(vP),dFdy(vP)); if(dot(G,V)<0.) G=-G; if(dot(N,G)<0.) N=-N; }
		APOIO(N,vP)
		float so=uSombraOn>.5?sombraBarco((uMSombra*vec4(vP+N*.05,1.)).xyz,.0016):1., ao=oclusao(); vec3 luz=vec3(.072,.082,.128)*(.86+.22*N.y); luz+=vec3(.13,.10,.075)*max(0.,dot(N,uLuz))*so;
		for(int i=0;i<4;i++){ vec3 d=uLamps[i]-vL; float q=dot(d,d); luz+=vec3(1.,.56,.25)*1.42*max(0.,dot(N,d/sqrt(q))*.72+.28)/(1.+q*.58)*mix(.62,1.,so); }
		if(uSala.w>0.&&vL.x>uSala.x-.35){ // os lampiões do salão, em fila nas quatro paredes: basta o mais perto de cada uma
			float z=(floor(vL.z/uVao.x)+.5)*uVao.x, x=uSala.x+(floor((vL.x-uSala.x)/uVao.y)+.5)*uVao.y; for(int i=0;i<4;i++){ vec3 d=(i==0?vec3(uSala.x+.6,3.1,z):i==1?vec3(uSala.y-.6,3.1,z):vec3(x,3.1,i==2?uSala.z-.6:.6-uSala.z))-vL; float q=dot(d,d); luz+=vec3(1.,.56,.25)*2.1*max(0.,dot(N,d/sqrt(q))*.72+.28)/(1.+q*.42); } }
		{ vec3 d=uFogo-vL; float q=dot(d,d); luz+=vec3(1.,.42,.12)*(1.05+.14*sin(uT*7.)*sin(uT*4.3)+.08*sin(uT*13.))*max(0.,dot(N,d/sqrt(q))*.7+.3)/(1.+q*.85); } // o fogareiro
		{ // o aquário: a luz sai do ponto do vidro mais perto daqui
			vec3 v0=vL-uOnde.xyz, el=uEle-uOnde.xyz; vec3 L=vec3(clamp(v0.x,-uTq.x,uTq.x),clamp(v0.y,uTy.x+.3,uTy.y),clamp(v0.z,-uTq.y,uTq.y)); float s=abs(L.x)+abs(L.z)-uTq.z; if(s>0.) L.xz-=sign(L.xz)*s*.5;
			vec3 d=L-v0; float q=dot(d,d); vec3 l=d/sqrt(q+1e-4); vec2 u=uOnde.w<.99?(abs(N.y)>.7?v0.xz:abs(N.x)>.7?v0.zy:v0.xy)*.31*(.4+.6*uOnde.w):abs(N.y)>.7?vL.xz*.31:vec2(atan(vL.x,vL.z)*1.11408,vL.y*.3+length(vL.xz)*.05);
			float ca=renda(u,uT*.5+3.), g=max(0.,dot(N,l))*.82+.18*step(-.6,dot(N,l)); vec2 k=L.xz-v0.xz, e=el.xz-v0.xz; float w=clamp(dot(e,k)/max(dot(k,k),1e-4),0.,1.), y=mix(vL.y,L.y,w)-el.y, r=length(e-k*w); // ele passa na frente e faz sombra na parede
			float som=1.-(1.-smoothstep(.16,.34+.25*(1.-w),r))*smoothstep(1.75,1.45,y)*smoothstep(-.1,.15,y)*smoothstep(.02,.12,w)*.8;
			luz+=vec3(.10,.68,.84)*mix(vec3(1.),vec3(1.8,.84,.36),uSujo.x*.85)*1.35*g/(1.+q*.105*uOnde.w)*(.20+1.9*ca)*som; }
		{ vec3 T=vec3(uEsc.x,3.3,uEsc.y+2.2), d=T-vL; float q=dot(d,d), t=(uEsc.y-T.z)/min(-.01,vL.z-T.z), x=mix(T.x,vL.x,t), y=mix(T.y,vL.y,t); // a claridade que desce pela escada só passa pelo vão
			float v=vL.z>uEsc.y+.02?1.:smoothstep(.12,-.12,abs(x-uEsc.x)-uEsc.z)*smoothstep(.15,-.1,y-uEsc.w); luz+=uTopo*v*max(0.,dot(N,d/sqrt(q))*.8+.2)*2.6/(1.+q*.16); }
		vec3 cor=vCor*(1.+(ruido(vL.xz*1.7+vL.y*2.1)-.5)*.10+(ruido(vec2(vL.x+vL.z*.8,vL.y)*vec2(9.,12.))-.5)*.07), c=cor*luz*mix(.40,1.,ao);
		c+=pow(1.-abs(dot(N,V)),4.)*max(0.,N.y+.25)*.03; c+=vCor*min(vM.x,.5)*step(vM.x,.5); float a=1.; if(vM.x>.5){ vec3 b=vM.x>4.5?uTopo*1.25:vCor*vec3(1.5,1.15,.72); c=mix(c,b,.92), a=vM.x>4.5?.8:.32+.68*(1.-uBrilha); }
		gl_FragColor=vec4(c,a);${FIM}}`, { vertexColors: true, blending: 0 }, uPor);

// ---------- paredes de pedra, chão de laje, vigas e a escada
const PEDRA_PORAO = ["#c2b296", "#b2a489", "#cdbea2", "#a89b84", "#bcaa8c"], LAJE = ["#a8957a", "#b3a086", "#9d8c73", "#bba98d"], VIGA = "#7d573d";
function cascaDoPorao(m) {
	const { alto: H, meio: [X, Z], xs } = PORAO, V = VAO_ESCADA, w2 = V.larga / 2, [dy, dz] = V.degrau, z0 = Z - V.sai, fim = Z + 3.3;
	// fiadas de pedra ao longo de uma parede, com um vão se precisar [centro, meia largura, altura]
	const muro = (eixo, plano, fora, a, b, vao, topo = H) => { const L_ = .47, bota = (u0, u1, y, h) => u1 - u0 > .05 && m.em(...(eixo === "x" ? [(u0 + u1) / 2, y + h / 2, plano + fora * m.vai(.055, .085)] : [plano + fora * m.vai(.055, .085), y + h / 2, (u0 + u1) / 2]), () => m.bloco(...(eixo === "x" ? [u1 - u0 - .022, h - .022, .17] : [.17, h - .022, u1 - u0 - .022]), um_de(m, PEDRA_PORAO), .045, { q: .07 }));
		for (let y = 0, i = 0; y < topo - .02; y += L_, i++) { const h = min(L_, topo - y); for (let u = a - (i % 2 ? .35 : 0); u < b;) { const e = u + m.vai(.6, 1.12), p = max(a, u), r = b - e < .3 ? b : e; if (vao && y < vao[2] && r > vao[0] - vao[1] && p < vao[0] + vao[1]) { bota(p, vao[0] - vao[1], y, h), bota(vao[0] + vao[1], r, y, h); if (y + h > vao[2]) bota(max(p, vao[0] - vao[1]), min(r, vao[0] + vao[1]), vao[2], y + h - vao[2]); } else bota(p, r, y, h); u = r === b ? b : e; } } };
	m.com({ vento: 1 }, () => {
		muro("x", -Z, -1, -X, X), muro("z", -X, -1, -Z, Z), muro("z", X, 1, -Z, Z, PORAO.salao && [0, ARCO.meia + .1, ARCO.alto + .1]), muro("x", Z, 1, -X, X, [xs, w2, V.alto]);
		const cal = "#8b8070", placa = (x, y, z, w, h, d, c = cal) => m.em(x, y, z, () => m.bloco(w, h, d, c, .002, { q: 0 })); placa(0, H / 2, -Z - .16, 2 * X + .6, H + .5, .1), placa(-X - .16, H / 2, 0, .1, H + .5, 2 * Z + .5), PORAO.salao ? ([-1, 1].forEach((s) => placa(X + .16, H / 2, s * (ARCO.meia + .2 + Z + .25) / 2, .1, H + .5, Z + .05 - ARCO.meia)), placa(X + .16, (ARCO.alto + .3 + H + .25) / 2, 0, .1, H - ARCO.alto - .05, 2 * ARCO.meia + .5)) : placa(X + .16, H / 2, 0, .1, H + .5, 2 * Z + .5);
		{ const e = xs - w2, d = xs + w2; placa((-X - .3 + e) / 2, H / 2, Z + .16, e + X + .3, H + .5, .1), placa((d + X + .3) / 2, H / 2, Z + .16, X + .3 - d, H + .5, .1), placa(xs, (V.alto + H + .25) / 2, Z + .16, V.larga, H + .25 - V.alto, .1); }
		// rodapé de pedra maior e esteios de madeira com mão-francesa, segurando as vigas
		for (const [x, z, w, d] of [[0, -Z + .02, 2 * X, .1], [-X + .02, 0, .1, 2 * Z], ...(PORAO.salao ? [-1, 1].map((s) => [X - .02, s * (Z + ARCO.meia + .3) / 2, .1, Z - ARCO.meia - .3]) : [[X - .02, 0, .1, 2 * Z]])]) m.em(x, .09, z, () => m.bloco(w, .18, d, "#94876f", .03));
		const n_ = Math.round(2 * X / 2.45), px = Array.from({ length: n_ + 1 }, (_, i) => -X + .12 + i * (2 * X - .24) / n_); for (const x of px) { for (const s of [-1, 1]) if (s < 0 || abs(x - xs) > w2 + .2) { m.em(x, H / 2, s * (Z - .06), () => m.bloco(.2, H, .2, VIGA, .03)); m.em(x, .12, s * (Z - .06), () => m.bloco(.27, .24, .27, "#94876f", .04)); m.vara([x, H - .85, s * (Z - .1)], [x, H - .22, s * (Z - .72)], .07, VIGA, 6); } m.em(x, H - .13, 0, () => m.bloco(.22, .26, 2 * Z, VIGA, .035)); }
		for (const s of [-1, 1]) m.em(0, H - .34, s * (Z - .05), () => m.bloco(2 * X, .16, .16, VIGA, .03));
		const nt = Math.round(2 * Z / .4); for (let i = 0; i < nt; i++) m.em(0, H + .05, -Z + (i + .5) * 2 * Z / nt, () => m.bloco(2 * X + .1, .1, 2 * Z / nt - .012, i % 2 ? "#b28460" : "#a67a57", .02)); placa(0, H + .16, 0, 2 * X + .6, .1, 2 * Z + .5, TOM.escura);
		// lajes do chão
		placa(0, -.13, 0, 2 * X + .5, .08, 2 * Z + .5, "#75695a"); const nl = Math.round(2 * Z / .82), lz = 2 * Z / nl; for (let j = 0; j < nl; j++) for (let x = -X - (j % 2) * .5; x < X;) { const e = x + m.vai(.85, 1.25), a = max(-X, x), b = X - e < .35 ? X : min(X, e); if (b - a > .05) m.em((a + b) / 2, -.05, -Z + lz * (j + .5), () => m.bloco(b - a - .025, .1, lz - .025, um_de(m, LAJE), .022, { q: .06 })); x = b === X ? X : e; }
		// o vão da escada: moldura, paredes, teto inclinado e a claridade da casa lá em cima
		for (const s of [-1, 1]) m.em(xs + s * (w2 + .07), V.alto / 2, Z - .04, () => m.bloco(.17, V.alto, .24, TOM.ripa, .03)); m.em(xs, V.alto + .09, Z - .04, () => m.bloco(V.larga + .5, .2, .28, TOM.ripa, .035));
		muro("z", xs - w2 - .02, -1, Z + .1, fim, null, 5.4), muro("z", xs + w2 + .02, 1, Z + .1, fim, null, 5.4); placa(xs - w2 - .2, 2.6, (Z + fim) / 2 + .1, .1, 5.8, fim - Z), placa(xs + w2 + .2, 2.6, (Z + fim) / 2 + .1, .1, 5.8, fim - Z);
		for (let i = 0; i < 9; i++) { const t = (i + .5) / 9; m.em(xs, entre(V.alto + .2, 5.6, t), entre(Z + .1, fim, t), () => m.bloco(V.larga + .1, .09, .47, i % 2 ? "#b28460" : "#a67a57", .02), { rx: -.725 }); }
		m.com({ luz: 5 }, () => placa(xs, 4.2, fim + .02, V.larga + .3, 2.9, .04, "#ffffff"));
		for (let i = 0; i < 13; i++) { const y = (i + 1) * dy, z = z0 + dz * (i + .5); m.em(xs, y - .035, z, () => m.bloco(V.larga - .06, .07, dz + .06, TOM.madeiras[i % 4], .02)), m.em(xs, y - dy / 2 - .03, z + dz / 2, () => m.bloco(V.larga - .1, dy, .04, TOM.escura, .008)); } // degraus
		for (const s of [-1, 1]) { const p = (i) => [xs + s * (w2 - .06), i * dy - .02, z0 + dz * i]; m.em((p(0)[0]), .16, z0 + .02, () => m.bloco(.11, .32, .16, VIGA, .03)); } // pé da escada
		for (let i = 0; i < 2; i++) for (const s of [-1, 1]) m.em(xs + s * (w2 - .07), (i + .5) * dy, z0 + dz * (i + .5), () => m.bloco(.09, (i + 1) * dy, dz + .04, VIGA, .02));
	});
	m.tubo([[xs + w2 - .1, 1.0, Z + .1], [xs + w2 - .1, 1.0 + .84 * 2.8, Z + 2.9]], .03, TOM.latao, 7), m.vara([xs + w2 - .02, 1.12, Z + .2], [xs + w2 - .1, 1.09, Z + .2], .018, TOM.ferro, 5); // corrimão
}
// ---------- monta aos poucos, igual à casa. Chamado de novo quando o aquário aumenta
function* montaPorao(nivel) {
	porao.pronto = false; if (gato.onde === "porao") gato.raiz.removeFromParent(); for (const o of [...porao.cena.children]) o.traverse((q) => q.geometry?.dispose()), porao.cena.remove(o); medePorao(nivel);
	const G = J.grupo(porao.cena), casca = massa(31), dentro = massa(67), [X, Z] = PORAO.meio, { degrau: [dy, dz], sai, larga } = VAO_ESCADA; G.scale.setScalar(ESCALA), G.position.y = 3; cascaDoPorao(casca), yield; moveisDoPorao(dentro), yield; const base = massa(41), S_ = PORAO.salao, obra_ = S_ && massa(47), barra = S_ && massa(48); if (S_) { arcoDoPorao(casca), moveisDoSalao(dentro), yield; yield* obraDoSalao(obra_); barraDoSalao(barra), base.em(PORAO.ox, 0, 0, () => moveDoTanqueGrande(base)); } else moveDoTanque(base); yield;
	const a = poe(casca.geo(), pelePorao, 2, G), b = poe(dentro.geo(), pelePorao, 2.1, G), c = poe(base.geo(), pelePorao, 2.15, G); if (S_) poe(obra_.geo(), pelePorao, 2.05, G).layers.enable(3); for (const q of [a, b, c]) q.layers.enable(3); b.layers.enable(5), c.layers.enable(5); { const m = massa(432); tampaDeBau(m, bauDoPorao(), TOM.madeiras[1], [-.6, 0, .6]); const q = porao.tampaBau = poe(m.geo(), pelePorao, 2.12, G); q.layers.enable(3), q.layers.enable(5), porao.recheio = null; } montaComputador(G); const G2 = porao.aguaG = J.grupo(G); G2.position.x = PORAO.ox; yield* montaTanque(G2); porao.cena.updateMatrixWorld(true);
	const terra = { chaoEm: () => 0, aguaEm: () => 20, areia: () => 0, naTrilha: () => 0, passo: .5 }, z0 = Z - sai, C = { terra, assentos: dentro.assentos, pecas: [[casca.P, casca.I], [dentro.P, dentro.I], S_ ? [barra.P, barra.I] : [base.P, base.I]], troncos: [], volumes: [], caixa: S_ ? [-X - .4, S_.x1 + .4, -S_.z - .4, S_.z + 1.3] : [-X - .4, X + .4, -Z - .4, Z + 1.3], porta: { x: PORAO.xs, z: Z - .5, y: 0, giro: PI },
		pisos: [{ x: PORAO.xs, z: 0, giro: 0, y: (u, v) => abs(u) < larga / 2 - .02 && v > z0 && v < Z + 1.3 ? dy * ((v - z0) / dz + .5) : -9 }] };
	porao.regiao = { nome: "Porão", modelo: G, chaoAPe: C, mato: [] }; C.mapa = yield* mapaDeAndar(porao.regiao); C.mapa.coberto.fill(1), C.pecas = [], C.pronta = true, porao.triangulos = (casca.I.length + dentro.I.length + base.I.length + (S_ ? obra_.I.length : 0)) / 3, porao.nivel = nivel, porao.pronto = true;
	{ const L = POLEIROS.find((l) => l.onde === "porao"), x = PORAO.sofa + .1; Object.assign(L, { x, z: .5, de: [x + .85, .5] }); yield* medePoleiros(dentro.P, dentro.I, "porao"); if (gato.onde === "porao") G.add(gato.raiz), gato.plantou = false; }
}
const precisaPorao = () => !porao.pronto || porao.nivel !== aquario.nivel;
const montaPoraoJa = () => { if (!precisaPorao()) return; const o = montaPorao(aquario.nivel); while (!o.next().done); };
async function montaPoraoAosPoucos() { if (precisaPorao()) { const o = montaPorao(aquario.nivel); let fim_ = false; while (!fim_) { const ate = performance.now() + 14; while (!fim_ && performance.now() < ate) fim_ = o.next().done; await espera(0); } } soltaPeixes(); { const o = carregaTanque(), basta = performance.now() + 5000; let fim_ = false; while (!fim_ && performance.now() < basta) { const ate = performance.now() + 14; while (!fim_ && performance.now() < ate) fim_ = o.next().done; await espera(0); } } if (!porao.aquecido) porao.aquecido = true, await motor.compileAsync?.(porao.cena, camera); }

// ---------- descer, subir e a chegada
function entraNoPorao(x, z, giro) {
	montaPoraoJa(), fechaCadeira(), lar.porao = lar.dentro = true, lar.planta = PORAO, lar.aqui = porao.regiao, aPe.lado = 0; const salvo = x !== undefined; poeEle(porao.regiao, ...(salvo ? [x, z, giro] : PORAO.chega)); if (salvo && (!cabeNoPorao(aPe.x, aPe.z) || !cabe(aPe.mapa, aPe.x, aPe.z, aPe.y, k(JEITO.raio) - .02))) poeEle(porao.regiao, ...PORAO.chega);
	aPe.el = PORAO.cam.el, camera.near = .12, camera.far = 160, porao.olha = 0, porao.filme = 0, porao.chegando = 0, arrumaCardume(); cameraLar(1), avisa();
}
function saiDoPorao() { esvaziaTanque(); fechaCadeira(), aPe.gente.raiz.visible = true, trof.olha = 0, lar.porao = false, lar.planta = LAR, lar.aqui = lar.regiao, aPe.lado = 0, U.uAguaLuz.value[3] = 0, abre(), poeEle(lar.regiao, LAR.porao[0], LAR.porao[1] + 2.05, 0), aPe.el = LAR.cam.el, gatoVaiJunto(false), cameraLar(1), vista.nova = true, avisa(); }
function descePorao() { return trocaCenario("Descendo ao porão", async () => { levaProAquario(); await montaPoraoAosPoucos(), entraNoPorao(); aPe.z = PORAO.meio[1] + .3, aPe.y = chaoDele(aPe.mapa), aPe.hAntes = undefined, porao.chegando = 1.35, porao.filme = porao.vistos++ ? 0 : 4.4, gatoVaiJunto(true), cameraLar(1); }); }
// perto da escada: o botão. Quem sobe os primeiros degraus também vai para a casa
function escadaPerto() { const d = Math.hypot(aPe.x - PORAO.porta[0], aPe.z - PORAO.porta[1]); return d < k(2.2) && !porao.chegando && !(porao.filme > 0) ? { porta: true, d, txt: "Subir para a casa" } : null; }
// vistas especiais da câmera: a primeira chegada mostra o porão inteiro, e cuidando do aquário ela enquadra o tanque ao lado do painel
PORAO.filma = (c, olho, W, dt) => {
	filmaGato(c, olho, W, dt);
	const F = porao, [X, Z] = PORAO.meio, { y1, a } = PORAO.tanque, liso = dt >= 1 ? 1 : 1 - exp(-dt * 3.4), quer_ = $("aquario").hidden && rotina.A?.faz !== "limpa" ? 0 : 1; F.olha += (quer_ - F.olha) * liso; if (F.olha < .002) F.olha = 0; const S_ = PORAO.salao;
	if (quer_ && !F.quis) F.lado = Math.atan2(aPe.x, aPe.z) + (sin(aPe.x * aPe.z) < 0 ? -.62 : .62); F.quis = quer_; const poe_ = (p, q, w) => { c.lerp(V3(...p).applyMatrix4(W), w), olho.lerp(V3(...q).applyMatrix4(W), w); };
	if (S_) vistaDoSalao(c, olho, W, poe_);
	if (F.olha && !S_) { const s = sin(F.lado), q = cos(F.lado), R = a + 3.1, x = limita(s * R, X - .4), z = limita(q * R, Z - .4), l = Math.hypot(x, z), d = innerWidth < 900 ? 0 : .28 * a + .45; poe_([x, y1 + .12, z], [z / l * d, 1.18, -x / l * d], suave(0, 1, F.olha)); }
	{ const abre_ = painelDoPc() ? 1 : 0; pc.olha += (abre_ - pc.olha) * liso; if (pc.olha < .002) pc.olha = 0; if (pc.olha) { const p = lugarPc(), d = innerWidth < 900 ? 0 : .34; poe_([p.x - 1.55, 1.56, p.z + 1.3], [p.x + .12 + d, .98, p.z + .0], suave(0, 1, pc.olha)); } }
	{ const abre_ = vendoTrofeu() ? 1 : 0; trof.olha += (abre_ - trof.olha) * liso; if (trof.olha < .002) trof.olha = 0; if (trof.olha) { const p = lugarTrofeu(trof.i), l = dt >= 1 ? 1 : 1 - exp(-dt * 6), z = trof.z = abre_ && trof.olha > .02 && trof.z !== undefined ? entre(trof.z, p[2], l) : trof.z ?? p[2], y = trof.y = abre_ && trof.olha > .02 && trof.y !== undefined ? entre(trof.y, p[1], l) : trof.y ?? p[1]; poe_([p[0] + 1.32, y + .3, z], [p[0] + .2, y + .03, z], suave(0, 1, trof.olha)); } else trof.y = trof.z = undefined; }
	if (F.filme > 0) { F.filme = max(0, F.filme - (dt >= 1 ? 0 : dt)); const w = suave(0, 1.7, F.filme), g = (4.4 - F.filme) * .14; if (!S_) poe_([X - 2.5 - g * 1.1, 2.45, -Z + .75 + g * .5], [-.9, .95, .35], w); }
	uPor.uInteiro.value = F.filme > 0 || F.olha > .3 || pc.olha > .3 || trof.olha > .3 ? 1 : 0; // nessas vistas nada precisa sumir da frente dele
};

// ---------- um quadro inteiro no porão
function quadroPorao(t, dt, seco, c) {
	U.uT.value = t, mede(), passaTempo(seco ? 0 : dt, seco); const P = porao, D = 1 - .93 * suave(0, 1, tempo.escuro), h = U.uHora.value; uPor.uTopo.value.set(entre(.95, 1.02, D), entre(.60, .93, D), entre(.30, .74, D)).multiplyScalar(entre(.8, 1.1, D)); // de dia desce a claridade da casa; de noite, a luz da lâmpada
	U.uEscuro.value = .46, h.set(.34, 0, 0), U.uNevoa.value = 0, U.uRaio.value.x = 0, U.uEspelho.value = 1, U.uCostaOn.value = 0, lar.comodo = "porao";
	if (P.chegando > 0 && !lar.troca) { P.chegando = max(0, P.chegando - dt); const ve = aPe.az - c.ox + aPe.lado; c = { ...c, x: sin(ve) * .62, y: cos(ve) * .62, pula: false, corre: false }; } // desce os últimos degraus sozinho
	molhaTudo(t, dt, seco), andar(t, seco ? 0 : dt, c); if (!lar.porao) return; if (!P.chegando && !lar.troca && !aPe.senta && aPe.z > PORAO.meio[1] + .16 && noCantinho(aPe.x)) usaPorta(); mexeRosto(t, seco ? 0 : dt, seco), cameraLar(seco ? 1 : dt); if (!$("aquario").hidden && ateOVidro(...noTq()) > 1.3) abre();
	const W = lar.aqui.modelo.matrixWorld; uPor.uEle.value.set(aPe.x, aPe.y, aPe.z), uPor.uCamL.value.copy(camera.position).applyMatrix4(W.clone().invert()), uPor.uCamL.value.x -= PORAO.ox; arrumaVaras(), arrumaTrofeus(seco ? 0 : dt), mostraSujeira(), mexeTanque(t, seco ? 0 : dt), mexeGato(t, seco ? 0 : dt);
	{ const p = U.uDono.value; let bom = null, md = 1e9; for (const l of PORAO.todasLuzes) { const d = Math.hypot(l[0] - aPe.x, l[2] - aPe.z); if (d < md) md = d, bom = l; } const q = V3(...bom).applyMatrix4(W).sub(p); q.multiplyScalar(min(1, 2.6 / q.length())), U.uLamp.value.copy(p).add(q), U.uForcaLamp.value = .72; const cb = cabecaDele(); if (cb) cb.updateWorldMatrix(true, false), U.uCabeca.value.copy(cb.matrixWorld).invert();
		const [gx, gz] = noVidro(...noTq()), g = V3(gx + PORAO.ox, 1.3, gz).applyMatrix4(W); U.uAguaLuz.value = [g.x, g.y, g.z, .62 + .05 * sin(t * 1.3) + .04 * sin(t * 2.9)]; }
	sombraDeDentro(P.cena), preparaApoio(P.cena); U.uBrilha.value = Q.brilho === "nao" ? 0 : 1, camera.layers.set(0), motor.setClearColor(0x07141f, 1), motor.setRenderTarget(null), motor.clear(), motor.render(P.cena, camera), passaFiltro(t);
}
