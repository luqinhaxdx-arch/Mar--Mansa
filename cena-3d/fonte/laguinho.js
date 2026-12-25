// ======================================================== laguinho: água parada perto da casa, para treinar a fisgada perfeita
// Aqui nada conta para o jogo: sem peixe, sem moeda e sem mexer na sequência de perfeitas. O tempo do anel é o mesmo da pesca de verdade.
// Medidas da ilha (LAGO.x, LAGO.z). r = raio da água, anda = até onde o pescador chega, y = altura da água (posta em desenhaLago).
const LAGO = { x: 39.6, z: -104, r: 2.1, anda: 2.62, y: 0, placar: [2.75, -1.25] };
const treino = { seguidas: 0, melhor: 0, quer: false, acesas: -1, L: [] };
const noLago = (x, z, folga = .35) => Math.hypot(x - LAGO.x, z - LAGO.z) < LAGO.r + folga;

function desenhaLago(R, G, m, H) {
	const { x: X, z: Z, r: r_ } = LAGO, base = H(X + r_ + 1, Z), s0 = J.sorteio(919), vai = (a, b) => a + (b - a) * s0(), em = (a, d) => [X + cos(a) * d, Z + sin(a) * d]; LAGO.y = base - .1; R.lago = LAGO;
	// beirada de pedras: maiores do lado do placar, baixinhas onde ele costuma ficar
	const n_ = 23; for (let i = 0; i < n_; i++) { const a = i / n_ * 2 * PI + vai(-.05, .05), longe = max(0, cos(a + .43)), [x, z] = em(a, r_ + .2 + vai(-.05, .07)), k_ = vai(.29, .37) * (1 + .3 * longe); m.em(x, base - .06 + .03 * longe, z, () => m.pedra(k_ * 1.12, k_ * vai(.46, .62), k_ * .86, um_de(m, TOM.pedras), 9), { ry: -a + PI / 2 }); }
	for (let i = 0; i < 9; i++) { const a = -.95 + i * .27 + vai(-.1, .1), [x, z] = em(a, r_ + vai(.5, .68)); m.em(x, H(x, z), z, () => m.pedra(vai(.12, .2), vai(.08, .13), vai(.11, .17), um_de(m, TOM.pedras), 7), { ry: s0() * 6 }); }
	// taboas em dois cantos, dentro d'água
	for (const [a0, q] of [[-1.35, 8], [.62, 6], [1.9, 4]]) for (let i = 0; i < q; i++) { const [x, z] = em(a0 + vai(-.2, .2), r_ - vai(.02, .42)), h = vai(.75, 1.2), t = vai(-.14, .14); m.tubo([[x, LAGO.y - .2, z], [x + t * .4, LAGO.y + h * .5, z], [x + t, LAGO.y + h, z]], .017, "#7da862", 5, { vento: (u) => .035 * u }); if (i % 2) m.com({ vento: .035 }, () => m.em(x + t, LAGO.y + h, z, () => m.bola(.042, .13, .042, "#8a5636", { n: 7 }))); else m.tubo([[x + t, LAGO.y + h, z], [x + t * 2, LAGO.y + h + .22, z + .05]], (u) => .022 * (1 - u), "#93bd72", 4, { vento: () => .035 }); }
	// folhas boiando, duas flores e o sapinho
	const folha = (a, d, s, flor, sapo) => { const [x, z] = em(a, d); m.em(x, LAGO.y + .022, z, () => { const L = Array.from({ length: 15 }, (_, i) => { const w = .24 + i / 14 * 5.8; return [cos(w) * .27, sin(w) * .27]; }); m.em(0, 0, 0, () => m.recorte([[.03, 0], ...L], .022, sapo ? "#6faa5f" : um_de(m, ["#7fb868", "#6faa5f", "#8cc173"])), { rx: -PI / 2 });
		if (flor) m.em(0, .02, 0, () => { for (let c = 0; c < 2; c++) for (let i = 0; i < 7; i++) m.em(0, .02 + c * .02, 0, () => m.em(.075 - c * .025, .035, 0, () => m.bola(.075, .02, .035, c ? "#fff3dc" : flor, { n: 6, q: 0 }), { rz: .55 + c * .4 }), { ry: i * .8976 + c * .45 }); m.em(0, .07, 0, () => m.bola(.032, .026, .032, "#f1b840", { n: 6 })); });
		if (sapo) m.em(0, .02, 0, () => sapinho(m, "#8ac25a", "#d9e8a0", "#5f9a48"), { s: .62, ry: 2.2 }); }, { s, ry: a * 3 }); };
	folha(-.75, 1.5, 1, "#f2a7b4"), folha(-.42, 1.72, .72), folha(.12, 1.62, 1.12, null, true), folha(1.25, 1.62, .95, "#f6c9d0"), folha(1.55, 1.3, .66), folha(2.75, 1.72, .7);
	// placar: tábua com cinco estrelas e um lampião. As estrelas acesas são peças à parte
	const [px, pz] = [X + LAGO.placar[0], Z + LAGO.placar[1]], gira = Math.atan2(-LAGO.placar[0], -LAGO.placar[1]); LAGO.gira = gira; m.em(px, H(px, pz) - .05, pz, () => {
		for (const s of [-1, 1]) m.vara([s * .84, -.2, 0], [s * .84, 1.62, 0], .06, TOM.ripa, 8), m.em(s * .84, 1.64, 0, () => m.bola(.085, .06, .085, TOM.madeiras[2], { n: 8 }));
		for (let i = 0; i < 2; i++) m.em(0, 1.02 + i * .31, .05, () => m.bloco(1.62 - .04 * i, .29, .07, TOM.madeiras[i * 2], .025)); m.em(0, 1.55, .05, () => m.bloco(1.86, .09, .16, TOM.madeiras[1], .03));
		for (let i = 0; i < 5; i++) m.em((i - 2) * .29, 1.03, .095, () => estrelinha(m, .115, .03, "#8a5f42"));
		m.em(-.02, 1.33, .1, () => { m.tubo([[-.42, .08, 0], [-.42, -.03, 0], [-.36, -.08, 0], [-.29, -.05, 0], [-.28, .0, 0]], .016, TOM.latao, 6), m.em(-.42, .1, 0, () => m.aro(.025, .01, TOM.latao, { n: 9, lados: 5 })); m.em(.12, 0, 0, () => { m.bola(.2, .09, .03, TOM.porta, { n: 11, q: 0 }), m.recorte([[-.16, 0], [-.33, .1], [-.29, 0], [-.33, -.1]], .04, TOM.porta2), m.em(.11, .025, .03, () => m.bola(.017, .017, .01, "#fffaf0", { n: 5, q: 0 })); }); });
		m.em(-1.06, 1.36, .02, () => { m.vara([.22, .1, 0], [0, .1, 0], .02, TOM.ferro, 6), m.torno([[.001, .05], [.09, .02], [.1, 0], [.085, -.01]], TOM.ferro, 10), m.com({ luz: 1 }, () => m.em(0, -.09, 0, () => m.bola(.06, .085, .06, TOM.vidro, { n: 9 }))), m.torno([[.08, -.19], [.08, -.17], [.001, -.165]], TOM.ferro, 10); });
	}, { ry: gira }); LAGO.luz = [px - cos(gira) * 1.06 + sin(gira) * .3, H(px, pz) + 1.3, pz + sin(gira) * 1.06 + cos(gira) * .3];
	// pedras de pisar, do caminho até a beira
	for (const [x, z, k_] of [[34.7, -103.6, .4], [35.7, -104, .36], [36.55, -103.8, .4]]) m.em(x, H(x, z) + .02, z, () => m.bola(k_, .09, k_ * .8, um_de(m, TOM.pedras), { n: 8, onde: (d) => 1 + .1 * sin(d[0] * 5 + d[2] * 4 + x) }), { ry: x });
	// a água: um disco só, com peixinhos de sombra passeando embaixo
	const P = [0, 0, 0], I = [], N = 48, V = r_ + .16; for (let i = 0; i < N; i++) { const a = i / N * 2 * PI; P.push(cos(a) * V, 0, sin(a) * V), I.push(0, 1 + (i + 1) % N, 1 + i); } const g = J.grupo(G); g.position.set(X, LAGO.y, Z); poe(geometria(P, I), peleLago, 2.55, g).frustumCulled = true;
	const e = massa(920); estrelinha(e, .13, .055, "#ffc93f"); const geo = e.geo(), pl = J.grupo(G); pl.position.set(px, H(px, pz) - .05, pz), pl.rotation.y = gira; treino.L = Array.from({ length: 5 }, (_, i) => { const q = poe(geo, peleEstrela, 2.6, pl); q.position.set((i - 2) * .29, 1.03, .11), q.visible = false, q.t = 0; return q; });
}
const estrelinha = (m, r_, esp, c) => m.recorte(Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, d = i % 2 ? r_ * .5 : r_; return [cos(a) * d, sin(a) * d]; }), esp, c);
function sapinho(m, c, barriga, escuro) { // sentado, de frente para +z, com .3 de altura
	m.em(0, .12, -.02, () => m.bola(.15, .12, .17, c, { n: 11, q: 0 }), { rx: -.35 }), m.em(0, .11, .07, () => m.bola(.115, .09, .1, barriga, { n: 9, q: 0 })), m.em(0, .22, .07, () => m.bola(.135, .085, .12, c, { n: 11, q: 0 }));
	for (const s of [-1, 1]) m.em(s * .078, .295, .08, () => { m.bola(.05, .05, .045, c, { n: 8, q: 0 }), m.em(0, .008, .028, () => m.bola(.034, .034, .024, "#fffaf0", { n: 7, q: 0 })), m.em(0, .008, .047, () => m.bola(.016, .021, .01, "#20313a", { n: 6, q: 0 })); }), m.em(s * .15, .06, -.03, () => m.bola(.07, .06, .12, escuro, { n: 8, q: 0 }), { ry: s * .5 }), m.em(s * .17, .015, .09, () => m.bola(.06, .016, .05, escuro, { n: 6, q: 0 })), m.em(s * .075, .05, .13, () => m.bola(.028, .06, .03, c, { n: 6, q: 0 }));
}
const peleEstrela = material("varying vec3 vN,vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }",
	`varying vec3 vN,vP; void main(){ vec3 V=normalize(uCam-vP); float f=abs(dot(normalize(vN),V)); vec3 c=mix(${hex("#f08a1c")},${hex("#ffd75a")},smoothstep(.2,.9,f))*(1.+.12*sin(uT*3.)); gl_FragColor=vec4(nevoa(c,length(uCam-vP),vP.y),1.-.6*uBrilha*uEscuro);${FIM}}`, { blending: 0 });
const peleLago = material("varying vec3 vL,vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vL=position; vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }", `
	varying vec3 vL,vP;
	void main(){
		vec2 q=vL.xz/${n(LAGO.r)}; float r=length(q), on=(ruido(q*2.1+uT*.22)-.5)*.16; vec3 V=normalize(uCam-vP);
		vec3 c=mix(${hex("#1f8f98")},${hex("#6fd0bb")},smoothstep(.25,1.02,r+on)); c=mix(c,uCeu[1],.05+.34*pow(1.-max(0.,V.y),3.));
		float a=ruido(q*3.1+vec2(uT*.21,uT*.13)), b=ruido(q*3.1-vec2(uT*.17,-uT*.19)+7.); c+=vec3(.55,.75,.62)*.34*smoothstep(.09,.0,abs(a-b))*(1.-.5*r); // luz dançando
		for(int i=0;i<3;i++){ float f=float(i), w=uT*(.2+.05*f)*(i==1?-1.:1.)+f*2.1, R=.34+.16*f+.05*sin(uT*.3+f*4.); vec2 o=vec2(cos(w),sin(w))*R, d=vec2(-sin(w),cos(w))*(i==1?-1.:1.), e=q-o; float u=dot(e,d), v=e.x*d.y-e.y*d.x; v+=.018*sin(u*22.+uT*7.+f*2.)*smoothstep(.04,-.13,u);
			float corpo=length(vec2(u,v*2.7))-.085, cauda=max(abs(u+.115)-.035,abs(v)-.012-(-.08-u)*.6); c*=1.-.42*(1.-smoothstep(-.01,.022,min(corpo,cauda))); }
		c=mix(c,vec3(.9,1.,.95),.55*(1.-smoothstep(.012,.035,abs(r-.965-.02*sin(uT*1.1+atan(q.y,q.x)*5.)-on*.12))));
		if(uChuva>.01){ vec2 g=vL.xz*2.6; for(int i=0;i<2;i++){ vec2 id=floor(g+float(i)*.5), f=fract(g+float(i)*.5)-.5; float s=sorte(id+float(i)*7.), t=fract(uT*.9+s); c+=vec3(.5,.6,.6)*uChuva*(1.-t)*(1.-smoothstep(.02,.06,abs(length(f+.2*(s-.5))-t*.42))); } }
		c=mix(c,c*vec3(.12,.2,.36)+uCeu[1]*.12,uEscuro*.9); c=mix(c,vec3(dot(c,vec3(.33))),.25*uAgitado);
		gl_FragColor=vec4(nevoa(c,length(uCam-vP),vP.y),1.);${FIM}}`, { blending: 0 });

// ---------- o treino
const pertoDoLago = () => aPe.ligado && !lar.dentro && aPe.regiao?.lago ? Math.hypot(aPe.x - LAGO.x, aPe.z - LAGO.z) - LAGO.anda : 9, noTreino = () => !!vara.alvo?.lago && varaOcupa();
const atrasDoPlacar = () => Math.hypot(aPe.x - LAGO.x - LAGO.placar[0], aPe.z - LAGO.z - LAGO.placar[1]) < 1.15;
function aguaDoLago() { // na beira do laguinho a vara mira o meio dele
	if (pertoDoLago() > 1.05 || atrasDoPlacar()) return null; const dx = LAGO.x - aPe.x, dz = LAGO.z - aPe.z, d = Math.hypot(dx, dz) || 1, s = dx / d, q = dz / d, giro = Math.atan2(dx, dz); if (pescaSentado() && abs(volteia(giro - aPe.giro)) > .5) return null;
	return { lago: true, x: LAGO.x + s * .25, z: LAGO.z + q * .25, giro, d: (d + .25) * ESCALA, bx: LAGO.x - s * 1.6, bz: LAGO.z - q * 1.6 };
}
// poça da maré das ilhas (R.poca): aqui é pesca de verdade, só que de peixinho pequeno. Vale quando ele está na beira e virado para ela
function aguaDaPoca() {
	const P = aPe.regiao?.poca; if (!P || lar.dentro) return null; const dx = P.x - aPe.x, dz = P.z - aPe.z, d = Math.hypot(dx, dz) || 1, giro = Math.atan2(dx, dz), torto = (a) => abs(volteia(giro - a)); if (d > P.r + 1.75 || abs(aPe.y - P.y) > .9 || (pescaSentado() ? torto(aPe.giro) > .5 : min(torto(aPe.giro), torto(aPe.az + PI)) > 1)) return null;
	const s = dx / d, q = dz / d; return { poca: true, x: P.x + s * .2, z: P.z + q * .2, giro, d: (d + .2) * ESCALA, bx: P.x - s * (P.r - .35), bz: P.z - q * (P.r - .35) };
}
const naPoca = (x, z) => { const P = aPe.regiao?.poca; return !!P && Math.hypot(x - P.x, z - P.z) < P.r + .1; };
function lagoPerto() {
	const d = pertoDoLago(); if (d > .95 || atrasDoPlacar() || aPe.ar || aPe.senta || cata.A || rotina.A || varaOcupa() || painelAberto()) return null; const dx = LAGO.x - aPe.x, dz = LAGO.z - aPe.z, l = Math.hypot(dx, dz); if (abs(volteia(Math.atan2(dx, dz) - aPe.giro)) > 1.5) return null;
	return { lago: true, d: max(0, d), txt: "Treinar a fisgada", marca: [LAGO.x - dx / l * 1.5, LAGO.y + .55, LAGO.z - dz / l * 1.5] };
}
function treinar() { if (vara.estado === "segura") usaVara(); else if (vara.estado === "costas") treino.quer = true, muda("pega"); }
const mordeNoLago = () => 1 + 1.7 * Math.random(); // morde logo: é para repetir bastante
function fisgaNoLago(r) { // diz se foi cedo ou tarde, que é o que ensina
	const T = treino, nota = notaDe(r), cedo = r < .55; if (nota === 4) { T.seguidas++, T.melhor = max(T.melhor, T.seguidas); voa(T.seguidas === 5 ? "Cinco seguidas! Mestre da fisgada!" : FALA[4] + (T.seguidas > 1 ? ` ×${T.seguidas}` : ""), 4, boia.position), sente("feliz", T.seguidas % 5 ? 1.2 : 2.6); if (T.seguidas % 5 === 0) corpo.estica.v += 1.4; GUARDA.falta = min(GUARDA.falta, .5); }
	else T.seguidas = 0, voa(nota === 3 ? cedo ? "Quase! Um pouquinho cedo" : "Quase! Um pouquinho tarde" : cedo ? "Cedo demais" : "Tarde demais", nota, boia.position), sente("esforco", .7);
	muda("fisga"), jogaGotas(vara.boia);
}
function mexeLago(dt) { // as estrelas do placar acendem uma a uma
	if (!aPe.regiao?.lago) return; const q = min(5, treino.seguidas); treino.L.forEach((e, i) => { const quer_ = i < q ? 1 : 0; if (e.t === quer_) return; e.t = dt ? limita2(e.t + (quer_ ? 1 : -1) * dt * 3.2, 0, 1) : quer_; e.visible = e.t > .01; e.scale.setScalar(max(.01, suave(0, 1, e.t) * (1 + .5 * sin(e.t * PI)))), e.rotation.z = (1 - e.t) * 2.5; });
}
