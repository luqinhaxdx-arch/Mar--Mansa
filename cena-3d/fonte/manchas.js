// ======================================================== manchas no mar: onde cada peixe aparece, em que hora e com que clima
// Como os matinhos de um jogo de bichinhos: cada ilha tem cardume agitado (gaivotas em cima), água funda (mancha escura) e pedras com algas. A pé vale a praia e a poça.
// As manchas trocam de lugar a cada 6 horas do jogo. Pescar fora delas continua valendo, só que os raros quase não vêm.
// HABITO: uma linha por região. Depois do nome, o lugar (C cardume, E água funda, P pedras e algas, B praia e poça) e quando ele aparece:
// d dia, t fim da tarde, n noite, a mar agitado, x tempestade, f neblina, l céu limpo. Duas letras = as duas coisas juntas, e só na mancha dele. Vem de planos/peixes-186.md.
const HABITO = [
	"Sardinha C;Cavalinha C;Carapau C;Palombeta B;Peixe-espada En;Bonito Cd;Agulha-preta Bt;Atum-branco Ea;Olhete Pd;Cavala-wahoo Cx;Raia-chita Ptf;Peixe-lua Edf;Tubarão-lixa Pn",
	"Tainha C;Manjuba B;Savelha C;Peixe-rei B;Robalo Pt;Xaréu Cd;Bagre-marinho En;Barracuda Cx",
	"Corvina E;Betara B;Pampo B;Carapicu B;Pargo Pd;Trilha Bt;Cioba Pn;Dourado-do-mar Ca",
	"Peixe-agulha B;Espadarte-prata C;Peixe-voador C;Guaivira C;Peixe-machadinha En;Peixe-lanterna En;Atum-patudo Ea",
	"Peixe-palhaço P;Donzela-azul P;Sargento B;Budião-verde P;Peixe-borboleta Pd;Peixe-papagaio Pt;Peixe-cirurgião-amarelo Pd;Peixe-anjo Pa;Cirurgião-azul Cf;Peixe-mandarim Ptl",
	"Anchova C;Galo C;Linguado B;Peixe-morcego Pd;Peixe-sapo Pn;Namorado Ea;Mero Pnl;Tubarão-branco Eda",
	"Boga C;Olho-de-cão P;Baiacu-mirim B;Peixe-soldado Pn;Peixe-cofre Pd;Peixe-trombeta Pt;Peixe-unicórnio Ca;Peixe-víbora Ef;Peixe-pinha Pnf;Tubarão-martelo Cn",
	"Xerelete C;Parati B;Roncador P;Vermelho-bico-doce Pd;Peixe-cabra Bt",
	"Badejo P;Cangulo P;Peixe-pedra Pd;Peixe-escorpião Pa;Peixe-dragão Enx;Peixe-pescador Enf",
	"Biquara C;Peixe-porco P;Cocoroca P;Sargo Pd;Garoupa Pa;Peixe-sabão Bf",
	"Salema C;Pirajica P;Corcoroca-listrada P;Baiacu Bd;Peixe-bandeira Pd;Peixe-borboleta-de-cobre Pt;Peixe-leão Pa",
	"Trilha-amarela B;Maria-da-toca B;Peixe-lápis-do-mar P;Peixe-fogo Pd;Peixe-falcão Pd",
	"Tubarão-baleia Edl"
].join(";").split(";").map((q) => q.split(" "));
const LUGAR_PEIXE = { C: "cardume", E: "água funda", P: "pedras e algas", B: "praia e poça" }, QUANDO_PEIXE = { d: "só de dia", t: "fim da tarde", n: "só à noite", a: "mar agitado", x: "tempestade", f: "neblina", l: "céu limpo" };
{ const H = new Map(HABITO); for (const p of CARDUME.flat()) { const h = H.get(p.nome) || "C"; p.onde = h[0], p.quando = h.slice(1); } }
const MAR_ABERTO = CARDUME[REGIOES.length], ondeTxt = (p) => MAR_ABERTO.includes(p) ? "Grande Azul" : LUGAR_PEIXE[p.onde]; // os que não são de ilha nenhuma
const quandoTxt = (p) => p.quando ? [...p.quando].map((c) => QUANDO_PEIXE[c]).join(" e ") : "sempre";
const AGORA = {
	d: () => tempo.noite < .5 && !AGORA.t() && tempo.hora > 6.4, t: () => tempo.hora > 12 && tempo.entardecer > .38, n: () => tempo.noite >= .5,
	a: () => tempo.agitado > .33 || tempo.temporal > .38, x: () => tempo.temporal > .38, f: () => tempo.nevoa > .4, l: () => tempo.temporal < .25 && tempo.agitado < .33 && tempo.nevoa < .3
};
const podeAgora = (p) => [...p.quando].every((c) => AGORA[c]());

// ---------- o sorteio: fisgada melhor, sequência de perfeitas e molinete puxam a sorte para os raros e os pesados
const ESPERA_NA = { C: .55, E: .85, P: .85 }, teste_ = { peixe: null };
function chancesDe(nota, praia) { // [[peixe, peso]]; separado do sorteio para poder conferir as contas
	const f = nota === 4 ? 2 * (1 + .1 * min(10, max(0, pescaria.combo - 1))) : nota === 3 ? 1.5 : 1, g = f * sorteMolinete(nota), P = [100, 26 * f, 9 * g, 7 * g], onde = praia ? "B" : manchaAqui()?.tipo;
	const serve = (p) => !praia || (praia === "poca" ? p.de < .2 && p.raro < 2 : p.de < 1.5 && p.raro < 3), T = [...CARDUME[regiaoAgora.id], ...(!praia && manchaAqui()?.grande ? MAR_ABERTO : [])].filter(serve), L = T.filter((p) => podeAgora(p) && (p.quando.length < 2 || p.onde === onde)), n = [0, 0, 0, 0]; if (!L.length) L.push(...T.filter((p) => !p.raro)), L.length || L.push(T[0]); for (const p of L) n[p.raro]++;
	return L.map((p) => [p, P[p.raro] / n[p.raro] * (p.onde === onde ? 1 : praia ? .5 : onde ? [.4, .35, .15, 0][p.raro] : [1, .6, .2, 0][p.raro])]);
}
function sorteiaPescado(nota, praia) {
	const L = chancesDe(nota, praia); let s = Math.random() * L.reduce((a, [, w]) => a + w, 0), p = (L.find(([, w]) => (s -= w) < 0) || L[0])[0]; if (teste_.peixe && (!praia || teste_.peixe.de < 1.5)) p = teste_.peixe;
	const teto = min(p.ate, praia === "poca" ? .35 : max(p.de * 3, praia ? 9 : 45)); return { ...p, kg: p.de + (max(p.de, teto) - p.de) * Math.random() ** (nota === 4 ? 1.05 : 1.6) };
}

// ---------- onde elas ficam: sorteadas por região e por época, no mapa do mar
const MANCHA = { C: { r: 8, vao: [24, 99], longe: [45, 210], n: 2, nome: "Cardume agitado" }, E: { r: 16, vao: [30.5, 99], longe: [110, 300], n: 2, nome: "Água funda", largo: 24 }, P: { r: 9, vao: [10.5, 20], longe: [30, 260], n: 2, nome: "Pedras e algas" } }, TIPOS_MANCHA = "CEP";
// o Grande Azul: uma mancha só no mar inteiro, no canto mais longe de todas as ilhas. Não muda de lugar. É onde vive o tubarão-baleia
const GRANDE_FUNDO = { tipo: "E", grande: true, S: 1430, L: 940, r: 44, ver: 0, id: 7, regiao: -1 }, nomeDaMancha = (m) => m.grande ? "Grande Azul" : MANCHA[m.tipo].nome;
const manchas = { mapa: new Map(), aqui: null, avisou: null, perto: [] };
const epoca = () => floor((tempo.dia * 24 + tempo.hora) / 6);
function sorteiaManchas(R, e) {
	const L = [], r = J.sorteio(9001 + R.id * 397 + e * 7919); for (let i = 0; i < 9; i++) r();
	for (const tipo of TIPOS_MANCHA) { const M = MANCHA[tipo]; for (let i = 0; i < M.n; i++) for (let vez = 0; vez < 160; vez++) { const a = r() * 2 * PI, d = entre(...M.longe, r()), S = R.mx + sin(a) * d, Z = R.mz + cos(a) * d, v = vaoEm(S, Z); if (abs(S) > MAR.x - 60 || abs(Z) > MAR.z - 60 || v < M.vao[0] || v > M.vao[1]) continue; if (M.largo && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, z]) => vaoEm(S + x * M.largo, Z + z * M.largo) < 28)) continue; if (L.some((q) => Math.hypot(q.S - S, q.L - Z) < q.r + M.r + 22)) continue; L.push({ tipo, S, L: Z, r: M.r * entre(.85, 1.15, r()), ver: 0, id: r() * 99, regiao: R.id }); break; } }
	return L;
}
const naCenaMar = (S, L) => { const a = S - viagem.S, b = L - viagem.L; return [cos(RUMO) * a + sin(RUMO) * b, cos(RUMO) * b - sin(RUMO) * a]; }; // do mapa para a cena
function mexeManchas(dt) {
	const M = manchas, e = epoca(), f = frente(bordo.g), boiaX = bordo.x + f[0] * (B.linha + 1), boiaZ = bordo.z + f[1] * (B.linha + 1); M.perto.length = 0;
	for (const R of REGIOES) { if (!R.raso || distancia(R) > 760) { if (distancia(R) > 900) M.mapa.delete(R.id); continue; } let q = M.mapa.get(R.id); if (!q) M.mapa.set(R.id, q = { e, L: sorteiaManchas(R, e) }); else if (q.e !== e && !(M.aqui?.regiao === R.id) && !linhaFora()) { q.some = true; if (q.L.every((m) => m.ver < .01)) q.e = e, q.some = false, q.L = sorteiaManchas(R, e); } // não some debaixo de quem está pescando nela
		for (const m of q.L) { [m.x, m.z] = naCenaMar(m.S, m.L), m.d = Math.hypot(m.x - bordo.x, m.z - bordo.z), m.ver += ((q.some ? 0 : 1) - m.ver) * (1 - exp(-dt * 1.4)); if (m.d < 420) M.perto.push(m); } }
	{ const m = GRANDE_FUNDO; [m.x, m.z] = naCenaMar(m.S, m.L), m.d = Math.hypot(m.x - bordo.x, m.z - bordo.z); if (m.d < 420) m.ver += (1 - m.ver) * (1 - exp(-dt * 1.4)), M.perto.push(m); else m.ver = 0; }
	M.perto.sort((a, b) => a.d - b.d); M.aqui = aPe.ligado ? null : M.perto.find((m) => m.ver > .4 && Math.hypot(m.x - boiaX, m.z - boiaZ) < m.r + 2.5) || null;
	if (M.aqui && M.avisou !== M.aqui && !bordo.rota) M.avisou = M.aqui, recado(nomeDaMancha(M.aqui)); else if (!M.aqui && M.avisou && !(M.avisou.d < M.avisou.r + 25)) M.avisou = null;
	const u = U.uMancha.value; for (let i = 0; i < 3; i++) { const m = M.perto[i]; u[i * 4 + 2] = 0; if (m && m.d < 420) u[i * 4] = m.x, u[i * 4 + 1] = m.z, u[i * 4 + 2] = m.r, u[i * 4 + 3] = TIPOS_MANCHA.indexOf(m.tipo) + 1 + min(.98, m.ver); }
	vesteManchas();
}
const manchaAqui = () => manchas.aqui;

// ---------- o que aparece em cima delas: peixinhos pulando e gaivotas no cardume, folhas de alga boiando nas pedras. Tudo mexido na placa de vídeo
const enfeite_ = { cardume: null, algas: null };
function fazCardume() {
	const u = { uOnde: { value: [0, 0, 8, 0] } }, g = J.grupo(cena), r = J.sorteio(611);
	{ // peixinhos: corpo de seis lados com cauda; cada um pula num lugar novo a cada volta, e a água espirra na saída e na entrada
		const p = [], s = [], q = [], id = [], N = 16, R = 6, C = [[.5, .01], [.3, .075], [.05, .1], [-.2, .07], [-.38, .024]];
		for (let i = 0; i < N; i++) { const w = [r(), r(), i]; const b = p.length / 3; C.forEach(([x, h]) => { for (let j = 0; j < R; j++) { const a = j / R * 2 * PI; p.push(x, cos(a) * h, sin(a) * h * .6), s.push(...w), q.push(0, .5 - .5 * cos(a)); } }); for (let k_ = 1; k_ < C.length; k_++) for (let j = 0; j < R; j++) { const a = b + k_ * R + j, d = b + k_ * R + (j + 1) % R; id.push(a - R, d - R, a, a, d - R, d); } const c = p.length / 3; for (const [x, y] of [[-.35, 0], [-.6, .15], [-.5, 0], [-.6, -.15]]) p.push(x, y, 0), s.push(...w), q.push(0, .25); id.push(c, c + 1, c + 2, c, c + 2, c + 3);
			for (let k_ = 0; k_ < 12; k_++) { const v = p.length / 3, a = r() * 2 * PI, f = .25 + .6 * r(); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(cos(a) * f, 1.1 + 1.2 * f, sin(a) * f), s.push(...w), q.push(k_ < 6 ? 1 : 2, (x + 1) * 1.5 + (y + 1) * .5); id.push(v, v + 1, v + 2, v, v + 2, v + 3); } }
		const m = poe(geometria(p, id, { aS: [s, 3], aQ: [q, 2] }), material(`attribute vec3 aS; attribute vec2 aQ; uniform vec4 uOnde; varying vec3 vP,vN; varying vec2 vQ; varying vec2 vU;
			void main(){ float T=uT*(.42+.16*aS.x)+aS.y*7., n=floor(T), u=fract(T)*2.6; vec2 h=vec2(sorte(vec2(n,aS.z)),sorte(vec2(aS.z+3.,n*1.7))); float a=h.x*6.283, gi=h.y*6.283+n; vec2 o=uOnde.xy+vec2(cos(a),sin(a))*uOnde.z*.72*sqrt(h.y), dr=vec2(cos(gi),sin(gi)); float L=1.5+.9*h.x, H=.75+.6*h.y; vQ=aQ; vU=vec2(0.); vec3 q=position; bool vale=sorte(vec2(n*.7,aS.z*1.3))<.72; vN=vec3(0.,1.,0.);
				if(aQ.x<.5){ float w=clamp(u,0.,1.), ang=atan(4.*H*(1.-2.*w),L); q.z+=sin(uT*24.+aS.z-q.x*6.)*.07*(.5-q.x); q*=.95; vec2 r2=vec2(q.x*cos(ang)-q.y*sin(ang),q.x*sin(ang)+q.y*cos(ang)); vec2 xz=o+dr*(L*(w-.5)+r2.x)+vec2(-dr.y,dr.x)*q.z; vP=vec3(xz.x,altura(o)+4.*H*w*(1.-w)-.22+r2.y,xz.y); if(u>1.02||!vale) vP.y=-9.; }
				else { float t=(aQ.x<1.5?u:u-.94)*.95; vec2 b=o+dr*L*(aQ.x<1.5?-.5:.5); vP=vec3(b.x+q.x*t,altura(b)+q.y*t*1.5-2.9*t*t,b.y+q.z*t); vU=vec2(aQ.y>2.4?1.:-1.,(aQ.y>.5&&aQ.y<1.5)||aQ.y>3.5?1.:-1.); if(t<0.||t>.8||!vale) vP.y=-9.; }
				vec4 e=viewMatrix*vec4(vP,1.); if(aQ.x>.5) e.xy+=vU*.055*(1.+.02*length(e.xyz)); gl_Position=projectionMatrix*e; }`,
			`uniform vec4 uOnde; varying vec3 vP,vN; varying vec2 vQ,vU; void main(){ if(vP.y<-4.) discard; float d=length(vP-uCam), cl=1.-.68*uEscuro; if(vQ.x>.5){ float a=1.-smoothstep(.6,1.,length(vU)); if(a<.05) discard; gl_FragColor=vec4(nevoa(${hex("#f4fffa")}*cl,d,0.),a*.9*uOnde.w); } else { vec3 c=mix(${hex("#3c7f97")},${hex("#e9f6f2")},smoothstep(.22,.55,vQ.y)); gl_FragColor=vec4(nevoa(c*cl,d,0.),uOnde.w); }${FIM}}`, { depthWrite: false }, u), 4.3, g);
	}
	{ // gaivotas em cima: asa em três partes, com a ponta escura. Rodam perto da água e às vezes mergulham
		const p = [], s = [], q = [], id = [], N = 9; const fio = [[0, .13, -.1, 0], [.42, .15, -.11, .35], [.85, .07, -.11, .72], [1.28, -.1, -.17, 1]];
		for (let i = 0; i < N; i++) { const w = [r(), r(), i], pt = (x, y, z, f, c) => { p.push(x, y, z), s.push(...w), q.push(f, c); return p.length / 3 - 1; }; const C = [[.44, .012], [.36, .05], [.14, .085], [-.12, .07], [-.34, .03]], R = 6, b = p.length / 3; C.forEach(([x, h]) => { for (let j = 0; j < R; j++) { const a = j / R * 2 * PI; pt(x, cos(a) * h, sin(a) * h, 0, cos(a) > .4 && x < .2 ? .35 : x > .4 ? 2 : 0); } }); for (let k_ = 1; k_ < C.length; k_++) for (let j = 0; j < R; j++) { const a = b + k_ * R + j, d = b + k_ * R + (j + 1) % R; id.push(a - R, d - R, a, a, d - R, d); } { const c = [pt(-.28, .01, .03, 0, 0), pt(-.28, .01, -.03, 0, 0), pt(-.54, .01, -.12, 0, 0), pt(-.54, .01, .12, 0, 0)]; id.push(c[0], c[1], c[2], c[0], c[2], c[3]); }
			for (const l of [1, -1]) { const v = fio.map(([z, a, c, f], j) => [pt(a, .05, l * (z + .04), f, j === 3 ? 1 : .35), pt(c, .05, l * (z + .04), f, j === 3 ? 1 : .2)]); for (let j = 1; j < 4; j++) id.push(v[j - 1][0], v[j][0], v[j - 1][1], v[j - 1][1], v[j][0], v[j][1]); } }
		poe(geometria(p, id, { aS: [s, 3], aQ: [q, 2] }), material(`attribute vec3 aS; attribute vec2 aQ; uniform vec4 uOnde; varying float vC,vD,vA;
			void main(){ float sg=aS.x>.45?1.:-1., vel=.42+.2*aS.y, f=uT*vel*sg+aS.z*.7, ra=uOnde.z*(.35+.75*aS.x), ci=fract(uT*.06+aS.y*3.), me=smoothstep(.0,.12,ci)*(1.-smoothstep(.16,.32,ci)); float al=entre_(3.2+3.6*aS.y+.5*sin(uT*.7+aS.z*2.),.7,me);
				float bat=mix(.22+.1*sin(uT*1.3+aS.z),sin(uT*(9.+3.*aS.x)+aS.z*2.),max(smoothstep(-.1,.5,sin(uT*.8+aS.z*1.9)),smoothstep(.16,.24,ci)*(1.-smoothstep(.36,.5,ci)))); vec3 q=position*(.9+.25*aS.y); float w=aQ.x; q.y+=bat*(.42*w+.26*w*w)-.12*w*w; q.z*=1.-.16*abs(bat)*w; float ro=.38*sg; q=vec3(q.x,q.y*cos(ro)+q.z*sin(ro),q.z*cos(ro)-q.y*sin(ro));
				vec2 d=vec2(-sin(f),cos(f))*sg; vec3 c=vec3(uOnde.x+cos(f)*ra,al,uOnde.y+sin(f)*ra), P=c+vec3(d.x*q.x-d.y*q.z,q.y,d.y*q.x+d.x*q.z); vC=aQ.y; vD=length(P-uCam); vA=uOnde.w; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`.replace("void main", "float entre_(float a,float b,float t){ return a+(b-a)*t; } void main"),
			`varying float vC,vD,vA; void main(){ vec3 c=vC>1.5?${hex("#f2a53c")}:mix(${hex("#fffdf4")},${hex("#9fb4c2")},smoothstep(.0,.35,vC)); c=mix(c,${hex("#2c3a48")},smoothstep(.62,.9,vC)*step(vC,1.5)); c=mix(c,c*${hex("#7f9cc4")}*.55,uEscuro); gl_FragColor=vec4(nevoa(c,vD,6.),vA*(1.-uHora.x)*(1.-.9*uHora.z)*smoothstep(1.2,3.,vD));${FIM}}`, {}, u), 4.3, g);
	}
	return { g, u };
}
function fazAlgas() {
	const u = { uOnde: { value: [0, 0, 9, 0] } }, g = J.grupo(cena), r = J.sorteio(613), p = [], q = [], id = [];
	for (let i = 0; i < 46; i++) { const a = r() * 2 * PI, d = sqrt(r()) * .92, cx = cos(a) * d, cz = sin(a) * d, gi = r() * 2 * PI, n = 3 + floor(r() * 3), tom = r(); // um tufo: fitas que se abrem de um talo, com bolinhas de ar
		for (let k_ = 0; k_ < n; k_++) { const g_ = gi + (k_ - (n - 1) / 2) * .55, L = .9 + 1.1 * r(), w = .09 + .06 * r(), cu = (r() - .5) * 1.6, b = p.length / 3; let x = 0, z = 0, h = g_; for (let j = 0; j <= 7; j++) { const t = j / 7, e = w * (.35 + 1.5 * t) * (1 - t ** 3) * (1 + .18 * (j % 2)); for (const s of [1, -1]) p.push(cx, 0, cz), q.push(x - sin(h) * e * s, z + cos(h) * e * s, tom, t); x += cos(h) * L / 7, z += sin(h) * L / 7, h += cu / 7; } for (let j = 0; j < 7; j++) { const v = b + j * 2; id.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); } }
	}
	poe(geometria(p, id, { aQ: [q, 4] }), material(`attribute vec4 aQ; uniform vec4 uOnde; varying vec3 vP; varying vec2 vQ; void main(){ vec2 c=uOnde.xy+position.xz*uOnde.z, o=aQ.xy; float b=.16*aQ.w*sin(uT*.9+c.x*.7+aQ.z*9.+aQ.w*2.5); o=vec2(o.x-b*o.y,o.y+b*o.x); vec2 xz=c+o; vP=vec3(xz.x,altura(xz)+.035+.03*aQ.w*sin(uT*1.3+aQ.z*20.),xz.y); vQ=aQ.zw; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
		`uniform vec4 uOnde; varying vec3 vP; varying vec2 vQ; void main(){ if(noCasco(vP)||noBote(vP)) discard; vec3 c=mix(mix(${hex("#4d6b2a")},${hex("#8c6a2b")},smoothstep(.45,.9,vQ.x)),mix(${hex("#9db64a")},${hex("#d3a648")},smoothstep(.45,.9,vQ.x)),vQ.y); float d=length(vP-uCam); c*=1.-.66*uEscuro; gl_FragColor=vec4(nevoa(c,d,0.),uOnde.w*.96);${FIM}}`, { depthWrite: false }, u), 4.1, g);
	return { g, u };
}
function vesteManchas() { // um enfeite de cada tipo, no mais perto
	const E = enfeite_; for (const [tipo, qual_, faz] of [["C", "cardume", fazCardume], ["P", "algas", fazAlgas]]) { const m = manchas.perto.find((q) => q.tipo === tipo), v = m && m.d < 300 ? m.ver : 0; if (v > .01) E[qual_] ??= faz(); const o = E[qual_]; if (!o) continue; o.g.visible = v > .01; if (o.g.visible) o.u.uOnde.value = [m.x, m.z, m.r, min(1, v * 1.02) * (1 - suave(240, 300, m.d))]; }
}

// ---------- neblina de alguns dias: de manhã, no fim da tarde ou de noite, para os peixes que só vêm com ela
function nevoaDoDia(dia, h) { const s = J.sorteio(dia * 613 + 77); s(), s(); const q = s(), quando_ = s(); if (q > .6) return 0; const [a, b] = quando_ < .34 ? [7.2, 10.2] : quando_ < .67 ? [16.6, 19.4] : [20.6, 23.6]; return .9 * suave(a, a + .5, h) * (1 - suave(b - .5, b, h)); }

// ---------- só na versão de teste: escolher o próximo peixe e levar o barco até uma mancha
function pintaTeste() {
	const bt = (n_, t, s = "", on = false) => `<button type="button" data-prox="${n_}" aria-pressed="${on}">${t}${s ? `<small>${s}</small>` : ""}</button>`; $("tsLista").innerHTML = bt("", "Sorteio normal", "", !teste_.peixe) + [...REGIOES, { nome: "Mar aberto", id: REGIOES.length }].map((R) => { const L = CARDUME[R.id].filter((p) => temModelo(p.nome)); return L.length ? `<h3>${R.nome}</h3>${L.map((p) => bt(p.nome, p.nome, `${ondeTxt(p)} · ${quandoTxt(p)}`, teste_.peixe === p)).join("")}` : ""; }).join("");
	for (const b of $("tsMancha").children) b.disabled = aPe.ligado || b.dataset.mancha !== "G" && !manchas.perto.some((m) => m.tipo === b.dataset.mancha);
}
function mexeNoTeste(e) {
	const b = e.target.closest("[data-prox],[data-mancha]"); if (!b || b.disabled) return; if (b.dataset.mancha) { const m = b.dataset.mancha === "G" ? GRANDE_FUNDO : manchas.perto.find((q) => q.tipo === b.dataset.mancha); if (!m || !noLeme()) return; const [fx, fz] = frente(bordo.g), d = B.linha + 1; Object.assign(leme, { v: 0, w: 0, wx: 0, wz: 0 }), deslizaMundo(m.x - fx * d, m.z - fz * d), abre(); return; }
	teste_.peixe = PEIXES_CONHECIDOS.get(b.dataset.prox) || null, recado(teste_.peixe ? `Agora só vem ${teste_.peixe.nome}` : "Sorteio normal"), pintaTeste();
}
