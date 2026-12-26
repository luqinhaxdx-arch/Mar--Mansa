// ======================================================== casa viva: janelas com a ilha de verdade, televisão com a previsão, conchas na prateleira e a foto do maior peixe
// Tudo aqui usa o mundo real do jogo: nada é figura pronta.

// ---------- desenhar a cena de fora com outra câmera (janelas e foto), sem as contas que só servem para a tela
const semReflexo = alvo(2, 2); motor.setRenderTarget(semReflexo), motor.setClearColor(0, 0), motor.clear(), motor.setRenderTarget(null);
function olhaDeFora(C, alvo_, flash = 0) {
	const antes = [U.uReflexo.value, U.uOclusao.value, U.uBrilha.value, U.uEspelho.value, U.uForcaLamp.value], c = U.uCam.value.clone(), l = U.uLamp.value.clone(); U.uReflexo.value = semReflexo.texture, U.uOclusao.value = U.uBrilha.value = 0, U.uEspelho.value = 1, modoFolha(true); C.updateMatrixWorld(), C.getWorldPosition(U.uCam.value);
	if (flash) U.uLamp.value.copy(U.uCam.value).add(V3(0, .4, 0)), U.uForcaLamp.value = flash; motor.setClearColor(0, 1), motor.setRenderTarget(alvo_), motor.clear(), motor.render(cena, C);
	[U.uReflexo.value, U.uOclusao.value, U.uBrilha.value, U.uEspelho.value, U.uForcaLamp.value] = antes, U.uCam.value.copy(c), U.uLamp.value.copy(l); motor.setRenderTarget(null);
}

// ---------- janelas: cada uma é um recorte exato do que se vê dali. Só as que aparecem são refeitas; entre uma e outra o vidro corrige o ângulo sozinho
const vista = { cam: new J.PerspectiveCamera(), alvo: null, vez: 0, conta: 0, nova: true, feitas: 0 };
const TAM_VISTA = { leve: [224, 200, 6], medio: [320, 288, 3], alto: [448, 400, 2], ultra: [576, 512, 1] }; // largura, altura e de quantos em quantos quadros
const paredeNoMeio = (x0, z0, x1, z1) => solidos().some(([a, b, c, d]) => { let t0 = 0, t1 = 1; for (const [o, v, i, j] of [[x0, x1 - x0, a, b], [z0, z1 - z0, c, d]]) { if (abs(v) < 1e-6) { if (o < i || o > j) return false; continue; } const p = (i - o) / v, q = (j - o) / v; t0 = max(t0, min(p, q)), t1 = min(t1, max(p, q)); } return t1 > t0; });
function janelaAparece([x, y, z, nx, nz, w], e, frente_) {
	const d = V3(x - e.x, y - e.y, z - e.z), q = d.length(), abre = Math.atan(Math.tan(camera.fov * PI / 360) * Math.hypot(1, camera.aspect)); if (Math.acos(limita(d.dot(frente_) / q, 1)) > abre + Math.atan(1.1 / q)) return false;
	return [-.45, 0, .45].some((s) => !paredeNoMeio(e.x, e.z, x + nz * w * s + nx * .1, z + nx * w * s + nz * .1));
}
function pintaJanela(i, e, R) {
	const [x, y, z, nx, nz, w, h] = LAR.janelas[i], V = LAR.vista, P = R.chaoAPe.porta, [l, a] = [vista.alvo.width / 3, vista.alvo.height / 2], C = vista.cam, o = [-nx, -nz], r = [nz, -nx], rel = [x - e.x, y - e.y, z - e.z], d = max(.05, rel[0] * o[0] + rel[2] * o[1]), u = rel[0] * r[0] + rel[2] * r[1], n_ = d + V.perto, q = n_ / d * ESCALA, hw = w / 2 * V.sobra, hh = h / 2 * V.sobra;
	C.projectionMatrix.makePerspective((u - hw) * q, (u + hw) * q, (rel[1] + hh) * q, (rel[1] - hh) * q, n_ * ESCALA, 4000), C.projectionMatrixInverse.copy(C.projectionMatrix).invert();
	// o mesmo ponto, contado a partir da janela da casa por fora
	const [mx, mz] = V.fora, ex = (nx ? -nx * mx : x * mx / LAR.meio[0]) - rel[0], ez = (nz ? -nz * mz : z * mz / LAR.meio[1]) - rel[2], s = sin(P.giro), c = cos(P.giro), X = P.x - s * V.porta, Z = P.z - c * V.porta, W = R.modelo.matrixWorld, fora = (p, y_, q_) => V3(X + c * p + s * q_, y_, Z - s * p + c * q_).applyMatrix4(W);
	C.position.copy(fora(ex, P.y + e.y, ez)), C.lookAt(fora(ex + o[0], P.y + e.y, ez + o[1])); const T_ = vista.alvo, vx = i % 3 * l, vy = floor(i / 3) * a; T_.viewport.set(vx, vy, l, a), T_.scissor.set(vx, vy, l, a), T_.scissorTest = true; olhaDeFora(C, T_); uLar.uOlho.value[i].copy(e), vista.feitas++;
}
function mexeVistas(t, dt, seco) { // com a câmera já no lugar; as cores de fora, guardadas em lar.fora, voltam só enquanto as janelas são pintadas
	const R = lar.ilha, [l, a, cada] = TAM_VISTA[Q.nivel] || TAM_VISTA.alto; if (!R?.chaoAPe.porta) return;
	if (vista.alvo?.width !== l * 3) vista.alvo?.dispose(), vista.alvo = alvo(l * 3, a * 2, { colorSpace: "srgb", minFilter: 1006, magFilter: 1006, samples: Q.nivel === "leve" ? 0 : 4 }), uLar.uVista.value = vista.alvo.texture, vista.nova = true;
	const e = V3(camera.position.x / ESCALA, (camera.position.y - 3) / ESCALA, camera.position.z / ESCALA), f = camera.getWorldDirection(V3()); mexeCosta(t, dt, seco); { const on = U.uCostaOn.value; U.uCostaOn.value = 0, vista.costa = on; } vista.conta++;
	// a câmera andou demais para o vidro corrigir: essa janela é refeita na hora; parada, uma de cada vez, só para o mar e as folhas mexerem
	let L = [0, 1, 2, 3, 4, 5]; if (!vista.nova) { const V_ = L.filter((i) => janelaAparece(LAR.janelas[i], e, f)); L = V_.filter((i) => uLar.uOlho.value[i].distanceTo(e) > .1); if (!L.length && V_.length && !(vista.conta % cada)) L = [V_[vista.vez++ % V_.length]]; if (!L.length) return; }
	 acertaOndas(t, U.uVi.value.x, U.uVi.value.z, tempo.agitado, 0), mexeCeu(t), mexeChuva(), sombreiaIlhas(), sombreiaPerto(), uAnel.value.y = -50;
	{ const s = U.uSombraOn.value, [L_, ne, ra, la, ho] = lar.fora, dentro_ = [U.uEscuro.value, U.uNevoa.value, U.uRaio.value.x], h = U.uHora.value.clone(), d = U.uDono.value.clone(); U.uEscuro.value = L_, U.uNevoa.value = ne, U.uRaio.value.x = ra, U.uForcaLamp.value = la, U.uHora.value.copy(ho), U.uCostaOn.value = vista.costa; U.uSombraOn.value = 0, barco.boat.localToWorld(U.uLamp.value.set(...B.luz)), U.uDono.value.set(0, -99, 0); for (const i of L) pintaJanela(i, e, R); [U.uEscuro.value, U.uNevoa.value, U.uRaio.value.x] = dentro_, U.uHora.value.copy(h), U.uDono.value.copy(d), U.uSombraOn.value = s; } U.uCostaOn.value = 0; vista.nova = false;
}

// ---------- espelho do banheiro: a casa vista do outro lado do vidro, no recorte exato dele. Só é pintado quando aparece na tela
const ESPELHO = [2.95, 1.42, -4.812, .76, 1.04], reflete = { cam: new J.PerspectiveCamera(), alvo: null, conta: 0, visto: false, uTex: { value: null }, uTem: { value: 0 } }, TAM_ESPELHO = { leve: [200, 256, 2], medio: [320, 416, 1], alto: [448, 584, 1], ultra: [640, 832, 1] };
function criaEspelho(G) {
	const [x, y, z, w, h] = ESPELHO, P = [x, y, z], I = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI; P.push(x + cos(a) * w / 2, y + sin(a) * h / 2, z), I.push(0, i + 1, (i + 1) % 40 + 1); }
	reflete.uTex.value = semReflexo.texture; return reflete.vidro = poe(geometria(P, I), material(`varying vec2 vU; void main(){ vU=(position.xy-vec2(${n(x)},${n(y)}))/vec2(${n(w)},${n(h)}); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
		`varying vec2 vU; uniform sampler2D uTex; uniform float uTem; void main(){ float r=length(vU)*2., b=smoothstep(.9,.93,r); vec2 u=vec2(-vU.x,vU.y)*(1.-.05*b)+.5; vec3 c=mix(vec3(.5,.62,.64)*(1.-.7*uEscuro),texture2D(uTex,u).rgb,uTem)*vec3(.95,1.,.99); c+=.035*b+.03*smoothstep(.05,.0,abs(fract(vU.x*.8+vU.y*.5+.32)-.5)-.05)*(1.-uEscuro); c=mix(c,c*.72,smoothstep(.975,1.,r)); gl_FragColor=vec4(c,1.);${FIM}}`, { side: 2 }, { uTex: reflete.uTex, uTem: reflete.uTem }), 2.2, G);
}
function pintaEspelho() { // roda depois da sombra e antes da imagem
	const [x, y, z, w, h] = ESPELHO, E = reflete, e = V3(camera.position.x / ESCALA, (camera.position.y - 3) / ESCALA, camera.position.z / ESCALA), f = camera.getWorldDirection(V3()); if (e.z < z + .12 || !janelaAparece([x, y, z, 0, 1, w], e, f)) { E.visto = false; return; }
	const [l, a, cada] = TAM_ESPELHO[Q.nivel] || TAM_ESPELHO.alto; if (E.alvo?.width !== l) E.alvo?.dispose(), E.alvo = alvo(l, a, { colorSpace: "srgb", minFilter: 1006, magFilter: 1006, samples: Q.nivel === "leve" ? 0 : 4 }), E.uTex.value = E.alvo.texture, E.visto = false; if (E.visto && ++E.conta % cada) return;
	const C = E.cam, d = e.z - z, q = ESCALA, u = e.x - x, v = y - e.y; C.projectionMatrix.makePerspective((u - w / 2) * q, (u + w / 2) * q, (v + h / 2) * q, (v - h / 2) * q, d * q, 60), C.projectionMatrixInverse.copy(C.projectionMatrix).invert(), C.position.set(e.x * ESCALA, camera.position.y, (z - d) * ESCALA), C.lookAt(e.x * ESCALA, camera.position.y, 0), C.updateMatrixWorld();
	const antes = [U.uOclusao.value, U.uBrilha.value], c = U.uCam.value.clone(), o = U.uDono.value.clone(); U.uOclusao.value = U.uBrilha.value = 0, U.uCam.value.copy(C.position), U.uDono.value.set(0, -99, 0); motor.setClearColor(0x12303a, 1), motor.setRenderTarget(E.alvo), motor.clear(), E.vidro.visible = false, motor.render(lar.cena, C), E.vidro.visible = true, motor.setRenderTarget(null); [U.uOclusao.value, U.uBrilha.value] = antes, U.uCam.value.copy(c), U.uDono.value.copy(o); E.uTem.value = 1, E.visto = true;
}

// ---------- televisão: a previsão vem da mesma conta que faz o clima do jogo
const NOME_CURTO = { "Noite estrelada": "Noite limpa" }, porHora = () => tempo.rapido ? 7.5 : 150;
function previsao(horas = 5) { // [{ hora, nome }], só quando o tempo muda; o primeiro é agora
	const L = [{ hora: tempo.hora, nome: tempo.nome }]; if (tempo.modo !== "auto") return L; let ultimo = tempo.nome, novo = "", ha = 0;
	for (let m = 2; m <= horas * 60; m += 2) {
		const H = tempo.hora + m / 60, h = roda(H, 24), dia = tempo.dia + floor(H / 24), c = J.climaDoJogo(tempo.seg + m / 60 * porHora(), 7429869, (h - 7) * 15e4), nevoa = suave(4.6, 6.2, h) * (1 - suave(8.2, 9.2, h)) * (dia % 5 === 1 ? .8 : 0);
		const n_ = c.storm > .38 ? "Tempestade" : nevoa > .45 ? "Neblina" : c.sea > .33 ? "Mar agitado" : c.night > .68 ? "Noite estrelada" : c.dusk > .38 ? h > 12 ? "Entardecer" : "Amanhecer" : "Céu limpo";
		if (n_ !== novo) novo = n_, ha = 0; if (++ha === 4 && novo !== ultimo) ultimo = novo, L.push({ hora: roda(H - 6 / 60, 24), nome: novo }); // só conta o que dura
	}
	return L;
}
const relogio = (h) => { const m = floor(h * 60 / 5) * 5; return `${String(floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
const FUNDO_TEMPO = { "Céu limpo": ["#4fb3cf", "#bfe8e0"], "Noite estrelada": ["#14264f", "#35528a"], "Entardecer": ["#e8825c", "#ffd08a"], "Amanhecer": ["#f0a27c", "#ffe3b0"], "Tempestade": ["#33465c", "#6d8496"], "Mar agitado": ["#2f8ea3", "#a9d6d2"], "Neblina": ["#8ea6ad", "#d6e2e0"] };
function icone(c, nome, x, y, s) { // desenho simples, grosso, que se lê de longe
	c.save(), c.translate(x, y), c.scale(s, s), c.lineCap = c.lineJoin = "round"; const bola_ = (u, v, r, cor) => { c.fillStyle = cor, c.beginPath(), c.arc(u, v, r, 0, 7), c.fill(); }, risca = (P, cor, l) => { c.strokeStyle = cor, c.lineWidth = l, c.beginPath(), P.forEach(([u, v], i) => i ? c.lineTo(u, v) : c.moveTo(u, v)), c.stroke(); }, nuvem = (v, cor) => { for (const [a, b, r] of [[-20, v + 4, 15], [0, v - 6, 21], [21, v + 3, 16]]) bola_(a, b, r, cor); c.fillStyle = cor, c.fillRect(-20, v + 3, 41, 16); }, onda = (v, cor) => { c.strokeStyle = cor, c.lineWidth = 7, c.beginPath(); for (let i = 0; i <= 40; i++) { const u = -38 + i * 1.9; c[i ? "lineTo" : "moveTo"](u, v + 6 * sin(u * .22)); } c.stroke(); };
	const sol = (v, r, cor) => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; risca([[cos(a) * (r + 8), v + sin(a) * (r + 8)], [cos(a) * (r + 15), v + sin(a) * (r + 15)]], cor, 5); } bola_(0, v, r, cor); };
	if (nome === "Céu limpo") sol(0, 21, "#ffe27a"); else if (nome === "Noite estrelada") { c.fillStyle = "#fff3c4", c.beginPath(), c.arc(0, 0, 25, 0, 7), c.arc(12, -8, 21, 0, 7, true), c.fill("evenodd"); c.fillStyle = "#14264f", c.beginPath(), c.arc(12, -8, 21, 0, 7), c.fill(); for (const [u, v] of [[22, -20], [30, 8], [8, -8]]) bola_(u, v, 3, "#fff3c4"); }
	else if (nome === "Tempestade") nuvem(-12, "#eaf2f2"), risca([[4, 8], [-6, 24], [5, 24], [-4, 40]], "#ffd84f", 7), [-24, 24].forEach((u) => risca([[u, 14], [u - 6, 30]], "#a9dcf2", 5)); else if (nome === "Mar agitado") onda(-20, "#fff"), onda(2, "#eafaf6"), onda(24, "#d2f2ee");
	else if (nome === "Neblina") [-22, -6, 10, 26].forEach((v, i) => risca([[-32 + i % 2 * 10, v], [24 + i % 2 * 10, v]], "#fff", 7)); else { c.save(), c.beginPath(), c.rect(-50, -50, 100, 60), c.clip(), sol(8, 21, "#fff0a8"), c.restore(), onda(22, "#fff"); }
	c.restore();
}
const telaDe = (l, a) => { const e = document.createElement("canvas"); e.width = l, e.height = a; const x = new J.Texture(e); x.generateMipmaps = false, x.minFilter = x.magFilter = 1006; return { e, c: e.getContext("2d"), x, l, a }; }, LETRA = "Paytone, Nunito, sans-serif";
const cabeNo = (c, txt, largura, tam, y, x, peso = 400) => { do c.font = `${peso} ${tam}px ${LETRA}`; while (c.measureText(txt).width > largura && --tam > 9); c.fillText(txt, x, y); };
const tv = { t: telaDe(256, 208), pagina: -1, L: [], refaz: 0, lendo: 0, cartao: "" };
function mexeTv(t) {
	const p = floor(t / 4.5); if (p !== tv.pagina || !tv.L.length) {
		if (p % 4 === 0 || !tv.L.length) tv.L = previsao(); const i = p % min(4, tv.L.length), { hora, nome } = i ? tv.L[i] : { hora: tempo.hora, nome: tempo.nome }, { c, x, l, a } = tv.t, [a1, a2] = FUNDO_TEMPO[nome], g = c.createLinearGradient(0, 0, 0, a);
		g.addColorStop(0, a1), g.addColorStop(1, a2), c.fillStyle = g, c.fillRect(0, 0, l, a), icone(c, nome, l / 2, 92, 1.16); c.fillStyle = "#0d2f4bd9", c.fillRect(0, 0, l, 40), c.fillRect(0, a - 48, l, 48), c.textAlign = "center", c.fillStyle = "#ffe39b", cabeNo(c, i ? "ÀS " + relogio(hora) : "AGORA", 230, 29, 31, l / 2), c.fillStyle = "#fff8e2", cabeNo(c, NOME_CURTO[nome] || nome, 236, 32, a - 14, l / 2);
		x.needsUpdate = true, tv.pagina = p, uLar.uTv.value.y = t; tintaDe(a1, uLar.uCorTv.value);
	}
	uLar.uTvTela.value = tv.t.x, uLar.uTv.value.x = t; const sofa = aPe.senta && aPe.senta.fase !== "sai" && Math.hypot(aPe.x + 3.4, aPe.z - 3.4) < 1.5; if (tv.lendo && (Math.hypot(aPe.x + 3.4, aPe.z - .7) > 1.9 || varaOcupa())) tv.lendo = 0; mostraPrevisao(tv.lendo || sofa ? tv.L : null);
}
const tintaDe = (h, v) => { const c = tinta(h); return v.set(c[0], c[1], c[2]); };
function mostraPrevisao(L) { // o mesmo aviso da TV, para ler de perto ou sentado no sofá
	const d = $("previsao"), chave = L ? L.map((p, i) => (i ? relogio(p.hora) : "agora") + p.nome).join("|") : ""; if (chave === tv.cartao) return; tv.cartao = chave, d.classList.toggle("vista", !!L); if (!L) return;
	d.innerHTML = `<b>Previsão do tempo</b><ul>${L.slice(0, 5).map((p, i) => `<li style="background:linear-gradient(${FUNDO_TEMPO[p.nome].join()})"><em>${i ? relogio(p.hora) : "Agora"}</em><canvas width="76" height="76"></canvas><span>${NOME_CURTO[p.nome] || p.nome}</span></li>`).join("")}</ul>${L.length < 2 ? "<p>Sem mudança por enquanto.</p>" : ""}`; d.querySelectorAll("canvas").forEach((e, i) => icone(e.getContext("2d"), L[i].nome, 38, 38, .72));
}
const tvPerto = () => { if (!lar.dentro || lar.porao || aPe.ar || aPe.senta || rotina.A) return null; const d = Math.hypot(aPe.x + 3.4, aPe.z - .8); return d < 1.35 && !tv.lendo ? { tv: true, d, txt: "Ver a previsão" } : null; };

// ---------- prateleira das conchas: uma tábua para cada tipo, e um lugar novo a cada tanto achado
const FILAS = [["estrela", ["#e8876a", "#f1bf5b", "#d9694c", "#f2a08a"]], ["concha", ["#f3c9ae", "#e79a8a", "#f1d9a0", "#a9cfd2"]], ["buzio", ["#e9b98a", "#d98d69", "#f0cf9a", "#c9a0b0"]]], LUGARES = [1, 2, 3, 5, 8, 12];
function arrumaConchas() {
	const q = FILAS.map(([k_]) => LUGARES.filter((n_) => concha_(k_) >= n_).length), vela = tesouros.has(1), chave = q.join() + vela; if (lar.conchas?.chave === chave) return; lar.conchas?.m && (lar.conchas.m.removeFromParent(), lar.conchas.m.geometry.dispose()); lar.conchas = { chave, m: null }; if (!q.some(Boolean) && !vela) return;
	const m = massa(71), [x, y, z] = LAR.conchas; if (vela) m.em(x + .42, y + .965, z + .03, () => { m.torno([[.001, 0], [.1, 0], [.11, .012], [.07, .03], [.05, .045], [.001, .045]], TOM.madeiras[2], 16), m.em(0, .035, 0, () => conchaVela(m), { s: .72, rx: -.14 }); }); /* a que veio do baú da velaria, no alto */ FILAS.forEach(([k_, cores], j) => { for (let i = 0; i < q[j]; i++) m.em(x + (i - 2.5) * .235, y + (1 - j) * .4 + (k_ === "estrela" ? .145 : k_ === "concha" ? .07 : .03), z + (k_ === "buzio" ? .02 : -.03), () => ACHADOS[k_](m, cores[i % 4]), { s: k_ === "estrela" ? .5 : k_ === "concha" ? .62 : .78, ry: k_ === "buzio" ? .35 + i * .3 % .3 : i * .9 % .4 - .2, rx: k_ === "estrela" ? 1.25 : k_ === "concha" ? -1.2 : 0 }); });
	const g = lar.conchas.m = poe(m.geo(), peleLar, 2.15, lar.regiao.modelo); g.layers.enable(3), g.layers.enable(5);
}

// ---------- foto do maior peixe: tirada na hora em que ele mostra o peixe, com o lugar, a luz e o clima daquele momento
const foto = { pede: null, cam: new J.PerspectiveCamera(36, 1.73, .2, 4000), quadro: telaDe(512, 384), imagem: null, desenhada: "" };
const pRevela = passe(`void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) c+=texture2D(uDe,vU+(vec2(i%2,i/2)-.5)*uPx.xy*.5).rgb*.25; vec2 v=vU-.5; c*=1.-.55*dot(v,v); c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.06)*vec3(1.04,1.,.94); gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.); }`);
function anotaMaior(p) { // chamado a cada peixe guardado; diz se é o maior de todos
	if (mochila.maior && p.kg <= mochila.maior.kg) return false; mochila.maior = { nome: p.nome, kg: p.kg, raro: p.raro, dia: tempo.dia + 1, foto: null }, foto.pede = { t: 0, m: mochila.maior }, guardaFoto(null); return true;
}
// a primeira foto pede versões novas dos sombreadores: elas são preparadas sem travar enquanto a boia espera
function aqueceFoto() { foto.aquecida = true, foto.neg ??= alvo(1024, 592, { colorSpace: "srgb", minFilter: 1006, magFilter: 1006, samples: 4 }), foto.papel ??= alvo(512, 296, { depthBuffer: false }); motor.setRenderTarget(foto.neg), motor.compileAsync?.(cena, foto.cam), motor.setRenderTarget(null); }
function talvezFoto(dt) { // no fim do quadro de fora, com tudo já no lugar
	if (!foto.aquecida && (aPe.ligado ? vara.estado === "espera" : pescaria.e === "espera")) aqueceFoto(); const P = foto.pede; if (!P) return; P.t += dt; const V = vara, p = pescaria, pronto = aPe.ligado ? V.estado === "mostra" && V.t > .95 && V.peixe : p.e === "mostra" && p.t > .8 && p.peixe; if (pronto && pronto.cheio) foto.pede = null, tiraFoto(P.m, aPe.ligado ? V.peixe : p.peixe); else if (P.t > 5) foto.pede = null;
}
function tiraFoto(M, X) {
	const cb = cabecaDele(); cb.updateWorldMatrix(true, false), X.g.updateWorldMatrix(true, true); const H = V3().setFromMatrixPosition(cb.matrixWorld), C = foto.cam, peito = H.clone().add(V3(0, -.55, 0));
	// quanto maior o peixe, mais de longe. Ele sai no tamanho de verdade: na frente do pescador, ou ao lado quando é um gigante
	const L_ = metrosDe(M.nome, M.kg) * METRO, gigante = L_ > 2.6, raio_ = max(1.35, gigante ? L_ * .8 + 1 : L_ * .42 + .7), frente_ = V3(sin(aPe.giro), 0, cos(aPe.giro)), meio = peito.clone(), D = raio_ / Math.tan(C.fov * PI / 360) * 1.12; if (!aPe.ligado) frente_.set(...((f) => [f[0], 0, f[1]])(frente(bordo.g)));
	let bom = null, nota = -1e9; for (const s of [-1, 1]) for (const a of [.55, .8, 1.05, 1.3]) { const q = Math.atan2(frente_.x, frente_.z) + s * a, dx = sin(q), dz = cos(q); let livre = D; for (let d = .6; d < D; d += .4) { const u = meio.x + dx * d, v = meio.z + dz * d; if (alturaSolida(u, v) + .35 > meio.y + d * .1) { livre = d; break; } } const n_ = livre * 3 - abs(a - .85) - abs(volteia(q - (aPe.ligado ? aPe.az : cam.az))) * .3; if (n_ > nota) nota = n_, bom = [q, livre]; }
	const [q, d] = bom; C.position.set(meio.x + sin(q) * d, meio.y + d * .1, meio.z + cos(q) * d), C.position.y = max(C.position.y, altura(C.position.x, C.position.z) + .5), C.lookAt(meio), C.updateProjectionMatrix();
	// pose para a foto: ele olha para a câmera e o peixe fica de lado, bem à mostra
	const cab = aPe.gente.cabeca, W = cb.matrixWorld.elements, g_ = X.g, antes = [g_.position.clone(), g_.rotation.clone(), g_.scale.x, g_.visible], gira = cab.rotation.y; cab.rotation.y += limita(volteia(q - Math.atan2(W[8], W[10])) * .8, .75);
	{ const cx = sin(q), cz = cos(q), l = gigante ? L_ * .5 + .7 : 0; g_.visible = true, g_.scale.setScalar(L_ / X.comp), g_.rotation.set(X.bate ? .8 : .08, q - .16, .06), g_.position.set(H.x + cx * (gigante ? .2 : .75) + cz * l, H.y - (gigante ? .35 : .95), H.z + cz * (gigante ? .2 : .75) - cx * l), X.mexe(.6, .05); if (gigante) C.position.addScaledVector(V3(cz, 0, -cx), l * .5), C.updateMatrixWorld(); if (clarao) clarao.visible = false; }
	(aPe.ligado ? aPe.gente.raiz : barco.boat).updateWorldMatrix(true, true), X.g.updateWorldMatrix(true, true);
	if (!foto.neg) aqueceFoto(); const T_ = foto.neg, S = foto.papel; olhaDeFora(C, T_, .9 * suave(.25, .8, tempo.escuro)); cab.rotation.y = gira, g_.position.copy(antes[0]), g_.rotation.copy(antes[1]), g_.scale.setScalar(antes[2]), g_.visible = antes[3]; const ac = motor.autoClear; roda1(pRevela, T_.texture, S, 1024, 592); const px = new Uint8Array(512 * 296 * 4); motor.readRenderTargetPixels(S, 0, 0, 512, 296, px), motor.setRenderTarget(null), motor.autoClear = ac;
	const e = document.createElement("canvas"), c = e.getContext("2d"); e.width = 512, e.height = 296; const im = c.createImageData(512, 296); for (let y = 0; y < 296; y++) im.data.set(px.subarray((295 - y) * 2048, (296 - y) * 2048), y * 2048); c.putImageData(im, 0, 0); foto.imagem = e, M.foto = e.toDataURL("image/jpeg", .86), foto.desenhada = "", guardaFoto(M.foto); setTimeout(() => recado("Seu maior peixe! A foto foi para o quadro da casa"), ehTubarao(M.nome) ? 6400 : 3200);
}
function desenhaQuadro() {
	const M = mochila.maior, chave = M ? M.nome + M.kg + !!M.foto + !!foto.imagem : "vazio"; uLar.uQuadro.value = foto.quadro.x; if (chave === foto.desenhada) return; foto.desenhada = chave; const { c, x, l } = foto.quadro, a = 296;
	if (M?.foto && !foto.imagem) { const im = new Image(); im.onload = () => { if (mochila.maior === M) foto.imagem = im, desenhaQuadro(), redesenha = 3; }; im.src = M.foto; }
	c.fillStyle = "#f8efd9", c.fillRect(0, 0, l, a); if (M && foto.imagem) c.drawImage(foto.imagem, 16, 16, l - 32, a - 32); else { // sem foto ainda: um desenho a lápis no lugar
		c.save(), c.translate(l / 2, a / 2 - 4), c.scale(1.5, 1.5), c.lineWidth = 4, c.strokeStyle = M ? "#3f8fb0" : "#b9a88a", c.fillStyle = M ? "#9fd0d8" : "#efe2c4", M || c.setLineDash([9, 8]), c.beginPath(), c.moveTo(-58, 0), c.quadraticCurveTo(0, -62, 72, 0), c.quadraticCurveTo(0, 62, -58, 0), c.lineTo(-92, -30), c.lineTo(-84, 0), c.lineTo(-92, 30), c.closePath(), c.fill(), c.stroke(), c.setLineDash([]), c.fillStyle = "#4b4238", c.beginPath(), c.arc(44, -8, 5, 0, 7), M ? c.fill() : 0; if (!M) c.font = `400 46px ${LETRA}`, c.textAlign = "center", c.fillStyle = "#b9a88a", c.fillText("?", 2, 17); c.restore(); }
	const g = c.createLinearGradient(0, a, 0, 384); g.addColorStop(0, "#f7d98c"), g.addColorStop(.5, "#e2b352"), g.addColorStop(1, "#c9953a"), c.fillStyle = g, c.fillRect(0, a, l, 88), c.textAlign = "center", c.fillStyle = "#3d2a16"; if (M) cabeNo(c, M.nome, 470, 42, a + 41, l / 2), cabeNo(c, pesoTxt(M.kg) + (M.dia ? ` · dia ${M.dia}` : ""), 470, 33, a + 77, l / 2); else cabeNo(c, "Seu maior peixe", 470, 40, a + 40, l / 2), cabeNo(c, "vai aparecer aqui", 470, 32, a + 76, l / 2); x.needsUpdate = true;
}
document.fonts?.load(`20px Paytone`).then(() => { tv.pagina = -1, foto.desenhada = "", redesenha = 3; }, () => { }); // a letra do jogo pode chegar depois do primeiro desenho
function mexeCasaViva(t, seco) { mexeTv(t), seco && (uLar.uTv.value.y = t - 9), desenhaQuadro(); uLar.uPonteiros.value.set(roda(tempo.hora, 12) / 12 * 2 * PI, roda(tempo.hora, 1) * 2 * PI, 0); }
