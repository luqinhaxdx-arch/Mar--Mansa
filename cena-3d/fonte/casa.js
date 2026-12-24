// ======================================================== a casa por dentro: um cenário separado, com carregamento
// Enquanto ele está dentro, o mar e as ilhas não são desenhados: quadroLar() faz o quadro inteiro no lugar de quadro().
// Usa as medidas da ilha (antes da ESCALA): x para a direita, z positivo para a porta da rua. Os cômodos são as faces de dentro das paredes.
// Parede, chão e teto levam m.com({ vento: 1 }): são sólidos, nunca somem, e a câmera não passa por eles (solidos()). O resto se desmancha perto da câmera.
const LAR = {
	alto: 3.75, rodape: .2, meio: [6.5, 4.9], porta: [0, 4.9], chega: [0, 2.3, PI], // meio: do centro até as paredes de fora
	cam: { dist: 7.8, alvo: 2.5, el: .3, folga: .18, perto: 1.9, fov: [48, 65] }, // folga: distância da parede; perto: o mínimo até ele, subindo se faltar chão
	comodos: {
		sala: { nome: "Sala", caixa: [-6.5, 1.86, -.32, 4.9], cor: "#f5e4c0", luz: [-2.7, 2.95, 2.2] },
		cozinha: { nome: "Cozinha", caixa: [2.02, 6.5, -.82, 4.9], cor: "#f3dc9c", luz: [4.1, 2.95, 2.4] },
		corredor: { nome: "Corredor", caixa: [.08, 1.86, -4.9, -.32], cor: "#efe0c2", luz: [.97, 3.1, -2.6] },
		quarto: { nome: "Quarto", caixa: [-6.5, -.08, -4.9, -.48], cor: "#b9d8d3", luz: [-3.65, 1.35, -4.4] },
		banheiro: { nome: "Banheiro", caixa: [2.02, 6.5, -4.9, -.98], cor: "#d5e8e3", luz: [4.2, 3.1, -2.9] }
	},
	// centro, para que lado ela olha (para dentro), largura, altura e cômodo; mesma conta de janelas da casa por fora
	janelas: [[-3.6, 1.7, 4.9, 0, -1, 1.3, 1.15, "sala"], [4.2, 1.7, 4.9, 0, -1, 1.3, 1.15, "cozinha"], [-6.5, 1.7, 2.1, 1, 0, 1.25, 1.15, "sala"], [6.5, 1.75, 2, -1, 0, 1.2, 1.1, "cozinha"], [-3, 1.75, -4.9, 0, 1, 1.15, 1.15, "quarto"], [4.2, 2.15, -4.9, 0, 1, .95, .8, "banheiro"]]
};
// paredes de dentro: eixo em que corre, linha do meio, de onde até onde vai e o vão [centro, largura, altura]
const DIVISAS = { quarto: ["z", 0, -4.9, -.32, [-2.2, 1.42, 2.45]], banheiro: ["z", 1.94, -4.9, -.9, [-2.3, 1.42, 2.45]], cozinha: ["z", 1.94, -.9, 4.9, [1.9, 2.3, 2.55]], tv: ["x", -.4, -6.5, .08], fogao: ["x", -.9, 1.94, 6.5], passagem: ["x", -.4, .08, 1.86, [.97, 1.78, 2.55]] };
const ALTOS = [[-6.34, -5.26, -.32, .1], [3.99, 4.81, -.82, -.03], [5.3, 6.4, -.82, -.2], [-2.2, -.52, -4.9, -4.15]]; // móveis altos, que também seguram a câmera: estante, geladeira, armário e guarda-roupa
const lar = { dentro: false, troca: false, pronto: false, obra: null, ilha: null, cena: new J.Scene(), regiao: null, comodo: "sala" };
const uLar = { uAcesa: { value: 0 }, uDia: { value: 1 }, uCorDia: { value: V3(1, 1, 1) }, uSolLar: { value: V3() }, uFora: { value: V3() } }; // uFora: neblina, clarão do raio e tempestade do lado de fora
const comodoEm = (x, z) => { let bom = "sala", md = 1e9; for (const [n_, { caixa: [a, b, c, d] }] of Object.entries(LAR.comodos)) { const q = max(a - x, x - b, 0) + max(c - z, z - d, 0); if (q < md) md = q, bom = n_; } return bom; };

// ---------- luz de dentro: claridade que entra por cada janela, sol no chão e, no escuro, as lâmpadas
const v3 = (l) => `vec3(${l.map(n).join()})`, v4 = (l) => `vec4(${l.map(n).join()})`;
const peleLar = material(`attribute vec3 aMais; varying vec3 vP,vL,vN,vCor,vM; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vL=position; vN=mat3(modelMatrix)*normal; vCor=color; vM=aMais; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_SOMBRA + `
	varying vec3 vP,vL,vN,vCor,vM; uniform float uAcesa,uDia; uniform vec3 uFora,uCorDia,uSolLar,uLuz,uDono,uCorAgua;
	float noComodo(vec3 p,vec4 c,float sobra){ vec2 d=max(max(c.xz-p.xz,p.xz-c.yw),0.); return 1.-smoothstep(0.,sobra,length(d)); }
	void main(){
		float dist=length(vP-uCam), pt=sorte(floor(gl_FragCoord.xy)*.017);
		if(vM.y<.5&&(uPasso<.5||uPasso>1.5)){ // móvel colado na câmera, ou entre ela e ele, abre um buraco
			if(pt>smoothstep(.75,1.5,dist)) discard;
			vec3 e=uDono-uCam, r=vP-uCam; float L=length(e), t=dot(r,e)/L; if(t<L-.9&&pt>max(.1*smoothstep(1.6,2.8,dist),smoothstep(.8,1.5,length(r-e*t/L)))) discard;
		}
		vec3 N=normalize(vN), V=normalize(uCam-vP); { vec3 G=cross(dFdx(vP),dFdy(vP)); if(dot(G,V)<0.) G=-G; if(dot(N,G)<0.) N=-N; }
		APOIO(N,vP)
		if(vM.x>.5&&vM.x<1.5){ // vidro: o céu e o mar lá de fora, com o horizonte no lugar certo
			float y=-V.y; vec3 c=y<0.?mix(uCorBruma,uCorAgua*1.3*mix(vec3(1.),vec3(.16,.24,.36),1.-uDia),smoothstep(0.,.25,-y)):mix(uCeu[0],uCeu[3],smoothstep(0.,.5,y)); c+=uFora.y*.35; c=mix(c,uCorNevoa,uFora.x*.7); c+=.1*pow(max(0.,1.-abs(dot(N,V))),3.); c+=vec3(.05)*step(.93,fract((vL.x+vL.z+vL.y*.7)*1.1)); gl_FragColor=vec4(c,1.-.16*uDia*uBrilha);${FIM} return; }
		float so=uSombraOn>.5?sombraBarco((uMSombra*vec4(vP+N*.05,1.)).xyz,.0016):1., ao=oclusao(); vec3 luz=vec3(0.);
		{ float teto=max(0.,-N.y); vec3 base=mix(vec3(.13,.16,.27),mix(vec3(.62,.6,.6),uCorDia,.3)*.8,uDia); luz+=base*(.82+.18*N.y+.1*teto); } // claridade geral
		luz+=mix(vec3(.05,.06,.1),vec3(.34,.31,.25),max(uDia,uAcesa*.6))*max(0.,dot(N,uLuz))*so;
		${LAR.janelas.map(([x, y, z, nx, nz, w, h, c]) => `{ vec3 d=${v3([x + nx * .1, y, z + nz * .1])}-vL; float q=dot(d,d); vec3 l=d/sqrt(q); luz+=uCorDia*uDia*${n(w * h * 2.6)}*max(0.,-dot(l,${v3([nx, 0, nz])}))*max(0.,dot(N,l)*.75+.25)/(1.+q)*noComodo(vL+N*.06,${v4(LAR.comodos[c].caixa)},1.4)*mix(.75,1.,so);
			${nz < 0 || nx > 0 ? `{ float t=${nz < 0 ? `(${n(z)}-vL.z)/uSolLar.z` : `(${n(x)}-vL.x)/uSolLar.x`}; vec3 b=vL+uSolLar*t; vec2 u=vec2(${nz < 0 ? `b.x-(${n(x)})` : `b.z-(${n(z)})`},b.y-${n(y)}), k=abs(u)-vec2(${n(w / 2)},${n(h / 2)}); float bl=.02+.03*t, s=smoothstep(bl,-bl,max(k.x,k.y))*smoothstep(.02,.02+bl,abs(u.x))*smoothstep(.02,.02+bl,abs(u.y-${n(h * .12)})); luz+=vec3(1.25,1.02,.66)*uCorDia*s*step(.05,t)*max(0.,dot(N,uSolLar))*uSolLar.y*uDia*1.5*(1.-uFora.z)*(1.-uFora.x*.8)*noComodo(vL+N*.06,${v4(LAR.comodos[c].caixa)},.1); }` : ""} }`).join("\n\t\t")}
		if(uAcesa>0.){ ${Object.values(LAR.comodos).map(({ luz, caixa }) => `{ vec3 d=${v3(luz)}-vL; float q=dot(d,d); luz+=vec3(1.,.66,.35)*uAcesa*2.3*max(0.,dot(N,d/sqrt(q))*.72+.28)/(1.+q*.42)*noComodo(vL+N*.06,${v4(caixa)},1.2)*mix(.7,1.,so); }`).join("\n\t\t")} }
		vec3 cor=vCor*(1.+(ruido(vL.xz*1.7+vL.y*2.1)-.5)*.07+(ruido(vec2(vL.x+vL.z*.8,vL.y)*vec2(9.,12.))-.5)*.05), c=cor*luz*mix(.42,1.,ao);
		c+=(pow(max(0.,dot(N,normalize(uLuz+V))),26.)*.05*so+pow(1.-abs(dot(N,V)),4.)*max(0.,N.y+.25)*.05)*max(uDia,uAcesa); c+=${hex("#b3cbff")}*uRaio.x*.05;
		float a=1.; if(vM.x>1.5) c=mix(c,vCor*${v3([1.5, 1.2, .8])},uAcesa), a=1.-.75*uAcesa*uBrilha;
		gl_FragColor=vec4(c,a);${FIM}}`, { vertexColors: true, blending: 0 }, uLar);

// ---------- peças dos móveis (a frente fica para +z). Simples por enquanto: o capricho é do segundo lote
const PANO = { sofa: "#5b9a9b", sofa2: "#6fb0ad", tapete: "#d0694f", tapete2: "#f0d7a2", colcha: "#d96a52", lencol: "#fbf0d8", louca: "#fbf6ea", geladeira: "#8cc6c0" };
const almofada = (m, w, h, d, c, b = .08) => m.bloco(w, h, d, c, b, { q: .03 });
const pes = (m, w, d, h, c = TOM.escura, g = .07) => { for (const x of [-1, 1]) for (const z of [-1, 1]) m.em(x * (w / 2 - g), h / 2, z * (d / 2 - g), () => m.bloco(g, h, g, c, .015)); };
const gaveteiro = (m, w, h, d, linhas, colunas, c = TOM.madeiras[1]) => { // caixa com gavetas ou portas
	m.em(0, h / 2 + .05, 0, () => m.bloco(w, h - .1, d, c, .03)), m.em(0, .05, -.02, () => m.bloco(w - .08, .1, d - .08, TOM.escura, .01)); m.em(0, h + .02, .015, () => m.bloco(w + .08, .06, d + .07, TOM.madeiras[0], .02));
	const a = (w - .08) / colunas, b = (h - .18) / linhas; for (let i = 0; i < colunas; i++) for (let j = 0; j < linhas; j++) m.em((i - (colunas - 1) / 2) * a, .14 + b * (j + .5), d / 2 + .01, () => { m.bloco(a - .05, b - .05, .04, TOM.madeiras[(i + j) % 2 ? 0 : 2], .015); m.em(linhas > 1 || colunas < 2 ? 0 : (i % 2 ? -1 : 1) * a * .36, 0, .035, () => m.bola(.028, .028, .028, TOM.latao, { n: 6 })); });
};
const cadeira = (m, c = TOM.porta) => { m.em(0, .4, 0, () => m.bloco(.5, .06, .48, c, .025)); for (const x of [-1, 1]) { m.em(x * .2, .19, .19, () => m.bloco(.055, .4, .055, TOM.madeiras[2], .015)); m.em(x * .2, .48, -.21, () => m.bloco(.055, .98, .055, TOM.madeiras[2], .015)); } for (const y of [.62, .82]) m.em(0, y, -.21, () => m.bloco(.42, .11, .035, c, .015)); };
const abajur = (m, h = .42) => { m.torno([[.001, 0], [.12, 0], [.12, .03], [.04, .06], [.055, h * .35], [.02, h * .55], [.02, h * .7]], TOM.latao, 12); m.com({ luz: 2 }, () => m.em(0, h * .6, 0, () => m.torno([[.2, 0], [.12, .24], [.001, .245]], "#fbe3ae", 16))); };
const pendente = (m, y, desce = .55) => { m.vara([0, y, 0], [0, y - desce, 0], .014, TOM.ferro, 5); m.em(0, y - desce - .2, 0, () => { m.torno([[.26, 0], [.2, .1], [.07, .2], [.03, .24]], TOM.porta2, 16); m.com({ luz: 2 }, () => m.em(0, .02, 0, () => m.bola(.09, .09, .09, "#ffe9b0", { n: 8, q: 0 }))); }); };
const tapete = (m, w, d, c, c2) => { m.em(0, .012, 0, () => m.bloco(w, .024, d, c, .01, { q: 0 })), m.em(0, .017, 0, () => m.bloco(w - .22, .024, d - .22, c2, .01, { q: 0 })), m.em(0, .021, 0, () => m.bloco(w - .34, .024, d - .34, c, .01, { q: 0 })); };
const folhaDePorta = (m, w, h, cores, vigia) => { const N_ = 5; for (let i = 0; i < N_; i++) m.em((i - 2) * w / N_, h / 2, 0, () => m.bloco(w / N_ * .97, h, .07, cores[i % 2], .02)); for (const y of [.22, .82]) m.em(0, h * y, 0, () => m.bloco(w * .8, .07, .1, TOM.ferro, .012)); m.em(w * .38, h * .47, 0, () => { m.vara([0, 0, -.1], [0, 0, .1], .016, TOM.latao, 6); for (const s of [-1, 1]) m.em(0, 0, s * .1, () => m.bola(.05, .05, .05, TOM.latao, { n: 7 })); }); if (vigia) m.em(0, h * .69, .035, () => janela(m, .44, 0, { redonda: true })); };
const livros = (m, w) => { for (let x = -w / 2; x < w / 2 - .06;) { const e = m.vai(.045, .09), h = m.vai(.2, .3); m.em(x + e / 2, h / 2, 0, () => m.bloco(e * .92, h, .2, um_de(m, [TOM.vermelho, TOM.porta, TOM.amarelo, TOM.cal2, TOM.porta2, "#7d9b6a"]), .012), { rz: m.r() < .12 ? -.12 : 0 }); x += e; } };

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
	// portas: a da rua fechada, igual à de fora; quarto e banheiro só têm o vão, sem folha; a do porão, no fim do corredor, trancada
	m.com({ vento: 1 }, () => m.em(0, 0, Z + .06, () => folhaDePorta(m, 1.34, 2.38, [TOM.porta, "#63b0bd"], true), { ry: PI }));
	m.em((xq + xb) / 2, 0, .03 - Z, () => m.com({ vento: 1 }, () => { folhaDePorta(m, 1.1, 2.3, ["#a26a44", "#8f5c3b"]); for (const s of [-1, 1]) m.em(s * .6, 1.18, 0, () => m.bloco(.12, 2.36, .12, TOM.escura, .02)); m.em(0, 2.36, 0, () => m.bloco(1.34, .13, .13, TOM.escura, .02)); m.em(.4, 1.25, .07, () => { m.bloco(.13, .15, .05, TOM.latao, .02), m.em(0, .1, 0, () => m.aro(.045, .014, TOM.ferro, { n: 10, lados: 5 })); }); }));
	// janelas, com cortina
	LAR.janelas.forEach(([x, y, z, nx, nz, w, h, c]) => m.em(x, y, z, () => { janela(m, w, h, { venezianas: false, flores: false }); if (c !== "banheiro") { m.vara([-w * .8, h / 2 + .3, .16], [w * .8, h / 2 + .3, .16], .02, TOM.ripa, 6); for (const s of [-1, 1]) m.pano((u, v) => [s * (w * .78 - u * w * .27), h / 2 + .3 - v * (h + .55), .16 + .035 * sin(u * 16)], 14, 2, c === "quarto" ? "#f1d9a0" : c === "cozinha" ? "#e78a6b" : "#f6efdc"); } }, { ry: Math.atan2(nx, nz) }));
	// na parede: prateleiras e quadro, já no lugar das conchas e do maior peixe
	{ m.em(-3.4, 2.15, zt + e + .03, () => { m.bloco(1.25, .8, .06, TOM.madeiras[2], .03), m.em(0, 0, .02, () => m.bloco(1.07, .62, .05, "#a9d3d4", .01)), m.em(0, -.19, .03, () => m.bloco(1.07, .24, .05, "#4c98a6", .01)); }); m.em(-1.15, 1.65, zt + e + .18, () => { m.bloco(1.35, .06, .34, TOM.madeiras[0], .02); for (const s of [-1, 1]) m.em(s * .5, -.12, -.06, () => m.bloco(.06, .2, .2, TOM.ripa, .015)); }); }
	m.em(xb + .12, 1.7, 3.95, () => { m.bloco(.9, .07, .1, TOM.ripa, .02); for (const x of [-.3, 0, .3]) m.em(x, -.2, .08, () => { m.torno([[.001, 0], [.1, .01], [.11, .13], [.1, .13], [.09, .03], [.001, .03]], um_de(m, [TOM.vermelho, TOM.cal, TOM.porta]), 10), m.em(.11, .07, 0, () => m.aro(.04, .012, TOM.cal2, { n: 8, lados: 5 })); }); }, { ry: PI / 2 });
	m.em(xb - .1, 1.75, 3.95, () => { m.bloco(.8, .14, .05, TOM.madeiras[2], .02); for (const x of [-.27, 0, .27]) m.tubo([[x, 0, .02], [x, -.03, .11], [x, .05, .14]], .017, TOM.latao, 6); m.em(-.27, -.42, .1, () => m.bola(.17, .42, .09, TOM.amarelo, { n: 10, onde: (d) => 1 + .12 * max(0, -d[1]) })); m.em(.2, -.1, .13, () => m.torno([[.2, 0], [.19, .02], [.1, .03], [.09, .11], [.001, .13]], "#e6c26a", 16), { rx: 1.35 }); }, { ry: -PI / 2 });
	m.em(2.95, 1.75, .04 - Z, () => { m.bloco(.62, .82, .05, TOM.madeiras[1], .03), m.em(0, 0, .02, () => m.bloco(.5, .7, .04, "#cfeaec", .01, { q: 0 })); });
	m.em(X - .06, 1.75, -1.65, () => { m.vara([-.28, 0, .06], [.28, 0, .06], .018, TOM.latao, 6), m.pano((u, v) => [(u - .5) * .44, .02 - v * .6, .08 + .012 * sin(u * 9)], 8, 2, (u, v) => floor(v * 5 + .01) % 4 === 3 ? TOM.porta : TOM.cal); }, { ry: -PI / 2 });
	{ for (const c of ["sala", "cozinha"]) { const [x, , z] = LAR.comodos[c].luz; m.em(x, 0, z, () => pendente(m, H)); } for (const c of ["corredor", "banheiro"]) { const [x, , z] = LAR.comodos[c].luz; m.em(x, H - .12, z, () => m.com({ luz: 2 }, () => m.bola(.2, .13, .2, "#ffeec0", { n: 9, q: 0 }))); } }
}
function moveisDaCasa(m) {
	const L = (x, z, ry, faz) => m.em(x, 0, z, faz, { ry });
	// sala: ele senta de frente para a televisão
	L(-3.4, 1.85, 0, () => tapete(m, 3.5, 2.5, PANO.tapete, PANO.tapete2));
	L(-3.4, 3.65, PI, () => { m.assento(0, .42, .1, [-.62, .62], { vista: .45 }); m.em(0, .2, 0, () => m.bloco(2.2, .24, .86, PANO.sofa, .06)); pes(m, 2.1, .8, .1); for (const s of [-1, 1]) { m.em(s * .5, .36, .06, () => almofada(m, .97, .16, .74, PANO.sofa2)), m.em(s * .5, .68, -.3, () => almofada(m, .97, .58, .2, PANO.sofa2, .09), { rx: -.12 }), m.em(s * 1.12, .38, .02, () => almofada(m, .2, .52, .88, PANO.sofa)); } m.em(-.78, .6, -.1, () => almofada(m, .36, .34, .14, TOM.amarelo, .06), { rx: -.35, rz: .2 }); });
	L(-3.4, 1.9, 0, () => { m.em(0, .37, 0, () => m.bloco(1.15, .06, .56, TOM.madeiras[0], .03)), pes(m, 1.05, .48, .35, TOM.madeiras[2]); m.em(.3, .4, .05, () => m.torno([[.001, 0], [.07, 0], [.085, .1], [.075, .1], [.065, .02], [.001, .02]], TOM.vermelho, 10)); m.em(-.25, .42, 0, () => m.bloco(.3, .04, .22, TOM.porta2, .01), { ry: .3 }); });
	L(-3.4, .04, 0, () => { gaveteiro(m, 1.5, .5, .5, 1, 3); m.em(0, .55, 0, () => { m.em(0, .36, 0, () => m.bloco(.95, .72, .46, "#a5673f", .06)), m.em(-.12, .37, .2, () => m.bloco(.62, .54, .1, "#33454c", .05)), m.em(-.12, .37, .225, () => m.bloco(.54, .45, .08, "#7d9f9d", .07)); for (const y of [.5, .35]) m.em(.33, y, .25, () => m.bola(.045, .045, .03, TOM.latao, { n: 7 })); m.em(.33, .16, .235, () => m.bloco(.16, .16, .02, TOM.escura, .01)); for (const s of [-1, 1]) m.vara([s * .03, .72, -.05], [s * .28, 1.16, -.1], .01, TOM.ferro, 5); }); });
	L(-5.5, 1.65, PI / 2 + .25, () => { m.assento(0, .42, .08, [0, 0]); m.em(0, .2, 0, () => m.bloco(.86, .24, .8, TOM.vermelho2, .06)); pes(m, .8, .74, .1); m.em(0, .36, .05, () => almofada(m, .6, .16, .68, TOM.vermelho)), m.em(0, .74, -.31, () => almofada(m, .74, .72, .19, TOM.vermelho, .09), { rx: -.14 }); for (const s of [-1, 1]) m.em(s * .4, .4, .02, () => almofada(m, .17, .48, .8, TOM.vermelho2)); });
	L(-5.8, -.1, 0, () => { for (const s of [-1, 1]) m.em(s * .5, .95, 0, () => m.bloco(.06, 1.9, .36, TOM.madeiras[2], .02)); m.em(0, .95, -.16, () => m.bloco(1, 1.88, .04, TOM.escura, .01)); for (const y of [.06, .52, .98, 1.44, 1.9]) m.em(0, y, 0, () => m.bloco(1.04, .055, .38, TOM.madeiras[1], .015)); for (const y of [.55, 1.01, 1.47]) m.em(-.08, y, .02, () => livros(m, .78)); m.em(.28, .09, .02, () => m.torno([[.001, 0], [.1, 0], [.13, .16], [.07, .28], [.08, .32], [.001, .3]], TOM.porta, 12)); });
	L(-6.05, 4.4, 0, () => { m.torno([[.001, 0], [.2, 0], [.2, .04], [.03, .07], [.025, 1.5]], TOM.escura, 12), m.com({ luz: 2 }, () => m.em(0, 1.4, 0, () => m.torno([[.3, 0], [.19, .36], [.001, .37]], "#fbe3ae", 18))); });
	L(0, 4.3, 0, () => tapete(m, 1.2, .7, "#7a9a72", "#e8d8ab")); L(-1.15, 4.5, 0, () => vaso(m, "folhas"));
	// cozinha
	L(2.95, -.45, 0, () => { m.em(0, .42, 0, () => m.bloco(1.15, .84, .7, "#c9b7a0", .04)), m.em(0, .87, 0, () => m.bloco(1.22, .07, .76, TOM.ferro, .02)); m.em(-.22, .42, .35, () => { m.bloco(.5, .42, .05, TOM.ferro, .03), m.em(0, 0, .025, () => m.bloco(.34, .22, .03, "#22333c", .04)), m.em(.18, .15, .05, () => m.bola(.03, .03, .03, TOM.latao, { n: 6 })); }); for (const x of [-.28, .28]) m.em(x, .91, 0, () => m.torno([[.2, 0], [.2, .015], [.001, .018]], "#2c434d", 16)); m.em(.28, .93, 0, () => { m.torno([[.001, 0], [.17, .01], [.19, .08], [.17, .22], [.05, .27], [.001, .28]], TOM.vermelho, 14), m.tubo([[.16, .14, 0], [.27, .2, 0], [.31, .27, 0]], .025, TOM.vermelho, 6), m.tubo([[-.12, .24, 0], [-.08, .38, 0], [.08, .38, 0], [.12, .24, 0]], .015, TOM.ferro, 5); }); m.torno([[.1, .9], [.1, 1.62]], TOM.ferro, 12); m.torno([[.1, 1.62], [.1, LAR.alto]], TOM.ferro, 12); });
	L(5.85, -.52, 0, () => { gaveteiro(m, 1.05, .86, .54, 1, 2); m.em(0, .88, -.08, () => gaveteiro(m, 1, 1.1, .36, 1, 2, TOM.madeiras[2])); });
	L(4.4, -.43, 0, () => { m.em(0, .95, 0, () => m.bloco(.8, 1.78, .72, PANO.geladeira, .13)), m.em(0, 1.36, .345, () => m.bloco(.74, .03, .05, "#5f9d98", .01)); for (const [y, h] of [[1.08, .34], [1.56, .2]]) m.em(-.27, y, .39, () => m.bloco(.045, h, .05, TOM.latao, .015)); pes(m, .7, .6, .1); });
	L(6.16, 2.05, -PI / 2, () => { gaveteiro(m, 2.3, .82, .6, 1, 4); m.em(0, .86, .02, () => m.bloco(.8, .05, .46, "#dfe8e4", .03)), m.em(0, .872, .03, () => m.bloco(.66, .05, .34, "#8fb0b2", .05)); m.tubo([[0, .87, -.17], [0, 1.12, -.17], [0, 1.18, -.08], [0, 1.1, 0]], .022, TOM.latao, 7); m.em(-.82, .87, 0, () => caixote(m, .34, () => { for (let i = 0; i < 5; i++) m.em((i % 3 - 1) * .09, .03, (i > 2) * .1 - .05, () => m.bola(.06, .06, .06, i % 2 ? TOM.vermelho : TOM.amarelo, { n: 6 })); })); for (let i = 0; i < 3; i++) m.em(.85, .88 + i * .03, 0, () => m.torno([[.001, 0], [.09, .005], [.15, .03]], PANO.louca, 14)); });
	L(3.95, 3.35, 0, () => { m.torno([[.001, 0], [.26, 0], [.26, .05], [.06, .1], [.05, .66], [.6, .68], [.62, .7], [.62, .73], [.001, .735]], TOM.madeiras[0], 22); m.em(0, .735, 0, () => vaso(m)); }); L(3.85, 2.5, .12, () => cadeira(m)); L(4.85, 3.55, -PI / 2 - .15, () => cadeira(m, TOM.amarelo));
	// quarto
	L(-5, -3.82, 0, () => { m.em(0, .24, 0, () => m.bloco(1.46, .24, 2.08, TOM.madeiras[2], .04)); pes(m, 1.44, 2.04, .16, TOM.madeiras[2], .1); for (const [z, h] of [[-1.03, 1.05], [1.03, .56]]) { m.em(0, h / 2, z, () => m.bloco(1.5, h, .08, TOM.madeiras[1], .04)); for (const s of [-1, 1]) m.em(s * .74, h / 2 + .04, z, () => m.bloco(.11, h + .08, .11, TOM.madeiras[2], .03)), m.em(s * .74, h + .12, z, () => m.bola(.075, .075, .075, TOM.madeiras[0], { n: 7 })); } m.em(0, .44, 0, () => almofada(m, 1.38, .24, 1.98, PANO.lencol, .09)); m.em(0, .47, .26, () => almofada(m, 1.46, .24, 1.44, PANO.colcha, .09)); m.em(0, .5, -.42, () => almofada(m, 1.47, .2, .24, PANO.lencol, .07)); m.em(0, .62, -.76, () => almofada(m, .86, .17, .36, "#fffaf0", .08), { rx: .12 }); });
	L(-3.88, -4.58, 0, () => { gaveteiro(m, .52, .58, .46, 2, 1); m.em(0, .63, 0, () => abajur(m, .5)); });
	L(-1.36, -4.54, 0, () => { m.em(0, 1.06, 0, () => m.bloco(1.5, 1.96, .62, TOM.madeiras[2], .04)), pes(m, 1.44, .56, .1), m.em(0, 2.07, .02, () => m.bloco(1.64, .1, .72, TOM.madeiras[0], .03)); for (const s of [-1, 1]) m.em(s * .37, 1.06, .32, () => { m.bloco(.7, 1.82, .05, TOM.madeiras[1], .02); for (const y of [-.44, .44]) m.em(0, y, .025, () => m.bloco(.52, .74, .03, TOM.porta, .02)); m.em(-s * .28, 0, .06, () => m.bola(.035, .05, .03, TOM.latao, { n: 6 })); }); });
	L(-5, -2.35, 0, () => { m.em(0, .2, 0, () => m.bloco(1.05, .4, .5, "#8f5c3b", .03)), m.em(0, .44, 0, () => m.bloco(1.1, .12, .55, "#a26a44", .05)); for (const x of [-.36, .36]) m.em(x, .27, 0, () => m.bloco(.07, .5, .57, TOM.ferro, .015)); m.em(0, .38, .28, () => m.bloco(.12, .14, .04, TOM.latao, .015)); });
	L(-2.6, -2.75, 0, () => tapete(m, 2.4, 1.7, TOM.porta2, "#e8d8ab")); L(-2.4, -.75, PI, () => { gaveteiro(m, 1.15, .82, .46, 3, 1); m.em(.35, .86, 0, () => vaso(m)); m.em(-.25, .86, 0, () => livros(m, .4)); });
	// banheiro, só visual
	L(5.85, -3.1, 0, () => { const p = (rx, rz, y0, y1, c) => m.pano((u, v) => { const a = u * 2 * PI, k_ = entre(.74, 1, max(0, v) ** .5); return [cos(a) * rx * k_, entre(y0, y1, v), sin(a) * rz * k_]; }, 26, 6, c); p(.47, .98, .1, .66, PANO.louca), p(.41, .92, .2, .65, "#e3efee"); m.em(0, .11, 0, () => m.pano((u, v) => [cos(u * 2 * PI) * .36 * v, 0, sin(u * 2 * PI) * .74 * v], 24, 2, "#d9d3c4")); m.tubo(Array.from({ length: 26 }, (_, i) => [cos(i / 26 * 2 * PI) * .45, .67, sin(i / 26 * 2 * PI) * .96]), .04, PANO.louca, 7, { fecha: true }); m.em(0, .47, 0, () => m.pano((u, v) => [cos(u * 2 * PI) * .4 * v, 0, sin(u * 2 * PI) * .9 * v], 24, 2, "#8fd0d6")); for (const x of [-1, 1]) for (const z of [-1, 1]) m.em(x * .28, .08, z * .62, () => m.bola(.07, .09, .07, TOM.latao, { n: 7 })); m.tubo([[0, .1, -1.12], [0, .92, -1.12], [0, .98, -1.02], [0, .9, -.9]], .03, TOM.latao, 7); });
	L(4.2, -4.45, 0, () => { m.torno([[.001, 0], [.17, 0], [.15, .16], [.24, .36], [.26, .4], [.001, .4]], PANO.louca, 18), m.em(0, .42, .03, () => m.bola(.27, .035, .31, TOM.madeiras[1], { n: 10 })); m.em(0, .68, -.28, () => m.bloco(.56, .5, .24, PANO.louca, .05)), m.em(0, .95, -.28, () => m.bloco(.6, .06, .28, TOM.madeiras[1], .02)); });
	L(2.95, -4.6, 0, () => { m.torno([[.001, 0], [.16, 0], [.08, .1], [.08, .62], [.001, .64]], PANO.louca, 14), m.em(0, .74, .03, () => m.bloco(.62, .22, .48, PANO.louca, .08)), m.em(0, .835, .05, () => m.bloco(.46, .05, .3, "#a9cfd2", .06)); m.tubo([[0, .84, -.14], [0, 1, -.14], [0, 1.03, -.06], [0, .97, 0]], .02, TOM.latao, 6); });
	L(4.55, -2.9, 0, () => tapete(m, .95, 1.35, TOM.porta, TOM.cal)); L(.97, -2.6, 0, () => tapete(m, 1.05, 3.4, TOM.vermelho2, PANO.tapete2));
}

// ---------- monta tudo aos poucos; o mapa de andar é o mesmo da ilha, tirado das próprias peças
function* montaLar() {
	const G = J.grupo(lar.cena), casca = massa(23), dentro = massa(57); G.scale.setScalar(ESCALA), G.position.y = 3; cascaDaCasa(casca), yield; moveisDaCasa(dentro), yield;
	const a = poe(casca.geo(), peleLar, 2, G), b = poe(dentro.geo(), peleLar, 2.1, G); a.layers.enable(3), b.layers.enable(3), b.layers.enable(5); lar.cena.updateMatrixWorld(true);
	const terra = { chaoEm: () => 0, aguaEm: () => 20, areia: () => 0, naTrilha: () => 0, passo: .5 }, C = { terra, assentos: dentro.assentos, pecas: [[casca.P, casca.I], [dentro.P, dentro.I]], pisos: [], troncos: [], volumes: [], caixa: [-6.9, 6.9, -5.3, 5.3] };
	lar.regiao = { nome: "Casa do pescador", modelo: G, chaoAPe: C, mato: [] }; C.mapa = yield* mapaDeAndar(lar.regiao); C.mapa.coberto.fill(1), C.pecas = [], C.pronta = true, lar.triangulos = (casca.I.length + dentro.I.length) / 3, lar.pronto = true;
}
const montaLarJa = () => { lar.obra ??= montaLar(); while (!lar.pronto && !lar.obra.next().done); };

// ---------- câmera: um braço atrás dele que encolhe antes da parede, como nos jogos em terceira pessoa. Ela nunca sai da casa nem atravessa parede.
// Onde falta chão, ela sobe e olha por cima do chapéu, com a lente mais aberta; se ele fica parado, ela procura sozinha um lado com espaço.
const solidos = () => lar.solidos ??= [...Object.values(DIVISAS).flatMap(([eixo, meio, a, b, vao]) => (vao ? [[a, vao[0] - vao[1] / 2], [vao[0] + vao[1] / 2, b]] : [[a, b]]).filter(([u, v]) => v - u > .03).map(([u, v]) => eixo === "x" ? [u, v, meio - .08, meio + .08] : [meio - .08, meio + .08, u, v])), ...ALTOS];
function raioNoLar(x, z, dx, dz, cheio, tudo = solidos()) { // quanto dá para andar em linha reta sem chegar perto de nada sólido
	const f = LAR.cam.folga, [X, Z] = LAR.meio; let q = cheio; if (dx) q = min(q, ((dx > 0 ? X - f : f - X) - x) / dx); if (dz) q = min(q, ((dz > 0 ? Z - f : f - Z) - z) / dz);
	for (const [a, b, c, d] of tudo) {
		const g = min(f, max(a - x, x - b, c - z, z - d) - .01); if (g < 0) continue; // encostado demais: a folga cede para o braço não começar já preso
		let t0 = 0, t1 = q; for (const [o, v, i, j] of [[x, dx, a - g, b + g], [z, dz, c - g, d + g]]) { if (abs(v) < 1e-6) { if (o <= i || o >= j) t1 = -1; continue; } const p = (i - o) / v, r = (j - o) / v; t0 = max(t0, min(p, r)), t1 = min(t1, max(p, r)); }
		if (t1 > t0) q = t0;
	}
	return max(0, q);
}
const presaNaParede = (x, z) => solidos().some(([a, b, c, d]) => max(a - x, x - b, c - z, z - d) < LAR.cam.folga);
// olha também para os lados: encolhe aos poucos antes de uma quina, em vez de dar um tranco
function chaoLivre(p, az, cheio) { let q = cheio; for (let i = -6; i <= 6; i++) { const a = az + i * .07; q = min(q, raioNoLar(p.x, p.z, sin(a), cos(a), cheio) + abs(i) * .9); } return q; }
const livreNoLar = (p, az, el, cheio) => { const ce = cos(el); return chaoLivre(p, az, cheio * ce) / ce; };
function ladoLivreNoLar(p, az, quer_) { let bom = az, m = 0; for (let i = 0; i < 36; i++) { const a = az + (i % 2 ? 1 : -1) * floor((i + 1) / 2) * .1, l = chaoLivre(p, a, quer_); if (l > m + .02) m = l, bom = a; if (l >= quer_ - .01) break; } return volteia(bom); }
// quando a parede aperta, a câmera desliza para o lado mais aberto em vez de grudar nele; quem gira a câmera continua mandando
function desvioLivre(p, az, agora) { let bom = 0, m = -9; for (let i = -6; i <= 6; i++) { const d = i * .15, v = chaoLivre(p, az + d, 3) - abs(d) * 1.5 - abs(d - agora) * .25; if (v > m) m = v, bom = d; } return bom; }
function cameraLar(dt) {
	const C = LAR.cam, p = aPe.pivo, ja = dt >= 1, vai_ = (v) => ja ? 1 : 1 - exp(-dt * v), retrato = $("rosto").hidden || aPe.ritmo > .2 ? 0 : 1; aPe.retrato = entre(aPe.retrato || 0, retrato, vai_(7)); const alvoY = aPe.y + k(entre(C.alvo, 2.3, aPe.retrato)), cheio = k(entre(C.dist, 4.3, aPe.retrato));
	p.x = aPe.x, p.z = aPe.z, p.y = ja ? alvoY : entre(p.y, alvoY, vai_(aPe.ar ? 3.5 : 9));
	if (!ja && aPe.ritmo < .2 && aPe.parado > 1 && !aPe.senta && !retrato && chaoLivre(p, aPe.az, 2) < 1.6) { const d = volteia(ladoLivreNoLar(p, aPe.az, 2.4) - aPe.az); aPe.az = volteia(aPe.az + limita(d * 3, 1.3) * dt); }
	const quer_ = retrato || aPe.senta ? 0 : desvioLivre(p, aPe.az, aPe.lado), girou = ja ? 0 : volteia(aPe.az - aPe.azAntes); let anda_ = ja ? quer_ - aPe.lado : limita((quer_ - aPe.lado) * vai_(4), (1.3 + abs(girou) / max(dt, 1e-4) * .8) * dt); if (girou * (girou + anda_) < 0) anda_ = -girou * .7; // desliza sem disparar e nunca vira contra quem está girando
	aPe.lado += anda_, aPe.azAntes = aPe.az; const az = aPe.az + aPe.lado, ce = cos(aPe.el), dx = sin(az), dz = cos(az), livre = chaoLivre(p, az, cheio * ce); if (ja || livre >= aPe.dist) aPe.dist = ja ? livre : entre(aPe.dist, livre, vai_(4));
	else { const t = min(entre(aPe.dist, livre, vai_(16)), raioNoLar(p.x, p.z, dx, dz, cheio, [])); aPe.dist = presaNaParede(p.x + dx * t, p.z + dz * t) ? livre : t; } // encolhe depressa, sem tranco, mas nunca para dentro de uma parede
	
	const q = aPe.dist, sobe = max(sin(aPe.el) * (q / ce), Math.sqrt(max(0, C.perto ** 2 - q * q))); let teto = LAR.alto - .32; const c = V3(p.x + dx * q, 0, p.z + dz * q);
	for (const [eixo, meio, , , vao] of Object.values(DIVISAS)) if (vao) { const [u, v] = eixo === "x" ? [c.x, c.z] : [c.z, c.x]; if (abs(u - vao[0]) < vao[1] / 2 + .1) teto = min(teto, vao[2] - .25 + max(0, abs(v - meio) - .33) * 1.3); } // passa por baixo da verga
	const y = max(.55, min(teto, p.y + sobe)); aPe.camY = ja ? y : min(teto, entre(aPe.camY, y, vai_(12))); c.y = aPe.camY;
	const aperto = 1 - suave(.5, 1.7, q), W = lar.regiao.modelo.matrixWorld, olho = V3(p.x - dx * .9 * aperto, p.y + k(.25) - .2 * aperto, p.z - dz * .9 * aperto).applyMatrix4(W); c.applyMatrix4(W);
	camera.fov = entre(...C.fov, 1 - suave(1.2, 3.3, q)), camera.updateProjectionMatrix(), camera.position.copy(c), camera.lookAt(olho), camera.updateMatrixWorld(), U.uCam.value.copy(c), U.uDono.value.set(aPe.x, aPe.y + k(1.7), aPe.z).applyMatrix4(W);
}

// ---------- um quadro inteiro lá dentro
function quadroLar(t, dt, seco, c) {
	U.uT.value = t, mede(), passaTempo(seco ? 0 : dt, seco); const L = tempo.escuro, h = tempo.hora, D = uLar.uCorDia.value;
	uLar.uDia.value = 1 - .93 * suave(0, 1, L), uLar.uAcesa.value = suave(.22, .55, max(L, tempo.nevoa * .3)); D.copy(U.uCeu.value[1]).lerp(U.uCorAstro.value, .55); { const q = max(D.x, D.y, D.z, .001); D.multiplyScalar(1 / q); } uLar.uSolLar.value.set(entre(-.3, -.75, suave(7, 17, h)), entre(.5, .72, sin(PI * min(1, max(0, (h - 6) / 12)))), .62).normalize();
	// o pescador usa a pele de sempre: aqui dentro o escuro, a neblina e o raio não chegam nele do mesmo jeito
	const N_ = U.uHora.value; uLar.uFora.value.set(U.uNevoa.value, U.uRaio.value.x, N_.z); U.uEscuro.value = L * .5, N_.set(N_.x * .4, N_.y * .5, N_.z * .3), U.uNevoa.value = 0, U.uRaio.value.x *= .3, U.uEspelho.value = 1, U.uCostaOn.value = 0; lar.comodo = comodoEm(aPe.x, aPe.z);
	molhaTudo(t, dt, seco); andar(t, seco ? 0 : dt, c); if (!lar.dentro) return; mexeRosto(t, seco ? 0 : dt, seco); cameraLar(seco ? 1 : dt);
	{ const W = lar.regiao.modelo.matrixWorld, a = V3(...LAR.comodos[lar.comodo].luz).applyMatrix4(W), p = U.uDono.value, q = a.clone().sub(p); q.multiplyScalar(min(1, 2.4 / q.length())), U.uLamp.value.copy(p).add(q), U.uForcaLamp.value = uLar.uAcesa.value * .8; const cb = cabecaDele(); if (cb) cb.updateWorldMatrix(true, false), U.uCabeca.value.copy(cb.matrixWorld).invert(); }
	{ const q = camSombra, l = U.uLuz.value; q.position.copy(l).multiplyScalar(26).add(V3(0, 3, 0)), q.lookAt(0, 3, 0), q.left = -15.8, q.right = 15.8, q.bottom = -12, q.top = 12, q.far = 60, q.updateProjectionMatrix(), q.updateMatrixWorld(); U.uMSombra.value.multiplyMatrices(q.projectionMatrix, q.matrixWorldInverse).premultiply(VIES); }
	lar.cena.overrideMaterial = matSombra, motor.setClearColor(0xffffff, 1), motor.setRenderTarget(sombra), motor.clear(), camSombra.layers.enable(5), motor.render(lar.cena, camSombra), camSombra.layers.set(1), lar.cena.overrideMaterial = null;
	preparaApoio(lar.cena); U.uBrilha.value = Q.brilho === "nao" ? 0 : 1, camera.layers.set(0), motor.setClearColor(L > .5 ? 0x07141f : 0x12303a, 1), motor.setRenderTarget(null), motor.clear(), motor.render(lar.cena, camera), passaFiltro(t);
}

// ---------- entrar e sair
function portaPerto() {
	if (aPe.ar || aPe.senta || bordo.fase || varaOcupa() || cata.A) return null; if (lar.dentro) { const d = Math.hypot(aPe.x - LAR.porta[0], aPe.z - LAR.porta[1]); return d < k(2.6) ? { porta: true, d, txt: "Sair de casa" } : null; }
	const P = aPe.regiao.chaoAPe.porta; if (!P) return null; const d = Math.hypot(aPe.x - P.x, aPe.z - P.z); return d < k(1.9) && abs(aPe.y - P.y) < k(.5) ? { porta: true, d, txt: "Entrar na casa" } : null;
}
function poeEle(R, x, z, giro) { // muda o pescador de cenário, em pé e parado
	aPe.regiao = R, aPe.mapa = R.chaoAPe.mapa, R.modelo.add(aPe.gente.raiz), aPe.gente.raiz.visible = true; Object.assign(aPe, { x, z, giro, vx: 0, vz: 0, ritmo: 0, corre: 0, vy: 0, prepara: 0, querPular: 0, ar: false, senta: null, hAntes: undefined, az: volteia(giro + PI), parado: 9 }); desvia(aPe.mapa), aPe.y = chaoDele(aPe.mapa), comecaSeco(), corpo.gesto = null, convida(null), mexeCorpo(U.uT.value, 0);
}
function entraNoLar(x = LAR.chega[0], z = LAR.chega[1], giro = LAR.chega[2]) { montaLarJa(), lar.ilha = aPe.regiao, lar.dentro = true, U.uAPe.value = 1, poeEle(lar.regiao, x, z, giro), cabe(aPe.mapa, aPe.x, aPe.z, aPe.y, k(JEITO.raio) - .02) || poeEle(lar.regiao, ...LAR.chega), aPe.el = LAR.cam.el, camera.near = .12, camera.far = 160, cameraLar(1), avisa(); }
function saiDoLar() { const R = lar.ilha, P = R.chaoAPe.porta; lar.dentro = false, aPe.lado = 0, camera.near = .3, camera.far = 4000, camera.fov = JEITO.cam.fov, camera.updateProjectionMatrix(), poeEle(R, P.x, P.z, P.giro), voltaAchados(R), aPe.el = JEITO.cam.el, aPe.az = foraDaParede(P.giro + PI), cameraAPe(1), avisa(); }
// ao sair, a casa está logo atrás dele: a câmera começa de lado, no primeiro ângulo com espaço livre
function foraDaParede(az) { const p = V3(aPe.x, aPe.y + k(JEITO.cam.alvo), aPe.z), cheio = k(JEITO.cam.dist); let bom = az, m = 0; for (const d of [0, .5, -.5, .8, -.8, 1.1, -1.1, 1.4, -1.4, 1.7, -1.7]) { const l = livreAte(p, az + d, JEITO.cam.el, cheio); if (l > m + .3) m = l, bom = az + d; } return volteia(bom); }
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function trocaCenario(txt, faz) { // tela de carregamento: fecha, prepara o outro lado sem travar, abre
	if (trocando) return; trocando = lar.troca = true; const v = $("veu"); $("carrega").querySelector("b").textContent = txt, v.classList.add("fechado", "carregando"), document.activeElement?.blur?.(), convida(null); await espera(300); const ini = performance.now();
	try { await faz(); } catch (e) { console.error(e); } await espera(max(60, 750 - (performance.now() - ini))); v.classList.remove("fechado", "carregando"), trocando = lar.troca = false, guarda();
}
function usaPorta() {
	if (lar.dentro) return trocaCenario("Voltando para a ilha", async () => saiDoLar());
	trocaCenario("Entrando na casa", async () => { lar.obra ??= montaLar(); while (!lar.pronto) { const fim = performance.now() + 14; while (!lar.pronto && performance.now() < fim) lar.obra.next(); await espera(0); } if (!lar.aquecida) lar.aquecida = true, await motor.compileAsync?.(lar.cena, camera); entraNoLar(); });
}
