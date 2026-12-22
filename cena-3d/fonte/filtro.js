// ======================================================== filtro por cima de tudo: brilho (bloom) e granulado
// A cena é desenhada na tela como sempre; aqui ela é copiada, os pontos de luz são espalhados e voltam somados.
// Quem brilha é escolhido em cada sombreador: a água e o sol marcam a própria luz no canal alfa (1 = sem brilho).
// Com os dois desligados nada disto roda e a imagem é a de antes.
const FORCAS = { nao: 0, suave: .62, forte: 1.15 };
const filtro = { passos: [], copia: null };
{
	// o mesmo granulado do jogo de hoje: quadradinho de 192 pontos claros e escuros, sorteado igual
	const L = 192, tl = document.createElement("canvas"), c = tl.getContext("2d"), r = J.sorteio(515); tl.width = tl.height = L;
	const d = c.createImageData(L, L);
	for (let i = 0; i < d.data.length; i += 4) { const t = r() + r() - 1; d.data[i] = 128 + t * 127, d.data[i + 3] = 255; }
	c.putImageData(d, 0, 0), filtro.areia = new J.Texture(tl), filtro.areia.wrapS = filtro.areia.wrapT = 1000, filtro.areia.minFilter = filtro.areia.magFilter = 1003, filtro.areia.generateMipmaps = false, filtro.areia.needsUpdate = true;
}
const semMovimento = matchMedia("(prefers-reduced-motion:reduce)");
// 1) separa a luz: o que a água e o sol marcaram e, no escuro, tudo que for claro (janelas, faróis, lampião, lua)
const pSepara = passe(`uniform float uNoite;
	vec3 luz(vec2 u){ vec4 t=texture2D(uDe,u); vec3 c=pow(t.rgb,vec3(2.2)); float l=dot(c,vec3(.3,.55,.15));
		return c*((1.-t.a)*2.6+smoothstep(mix(.8,.35,uNoite),1.1,l)*mix(.12,.55,uNoite)); }
	void main(){ gl_FragColor=vec4((luz(vU+uPx.xy*vec2(.5,.5))+luz(vU+uPx.xy*vec2(-.5,.5))+luz(vU+uPx.xy*vec2(.5,-.5))+luz(vU+uPx.xy*vec2(-.5,-.5)))*.25,1.); }`, { uNoite: U.uEscuro });
// 2) espalha: vai encolhendo e borrando, depois volta somando os tamanhos
const pDesce = passe(`void main(){ vec3 c=texture2D(uDe,vU).rgb*4.; for(int i=0;i<4;i++) c+=texture2D(uDe,vU+uPx.xy*vec2(i<2?-1.:1.,i==0||i==2?-1.:1.)).rgb; gl_FragColor=vec4(c/8.,1.); }`);
const pSobe = passe(`void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 s=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.); c+=texture2D(uDe,vU+uPx.xy*s*.5).rgb*2.+texture2D(uDe,vU+uPx.xy*(i==0?vec2(-1.,0.):i==1?vec2(1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.))).rgb; } gl_FragColor=vec4(c/12.*uPx.z,1.); }`, {}, { blending: 2, transparent: true });
// 3) junta tudo na tela
const pJunta = passe(`uniform sampler2D uLuzes,uAreia,uAr; uniform float uForca,uGrao,uTemAr; uniform vec3 uAnda;
	void main(){ vec3 c=pow(texture2D(uDe,vU).rgb,vec3(2.2)), b=texture2D(uLuzes,vU).rgb*uForca;
		if(uTemAr>.5) b+=texture2D(uAr,vU).rgb; c=c+b*(1.-.55*c); c=pow(clamp(c,0.,1.),vec3(1./2.2));
		// grão claro clareia e grão escuro escurece, bem de leve, como a película do jogo
		float g=(texture2D(uAreia,(floor(gl_FragCoord.xy/uAnda.z)+uAnda.xy+.5)/192.).r-.5)*2.; c=mix(c,vec3(step(0.,g)),abs(g)*uGrao);
		gl_FragColor=vec4(c,1.); }`, { uAr: { value: null }, uTemAr: { value: 0 }, uLuzes: { value: null }, uAreia: { value: filtro.areia }, uForca: { value: 0 }, uGrao: { value: 0 }, uAnda: { value: V3() } });

function medeFiltro(l, a) {
	filtro.copia?.dispose(), filtro.passos.forEach((p) => p.dispose()), filtro.passos = [];
	const c = filtro.copia = new J.Texture({ width: l, height: a }); c.isFramebufferTexture = true, c.generateMipmaps = false, c.minFilter = c.magFilter = 1006, c.needsUpdate = true;
	for (let i = 0; i < 6; i++) l = max(2, l >> 1), a = max(2, a >> 1), filtro.passos.push(new J.WebGLRenderTarget(l, a, { type: 1016, depthBuffer: false, generateMipmaps: false }));
}
function passaFiltro(t) {
	const forca = FORCAS[Q.brilho], P = filtro.passos, l = floor(larg), a = floor(alt);
	if (!forca && Q.grao === "nao" && !apoio.vol) return;
	motor.copyFramebufferToTexture(filtro.copia), motor.autoClear = false; const ar = iluminaAr(filtro.copia); pJunta.uniforms.uAr.value = ar, pJunta.uniforms.uTemAr.value = ar ? 1 : 0;
	if (forca) {
		roda1(pSepara, filtro.copia, P[0], l, a);
		for (let i = 1; i < P.length; i++) roda1(pDesce, P[i - 1].texture, P[i], P[i - 1].width, P[i - 1].height);
		pSobe.uniforms.uPx.value.z = .8;
		for (let i = P.length - 1; i > 0; i--) roda1(pSobe, P[i].texture, P[i - 1], P[i].width, P[i].height);
	}
	const q = floor((semMovimento.matches ? 0 : t) * 14), u = pJunta.uniforms;
	u.uLuzes.value = P[0].texture, u.uForca.value = forca * .3, u.uGrao.value = Q.grao === "sim" ? filtro.forcaGrao : 0, u.uAnda.value.set(q * 137 % 192, q * 79 % 192, motor.getPixelRatio());
	roda1(pJunta, filtro.copia, null, l, a), motor.autoClear = true;
}
filtro.forcaGrao = pedido.has("graos") ? +pedido.get("graos") : .06; // no jogo de hoje é 15/255
