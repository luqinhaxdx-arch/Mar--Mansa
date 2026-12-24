// ======================================================== luz: sombras suaves, sombra nos cantos (oclusão) e raios de luz
// Três desenhos de apoio, cada um só quando ligado:
//   1. mapa de sombra das ilhas (a luz delas é fixa, então só é refeito quando algo muda de lugar)
//   2. profundidade: a distância e a direção de cada superfície sólida, em meia resolução
//   3. a partir dela: oclusão (escurece encontros e frestas) e luz volumétrica (raios de sol, névoa iluminada)
const uEspelho = U.uEspelho;
// ---------- funções que os sombreadores usam
const GLSL_SOMBRA = `
uniform sampler2D uSombra,uSombraIlha,uAO; uniform mat4 uMSombra,uMIlha; uniform vec3 uTela; uniform float uEspelho,uTamSombra,uSuave,uSombraOn,uOclusao;
float granulo(){ return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); }
// sombra das ilhas: o mapa guarda a distância e o quadrado dela, então pode ser borrado; quanto mais longe quem faz sombra, mais macia
float cheb(vec2 m,float z){ float d=z-m.x; if(d<=0.) return 1.; float v=max(m.y-m.x*m.x,1.5e-6); return smoothstep(.22,1.,v/(v+d*d)); }
float sombraIlha(vec3 p){
	if(uSombraOn<.5) return 1.; vec3 s=(uMIlha*vec4(p,1.)).xyz; vec2 b=abs(s.xy-.5); float borda=smoothstep(.5,.44,max(b.x,b.y)); if(borda<=0.||s.z>1.) return 1.; float z=s.z-.0012, L=.6, o;
	if(uSuave>.5){ float m=textureLod(uSombraIlha,s.xy,4.).x; L=1.+2.6*clamp((z-m)*9.,0.,1.); }
	vec2 t=exp2(L)*.55/vec2(textureSize(uSombraIlha,0));
	o=uSuave>.5?(cheb(textureLod(uSombraIlha,s.xy+t,L).xy,z)+cheb(textureLod(uSombraIlha,s.xy-t,L).xy,z)+cheb(textureLod(uSombraIlha,s.xy+vec2(t.x,-t.y),L).xy,z)+cheb(textureLod(uSombraIlha,s.xy+vec2(-t.x,t.y),L).xy,z))*.25:cheb(textureLod(uSombraIlha,s.xy,L).xy,z);
	return mix(1.,o,borda); }
// sombra do barco: perto da câmera, com a borda abrindo conforme a distância de quem tapa a luz
float sombraBarco(vec3 s,float folga){
	if(any(greaterThan(abs(s.xy-.5),vec2(.497)))) return 1.; float tx=1./uTamSombra, o=0.;
	if(uSuave<.5){ for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) o+=step(textureLod(uSombra,s.xy+vec2(i,j)*tx,0.).r+folga,s.z); return 1.-o/9.; }
	float b=0., n=0.; for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++){ float z=textureLod(uSombra,s.xy+vec2(i,j)*tx*6.,0.).r; if(z+folga<s.z) b+=z,n+=1.; }
	if(n<.5) return 1.; float r=clamp((s.z-b/n)*230.,1.4,15.)*tx, g=granulo()*6.2832;
	for(int i=0;i<20;i++){ float a=float(i)*2.39996+g; o+=step(textureLod(uSombra,s.xy+vec2(cos(a),sin(a))*r*sqrt((float(i)+.5)/20.),0.).r+folga,s.z); }
	return 1.-o/20.; }
float oclusao(){ return uEspelho<0.||uPasso>.5?1.:mix(1.,texture2D(uAO,gl_FragCoord.xy/uTela.xy).r,uOclusao); }
// nos desenhos de apoio o sombreador só responde onde está e para que lado olha
#define APOIO(N,P) if(uPasso>.5){ gl_FragColor=uPasso<1.5?vec4(gl_FragCoord.z,gl_FragCoord.z*gl_FragCoord.z,0.,1.):vec4(N,-(viewMatrix*vec4(P,1.)).z); return; }
`;

// ---------- 1. mapa de sombra das ilhas
const RAIO_SOMBRA = 390, camIlha = new J.OrthographicCamera(-RAIO_SOMBRA, RAIO_SOMBRA, 345, -345, 60, 1000);
const apoio = { ilha: null, prof: null, ao: null, ao2: null, vol: null, sujo: true, S: -1, l: 0, a: 0 };
const VIES = new J.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
camIlha.layers.set(3), camIlha.position.copy(U.uLuz.value).multiplyScalar(530), camIlha.lookAt(0, 0, 0), camIlha.updateMatrixWorld();
U.uMIlha.value.multiplyMatrices(camIlha.projectionMatrix, camIlha.matrixWorldInverse).premultiply(VIES);
function sombreiaIlhas() {
	if (Q.sombras === "nao" && Q.volume === "nao") return;
	const T = ultra() ? 3072 : 2048;
	if (apoio.ilha?.width !== T) apoio.ilha?.dispose(), apoio.ilha = new J.WebGLRenderTarget(T, T, { type: 1015, format: 1030, minFilter: 1008, magFilter: 1006, generateMipmaps: true }), U.uSombraIlha.value = apoio.ilha.texture, apoio.sujo = true;
	if (!apoio.sujo && apoio.S === viagem.S && apoio.L === viagem.L) return;
	apoio.S = viagem.S, apoio.L = viagem.L, apoio.sujo = false, U.uPasso.value = 1, U.uSombraIlha.value = null;
	motor.setClearColor(0xffffff, 1), motor.setRenderTarget(apoio.ilha), motor.clear(), motor.render(cena, camIlha), U.uPasso.value = 0, U.uSombraIlha.value = apoio.ilha.texture;
}

// ---------- 2. profundidade
const matProf = material(`varying vec3 vN,vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`,
	`varying vec3 vN,vP; void main(){ vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N; gl_FragColor=vec4(N,-(viewMatrix*vec4(vP,1.)).z); }`, { transparent: false, blending: 0 });
function medeApoio(l, a) {
	for (const k of ["prof", "ao", "ao2", "vol"]) apoio[k]?.dispose(), apoio[k] = null;
	apoio.l = l, apoio.a = a; const m = [max(2, l >> 1), max(2, a >> 1)], q = ultra() ? [max(2, l >> 1), max(2, a >> 1)] : [max(2, l >> 2), max(2, a >> 2)];
	if (usaProfundidade()) apoio.prof = alvo(...m, { type: 1016, minFilter: 1003, magFilter: 1003 }), U.uProf.value = apoio.prof.texture;
	if (Q.oclusao === "sim") apoio.ao = alvo(...m, { depthBuffer: false }), apoio.ao2 = alvo(...m, { depthBuffer: false }), U.uAO.value = apoio.ao2.texture;
	if (Q.volume === "sim") apoio.vol = alvo(...q, { type: 1016, depthBuffer: false }), apoio.vol2 = alvo(...q, { type: 1016, depthBuffer: false });
}
const pOclusao = passe(`uniform vec3 uLente; uniform mat4 uVista;
	vec3 lugar(vec2 u,float z){ return vec3((u*2.-1.)*uLente.xy*z,-z); }
	void main(){ vec4 q=texture2D(uDe,vU); if(q.w<.1){ gl_FragColor=vec4(1.); return; }
		vec3 P=lugar(vU,q.w), N=normalize(mat3(uVista)*q.xyz); float R=clamp(q.w*.016,.32,5.), rt=R/(q.w*uLente.y*2.), g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), o=0.;
		for(int i=0;i<16;i++){ float f=(float(i)+g)/16., a=float(i)*2.39996+g*6.2832; vec2 u=vU+vec2(cos(a)*uLente.y/uLente.x,sin(a))*rt*f; float z=textureLod(uDe,u,0.).w; if(z<.1) continue;
			vec3 v=lugar(u,z)-P; float d2=dot(v,v); o+=max(0.,dot(v,N)-.012*R-.0012*q.w)/(d2+.02*R*R)*R*pow(max(0.,1.-d2/(R*R*1.7)),2.); }
		gl_FragColor=vec4(pow(clamp(1.-o*.19,0.,1.),1.35)); }`, { uLente: { value: V3() }, uVista: { value: new J.Matrix4() } });
const pAlisa = passe(`uniform sampler2D uZ; void main(){ float z=textureLod(uZ,vU,0.).w, s=0., p=0.; for(int i=0;i<4;i++) for(int j=0;j<4;j++){ vec2 u=vU+(vec2(i,j)-1.5)*uPx.xy; float q=1./(.02+abs(textureLod(uZ,u,0.).w-z)/max(z,.1)*12.); s+=texture2D(uDe,u).r*q,p+=q; } gl_FragColor=vec4(s/p); }`, { uZ: { value: null } });

// ---------- 3. luz volumétrica: anda ao longo do olhar somando a luz espalhada na névoa, com a sombra das ilhas,
// e puxa raios do sol (ou da lua) para fora de tudo que passa na frente dele
const pVolume = new J.ShaderMaterial({
	uniforms: { ...U, uDe: { value: null }, uPx: { value: V3() }, uLente: { value: V3() }, uSolTela: { value: V3() }, uRaios: { value: V3() }, uMundo: { value: new J.Matrix4() } }, depthTest: false, depthWrite: false, blending: 0,
	vertexShader: "varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }", fragmentShader: GLSL_BASE + GLSL_SOMBRA + `
	varying vec2 vU; uniform sampler2D uDe,uProf; uniform vec3 uLente,uSolTela,uRaios,uCorAstro,uAstro; uniform mat4 uMundo;
	void main(){ float g=granulo(), pf=textureLod(uProf,vU,0.).w; vec3 D=mat3(uMundo)*vec3((vU*2.-1.)*uLente.xy,-1.); float fl=length(D); D/=fl;
		float ate=pf>.1?pf*fl:D.y<-.0005?uCam.y/-D.y:900.; ate=min(ate,900.); vec3 luz=vec3(0.);
		// névoa iluminada: baixa sobre a água, em bancos que andam; passos curtos perto e longos longe
		float fase=.35+1.6*pow(max(0.,dot(D,uAstro)),14.)+.5*pow(max(0.,dot(D,uAstro)),3.), noite=mix(1.,.3,uHora.x), dens=(.0002+.00012*uNevoa+.0005*uHora.y)*(1.-uHora.z*.75), ant=6., soma=0., lamp=0.;
		const int N=PASSOS_N; for(int i=0;i<N;i++){ float f=(float(i)+g)/float(N), d=6.+ate*f*f, dl=2.*ate*f/float(N); if(d>ate) break; vec3 p=uCam+D*d; vec2 q=p.xz+uVi.xz;
			float b=ruido(q*.011+uT*.02)*.65+ruido(q*.034-uT*.03+p.y*.05)*.35; soma+=exp(-max(p.y,0.)/(9.+26.*uNevoa))*smoothstep(.28,.75,b)*dl*mix(.25,1.,sombraIlha(p)); }
		// o lampião acende a névoa em volta dele (conta exata ao longo do olhar)
		vec3 o=uLamp-uCam; float bb=dot(o,D), h=sqrt(max(.04,dot(o,o)-bb*bb)); lamp=(atan((ate-bb)/h)+atan(bb/h))/h*uForcaLamp*(.02+.03*uNevoa);
		luz+=uCorAstro*soma*dens*fase*noite+${hex("#ffb055")}*lamp;
		// raios
		if(uSolTela.z>0.){ vec2 v=uSolTela.xy-vU; float r=0., as=uLente.x/uLente.y, ang=atan(v.y,v.x*as); const int M=PASSOS_M;
			for(int i=0;i<M;i++){ float f=(float(i)+g)/float(M); vec2 u=vU+v*f; vec2 e=(uSolTela.xy-u)*vec2(as,1.); float s=step(textureLod(uProf,u,0.).w,.1); vec3 c=textureLod(uDe,u,0.).rgb; r+=s*exp(-dot(e,e)*26.)*smoothstep(.45,1.,dot(c,vec3(.4,.4,.2)))*(.25+.75*f); }
			float leque=.22+.78*smoothstep(.3,.75,ruido(vec2(ang*9.,uT*.09))*.6+ruido(vec2(ang*23.+4.,-uT*.13))*.4), dist=length(v*vec2(as,1.));
			luz+=uRaios*r/float(M)*leque*uSolTela.z*exp(-dist*1.9)*smoothstep(.02,.16,dist)*(pf>.1?.4:1.); }
		gl_FragColor=vec4(luz,1.); }`
});
{ const f = pVolume.fragmentShader, [n, m] = nivelInicial === "ultra" ? [30, 40] : [14, 24]; pVolume.fragmentShader = f.replace("PASSOS_N", n).replace("PASSOS_M", m); }
const pMacia = passe(`void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) for(int j=0;j<4;j++) c+=texture2D(uDe,vU+(vec2(i,j)-1.5)*uPx.xy*1.25).rgb; gl_FragColor=vec4(c/16.,1.); }`);
const lente = V3(), solTela = V3();
function preparaApoio(C = cena) { // antes da imagem; C = o cenário que vai aparecer
	C === cena && sombreiaIlhas(); if (!apoio.prof) return;
	const h = Math.tan(camera.fov * PI / 360); lente.set(h * camera.aspect, h, 0);
	motor.setClearColor(0, 0), motor.setRenderTarget(apoio.prof), motor.clear(), U.uPasso.value = 2, camera.layers.set(3), motor.render(C, camera), U.uPasso.value = 0;
	C.overrideMaterial = matProf, camera.layers.set(1), motor.autoClear = false, motor.render(C, camera), motor.autoClear = true, C.overrideMaterial = null;
	if (!apoio.ao) return;
	const m = apoio.prof; pOclusao.uniforms.uLente.value.copy(lente), pOclusao.uniforms.uVista.value.copy(camera.matrixWorldInverse), roda1(pOclusao, m.texture, apoio.ao, m.width, m.height);
	pAlisa.uniforms.uZ.value = m.texture, roda1(pAlisa, apoio.ao.texture, apoio.ao2, m.width, m.height);
}
function iluminaAr(copia) { // depois da imagem, dentro do filtro
	if (!apoio.vol || !apoio.prof || lar.dentro) return null;
	const u = pVolume.uniforms; u.uLente.value.copy(lente), u.uMundo.value.copy(camera.matrixWorld);
	const v = solTela.copy(U.uAstro.value).multiplyScalar(1000).add(camera.position), frente = v.clone().sub(camera.position).dot(camera.getWorldDirection(new J.Vector3())) > 0; v.project(camera);
	const x = v.x * .5 + .5, y = v.y * .5 + .5, fora = max(0, -x, x - 1, -y, y - 1);
	u.uSolTela.value.set(x, y, frente ? (1 - suave(0, .35, fora)) * (1 - tempo.temporal * .95) * (1 - tempo.nevoa * .7) : 0);
	u.uRaios.value.copy(U.uCorAstro.value).multiplyScalar(entre(.62, .5, tempo.noite) * (1 + .5 * tempo.entardecer));
	roda1(pVolume, copia, apoio.vol, apoio.vol.width, apoio.vol.height), roda1(pMacia, apoio.vol.texture, apoio.vol2, apoio.vol.width, apoio.vol.height);
	return apoio.vol2.texture;
}
