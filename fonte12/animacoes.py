# Animações do pescador mais suaves e pontos de ligação certos (21/12/2026).
# 1) Café: a xícara segue a mão de verdade (depois do cálculo do braço), nos dois barcos.
once('t.quaternion.premultiply(y);\n\t};\n}\nfunction b_()',
     't.quaternion.premultiply(y), x.hand = h;\n\t};\n}\nfunction b_()')
once('\t\t\tr ? k(re, L, j, M) : E(re, L), m(n, L);',
     '\t\t\tL.hand = null, r ? k(re, L, j, M) : E(re, L), m(n, L), (r ? O : T).cupFix?.(L);')
# Farol: a xícara (filha do grupo dos braços) fica com a alça na mão
once('e.localToWorld(u.coffee.set(0, .15, 0));\n\t\t}\n\t};\n}',
     '''e.localToWorld(u.coffee.set(0, .15, 0));
		}
		n.mmCup = te ? (w ? h : m) : null, n.mmCupW = w;
	};
}''')
once('\tlet g = il(), _ = il(), v = il(1.99, 1.73, -.48), y = il(.69, .608, .38), b = l.quaternion.clone().setFromAxisAngle(il(0, 0, 1), 1.29);\n\treturn o.scale.setScalar(.813),',
     '''\tlet g = il(), _ = il(), v = il(1.99, 1.73, -.48), y = il(.69, .608, .38), b = l.quaternion.clone().setFromAxisAngle(il(0, 0, 1), 1.29), mmOff = il();
	n.cupFix = (x) => {
		let e = n.mmCup;
		if (!e || !x.hand || !(x.coffee > .001)) return;
		mmOff.set(n.mmCupW ? .07 : .262, n.mmCupW ? 0 : .006, n.mmCupW ? .1 : 0).multiplyScalar(e.scale.x).applyEuler(e.rotation);
		e.position.copy(x.hand).sub(mmOff);
		e.updateWorldMatrix(!0, !1), e.localToWorld(u.coffee.set(0, .15, 0));
	};
	return o.scale.setScalar(.813),''')
# Clássico: a caneca (filha do barco) acompanha a mão enquanto está levantada
once('p.coffee = _, p.grip = u, p.turn = y, s.steam = x * (1 - .85 * b), s.mist *= 1 - x, l.localToWorld(s.coffee.set(0, .159, 0));\n\t};\n}',
     '''p.coffee = _, p.grip = u, p.turn = y, s.steam = x * (1 - .85 * b), s.mist *= 1 - x, l.localToWorld(s.coffee.set(0, .159, 0)), s.mmLift = v;
	};
}''')
once('\tlet u = il(), d = il(), f = il(.68, .608, .38);\n\treturn s.coffee = il(),',
     '''\tlet u = il(), d = il(), f = il(.68, .608, .38), mmW = il(), mmOff = il();
	s.cupFix = (x) => {
		let k = s.mmLift || 0;
		if (k < .001 || !x.hand || !(x.coffee > .001)) return;
		n.updateWorldMatrix(!0, !1), n.localToWorld(mmW.copy(x.hand)), e.worldToLocal(mmW);
		mmOff.set(.274, .006, 0).applyQuaternion(l.quaternion), mmW.sub(mmOff);
		l.position.lerp(mmW, Math.min(1, k * 1.6)), l.updateWorldMatrix(!0, !1), l.localToWorld(s.coffee.set(0, .159, 0));
	};
	return s.coffee = il(),''')

# 2) Emenda suave: quando uma peça do pescador dá um salto de um quadro pro outro
#    (troca de fase, visita que começa/termina, etc.), o salto vira uma curva curta
#    (~0,25 s) com mola amortecida. Não mexe em tempo de pesca nem em lógica.
once('\tl.normalize(), u.normalize();\n\tfor (let [r, i] of [[e, o], [t, s]])',
     '\tl.normalize(), u.normalize(), n.userData.mmArm = [l, d, u, f];\n\tfor (let [r, i] of [[e, o], [t, s]])')
once('\t\tboat: t,\n\t\texpression: T,\n\t\tupdate(',
     '\t\tboat: t,\n\t\tmmS: mmS,\n\t\texpression: T,\n\t\tupdate(')
once('\t\tcycle: 0\n\t};\n\treturn {\n\t\tboat: t,',
     '\t\tcycle: 0\n\t}, mmS = mmSmoother(t, u, d);\n\treturn {\n\t\tboat: t,')
once('\t\t\tlet { sea: ie = 0, storm',
     '\t\t\tmmS.pre();\n\t\t\tlet { sea: ie = 0, storm')
once('m(n, L), (r ? O : T).cupFix?.(L);',
     'm(n, L), r || (g.rotation.y = -.188), mmS.post(n, L), (r ? O : T).cupFix?.(L);')
once('v.copy(_), v.x -= .31 * ye, v.y -= ye, g.localToWorld(v);', 'v.copy(_), v.x -= .31 * ye, v.y -= ye, g.updateWorldMatrix(!0, !1), g.localToWorld(v);')
once('r && T.mist && s.localToWorld(T.mouth.set(0, -.25, .713)), r || (g.rotation.y = -.188), v.copy(_)', 'r && T.mist && s.localToWorld(T.mouth.set(0, -.25, .713)), v.copy(_)')
once('function V_(e = {}) {', r'''function mmSmoother(root, sh, fo) {
	const V3 = sh.position.constructor, Q = sh.quaternion.constructor, W0 = 14, skip = new Set(), L = [], tv = new V3(), tw = new V3(), tq = new Q(), tq2 = new Q();
	const logq = (q, v) => {
		let w = q.w < 0 ? -1 : 1, c = Math.min(1, q.w * w), s = Math.sqrt(Math.max(0, 1 - c * c)), k = s < 1e-6 ? 2 * w : 2 * Math.acos(c) / s * w;
		return v.set(q.x * k, q.y * k, q.z * k);
	};
	const expq = (v, q) => {
		let a = v.length(), k = a < 1e-8 ? .5 : Math.sin(a / 2) / a;
		return q.set(v.x * k, v.y * k, v.z * k, Math.cos(a / 2));
	};
	root.traverse((o) => {
		if (/^(galley-coffee|galley-apple|coffee-mug)$/.test(o.name)) o.traverse((c) => skip.add(c));
	});
	root.traverse((o) => {
		o === root || skip.has(o) || L.push({ o, par: null, act: !1, fresh: 2, rp: new V3(), rq: new Q(), vp: new V3(), vq: new V3(), ap: new V3(), aq: new V3(), xp: new V3(), up: new V3(), xq: new V3(), uq: new V3(), op: new V3(), oq: new Q(), av: new V3(), nv: new V3() });
	});
	let last = -1, arm = sh.parent?.userData.mmArm;
	const spring = (x, u, dt, e) => {
		let a = u.x + W0 * x.x, b = u.y + W0 * x.y, c = u.z + W0 * x.z;
		u.set((u.x - W0 * a * dt) * e, (u.y - W0 * b * dt) * e, (u.z - W0 * c * dt) * e), x.set((x.x + a * dt) * e, (x.y + b * dt) * e, (x.z + c * dt) * e);
	};
	const shown = (o) => {
		for (; o && o !== root; o = o.parent) if (!o.visible) return !1;
		return !0;
	};
	return {
		pops: 0,
		pre() {
			for (const S of L) if (S.act) S.o.position.equals(S.op) && S.o.quaternion.equals(S.oq) ? (S.o.position.copy(S.rp), S.o.rotation.set(S.rx, S.ry, S.rz)) : (S.fresh = 3);
		},
		post(n, x) {
			if (this.off) return;
			let dt = n - last, bad = !(dt > 0 && dt < .12), e = Math.exp(-W0 * dt), h = .5 * dt * dt, dt3 = dt * dt * dt;
			last = n;
			for (const S of L) {
				let o = S.o;
				if (bad || o.parent !== S.par || S.fresh === 3 || !shown(o)) {
					S.par = o.parent, S.rp.copy(o.position), S.rq.copy(o.quaternion);
					for (const k of ["vp", "vq", "ap", "aq", "xp", "up", "xq", "uq"]) S[k].set(0, 0, 0);
					S.act = !1, S.fresh = 2;
					continue;
				}
				S.act && (spring(S.xp, S.up, dt, e), spring(S.xq, S.uq, dt, e));
				// onde a peça "deveria" estar seguindo a curva que vinha fazendo
				tv.copy(S.vp).multiplyScalar(dt).addScaledVector(S.ap, h).add(S.rp).subVectors(o.position, tv);
				tw.copy(S.vq).multiplyScalar(dt).addScaledVector(S.aq, h);
				tq.copy(S.rq).premultiply(expq(tw, tq2)).invert().premultiply(o.quaternion);
				let ang = logq(tq, S.av).length(), d = tv.length();
				if (!S.fresh && (d > .02 + 200 * dt3 || ang > .05 + 400 * dt3)) {
					S.xp.sub(tv), expq(S.xq, tq2).multiply(tq.invert()), logq(tq2, S.xq), S.act = !0, S.fresh = 2, this.pops++, globalThis.__mmPopLog?.push([n.toFixed(2), o.name || o.type, o.parent?.name || '', +d.toFixed(3), +ang.toFixed(3)]);
				} else {
					tv.subVectors(o.position, S.rp).divideScalar(dt), logq(tq2.copy(S.rq).invert().premultiply(o.quaternion), S.nv).divideScalar(dt);
					S.fresh < 2 ? (S.ap.subVectors(tv, S.vp).divideScalar(dt), S.aq.subVectors(S.nv, S.vq).divideScalar(dt)) : (S.ap.set(0, 0, 0), S.aq.set(0, 0, 0));
					S.vp.copy(tv), S.vq.copy(S.nv), S.fresh && S.fresh--;
				}
				S.rp.copy(o.position), S.rq.copy(o.quaternion), S.rx = o.rotation.x, S.ry = o.rotation.y, S.rz = o.rotation.z;
				if (S.act) {
					if (S.xp.lengthSq() + S.xq.lengthSq() < 1e-9 && S.up.lengthSq() + S.uq.lengthSq() < 1e-7) for (const k of ["xp", "up", "xq", "uq"]) S[k].set(0, 0, 0), S.act = !1;
					else o.position.add(S.xp), o.quaternion.premultiply(expq(S.xq, tq2));
				}
				if (o === fo && arm) o.position.copy(arm[0]).multiplyScalar(arm[1]).applyQuaternion(sh.quaternion).add(sh.position), S.act = !0;
				S.op.copy(o.position), S.oq.copy(o.quaternion);
			}
			arm && x?.hand && x.hand.copy(arm[2]).multiplyScalar(arm[3]).applyQuaternion(fo.quaternion).add(fo.position);
		}
	};
}
function V_(e = {}) {''')

# 3) Caminhada do Farol: o pé saía do chão com tranco (velocidade mudava de uma vez).
#    Agora a passada é uma curva contínua (sai e pousa na mesma velocidade) e o pé sobe/desce macio.
once('''		if (u < .5) return [amp * (1 - 4 * u), 0];
		u = (u - .5) * 2;
		return [-amp * Math.cos(V * u), Math.sin(V * u)];''',
     '''		if (u < .5) return [amp * (1 - 4 * u), 0];
		u = (u - .5) * 2;
		return [amp * (((-8 * u + 12) * u - 2) * u - 1), Math.sin(V * u) ** 2];''')
