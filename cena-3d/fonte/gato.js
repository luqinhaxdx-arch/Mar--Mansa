// ======================================================== gatinho: uma pele só, com esqueleto por dentro
// O corpo é uma soma de formas macias que se fundem (FORMAS); dela sai uma malha única, sem emenda. Cada ponto da pele segue até quatro ossos (OSSOS), então ela dobra junto.
// Medidas em metros da casa, em pé, olhando para +z. A pintura do pelo é feita na placa de vídeo, na posição de repouso: por isso ela não escorrega quando ele se mexe.
const RABO = [[0, .238, -.2], [0, .262, -.252], [0, .306, -.288], [0, .358, -.302], [0, .41, -.297], [0, .455, -.274], [0, .487, -.238], [0, .5, -.198], [0, .494, -.162]];
const RAIO_RABO = [.028, .026, .0265, .0275, .0285, .029, .0285, .025, .015];
const CARA = [0, .356, .176];
// nome: [pai, ponto onde gira]. E = lado esquerdo dele (+x), D = direito
const OSSOS = (() => {
	const O = { quadril: [null, [0, .205, -.125]], lombo: ["quadril", [0, .215, -.05]], peito: ["lombo", [0, .215, .025]], pescoco: ["peito", [0, .245, .1]], cabeca: ["pescoco", [0, .3, .145]] };
	for (const [l, s] of [["E", 1], ["D", -1]]) Object.assign(O, {
		["orelha" + l]: ["cabeca", [s * .064, .418, .172]],
		["braco" + l]: ["peito", [s * .047, .19, .095]], ["antebraco" + l]: ["braco" + l, [s * .05, .118, .08]], ["mao" + l]: ["antebraco" + l, [s * .05, .042, .098]],
		["coxa" + l]: ["quadril", [s * .052, .2, -.13]], ["canela" + l]: ["coxa" + l, [s * .062, .128, -.095]], ["jarrete" + l]: ["canela" + l, [s * .058, .08, -.168]], ["pe" + l]: ["jarrete" + l, [s * .058, .03, -.15]]
	});
	for (let i = 0; i < 8; i++) O["rabo" + i] = [i ? "rabo" + (i - 1) : "quadril", RABO[i]]; return O;
})();
const NOMES_OSSO = Object.keys(OSSOS);

// ---------- as formas: [osso, tipo, dados, quanto se funde com o resto]
const FORMAS = (() => {
	const F = [], cone = (o, a, b, ra, rb, f = .03) => F.push([o, 0, [...a, ...b, ra, rb], f]), ovo = (o, c, r, f = .03) => F.push([o, 1, [...c, ...r], f]), [cx, cy, cz] = CARA;
	cone("quadril", [0, .202, -.135], [0, .2, -.075], .077, .078), cone("lombo", [0, .2, -.06], [0, .198, .01], .079, .08, .05), cone("peito", [0, .2, .02], [0, .21, .085], .081, .078, .05);
	ovo("peito", [0, .19, .122], [.058, .066, .046], .04), cone("peito", [0, .19, .138], [0, .142, .15], .032, .007, .03); for (const s of [-1, 1]) cone("peito", [s * .028, .2, .13], [s * .034, .158, .142], .026, .006, .025), cone("pescoco", [0, .236, .098], [0, .3, .145], .064, .064, .045);
	// cabeça: larga e baixinha, com bochechas cheias e focinho curto
	ovo("cabeca", [cx, cy, cz], [.122, .1, .098], .03); for (const s of [-1, 1]) ovo("cabeca", [s * .062, cy - .034, cz + .022], [.062, .052, .062], .035), cone("cabeca", [s * .088, cy - .038, cz + .012], [s * .119, cy - .058, cz - .004], .036, .013, .04); ovo("cabeca", [0, cy + .03, cz + .03], [.07, .055, .06], .04);
	for (const s of [-1, 1]) ovo("cabeca", [s * .0185, cy - .043, cz + .088], [.026, .021, .024], .014); ovo("cabeca", [0, cy - .06, cz + .076], [.022, .014, .02], .014);
	for (const [l, s] of [["E", 1], ["D", -1]]) {
		F.push(["orelha" + l, 2, [s], .02]);
		cone("braco" + l, [s * .045, .19, .095], [s * .05, .12, .08], .044, .031, .035), cone("antebraco" + l, [s * .05, .118, .08], [s * .05, .045, .096], .03, .0245, .02), ovo("mao" + l, [s * .051, .0215, .112], [.0305, .0235, .037], .018);
		for (const d of [-1, 0, 1]) ovo("mao" + l, [s * .051 + d * .0185, .0165, .139 - abs(d) * .006], [.0118, .0155, .0145], .005);
		cone("coxa" + l, [s * .046, .196, -.132], [s * .06, .135, -.1], .064, .046, .035), cone("canela" + l, [s * .062, .128, -.1], [s * .058, .08, -.162], .038, .0255, .025), cone("jarrete" + l, [s * .058, .08, -.166], [s * .058, .032, -.152], .0245, .0235, .02), ovo("pe" + l, [s * .058, .0215, -.128], [.03, .0235, .04], .018);
		for (const d of [-1, 0, 1]) ovo("pe" + l, [s * .058 + d * .018, .0165, -.099 - abs(d) * .006], [.0116, .0155, .0145], .005);
	}
	for (let i = 0; i < 8; i++) cone("rabo" + i, RABO[i], RABO[i + 1], RAIO_RABO[i], RAIO_RABO[i + 1], i ? .008 : .03); return F.map(([o, ...r]) => [NOMES_OSSO.indexOf(o), ...r]);
})();
const juntaMacio = (a, b, f) => { const h = max(0, f - abs(a - b)) / f; return min(a, b) - h * h * f * .25; }; // une duas formas arredondando o encontro
function distForma([, tipo, d], x, y, z) {
	if (tipo === 0) { // cone de pontas redondas
		const bx = d[3] - d[0], by = d[4] - d[1], bz = d[5] - d[2], l2 = bx * bx + by * by + bz * bz, rr = d[6] - d[7], a2 = l2 - rr * rr, il = 1 / l2, px = x - d[0], py = y - d[1], pz = z - d[2], yy = px * bx + py * by + pz * bz, zz = yy - l2, qx = px * l2 - bx * yy, qy = py * l2 - by * yy, qz = pz * l2 - bz * yy, x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2, k_ = Math.sign(rr) * rr * rr * x2;
		if (Math.sign(zz) * a2 * z2 > k_) return sqrt(x2 + z2) * il - d[7]; if (Math.sign(yy) * a2 * y2 < k_) return sqrt(x2 + y2) * il - d[6]; return (sqrt(x2 * a2 * il) + yy * rr) * il - d[6];
	}
	if (tipo === 1) { const px = (x - d[0]) / d[3], py = (y - d[1]) / d[4], pz = (z - d[2]) / d[5], a = sqrt(px * px + py * py + pz * pz), b = sqrt((px / d[3]) ** 2 + (py / d[4]) ** 2 + (pz / d[5]) ** 2); return b < 1e-6 ? -min(d[3], d[4], d[5]) : a * (a - 1) / b; }
	return distOrelha(d[0], x, y, z);
}
// orelha: triângulo de ponta redonda, achatado, com a concha virada para a frente e um pouco para fora
function naOrelha(s, x, y, z) { const px = x * s - .072, py = y - .418, pz = z - .172, g = .34, t = .3, u = px * cos(t) - py * sin(t), v = px * sin(t) + py * cos(t); return [u * cos(g) - pz * sin(g), v, u * sin(g) + pz * cos(g)]; }
function distOrelha(s, x, y, z) {
	const [u, v, w] = naOrelha(s, x, y, z), A = .045, H = .098, q = sqrt(u * u + .00016), nx = H, ny = A, l = Math.hypot(nx, ny), lado = (q * nx + (v - H) * ny) / l + .012, fundo = -v - .02, plano = Math.hypot(max(0, lado), max(0, fundo)) + min(0, max(lado, fundo)) - .013;
	const c = max(0, 1 - v / H), curva = w + 2.4 * u * u - .004, gross = .0105 + .008 * c, d = Math.hypot(max(0, plano + .006), max(0, abs(curva) - gross + .006)) + min(0, max(plano + .006, abs(curva) - gross + .006)) - .006;
	const oco = Math.hypot(u / (.03 * (1 - .62 * max(0, v) / H)), (v - .036) / .034, (curva - gross - .003) / .0115) - 1; return -juntaMacio(-d, oco * .0095, .006);
}
const formasPerto = (x, y, z, r) => FORMAS.filter((f) => distForma(f, x, y, z) < r); // para não medir as formas que estão longe demais para contar
function distGato(x, y, z, L = FORMAS) { let d = 9; for (const f of L) { const q = distForma(f, x, y, z); d = d > 8 ? q : juntaMacio(d, q, f[3]); } return max(d, -y); }

// ---------- da soma de formas para a malha: quadriculado fino só perto da pele, depois cada ponto encosta exatamente nela
function* peleDoGato(casa = .0084) {
	const x0 = -.168, y0 = -.0125, z0 = -.345, B = 4, nx = Math.ceil(.336 / casa / B) * B, ny = Math.ceil(.55 / casa / B) * B, nz = Math.ceil(.66 / casa / B) * B, X = nx + 1, Y = ny + 1, Z = nz + 1, V = new Float32Array(X * Y * Z).fill(1), em_ = (i, j, k_) => (i * Y + j) * Z + k_, longe = casa * B * .87 + casa * 2;
	for (let i = 0; i < nx; i += B) { for (let j = 0; j < ny; j += B) for (let k_ = 0; k_ < nz; k_ += B) { const d = distGato(x0 + (i + B / 2) * casa, y0 + (j + B / 2) * casa, z0 + (k_ + B / 2) * casa); const perto = abs(d) < longe * 1.35, L = perto && formasPerto(x0 + (i + B / 2) * casa, y0 + (j + B / 2) * casa, z0 + (k_ + B / 2) * casa, .13); for (let a = 0; a <= B; a++) for (let b = 0; b <= B; b++) for (let c = 0; c <= B; c++) { const q = em_(i + a, j + b, k_ + c); if (perto) { if (V[q] === 1 || V[q] === -1) V[q] = distGato(x0 + (i + a) * casa, y0 + (j + b) * casa, z0 + (k_ + c) * casa, L); } else if (V[q] === 1 && d < 0) V[q] = -1; } } if (i % 8 === 0) yield; }
	const id = new Int32Array(X * Y * Z).fill(-1), P = [], I = [], cantos = [0, 1].flatMap((a) => [0, 1].flatMap((b) => [0, 1].map((c) => [a, b, c]))), arestas = []; for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) if (cantos[a].reduce((s, v, i) => s + abs(v - cantos[b][i]), 0) === 1) arestas.push([a, b]);
	for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k_ = 0; k_ < nz; k_++) { const v = cantos.map(([a, b, c]) => V[em_(i + a, j + b, k_ + c)]); let m = 0; for (const q of v) q < 0 && m++; if (!m || m === 8) continue; let s = [0, 0, 0], n_ = 0; for (const [a, b] of arestas) if (v[a] < 0 !== v[b] < 0) { const t = v[a] / (v[a] - v[b]); for (let e = 0; e < 3; e++) s[e] += entre(cantos[a][e], cantos[b][e], t); n_++; } id[em_(i, j, k_)] = P.length / 3, P.push(x0 + (i + s[0] / n_) * casa, y0 + (j + s[1] / n_) * casa, z0 + (k_ + s[2] / n_) * casa); }
	yield;
	const q4 = (a, b, c, d, vira) => vira ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d);
	for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) for (let k_ = 1; k_ < nz; k_++) { const o = V[em_(i, j, k_)] < 0; if (o !== V[em_(i + 1, j, k_)] < 0) q4(id[em_(i, j - 1, k_ - 1)], id[em_(i, j, k_ - 1)], id[em_(i, j, k_)], id[em_(i, j - 1, k_)], !o); if (o !== V[em_(i, j + 1, k_)] < 0) q4(id[em_(i - 1, j, k_ - 1)], id[em_(i - 1, j, k_)], id[em_(i, j, k_)], id[em_(i, j, k_ - 1)], !o); if (o !== V[em_(i, j, k_ + 1)] < 0) q4(id[em_(i - 1, j - 1, k_)], id[em_(i, j - 1, k_)], id[em_(i, j, k_)], id[em_(i - 1, j, k_)], !o); }
	yield;
	const n_ = P.length / 3, N = new Float32Array(P.length), e = .0012, inclina = (x, y, z, L) => { const a = distGato(x + e, y - e, z - e, L), b = distGato(x - e, y - e, z + e, L), c = distGato(x - e, y + e, z - e, L), d = distGato(x + e, y + e, z + e, L), g = [a - b - c + d, -a - b + c + d, -a + b - c + d], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (4 * e)]; };
	for (let i = 0; i < n_; i++) { let [x, y, z] = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], g; const L = formasPerto(x, y, z, .075); for (let r = 0; r < 3; r++) { g = inclina(x, y, z, L); const d = limita(distGato(x, y, z, L) / max(.4, g[3]), casa * .5); x -= g[0] * d, y -= g[1] * d, z -= g[2] * d; } P[i * 3] = x, P[i * 3 + 1] = max(0, y), P[i * 3 + 2] = z, N[i * 3] = g[0], N[i * 3 + 1] = g[1], N[i * 3 + 2] = g[2]; if (i % 1500 === 0) yield; }
	return { P, N, I };
}
// quanto cada osso puxa cada ponto: manda o mais perto, e os vizinhos dele entram aos poucos perto da junta
function pesosDoGato(P, I) {
	const n_ = P.length / 3, K = NOMES_OSSO.length, pai = NOMES_OSSO.map((o) => NOMES_OSSO.indexOf(OSSOS[o][0])), perto = NOMES_OSSO.map((_, a) => NOMES_OSSO.map((_, b) => a === b || pai[a] === b || pai[b] === a || pai[a] === pai[b] && pai[a] === 0 && a > 0 && b > 0 && false)), alcance = NOMES_OSSO.map((o) => /quadril|lombo|peito/.test(o) ? .05 : /pescoco|cabeca/.test(o) ? .045 : /rabo/.test(o) ? .02 : /orelha/.test(o) ? .018 : /braco|coxa/.test(o) ? .034 : .02);
	let W = new Float32Array(n_ * K); const D = new Float32Array(K);
	for (let i = 0; i < n_; i++) { D.fill(9); const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; for (const f of FORMAS) D[f[0]] = min(D[f[0]], distForma(f, x, y, z)); let m = 0; for (let b = 1; b < K; b++) if (D[b] < D[m]) m = b; let s = 0; for (let b = 0; b < K; b++) if (perto[m][b]) { const w = max(0, 1 - (D[b] - D[m]) / (alcance[b] + alcance[m]) * 2) ** 2; W[i * K + b] = w, s += w; } for (let b = 0; b < K; b++) W[i * K + b] /= s; }
	const viz = Array.from({ length: n_ }, () => new Set()); for (let i = 0; i < I.length; i += 3) for (let a = 0; a < 3; a++) viz[I[i + a]].add(I[i + (a + 1) % 3]), viz[I[i + (a + 1) % 3]].add(I[i + a]);
	for (let r = 0; r < 5; r++) { const Q_ = new Float32Array(W.length); for (let i = 0; i < n_; i++) { const v = viz[i], f = 1 / (v.size + 1); for (let b = 0; b < K; b++) Q_[i * K + b] = W[i * K + b] * f; for (const j of v) for (let b = 0; b < K; b++) Q_[i * K + b] += W[j * K + b] * f; } W = Q_; }
	const O = new Uint8Array(n_ * 4), F = new Float32Array(n_ * 4); for (let i = 0; i < n_; i++) { const l = Array.from({ length: K }, (_, b) => [W[i * K + b], b]).sort((a, b) => b[0] - a[0]).slice(0, 4), s = l.reduce((a, b) => a + b[0], 0); l.forEach(([w, b], j) => { O[i * 4 + j] = b, F[i * 4 + j] = w / s; }); } return [O, F];
}

// ---------- pintura: laranja com listras suaves, manchinhas brancas, peito e luvinhas brancas, olhos azuis
const TINTA_GATO = { claro: "#f7b163", laranja: "#ee9440", listra: "#cf6a26", branco: "#fff6e6", rosa: "#f0a196", nariz: "#e07f78", olho: ["#1f6fc4", "#4fb4ee", "#b5ecff"], risco: "#3a2420", bigode: "#fffaf0" };
const uOlhoGato = { value: V3(0, .75, 0) }; // quanto a pálpebra fechou, pupila (0 fina, 1 redonda) e para que lado olha
const GLSL_GATO = `
float mancha(vec3 r,vec3 c,vec3 t){ vec3 q=(r-c)/t; return 1.-length(q); }
vec3 pelo(vec3 r,vec3 n,float rabo,float concha){
 float fio=(ruido(vec2(r.z*95.+r.x*30.,r.y*34.+r.x*60.))-.5)*.6+(ruido(vec2(r.z*210.+r.y*50.,r.x*180.+r.y*70.))-.5)*.4, onda=(ruido(r.zy*24.+r.x*14.)-.5)*1.1+(ruido(r.zy*61.+r.x*37.)-.5)*.6; vec3 h=r-${`vec3(${CARA.map(n).join()})`}; float ax=abs(r.x);
 vec3 c=mix(${hex(TINTA_GATO.laranja)},${hex(TINTA_GATO.claro)},clamp(.45-n.y*.42+fio*.35,0.,1.)); float l=0.;
 if(rabo>=0.) l=smoothstep(.25,.7,sin(rabo*30.+fio*1.1));
 else if(r.y>.265&&r.z>.07){ // cabeça: três riscos na testa e dois na bochecha
  float topo=smoothstep(.035,.06,h.y+h.z*.1)*(1.-smoothstep(.1,.13,ax)); l=topo*smoothstep(.3,.8,cos(r.x*(150.-h.y*250.)))*step(ax,.062); l=max(l,smoothstep(.055,-.02,h.z+fio*.01)*smoothstep(.075,.1,ax)*smoothstep(.95-1.1*smoothstep(.05,-.05,h.z),1.05-.4*smoothstep(.05,-.05,h.z),sin(h.y*150.+h.z*26.+1.6))*(1.-smoothstep(.035,.05,h.y))*smoothstep(-.06,-.045,h.y));
 } else if(r.y>.125){ float al=smoothstep(.17,.235,r.y+fio*.012); l=al*smoothstep(.3,.75,sin(r.z*92.+(r.y-.2)*22.*sign(r.z+.02)+onda*2.6)); l=max(l,smoothstep(.016,.007,ax+fio*.004)*step(.23,r.y)*step(r.z,.09)); }
 else l=.75*smoothstep(.35,.8,sin(r.y*150.+fio))*smoothstep(.05,.066,r.y);
 c=mix(c,${hex(TINTA_GATO.listra)},l*.72);
 float b=-1.; if(rabo>=0.) b=(rabo-.83+fio*.03)*20.; else {
  b=max(b,mancha(h,vec3(0.,-.056,.085),vec3(.058,.042,.07))*3.); b=max(b,min((1.-ax/(.004+.024*smoothstep(.05,-.03,h.y)))*1.5,min(min(h.y+.06,h.z-.04)*40.,(.05-h.y)*60.))); // focinho e risca entre os olhos
  b=max(b,mancha(r,vec3(0.,.185,.15),vec3(.052,.085,.075))*3.); b=max(b,min(min((.15-r.y-ax*.5+onda*.02)*40.,(.05-ax)*60.),min(r.z+.13,.13-r.z)*40.)); // peito e barriga
  b=max(b,((r.z>0.?.062:.056)+onda*.012-r.y)*70.); // luvinhas
  b=max(b,mancha(r,vec3(.075,.232,-.035),vec3(.05,.036,.042))*2.4+onda*.7); b=max(b,mancha(r,vec3(-.07,.215,-.135),vec3(.05,.045,.036))*2.4+onda*.7); b=max(b,mancha(r,vec3(-.045,.262,.045),vec3(.034,.03,.026))*2.2+onda*.5); }
 c=mix(c,${hex(TINTA_GATO.branco)}*(1.+fio*.06),smoothstep(-.12,.2,b+fio*.5)); c=mix(c,${hex(TINTA_GATO.rosa)},concha); return c*(1.+fio*.1); }
// olho: r.xy vai de -1 a 1
vec3 olhoDeGato(vec2 u,vec3 lido,out float lustro){ float q=length(u), palpebra=u.y-(1.12-2.1*uOlhoGato.x)-.16*(1.-u.x*u.x)*(1.-uOlhoGato.x*1.5), baixo=-u.y-(1.2-.35*uOlhoGato.x)-.0; vec2 p=u-vec2(uOlhoGato.z*.12,.02); float a=atan(p.y,p.x), rp=length(p*vec2(mix(2.6,1.42,uOlhoGato.y),1.08));
 vec3 c=mix(${hex(TINTA_GATO.olho[0])},${hex(TINTA_GATO.olho[1])},smoothstep(.55,-.35,u.y)); c=mix(c,${hex(TINTA_GATO.olho[2])},smoothstep(.1,-.95,u.y)*.75*smoothstep(1.,.5,q)); c*=.93+.14*ruido(vec2(a*7.,q*2.));
 c=mix(c,vec3(.006,.012,.03),smoothstep(.7,.63,rp)); c=mix(c,${hex(TINTA_GATO.risco)}*.6,smoothstep(.8,.9,q));
 float br=max(smoothstep(.235,.2,length((u-vec2(-.26,.36))*vec2(1.,.9))),smoothstep(.12,.09,length(u-vec2(.27,-.28)))*.85); c=mix(c,vec3(1.),br); lustro=1.; float fe=max(smoothstep(-.03,.03,palpebra),smoothstep(-.03,.03,baixo)); c=mix(c,${hex(TINTA_GATO.risco)}*.7,smoothstep(-.2,-.08,palpebra)); c=mix(c,lido,fe); lustro*=1.-fe; return c; }
`;
const peleGato = (() => {
	const m = J.pele.material.clone(), f = J.pele.material.fragmentShader, corte = f.lastIndexOf("void main(){"), corpo_ = f.slice(corte + 12).replaceAll("vCor", "cr").replace("if(dot(N,V)<0.) N=-N;", ""); // malha fechada: virar a normal na beirada deixava risquinhos escuros
	m.uniforms = { ...J.pele.material.uniforms, uOlhoGato };
	m.vertexShader = J.pele.material.vertexShader.replace("void main(){", "attribute vec3 aRep,aRepN,aTipo; varying vec3 vR,vRn,vT; void main(){ vR=aRep; vRn=aRepN; vT=aTipo;");
	m.fragmentShader = f.slice(0, corte) + `uniform vec3 uOlhoGato; varying vec3 vR,vRn,vT; ${GLSL_GATO} void main(){ float lu=0.; vec3 cr=vT.x<.5?pelo(vR,normalize(vRn),vT.y,vT.z):vT.x<1.5?olhoDeGato(vR.xy,${hex(TINTA_GATO.laranja)},lu):vCor;
		` + corpo_.replace("c=nevoa(c,", `if(vT.x<.5) c+=cr*(.1*pow(1.-abs(dot(N,V)),2.2)*(.5+.5*N.y)); else if(lu>0.) c=mix(c,cr*(.62+.38*(1.-uEscuro)),lu*.75)+lu*pow(max(0.,dot(N,normalize(uLuz+V))),60.)*.25; c=nevoa(c,`);
	return m;
})();

// ---------- junta tudo numa malha só: pele, olhos, nariz, boquinha e bigodes
const gato = { pronto: false, raiz: null, o: {}, x: -.95, z: 1.45, y: 0, giro: .87, t: 0, pisca: 2, olha: 0, orelha: 3, vendo: false };
const frenteDoGato = (x, y) => { let a = .16, b = .33; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; distGato(x, y, m) < 0 ? a = m : b = m; } return a; };
function* criaGato() {
	const { P, N, I } = yield* peleDoGato(), [O, F] = pesosDoGato(P, I); yield; const n0 = P.length / 3, R = [...P], RN = [...N], T = [], C = [], NN = [...N], Os = [...O], Fs = [...F], cab = NOMES_OSSO.indexOf("cabeca"), ra0 = NOMES_OSSO.indexOf("rabo0");
	for (let i = 0; i < n0; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; let ra = -1, m = 9; if (y > .2 && (z < -.19 || y > .4 && z < -.12)) for (let j = 0; j < 8; j++) { const a = RABO[j], b = RABO[j + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = max(0, min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2))), q = Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t); if (q < m) m = q, ra = (j + t) / 8; } if (m > .042) ra = -1;
		const [u, v, w] = naOrelha(Math.sign(x) || 1, x, y, z), concha = y > .4 && abs(x) > .03 ? suave(1.1, .75, Math.hypot(u / .0265, (v - .037) / .036)) * suave(-.002, .004, w + 2.4 * u * u - .004) : 0; T.push(0, ra, concha), C.push(1, 1, 1); }
	const junta = (Pn, Nn, Cn, In, tipo, Rn) => { const b = P.length / 3; for (let i = 0; i < Pn.length / 3; i++) P.push(...Pn.slice(i * 3, i * 3 + 3)), NN.push(...Nn.slice(i * 3, i * 3 + 3)), C.push(...Cn.slice(i * 3, i * 3 + 3)), R.push(...(Rn || Pn).slice(i * 3, i * 3 + 3)), RN.push(0, 1, 0), T.push(tipo, -1, 0), Os.push(cab, 0, 0, 0), Fs.push(1, 0, 0, 0); for (const q of In) I.push(b + q); };
	for (const s of [-1, 1]) { // olho: calota grande, encaixada no rosto e virada como ele
		const ex = s * .05, ey = CARA[1] - .002, z = frenteDoGato(ex, ey), e = .004, nx = -(frenteDoGato(ex + e, ey) - frenteDoGato(ex - e, ey)) / (2 * e) * .72, ny = -(frenteDoGato(ex, ey + e) - frenteDoGato(ex, ey - e)) / (2 * e) * .5, f = um([nx, ny, 1]), dx = um(cruz([0, 1, 0], f)), dy = cruz(f, dx), Pn = [], Nn = [], Rn = [], In = [], A = 14, L = 28, rx = .025, ry = .0285, rz = .0115;
		for (let i = 0; i <= A; i++) for (let j = 0; j <= L; j++) { const q = i / A, a = j / L * 2 * PI, u = q * cos(a), v = q * sin(a), h = sqrt(max(0, 1 - q * q)), l = [u * rx, v * ry, h * rz - .0035], nn = um([u / rx, v / ry, h / rz]); Pn.push(...[0, 1, 2].map((k_) => [ex, ey, z][k_] + dx[k_] * l[0] + dy[k_] * l[1] + f[k_] * l[2])), Nn.push(...[0, 1, 2].map((k_) => dx[k_] * nn[0] + dy[k_] * nn[1] + f[k_] * nn[2])), Rn.push(u, v, s); if (i && j) { const b = i * (L + 1) + j; In.push(b - L - 2, b - 1, b, b - L - 2, b, b - L - 1); } }
		junta(Pn, Nn, Pn.map(() => 1), In, 1, Rn);
	}
	const m = massa(31), ny = CARA[1] - .0245, nz = frenteDoGato(0, ny), T_ = TINTA_GATO; m.em(0, ny, nz - .001, () => m.bola(.0125, .0085, .0075, T_.nariz, { n: 9, q: 0, onde: (d) => d[1] < 0 ? 1 - .28 * abs(d[0]) : 1.06 }));
	const risco = (pts, r) => m.tubo(pts.map(([x, y]) => [x, y, frenteDoGato(x, y) + .0004]), r, T_.risco, 5, { q: 0 }); risco([[0, ny - .008], [0, ny - .013], [0, ny - .0185]], () => .0011); for (const s of [-1, 1]) risco(Array.from({ length: 8 }, (_, i) => { const u = i / 7; return [s * .0215 * u, ny - .0185 - .0062 * sin(u * PI * .82)]; }), (t) => .0012 - .0005 * t);
	for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const y = CARA[1] - .037 - i * .0075, x = s * (.03 + .003 * (i % 2)), z = frenteDoGato(x, y) - .002, c = [.085, .092, .08][i], a = [.16, -.02, -.2][i]; m.tubo(Array.from({ length: 8 }, (_, j) => { const u = j / 7; return [x + s * c * u, y + c * (a * u - .22 * u * u), z - .034 * u * u + .008 * u]; }), (t) => .00125 * (1 - .82 * t), T_.bigode, 5, { q: 0 }); }
	junta(m.P, m.N, m.C, m.I, 2);
	const G = gato, g = geometria(P, I, { normal: [NN, 3], color: [C, 3], aRep: [R, 3], aRepN: [RN, 3], aTipo: [T, 3] }); for (const a of ["position", "normal"]) g.attributes[a].setUsage?.(35048);
	G.raiz = J.grupo(), G.raiz.visible = false; NOMES_OSSO.forEach((o) => { const [pai, p] = OSSOS[o], q = J.grupo(pai ? G.o[pai] : G.raiz), b = pai ? OSSOS[pai][1] : [0, 0, 0]; q.position.set(p[0] - b[0], p[1] - b[1], p[2] - b[2]), q.casa = q.position.clone(), G.o[o] = q; });
	G.P0 = Float32Array.from(P), G.N0 = Float32Array.from(NN), G.O = Uint8Array.from(Os), G.F = Float32Array.from(Fs), G.M = new Float32Array(NOMES_OSSO.length * 12); G.malha = poe(g, peleGato, 5, G.raiz), G.malha.layers.enable(1), G.pronto = true;
}
// a pele segue os ossos: só é refeita quando ele está à vista
function vesteGato() {
	const G = gato, M = G.M, P0 = G.P0, N0 = G.N0, O = G.O, F = G.F, P = G.malha.geometry.attributes.position, N = G.malha.geometry.attributes.normal, A = P.array, B_ = N.array; G.raiz.updateMatrixWorld(true); const inv = G.raiz.matrixWorld.clone().invert(), q = new J.Matrix4();
	NOMES_OSSO.forEach((o, b) => { const e = q.multiplyMatrices(inv, G.o[o].matrixWorld).elements, [x, y, z] = OSSOS[o][1], k_ = b * 12; for (let l = 0; l < 3; l++) M[k_ + l * 4] = e[l], M[k_ + l * 4 + 1] = e[4 + l], M[k_ + l * 4 + 2] = e[8 + l], M[k_ + l * 4 + 3] = e[12 + l] - e[l] * x - e[4 + l] * y - e[8 + l] * z; });
	for (let i = 0, n_ = P0.length / 3; i < n_; i++) { const a = i * 3, x = P0[a], y = P0[a + 1], z = P0[a + 2], u = N0[a], v = N0[a + 1], w = N0[a + 2]; let X = 0, Y = 0, Z = 0, U_ = 0, V = 0, W = 0;
		for (let j = i * 4, f = j + 4; j < f; j++) { const p = F[j]; if (p < .004) continue; const k_ = O[j] * 12; X += p * (M[k_] * x + M[k_ + 1] * y + M[k_ + 2] * z + M[k_ + 3]), Y += p * (M[k_ + 4] * x + M[k_ + 5] * y + M[k_ + 6] * z + M[k_ + 7]), Z += p * (M[k_ + 8] * x + M[k_ + 9] * y + M[k_ + 10] * z + M[k_ + 11]), U_ += p * (M[k_] * u + M[k_ + 1] * v + M[k_ + 2] * w), V += p * (M[k_ + 4] * u + M[k_ + 5] * v + M[k_ + 6] * w), W += p * (M[k_ + 8] * u + M[k_ + 9] * v + M[k_ + 10] * w); }
		A[a] = X, A[a + 1] = Y, A[a + 2] = Z, B_[a] = U_, B_[a + 1] = V, B_[a + 2] = W; }
	P.needsUpdate = N.needsUpdate = true;
}

// ---------- parado, mas vivo: respira, pisca, mexe o rabo e a orelha e acompanha o pescador com a cabeça
const giraOsso = (o, x = 0, y = 0, z = 0) => gato.o[o].rotation.set(x, y, z);
function posaGato(t, dt) {
	const G = gato, o = G.o, r = sin(t * 1.9), dx = aPe.x - G.x, dz = aPe.z - G.z, d = Math.hypot(dx, dz), a = volteia(Math.atan2(dx, dz) - G.giro), olha_ = d < 3.4 && abs(a) < 1.7 && !G.vendo ? limita(a, .85) : 0, sobe = olha_ || abs(a) < .1 ? .22 * suave(3.4, 1, d) : 0;
	G.olha += (olha_ - G.olha) * (1 - exp(-dt * 3.2)), G.sobe = (G.sobe || 0) + (sobe - (G.sobe || 0)) * (1 - exp(-dt * 3)); G.pisca -= dt, G.pisca < -.17 && (G.pisca = 2.2 + 3 * Math.random()), G.orelha -= dt, G.orelha < -.26 && (G.orelha = 3 + 5 * Math.random(), G.qual = Math.random() < .5 ? "E" : "D");
	o.peito.scale.set(1 + .012 * r, 1 + .016 * r, 1), o.pescoco.scale.set(1 / o.peito.scale.x, 1 / o.peito.scale.y, 1), giraOsso("lombo", .012 * r), giraOsso("pescoco", -.02 * r - G.sobe * .4, G.olha * .35), giraOsso("cabeca", -G.sobe * .6 + .012 * r, G.olha * .65, G.olha * -.08 + .03 * sin(t * .43));
	for (let i = 0; i < 8; i++) giraOsso("rabo" + i, .045 * sin(t * .8 - i * .5) * (i / 7), 0, (.05 + .025 * i) * sin(t * 1.25 - i * .55));
	for (const [l, s] of [["E", 1], ["D", -1]]) { const q = G.qual === l && G.orelha < 0 ? sin(-G.orelha / .26 * PI) : 0; giraOsso("orelha" + l, -.12 * q, s * .5 * q, -s * .1 * q); }
	uOlhoGato.value.x = G.pisca < 0 ? sin(-G.pisca / .17 * PI) : 0, uOlhoGato.value.z = limita(G.olha * .9, 1), uOlhoGato.value.y = entre(.7, 1, uLar.uAcesa.value); // no escuro a pupila cresce
}

// ---------- ver de perto: a câmera chega nele e quem joga gira em volta com o mouse ou o analógico; andar ou apertar de novo volta
const VISTA_GATO = { dist: 1.12, alvo: .27, el: [.02, 1.05], perto: 1.5 };
const gatoNaCena = () => lar.dentro && !lar.porao && gato.pronto && gato.raiz.visible;
function gatoPerto() { if (!gatoNaCena() || aPe.ar || aPe.senta || rotina.A || painelAberto()) return null; const G = gato, dx = G.x - aPe.x, dz = G.z - aPe.z, d = Math.hypot(dx, dz); return G.vendo || d < VISTA_GATO.perto && abs(volteia(Math.atan2(dx, dz) - aPe.giro)) < 1.3 ? { gato: true, d: G.vendo ? 0 : d, txt: G.vendo ? "Voltar" : "Ver o gatinho", marca: [G.x, .62, G.z] } : null; }
function olhaGato() { const G = gato; G.vendo = !G.vendo; if (G.vendo) G.az = Math.atan2(aPe.x - G.x, aPe.z - G.z) + .5, G.el = .24, G.elDele = aPe.el; else aPe.el = G.elDele; }
function vendoGato(c, dt) { const G = gato; aPe.az = volteia(aPe.az + c.ox), aPe.el = G.elDele, G.az = volteia(G.az - c.ox), G.el = limita(G.el + c.oy - .535, .515) + .535; caminha(0, 0, false, dt); if (Math.hypot(c.x, c.y) > .5 || c.pula) olhaGato(); }
LAR.filma = (c, olho, W, dt) => {
	const G = gato, V = VISTA_GATO; G.v = dt >= 1 ? +G.vendo : (G.v || 0) + limita((G.vendo ? 1 : 0) - (G.v || 0), dt * 1.7); const v = suave(0, 1, G.v), gente = aPe.gente.raiz; gente.visible = true; if (!v) return;
	const ce = cos(G.el), dx = sin(G.az), dz = cos(G.az), q = min(V.dist, raioNoLar(G.x, G.z, dx, dz, V.dist * ce) / ce), p = V3(G.x + dx * ce * q, V.alvo + sin(G.el) * q, G.z + dz * ce * q), u = max(0, min(1, ((aPe.x - G.x) * dx + (aPe.z - G.z) * dz) / 1.5));
	if (v > .5 && Math.hypot(aPe.x - G.x - dx * u * 1.5, aPe.z - G.z - dz * u * 1.5) < .52 && u > .2) gente.visible = false; c.lerp(p.applyMatrix4(W), v), olho.lerp(V3(G.x, V.alvo, G.z).applyMatrix4(W), v);
};
// ---------- a cada quadro: não deixa o pescador passar por dentro dele, faz a pose e só refaz a pele se estiver na frente da câmera
function mexeGato(t, dt) {
	const G = gato; if (!gatoNaCena()) return; const dx = aPe.x - G.x, dz = aPe.z - G.z, d = Math.hypot(dx, dz) || 1, r = .36; if (d < r && aPe.y < .4 && !aPe.senta) aPe.x += dx / d * (r - d), aPe.z += dz / d * (r - d);
	posaGato(t, dt); const p = V3(G.x, .25, G.z).applyMatrix4(lar.regiao.modelo.matrixWorld), f = camera.getWorldDirection(V3()); p.sub(camera.position); const l = p.length(); if (!G.vestido || l < 3 || p.dot(f) > l * .4) vesteGato(), G.vestido = true;
}
