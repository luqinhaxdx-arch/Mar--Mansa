// ======================================================== coelho: do tamanho do gatinho, em três cores
const COELHO = (() => {
	const O = { quadril: [null, [0, .195, -.09]], peito: ["quadril", [0, .205, .005]], pescoco: ["peito", [0, .225, .08]], cabeca: ["pescoco", [0, .272, .115]], nariz: ["cabeca", [0, .272, .215]], rabo: ["quadril", [0, .225, -.17]] };
	for (const [l, s] of [["E", 1], ["D", -1]]) Object.assign(O, {
		["orelha" + l]: ["cabeca", [s * .034, .362, .118]], ["ponta" + l]: ["orelha" + l, [s * .049, .448, .104]],
		["braco" + l]: ["peito", [s * .04, .17, .075]], ["antebraco" + l]: ["braco" + l, [s * .043, .1, .07]], ["mao" + l]: ["antebraco" + l, [s * .043, .034, .088]],
		["coxa" + l]: ["quadril", [s * .05, .19, -.1]], ["canela" + l]: ["coxa" + l, [s * .074, .118, -.042]], ["pe" + l]: ["canela" + l, [s * .066, .034, -.152]]
	});
	const [F, cone, ovo] = formasDe();
	ovo("quadril", [0, .196, -.088], [.088, .092, .102], .05), cone("quadril", [0, .198, -.09], [0, .2, -.03], .082, .08, .05), cone("peito", [0, .2, -.01], [0, .203, .05], .08, .07, .05), ovo("peito", [0, .185, .085], [.056, .066, .046], .04), cone("pescoco", [0, .215, .07], [0, .27, .118], .06, .054, .045);
	ovo("cabeca", [0, .302, .15], [.079, .074, .09], .03), ovo("cabeca", [0, .328, .15], [.057, .052, .066], .035); for (const s of [-1, 1]) ovo("cabeca", [s * .038, .275, .172], [.046, .043, .05], .03), ovo("nariz", [s * .0135, .274, .228], [.022, .02, .021], .018); ovo("nariz", [0, .282, .222], [.028, .026, .03], .025), ovo("cabeca", [0, .258, .208], [.02, .013, .02], .014);
	const orelha = (s) => (x, y, z) => { // pá comprida, mais larga no meio, com a concha virada para a frente e para fora
		const px = x * s - .034, py = y - .352, pz = z - .12, g = .5, t = .17, u0 = px * cos(t) - py * sin(t), v0 = px * sin(t) + py * cos(t), in_ = .16, v = v0 * cos(in_) - pz * sin(in_), w0 = v0 * sin(in_) + pz * cos(in_), u = u0 * cos(g) - w0 * sin(g), w = u0 * sin(g) + w0 * cos(g), H = .2, e = max(0, min(1, v / H)), larg = .0135 + .0175 * sin(PI * min(1, .1 + e * .93)) ** .8;
		const lado = Math.hypot(u, v - max(0, min(H - .018, v))) - larg, curva = w + 5 * u * u - .003, gross = .0085 + .005 * (1 - e), a = lado + .007, b = abs(curva) - gross + .007, d = Math.hypot(max(0, a), max(0, b)) + min(0, max(a, b)) - .007, oco = Math.hypot(u / (larg * .66), (v - .1) / .078, (curva - gross - .002) / .009) - 1; return -juntaMacio(-d, oco * .008, .005);
	};
	for (const [l, s] of [["E", 1], ["D", -1]]) {
		F.push(["orelha" + l, (x, y, z) => max(orelha(s)(x, y, z), (y - .49) * .8), [], .014], ["ponta" + l, (x, y, z) => max(orelha(s)(x, y, z), (.42 - y) * .8), [], .001]);
		cone("braco" + l, [s * .038, .172, .078], [s * .043, .105, .071], .038, .025, .03), cone("antebraco" + l, [s * .043, .1, .071], [s * .043, .038, .087], .0245, .02, .02), ovo("mao" + l, [s * .043, .018, .104], [.0225, .0185, .031], .016); for (const d of [-1, 0, 1]) ovo("mao" + l, [s * .043 + d * .0135, .014, .128 - abs(d) * .005], [.0095, .012, .011], .005);
		cone("coxa" + l, [s * .044, .19, -.1], [s * .068, .13, -.052], .068, .044, .035), cone("canela" + l, [s * .073, .118, -.046], [s * .066, .044, -.146], .034, .021, .025), cone("pe" + l, [s * .066, .024, -.146], [s * .066, .0185, -.05], .022, .0225, .018); for (const d of [-1, 0, 1]) ovo("pe" + l, [s * .066 + d * .014, .015, -.029 - abs(d) * .006], [.0105, .0135, .014], .006);
	}
	ovo("rabo", [0, .236, -.196], [.038, .042, .035], .012);
	const [nomes, formas] = comNomes(O, F);
	return { nome: "coelho", ossos: O, nomes, formas, casa: .0122, marca: (o) => [o === "rabo" ? 1 : 0, 0], raio: .75, caixa: [-.17, -.012, -.27, .34, .6, .56], alcance: (o) => /quadril|peito/.test(o) ? .05 : /pescoco|cabeca/.test(o) ? .042 : /ponta/.test(o) ? .03 : /orelha|nariz|rabo/.test(o) ? .016 : /braco|coxa/.test(o) ? .032 : .02,
		// uManto: claro, cor, escuro, barriga. uOlho: x fecha, y tipo da pelagem (0 lisa, 1 malhada)
		pintura: `
vec3 pinta(vec3 r,vec3 n,vec3 t){ float ax=abs(r.x), fio=(ruido(vec2(r.z*95.+r.x*30.,r.y*34.+r.x*60.))-.5)*.6+(ruido(vec2(r.z*210.+r.y*50.,r.x*180.+r.y*70.))-.5)*.4, onda=(ruido(vec2(r.z*22.+r.x*9.,r.y*22.-r.x*13.))-.5)*1.2;
 vec3 c=mix(uManto[1],uManto[0],clamp(.42-n.y*.4+fio*.4,0.,1.)); float al=smoothstep(.2,.3,r.y+onda*.02)*step(r.z,.1); c=mix(c,uManto[2],al*.28*(1.-uOlho.y)); bool or=r.y>.372&&r.y>.3+ax*.6;
 float px=ax-.034, py=r.y-.352, v=px*.168+py*.986, u0=px*.986-py*.169;
 if(uOlho.y>.5){ float m=max(mancha_(vec3(ax,r.yz),vec3(.062,.318,.17),vec3(.036,.04,.045)),mancha_(r,vec3(.05,.27,-.02),vec3(.062,.05,.07))); m=max(m,mancha_(r,vec3(-.05,.25,-.12),vec3(.06,.055,.055))); m=max(m,mancha_(r,vec3(-.03,.29,.03),vec3(.03,.03,.03))); m=or?1.:m; if(t.y>.5) m=1.; c=mix(c,mix(uManto[2],uManto[1],.12+.5*fio),smoothstep(-.1,.16,m*2.+onda*.55+fio*.3)); }
 float b=-1.; if(!or){ b=max(b,min((.15-r.y+onda*.012-ax*.18)*30.,(.125-abs(r.z+.02))*26.)); b=max(b,mancha_(r,vec3(0.,.17,.13),vec3(.045,.075,.06))*2.6); b=max(b,mancha_(r,vec3(0.,.262,.225),vec3(.04,.031,.052))*3.2); b=max(b,mancha_(vec3(ax,r.yz),vec3(.068,.316,.17),vec3(.024,.0385,.036))*2.6*(1.-uOlho.y)); b=max(b,(.044+onda*.008-r.y)*46.); b=max(b,mancha_(r,vec3(0.,.19,-.19),vec3(.045,.04,.035))*2.); }
 if(t.y>.5) b=max(b,(.243+onda*.01-r.y)*55.);
 c=mix(c,uManto[3]*(1.+fio*.06),smoothstep(-.35,.45,b+fio*.22)*.96);
 if(or){ float co=smoothstep(.95,.55,length(vec2(u0/.021,(v-.1)/.082)))*smoothstep(.1,.5,n.z); c=mix(c,uManto[2],smoothstep(.155,.195,v+fio*.01)*.8*(1.-uOlho.y)); c=mix(c,${hex("#eda59a")},co*.85); }
 return c*(1.+fio*.1); }
vec3 olhoDele(vec2 u,out float lustro){ float q=length(u), pal=u.y-(1.15-2.15*uOlho.x)-.12*(1.-u.x*u.x); vec3 c=mix(${hex("#2a1712")},${hex("#7a4526")},smoothstep(.3,-.9,u.y)*smoothstep(1.,.45,q)); c=mix(c,${hex("#120a0a")},smoothstep(.62,.5,length(u*vec2(1.,.95)))); c=mix(c,${hex("#1c100e")},smoothstep(.78,.9,q));
 float br=max(smoothstep(.25,.2,length(u-vec2(-.25,.36))),smoothstep(.13,.09,length(u-vec2(.28,-.3)))*.8); c=mix(c,vec3(1.),br); float fe=smoothstep(-.04,.04,pal); c=mix(c,${hex("#2a1712")},smoothstep(-.2,-.08,pal)); vec3 pe=mix(uManto[1],uManto[0],.5); float cv=abs(u.y+.3-.4*u.x*u.x)-.08; pe=mix(pe,${hex("#3a231d")},smoothstep(.03,-.03,cv)*smoothstep(.92,.8,abs(u.x))*smoothstep(.75,.95,uOlho.x)); lustro=1.-fe; return mix(c,pe,fe); }`,
		miudos({ massa: poeM_, olho }) {
			for (const s of [-1, 1]) olho([s * .012, .306, .15], [s * .86, .1, .5], .0215, .0245, .0105, .003, .18, "cabeca", s);
			const E = COELHO, frente = (x, y) => pelePara(E, [x, y, .19], [0, 0, 1])[2], m = massa(41), ny = .2885, nz = frente(0, ny); m.em(0, ny, nz - .001, () => m.bola(.0105, .0072, .0065, "#e58f8a", { n: 8, q: 0, onde: (d) => d[1] < 0 ? 1 - .35 * abs(d[0]) : 1.05 }));
			m.tubo([[0, ny - .006], [0, ny - .012], [0, ny - .018]].map(([x, y]) => [x, y, frente(x, y) + .0004]), () => .0011, "#4a2c26", 5, { q: 0 }); for (const s of [-1, 1]) m.tubo(Array.from({ length: 7 }, (_, i) => { const u = i / 6, x = s * .015 * u, y = ny - .018 - .0045 * sin(u * PI * .8); return [x, y, frente(x, y) + .0004]; }), () => .001, "#4a2c26", 5, { q: 0 });
			for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const y = .28 - i * .007, x = s * .024, z = frente(x, y) - .002, c = [.07, .076, .064][i], a = [.12, -.04, -.22][i]; m.tubo(Array.from({ length: 6 }, (_, j) => { const u = j / 5; return [x + s * c * u, y + c * (a * u - .2 * u * u), z - .03 * u * u + .006 * u]; }), (t) => .0011 * (1 - .8 * t), "#fffaf0", 4, { q: 0 }); } poeM_(m, "nariz");
		} };
})();
const PELAGENS = [{ nome: "caramelo", manto: ["#eac08a", "#d39a5f", "#9a6238", "#fff3df"], tipo: 0 }, { nome: "cinza", manto: ["#b4bcc6", "#8d98a6", "#5a6674", "#f7f4ec"], tipo: 0 }, { nome: "malhado", manto: ["#fffaf0", "#f6ead8", "#a5714c", "#fffdf6"], tipo: 1 }];
const PATAS_COELHO = [["E", 1], ["D", -1]].flatMap(([l, s]) => [medePerna(COELHO, ["coxa" + l, "canela" + l, "pe" + l], { l, s, frente: false, casa: [s * .069, -.034], calcanhar: V3(0, .034, -.118) }), medePerna(COELHO, ["braco" + l, "antebraco" + l, "mao" + l], { l, s, frente: true, casa: [s * .04, .108], calcanhar: V3(0, .034, -.02) })]);

// ---------- a pose: c = { alt, inc, flex, pesc, cab, vira, tomba, orelha (0 em pé, 1 deitada para trás), abre, pivo (0 meio, 1 bacia), solta (mãos no ar), maos, ergue }
const EM_PAZ = { alt: -.056, inc: -.02, flex: .62, pesc: -.02, cab: .02, vira: 0, tomba: 0, orelha: .3, abre: .1, pivo: 0, solta: 0, sobeMao: 0, sono: 0 };
const JEITOS_COELHO = {
	senta: {}, alerta: { alt: -.036, inc: -.14, flex: .46, pesc: -.32, cab: .12, orelha: 0, abre: 0 },
	come: { alt: -.05, inc: .1, flex: .42, pesc: .78, cab: .2, orelha: .5, abre: .25 },
	empe: { alt: -.03, inc: -1.02, flex: .12, pesc: .5, cab: .42, orelha: -.05, abre: .02, pivo: 1, solta: 1 },
	limpa: { alt: -.05, inc: -.62, flex: .42, pesc: .42, cab: .34, orelha: .42, abre: .3, pivo: 1, solta: 1, sobeMao: 1 },
	deita: { alt: -.098, inc: 0, flex: .4, pesc: .02, cab: .06, orelha: .82, abre: .35, sono: 1 }
};
const CHAVES_COELHO = Object.keys(EM_PAZ);
function poseCoelho(B, t, dt) {
	const c = { ...EM_PAZ, ...JEITOS_COELHO[B.anda > 0 && !B.recolhe ? "senta" : B.jeito || "senta"] }, H = B.pulo, u = H ? min(1, H.t / H.T) : 0, forca = H ? H.forca : 0, bate = (a, b, d, e) => suave(a, b, u) * (1 - suave(d, e, u)); let arco = 0;
	if (H) { // pulo: junta as patas, empurra com as de trás, estica no ar, apoia as da frente e recolhe
		const ar = bate(.08, .34, .5, .8), junta_ = 1 - bate(.02, .26, .62, .96); arco = H.h * max(0, 4 * (u - .16) * (.86 - u) / .49); Object.assign(c, { ...EM_PAZ, alt: entre(-.02, -.052, junta_), inc: -.3 * forca * bate(0, .22, .34, .52) + .3 * forca * bate(.5, .74, .84, 1), flex: entre(.5 - .75 * forca, .52 + .2 * forca, junta_), pesc: entre(-.02, .04, forca), cab: .06, orelha: entre(.3, 1.05, forca), abre: .06 });
	}
	const f = H ? 9 : B.jeito === "empe" ? 1.9 : B.jeito === "limpa" ? 2.2 : 2.6; B.m ||= Object.fromEntries(CHAVES_COELHO.map((q) => [q, mola()])); for (const q of CHAVES_COELHO) c[q] = molaVai(B.m[q], c[q], q === "orelha" ? 4.2 : q === "vira" ? 3 : f, q === "orelha" ? .45 : H ? .85 : .8, dt);
	const quieto = H ? 0 : 1, resp = sin(t * entre(4.6, 2, c.sono) + B.fase) * quieto, masca = B.masca = (B.masca || 0) + ((B.jeito === "come" && B.morde > 0 || B.jeito === "senta" && B.boca > 0 ? 1 : 0) - (B.masca || 0)) * (1 - exp(-dt * 9)), o = B.o, incT = c.inc + (B.ladeira || 0);
	if (B.jeito === "limpa") c.cab += .1 * sin(t * 9), c.tomba += .16 * sin(t * 2.2); c.pesc += .05 * sin(t * 1.7 + B.fase) * (B.jeito === "come" ? 1.4 : .2) + .02 * resp;
	// tronco
	const Y0 = .2 + c.alt + arco, z0 = entre(-.045, -.1, c.pivo), Qq = -c.flex * .5 + incT, r = V3(0, .195 - .2, -.09 - z0).applyAxisAngle(EIXO_X, Qq); o.quadril.position.set(0, Y0 + r.y - c.pivo * .012, z0 + r.z), giraDe(B, "quadril", Qq, 0, 0), giraDe(B, "peito", c.flex, 0, 0); o.quadril.scale.set(1 + .008 * resp, 1 + .01 * resp, 1), o.peito.scale.set(1 + .014 * resp, 1 + .014 * resp, 1);
	const tronco = Qq + c.flex, vira = c.vira + (B.olhaY || 0); giraDe(B, "pescoco", c.pesc - tronco * .5, vira * .4, 0), giraDe(B, "cabeca", c.cab - tronco * .5 - c.pesc * (B.jeito === "come" ? .1 : .55), vira * .6, c.tomba - vira * .12);
	giraDe(B, "nariz", .05 * masca * sin(t * 24), 0, 0), o.nariz.position.copy(o.nariz.casa), o.nariz.position.y += .0022 * sin(t * 26 + B.fase) * (B.cheira ?? 1) * (1 - c.sono * .7) - .0018 * masca * (1 + sin(t * 24)), o.nariz.position.x += .0012 * masca * sin(t * 12);
	for (const [l, s] of [["E", 1], ["D", -1]]) { const q = B.mexeu === l ? sin(min(1, B.tique / .3) * PI) : 0, a = c.orelha, gira_ = (B.escuta || 0) * .5 * (s > 0 ? 1 : .6); giraDe(B, "orelha" + l, -.95 * a - .25 * q, s * (.5 * q - .3 * a) + gira_, -s * (.18 * c.abre + .1 * a + .1 * q)), giraDe(B, "ponta" + l, -.5 * a - limita(B.m.orelha.v * .03, .4), 0, -s * .3 * c.abre); }
	giraDe(B, "rabo", .12 * resp + (H ? -.5 * forca : 0), 0, .25 * sin(min(1, (B.tique || 9) / .3) * PI * 3) * (B.mexeu === "rabo" ? 1 : 0)); juntaDe(B, "quadril"), juntaDe(B, "peito");
	// patas
	const cg = cos(B.giro), sg = sin(B.giro); if (!B.pes) plantaCoelho(B);
	PATAS_COELHO.forEach((p, i) => {
		const q = B.pes[i]; let inc = 0, x = q.x, y = q.y, z = q.z, g = q.g; if (H) { const [a, b] = p.frente ? [.06, .7] : [.3, .97], w = suave(a, b, u), d = H.pes[i]; x = entre(d.x, d.X, w), z = entre(d.z, d.Z, w), y = entre(d.y, d.Y, w) + arco * .8 * sin(PI * w) + (p.frente ? .03 : .022) * sin(PI * w), g = d.g + volteia(d.G - d.g) * w; inc = p.frente ? 1.2 * sin(PI * min(1, w * 1.2)) - .5 * bate(.45, .6, .68, .76) * forca : (.95 * suave(.02, .3, u) * (1 - suave(.55, .9, u)) + .25 * sin(PI * w)) * entre(.7, 1.25, forca); }
		const dx = x - B.x, dz = z - B.z, L = V3(dx * cg - dz * sg, y - B.y, dx * sg + dz * cg), pai = p.frente ? "peito" : "quadril", yaw = volteia(g - B.giro); let Qf = quatDe(yaw, inc), alvo = p.calcanhar.clone().applyQuaternion(Qf).add(L);
		if (p.frente && c.solta > .01) { const e = c.sobeMao, vai = e * sin(t * 9 + (p.s > 0 ? 0 : 1.1)), no = V3(p.s * entre(.03, .029, e), entre(.066, .146, e) + .022 * vai, entre(.104, .212, e)).sub(V3(0, .205, .005)).applyMatrix4(B.mat.peito.clone().multiply(new J.Matrix4().makeTranslation(0, .0, 0))); alvo.lerp(no, c.solta); Qf = Qf.slerp(quatDe(0, entre(1.5, -.9, e)), c.solta); }
		pernaDe(B, p, pai, alvo, Qf, p.frente ? V3(p.s * .25, 0, -1) : V3(p.s * .35, .25, 1));
	});
	B.pisca = (B.pisca ?? 2) - dt; if (B.pisca < -.15) B.pisca = 2.5 + 4 * Math.random(); B.olho.value.x = max(B.pisca < 0 ? sin(-B.pisca / .15 * PI) : 0, .72 * c.sono, B.jeito === "limpa" ? .85 * c.sobeMao : 0);
	B.raiz.position.set(B.x, B.y, B.z), B.raiz.rotation.y = B.giro; const S = B.sombra, e_ = 1 - .5 * min(1, arco * 3); S.position.set(0, .015, -.02), S.scale.set(.17 * e_, 1, .27 * e_), S.rotation.x = B.ladeira || 0;
}
const casaDoCoelho = (p, x, z, g) => [x + cos(g) * p.casa[0] + sin(g) * p.casa[1], z - sin(g) * p.casa[0] + cos(g) * p.casa[1]];
function plantaCoelho(B) { B.pes = B.pes || PATAS_COELHO.map(() => ({ x: 0, y: 0, z: 0, g: 0 })); PATAS_COELHO.forEach((p, i) => { const [x, z] = casaDoCoelho(p, B.x, B.z, B.giro); Object.assign(B.pes[i], { x, z, g: B.giro, y: B.chao(x, z) }); }); }

// ---------- anda aos pulinhos: cada pulo sabe de onde sai, onde cai e onde cada pata vai pisar
const PULO_COELHO = { calmo: [.34, .4, .045, .32], ligeiro: [.62, .31, .09, .65], foge: [1.12, .262, .15, 1] }; // tamanho, segundos, altura e força
const ladeiraEm = (B, x, z, g) => { const s = sin(g) * .11, c = cos(g) * .11; return Math.atan2(B.chao(x - s, z - c) - B.chao(x + s, z + c), .22); };
function pulaCoelho(B, x, z, jeito, emenda) {
	if (!B.pes) plantaCoelho(B);
	const [, T, h, forca] = PULO_COELHO[jeito], g = Math.atan2(x - B.x, z - B.z), L = Math.hypot(x - B.x, z - B.z); B.pulo = { t: 0, T, h: h * min(1, .4 + L), forca, x0: B.x, z0: B.z, y0: B.y, X: x, Z: z, Y: B.chao(x, z), g0: B.giro, g1: g, l0: B.ladeira || 0, l1: ladeiraEm(B, x, z, g), v0: B.veio ? 1 : 0, v1: emenda ? 1 : 0, pes: PATAS_COELHO.map((p, i) => { const q = B.pes[i], [X, Z] = casaDoCoelho(p, x, z, g); return { x: q.x, y: q.y, z: q.z, g: q.g, X, Z, Y: B.chao(X, Z), G: g }; }) }; B.veio = !!emenda; return B.pulo;
}
function mexeCoelho(B, dt) {
	const H = B.pulo; if (!H) { B.ladeira = ladeiraEm(B, B.x, B.z, B.giro); return; } H.t += dt; const u = min(1, H.t / H.T), h = u * u * (3 - 2 * u) + (H.v0 * u * (1 - u) ** 2) - H.v1 * u * u * (1 - u), w = suave(.05, .7, u);
	B.x = entre(H.x0, H.X, h), B.z = entre(H.z0, H.Z, h), B.y = entre(H.y0, H.Y, h), B.giro = volteia(H.g0 + volteia(H.g1 - H.g0) * w), B.ladeira = entre(H.l0, H.l1, w); if (u >= 1) { H.pes.forEach((d, i) => { Object.assign(B.pes[i], { x: d.X, y: d.Y, z: d.Z, g: d.G }); marcaBicho(B, +PATAS_COELHO[i].frente, d.X, d.Z, d.G); }); B.pulo = null; }
}

// ---------- a cabecinha: come, olha, passeia perto da toca; com gente ou gato por perto, levanta a orelha e foge em zigue-zague
const RUMOS = [0, .3, -.3, .65, -.65, 1.05, -1.05, 1.5, -1.5, 2, -2, 2.6, -2.6];
function rumoLivre(B, g, L, manso) { // a direção livre mais perto da que ele quer; manso: só na grama ou na areia seca perto dela, sem ladeira forte
	for (const a of RUMOS) { const q = g + a, s = sin(q), c = cos(q), x = B.x + s * L, z = B.z + c * L; if (B.folga(x, z) < .2 || B.folga(B.x + s * L * .5, B.z + c * L * .5) < .16 || abs(B.chao(x, z) - B.y) > (manso ? .45 : .8) * L || manso && !B.passeia(x, z)) continue; return [x, z, q]; } return null;
}
const pulinho = (B, g, jeito, emenda, L = PULO_COELHO[jeito][0]) => { const manso = jeito === "calmo", q = rumoLivre(B, g, L, manso) || rumoLivre(B, g, L * .5, false); if (!q) return false; pulaCoelho(B, q[0], q[1], jeito, emenda); return true; };
function entraNaToca(B) { const T = B.toca, b = T.boca; if (Math.hypot(B.x - b[0], B.z - b[1]) > .2) pulaCoelho(B, b[0], b[1], "ligeiro", true); else B.humor = "entrando", pulaCoelho(B, T.x, T.z, "ligeiro", false), B.pulo.h = .02; }
function pensaCoelho(B, dt, perigo) { // perigo: [distância, x, z, quanto assusta] de quem está mais perto
	B.tique = (B.tique ?? 9) + dt; if (B.tique > 1.4 + 5 * B.sorte) B.tique = 0, B.sorte = Math.random(), B.mexeu = ["E", "D", "rabo", "E", "D"][floor(Math.random() * 5)]; B.boca = (B.boca || 0) - dt, B.morde = (B.morde || 0) - dt; B.susto = max(0, (B.susto || 0) - dt);
	if (B.humor === "dentro") { B.espera -= dt; if (B.espera < 0 && perigo[0] > 7.5 && !B.recolhe) { const T = B.toca; B.x = T.x, B.z = T.z, B.y = B.chao(...T.boca), B.giro = T.giro, B.m = null, B.raiz.visible = true, B.humor = "saindo", B.jeito = "alerta", plantaCoelho(B); for (const q of B.pes) q.y = B.y; pulaCoelho(B, T.boca[0], T.boca[1], "calmo", false); B.pulo.T = .62; } return; }
	if (B.pulo) return; if (B.humor === "entrando") { B.humor = "dentro", B.raiz.visible = false, B.espera = 14 + 16 * Math.random(); return; } if (B.humor === "saindo") B.humor = "calmo", B.jeito = "alerta", B.resta = 2.5;
	const [d, px, pz, medo] = perigo, dx = B.x - px, dz = B.z - pz, T = B.toca, tx = T.boca[0] - B.x, tz = T.boca[1] - B.z, dT = Math.hypot(tx, tz);
	if (d < medo || B.humor === "foge" && d < medo + 5) { // foge: para a toca, se ela não ficar do lado do perigo; se não, para longe
		if (B.humor !== "foge") B.humor = "foge", B.zigue = Math.random() < .5 ? 1 : -1, B.passos = 0, B.casa = dT < 16 && (tx * dx + tz * dz) / (dT * d + 1e-6) > -.35; B.jeito = "alerta"; B.passos++; if (B.passos % 3 === 0) B.zigue *= -1;
		if (dT < 1.5 && (tx * dx + tz * dz) / (dT * d + 1e-6) > -.7) return entraNaToca(B); if (B.passos > 6 && dT < 16) B.casa = (tx * dx + tz * dz) / (dT * d + 1e-6) > -.35; const g = B.casa ? Math.atan2(tx, tz) : Math.atan2(dx, dz); if (!pulinho(B, g + B.zigue * (dT < 3 && B.casa ? .1 : .5), "foge", true)) B.veio = false, B.casa = !B.casa; return;
	}
	if (B.humor === "foge") B.humor = "calmo", B.jeito = "alerta", B.resta = 2.2, B.veio = false, B.olhaPara = [px, pz];
	if (B.recolhe) { B.veio = false; if (dT < 1.2) return entraNaToca(B); if (!pulinho(B, Math.atan2(tx, tz), "ligeiro", true)) pulinho(B, Math.random() * 6.28, "calmo"); return; }
	if (d < medo + 2.6 && B.jeito !== "alerta" && B.susto <= 0) { B.jeito = "alerta", B.resta = 2 + 2 * Math.random(), B.anda = 0, B.susto = 6; } B.escuta = B.jeito === "alerta" || B.jeito === "empe" ? limita(volteia(Math.atan2(-dx, -dz) - B.giro), 1) * (d < 14 ? 1 : 0) : 0;
	if (B.anda > 0) { B.anda--; const g = Math.atan2(B.alvo[0] - B.x, B.alvo[1] - B.z), l = Math.hypot(B.alvo[0] - B.x, B.alvo[1] - B.z); if (l < .25 || !pulinho(B, g, "calmo", false, min(l, PULO_COELHO.calmo[0] * (.8 + .4 * Math.random())))) B.anda = 0; B.pausa = Math.random() < .3 ? .5 : .06; return; }
	if (B.pausa > 0) { B.pausa -= dt; return; } B.resta -= dt; if (B.jeito === "come") { if (B.morde < -.6) B.morde = 1 + 1.6 * Math.random(); } else if (B.jeito === "senta" && B.boca < -2.5) B.boca = 1.5 + 2 * Math.random();
	if (B.resta > 0) return; const q = Math.random(), noite = tempo.escuro > .5, fica = (j, a, b) => { B.jeito = j, B.resta = a + (b - a) * Math.random(); };
	if (q < .3 && B.grama(B.x, B.z)) { fica("come", 4, 9); if (Math.random() < .6) { const g = B.giro + (Math.random() - .5) * 1.4; pulinho(B, g, "calmo", false, .2); } } else if (q < .4) fica("empe", 2.2, 4.5); else if (q < .52) fica("limpa", 3, 5.5); else if (q < (noite ? .8 : .6)) fica("deita", 9, 22); else if (q < (noite ? .87 : .72)) fica("senta", 3, 7);
	else { fica("senta", .4, 1.2); for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, r = 1 + 4.5 * Math.random(), x = T.boca[0] + sin(a) * r, z = T.boca[1] + cos(a) * r; if (B.folga(x, z) > .3 && B.passeia(x, z)) { B.alvo = [x, z], B.anda = 9; break; } } }
}
