// ======================================================== oficina caprichada: peças com o mesmo acabamento do barquinho
// Beiradas arredondadas, luz suave e muito detalhe pequeno, sem textura de material. É daqui que saem as regiões modeladas à mão.
// massa(): um monte de peças que vira uma malha só. "luz": 1 = janela ou lâmpada (acende à noite). "vento": quanto balança. "folha": 1 = recebe a cor da planta.
const tinta = (s) => rgb(s).map((v) => (v / 255) ** 2.2);
function massa(semente = 1) {
	const P = [], N = [], C = [], X = [], I = [], r = J.sorteio(semente), vai = (a, b) => a + (b - a) * r(); let M = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], est = { luz: 0, vento: 0, folha: 0 };
	const mult = (A, B) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) o.push(A[i * 4] * B[j] + A[i * 4 + 1] * B[4 + j] + A[i * 4 + 2] * B[8 + j] + (j === 3 ? A[i * 4 + 3] : 0)); return o; };
	// põe tudo que "faz" desenhar no lugar (x,y,z), girado (ry em pé, rx inclina, rz tomba) e no tamanho s
	const em = (x, y, z, faz, { ry = 0, rx = 0, rz = 0, s = 1 } = {}) => {
		const a = M, [cy, sy, cx, sx, cz, sz] = [cos(ry), sin(ry), cos(rx), sin(rx), cos(rz), sin(rz)];
		M = mult(M, [(cy * cz + sy * sx * sz) * s, (-cy * sz + sy * sx * cz) * s, sy * cx * s, x, cx * sz * s, cx * cz * s, -sx * s, y, (-sy * cz + cy * sx * sz) * s, (sy * sz + cy * sx * cz) * s, cy * cx * s, z]); faz(); M = a;
	};
	// baixa: o que "faz" desenhar fica mais baixo, medido do chão, sem mudar largura nem fundo
	const baixa = (f, faz) => { const a = P.length; faz(); for (let i = a; i < P.length; i += 3) { P[i + 1] *= f; const y = N[i + 1] / f, l = Math.hypot(N[i], y, N[i + 2]) || 1; N[i] /= l, N[i + 1] = y / l, N[i + 2] /= l; } };
	const com = (o, faz) => { const a = est; est = { ...est, ...o }; faz(); est = a; };
	const cor = (c, q = 0) => { const b = typeof c === "string" ? tinta(c) : c, m = 1 + (r() - .5) * 2 * q; return [b[0] * m, b[1] * m * (1 + (r() - .5) * q * .5), b[2] * m]; };
	const v = (p, n, c, ve = est.vento) => {
		P.push(M[0] * p[0] + M[1] * p[1] + M[2] * p[2] + M[3], M[4] * p[0] + M[5] * p[1] + M[6] * p[2] + M[7], M[8] * p[0] + M[9] * p[1] + M[10] * p[2] + M[11]);
		const a = M[0] * n[0] + M[1] * n[1] + M[2] * n[2], b = M[4] * n[0] + M[5] * n[1] + M[6] * n[2], d = M[8] * n[0] + M[9] * n[1] + M[10] * n[2], l = Math.hypot(a, b, d) || 1; N.push(a / l, b / l, d / l), C.push(c[0], c[1], c[2]), X.push(est.luz, ve, est.folha); return P.length / 3 - 1;
	};
	const f3 = (a, b, c) => I.push(a, b, c), f4 = (a, b, c, d) => I.push(a, b, c, a, c, d);
	// bloco com beirada arredondada, centrado; "afina" encolhe o topo
	const bloco = (w, h, d, c, b = .04, { q = .05, afina = 1, afinaZ = afina } = {}) => {
		const k = cor(c, q), H = [w / 2, h / 2, d / 2], B = min(b, H[0] * .9, H[1] * .9, H[2] * .9), id = {};
		for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) for (let e = 0; e < 3; e++) { const s = [x, y, z], p = s.map((t, i) => t * (H[i] - (i === e ? 0 : B))), n = [0, 0, 0]; n[e] = s[e]; if (y > 0) p[0] *= afina, p[2] *= afinaZ; id[[x, y, z, e]] = v(p, n, k); }
		for (let e = 0; e < 3; e++) { const a = (e + 1) % 3, g = (e + 2) % 3, t = (s, i, j) => { const q = []; q[e] = s, q[a] = i, q[g] = j; return q; };
			for (const s of [-1, 1]) f4(...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => id[[...t(s, i, j), e]]));
			for (const i of [-1, 1]) for (const j of [-1, 1]) f4(id[[...t(-1, i, j), a]], id[[...t(1, i, j), a]], id[[...t(1, i, j), g]], id[[...t(-1, i, j), g]]); }
		for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) f3(id[[x, y, z, 0]], id[[x, y, z, 1]], id[[x, y, z, 2]]);
	};
	// torno: perfil [raio, altura] girado; quina viva quando o perfil dobra forte
	const torno = (perfil, c, lados = 20, { q = 0, arco = 2 * PI, ini = 0, mole = .62 } = {}) => {
		const k = cor(c, q), S = []; for (let i = 0; i + 1 < perfil.length; i++) { const dx = perfil[i + 1][0] - perfil[i][0], dy = perfil[i + 1][1] - perfil[i][1], l = Math.hypot(dx, dy) || 1; S.push([dy / l, -dx / l]); }
		const nn = (a, b) => b && a[0] * b[0] + a[1] * b[1] > mole ? [a[0] + b[0], a[1] + b[1]] : a;
		for (let i = 0; i < S.length; i++) { const a = nn(S[i], S[i - 1]), b = nn(S[i], S[i + 1]); let ant; for (let j = 0; j <= lados; j++) { const t = ini + j / lados * arco, x = cos(t), z = sin(t), u = v([x * perfil[i][0], perfil[i][1], z * perfil[i][0]], [x * a[0], a[1], z * a[0]], k), w = v([x * perfil[i + 1][0], perfil[i + 1][1], z * perfil[i + 1][0]], [x * b[0], b[1], z * b[0]], k); if (j) f4(ant[0], u, w, ant[1]); ant = [u, w]; } }
	};
	const tubo = (pts, raio, c, lados = 7, { q = .03, fecha = false, vento } = {}) => {
		const k = cor(c, q), n = pts.length, R = typeof raio === "function" ? raio : () => raio; let e = [0, 0, 0], ant;
		for (let i = 0; i < n + (fecha ? 1 : 0); i++) { const p = pts[i % n], a = fecha ? pts[(i + n - 1) % n] : pts[max(0, i - 1)], b = fecha ? pts[(i + 1) % n] : pts[min(n - 1, i + 1)], d = um(menos(b, a)); if (!i) e = um(cruz(d, abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])); else { const t = ponto3(e, d); e = um([e[0] - d[0] * t, e[1] - d[1] * t, e[2] - d[2] * t]); } const g = cruz(d, e), at = [], rr = R(i / (n - 1 || 1)), ve = vento ? vento(i / (n - 1 || 1)) : est.vento;
			for (let j = 0; j <= lados; j++) { const t = j / lados * 2 * PI, m = [0, 1, 2].map((s) => e[s] * cos(t) + g[s] * sin(t)); at.push(v([p[0] + m[0] * rr, p[1] + m[1] * rr, p[2] + m[2] * rr], m, k, ve)); } if (!fecha && rr > .018 && (!i || i === n - 1)) { const s = i ? 1 : -1, w = d.map((x) => x * s), o = v(p, w, k, ve), l = at.map((_, j) => { const t = j / lados * 2 * PI; return v([0, 1, 2].map((s) => p[s] + (e[s] * cos(t) + g[s] * sin(t)) * rr), w, k, ve); }); for (let j = 0; j < lados; j++) f3(o, l[j], l[j + 1]); } /* ponta fechada: nada fica oco */ if (ant) for (let j = 0; j < lados; j++) f4(ant[j], ant[j + 1], at[j + 1], at[j]); ant = at; }
	};
	const vara = (a, b, raio, c, lados = 7, o) => { const d = um(menos(b, a)), e = min(raio, .03); tubo([a, soma3(a, d, .001), soma3(b, d, -.001), b], (t) => t < .01 || t > .99 ? raio * .7 : raio, c, lados, o); return e; };
	const aro = (R, raio, c, { n = 24, lados = 7, cores, arco = 1 } = {}) => { const pt = (t) => [cos(t) * R, sin(t) * R, 0]; if (!cores) return tubo(Array.from({ length: n }, (_, i) => pt(i / n * 2 * PI)), raio, c, lados, { fecha: true }); const m = cores.length; for (let k = 0; k < m; k++) tubo(Array.from({ length: 6 }, (_, i) => pt((k + i / 5) / m * 2 * PI)), raio, cores[k], lados); };
	// bola lisa, com "onde" para deformar: recebe a direção, devolve o multiplicador do raio. tom(direção) clareia ou escurece
	const bola = (rx, ry, rz, c, { n = 10, onde, tom, q = .03, vento, meia } = {}) => {
		const k = cor(c, q), m = Math.ceil(n * 1.6), ids = [], pp = [], fim = meia ? Math.ceil(n * .5) : n;
		for (let i = 0; i <= fim; i++) for (let j = 0; j <= m; j++) { const a = i / n * PI, b = j % m / m * 2 * PI, d = [sin(a) * cos(b), cos(a), sin(a) * sin(b)], w = onde ? onde(d) : 1; pp.push([d[0] * rx * w, d[1] * ry * w, d[2] * rz * w, d]); }
		const W = m + 1, nor = pp.map(() => [0, 0, 0]); const F = []; for (let i = 0; i < fim; i++) for (let j = 0; j < m; j++) { const a = i * W + j; if (i) F.push([a, a + 1, a + W + 1]); if (i < n - 1) F.push([a, a + W + 1, a + W]); }
		for (const t of F) { const g = cruz(menos(pp[t[1]], pp[t[0]]), menos(pp[t[2]], pp[t[0]])); for (const s of t) for (let e = 0; e < 3; e++) nor[s][e] += g[e]; }
		for (let i = 0; i <= fim; i++) for (let e = 0; e < 3; e++) { const s = nor[i * W][e] + nor[i * W + m][e]; nor[i * W][e] = nor[i * W + m][e] = s; } for (let e = 0; e < 3; e++) for (const i of meia ? [0] : [0, n]) { let s = 0; for (let j = 0; j <= m; j++) s += nor[i * W + j][e]; for (let j = 0; j <= m; j++) nor[i * W + j][e] = s; }
		pp.forEach((p, i) => { let g = nor[i]; if (ponto3(g, p[3]) < 0) g = [-g[0], -g[1], -g[2]]; const t = tom ? tom(p[3], p) : 1; ids.push(v(p, g, [k[0] * t, k[1] * t, k[2] * t], vento)); }); for (const t of F) f3(ids[t[0]], ids[t[1]], ids[t[2]]);
	};
	// pedra: bola cortada por planos, com as quinas amaciadas. Parece esculpida em barro
	const pedra = (w, h, d, c = "#9fb0aa", n = 12) => {
		const pl = Array.from({ length: 11 }, (_, i) => { const a = i * 2.4 + r(), y = i < 2 ? .8 + .2 * r() : vai(-.45, .75), q = sqrt(1 - min(1, y * y)); return [cos(a) * q, y, sin(a) * q, vai(.72, 1)]; });
		bola(w, h, d, c, { n, q: .07, onde: (u) => { let s = 0; for (const p of pl) { const t = max(.001, (u[0] * p[0] + u[1] * p[1] + u[2] * p[2]) / p[3]); s += t ** 14; } return min(1.15, s ** (-1 / 14)); }, tom: (u) => .82 + .22 * u[1] });
	};
	// chapa ondulada (pano, vela, bandeira): f(u,w) -> ponto; dos dois lados
	const pano = (f, nu, nw, c, tomU) => { const ids = [], g = (u, w) => { const e = .01, a = menos(f(u + e, w), f(u - e, w)), b = menos(f(u, w + e), f(u, w - e)); return um(cruz(a, b)); }; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nw; j++) { const k = cor(typeof c === "function" ? c(i / nu, j / nw) : c, 0), t = tomU ? tomU(i / nu, j / nw) : 1; ids.push(v(f(i / nu, j / nw), g(i / nu, j / nw), k.map((x) => x * t))); } for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) { const a = i * (nw + 1) + j; f4(ids[a], ids[a + 1], ids[a + nw + 2], ids[a + nw + 1]); } };
	// polígono em pé com espessura (peixe do cata-vento, placas, empena)
	const recorte = (pts, esp, c) => { const k = cor(c, .02); let cx = 0, cy = 0; for (const p of pts) cx += p[0] / pts.length, cy += p[1] / pts.length; for (const s of [-1, 1]) { const o = v([cx, cy, s * esp / 2], [0, 0, s], k), l = pts.map((p) => v([p[0], p[1], s * esp / 2], [0, 0, s], k)); l.forEach((a, i) => f3(o, a, l[(i + 1) % l.length])); } pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], n = um([q[1] - p[1], p[0] - q[0], 0]); f4(v([p[0], p[1], -esp / 2], n, k), v([q[0], q[1], -esp / 2], n, k), v([q[0], q[1], esp / 2], n, k), v([p[0], p[1], esp / 2], n, k)); }); };
	const geo = () => { const g = new J.BufferGeometry(); for (const [k, a] of [["position", P], ["normal", N], ["color", C], ["aMais", X]]) g.setAttribute(k, new Atributo(new Float32Array(a), 3)); g.setIndex(new Atributo(new Uint32Array(I), 1)); return g; };
	const finge = (faz) => { const L = [P, N, C, X, I], n = L.map((a) => a.length); faz(), L.forEach((a, i) => a.length = n[i]); }; // gasta o mesmo sorteio sem desenhar: o resto da ilha não muda de cor nem de forma
	// marca um lugar de sentar: topo da tábua, frente para +z, folga para os lados
	const assentos = [], assento = (x, y, z, folga = [0, 0], jeito = {}) => assentos.push({ x: M[0] * x + M[1] * y + M[2] * z + M[3], y: M[4] * x + M[5] * y + M[6] * z + M[7], z: M[8] * x + M[9] * y + M[10] * z + M[11], giro: Math.atan2(M[2], M[10]), folga, ...jeito });
	// cola uma peça já modelada (de outra massa) no lugar atual
	const cola = (q) => { const base = P.length / 3, a = est; for (let i = 0; i < q.P.length; i += 3) est = { luz: q.X[i], folha: q.X[i + 2] }, v([q.P[i], q.P[i + 1], q.P[i + 2]], [q.N[i], q.N[i + 1], q.N[i + 2]], [q.C[i], q.C[i + 1], q.C[i + 2]], q.X[i + 1]); for (const i of q.I) I.push(base + i); est = a; };
	return { P, N, C, X, I, assentos, assento, r, vai, finge, cola, em, com, baixa, cor, v, f3, f4, bloco, torno, tubo, vara, aro, bola, pedra, pano, recorte, geo };
}
const um = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, menos = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], soma3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ponto3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// ---------- luz: a mesma receita do barco, mais a sombra e a distância das ilhas
Object.assign(U, { uSombraPerto: { value: null }, uMPerto: { value: new J.Matrix4() }, uPertoOn: { value: 0 }, uLuzes: { value: Array.from({ length: 4 }, () => V3(0, -99, 0)) } });
const GLSL_CAPRICHO = GLSL_ILHA + GLSL_TETO + `
uniform sampler2D uSombraPerto; uniform mat4 uMPerto; uniform float uPertoOn; uniform vec3 uLuzes[4];
float chebPerto(vec2 u,float z,float L){ vec2 m=textureLod(uSombraPerto,u,L).xy; float d=z-m.x; if(d<=0.) return 1.; float v=max(m.y-m.x*m.x,4e-7); return smoothstep(.25,1.,v/(v+d*d)); }
// sombra fina só da região modelada; fora dela vale o mapa grande
float sombraFina_(vec3 p,vec3 N){
	if(uSombraOn<.5) return 1.; if(uPertoOn<.5) return sombraIlha(p+N*.5);
	vec3 s=(uMPerto*vec4(p+N*.12,1.)).xyz; vec2 b=abs(s.xy-.5); float dentro=smoothstep(.5,.47,max(b.x,b.y)); if(dentro<=0.) return sombraIlha(p+N*.5);
	float z=s.z-.00035, L=.4; vec2 t=.7/vec2(textureSize(uSombraPerto,0)); if(uSuave>.5){ float m=textureLod(uSombraPerto,s.xy,3.).x; L=.5+2.2*clamp((z-m)*30.,0.,1.); t*=exp2(L); }
	float o=(chebPerto(s.xy+t,z,L)+chebPerto(s.xy-t,z,L)+chebPerto(s.xy+vec2(t.x,-t.y),z,L)+chebPerto(s.xy+vec2(-t.x,t.y),z,L))*.25; return dentro>=1.?o:mix(sombraIlha(p+N*.5),o,dentro); }
float sombraFina(vec3 p,vec3 N){ float s=sombraFina_(p,N); if(uAPe>.5&&uSombraOn>.5&&distance(p,uDono)<7.) s*=mix(1.,sombraBarco((uMSombra*vec4(p+N*.05,1.)).xyz,.003),.85); return s; }
// a pé: planta que fica entre a câmera e o pescador abre um buraco pontilhado, para ele não sumir atrás da folha
void abreCoisa(vec3 P){ if(uAPe<.5||uPasso>.5||uEspelho<0.) return; vec3 e=uDono-uCam, r=P-uCam; float L=length(e), t=dot(r,e)/L; if(t<L-.8&&sorte(floor(gl_FragCoord.xy)*.017)>max(.15,smoothstep(.75,1.35,length(r-e*t/L)))) discard; }
void abreMato(vec3 P){ if(uAPe<.5||uPasso>.5||uEspelho<0.) return; vec3 e=uDono-uCam, r=P-uCam; float L=length(e), t=dot(r,e)/L; if(t>L+1.6) return; float d=length(r-e*t/L); if(sorte(floor(gl_FragCoord.xy)*.017)>max(.12,smoothstep(1.1,2.6,d+max(0.,t-L)*.7))) discard; }
vec3 capricho(vec3 cor,vec3 N,vec3 P,float so,float ao,float folha){
	float mo=folha<.5?molhado(P,N):uMolhado*.35; cor=encharca(cor,mo); vec3 V=normalize(uCam-P), L2=normalize(vec3(uSol.x,.62,uSol.z)); float t=dot(N,uLuz), t2=dot(N,L2); t=mix(t,t*.6+.4,folha*.6);
	float k=clamp(.33+.17*N.y+max(.72*max(t,0.)*mix(.12,1.,so),.36*max(t2,0.)*mix(.55,1.,so))+.07*t,.17,1.25)*mix(.4,1.,ao);
	float b=pow(max(0.,dot(N,normalize(uLuz+V))),24.)*.07*so*(1.-folha), borda=pow(1.-abs(dot(N,V)),4.)*max(0.,N.y+.25)*.1*(1.-folha*.6);
	vec3 c=vec3(cor.r*k*1.11+b+borda,cor.g*(k*.94+.075)+b*.9+borda,cor.b*(k*.78+.225)+b*.72+borda);
	vec3 A=normalize(vec3(uAstro.x,.05,uAstro.z)); float contra=max(0.,dot(-V,A)); c+=cor*uCorAstro*pow(contra,5.)*(.1+.22*folha)*pow(1.-abs(dot(N,V))*.8,2.)*(1.-uHora.z)*(1.-uHora.x*.7)*ao;
	c=noitece(c); c+=uCeu[1]*mo*max(0.,N.y)*(.05+.4*pow(1.-abs(dot(N,V)),3.))*ao*(1.-.8*folha); float ace=smoothstep(.2,.6,uEscuro); if(ace>0.) for(int i=0;i<4;i++){ vec3 d=uLuzes[i]-P; float q=dot(d,d); c+=cor*${hex("#ffb765")}*ace*(.3+.7*max(0.,dot(N,normalize(d))))*2.3/(1.+q*.085)*ao; }
	return c; }
// a região cresceu e foi para mais longe: a bruma continua a de antes, para a cor não desbotar
vec3 longeDe(vec3 P){ vec3 R=P-uCam; vec3 q=uCam+R*mix(.526,1.,smoothstep(240.,340.,length(R))); q.y=P.y; return q; }
// vira a direção para quem olha só quando é mesmo o avesso da peça
vec3 avesso(vec3 N,vec3 P){ vec3 G=cross(dFdx(P),dFdy(P)); if(dot(G,uCam-P)<0.) G=-G; return dot(N,G)<0.?-N:N; }
`;
const VENTO = "float so=1.+uAgitado*1.6+uHora.z*1.4;";
const FIM_ACESO = `float ace=vM.x>.5?smoothstep(.2,.6,uEscuro):0.; if(vM.x>.5) c=mix(mix(c,vCor,.35),${hex("#ffcf6b")}*1.25,ace); c=ambiente(c,N,longeDe(vP),ace>.3?1.:0.); float re=uEspelho<0.?.5:1.; gl_FragColor=vec4(c*re,uEspelho<0.?re:1.-ace*.8*uBrilha*(1.-.6*uNevoa));${FIM}`;
const peleCapricho = material(`attribute vec3 aMais; uniform float uEspelho; varying vec3 vP,vN,vCor,vM; void main(){ ${VENTO} vec4 p=modelMatrix*vec4(position,1.); vM=aMais; p.x+=aMais.y*so*(sin(uT*1.5+position.x*.8+position.y*1.3)+.4*sin(uT*3.1+position.y*3.)); p.z+=aMais.y*so*.7*cos(uT*1.7+position.x*1.1+position.y); vP=p.xyz; vN=mat3(modelMatrix)*normal; vCor=color; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_CAPRICHO + `
	varying vec3 vP,vN,vCor,vM; void main(){ if(uEspelho<0.&&vP.y<0.) discard; float dist=length(vP-uCam); cortaPerto(dist); abreCoisa(vP); vec3 N=avesso(normalize(vN),vP); APOIO(N,vP) float ao=oclusao(); vec3 vc=vCor; if(uAPe>.5&&vM.x<.5&&uPasso<.5){ float de=smoothstep(34.,9.,dist); vec2 q=abs(N.y)>.7?vP.xz:vec2(vP.x+vP.z*.8,vP.y); vc*=1.+de*((ruido(q*1.3)-.5)*.13+(ruido(q*vec2(4.,5.5)+7.)-.5)*.11+(ruido(q*15.)-.5)*.07); } vec3 c=capricho(vc,N,vP,sombraFina(vP,N),ao,0.); c*=mix(1.,.66,smoothstep(.45,.05,vP.y)*step(vM.x,.5)); ${FIM_ACESO} }`, { vertexColors: true, blending: 0 });
// plantas: um modelo repetido em muitos lugares, cada um com tamanho, giro e cor
const pelePlanta = material(`attribute vec3 aMais; attribute vec4 aLugar,aJeito; uniform float uEspelho; varying vec3 vP,vN,vCor,vM; void main(){ ${VENTO} float c=cos(aJeito.w), s=sin(aJeito.w), T=aLugar.w; mat3 g=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec4 p=modelMatrix*vec4(g*position*T+aLugar.xyz,1.); vM=aMais; float f=aLugar.x*.13+aLugar.z*.11, a=aMais.y*so*T;
	p.x+=a*(sin(uT*1.2+f)+.45*sin(uT*2.7+f*3.)+.35*aMais.z*sin(uT*4.1+position.x*17.+position.y*11.+f)); p.z+=a*.6*cos(uT*1.05+f*1.3); vP=p.xyz; vN=mat3(modelMatrix)*(g*normal); vCor=color*mix(vec3(1.),aJeito.rgb,aMais.z); p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_CAPRICHO + `
	varying vec3 vP,vN,vCor,vM; void main(){ if(uEspelho<0.&&vP.y<0.) discard; float dist=length(vP-uCam); cortaPerto(dist); abreMato(vP); vec3 N=normalize(vN); if(vM.z<.5) N=avesso(N,vP); APOIO(N,vP) float ao=mix(1.,oclusao(),.85); vec3 c=capricho(vCor,N,vP,sombraFina(vP,N*2.),ao,vM.z); c=ambiente(c,N,longeDe(vP),0.); float re=uEspelho<0.?.5:1.; gl_FragColor=vec4(c*re,re);${FIM}}`, { vertexColors: true, blending: 0 });
function semeia(modelo, lista, grupo, some) { // lista: [x, y, z, tamanho, cor, giro]
	if (!lista.length) return []; const g = new J.BufferGeometry(), a = new Float32Array(lista.length * 4), b = new Float32Array(lista.length * 4);
	lista.forEach((q, i) => { a.set(q.slice(0, 4), i * 4), b.set([...q[4], q[5]], i * 4); }); for (const k of ["position", "normal", "color", "aMais"]) g.setAttribute(k, modelo.attributes[k]); g.setIndex(modelo.index);
	for (const [k, w] of [["aLugar", a], ["aJeito", b]]) { const t = new Atributo(w, 4); t.isInstancedBufferAttribute = true, t.meshPerAttribute = 1, g.setAttribute(k, t); }
	g.isInstancedBufferGeometry = true, g.instanceCount = lista.length; const m = poe(g, pelePlanta, 2.55, grupo); if (!some) m.layers.enable(2), m.layers.enable(3); m.triangulos = modelo.index.count / 3 * lista.length; return [m];
}

// ---------- plantas no jeito da Alba: massa grande e macia, com folhas soltas só na beirada
const folhinha = (m, p, fora, t, tom, ve) => { // folha gorda dobrada no meio
	const lado = um(cruz(fora, [m.vai(-1, 1), m.vai(-1, 1), m.vai(-1, 1)])), pta = um(soma3(cruz(lado, fora), fora, m.vai(.2, .9))), k = [tom, tom, tom], n = um(soma3(fora, [0, .3, 0])), a = m.v(p, n, k.map((x) => x * .82), ve), b = m.v(soma3(soma3(p, pta, t * .5), lado, t * .3), n, k, ve), c = m.v(soma3(p, pta, t), n, k.map((x) => x * 1.1), ve), d = m.v(soma3(soma3(p, pta, t * .5), lado, -t * .3), n, k, ve); m.f3(a, b, c), m.f3(a, c, d);
};
const nuvemDeFolhas = (m, bolas, folhas, meio, alto, ve) => { // copa: bolas fofas, claras em cima e escuras embaixo
	m.com({ folha: 1 }, () => {
		for (const [x, y, z, R, ach = .82] of bolas) { const s = m.r() * 9; m.em(x, y, z, () => m.bola(R, R * ach, R, [1, 1, 1], { n: 9, q: .05, vento: ve, onde: (d) => 1 + .07 * sin(d[0] * 7 + s) * sin(d[1] * 6 + s) + .05 * sin(d[2] * 9 + s * 2), tom: (d) => { const h = (y + d[1] * R * ach - meio[1]) / alto; return .56 + .3 * suave(-.9, .9, d[1]) + .3 * suave(-.7, .8, h); } })); }
		for (let i = 0; i < folhas; i++) { const [x, y, z, R, ach = .82] = bolas[i % bolas.length], a = m.r() * 6.283, h = m.vai(-.75, 1), q = sqrt(1 - h * h), d = [cos(a) * q, h, sin(a) * q], p = [x + d[0] * R * .97, y + d[1] * R * ach * .97, z + d[2] * R * .97]; folhinha(m, p, um(soma3(d, menos(p, meio), .5)), R * m.vai(.26, .42), .62 + .3 * suave(-.9, .9, h) + .28 * suave(-.7, .8, (p[1] - meio[1]) / alto) + m.vai(-.05, .08), ve * 1.2); }
	});
};
const CASCAS = "#8a6248", modelosCapricho = {};
const MOLDES = {
	// pinheiro em andares de ramos grossos, com a ponta clara
	pinho(m, fino) {
		m.tubo([[0, -.05, 0], [.008, .3, 0], [0, .92, 0]], (t) => .032 * (1 - t * .8), CASCAS, 7); const A = fino ? 8 : 6; if (fino) for (let i = 0; i < 5; i++) { const a = i * 1.257; m.tubo([[cos(a) * .02, .02, sin(a) * .02], [cos(a) * .06, -.03, sin(a) * .06]], (t) => .016 * (1 - t * .6), CASCAS, 5); }
		m.com({ folha: 1 }, () => { for (let i = 0; i < A; i++) { const t = i / (A - 1), y = .19 + .69 * t ** .84, L = .235 * (1 - t) ** .9 + .052, q = fino ? Math.round(12 - 5 * t) : 8, cai = (fino ? .5 : .78) - .12 * t, NU = fino ? 4 : 2;
			for (let k = 0; k < q; k++) { const az = (k + (i % 2) * .5) / q * 6.283 + m.vai(-.09, .09), C = L * m.vai(.88, 1.12), w = 6.283 * L / q * (fino ? .62 : .8), ca = cos(az), sa = sin(az), sobe = m.vai(-.012, .012); const ids = [];
				for (let u = 0; u <= NU; u++) { const s = u / NU, x = .012 + C * s, h = y + sobe - C * (cai * s * s + .12 * s) + (s > .7 ? C * .1 * (s - .7) / .3 : 0), lar = w * (u === NU ? .1 : (.45 + .75 * sin(PI * min(1, s * .72 + .1)))); for (let e = -1; e <= 1; e++) { const b = e * lar, yy = h - abs(e) * lar * .55, tom = (.5 + .55 * s) * (e ? .84 : 1.04) * (.86 + .22 * t); ids.push(m.v([ca * x - sa * b, yy, sa * x + ca * b], um([ca * .75 - sa * e * .6, .72, sa * .75 + ca * e * .6]), [tom, tom, tom], .012 * y + .012 * s)); } }
				for (let u = 0; u < NU; u++) for (let e = 0; e < 2; e++) m.f4(ids[u * 3 + e], ids[u * 3 + e + 1], ids[u * 3 + e + 4], ids[u * 3 + e + 3]); } }
			m.em(0, .93, 0, () => m.torno([[.034, -.06], [.02, .0], [.001, .085]], [1.05, 1.05, 1.05], 6)); });
	},
	// pinheiro-manso da Alba: tronco torto e copa em guarda-sol
	manso(m, fino) {
		const T = [[0, -.05, 0], [.02, .2, .01], [.06, .42, 0], [.05, .6, -.02]]; m.tubo(T, (t) => .04 - .016 * t, "#a0694c", 8); const pontas = []; for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3, L = m.vai(.16, .27), p = [.05 + cos(a) * L, .76 + m.vai(-.02, .03), -.02 + sin(a) * L]; pontas.push(p), m.tubo([[.055, .5 + i * .015, -.015], soma3([.05, .62, -.02], [cos(a), .2, sin(a)], L * .45), p], (t) => .018 * (1 - t * .6), "#a0694c", 6); }
		nuvemDeFolhas(m, [[.05, .88, -.02, .2, .5], ...pontas.map((p) => [p[0] * 1.05, p[1] + .05, p[2] * 1.05, m.vai(.13, .17), .55]), [.12, .93, .06, .12, .6]], fino ? 230 : 40, [.05, .78, 0], .17, .012);
	},
	redonda(m, fino) {
		m.tubo([[0, -.05, 0], [.015, .16, 0], [-.01, .36, .01], [.01, .52, 0]], (t) => .042 - .02 * t, CASCAS, 8); if (fino) for (let i = 0; i < 4; i++) { const a = i * 1.57 + .4; m.tubo([[cos(a) * .025, .03, sin(a) * .025], [cos(a) * .075, -.03, sin(a) * .075]], (t) => .02 * (1 - t * .6), CASCAS, 5); }
		const b = []; for (let i = 0; i < 5; i++) { const a = i * 1.257 + .5, L = m.vai(.15, .2); b.push([cos(a) * L, m.vai(.5, .58), sin(a) * L, m.vai(.14, .17)]), m.tubo([[0, .3 + i * .02, 0], [cos(a) * L * .6, .43, sin(a) * L * .6], [cos(a) * L, .52, sin(a) * L]], (t) => .02 * (1 - t * .6), CASCAS, 5); }
		for (let i = 0; i < 4; i++) { const a = i * 1.57; b.push([cos(a) * .11, m.vai(.7, .75), sin(a) * .11, m.vai(.13, .16)]); } b.push([.01, .85, 0, .13], [0, .62, 0, .19]); nuvemDeFolhas(m, b, fino ? 260 : 40, [0, .64, 0], .32, .012);
	},
	arbusto(m, fino) { nuvemDeFolhas(m, [[0, .2, 0, .3], [.26, .13, .08, .22], [-.24, .14, .06, .23], [.05, .12, .27, .22], [-.06, .14, -.24, .22]], fino ? 110 : 20, [0, .1, 0], .4, .02); },
	// tufo de capim de lâminas curvas
	capim(m) { m.com({ folha: 1 }, () => { for (let i = 0; i < 11; i++) { const a = i * 2.4, R = .05 + .16 * m.r(), h = m.vai(.55, 1), dx = cos(a), dz = sin(a), w = .035, o = [dx * R, 0, dz * R], c = m.vai(.25, .5) * h; const ids = []; for (let k = 0; k < 4; k++) { const t = k / 3, x = R + c * t * t, y = h * t * (1 - .16 * t), l = w * (1 - t) ** .7, tom = .6 + .5 * t, n = [dx * .3, .9, dz * .3]; ids.push(m.v([dx * x - dz * l, y, dz * x + dx * l], n, [tom, tom, tom], .06 * t * t), m.v([dx * x + dz * l, y, dz * x - dx * l], n, [tom, tom, tom], .06 * t * t)); } for (let k = 0; k < 3; k++) m.f4(ids[k * 2], ids[k * 2 + 1], ids[k * 2 + 3], ids[k * 2 + 2]); } }); },
	flor(m) { for (let i = 0; i < 5; i++) { const a = i * 2.4, R = .1 + .2 * m.r(), h = m.vai(.45, .85), x = cos(a) * R, z = sin(a) * R; m.tubo([[x * .4, 0, z * .4], [x * .8, h * .6, z * .8], [x, h, z]], .012, "#6f9f6a", 4, { vento: (t) => .05 * t }); m.com({ folha: 1, vento: .05 }, () => { for (let k = 0; k < 5; k++) { const b = k * 1.257; m.em(x + cos(b) * .055, h, z + sin(b) * .055, () => m.bola(.05, .018, .05, [1, 1, 1], { n: 4, q: 0 })); } }); m.com({ vento: .05 }, () => m.em(x, h + .015, z, () => m.bola(.032, .025, .032, "#f1bf5b", { n: 4 }))); } }
};
const molde = (nome, fino = true, v = 0) => modelosCapricho[nome + fino + v] ??= (() => { const m = massa(91 + v * 37 + nome.length * 5); MOLDES[nome](m, fino); return m.geo(); })();

// ---------- terreno macio: a costa nasce da soma de manchas ovais; "D" é a distância até a água (negativa no mar)
function terreno({ manchas, morros = [], pisos = [], trilhas = [], pocos = [], areia = () => 5, passo = .7, semente = 1, raso = 13, escala = 1 }) {
	const f = semente * 1.7, macio = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return max(a, b) + h * h * k * .25; };
	const D = (x, z) => { const wx = x + 2.1 * sin(z * .16 + f) + .7 * sin(z * .43 + x * .2 + f), wz = z + 1.8 * sin(x * .14 + f * 2) + .7 * sin(x * .39 - z * .17); let d = -99; for (const [cx, cz, rx, rz, a = 0] of manchas) { const dx = wx - cx, dz = wz - cz, u = cos(a) * dx + sin(a) * dz, v = -sin(a) * dx + cos(a) * dz, R = Math.hypot(u / rx, v / rz) || .001, l = Math.hypot(u, v) / R || min(rx, rz); d = macio(d, (1 - R) * l, 7); } return d; };
	const base = (x, z) => { const d = D(x, z), b = areia(x, z); if (d < 0) return max(-2.6, d * .17); const e = suave(b - .25, b + .55, d); let h = .1 * min(d, b + 2) + .24 * e; const q = suave(b - .5, b + 9, d); for (const [cx, cz, r, a, rz = r] of morros) { const t = Math.hypot((x - cx) / r, (z - cz) / rz); if (t < 1) h += a * (1 - t * t) ** 2 * q; } return h + e * (.22 * sin(x * .31 + f) * cos(z * .27) + .1 * sin(x * .8 + z * .6)); };
	const P = pisos.map(([x, z, r, y]) => [x, z, r, y ?? base(x, z)]), H = (x, z) => { let h = base(x, z); for (const [cx, cz, r, y] of P) { const k = 1 - suave(r, r + 2.6, Math.hypot(x - cx, z - cz)); h += (y - h) * k; } for (const [cx, cz, r, f_] of pocos) h -= f_ * (1 - suave(r - .5, r + .35, Math.hypot(x - cx, z - cz))); return h; };
	const naTrilha = (x, z) => { let m = 99; for (const t of trilhas) for (let i = 0; i + 1 < t.length; i++) { const [ax, az] = t[i], bx = t[i + 1][0] - ax, bz = t[i + 1][1] - az, k = min(1, max(0, ((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz))); m = min(m, Math.hypot(x - ax - bx * k, z - az - bz * k)); } return m; };
	const X0 = min(...manchas.map((q) => q[0] - max(q[2], q[3]))) - raso - 3, X1 = max(...manchas.map((q) => q[0] + max(q[2], q[3]))) + raso + 3, Z0 = min(...manchas.map((q) => q[1] - max(q[2], q[3]))) - raso - 3, Z1 = max(...manchas.map((q) => q[1] + max(q[2], q[3]))) + raso + 3, nx = Math.ceil((X1 - X0) / passo), nz = Math.ceil((Z1 - Z0) / passo);
	const dd = new Float32Array((nx + 1) * (nz + 1)), hh = new Float32Array(dd.length), id = (i, j) => i * (nz + 1) + j, px = (i) => X0 + i * passo, pz = (j) => Z0 + j * passo; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) dd[id(i, j)] = D(px(i), pz(j)), hh[id(i, j)] = dd[id(i, j)] > -9 ? H(px(i), pz(j)) : -2.6;
	const malha = (serve, faz) => { const novo = new Int32Array(dd.length).fill(-1), I = []; let n = 0; const pega = (k, i, j) => novo[k] < 0 ? (faz(i, j, k), novo[k] = n++) : novo[k]; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const q = [id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)]; if (!q.some((k) => serve(k))) continue; const [a, b, c, d] = [pega(q[0], i, j), pega(q[1], i + 1, j), pega(q[2], i + 1, j + 1), pega(q[3], i, j + 1)]; (i + j) % 2 ? I.push(a, c, b, a, d, c) : I.push(a, d, b, b, d, c); } return new Atributo(new Uint32Array(I), 1); };
	const pos = [], nor = [], solo = [], ps = [], us = [], g = new J.BufferGeometry(), a = new J.BufferGeometry();
	g.setIndex(malha((k) => dd[k] > -5, (i, j, k) => { const x = px(i), z = pz(j), e = passo * .5, n = um([H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)]); pos.push(x, hh[k], z), nor.push(...n), solo.push(dd[k], areia(x, z), naTrilha(x, z)); }));
	for (const [k, q] of [["position", pos], ["normal", nor], ["aSolo", solo]]) g.setAttribute(k, new Atributo(new Float32Array(q), 3));
	// água rasa e espuma: usa a mesma pele das outras praias, com a distância da costa em cada ponto
	const lim = raso + passo; a.setIndex(malha((k) => dd[k] < 1.6 && dd[k] > -lim, (i, j, k) => { ps.push(px(i), 0, pz(j)); const x = px(i), z = pz(j), gr = Math.hypot(D(x + .4, z) - D(x - .4, z), D(x, z + .4) - D(x, z - .4)) / .8 || 1; us.push(min(1.05, max(-.15, -dd[k] / max(.6, gr) / raso)), raso * escala, 1); })); a.setAttribute("position", new Atributo(new Float32Array(ps), 3)), a.setAttribute("aPraia", new Atributo(new Float32Array(us), 3));
	// o chão como ele é desenhado (mesmos triângulos), rápido de ler: é onde o pescador pisa. nele(x, z, dd) lê a distância da água
	const nele = (x, z, q = hh) => { const u = min(nx - .001, max(0, (x - X0) / passo)), v = min(nz - .001, max(0, (z - Z0) / passo)), i = floor(u), j = floor(v), s = u - i, t = v - j, a = q[id(i, j)], b = q[id(i + 1, j)], c = q[id(i + 1, j + 1)], d = q[id(i, j + 1)]; return (i + j) % 2 ? s > t ? a + (b - a) * s + (c - b) * t : a + (c - d) * s + (d - a) * t : s + t < 1 ? a + (b - a) * s + (d - a) * t : c + (d - c) * (1 - s) + (b - c) * (1 - t); };
	return { chaoEm: nele, aguaEm: (x, z) => nele(x, z, dd), D, H, naTrilha, areia, passo, chao: g, praia: a, caixa: [X0, X1, Z0, Z1], triangulos: g.index.count / 3 };
}
// chão pintado: areia com ondinhas, beirada de grama gordinha, gramado em manchas largas e pedra onde é íngreme
const peleSolo = material(`attribute vec3 aSolo; uniform float uEspelho; varying vec3 vP,vN,vL,vS; void main(){ vec4 p=modelMatrix*vec4(position,1.); vL=position; vS=aSolo; vP=p.xyz; vN=mat3(modelMatrix)*normal; p.y*=uEspelho; gl_Position=projectionMatrix*viewMatrix*p; }`, GLSL_CAPRICHO + `
	varying vec3 vP,vN,vL,vS; void main(){ if(uEspelho<0.&&vP.y<0.) discard; float dist=length(vP-uCam); if(uAPe<.5) cortaPerto(dist); vec3 N=normalize(vN); APOIO(N,vP)
		vec2 q=vL.xz; float r1=ruido(q*.23), r2=ruido(q*.8+3.), r3=ruido(q*2.7), borda=vS.x-vS.y+(r2-.5)*1.1+(r3-.5)*.55, w=fwidth(borda)+.05, grama=smoothstep(-w,w,borda), px=smoothstep(320.,115.,dist);
		// areia
		float on=sin(vS.x*2.6+r1*7.+r2*2.5), seco=smoothstep(.1,.42,vL.y+(r1-.5)*.16); vec3 ar=mix(${hex("#edcd92")},${hex("#fbe6b6")},smoothstep(-.35,.5,on*.6+r2-.3)); ar=mix(ar,${hex("#fff2cf")},smoothstep(.66,.74,r2)*.6); ar*=1.+(r3-.5)*.07*px; ar=mix(${hex("#cda673")},ar,seco);
		float rente=smoothstep(-1.5,0.,borda)*(1.-grama); ar*=1.-.2*rente; // sombra da grama na areia
		// gramado
		float m=r1*.62+ruido(q*.52+9.)*.38; vec3 gr=mix(${hex("#5c9c78")},${hex("#7db583")},smoothstep(.36,.5,m)); gr=mix(gr,${hex("#a6cb88")},smoothstep(.57,.66,m)*.8); gr=mix(gr,${hex("#4b8a72")},smoothstep(.3,.22,m)*.7);
		float fio=ruido(vec2(q.x*5.+q.y*1.2,q.y*1.5-q.x*.4)); gr*=1.+(fio-.5)*.2*px; gr+=${hex("#d8efc0")}*.1*smoothstep(.76,.84,fio)*px*(1.-.75*uAPe); gr=mix(gr,${hex("#bcd992")},smoothstep(.55,.0,borda)*.75);
		// trilha de terra clara
		float tr=smoothstep(.95,.7,vS.z+(r3-.5)*.5)*grama; gr=mix(gr,mix(${hex("#e0bd86")},${hex("#f0d6a2")},r2),tr); gr*=1.-.16*smoothstep(.7,.95,vS.z)*smoothstep(1.35,.95,vS.z)*grama;
		// pedra no que é íngreme
		float pe=smoothstep(.66,.54,N.y+(r2-.5)*.14); vec3 ro=mix(${hex("#8fa5a0")},${hex("#b9c4b4")},smoothstep(.35,.6,r2*.6+ruido(vec2(q.x*.5+q.y*.4,vL.y*1.1))*.4)); gr=mix(gr,ro,pe);
		if(uAPe>.5){ float de=smoothstep(42.,8.,dist); vec2 a=vec2(q.x*.83-q.y*.56,q.x*.56+q.y*.83);
			float d1=ruido(a*vec2(9.,3.6)), d2=ruido(a*vec2(21.,8.)+5.), d3=ruido(q*30.); gr*=1.+de*((d1-.5)*.3+(d2-.5)*.24)*(1.-tr*.75); gr=mix(gr,${hex("#c3dd94")},de*.4*smoothstep(.68,.8,d1*.6+d2*.4)*(1.-tr)*(1.-pe));
			gr*=1.+de*tr*((ruido(q*3.4)-.5)*.16+(d3-.5)*.16); ar*=1.+de*((d3-.5)*.1+(ruido(q*vec2(2.,6.)+r1*3.)-.5)*.08); }
		vec3 cor=mix(ar,gr,grama); float ao=oclusao(); vec3 c=capricho(cor,N,vP,sombraFina(vP,N),ao,0.); c=ambiente(c,N,longeDe(vP),0.); float re=uEspelho<0.?.5:1.; gl_FragColor=vec4(c*re,re);${FIM}}`, { blending: 0 });

// ---------- sombra fina da região modelada: a luz é fixa e a ilha só desliza, então o mapa é desenhado uma vez e anda junto
const perto = { alvo: null, feito: "", cam: new J.OrthographicCamera(-1, 1, 1, -1, 1, 900), base: new J.Matrix4(), S: 0 };
perto.cam.layers.set(5);
function sombreiaPerto() {
	const R = regiaoAgora; U.uPertoOn.value = 0; if (!R.sombra || Q.sombras === "nao" || !R.grupo.visible || R.longe) return;
	const T = ultra() ? 2560 : 1536, chave = R.id + "." + T + Q.arvores; if (perto.feito !== chave) {
		if (perto.alvo?.width !== T) perto.alvo?.dispose(), perto.alvo = new J.WebGLRenderTarget(T, T, { type: 1015, format: 1030, minFilter: 1008, magFilter: 1006, generateMipmaps: true });
		const [x0, x1, z0, z1] = R.sombra.caixa, L = U.uLuz.value, c = V3((x0 + x1) / 2, 0, (z0 + z1) / 2).applyMatrix4(R.modelo.matrixWorld), k = perto.cam; k.position.copy(L).multiplyScalar(420).add(c), k.lookAt(c), k.updateMatrixWorld(); const inv = k.matrixWorldInverse, l = [1e9, -1e9, 1e9, -1e9];
		for (const x of [x0, x1]) for (const z of [z0, z1]) for (const y of [0, R.sombra.alto]) { const p = V3(x, y, z).applyMatrix4(R.modelo.matrixWorld).applyMatrix4(inv); l[0] = min(l[0], p.x), l[1] = max(l[1], p.x), l[2] = min(l[2], p.y), l[3] = max(l[3], p.y); }
		[k.left, k.right, k.bottom, k.top] = l, k.updateProjectionMatrix(), perto.base.multiplyMatrices(k.projectionMatrix, inv).premultiply(VIES), perto.onde = R.grupo.position.x, perto.fundo = R.grupo.position.z, perto.feito = chave;
		U.uPasso.value = 1, U.uSombraPerto.value = null, motor.setClearColor(0xffffff, 1), motor.setRenderTarget(perto.alvo), motor.clear(), motor.render(cena, k), U.uPasso.value = 0;
	}
	const d = R.grupo.position.x - perto.onde, e = R.grupo.position.z - perto.fundo; U.uSombraPerto.value = perto.alvo.texture, U.uMPerto.value.copy(perto.base).multiply(new J.Matrix4().set(1, 0, 0, -cos(RUMO) * d - sin(RUMO) * e, 0, 1, 0, 0, 0, 0, 1, sin(RUMO) * d - cos(RUMO) * e, 0, 0, 0, 1)), U.uPertoOn.value = 1;
	R.luzes.forEach((p, i) => U.uLuzes.value[i].set(...p).applyMatrix4(R.modelo.matrixWorld));
}
