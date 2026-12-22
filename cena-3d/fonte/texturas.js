// ======================================================== texturas procedurais, mapa de relevo e folhas recortadas
// Nada é baixado: as tintas são calculadas na placa de vídeo ao abrir, e se repetem sem emenda.
// Nas tintas, rgb = quanto clarear ou puxar a cor (cinza médio = não muda) e alfa = altura, usada para as pedrinhas pegarem luz.
const RUIDOS = `
float s1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float rp(vec2 p,vec2 n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(s1(mod(i,n)),s1(mod(i+vec2(1,0),n)),f.x),mix(s1(mod(i+vec2(0,1),n)),s1(mod(i+vec2(1,1),n)),f.x),f.y); }
float nuvem(vec2 u,vec2 n){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*rp(u*n+float(i)*0.,n); n*=2.; a*=.5; } return s/.9375; }
// pedrinhas (células): x = distância ao centro, y = distância à fresta, z = sorteio da pedra, w = plano inclinado, como lascado a cinzel
vec4 lasca(vec2 u,vec2 n){ vec2 p=u*n,i=floor(p); float a=9.,b=9.,id=0.,pl=0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 g=i+vec2(x,y),m=mod(g,n); vec2 c=g+.12+.76*vec2(s1(m+3.1),s1(m+7.7)),d=p-c; float l=length(d);
	if(l<a){ b=a; a=l; id=s1(m+1.3); pl=dot(d,vec2(s1(m+5.)-.5,s1(m+9.)-.5))*1.6; } else if(l<b) b=l; } return vec4(a,b-a,id,pl); }
`;
const TINTAS = {
	// capim: tufos redondos de tamanhos variados, com pinceladas em duas direções e florzinhas raras
	uTexMato: `vec2 w=u+.02*vec2(nuvem(u,vec2(6.)),nuvem(u+.5,vec2(6.))); vec4 a=lasca(w,vec2(11.)),b=lasca(w+.37,vec2(23.)); float m=smoothstep(.35,.65,rp(u*7.,vec2(7.))), p=mix(rp(u*vec2(90.,16.),vec2(90.,16.)),rp(u*vec2(16.,90.),vec2(16.,90.)),m);
		h=(1.-a.x)*.55+(1.-b.x)*.3+p*.25; float l=.5+(h-.62)*.62+(a.z-.5)*.16; c=vec3(l*(1.+.13*(a.z-.4)),l*1.02,l*(1.-.16*(b.z-.3))); float f=step(.93,b.z)*smoothstep(.2,.12,b.x); c=mix(c,vec3(.98,.9,.62),f*.8);`,
	// pedra: lascas grandes e pequenas, camadas deitadas e frestas escuras
	uTexPedra: `vec2 w=u+.085*vec2(nuvem(u,vec2(5.)),nuvem(u+.3,vec2(5.)))+.012*vec2(nuvem(u,vec2(17.)),nuvem(u+.6,vec2(17.))); vec4 a=lasca(w,vec2(4.,7.)),b=lasca(w+.21,vec2(8.,17.)); float n=nuvem(u,vec2(8.)), cam=rp(vec2(u.x*3.,(u.y+.03*n)*22.),vec2(3.,22.)), fr=smoothstep(.0,.07,a.y), fb=smoothstep(.0,.09,b.y);
		h=clamp(.42+a.w*.7+(a.z-.5)*.3+b.w*.3+(b.z-.5)*.14+(cam-.5)*.14-(1.-fr)*.24-(1.-fb)*.1,0.,1.); float l=.5+(a.z-.5)*.2+a.w*.34+(b.z-.5)*.1+b.w*.16+(cam-.5)*.13+(n-.5)*.14; float some=smoothstep(.3,.62,nuvem(u+.7,vec2(6.))); l*=mix(1.,mix(.64,1.,fr),some)*mix(.9,1.,fb); c=l*mix(vec3(.93,1.,1.09),vec3(1.08,1.,.9),a.z);`,
	// areia: ondinhas do vento e grãos
	uTexAreia: `float n=nuvem(u,vec2(4.)), o=sin((u.y*13.+n*2.2+.35*sin(u.x*12.566))*6.2832)*.5+.5, g=s1(floor(u*256.)); h=o*.5+n*.4; float l=.5+(o-.5)*.1+(n-.5)*.22+(g-.5)*.07; c=l*vec3(1.02,1.,.95+.08*n);`,
	// reboco: parede caiada, com manchas e escorridos
	uTexReboco: `float n=nuvem(u,vec2(5.)), e=rp(u*vec2(38.,4.),vec2(38.,4.)), p=rp(u*vec2(26.,30.),vec2(26.,30.)); h=.5+.3*(p-.5); float l=.5+(n-.5)*.2+(p-.5)*.07-.07*smoothstep(.55,.95,e*n*1.7); c=l*mix(vec3(1.03,1.,.95),vec3(.97,1.,1.04),n);`,
	// madeira: tábuas deitadas, cada uma com seu tom, veios e a fresta entre elas
	uTexMadeira: `float y=u.y*9., t=floor(y), f=fract(y), s=s1(vec2(t,4.)), v=rp(vec2(u.x*5.+s*5.,u.y*110.),vec2(5.,110.)), e=min(f,1.-f), topo=abs(fract(u.x*2.+s)-.5); float fr=smoothstep(.0,.09,e)*smoothstep(.0,.012,topo); h=fr*.6+v*.2; float l=(.5+(s-.5)*.26+(v-.5)*.2)*mix(.45,1.,fr); c=l*vec3(1.03,1.,.95+.1*s);`,
	// telha: fileiras de telhas redondas, umas por cima das outras
	uTexTelha: `float y=u.y*9., t=floor(y), f=fract(y), x=u.x*12.+mod(t,2.)*.5, i=floor(x), g=fract(x)-.5, s=s1(vec2(mod(i,12.),t)); float dome=sqrt(max(0.,1.-g*g*4.)), fim=smoothstep(.0,.2,f-.16*(1.-dome)); h=dome*.6*fim+.3*(1.-f); float l=(.36+.22*dome+(s-.5)*.24+.06*(1.-f))*mix(.5,1.,fim)*mix(.62,1.,smoothstep(.5,.4,abs(g))); c=l*mix(vec3(1.12,.97,.88),vec3(.94,1.,1.04),s);`,
	// mapa de relevo (displacement): r = pedra, g = capim, b = areia; empurra a malha de verdade
	uRelevo: `vec4 a=lasca(u+.03*nuvem(u,vec2(4.)),vec2(3.,4.)),b=lasca(u+.4,vec2(7.,9.)); float n=nuvem(u,vec2(4.)); c=vec3(clamp(.5+a.w*.75+(a.z-.5)*.4+b.w*.3+(n-.5)*.35-.22*smoothstep(.12,.0,a.y),0.,1.),clamp(nuvem(u,vec2(5.))*.8+.2*(1.-lasca(u,vec2(12.)).x),0.,1.),nuvem(u+.2,vec2(3.))); h=n;`
};
for (const [nome, conta] of Object.entries(TINTAS)) {
	const T = nome === "uRelevo" ? 512 : 1024, rt = new J.WebGLRenderTarget(T, T, { generateMipmaps: true, minFilter: 1008, magFilter: 1006, wrapS: 1000, wrapT: 1000, anisotropy: 8, depthBuffer: false, type: nome === "uRelevo" ? 1016 : 1009 });
	const m = passe(RUIDOS + `void main(){ vec2 u=vU; vec3 c=vec3(.5); float h=.5; ${conta} gl_FragColor=vec4(clamp(c,0.,1.),clamp(h,0.,1.)); }`);
	roda1(m, null, rt, T, T), m.dispose(), U[nome].value = rt.texture;
}
motor.setRenderTarget(null);

// ---------- folhas (máscara de recorte): r = claro e escuro da pincelada, g = onde existe folha
// Os galhos são fractais: cada ramo repete o desenho do ramo maior, menor e girado.
{
	const T = 1024, M = T / 2, par = [0, 1].map(() => { const t = document.createElement("canvas"); t.width = t.height = T; return t.getContext("2d"); }), [A, B] = par, r = J.sorteio(733);
	A.fillStyle = "#787878", A.fillRect(0, 0, T, T), B.fillStyle = "#000", B.fillRect(0, 0, T, T);
	const cada = (f) => { f(A), f(B); }, tom = (v) => { const k = max(0, min(255, Math.round(v * 255))); A.fillStyle = A.strokeStyle = `rgb(${k},${k},${k})`, B.fillStyle = B.strokeStyle = "#fff"; };
	const folha = (x, y, a, L, w, v) => { tom(v); cada((c) => { c.save(), c.translate(x, y), c.rotate(a), c.beginPath(), c.moveTo(0, 0), c.quadraticCurveTo(L * .4, -w, L, 0), c.quadraticCurveTo(L * .4, w, 0, 0), c.fill(), c.restore(); }); tom(v * .8); A.lineWidth = 1.6, A.beginPath(), A.moveTo(x, y), A.lineTo(x + cos(a) * L * .85, y + sin(a) * L * .85), A.stroke(); };
	const risco = (x, y, a, L, w, v) => { tom(v), cada((c) => { c.lineWidth = w, c.lineCap = "round", c.beginPath(), c.moveTo(x, y), c.lineTo(x + cos(a) * L, y + sin(a) * L), c.stroke(); }); return [x + cos(a) * L, y + sin(a) * L]; };
	const naCela = (i, j, f) => { cada((c) => { c.save(), c.translate(i * M, j * M), c.beginPath(), c.rect(10, 10, M - 20, M - 20), c.clip(); }), f(), cada((c) => c.restore()); };
	// 0,0: tufo de folhas largas
	naCela(0, 0, () => {
		const ramo = (x, y, a, L, n) => { const [u, v] = risco(x, y, a, L, 3 + n * 2, .3); if (n) for (const d of [-.75, .05, .8]) ramo(u, v, a + d + (r() - .5) * .3, L * .68, n - 1); };
		for (let i = 0; i < 6; i++) ramo(M / 2, M / 2, i * 1.05 + r() * .4, 62, 2);
		for (let k = 0; k < 230; k++) { const f = k / 230, a = r() * 6.283, d = sqrt(r()) * 176 * (1 - f * .25), x = M / 2 + cos(a) * d, y = M / 2 + sin(a) * d; folha(x, y, a + (r() - .5) * 1.7, 44 + r() * 26, 13 + r() * 7, .24 + f * .42 + (y < M / 2 ? .1 : -.03) + (r() - .5) * .12); }
	});
	// 1,0: galho de pinheiro, do tronco (esquerda) para a ponta (direita)
	naCela(1, 0, () => {
		const agulhas = (x, y, a, L, v) => { for (let i = 0; i < L / 3.4; i++) { const t = i * 3.4, q = 1 - t / L * .55; for (const s of [-1, 1]) risco(x + cos(a) * t, y + sin(a) * t, a + s * (.62 + r() * .22), 30 * q, 4.2, v + (s < 0 ? .1 : -.05) + (r() - .5) * .16); } };
		const ramo = (x, y, a, L, n) => { if (n) for (let i = 1; i < 9; i++) { const t = i / 9; for (const s of [-1, 1]) ramo(x + cos(a) * L * t, y + sin(a) * L * t, a + s * (.72 - .16 * t), L * .4 * (1 - t * .72), n - 1); } agulhas(x, y, a, L, n ? .5 : .42 + r() * .16); risco(x, y, a, L * .95, n ? 7 : 3, .26); };
		ramo(16, M / 2, 0, M - 56, 1);
	});
	// 0,1: folha de palmeira (só meia: o eixo fica embaixo e as tiras sobem, o outro lado é espelhado)
	naCela(0, 1, () => { for (let i = 0; i < 60; i++) { const t = i / 60, x = 14 + t * (M - 70), L = (M - 60) * (.3 + .7 * sin(PI * min(1, t * .85 + .12))) * (1 - .35 * t); folha(x, M - 14, -1.25 + t * .62 + (r() - .5) * .08, L, 15 - 5 * t, .38 + .2 * (i % 2) + (r() - .5) * .14); } tom(.62), cada((c) => c.fillRect(8, M - 22, M - 40, 12)); });
	// 1,1: capim e junco, de baixo para cima
	naCela(1, 1, () => { for (let i = 0; i < 64; i++) { const x = M * (.12 + .76 * r()), L = M * (.45 + .5 * r()), v = .34 + i / 64 * .3 + (r() - .5) * .12, k = (x / M - .5) * 150 + (r() - .5) * 110; tom(v), cada((c) => { c.beginPath(), c.moveTo(x - 8, M - 8), c.quadraticCurveTo(x - 3, M - L * .6, x + k, M - L), c.quadraticCurveTo(x + 7, M - L * .55, x + 8, M - 8), c.fill(); }); } });
	const a = A.getImageData(0, 0, T, T), b = B.getImageData(0, 0, T, T); for (let i = 0; i < a.data.length; i += 4) a.data[i + 1] = b.data[i], a.data[i + 2] = 0, a.data[i + 3] = 255;
	A.putImageData(a, 0, 0); const tx = U.uFolhas.value = new J.Texture(A.canvas); tx.generateMipmaps = true, tx.minFilter = 1008, tx.magFilter = 1006, tx.anisotropy = 8, tx.needsUpdate = true;
}
