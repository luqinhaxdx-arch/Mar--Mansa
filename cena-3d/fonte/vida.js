// ======================================================== gaivotas, chuva e respingos (tudo mexido na placa de vídeo)
{ // gaivotas: cada uma dá voltas largas no céu, batendo e planando
	const p = [], a = [], b = [], c = [], id = [], r = J.sorteio(58);
	for (let i = 0; i < 26; i++) {
		const v = p.length / 3, bando = i < 15, esc = .8 + r() * .5, claro = i % 3 === 1 ? 1 : 0, orb = [bando ? 40 + r() * 55 : 90 + r() * 90, 13 + r() * 17, (r() < .5 ? -1 : 1) * (.05 + r() * .05), r() * 6.28], meio = [(r() - .5) * 60, bando ? -75 - r() * 40 : r() * 120 - 60, r() * 9];
		// corpo, cauda e asas de duas partes (x = frente, z = lado; w = quanto a ponta sobe)
		for (const [x, y, z, w] of [[.55, 0, 0, 0], [-.2, .09, 0, 0], [-.2, -.07, 0, 0], [-.75, .02, .16, 0], [-.75, .02, -.16, 0], [.2, .03, .05, 0], [-.18, .03, .05, 0], [.24, .03, .75, .45], [-.1, .03, .8, .45], [-.12, .03, 1.75, 1], [.2, .03, -.05, 0], [-.18, .03, -.05, 0], [.24, .03, -.75, .45], [-.1, .03, -.8, .45], [-.12, .03, -1.75, 1]]) p.push(x * esc, y * esc, z * esc), a.push(...orb), b.push(...meio), c.push(w * esc, claro);
		for (const k of [[0, 1, 3], [0, 1, 4], [0, 2, 3], [0, 2, 4], [5, 6, 7], [6, 8, 7], [7, 8, 9], [10, 11, 12], [11, 13, 12], [12, 13, 14]]) id.push(...k.map((q) => q + v));
	}
	poe(geometria(p, id, { aVoo: [a, 4], aMeio: [b, 3], aAsa: [c, 2] }), material(`attribute vec4 aVoo; attribute vec3 aMeio; attribute vec2 aAsa; varying float vC,vD;
		void main(){ float f=aVoo.w+uT*aVoo.z, s=sign(aVoo.z), pl=smoothstep(-.2,.5,sin(uT*.6+aMeio.z)), bat=sin(uT*7.5+aMeio.z*3.)*pl+.35*(1.-pl);
		 vec3 q=position; q.y+=aAsa.x*bat*.62; q.z*=1.-.12*abs(bat)*step(.3,aAsa.x); float in1=.35*s; q=vec3(q.x,q.y*cos(in1)+q.z*sin(in1),q.z*cos(in1)-q.y*sin(in1));
		 vec2 d=vec2(-sin(f),cos(f))*s; vec3 c=vec3(cos(f)*aVoo.x+aMeio.x,aVoo.y+2.*sin(uT*.31+aMeio.z),sin(f)*aVoo.x*.8+aMeio.y);
		 vec3 w=c+vec3(d.x*q.x-d.y*q.z,q.y,d.y*q.x+d.x*q.z); vC=aAsa.y; vD=length(w-uCam); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
		`varying float vC,vD; void main(){ vec3 c=mix(${hex("#1c5361")},${hex("#fff9df")},vC); c=mix(c,${hex("#0d2442")},uEscuro*.8); gl_FragColor=vec4(nevoa(c,vD,15.),(1.-uHora.x*.95)*(1.-uHora.z)*smoothstep(8.,16.,vD));${FIM}}`, { depthWrite: false }), 4.2);
}
{ // chuva: riscos inclinados que acompanham a câmera
	const p = [], a = [], id = [], r = J.sorteio(12);
	for (let i = 0; i < 3000; i++) { const s = [r(), r(), r(), i < 1500 ? 0 : 1], v = i * 4; // a segunda metade só aparece a pé, mais perto dele
		 for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) p.push(x, y, r()), a.push(...s); id.push(v, v + 1, v + 2, v, v + 2, v + 3); }
	const m = poe(geometria(p, id, { aGota: [a, 4] }), material(`attribute vec4 aGota; uniform float uAPe; varying float vA; ${GLSL_TETO} void main(){
		vec3 cx=mix(vec3(46.,26.,46.),vec3(20.,15.,20.),aGota.w), v=vec3(${VENTO_CHUVA.map((x) => x.toFixed(1)).join()}), q=aGota.xyz*cx+v*uT*(.85+.3*aGota.x)-uCam-uVi*vec3(1.,0.,1.); q=mod(q,cx)-cx*.5+uCam; q.y+=6.-3.*aGota.w; float L=.55+.6*aGota.z;
		vec3 d=normalize(v), pt=q-d*L*position.y, l=normalize(cross(d,uCam-q)); float dist=length(uCam-q); pt+=l*position.x*(.006+dist*.00062);
		vA=(1.-position.y*.8)*smoothstep(2.-aGota.w,7.-3.5*aGota.w,dist)*step(max(altura(q.xz),max(tetoFixo(q),tetoVivo(q))),q.y)*mix(1.,uAPe,aGota.w); gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.); }`,
		`varying float vA; void main(){ gl_FragColor=vec4(${hex("#d3f5ff")},vA*.5*uChuva);${FIM}}`, { depthWrite: false }), 7);
	m.onBeforeRender = () => { }; var chuva = m;
}
{ // respingos da proa enquanto navega
	const p = [], a = [], id = [], r = J.sorteio(91);
	for (let i = 0; i < 170; i++) { const s = [r(), r(), i % 2 ? 1 : -1, r()], v = i * 4; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(x, y, 0), a.push(...s); id.push(v, v + 1, v + 2, v, v + 2, v + 3); }
	var respingo = poe(geometria(p, id, { aGota: [a, 4] }), material(`attribute vec4 aGota; uniform vec3 uBarco,uCasco; varying vec2 vU; varying float vA; void main(){
		float f=fract(uT*(1.1+.5*aGota.y)+aGota.x*7.), g=aGota.w; vec3 q=vec3(uCasco.x+uCasco.y*(.93-.5*aGota.y*aGota.y)-f*(2.5+3.*g)*uVel,0.,aGota.z*(uCasco.z*(.12+.85*aGota.y)+f*(.5+1.5*g)));
		q.y=.05+uVel*(2.1*f*(.35+.65*g)*(1.-aGota.y*.6)-2.3*f*f*(.4+.6*g)); float c=cos(uBarco.z), s=sin(uBarco.z); vec3 w=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x); w.y+=altura(w.xz);
		vec4 e=viewMatrix*vec4(w,1.); e.xy+=position.xy*(.05+.13*g*(1.-f*.5)); vU=position.xy; vA=uVel*(1.-f)*.85; gl_Position=projectionMatrix*e; }`,
		`varying vec2 vU; varying float vA; void main(){ float d=length(vU); if(d>1.) discard; gl_FragColor=vec4(mix(${hex("#f2fff7")},${hex("#8fb9cf")},uEscuro),vA*smoothstep(1.,.55,d));${FIM}}`, { depthWrite: false }), 6.5);
}
