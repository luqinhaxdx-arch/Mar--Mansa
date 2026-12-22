// ---------- pintura nova (fonte/pintura.js) ----------
// No jogo de hoje a luz é "assada" nas cores, para um ângulo só. Aqui guardamos a cor pura e a direção
// de cada superfície, e o sombreador (pele, em cena.js) refaz a mesma conta de luz ao vivo, em qualquer ângulo.
var pele = { material: ol };
function yl(e, t = e) {
	t.updateWorldMatrix(!0, !0);
	const base = t.matrixWorld.clone().invert(), local = e.matrixWorld.clone().invert(), m = new vn(), mn = new pt();
	const pos = [], nor = [], cor = [], idx = [], v = new z();
	e.traverse((o) => {
		if (!o.isMesh || !o.userData.tint) return;
		m.multiplyMatrices(local, o.matrixWorld), mn.getNormalMatrix(m);
		const g = o.geometry, a = g.attributes, ini = pos.length / 3, c = o.userData.tint.clone();
		for (let i = 0; i < a.position.count; i++) {
			a.pigment && c.fromBufferAttribute(a.pigment, i);
			v.fromBufferAttribute(a.position, i).applyMatrix4(m), pos.push(v.x, v.y, v.z);
			v.fromBufferAttribute(a.normal, i).applyNormalMatrix(mn), nor.push(v.x, v.y, v.z);
			cor.push(c.r, c.g, c.b);
		}
		if (g.index) for (const i of g.index.array) idx.push(i + ini);
		else for (let i = 0; i < a.position.count; i++) idx.push(i + ini);
	}), e.clear();
	const g = new Ar();
	g.setAttribute("position", new Sr(pos, 3)), g.setAttribute("normal", new Sr(nor, 3)), g.setAttribute("color", new Sr(cor, 3)), g.setIndex(idx);
	g.userData.closed = new Uint8Array(idx.length / 3);
	return e.add(new Hr(g, pele.material)), e;
}
export { pele, yl as pintar };
