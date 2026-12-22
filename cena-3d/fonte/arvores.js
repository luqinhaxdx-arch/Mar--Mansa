// ======================================================== árvores fractais com folhas recortadas
// Cada árvore nasce de uma regra que se repete: um galho vira galhos menores, que viram galhos menores ainda.
// Nas pontas entram folhas pintadas numa chapinha e recortadas pela máscara (uFolhas). São poucos modelos de altura 1,
// repetidos na placa de vídeo com tamanho, giro e cor próprios: milhares de árvores num desenho só.
const CASCA = { pinheiro: "#6b4a36", redonda: "#75503a", palmeira: "#a07a52", seca: "#33424a", arbusto: "#5b5a38", junco: "#6f8a45", capim: "#6f8a45" };
function arvore(especie, semente) {
	const r = J.sorteio(semente), p = [], n = [], uv = [], f = [], id = [], vai = (a, b) => a + (b - a) * r();
	const soma = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], vez = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], um = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
	const dir = (az, el) => [cos(az) * cos(el), sin(el), sin(az) * cos(el)];
	// f: x = 1 folha, 0 casca; y = quanto o vento mexe; z = claro (fora da copa) ou escuro (dentro)
	const tubo = (a, b, ra, rb, lados, v0, v1, tom = 1) => {
		const d = um(soma(b, a, -1)), e = um(vez(d, abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), g = vez(d, e), b0 = p.length / 3;
		for (const [q, rr, v] of [[a, ra, v0], [b, rb, v1]]) for (let i = 0; i <= lados; i++) { const t = i / lados * 6.2832, m = [0, 1, 2].map((k) => e[k] * cos(t) + g[k] * sin(t)); p.push(...soma(q, m, rr)), n.push(...m), uv.push(i / lados, 0), f.push(0, v, tom); }
		for (let i = 0; i < lados; i++) { const q = b0 + i, s = q + lados + 1; id.push(q, s, q + 1, q + 1, s, s + 1); }
	};
	const CEL = { tufo: [0, .5], galho: [.5, .5], palma: [0, 0], capim: [.5, 0] };
	const chapa = (cel, cantos, norm, v, tom, us = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { const b = p.length / 3, [cu, cv] = CEL[cel]; cantos.forEach((q, i) => { p.push(...q), n.push(...(Array.isArray(norm[0]) ? norm[i] : norm)), uv.push(cu + .012 + us[i][0] * .476, cv + .012 + us[i][1] * .476), f.push(1, Array.isArray(v) ? v[i] : v, tom); }); id.push(b, b + 1, b + 2, b, b + 2, b + 3); };
	const tufo = (c, T, meio, vol, v, qtd = 3) => { // punhado de folhas virado para fora da copa
		const fora = um(soma(c, meio, -1)), tom = min(1, .35 + Math.hypot(...soma(c, meio, -1)) / vol * .7) * (.88 + .12 * fora[1]);
		for (let i = 0; i < qtd; i++) { const d = um(soma(fora, dir(r() * 6.28, vai(-1.2, 1.4)), i ? .95 : .3)), e = um(vez(d, dir(r() * 6.28, .3))), g = vez(d, e), t = T * vai(.8, 1.2), q = soma(c, d, T * .12); chapa("tufo", [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => soma(soma(q, e, x * t * .5), g, y * t * .5)), um(soma(fora, [0, .35, 0])), v, tom); }
	};
	if (especie === "redonda") {
		const meio = [0, .6, 0], ramo = (a, az, el, L, R, nv) => {
			const m = soma(a, dir(az + vai(-.15, .15), el), L * .55), b = soma(m, dir(az + vai(-.3, .3), el + vai(-.1, .22)), L * .5);
			tubo(a, m, R, R * .8, nv > 1 ? 6 : 4, a[1] * .008, m[1] * .008), tubo(m, b, R * .8, R * .6, nv > 1 ? 6 : 4, m[1] * .008, b[1] * .008);
			if (nv < 2) tufo(b, .27, meio, .42, b[1] * .012); if (!nv) return;
			const q = nv === 3 ? 4 : 3, g = r() * 6.28; for (let i = 0; i < q; i++) ramo(b, g + i * 6.283 / q + vai(-.3, .3), nv === 3 ? vai(.35, .95) : el * .45 + vai(-.2, .75), L * vai(.6, .74), R * .56, nv - 1);
		};
		ramo([0, -.06, 0], r() * 6.28, 1.5, .36, .036, 3); for (let i = 0; i < 9; i++) { const d = dir(i * 2.4, asin1(1 - i / 9 * 1.15)); tufo(soma(meio, d, .27), .3, meio, .42, .008, 2); }
	} else if (especie === "pinheiro") {
		const torto = [vai(-.015, .015), vai(-.015, .015)], eixo = (h) => [torto[0] * h * h, h, torto[1] * h * h]; tubo([0, -.06, 0], eixo(.5), .03, .018, 6, 0, .003), tubo(eixo(.5), eixo(1), .018, .002, 5, .003, .012);
		for (let i = 0, h = .13; h < .985; i++, h += .062 - .022 * h) { const L = (.285 * (1 - h) ** .82 + .022) * vai(.9, 1.1), q = h > .85 ? 5 : 7, g = i * 1.1; for (let k = 0; k < q; k++) { const az = g + k * 6.283 / q + vai(-.2, .2), C = L * vai(.85, 1.12), cai = -.3 - .32 * (1 - h) + vai(-.1, .1), a = eixo(h), b = soma(a, dir(az, cai), C), lado = [-sin(az), 0, cos(az)], w = C * .46, desce = w * .42, no = um([cos(az) * .75, .62, sin(az) * .75]), v = [h * .008, h * .014 + .004, h * .014 + .004, h * .008], t = .6 + .4 * h;
			for (const s of [-1, 1]) { const pa = soma(soma(a, lado, s * w), [0, -desce, 0]), pb = soma(soma(b, lado, s * w), [0, -desce, 0]); chapa("galho", [a, b, pb, pa], [[cos(az) * .3, .3, sin(az) * .3], no, um(soma(no, lado, s * .6)), um(soma(no, lado, s * .6))].map(um), v, t, s > 0 ? [[0, .5], [1, .5], [1, 1], [0, 1]] : [[0, .5], [1, .5], [1, 0], [0, 0]]); } } }
	} else if (especie === "palmeira") {
		const az = 0, C = .24, eixo = (t) => [C * t * t, -.06 + .86 * t, .03 * sin(t * 3)]; for (let i = 0; i < 8; i++) { const t = i / 8, u = (i + 1) / 8; tubo(eixo(t), eixo(u), .036 - .014 * t + .006, .036 - .014 * u, 7, t * t * .012, u * u * .012, .8 + .2 * (i % 2)); }
		const o = eixo(1), Nf = 15; for (let i = 0; i < Nf; i++) {
			const a = i / Nf * 6.283 * 2.0 + vai(-.18, .18), alto = i < 5 ? .95 : i < 10 ? .5 : .12, L = vai(.4, .5), s0 = 5; let q = o, el = alto; const lado = [-sin(a), 0, cos(a)]; const pts = [o], els = [el]; for (let k = 0; k < s0; k++) q = soma(q, dir(a, el), L / s0), el -= .34 + .05 * k, pts.push(q), els.push(el);
			for (let k = 0; k < s0; k++) for (const s of [-1, 1]) { const W = .15, u0 = k / s0, u1 = (k + 1) / s0, w = (t, e) => soma(soma([0, 0, 0], lado, s * W * .86), [0, -W * (.3 + .25 * t), 0]), no = um([cos(a) * .35 + lado[0] * s * .35, .85, sin(a) * .35 + lado[2] * s * .35]); chapa("palma", [pts[k], pts[k + 1], soma(pts[k + 1], w(u1)), soma(pts[k], w(u0))], no, [.012 + .012 * u0, .012 + .02 * u1, .014 + .024 * u1, .014 + .02 * u0], .72 + .28 * (i < 8 ? 1 : .4), [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); }
		}
		for (let i = 0; i < 4; i++) { const d = dir(i * 1.7, -.6), c = soma(o, d, .035); tubo(soma(c, [0, .022, 0]), soma(c, [0, -.022, 0]), .02, .014, 6, .012, .012, .6); }
	} else if (especie === "seca") {
		const ramo = (a, az, el, L, R, nv) => { const m = soma(a, dir(az, el), L * .5), b = soma(m, dir(az + vai(-.5, .5), el + vai(-.35, .25)), L * .55); tubo(a, m, R, R * .8, 5, a[1] * .006, m[1] * .006), tubo(m, b, R * .8, nv ? R * .58 : .001, 4, m[1] * .006, b[1] * .006); if (nv) for (let i = 0; i < 3; i++) ramo(b, az + (i - 1) * 1.5 + vai(-.5, .5), vai(.05, .95), L * vai(.6, .78), R * .56, nv - 1); }; ramo([0, -.06, 0], 0, 1.45, .36, .045, 4);
	} else if (especie === "arbusto") {
		const meio = [0, .1, 0]; for (let i = 0; i < 15; i++) { const d = dir(i * 2.4, 1.45 - i / 15 * 1.5); tufo(soma(meio, d, .42), .62, meio, .5, .02 * d[1] + .008, 2); }
	} else { // junco e capim: chapas cruzadas
		const q = especie === "junco" ? 5 : 2; for (let i = 0; i < q; i++) { const a = i * PI / q + vai(-.2, .2), w = especie === "junco" ? .5 : .62, d = dir(a, 0), o = q > 2 ? [vai(-.25, .25), 0, vai(-.25, .25)] : [0, 0, 0], h = vai(.85, 1.1); chapa("capim", [soma(o, d, -w), soma(o, d, w), soma(soma(o, d, w), [0, h, 0]), soma(soma(o, d, -w), [0, h, 0])], [0, 1, 0], [0, 0, .06, .06], 1); }
	}
	return { position: new Atributo(new Float32Array(p), 3), normal: new Atributo(new Float32Array(n), 3), uv: new Atributo(new Float32Array(uv), 2), aFolha: new Atributo(new Float32Array(f), 3), indice: new Atributo(new Uint16Array(id), 1), triangulos: id.length / 3 };
}
function asin1(x) { return Math.asin(max(-1, min(1, x))); }

const MODELOS = {}; // feitos só na primeira vez que alguém pede
const modelos = (e) => MODELOS[e] ??= Array.from({ length: { redonda: 4, pinheiro: 4, palmeira: 3, seca: 3 }[e] || 2 }, (_, i) => arvore(e, 300 + i * 71 + e.length * 13));
// mistura especial: na imagem, a borda da folha vira meio-tom de verdade (alpha to coverage) sem mexer na marca de brilho
const folhagens = [];
const peleFolha = (especie) => {
	const m = material(`attribute vec3 aFolha; attribute vec4 aLugar,aJeito; uniform float uEspelho; varying vec3 vP,vN,vCor; varying vec2 vU; varying vec3 vF;
	void main(){ float c=cos(aJeito.w), s=sin(aJeito.w), T=aLugar.w; mat3 g=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec4 p=modelMatrix*vec4(g*position*T+aLugar.xyz,1.); vF=aFolha; vU=uv; vCor=aJeito.rgb;
	 float so=(1.+uAgitado*1.6+uHora.z*1.6)*T*aFolha.y, f=aLugar.x*.13+aLugar.z*.11; p.x+=so*(sin(uT*1.3+f)+.45*sin(uT*2.9+f*3.))+so*.35*aFolha.x*sin(uT*4.3+position.x*19.+position.y*13.+f); p.z+=so*.5*cos(uT*1.1+f*1.3);
	 vP=p.xyz; vN=mat3(modelMatrix)*(g*normal); p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_ILHA + `
	uniform sampler2D uFolhas; uniform vec3 uCasca; varying vec3 vP,vN,vCor; varying vec2 vU; varying vec3 vF;
	void main(){
		if(uEspelho<0.&&vP.y<0.) discard; float a=1., l=.5;
		if(vF.x>.5){ vec2 q=texture2D(uFolhas,vU).rg, d=fwidth(vU)*1024.; float lod=max(0.,log2(max(d.x,d.y))); q.g*=1.+lod*.2; l=q.r; if(uPasso>.5||uEspelho<0.){ if(q.g<.45) discard; } else { a=clamp((q.g-.5)/max(fwidth(q.g),.02)+.5,0.,1.); if(a<.03) discard; } }
		vec3 N=normalize(vN), R=vP-uCam; float dist=length(R); if(vF.x<.5&&dot(N,R)>0.) N=-N; cortaPerto(dist); APOIO(N,vP)
		vec3 cor=vF.x>.5?vCor*(.24+1.3*l)*mix(.42,1.05,vF.z)*mix(vec3(.84,.97,1.12),vec3(1.12,1.,.8),l*vF.z):uCasca*(.8+.4*sorte(floor(vec2(vU.x*9.,vP.y*2.5))))*vF.z;
		vec3 c=ilumina(cor,N,vP,.5,sombraIlha(vP+uLuz*.9),mix(1.,oclusao(),.8),vF.x); c=ambiente(noitece(c),N,vP,0.);
		if(uEspelho<0.) gl_FragColor=vec4(c*.5,.5); else gl_FragColor=vec4(c,a);${FIM}}`, { blending: 0, alphaToCoverage: true, blendEquation: 100, blendSrc: 201, blendDst: 200, blendEquationAlpha: 100, blendSrcAlpha: 200, blendDstAlpha: 201 }, { uCasca: { value: linear(V3(), rgb(CASCA[especie])) } }); // a cor da casca é um valor, não código: assim todas as espécies dividem o mesmo sombreador
	folhagens.push(m); return m;
};
const PELES = {}, modoFolha = (imagem) => { for (const m of folhagens) m.blending = imagem ? 5 : 0; };
// planta o bosque de uma região: uma malha por modelo, com a lista de lugares
function planta(lista, grupo) {
	const monte = {}; for (const q of lista) { const v = floor(q.q * 997) % modelos(q.tipo).length; (monte[q.tipo + v] ??= { tipo: q.tipo, v, l: [] }).l.push(q); }
	return Object.values(monte).map(({ tipo, v, l }) => {
		const M = modelos(tipo)[v], g = new J.BufferGeometry(), a = new Float32Array(l.length * 4), b = new Float32Array(l.length * 4);
		l.forEach((q, i) => { const k = q.cor || lin[q.tinta], t = 1 + (roda(q.q * 131.7, 1) - .5) * .34, h = (roda(q.q * 57.3, 1) - .5) * .22; a.set([q.x, q.y, q.z, q.s], i * 4), b.set([k[0] * t * (1 + h), k[1] * t, k[2] * t * (1 - h), q.q * 6283], i * 4); });
		for (const k of ["position", "normal", "uv", "aFolha"]) g.setAttribute(k, M[k]); g.setIndex(M.indice);
		for (const [k, w] of [["aLugar", a], ["aJeito", b]]) { const t = new Atributo(w, 4); t.isInstancedBufferAttribute = true, t.meshPerAttribute = 1, g.setAttribute(k, t); }
		g.isInstancedBufferGeometry = true, g.instanceCount = l.length;
		const m = poe(g, PELES[tipo] ??= peleFolha(tipo), 2.55, grupo); m.layers.enable(2), m.layers.enable(3), m.triangulos = M.triangulos * l.length; return m;
	});
}
// capim solto: espalha tufos só onde o chão é de mato e pouco inclinado
function capinzal(chao, semente, densidade) {
	const { P, C, X } = chao, r = J.sorteio(semente), l = [];
	for (let t = 0; t < P.length / 9; t++) {
		if (X[t * 9 + 2] !== 0) continue; const a = t * 9, ux = P[a + 3] - P[a], uy = P[a + 4] - P[a + 1], uz = P[a + 5] - P[a + 2], vx = P[a + 6] - P[a], vy = P[a + 7] - P[a + 1], vz = P[a + 8] - P[a + 2], ny = abs(uz * vx - ux * vz), A = Math.hypot(uy * vz - uz * vy, ny, ux * vy - uy * vx); if (ny / A < .62 || P[a + 1] < .8) continue;
		for (let k = A * .5 * densidade; k > r(); k--) { let u = r(), v = r(); if (u + v > 1) u = 1 - u, v = 1 - v; const q = r(); l.push({ tipo: q < .1 ? "arbusto" : "capim", x: P[a] + ux * u + vx * v, y: P[a + 1] + uy * u + vy * v - .15, z: P[a + 2] + uz * u + vz * v, s: q < .1 ? .8 + r() * .9 : .7 + r() * .9, cor: q < .1 ? lin.copa3 : [C[a] * .84, C[a + 1] * .8, C[a + 2] * .62], q }); }
	}
	return l;
}
