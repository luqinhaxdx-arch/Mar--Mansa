// GERADO por fonte/extrair.mjs a partir do jogo atual (versão 1aa40dd7d738). Não editar à mão.
// Inclui Three.js r175 (licença MIT, © three.js authors), o mesmo que já vem dentro do jogo.
var { sin: T, cos: E, PI: D } = Math;
var O = 2 * D;
var k = (e) => Math.max(0, Math.min(1, e));
var A = (e) => (e = k(e), e * e * (3 - 2 * e));
var j = (e, t) => (e % t + t) % t;
function M(e) {
	return () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0) / 4294967296;
}
var N = (e) => j(e / 15e4 + 7, 24);
function P(e, t, n = Date.now()) {
	let r = n === null, i = r ? j(9.35 + e / 16, 24) : N(n), a = T((i - 6) / 24 * O), o = A((.11 - a) / .38), s = A(1 - Math.abs(a - .021) / .43), c = (n, r, i, a) => {
		let o = Math.floor(e / n), s = M(t + Math.imul(o, 55139) + a);
		return s(), e - o * n - r - s() * i;
	}, l = c(203, 53, 75, 17), u = (e, t, n, r = n) => A(e / n) * A((t - e) / r), d = u(l, 55, 13, 16), f = u(l - 5, 45, 12, 14), p = u(c(52, 8, 23, 752), 17, 5, 7), m = k(d * .92 + p), h = Math.floor(l / 9.6), g = M(t + Math.imul(h, 731) + Math.floor(e / 203)), _ = j(l, 9.6) - 2 - g() * 4.6, v = d * (_ < 0 ? 0 : Math.exp(-_ * 4) * A(_ * 22)), y = r ? c(490, 188, 224, 4933) : c(2700, 360, 2040, 4933), b = u(y, 25, 6, 7), x = u(y - 3.1, 19, 1.35, 4.3), S = u(y - 3.12, 3.3, .36, 2.6), C = u(_ - .18, 1.42, .12, 1.2) * d, w = d > .38 ? "Tempestade" : p > .33 ? "Mar agitado" : o > .68 ? "Noite estrelada" : s > .38 ? i > 12 ? "Entardecer" : "Amanhecer" : "Céu limpo";
	return {
		front: l,
		night: o,
		hour: i,
		dusk: s,
		storm: d,
		shower: f,
		bolt: h,
		flash: v,
		age: _,
		strikeX: g() > .5 ? .7 + g() * .21 : .08 + g() * .21,
		sea: m,
		surge: p,
		apparition: b,
		encounter: y,
		wonder: x,
		shock: S,
		brace: C,
		phase: w,
		light: Math.max(o, .77 * d),
		skyHeight: a,
		icon: d > .38 ? "squall" : p > .33 ? "wave" : o > .59 ? "moon" : "sun"
	};
}
var ye = 1e3;
var be = 1001;
var xe = 1002;
var Se = 1003;
var Ce = 1004;
var we = 1005;
var Te = 1006;
var Ee = 1007;
var De = 1008;
var Oe = 1009;
var ke = 1010;
var Ae = 1011;
var je = 1012;
var Me = 1013;
var Ne = 1014;
var Pe = 1015;
var Fe = 1016;
var L = 1017;
var Ie = 1018;
var Le = 35902;
var Re = 1023;
var ze = 1027;
var Be = 1028;
var Ve = 1029;
var Je = 3201;
var Ye = "srgb";
var Xe = "srgb-linear";
var Ze = "linear";
var Qe = "srgb";
var $e = 7680;
var et = 35044;
var tt = 35048;
var nt = 2e3;
var rt = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		let n = this._listeners;
		n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
	}
	hasEventListener(e, t) {
		let n = this._listeners;
		return n !== void 0 && n[e] !== void 0 && n[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		let n = this._listeners;
		if (n === void 0) return;
		let r = n[e];
		if (r !== void 0) {
			let e = r.indexOf(t);
			e !== -1 && r.splice(e, 1);
		}
	}
	dispatchEvent(e) {
		let t = this._listeners;
		if (t === void 0) return;
		let n = t[e.type];
		if (n !== void 0) {
			e.target = this;
			let t = n.slice(0);
			for (let n = 0, r = t.length; n < r; n++) t[n].call(this, e);
			e.target = null;
		}
	}
};
var it = /* @__PURE__ */ "00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split(".");
var at = Math.PI / 180;
var ot = 180 / Math.PI;
function st() {
	let e = 4294967295 * Math.random() | 0, t = 4294967295 * Math.random() | 0, n = 4294967295 * Math.random() | 0, r = 4294967295 * Math.random() | 0;
	return (it[255 & e] + it[e >> 8 & 255] + it[e >> 16 & 255] + it[e >> 24 & 255] + "-" + it[255 & t] + it[t >> 8 & 255] + "-" + it[t >> 16 & 15 | 64] + it[t >> 24 & 255] + "-" + it[63 & n | 128] + it[n >> 8 & 255] + "-" + it[n >> 16 & 255] + it[n >> 24 & 255] + it[255 & r] + it[r >> 8 & 255] + it[r >> 16 & 255] + it[r >> 24 & 255]).toLowerCase();
}
function ct(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function lt(e, t) {
	return (e % t + t) % t;
}
function ut(e, t, n) {
	return (1 - n) * e + n * t;
}
function dt(e, t) {
	switch (t.constructor) {
		case Float32Array: return e;
		case Uint32Array: return e / 4294967295;
		case Uint16Array: return e / 65535;
		case Uint8Array: return e / 255;
		case Int32Array: return Math.max(e / 2147483647, -1);
		case Int16Array: return Math.max(e / 32767, -1);
		case Int8Array: return Math.max(e / 127, -1);
		default: throw Error("Invalid component type.");
	}
}
function ft(e, t) {
	switch (t.constructor) {
		case Float32Array: return e;
		case Uint32Array: return Math.round(4294967295 * e);
		case Uint16Array: return Math.round(65535 * e);
		case Uint8Array: return Math.round(255 * e);
		case Int32Array: return Math.round(2147483647 * e);
		case Int16Array: return Math.round(32767 * e);
		case Int8Array: return Math.round(127 * e);
		default: throw Error("Invalid component type.");
	}
}
var R = class e {
	constructor(t = 0, n = 0) {
		e.prototype.isVector2 = !0, this.x = t, this.y = n;
	}
	get width() {
		return this.x;
	}
	set width(e) {
		this.x = e;
	}
	get height() {
		return this.y;
	}
	set height(e) {
		this.y = e;
	}
	set(e, t) {
		return this.x = e, this.y = t, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = e.elements;
		return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
	}
	clamp(e, t) {
		return this.x = ct(this.x, e.x, t.x), this.y = ct(this.y, e.y, t.y), this;
	}
	clampScalar(e, t) {
		return this.x = ct(this.x, e, t), this.y = ct(this.y, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(ct(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	cross(e) {
		return this.x * e.y - this.y * e.x;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(ct(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y;
		return t * t + n * n;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this;
	}
	rotateAround(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = this.x - e.x, a = this.y - e.y;
		return this.x = i * n - a * r + e.x, this.y = i * r + a * n + e.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y;
	}
};
var pt = class e {
	constructor(t, n, r, i, a, o, s, c, l) {
		e.prototype.isMatrix3 = !0, this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i, a, o, s, c, l);
	}
	set(e, t, n, r, i, a, o, s, c) {
		let l = this.elements;
		return l[0] = e, l[1] = r, l[2] = o, l[3] = t, l[4] = i, l[5] = s, l[6] = n, l[7] = a, l[8] = c, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(e) {
		let t = e.elements;
		return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[3], s = n[6], c = n[1], l = n[4], u = n[7], d = n[2], f = n[5], p = n[8], m = r[0], h = r[3], g = r[6], _ = r[1], v = r[4], y = r[7], b = r[2], x = r[5], S = r[8];
		return i[0] = a * m + o * _ + s * b, i[3] = a * h + o * v + s * x, i[6] = a * g + o * y + s * S, i[1] = c * m + l * _ + u * b, i[4] = c * h + l * v + u * x, i[7] = c * g + l * y + u * S, i[2] = d * m + f * _ + p * b, i[5] = d * h + f * v + p * x, i[8] = d * g + f * y + p * S, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8];
		return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = l * a - o * c, d = o * s - l * i, f = c * i - a * s, p = t * u + n * d + r * f;
		if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		let m = 1 / p;
		return e[0] = u * m, e[1] = (r * c - l * n) * m, e[2] = (o * n - r * a) * m, e[3] = d * m, e[4] = (l * t - r * s) * m, e[5] = (r * i - o * t) * m, e[6] = f * m, e[7] = (n * s - c * t) * m, e[8] = (a * t - n * i) * m, this;
	}
	transpose() {
		let e, t = this.elements;
		return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
	}
	getNormalMatrix(e) {
		return this.setFromMatrix4(e).invert().transpose();
	}
	transposeIntoArray(e) {
		let t = this.elements;
		return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
	}
	setUvTransform(e, t, n, r, i, a, o) {
		let s = Math.cos(i), c = Math.sin(i);
		return this.set(n * s, n * c, -n * (s * a + c * o) + a + e, -r * c, r * s, -r * (-c * a + s * o) + o + t, 0, 0, 1), this;
	}
	scale(e, t) {
		return this.premultiply(mt.makeScale(e, t)), this;
	}
	rotate(e) {
		return this.premultiply(mt.makeRotation(-e)), this;
	}
	translate(e, t) {
		return this.premultiply(mt.makeTranslation(e, t)), this;
	}
	makeTranslation(e, t) {
		return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
	}
	makeRotation(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
	}
	makeScale(e, t) {
		return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
var mt = new pt();
function ht(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
	return !1;
}
function gt(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
function _t() {
	let e = gt("canvas");
	return e.style.display = "block", e;
}
var vt = {};
function yt(e) {
	e in vt || (vt[e] = !0, console.warn(e));
}
function bt(e, t, n) {
	return new Promise((function(r, i) {
		setTimeout((function a() {
			switch (e.clientWaitSync(t, e.SYNC_FLUSH_COMMANDS_BIT, 0)) {
				case e.WAIT_FAILED:
					i();
					break;
				case e.TIMEOUT_EXPIRED:
					setTimeout(a, n);
					break;
				default: r();
			}
		}), n);
	}));
}
function xt(e) {
	let t = e.elements;
	t[2] = .5 * t[2] + .5 * t[3], t[6] = .5 * t[6] + .5 * t[7], t[10] = .5 * t[10] + .5 * t[11], t[14] = .5 * t[14] + .5 * t[15];
}
function St(e) {
	let t = e.elements;
	t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = 1 - t[14]);
}
var Ct = new pt().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322);
var wt = new pt().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function Tt() {
	let e = {
		enabled: !0,
		workingColorSpace: Xe,
		spaces: {},
		convert: function(e, t, n) {
			return !1 !== this.enabled && t !== n && t && n ? (this.spaces[t].transfer === "srgb" && (e.r = Dt(e.r), e.g = Dt(e.g), e.b = Dt(e.b)), this.spaces[t].primaries !== this.spaces[n].primaries && (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)), this.spaces[n].transfer === "srgb" && (e.r = Ot(e.r), e.g = Ot(e.g), e.b = Ot(e.b)), e) : e;
		},
		fromWorkingColorSpace: function(e, t) {
			return this.convert(e, this.workingColorSpace, t);
		},
		toWorkingColorSpace: function(e, t) {
			return this.convert(e, t, this.workingColorSpace);
		},
		getPrimaries: function(e) {
			return this.spaces[e].primaries;
		},
		getTransfer: function(e) {
			return e === "" ? Ze : this.spaces[e].transfer;
		},
		getLuminanceCoefficients: function(e, t = this.workingColorSpace) {
			return e.fromArray(this.spaces[t].luminanceCoefficients);
		},
		define: function(e) {
			Object.assign(this.spaces, e);
		},
		_getMatrix: function(e, t, n) {
			return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ);
		},
		_getDrawingBufferColorSpace: function(e) {
			return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(e = this.workingColorSpace) {
			return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], n = [
		.2126,
		.7152,
		.0722
	], r = [.3127, .329];
	return e.define({
		[Xe]: {
			primaries: t,
			whitePoint: r,
			transfer: Ze,
			toXYZ: Ct,
			fromXYZ: wt,
			luminanceCoefficients: n,
			workingColorSpaceConfig: { unpackColorSpace: Ye },
			outputColorSpaceConfig: { drawingBufferColorSpace: Ye }
		},
		[Ye]: {
			primaries: t,
			whitePoint: r,
			transfer: Qe,
			toXYZ: Ct,
			fromXYZ: wt,
			luminanceCoefficients: n,
			outputColorSpaceConfig: { drawingBufferColorSpace: Ye }
		}
	}), e;
}
var Et = Tt();
function Dt(e) {
	return e < .04045 ? .0773993808 * e : (.9478672986 * e + .0521327014) ** 2.4;
}
function Ot(e) {
	return e < .0031308 ? 12.92 * e : 1.055 * e ** .41666 - .055;
}
var kt;
var At = class {
	static getDataURL(e, t = "image/png") {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let n;
		if (e instanceof HTMLCanvasElement) n = e;
		else {
			kt === void 0 && (kt = gt("canvas")), kt.width = e.width, kt.height = e.height;
			let t = kt.getContext("2d");
			e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), n = kt;
		}
		return n.toDataURL(t);
	}
	static sRGBToLinear(e) {
		if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
			let t = gt("canvas");
			t.width = e.width, t.height = e.height;
			let n = t.getContext("2d");
			n.drawImage(e, 0, 0, e.width, e.height);
			let r = n.getImageData(0, 0, e.width, e.height), i = r.data;
			for (let e = 0; e < i.length; e++) i[e] = 255 * Dt(i[e] / 255);
			return n.putImageData(r, 0, 0), t;
		}
		if (e.data) {
			let t = e.data.slice(0);
			for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(255 * Dt(t[e] / 255)) : t[e] = Dt(t[e]);
			return {
				data: t,
				width: e.width,
				height: e.height
			};
		}
		return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
	}
};
var jt = 0;
var Mt = class {
	constructor(e = null) {
		this.isSource = !0, Object.defineProperty(this, "id", { value: jt++ }), this.uuid = st(), this.data = e, this.dataReady = !0, this.version = 0;
	}
	set needsUpdate(e) {
		!0 === e && this.version++;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
		let n = {
			uuid: this.uuid,
			url: ""
		}, r = this.data;
		if (r !== null) {
			let e;
			if (Array.isArray(r)) {
				e = [];
				for (let t = 0, n = r.length; t < n; t++) r[t].isDataTexture ? e.push(Nt(r[t].image)) : e.push(Nt(r[t]));
			} else e = Nt(r);
			n.url = e;
		}
		return t || (e.images[this.uuid] = n), n;
	}
};
function Nt(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? At.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var Pt = 0;
var Ft = class e extends rt {
	constructor(t = e.DEFAULT_IMAGE, n = e.DEFAULT_MAPPING, r = 1001, i = 1001, a = 1006, o = 1008, s = 1023, c = 1009, l = e.DEFAULT_ANISOTROPY, u = "") {
		super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Pt++ }), this.uuid = st(), this.name = "", this.source = new Mt(t), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = r, this.wrapT = i, this.magFilter = a, this.minFilter = o, this.anisotropy = l, this.format = s, this.internalFormat = null, this.type = c, this.offset = new R(0, 0), this.repeat = new R(1, 1), this.center = new R(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new pt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
	}
	get image() {
		return this.source.data;
	}
	set image(e = null) {
		this.source.data = e;
	}
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
		let n = {
			metadata: {
				version: 4.6,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(e).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(e) {
		if (this.mapping !== 300) return e;
		if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
			case ye:
				e.x -= Math.floor(e.x);
				break;
			case be:
				e.x = e.x < 0 ? 0 : 1;
				break;
			case xe: Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x -= Math.floor(e.x);
		}
		if (e.y < 0 || e.y > 1) switch (this.wrapT) {
			case ye:
				e.y -= Math.floor(e.y);
				break;
			case be:
				e.y = e.y < 0 ? 0 : 1;
				break;
			case xe: Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y -= Math.floor(e.y);
		}
		return this.flipY && (e.y = 1 - e.y), e;
	}
	set needsUpdate(e) {
		!0 === e && (this.version++, this.source.needsUpdate = !0);
	}
	set needsPMREMUpdate(e) {
		!0 === e && this.pmremVersion++;
	}
};
Ft.DEFAULT_IMAGE = null, Ft.DEFAULT_MAPPING = 300, Ft.DEFAULT_ANISOTROPY = 1;
var It = class e {
	constructor(t = 0, n = 0, r = 0, i = 1) {
		e.prototype.isVector4 = !0, this.x = t, this.y = n, this.z = r, this.w = i;
	}
	get width() {
		return this.z;
	}
	set width(e) {
		this.z = e;
	}
	get height() {
		return this.w;
	}
	set height(e) {
		this.w = e;
	}
	set(e, t, n, r) {
		return this.x = e, this.y = t, this.z = n, this.w = r, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this.w = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setW(e) {
		return this.w = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			case 3:
				this.w = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w === void 0 ? 1 : e.w, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this.w += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = this.w, a = e.elements;
		return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * i, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * i, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * i, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * i, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	setAxisAngleFromQuaternion(e) {
		this.w = 2 * Math.acos(e.w);
		let t = Math.sqrt(1 - e.w * e.w);
		return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
	}
	setAxisAngleFromRotationMatrix(e) {
		let t, n, r, i, a = .01, o = .1, s = e.elements, c = s[0], l = s[4], u = s[8], d = s[1], f = s[5], p = s[9], m = s[2], h = s[6], g = s[10];
		if (Math.abs(l - d) < a && Math.abs(u - m) < a && Math.abs(p - h) < a) {
			if (Math.abs(l + d) < o && Math.abs(u + m) < o && Math.abs(p + h) < o && Math.abs(c + f + g - 3) < o) return this.set(1, 0, 0, 0), this;
			t = Math.PI;
			let e = (c + 1) / 2, s = (f + 1) / 2, _ = (g + 1) / 2, v = (l + d) / 4, y = (u + m) / 4, b = (p + h) / 4;
			return e > s && e > _ ? e < a ? (n = 0, r = .707106781, i = .707106781) : (n = Math.sqrt(e), r = v / n, i = y / n) : s > _ ? s < a ? (n = .707106781, r = 0, i = .707106781) : (r = Math.sqrt(s), n = v / r, i = b / r) : _ < a ? (n = .707106781, r = .707106781, i = 0) : (i = Math.sqrt(_), n = y / i, r = b / i), this.set(n, r, i, t), this;
		}
		let _ = Math.sqrt((h - p) * (h - p) + (u - m) * (u - m) + (d - l) * (d - l));
		return Math.abs(_) < .001 && (_ = 1), this.x = (h - p) / _, this.y = (u - m) / _, this.z = (d - l) / _, this.w = Math.acos((c + f + g - 1) / 2), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
	}
	clamp(e, t) {
		return this.x = ct(this.x, e.x, t.x), this.y = ct(this.y, e.y, t.y), this.z = ct(this.z, e.z, t.z), this.w = ct(this.w, e.w, t.w), this;
	}
	clampScalar(e, t) {
		return this.x = ct(this.x, e, t), this.y = ct(this.y, e, t), this.z = ct(this.z, e, t), this.w = ct(this.w, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(ct(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z, yield this.w;
	}
};
var Lt = class extends rt {
	constructor(e = 1, t = 1, n = {}) {
		super(), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = 1, this.scissor = new It(0, 0, e, t), this.scissorTest = !1, this.viewport = new It(0, 0, e, t);
		let r = {
			width: e,
			height: t,
			depth: 1
		};
		n = Object.assign({
			generateMipmaps: !1,
			internalFormat: null,
			minFilter: Te,
			depthBuffer: !0,
			stencilBuffer: !1,
			resolveDepthBuffer: !0,
			resolveStencilBuffer: !0,
			depthTexture: null,
			samples: 0,
			count: 1
		}, n);
		let i = new Ft(r, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
		i.flipY = !1, i.generateMipmaps = n.generateMipmaps, i.internalFormat = n.internalFormat, this.textures = [];
		let a = n.count;
		for (let e = 0; e < a; e++) this.textures[e] = i.clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
		this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = n.depthTexture, this.samples = n.samples;
	}
	get texture() {
		return this.textures[0];
	}
	set texture(e) {
		this.textures[0] = e;
	}
	set depthTexture(e) {
		this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
	}
	get depthTexture() {
		return this._depthTexture;
	}
	setSize(e, t, n = 1) {
		if (this.width !== e || this.height !== t || this.depth !== n) {
			this.width = e, this.height = t, this.depth = n;
			for (let r = 0, i = this.textures.length; r < i; r++) this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n;
			this.dispose();
		}
		this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
		for (let t = 0, n = e.textures.length; t < n; t++) {
			this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
			let n = Object.assign({}, e.textures[t].image);
			this.textures[t].source = new Mt(n);
		}
		return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
var Rt = class extends Lt {
	constructor(e = 1, t = 1, n = {}) {
		super(e, t, n), this.isWebGLRenderTarget = !0;
	}
};
var zt = class extends Ft {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.isDataArrayTexture = !0, this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = Se, this.minFilter = Se, this.wrapR = be, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
	}
	addLayerUpdate(e) {
		this.layerUpdates.add(e);
	}
	clearLayerUpdates() {
		this.layerUpdates.clear();
	}
};
var Bt = class extends Ft {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.isData3DTexture = !0, this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = Se, this.minFilter = Se, this.wrapR = be, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
	}
};
var Vt = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
	}
	static slerpFlat(e, t, n, r, i, a, o) {
		let s = n[r + 0], c = n[r + 1], l = n[r + 2], u = n[r + 3], d = i[a + 0], f = i[a + 1], p = i[a + 2], m = i[a + 3];
		if (o === 0) return e[t + 0] = s, e[t + 1] = c, e[t + 2] = l, void (e[t + 3] = u);
		if (o === 1) return e[t + 0] = d, e[t + 1] = f, e[t + 2] = p, void (e[t + 3] = m);
		if (u !== m || s !== d || c !== f || l !== p) {
			let e = 1 - o, t = s * d + c * f + l * p + u * m, n = t >= 0 ? 1 : -1, r = 1 - t * t;
			if (r > 2 ** -52) {
				let i = Math.sqrt(r), a = Math.atan2(i, t * n);
				e = Math.sin(e * a) / i, o = Math.sin(o * a) / i;
			}
			let i = o * n;
			if (s = s * e + d * i, c = c * e + f * i, l = l * e + p * i, u = u * e + m * i, e === 1 - o) {
				let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
				s *= e, c *= e, l *= e, u *= e;
			}
		}
		e[t] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
	}
	static multiplyQuaternionsFlat(e, t, n, r, i, a) {
		let o = n[r], s = n[r + 1], c = n[r + 2], l = n[r + 3], u = i[a], d = i[a + 1], f = i[a + 2], p = i[a + 3];
		return e[t] = o * p + l * u + s * f - c * d, e[t + 1] = s * p + l * d + c * u - o * f, e[t + 2] = c * p + l * f + o * d - s * u, e[t + 3] = l * p - o * u - s * d - c * f, e;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get w() {
		return this._w;
	}
	set w(e) {
		this._w = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t = !0) {
		let n = e._x, r = e._y, i = e._z, a = e._order, o = Math.cos, s = Math.sin, c = o(n / 2), l = o(r / 2), u = o(i / 2), d = s(n / 2), f = s(r / 2), p = s(i / 2);
		switch (a) {
			case "XYZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "YXZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "ZXY":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "ZYX":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "YZX":
				this._x = d * l * u + c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "XZY":
				this._x = d * l * u - c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u + d * f * p;
				break;
			default: console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
		}
		return !0 === t && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		let n = t / 2, r = Math.sin(n);
		return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		let t = e.elements, n = t[0], r = t[4], i = t[8], a = t[1], o = t[5], s = t[9], c = t[2], l = t[6], u = t[10], d = n + o + u;
		if (d > 0) {
			let e = .5 / Math.sqrt(d + 1);
			this._w = .25 / e, this._x = (l - s) * e, this._y = (i - c) * e, this._z = (a - r) * e;
		} else if (n > o && n > u) {
			let e = 2 * Math.sqrt(1 + n - o - u);
			this._w = (l - s) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (i + c) / e;
		} else if (o > u) {
			let e = 2 * Math.sqrt(1 + o - n - u);
			this._w = (i - c) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (s + l) / e;
		} else {
			let e = 2 * Math.sqrt(1 + u - n - o);
			this._w = (a - r) / e, this._x = (i + c) / e, this._y = (s + l) / e, this._z = .25 * e;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let n = e.dot(t) + 1;
		return n < 2 ** -52 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(ct(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		let n = this.angleTo(e);
		if (n === 0) return this;
		let r = Math.min(1, t / n);
		return this.slerp(e, r), this;
	}
	identity() {
		return this.set(0, 0, 0, 1);
	}
	invert() {
		return this.conjugate();
	}
	conjugate() {
		return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
	}
	dot(e) {
		return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
	}
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	normalize() {
		let e = this.length();
		return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x *= e, this._y *= e, this._z *= e, this._w *= e), this._onChangeCallback(), this;
	}
	multiply(e) {
		return this.multiplyQuaternions(this, e);
	}
	premultiply(e) {
		return this.multiplyQuaternions(e, this);
	}
	multiplyQuaternions(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = t._x, s = t._y, c = t._z, l = t._w;
		return this._x = n * l + a * o + r * c - i * s, this._y = r * l + a * s + i * o - n * c, this._z = i * l + a * c + n * s - r * o, this._w = a * l - n * o - r * s - i * c, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		if (t === 0) return this;
		if (t === 1) return this.copy(e);
		let n = this._x, r = this._y, i = this._z, a = this._w, o = a * e._w + n * e._x + r * e._y + i * e._z;
		if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n, this._y = r, this._z = i, this;
		let s = 1 - o * o;
		if (s <= 2 ** -52) {
			let e = 1 - t;
			return this._w = e * a + t * this._w, this._x = e * n + t * this._x, this._y = e * r + t * this._y, this._z = e * i + t * this._z, this.normalize(), this;
		}
		let c = Math.sqrt(s), l = Math.atan2(c, o), u = Math.sin((1 - t) * l) / c, d = Math.sin(t * l) / c;
		return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = r * u + this._y * d, this._z = i * u + this._z * d, this._onChangeCallback(), this;
	}
	slerpQuaternions(e, t, n) {
		return this.copy(e).slerp(t, n);
	}
	random() {
		let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), i = Math.sqrt(n);
		return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
	}
	fromArray(e, t = 0) {
		return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
	}
	fromBufferAttribute(e, t) {
		return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
	}
	toJSON() {
		return this.toArray();
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._w;
	}
};
var z = class e {
	constructor(t = 0, n = 0, r = 0) {
		e.prototype.isVector3 = !0, this.x = t, this.y = n, this.z = r;
	}
	set(e, t, n) {
		return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this;
	}
	multiplyVectors(e, t) {
		return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
	}
	applyEuler(e) {
		return this.applyQuaternion(Ut.setFromEuler(e));
	}
	applyAxisAngle(e, t) {
		return this.applyQuaternion(Ut.setFromAxisAngle(e, t));
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[3] * n + i[6] * r, this.y = i[1] * t + i[4] * n + i[7] * r, this.z = i[2] * t + i[5] * n + i[8] * r, this;
	}
	applyNormalMatrix(e) {
		return this.applyMatrix3(e).normalize();
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements, a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
		return this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a, this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a, this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a, this;
	}
	applyQuaternion(e) {
		let t = this.x, n = this.y, r = this.z, i = e.x, a = e.y, o = e.z, s = e.w, c = 2 * (a * r - o * n), l = 2 * (o * t - i * r), u = 2 * (i * n - a * t);
		return this.x = t + s * c + a * u - o * l, this.y = n + s * l + o * c - i * u, this.z = r + s * u + i * l - a * c, this;
	}
	project(e) {
		return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
	}
	unproject(e) {
		return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
	}
	transformDirection(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[4] * n + i[8] * r, this.y = i[1] * t + i[5] * n + i[9] * r, this.z = i[2] * t + i[6] * n + i[10] * r, this.normalize();
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
	}
	clamp(e, t) {
		return this.x = ct(this.x, e.x, t.x), this.y = ct(this.y, e.y, t.y), this.z = ct(this.z, e.z, t.z), this;
	}
	clampScalar(e, t) {
		return this.x = ct(this.x, e, t), this.y = ct(this.y, e, t), this.z = ct(this.z, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(ct(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
	}
	cross(e) {
		return this.crossVectors(this, e);
	}
	crossVectors(e, t) {
		let n = e.x, r = e.y, i = e.z, a = t.x, o = t.y, s = t.z;
		return this.x = r * s - i * o, this.y = i * a - n * s, this.z = n * o - r * a, this;
	}
	projectOnVector(e) {
		let t = e.lengthSq();
		if (t === 0) return this.set(0, 0, 0);
		let n = e.dot(this) / t;
		return this.copy(e).multiplyScalar(n);
	}
	projectOnPlane(e) {
		return Ht.copy(this).projectOnVector(e), this.sub(Ht);
	}
	reflect(e) {
		return this.sub(Ht.copy(e).multiplyScalar(2 * this.dot(e)));
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(ct(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
		return t * t + n * n + r * r;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
	}
	setFromSpherical(e) {
		return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
	}
	setFromSphericalCoords(e, t, n) {
		let r = Math.sin(t) * e;
		return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
	}
	setFromCylindrical(e) {
		return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
	}
	setFromCylindricalCoords(e, t, n) {
		return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this;
	}
	setFromMatrixScale(e) {
		let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
		return this.x = t, this.y = n, this.z = r, this;
	}
	setFromMatrixColumn(e, t) {
		return this.fromArray(e.elements, 4 * t);
	}
	setFromMatrix3Column(e, t) {
		return this.fromArray(e.elements, 3 * t);
	}
	setFromEuler(e) {
		return this.x = e._x, this.y = e._y, this.z = e._z, this;
	}
	setFromColor(e) {
		return this.x = e.r, this.y = e.g, this.z = e.b, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
	randomDirection() {
		let e = Math.random() * Math.PI * 2, t = 2 * Math.random() - 1, n = Math.sqrt(1 - t * t);
		return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z;
	}
};
var Ht = new z();
var Ut = new Vt();
var Wt = class {
	constructor(e = new z(Infinity, Infinity, Infinity), t = new z(-Infinity, -Infinity, -Infinity)) {
		this.isBox3 = !0, this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromArray(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Kt.fromArray(e, t));
		return this;
	}
	setFromBufferAttribute(e) {
		this.makeEmpty();
		for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Kt.fromBufferAttribute(e, t));
		return this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		let n = Kt.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
	}
	setFromObject(e, t = !1) {
		return this.makeEmpty(), this.expandByObject(e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.min.copy(e.min), this.max.copy(e.max), this;
	}
	makeEmpty() {
		return this.min.x = this.min.y = this.min.z = Infinity, this.max.x = this.max.y = this.max.z = -Infinity, this;
	}
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
	}
	getCenter(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	getSize(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
	}
	expandByPoint(e) {
		return this.min.min(e), this.max.max(e), this;
	}
	expandByVector(e) {
		return this.min.sub(e), this.max.add(e), this;
	}
	expandByScalar(e) {
		return this.min.addScalar(-e), this.max.addScalar(e), this;
	}
	expandByObject(e, t = !1) {
		e.updateWorldMatrix(!1, !1);
		let n = e.geometry;
		if (n !== void 0) {
			let r = n.getAttribute("position");
			if (!0 === t && r !== void 0 && !0 !== e.isInstancedMesh) for (let t = 0, n = r.count; t < n; t++) !0 === e.isMesh ? e.getVertexPosition(t, Kt) : Kt.fromBufferAttribute(r, t), Kt.applyMatrix4(e.matrixWorld), this.expandByPoint(Kt);
			else e.boundingBox === void 0 ? (n.boundingBox === null && n.computeBoundingBox(), qt.copy(n.boundingBox)) : (e.boundingBox === null && e.computeBoundingBox(), qt.copy(e.boundingBox)), qt.applyMatrix4(e.matrixWorld), this.union(qt);
		}
		let r = e.children;
		for (let e = 0, n = r.length; e < n; e++) this.expandByObject(r[e], t);
		return this;
	}
	containsPoint(e) {
		return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
	}
	containsBox(e) {
		return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
	}
	getParameter(e, t) {
		return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
	}
	intersectsBox(e) {
		return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
	}
	intersectsSphere(e) {
		return this.clampPoint(e.center, Kt), Kt.distanceToSquared(e.center) <= e.radius * e.radius;
	}
	intersectsPlane(e) {
		let t, n;
		return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
	}
	intersectsTriangle(e) {
		if (this.isEmpty()) return !1;
		this.getCenter(en), tn.subVectors(this.max, en), Jt.subVectors(e.a, en), Yt.subVectors(e.b, en), Xt.subVectors(e.c, en), Zt.subVectors(Yt, Jt), Qt.subVectors(Xt, Yt), $t.subVectors(Jt, Xt);
		let t = [
			0,
			-Zt.z,
			Zt.y,
			0,
			-Qt.z,
			Qt.y,
			0,
			-$t.z,
			$t.y,
			Zt.z,
			0,
			-Zt.x,
			Qt.z,
			0,
			-Qt.x,
			$t.z,
			0,
			-$t.x,
			-Zt.y,
			Zt.x,
			0,
			-Qt.y,
			Qt.x,
			0,
			-$t.y,
			$t.x,
			0
		];
		return !!an(t, Jt, Yt, Xt, tn) && (t = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], !!an(t, Jt, Yt, Xt, tn) && (nn.crossVectors(Zt, Qt), t = [
			nn.x,
			nn.y,
			nn.z
		], an(t, Jt, Yt, Xt, tn)));
	}
	clampPoint(e, t) {
		return t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return this.clampPoint(e, Kt).distanceTo(e);
	}
	getBoundingSphere(e) {
		return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = .5 * this.getSize(Kt).length()), e;
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	applyMatrix4(e) {
		return this.isEmpty() || (Gt[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Gt[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Gt[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Gt[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Gt[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Gt[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Gt[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Gt[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Gt)), this;
	}
	translate(e) {
		return this.min.add(e), this.max.add(e), this;
	}
	equals(e) {
		return e.min.equals(this.min) && e.max.equals(this.max);
	}
};
var Gt = [
	new z(),
	new z(),
	new z(),
	new z(),
	new z(),
	new z(),
	new z(),
	new z()
];
var Kt = new z();
var qt = new Wt();
var Jt = new z();
var Yt = new z();
var Xt = new z();
var Zt = new z();
var Qt = new z();
var $t = new z();
var en = new z();
var tn = new z();
var nn = new z();
var rn = new z();
function an(e, t, n, r, i) {
	for (let a = 0, o = e.length - 3; a <= o; a += 3) {
		rn.fromArray(e, a);
		let o = i.x * Math.abs(rn.x) + i.y * Math.abs(rn.y) + i.z * Math.abs(rn.z), s = t.dot(rn), c = n.dot(rn), l = r.dot(rn);
		if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
	}
	return !0;
}
var on = new Wt();
var sn = new z();
var cn = new z();
var ln = class {
	constructor(e = new z(), t = -1) {
		this.isSphere = !0, this.center = e, this.radius = t;
	}
	set(e, t) {
		return this.center.copy(e), this.radius = t, this;
	}
	setFromPoints(e, t) {
		let n = this.center;
		t === void 0 ? on.setFromPoints(e).getCenter(n) : n.copy(t);
		let r = 0;
		for (let t = 0, i = e.length; t < i; t++) r = Math.max(r, n.distanceToSquared(e[t]));
		return this.radius = Math.sqrt(r), this;
	}
	copy(e) {
		return this.center.copy(e.center), this.radius = e.radius, this;
	}
	isEmpty() {
		return this.radius < 0;
	}
	makeEmpty() {
		return this.center.set(0, 0, 0), this.radius = -1, this;
	}
	containsPoint(e) {
		return e.distanceToSquared(this.center) <= this.radius * this.radius;
	}
	distanceToPoint(e) {
		return e.distanceTo(this.center) - this.radius;
	}
	intersectsSphere(e) {
		let t = this.radius + e.radius;
		return e.center.distanceToSquared(this.center) <= t * t;
	}
	intersectsBox(e) {
		return e.intersectsSphere(this);
	}
	intersectsPlane(e) {
		return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
	}
	clampPoint(e, t) {
		let n = this.center.distanceToSquared(e);
		return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
	}
	getBoundingBox(e) {
		return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
	}
	applyMatrix4(e) {
		return this.center.applyMatrix4(e), this.radius *= e.getMaxScaleOnAxis(), this;
	}
	translate(e) {
		return this.center.add(e), this;
	}
	expandByPoint(e) {
		if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
		sn.subVectors(e, this.center);
		let t = sn.lengthSq();
		if (t > this.radius * this.radius) {
			let e = Math.sqrt(t), n = .5 * (e - this.radius);
			this.center.addScaledVector(sn, n / e), this.radius += n;
		}
		return this;
	}
	union(e) {
		return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (!0 === this.center.equals(e.center) ? this.radius = Math.max(this.radius, e.radius) : (cn.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(sn.copy(e.center).add(cn)), this.expandByPoint(sn.copy(e.center).sub(cn))), this);
	}
	equals(e) {
		return e.center.equals(this.center) && e.radius === this.radius;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
var un = new z();
var dn = new z();
var fn = new z();
var pn = new z();
var mn = new z();
var hn = new z();
var gn = new z();
var _n = class {
	constructor(e = new z(), t = new z(0, 0, -1)) {
		this.origin = e, this.direction = t;
	}
	set(e, t) {
		return this.origin.copy(e), this.direction.copy(t), this;
	}
	copy(e) {
		return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
	}
	at(e, t) {
		return t.copy(this.origin).addScaledVector(this.direction, e);
	}
	lookAt(e) {
		return this.direction.copy(e).sub(this.origin).normalize(), this;
	}
	recast(e) {
		return this.origin.copy(this.at(e, un)), this;
	}
	closestPointToPoint(e, t) {
		t.subVectors(e, this.origin);
		let n = t.dot(this.direction);
		return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
	}
	distanceToPoint(e) {
		return Math.sqrt(this.distanceSqToPoint(e));
	}
	distanceSqToPoint(e) {
		let t = un.subVectors(e, this.origin).dot(this.direction);
		return t < 0 ? this.origin.distanceToSquared(e) : (un.copy(this.origin).addScaledVector(this.direction, t), un.distanceToSquared(e));
	}
	distanceSqToSegment(e, t, n, r) {
		dn.copy(e).add(t).multiplyScalar(.5), fn.copy(t).sub(e).normalize(), pn.copy(this.origin).sub(dn);
		let i = .5 * e.distanceTo(t), a = -this.direction.dot(fn), o = pn.dot(this.direction), s = -pn.dot(fn), c = pn.lengthSq(), l = Math.abs(1 - a * a), u, d, f, p;
		if (l > 0) if (u = a * s - o, d = a * o - s, p = i * l, u >= 0) if (d >= -p) if (d <= p) {
			let e = 1 / l;
			u *= e, d *= e, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * s) + c;
		} else d = i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
		else d = -i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
		else d <= -p ? (u = Math.max(0, -(-a * i + o)), d = u > 0 ? -i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c) : d <= p ? (u = 0, d = Math.min(Math.max(-i, -s), i), f = d * (d + 2 * s) + c) : (u = Math.max(0, -(a * i + o)), d = u > 0 ? i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c);
		else d = a > 0 ? -i : i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
		return n && n.copy(this.origin).addScaledVector(this.direction, u), r && r.copy(dn).addScaledVector(fn, d), f;
	}
	intersectSphere(e, t) {
		un.subVectors(e.center, this.origin);
		let n = un.dot(this.direction), r = un.dot(un) - n * n, i = e.radius * e.radius;
		if (r > i) return null;
		let a = Math.sqrt(i - r), o = n - a, s = n + a;
		return s < 0 ? null : o < 0 ? this.at(s, t) : this.at(o, t);
	}
	intersectsSphere(e) {
		return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
	}
	distanceToPlane(e) {
		let t = e.normal.dot(this.direction);
		if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
		let n = -(this.origin.dot(e.normal) + e.constant) / t;
		return n >= 0 ? n : null;
	}
	intersectPlane(e, t) {
		let n = this.distanceToPlane(e);
		return n === null ? null : this.at(n, t);
	}
	intersectsPlane(e) {
		let t = e.distanceToPoint(this.origin);
		return t === 0 ? !0 : e.normal.dot(this.direction) * t < 0;
	}
	intersectBox(e, t) {
		let n, r, i, a, o, s, c = 1 / this.direction.x, l = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
		return c >= 0 ? (n = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), l >= 0 ? (i = (e.min.y - d.y) * l, a = (e.max.y - d.y) * l) : (i = (e.max.y - d.y) * l, a = (e.min.y - d.y) * l), n > a || i > r ? null : ((i > n || isNaN(n)) && (n = i), (a < r || isNaN(r)) && (r = a), u >= 0 ? (o = (e.min.z - d.z) * u, s = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, s = (e.min.z - d.z) * u), n > s || o > r ? null : ((o > n || n != n) && (n = o), (s < r || r != r) && (r = s), r < 0 ? null : this.at(n >= 0 ? n : r, t)));
	}
	intersectsBox(e) {
		return this.intersectBox(e, un) !== null;
	}
	intersectTriangle(e, t, n, r, i) {
		mn.subVectors(t, e), hn.subVectors(n, e), gn.crossVectors(mn, hn);
		let a, o = this.direction.dot(gn);
		if (o > 0) {
			if (r) return null;
			a = 1;
		} else {
			if (!(o < 0)) return null;
			a = -1, o = -o;
		}
		pn.subVectors(this.origin, e);
		let s = a * this.direction.dot(hn.crossVectors(pn, hn));
		if (s < 0) return null;
		let c = a * this.direction.dot(mn.cross(pn));
		if (c < 0 || s + c > o) return null;
		let l = -a * pn.dot(gn);
		return l < 0 ? null : this.at(l / o, i);
	}
	applyMatrix4(e) {
		return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
	}
	equals(e) {
		return e.origin.equals(this.origin) && e.direction.equals(this.direction);
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
var vn = class e {
	constructor(t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g) {
		e.prototype.isMatrix4 = !0, this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g);
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		let g = this.elements;
		return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = i, g[5] = a, g[9] = o, g[13] = s, g[2] = c, g[6] = l, g[10] = u, g[14] = d, g[3] = f, g[7] = p, g[11] = m, g[15] = h, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new e().fromArray(this.elements);
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
	}
	copyPosition(e) {
		let t = this.elements, n = e.elements;
		return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
	}
	setFromMatrix3(e) {
		let t = e.elements;
		return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
	}
	makeBasis(e, t, n) {
		return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(e) {
		let t = this.elements, n = e.elements, r = 1 / yn.setFromMatrixColumn(e, 0).length(), i = 1 / yn.setFromMatrixColumn(e, 1).length(), a = 1 / yn.setFromMatrixColumn(e, 2).length();
		return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromEuler(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z, a = Math.cos(n), o = Math.sin(n), s = Math.cos(r), c = Math.sin(r), l = Math.cos(i), u = Math.sin(i);
		if (e.order === "XYZ") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = -s * u, t[8] = c, t[1] = n + r * c, t[5] = e - i * c, t[9] = -o * s, t[2] = i - e * c, t[6] = r + n * c, t[10] = a * s;
		} else if (e.order === "YXZ") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e + i * o, t[4] = r * o - n, t[8] = a * c, t[1] = a * u, t[5] = a * l, t[9] = -o, t[2] = n * o - r, t[6] = i + e * o, t[10] = a * s;
		} else if (e.order === "ZXY") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e - i * o, t[4] = -a * u, t[8] = r + n * o, t[1] = n + r * o, t[5] = a * l, t[9] = i - e * o, t[2] = -a * c, t[6] = o, t[10] = a * s;
		} else if (e.order === "ZYX") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = r * c - n, t[8] = e * c + i, t[1] = s * u, t[5] = i * c + e, t[9] = n * c - r, t[2] = -c, t[6] = o * s, t[10] = a * s;
		} else if (e.order === "YZX") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = i - e * u, t[8] = r * u + n, t[1] = u, t[5] = a * l, t[9] = -o * l, t[2] = -c * l, t[6] = n * u + r, t[10] = e - i * u;
		} else if (e.order === "XZY") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = -u, t[8] = c * l, t[1] = e * u + i, t[5] = a * l, t[9] = n * u - r, t[2] = r * u - n, t[6] = o * l, t[10] = i * u + e;
		}
		return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromQuaternion(e) {
		return this.compose(xn, e, Sn);
	}
	lookAt(e, t, n) {
		let r = this.elements;
		return Tn.subVectors(e, t), Tn.lengthSq() === 0 && (Tn.z = 1), Tn.normalize(), Cn.crossVectors(n, Tn), Cn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Tn.x += 1e-4 : Tn.z += 1e-4, Tn.normalize(), Cn.crossVectors(n, Tn)), Cn.normalize(), wn.crossVectors(Tn, Cn), r[0] = Cn.x, r[4] = wn.x, r[8] = Tn.x, r[1] = Cn.y, r[5] = wn.y, r[9] = Tn.y, r[2] = Cn.z, r[6] = wn.z, r[10] = Tn.z, this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[4], s = n[8], c = n[12], l = n[1], u = n[5], d = n[9], f = n[13], p = n[2], m = n[6], h = n[10], g = n[14], _ = n[3], v = n[7], y = n[11], b = n[15], x = r[0], S = r[4], C = r[8], w = r[12], T = r[1], E = r[5], D = r[9], O = r[13], k = r[2], A = r[6], j = r[10], M = r[14], N = r[3], P = r[7], F = r[11], ee = r[15];
		return i[0] = a * x + o * T + s * k + c * N, i[4] = a * S + o * E + s * A + c * P, i[8] = a * C + o * D + s * j + c * F, i[12] = a * w + o * O + s * M + c * ee, i[1] = l * x + u * T + d * k + f * N, i[5] = l * S + u * E + d * A + f * P, i[9] = l * C + u * D + d * j + f * F, i[13] = l * w + u * O + d * M + f * ee, i[2] = p * x + m * T + h * k + g * N, i[6] = p * S + m * E + h * A + g * P, i[10] = p * C + m * D + h * j + g * F, i[14] = p * w + m * O + h * M + g * ee, i[3] = _ * x + v * T + y * k + b * N, i[7] = _ * S + v * E + y * A + b * P, i[11] = _ * C + v * D + y * j + b * F, i[15] = _ * w + v * O + y * M + b * ee, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[12], a = e[1], o = e[5], s = e[9], c = e[13], l = e[2], u = e[6], d = e[10], f = e[14];
		return e[3] * (+i * s * u - r * c * u - i * o * d + n * c * d + r * o * f - n * s * f) + e[7] * (+t * s * f - t * c * d + i * a * d - r * a * f + r * c * l - i * s * l) + e[11] * (+t * c * u - t * o * f - i * a * u + n * a * f + i * o * l - n * c * l) + e[15] * (-r * o * l - t * s * u + t * o * d + r * a * u - n * a * d + n * s * l);
	}
	transpose() {
		let e = this.elements, t;
		return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
	}
	setPosition(e, t, n) {
		let r = this.elements;
		return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = u * h * c - m * d * c + m * s * f - o * h * f - u * s * g + o * d * g, v = p * d * c - l * h * c - p * s * f + a * h * f + l * s * g - a * d * g, y = l * m * c - p * u * c + p * o * f - a * m * f - l * o * g + a * u * g, b = p * u * s - l * m * s - p * o * d + a * m * d + l * o * h - a * u * h, x = t * _ + n * v + r * y + i * b;
		if (x === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		let S = 1 / x;
		return e[0] = _ * S, e[1] = (m * d * i - u * h * i - m * r * f + n * h * f + u * r * g - n * d * g) * S, e[2] = (o * h * i - m * s * i + m * r * c - n * h * c - o * r * g + n * s * g) * S, e[3] = (u * s * i - o * d * i - u * r * c + n * d * c + o * r * f - n * s * f) * S, e[4] = v * S, e[5] = (l * h * i - p * d * i + p * r * f - t * h * f - l * r * g + t * d * g) * S, e[6] = (p * s * i - a * h * i - p * r * c + t * h * c + a * r * g - t * s * g) * S, e[7] = (a * d * i - l * s * i + l * r * c - t * d * c - a * r * f + t * s * f) * S, e[8] = y * S, e[9] = (p * u * i - l * m * i - p * n * f + t * m * f + l * n * g - t * u * g) * S, e[10] = (a * m * i - p * o * i + p * n * c - t * m * c - a * n * g + t * o * g) * S, e[11] = (l * o * i - a * u * i - l * n * c + t * u * c + a * n * f - t * o * f) * S, e[12] = b * S, e[13] = (l * m * r - p * u * r + p * n * d - t * m * d - l * n * h + t * u * h) * S, e[14] = (p * o * r - a * m * r - p * n * s + t * m * s + a * n * h - t * o * h) * S, e[15] = (a * u * r - l * o * r + l * n * s - t * u * s - a * n * d + t * o * d) * S, this;
	}
	scale(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z;
		return t[0] *= n, t[4] *= r, t[8] *= i, t[1] *= n, t[5] *= r, t[9] *= i, t[2] *= n, t[6] *= r, t[10] *= i, t[3] *= n, t[7] *= r, t[11] *= i, this;
	}
	getMaxScaleOnAxis() {
		let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
		return Math.sqrt(Math.max(t, n, r));
	}
	makeTranslation(e, t, n) {
		return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
	}
	makeRotationX(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = 1 - n, a = e.x, o = e.y, s = e.z, c = i * a, l = i * o;
		return this.set(c * a + n, c * o - r * s, c * s + r * o, 0, c * o + r * s, l * o + n, l * s - r * a, 0, c * s - r * o, l * s + r * a, i * s * s + n, 0, 0, 0, 0, 1), this;
	}
	makeScale(e, t, n) {
		return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
	}
	makeShear(e, t, n, r, i, a) {
		return this.set(1, n, i, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
	}
	compose(e, t, n) {
		let r = this.elements, i = t._x, a = t._y, o = t._z, s = t._w, c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = n.x, x = n.y, S = n.z;
		return r[0] = (1 - (m + g)) * b, r[1] = (f + y) * b, r[2] = (p - v) * b, r[3] = 0, r[4] = (f - y) * x, r[5] = (1 - (d + g)) * x, r[6] = (h + _) * x, r[7] = 0, r[8] = (p + v) * S, r[9] = (h - _) * S, r[10] = (1 - (d + m)) * S, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
	}
	decompose(e, t, n) {
		let r = this.elements, i = yn.set(r[0], r[1], r[2]).length(), a = yn.set(r[4], r[5], r[6]).length(), o = yn.set(r[8], r[9], r[10]).length();
		this.determinant() < 0 && (i = -i), e.x = r[12], e.y = r[13], e.z = r[14], bn.copy(this);
		let s = 1 / i, c = 1 / a, l = 1 / o;
		return bn.elements[0] *= s, bn.elements[1] *= s, bn.elements[2] *= s, bn.elements[4] *= c, bn.elements[5] *= c, bn.elements[6] *= c, bn.elements[8] *= l, bn.elements[9] *= l, bn.elements[10] *= l, t.setFromRotationMatrix(bn), n.x = i, n.y = a, n.z = o, this;
	}
	makePerspective(e, t, n, r, i, a, o = 2e3) {
		let s = this.elements, c = 2 * i / (t - e), l = 2 * i / (n - r), u = (t + e) / (t - e), d = (n + r) / (n - r), f, p;
		if (o === 2e3) f = -(a + i) / (a - i), p = -2 * a * i / (a - i);
		else {
			if (o !== 2001) throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
			f = -a / (a - i), p = -a * i / (a - i);
		}
		return s[0] = c, s[4] = 0, s[8] = u, s[12] = 0, s[1] = 0, s[5] = l, s[9] = d, s[13] = 0, s[2] = 0, s[6] = 0, s[10] = f, s[14] = p, s[3] = 0, s[7] = 0, s[11] = -1, s[15] = 0, this;
	}
	makeOrthographic(e, t, n, r, i, a, o = 2e3) {
		let s = this.elements, c = 1 / (t - e), l = 1 / (n - r), u = 1 / (a - i), d = (t + e) * c, f = (n + r) * l, p, m;
		if (o === 2e3) p = (a + i) * u, m = -2 * u;
		else {
			if (o !== 2001) throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
			p = i * u, m = -1 * u;
		}
		return s[0] = 2 * c, s[4] = 0, s[8] = 0, s[12] = -d, s[1] = 0, s[5] = 2 * l, s[9] = 0, s[13] = -f, s[2] = 0, s[6] = 0, s[10] = m, s[14] = -p, s[3] = 0, s[7] = 0, s[11] = 0, s[15] = 1, this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
	}
};
var yn = new z();
var bn = new vn();
var xn = new z(0, 0, 0);
var Sn = new z(1, 1, 1);
var Cn = new z();
var wn = new z();
var Tn = new z();
var En = new vn();
var Dn = new Vt();
var On = class e {
	constructor(t = 0, n = 0, r = 0, i = e.DEFAULT_ORDER) {
		this.isEuler = !0, this._x = t, this._y = n, this._z = r, this._order = i;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get order() {
		return this._order;
	}
	set order(e) {
		this._order = e, this._onChangeCallback();
	}
	set(e, t, n, r = this._order) {
		return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(e) {
		return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e, t = this._order, n = !0) {
		let r = e.elements, i = r[0], a = r[4], o = r[8], s = r[1], c = r[5], l = r[9], u = r[2], d = r[6], f = r[10];
		switch (t) {
			case "XYZ":
				this._y = Math.asin(ct(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, f), this._z = Math.atan2(-a, i)) : (this._x = Math.atan2(d, c), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-ct(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(s, c)) : (this._y = Math.atan2(-u, i), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(ct(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(s, i));
				break;
			case "ZYX":
				this._y = Math.asin(-ct(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(s, i)) : (this._x = 0, this._z = Math.atan2(-a, c));
				break;
			case "YZX":
				this._z = Math.asin(ct(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-l, c), this._y = Math.atan2(-u, i)) : (this._x = 0, this._y = Math.atan2(o, f));
				break;
			case "XZY":
				this._z = Math.asin(-ct(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, i)) : (this._x = Math.atan2(-l, f), this._y = 0);
				break;
			default: console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
		}
		return this._order = t, !0 === n && this._onChangeCallback(), this;
	}
	setFromQuaternion(e, t, n) {
		return En.makeRotationFromQuaternion(e), this.setFromRotationMatrix(En, t, n);
	}
	setFromVector3(e, t = this._order) {
		return this.set(e.x, e.y, e.z, t);
	}
	reorder(e) {
		return Dn.setFromEuler(this), this.setFromQuaternion(Dn, e);
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
	}
	fromArray(e) {
		return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._order;
	}
};
On.DEFAULT_ORDER = "XYZ";
var kn = class {
	constructor() {
		this.mask = 1;
	}
	set(e) {
		this.mask = 1 << e >>> 0;
	}
	enable(e) {
		this.mask |= 1 << e;
	}
	enableAll() {
		this.mask = -1;
	}
	toggle(e) {
		this.mask ^= 1 << e;
	}
	disable(e) {
		this.mask &= ~(1 << e);
	}
	disableAll() {
		this.mask = 0;
	}
	test(e) {
		return !!(this.mask & e.mask);
	}
	isEnabled(e) {
		return !!(this.mask & 1 << e);
	}
};
var An = 0;
var jn = new z();
var Mn = new Vt();
var Nn = new vn();
var Pn = new z();
var Fn = new z();
var In = new z();
var Ln = new Vt();
var Rn = new z(1, 0, 0);
var zn = new z(0, 1, 0);
var Bn = new z(0, 0, 1);
var Vn = { type: "added" };
var Hn = { type: "removed" };
var Un = {
	type: "childadded",
	child: null
};
var Wn = {
	type: "childremoved",
	child: null
};
var Gn = class e extends rt {
	constructor() {
		super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: An++ }), this.uuid = st(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DEFAULT_UP.clone();
		let t = new z(), n = new On(), r = new Vt(), i = new z(1, 1, 1);
		n._onChange((function() {
			r.setFromEuler(n, !1);
		})), r._onChange((function() {
			n.setFromQuaternion(r, void 0, !1);
		})), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: n
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			modelViewMatrix: { value: new vn() },
			normalMatrix: { value: new pt() }
		}), this.matrix = new vn(), this.matrixWorld = new vn(), this.matrixAutoUpdate = e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new kn(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
	}
	onBeforeShadow() {}
	onAfterShadow() {}
	onBeforeRender() {}
	onAfterRender() {}
	applyMatrix4(e) {
		this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
	}
	applyQuaternion(e) {
		return this.quaternion.premultiply(e), this;
	}
	setRotationFromAxisAngle(e, t) {
		this.quaternion.setFromAxisAngle(e, t);
	}
	setRotationFromEuler(e) {
		this.quaternion.setFromEuler(e, !0);
	}
	setRotationFromMatrix(e) {
		this.quaternion.setFromRotationMatrix(e);
	}
	setRotationFromQuaternion(e) {
		this.quaternion.copy(e);
	}
	rotateOnAxis(e, t) {
		return Mn.setFromAxisAngle(e, t), this.quaternion.multiply(Mn), this;
	}
	rotateOnWorldAxis(e, t) {
		return Mn.setFromAxisAngle(e, t), this.quaternion.premultiply(Mn), this;
	}
	rotateX(e) {
		return this.rotateOnAxis(Rn, e);
	}
	rotateY(e) {
		return this.rotateOnAxis(zn, e);
	}
	rotateZ(e) {
		return this.rotateOnAxis(Bn, e);
	}
	translateOnAxis(e, t) {
		return jn.copy(e).applyQuaternion(this.quaternion), this.position.add(jn.multiplyScalar(t)), this;
	}
	translateX(e) {
		return this.translateOnAxis(Rn, e);
	}
	translateY(e) {
		return this.translateOnAxis(zn, e);
	}
	translateZ(e) {
		return this.translateOnAxis(Bn, e);
	}
	localToWorld(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Nn.copy(this.matrixWorld).invert());
	}
	lookAt(e, t, n) {
		e.isVector3 ? Pn.copy(e) : Pn.set(e, t, n);
		let r = this.parent;
		this.updateWorldMatrix(!0, !1), Fn.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Nn.lookAt(Fn, Pn, this.up) : Nn.lookAt(Pn, Fn, this.up), this.quaternion.setFromRotationMatrix(Nn), r && (Nn.extractRotation(r.matrixWorld), Mn.setFromRotationMatrix(Nn), this.quaternion.premultiply(Mn.invert()));
	}
	add(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
			return this;
		}
		return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Vn), Un.child = e, this.dispatchEvent(Un), Un.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
	}
	remove(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
			return this;
		}
		let t = this.children.indexOf(e);
		return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Hn), Wn.child = e, this.dispatchEvent(Wn), Wn.child = null), this;
	}
	removeFromParent() {
		let e = this.parent;
		return e !== null && e.remove(this), this;
	}
	clear() {
		return this.remove(...this.children);
	}
	attach(e) {
		return this.updateWorldMatrix(!0, !1), Nn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Nn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Nn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Vn), Un.child = e, this.dispatchEvent(Un), Un.child = null, this;
	}
	getObjectById(e) {
		return this.getObjectByProperty("id", e);
	}
	getObjectByName(e) {
		return this.getObjectByProperty("name", e);
	}
	getObjectByProperty(e, t) {
		if (this[e] === t) return this;
		for (let n = 0, r = this.children.length; n < r; n++) {
			let r = this.children[n].getObjectByProperty(e, t);
			if (r !== void 0) return r;
		}
	}
	getObjectsByProperty(e, t, n = []) {
		this[e] === t && n.push(this);
		let r = this.children;
		for (let i = 0, a = r.length; i < a; i++) r[i].getObjectsByProperty(e, t, n);
		return n;
	}
	getWorldPosition(e) {
		return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Fn, e, In), e;
	}
	getWorldScale(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Fn, Ln, e), e;
	}
	getWorldDirection(e) {
		this.updateWorldMatrix(!0, !1);
		let t = this.matrixWorld.elements;
		return e.set(t[8], t[9], t[10]).normalize();
	}
	raycast() {}
	traverse(e) {
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
	}
	traverseVisible(e) {
		if (!1 === this.visible) return;
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
	}
	traverseAncestors(e) {
		let t = this.parent;
		t !== null && (e(t), t.traverseAncestors(e));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(e) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (!0 === this.matrixWorldAutoUpdate && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
	}
	updateWorldMatrix(e, t) {
		let n = this.parent;
		if (!0 === e && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), !0 === this.matrixWorldAutoUpdate && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), !0 === t) {
			let e = this.children;
			for (let t = 0, n = e.length; t < n; t++) e[t].updateWorldMatrix(!1, !0);
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string", n = {};
		t && (e = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {},
			nodes: {}
		}, n.metadata = {
			version: 4.6,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		let r = {};
		function i(t, n) {
			return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
		}
		if (r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), !0 === this.castShadow && (r.castShadow = !0), !0 === this.receiveShadow && (r.receiveShadow = !0), !1 === this.visible && (r.visible = !1), !1 === this.frustumCulled && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), !1 === this.matrixAutoUpdate && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.visibility = this._visibility, r.active = this._active, r.bounds = this._bounds.map(((e) => ({
			boxInitialized: e.boxInitialized,
			boxMin: e.box.min.toArray(),
			boxMax: e.box.max.toArray(),
			sphereInitialized: e.sphereInitialized,
			sphereRadius: e.sphere.radius,
			sphereCenter: e.sphere.center.toArray()
		}))), r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.geometryCount = this._geometryCount, r.matricesTexture = this._matricesTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = {
			center: r.boundingSphere.center.toArray(),
			radius: r.boundingSphere.radius
		}), this.boundingBox !== null && (r.boundingBox = {
			min: r.boundingBox.min.toArray(),
			max: r.boundingBox.max.toArray()
		})), this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && !0 !== this.environment.isRenderTargetTexture && (r.environment = this.environment.toJSON(e).uuid);
		else if (this.isMesh || this.isLine || this.isPoints) {
			r.geometry = i(e.geometries, this.geometry);
			let t = this.geometry.parameters;
			if (t !== void 0 && t.shapes !== void 0) {
				let n = t.shapes;
				if (Array.isArray(n)) for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					i(e.shapes, r);
				}
				else i(e.shapes, n);
			}
		}
		if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
			let t = [];
			for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
			r.material = t;
		} else r.material = i(e.materials, this.material);
		if (this.children.length > 0) {
			r.children = [];
			for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
		}
		if (this.animations.length > 0) {
			r.animations = [];
			for (let t = 0; t < this.animations.length; t++) {
				let n = this.animations[t];
				r.animations.push(i(e.animations, n));
			}
		}
		if (t) {
			let t = a(e.geometries), r = a(e.materials), i = a(e.textures), o = a(e.images), s = a(e.shapes), c = a(e.skeletons), l = a(e.animations), u = a(e.nodes);
			t.length > 0 && (n.geometries = t), r.length > 0 && (n.materials = r), i.length > 0 && (n.textures = i), o.length > 0 && (n.images = o), s.length > 0 && (n.shapes = s), c.length > 0 && (n.skeletons = c), l.length > 0 && (n.animations = l), u.length > 0 && (n.nodes = u);
		}
		return n.object = r, n;
		function a(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
	}
	clone(e) {
		return new this.constructor().copy(this, e);
	}
	copy(e, t = !0) {
		if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), !0 === t) for (let t = 0; t < e.children.length; t++) {
			let n = e.children[t];
			this.add(n.clone());
		}
		return this;
	}
};
Gn.DEFAULT_UP = new z(0, 1, 0), Gn.DEFAULT_MATRIX_AUTO_UPDATE = !0, Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Kn = new z();
var qn = new z();
var Jn = new z();
var Yn = new z();
var Xn = new z();
var Zn = new z();
var Qn = new z();
var $n = new z();
var er = new z();
var tr = new z();
var nr = new It();
var rr = new It();
var ir = new It();
var ar = class e {
	constructor(e = new z(), t = new z(), n = new z()) {
		this.a = e, this.b = t, this.c = n;
	}
	static getNormal(e, t, n, r) {
		r.subVectors(n, t), Kn.subVectors(e, t), r.cross(Kn);
		let i = r.lengthSq();
		return i > 0 ? r.multiplyScalar(1 / Math.sqrt(i)) : r.set(0, 0, 0);
	}
	static getBarycoord(e, t, n, r, i) {
		Kn.subVectors(r, t), qn.subVectors(n, t), Jn.subVectors(e, t);
		let a = Kn.dot(Kn), o = Kn.dot(qn), s = Kn.dot(Jn), c = qn.dot(qn), l = qn.dot(Jn), u = a * c - o * o;
		if (u === 0) return i.set(0, 0, 0), null;
		let d = 1 / u, f = (c * s - o * l) * d, p = (a * l - o * s) * d;
		return i.set(1 - f - p, p, f);
	}
	static containsPoint(e, t, n, r) {
		return this.getBarycoord(e, t, n, r, Yn) !== null && Yn.x >= 0 && Yn.y >= 0 && Yn.x + Yn.y <= 1;
	}
	static getInterpolation(e, t, n, r, i, a, o, s) {
		return this.getBarycoord(e, t, n, r, Yn) === null ? (s.x = 0, s.y = 0, "z" in s && (s.z = 0), "w" in s && (s.w = 0), null) : (s.setScalar(0), s.addScaledVector(i, Yn.x), s.addScaledVector(a, Yn.y), s.addScaledVector(o, Yn.z), s);
	}
	static getInterpolatedAttribute(e, t, n, r, i, a) {
		return nr.setScalar(0), rr.setScalar(0), ir.setScalar(0), nr.fromBufferAttribute(e, t), rr.fromBufferAttribute(e, n), ir.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(nr, i.x), a.addScaledVector(rr, i.y), a.addScaledVector(ir, i.z), a;
	}
	static isFrontFacing(e, t, n, r) {
		return Kn.subVectors(n, t), qn.subVectors(e, t), Kn.cross(qn).dot(r) < 0;
	}
	set(e, t, n) {
		return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
	}
	setFromPointsAndIndices(e, t, n, r) {
		return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
	}
	setFromAttributeAndIndices(e, t, n, r) {
		return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
	}
	getArea() {
		return Kn.subVectors(this.c, this.b), qn.subVectors(this.a, this.b), .5 * Kn.cross(qn).length();
	}
	getMidpoint(e) {
		return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
	}
	getNormal(t) {
		return e.getNormal(this.a, this.b, this.c, t);
	}
	getPlane(e) {
		return e.setFromCoplanarPoints(this.a, this.b, this.c);
	}
	getBarycoord(t, n) {
		return e.getBarycoord(t, this.a, this.b, this.c, n);
	}
	getInterpolation(t, n, r, i, a) {
		return e.getInterpolation(t, this.a, this.b, this.c, n, r, i, a);
	}
	containsPoint(t) {
		return e.containsPoint(t, this.a, this.b, this.c);
	}
	isFrontFacing(t) {
		return e.isFrontFacing(this.a, this.b, this.c, t);
	}
	intersectsBox(e) {
		return e.intersectsTriangle(this);
	}
	closestPointToPoint(e, t) {
		let n = this.a, r = this.b, i = this.c, a, o;
		Xn.subVectors(r, n), Zn.subVectors(i, n), $n.subVectors(e, n);
		let s = Xn.dot($n), c = Zn.dot($n);
		if (s <= 0 && c <= 0) return t.copy(n);
		er.subVectors(e, r);
		let l = Xn.dot(er), u = Zn.dot(er);
		if (l >= 0 && u <= l) return t.copy(r);
		let d = s * u - l * c;
		if (d <= 0 && s >= 0 && l <= 0) return a = s / (s - l), t.copy(n).addScaledVector(Xn, a);
		tr.subVectors(e, i);
		let f = Xn.dot(tr), p = Zn.dot(tr);
		if (p >= 0 && f <= p) return t.copy(i);
		let m = f * c - s * p;
		if (m <= 0 && c >= 0 && p <= 0) return o = c / (c - p), t.copy(n).addScaledVector(Zn, o);
		let h = l * p - f * u;
		if (h <= 0 && u - l >= 0 && f - p >= 0) return Qn.subVectors(i, r), o = (u - l) / (u - l + (f - p)), t.copy(r).addScaledVector(Qn, o);
		let g = 1 / (h + m + d);
		return a = m * g, o = d * g, t.copy(n).addScaledVector(Xn, a).addScaledVector(Zn, o);
	}
	equals(e) {
		return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
	}
};
var or = {
	aliceblue: 15792383,
	antiquewhite: 16444375,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 15794175,
	beige: 16119260,
	bisque: 16770244,
	black: 0,
	blanchedalmond: 16772045,
	blue: 255,
	blueviolet: 9055202,
	brown: 10824234,
	burlywood: 14596231,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 13789470,
	coral: 16744272,
	cornflowerblue: 6591981,
	cornsilk: 16775388,
	crimson: 14423100,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 12092939,
	darkgray: 11119017,
	darkgreen: 25600,
	darkgrey: 11119017,
	darkkhaki: 12433259,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 16747520,
	darkorchid: 10040012,
	darkred: 9109504,
	darksalmon: 15308410,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 16716947,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 11674146,
	floralwhite: 16775920,
	forestgreen: 2263842,
	fuchsia: 16711935,
	gainsboro: 14474460,
	ghostwhite: 16316671,
	gold: 16766720,
	goldenrod: 14329120,
	gray: 8421504,
	green: 32768,
	greenyellow: 11403055,
	grey: 8421504,
	honeydew: 15794160,
	hotpink: 16738740,
	indianred: 13458524,
	indigo: 4915330,
	ivory: 16777200,
	khaki: 15787660,
	lavender: 15132410,
	lavenderblush: 16773365,
	lawngreen: 8190976,
	lemonchiffon: 16775885,
	lightblue: 11393254,
	lightcoral: 15761536,
	lightcyan: 14745599,
	lightgoldenrodyellow: 16448210,
	lightgray: 13882323,
	lightgreen: 9498256,
	lightgrey: 13882323,
	lightpink: 16758465,
	lightsalmon: 16752762,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 11584734,
	lightyellow: 16777184,
	lime: 65280,
	limegreen: 3329330,
	linen: 16445670,
	magenta: 16711935,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 12211667,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 13047173,
	midnightblue: 1644912,
	mintcream: 16121850,
	mistyrose: 16770273,
	moccasin: 16770229,
	navajowhite: 16768685,
	navy: 128,
	oldlace: 16643558,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 16753920,
	orangered: 16729344,
	orchid: 14315734,
	palegoldenrod: 15657130,
	palegreen: 10025880,
	paleturquoise: 11529966,
	palevioletred: 14381203,
	papayawhip: 16773077,
	peachpuff: 16767673,
	peru: 13468991,
	pink: 16761035,
	plum: 14524637,
	powderblue: 11591910,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 16711680,
	rosybrown: 12357519,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 16416882,
	sandybrown: 16032864,
	seagreen: 3050327,
	seashell: 16774638,
	sienna: 10506797,
	silver: 12632256,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 16775930,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 13808780,
	teal: 32896,
	thistle: 14204888,
	tomato: 16737095,
	turquoise: 4251856,
	violet: 15631086,
	wheat: 16113331,
	white: 16777215,
	whitesmoke: 16119285,
	yellow: 16776960,
	yellowgreen: 10145074
};
var sr = {
	h: 0,
	s: 0,
	l: 0
};
var cr = {
	h: 0,
	s: 0,
	l: 0
};
function lr(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + 6 * (t - e) * n : n < .5 ? t : n < 2 / 3 ? e + 6 * (t - e) * (2 / 3 - n) : e;
}
var ur = class {
	constructor(e, t, n) {
		return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
	}
	set(e, t, n) {
		if (t === void 0 && n === void 0) {
			let t = e;
			t && t.isColor ? this.copy(t) : typeof t == "number" ? this.setHex(t) : typeof t == "string" && this.setStyle(t);
		} else this.setRGB(e, t, n);
		return this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e, t = Ye) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (255 & e) / 255, Et.toWorkingColorSpace(this, t), this;
	}
	setRGB(e, t, n, r = Et.workingColorSpace) {
		return this.r = e, this.g = t, this.b = n, Et.toWorkingColorSpace(this, r), this;
	}
	setHSL(e, t, n, r = Et.workingColorSpace) {
		if (e = lt(e, 1), t = ct(t, 0, 1), n = ct(n, 0, 1), t === 0) this.r = this.g = this.b = n;
		else {
			let r = n <= .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r;
			this.r = lr(i, r, e + 1 / 3), this.g = lr(i, r, e), this.b = lr(i, r, e - 1 / 3);
		}
		return Et.toWorkingColorSpace(this, r), this;
	}
	setStyle(e, t = Ye) {
		function n(t) {
			t !== void 0 && parseFloat(t) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
		}
		let r;
		if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
			let i, a = r[1], o = r[2];
			switch (a) {
				case "rgb":
				case "rgba":
					if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, t);
					if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(100, parseInt(i[1], 10)) / 100, Math.min(100, parseInt(i[2], 10)) / 100, Math.min(100, parseInt(i[3], 10)) / 100, t);
					break;
				case "hsl":
				case "hsla":
					if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t);
					break;
				default: console.warn("THREE.Color: Unknown color model " + e);
			}
		} else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			let n = r[1], i = n.length;
			if (i === 3) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, t);
			if (i === 6) return this.setHex(parseInt(n, 16), t);
			console.warn("THREE.Color: Invalid hex color " + e);
		} else if (e && e.length > 0) return this.setColorName(e, t);
		return this;
	}
	setColorName(e, t = Ye) {
		let n = or[e.toLowerCase()];
		return n === void 0 ? console.warn("THREE.Color: Unknown color " + e) : this.setHex(n, t), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copySRGBToLinear(e) {
		return this.r = Dt(e.r), this.g = Dt(e.g), this.b = Dt(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = Ot(e.r), this.g = Ot(e.g), this.b = Ot(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex(e = Ye) {
		return Et.fromWorkingColorSpace(dr.copy(this), e), 65536 * Math.round(ct(255 * dr.r, 0, 255)) + 256 * Math.round(ct(255 * dr.g, 0, 255)) + Math.round(ct(255 * dr.b, 0, 255));
	}
	getHexString(e = Ye) {
		return ("000000" + this.getHex(e).toString(16)).slice(-6);
	}
	getHSL(e, t = Et.workingColorSpace) {
		Et.fromWorkingColorSpace(dr.copy(this), t);
		let n = dr.r, r = dr.g, i = dr.b, a = Math.max(n, r, i), o = Math.min(n, r, i), s, c, l = (o + a) / 2;
		if (o === a) s = 0, c = 0;
		else {
			let e = a - o;
			switch (c = l <= .5 ? e / (a + o) : e / (2 - a - o), a) {
				case n:
					s = (r - i) / e + (r < i ? 6 : 0);
					break;
				case r:
					s = (i - n) / e + 2;
					break;
				case i: s = (n - r) / e + 4;
			}
			s /= 6;
		}
		return e.h = s, e.s = c, e.l = l, e;
	}
	getRGB(e, t = Et.workingColorSpace) {
		return Et.fromWorkingColorSpace(dr.copy(this), t), e.r = dr.r, e.g = dr.g, e.b = dr.b, e;
	}
	getStyle(e = Ye) {
		Et.fromWorkingColorSpace(dr.copy(this), e);
		let t = dr.r, n = dr.g, r = dr.b;
		return e === "srgb" ? `rgb(${Math.round(255 * t)},${Math.round(255 * n)},${Math.round(255 * r)})` : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
	}
	offsetHSL(e, t, n) {
		return this.getHSL(sr), this.setHSL(sr.h + e, sr.s + t, sr.l + n);
	}
	add(e) {
		return this.r += e.r, this.g += e.g, this.b += e.b, this;
	}
	addColors(e, t) {
		return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
	}
	addScalar(e) {
		return this.r += e, this.g += e, this.b += e, this;
	}
	sub(e) {
		return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
	}
	multiply(e) {
		return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
	}
	multiplyScalar(e) {
		return this.r *= e, this.g *= e, this.b *= e, this;
	}
	lerp(e, t) {
		return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
	}
	lerpColors(e, t, n) {
		return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
	}
	lerpHSL(e, t) {
		this.getHSL(sr), e.getHSL(cr);
		let n = ut(sr.h, cr.h, t), r = ut(sr.s, cr.s, t), i = ut(sr.l, cr.l, t);
		return this.setHSL(n, r, i), this;
	}
	setFromVector3(e) {
		return this.r = e.x, this.g = e.y, this.b = e.z, this;
	}
	applyMatrix3(e) {
		let t = this.r, n = this.g, r = this.b, i = e.elements;
		return this.r = i[0] * t + i[3] * n + i[6] * r, this.g = i[1] * t + i[4] * n + i[7] * r, this.b = i[2] * t + i[5] * n + i[8] * r, this;
	}
	equals(e) {
		return e.r === this.r && e.g === this.g && e.b === this.b;
	}
	fromArray(e, t = 0) {
		return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
	}
	fromBufferAttribute(e, t) {
		return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
	}
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r, yield this.g, yield this.b;
	}
};
var dr = new ur();
ur.NAMES = or;
var fr = 0;
var pr = class extends rt {
	constructor() {
		super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: fr++ }), this.uuid = st(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ur(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = $e, this.stencilZFail = $e, this.stencilZPass = $e, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
	}
	get alphaTest() {
		return this._alphaTest;
	}
	set alphaTest(e) {
		this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
	}
	onBeforeRender() {}
	onBeforeCompile() {}
	customProgramCacheKey() {
		return this.onBeforeCompile.toString();
	}
	setValues(e) {
		if (e !== void 0) for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
				continue;
			}
			let r = this[t];
			r === void 0 ? console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`) : r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		t && (e = {
			textures: {},
			images: {}
		});
		let n = { metadata: {
			version: 4.6,
			type: "Material",
			generator: "Material.toJSON"
		} };
		function r(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
		if (n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== Infinity && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (n.blending = this.blending), this.side !== 0 && (n.side = this.side), !0 === this.vertexColors && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), !0 === this.transparent && (n.transparent = !0), this.blendSrc !== 204 && (n.blendSrc = this.blendSrc), this.blendDst !== 205 && (n.blendDst = this.blendDst), this.blendEquation !== 100 && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== 3 && (n.depthFunc = this.depthFunc), !1 === this.depthTest && (n.depthTest = this.depthTest), !1 === this.depthWrite && (n.depthWrite = this.depthWrite), !1 === this.colorWrite && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== 519 && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== 7680 && (n.stencilFail = this.stencilFail), this.stencilZFail !== 7680 && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== 7680 && (n.stencilZPass = this.stencilZPass), !0 === this.stencilWrite && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), !0 === this.polygonOffset && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), !0 === this.dithering && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), !0 === this.alphaHash && (n.alphaHash = !0), !0 === this.alphaToCoverage && (n.alphaToCoverage = !0), !0 === this.premultipliedAlpha && (n.premultipliedAlpha = !0), !0 === this.forceSinglePass && (n.forceSinglePass = !0), !0 === this.wireframe && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), !0 === this.flatShading && (n.flatShading = !0), !1 === this.visible && (n.visible = !1), !1 === this.toneMapped && (n.toneMapped = !1), !1 === this.fog && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData), t) {
			let t = r(e.textures), i = r(e.images);
			t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i);
		}
		return n;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
		let t = e.clippingPlanes, n = null;
		if (t !== null) {
			let e = t.length;
			n = Array(e);
			for (let r = 0; r !== e; ++r) n[r] = t[r].clone();
		}
		return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	set needsUpdate(e) {
		!0 === e && this.version++;
	}
	onBuild() {
		console.warn("Material: onBuild() has been removed.");
	}
};
var mr = class extends pr {
	constructor(e) {
		super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new ur(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new On(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
	}
};
var gr = new z();
var _r = new R();
var vr = 0;
var yr = class {
	constructor(e, t, n = !1) {
		if (Array.isArray(e)) throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");
		this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: vr++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e === void 0 ? 0 : e.length / t, this.normalized = n, this.usage = et, this.updateRanges = [], this.gpuType = Pe, this.version = 0;
	}
	onUploadCallback() {}
	set needsUpdate(e) {
		!0 === e && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	copy(e) {
		return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
	}
	copyAt(e, t, n) {
		e *= this.itemSize, n *= t.itemSize;
		for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	copyArray(e) {
		return this.array.set(e), this;
	}
	applyMatrix3(e) {
		if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) _r.fromBufferAttribute(this, t), _r.applyMatrix3(e), this.setXY(t, _r.x, _r.y);
		else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) gr.fromBufferAttribute(this, t), gr.applyMatrix3(e), this.setXYZ(t, gr.x, gr.y, gr.z);
		return this;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.count; t < n; t++) gr.fromBufferAttribute(this, t), gr.applyMatrix4(e), this.setXYZ(t, gr.x, gr.y, gr.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) gr.fromBufferAttribute(this, t), gr.applyNormalMatrix(e), this.setXYZ(t, gr.x, gr.y, gr.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) gr.fromBufferAttribute(this, t), gr.transformDirection(e), this.setXYZ(t, gr.x, gr.y, gr.z);
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	getComponent(e, t) {
		let n = this.array[e * this.itemSize + t];
		return this.normalized && (n = dt(n, this.array)), n;
	}
	setComponent(e, t, n) {
		return this.normalized && (n = ft(n, this.array)), this.array[e * this.itemSize + t] = n, this;
	}
	getX(e) {
		let t = this.array[e * this.itemSize];
		return this.normalized && (t = dt(t, this.array)), t;
	}
	setX(e, t) {
		return this.normalized && (t = ft(t, this.array)), this.array[e * this.itemSize] = t, this;
	}
	getY(e) {
		let t = this.array[e * this.itemSize + 1];
		return this.normalized && (t = dt(t, this.array)), t;
	}
	setY(e, t) {
		return this.normalized && (t = ft(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
	}
	getZ(e) {
		let t = this.array[e * this.itemSize + 2];
		return this.normalized && (t = dt(t, this.array)), t;
	}
	setZ(e, t) {
		return this.normalized && (t = ft(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
	}
	getW(e) {
		let t = this.array[e * this.itemSize + 3];
		return this.normalized && (t = dt(t, this.array)), t;
	}
	setW(e, t) {
		return this.normalized && (t = ft(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
	}
	setXY(e, t, n) {
		return e *= this.itemSize, this.normalized && (t = ft(t, this.array), n = ft(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e *= this.itemSize, this.normalized && (t = ft(t, this.array), n = ft(n, this.array), r = ft(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e *= this.itemSize, this.normalized && (t = ft(t, this.array), n = ft(n, this.array), r = ft(r, this.array), i = ft(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = i, this;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	clone() {
		return new this.constructor(this.array, this.itemSize).copy(this);
	}
	toJSON() {
		let e = {
			itemSize: this.itemSize,
			type: this.array.constructor.name,
			array: Array.from(this.array),
			normalized: this.normalized
		};
		return this.name !== "" && (e.name = this.name), this.usage !== 35044 && (e.usage = this.usage), e;
	}
};
var br = class extends yr {
	constructor(e, t, n) {
		super(new Uint16Array(e), t, n);
	}
};
var xr = class extends yr {
	constructor(e, t, n) {
		super(new Uint32Array(e), t, n);
	}
};
var Sr = class extends yr {
	constructor(e, t, n) {
		super(new Float32Array(e), t, n);
	}
};
var Cr = 0;
var wr = new vn();
var Tr = new Gn();
var Er = new z();
var Dr = new Wt();
var Or = new Wt();
var kr = new z();
var Ar = class e extends rt {
	constructor() {
		super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Cr++ }), this.uuid = st(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
			start: 0,
			count: Infinity
		}, this.userData = {};
	}
	getIndex() {
		return this.index;
	}
	setIndex(e) {
		return Array.isArray(e) ? this.index = new (ht(e) ? xr : br)(e, 1) : this.index = e, this;
	}
	setIndirect(e) {
		return this.indirect = e, this;
	}
	getIndirect() {
		return this.indirect;
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	setAttribute(e, t) {
		return this.attributes[e] = t, this;
	}
	deleteAttribute(e) {
		return delete this.attributes[e], this;
	}
	hasAttribute(e) {
		return this.attributes[e] !== void 0;
	}
	addGroup(e, t, n = 0) {
		this.groups.push({
			start: e,
			count: t,
			materialIndex: n
		});
	}
	clearGroups() {
		this.groups = [];
	}
	setDrawRange(e, t) {
		this.drawRange.start = e, this.drawRange.count = t;
	}
	applyMatrix4(e) {
		let t = this.attributes.position;
		t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
		let n = this.attributes.normal;
		if (n !== void 0) {
			let t = new pt().getNormalMatrix(e);
			n.applyNormalMatrix(t), n.needsUpdate = !0;
		}
		let r = this.attributes.tangent;
		return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
	}
	applyQuaternion(e) {
		return wr.makeRotationFromQuaternion(e), this.applyMatrix4(wr), this;
	}
	rotateX(e) {
		return wr.makeRotationX(e), this.applyMatrix4(wr), this;
	}
	rotateY(e) {
		return wr.makeRotationY(e), this.applyMatrix4(wr), this;
	}
	rotateZ(e) {
		return wr.makeRotationZ(e), this.applyMatrix4(wr), this;
	}
	translate(e, t, n) {
		return wr.makeTranslation(e, t, n), this.applyMatrix4(wr), this;
	}
	scale(e, t, n) {
		return wr.makeScale(e, t, n), this.applyMatrix4(wr), this;
	}
	lookAt(e) {
		return Tr.lookAt(e), Tr.updateMatrix(), this.applyMatrix4(Tr.matrix), this;
	}
	center() {
		return this.computeBoundingBox(), this.boundingBox.getCenter(Er).negate(), this.translate(Er.x, Er.y, Er.z), this;
	}
	setFromPoints(e) {
		let t = this.getAttribute("position");
		if (t === void 0) {
			let t = [];
			for (let n = 0, r = e.length; n < r; n++) {
				let r = e[n];
				t.push(r.x, r.y, r.z || 0);
			}
			this.setAttribute("position", new Sr(t, 3));
		} else {
			let n = Math.min(e.length, t.count);
			for (let r = 0; r < n; r++) {
				let n = e[r];
				t.setXYZ(r, n.x, n.y, n.z || 0);
			}
			e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
		}
		return this;
	}
	computeBoundingBox() {
		this.boundingBox === null && (this.boundingBox = new Wt());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), void this.boundingBox.set(new z(-Infinity, -Infinity, -Infinity), new z(Infinity, Infinity, Infinity));
		if (e !== void 0) {
			if (this.boundingBox.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
				let n = t[e];
				Dr.setFromBufferAttribute(n), this.morphTargetsRelative ? (kr.addVectors(this.boundingBox.min, Dr.min), this.boundingBox.expandByPoint(kr), kr.addVectors(this.boundingBox.max, Dr.max), this.boundingBox.expandByPoint(kr)) : (this.boundingBox.expandByPoint(Dr.min), this.boundingBox.expandByPoint(Dr.max));
			}
		} else this.boundingBox.makeEmpty();
		(isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error("THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
	}
	computeBoundingSphere() {
		this.boundingSphere === null && (this.boundingSphere = new ln());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), void this.boundingSphere.set(new z(), Infinity);
		if (e) {
			let n = this.boundingSphere.center;
			if (Dr.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
				let n = t[e];
				Or.setFromBufferAttribute(n), this.morphTargetsRelative ? (kr.addVectors(Dr.min, Or.min), Dr.expandByPoint(kr), kr.addVectors(Dr.max, Or.max), Dr.expandByPoint(kr)) : (Dr.expandByPoint(Or.min), Dr.expandByPoint(Or.max));
			}
			Dr.getCenter(n);
			let r = 0;
			for (let t = 0, i = e.count; t < i; t++) kr.fromBufferAttribute(e, t), r = Math.max(r, n.distanceToSquared(kr));
			if (t) for (let i = 0, a = t.length; i < a; i++) {
				let a = t[i], o = this.morphTargetsRelative;
				for (let t = 0, i = a.count; t < i; t++) kr.fromBufferAttribute(a, t), o && (Er.fromBufferAttribute(e, t), kr.add(Er)), r = Math.max(r, n.distanceToSquared(kr));
			}
			this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error("THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeTangents() {
		let e = this.index, t = this.attributes;
		if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
		let n = t.position, r = t.normal, i = t.uv;
		!1 === this.hasAttribute("tangent") && this.setAttribute("tangent", new yr(new Float32Array(4 * n.count), 4));
		let a = this.getAttribute("tangent"), o = [], s = [];
		for (let e = 0; e < n.count; e++) o[e] = new z(), s[e] = new z();
		let c = new z(), l = new z(), u = new z(), d = new R(), f = new R(), p = new R(), m = new z(), h = new z();
		function g(e, t, r) {
			c.fromBufferAttribute(n, e), l.fromBufferAttribute(n, t), u.fromBufferAttribute(n, r), d.fromBufferAttribute(i, e), f.fromBufferAttribute(i, t), p.fromBufferAttribute(i, r), l.sub(c), u.sub(c), f.sub(d), p.sub(d);
			let a = 1 / (f.x * p.y - p.x * f.y);
			isFinite(a) && (m.copy(l).multiplyScalar(p.y).addScaledVector(u, -f.y).multiplyScalar(a), h.copy(u).multiplyScalar(f.x).addScaledVector(l, -p.x).multiplyScalar(a), o[e].add(m), o[t].add(m), o[r].add(m), s[e].add(h), s[t].add(h), s[r].add(h));
		}
		let _ = this.groups;
		_.length === 0 && (_ = [{
			start: 0,
			count: e.count
		}]);
		for (let t = 0, n = _.length; t < n; ++t) {
			let n = _[t], r = n.start;
			for (let t = r, i = r + n.count; t < i; t += 3) g(e.getX(t + 0), e.getX(t + 1), e.getX(t + 2));
		}
		let v = new z(), y = new z(), b = new z(), x = new z();
		function S(e) {
			b.fromBufferAttribute(r, e), x.copy(b);
			let t = o[e];
			v.copy(t), v.sub(b.multiplyScalar(b.dot(t))).normalize(), y.crossVectors(x, t);
			let n = y.dot(s[e]) < 0 ? -1 : 1;
			a.setXYZW(e, v.x, v.y, v.z, n);
		}
		for (let t = 0, n = _.length; t < n; ++t) {
			let n = _[t], r = n.start;
			for (let t = r, i = r + n.count; t < i; t += 3) S(e.getX(t + 0)), S(e.getX(t + 1)), S(e.getX(t + 2));
		}
	}
	computeVertexNormals() {
		let e = this.index, t = this.getAttribute("position");
		if (t !== void 0) {
			let n = this.getAttribute("normal");
			if (n === void 0) n = new yr(new Float32Array(3 * t.count), 3), this.setAttribute("normal", n);
			else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
			let r = new z(), i = new z(), a = new z(), o = new z(), s = new z(), c = new z(), l = new z(), u = new z();
			if (e) for (let d = 0, f = e.count; d < f; d += 3) {
				let f = e.getX(d + 0), p = e.getX(d + 1), m = e.getX(d + 2);
				r.fromBufferAttribute(t, f), i.fromBufferAttribute(t, p), a.fromBufferAttribute(t, m), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), o.fromBufferAttribute(n, f), s.fromBufferAttribute(n, p), c.fromBufferAttribute(n, m), o.add(l), s.add(l), c.add(l), n.setXYZ(f, o.x, o.y, o.z), n.setXYZ(p, s.x, s.y, s.z), n.setXYZ(m, c.x, c.y, c.z);
			}
			else for (let e = 0, o = t.count; e < o; e += 3) r.fromBufferAttribute(t, e + 0), i.fromBufferAttribute(t, e + 1), a.fromBufferAttribute(t, e + 2), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), n.setXYZ(e + 0, l.x, l.y, l.z), n.setXYZ(e + 1, l.x, l.y, l.z), n.setXYZ(e + 2, l.x, l.y, l.z);
			this.normalizeNormals(), n.needsUpdate = !0;
		}
	}
	normalizeNormals() {
		let e = this.attributes.normal;
		for (let t = 0, n = e.count; t < n; t++) kr.fromBufferAttribute(e, t), kr.normalize(), e.setXYZ(t, kr.x, kr.y, kr.z);
	}
	toNonIndexed() {
		function t(e, t) {
			let n = e.array, r = e.itemSize, i = e.normalized, a = new n.constructor(t.length * r), o = 0, s = 0;
			for (let i = 0, c = t.length; i < c; i++) {
				o = e.isInterleavedBufferAttribute ? t[i] * e.data.stride + e.offset : t[i] * r;
				for (let e = 0; e < r; e++) a[s++] = n[o++];
			}
			return new yr(a, r, i);
		}
		if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
		let n = new e(), r = this.index.array, i = this.attributes;
		for (let e in i) {
			let a = t(i[e], r);
			n.setAttribute(e, a);
		}
		let a = this.morphAttributes;
		for (let e in a) {
			let i = [], o = a[e];
			for (let e = 0, n = o.length; e < n; e++) {
				let n = t(o[e], r);
				i.push(n);
			}
			n.morphAttributes[e] = i;
		}
		n.morphTargetsRelative = this.morphTargetsRelative;
		let o = this.groups;
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e];
			n.addGroup(t.start, t.count, t.materialIndex);
		}
		return n;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.6,
			type: "BufferGeometry",
			generator: "BufferGeometry.toJSON"
		} };
		if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
			let t = this.parameters;
			for (let n in t) t[n] !== void 0 && (e[n] = t[n]);
			return e;
		}
		e.data = { attributes: {} };
		let t = this.index;
		t !== null && (e.data.index = {
			type: t.array.constructor.name,
			array: Array.prototype.slice.call(t.array)
		});
		let n = this.attributes;
		for (let t in n) {
			let r = n[t];
			e.data.attributes[t] = r.toJSON(e.data);
		}
		let r = {}, i = !1;
		for (let t in this.morphAttributes) {
			let n = this.morphAttributes[t], a = [];
			for (let t = 0, r = n.length; t < r; t++) {
				let r = n[t];
				a.push(r.toJSON(e.data));
			}
			a.length > 0 && (r[t] = a, i = !0);
		}
		i && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
		let a = this.groups;
		a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
		let o = this.boundingSphere;
		return o !== null && (e.data.boundingSphere = {
			center: o.center.toArray(),
			radius: o.radius
		}), e;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
		let t = {};
		this.name = e.name;
		let n = e.index;
		n !== null && this.setIndex(n.clone());
		let r = e.attributes;
		for (let e in r) {
			let n = r[e];
			this.setAttribute(e, n.clone(t));
		}
		let i = e.morphAttributes;
		for (let e in i) {
			let n = [], r = i[e];
			for (let e = 0, i = r.length; e < i; e++) n.push(r[e].clone(t));
			this.morphAttributes[e] = n;
		}
		this.morphTargetsRelative = e.morphTargetsRelative;
		let a = e.groups;
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e];
			this.addGroup(t.start, t.count, t.materialIndex);
		}
		let o = e.boundingBox;
		o !== null && (this.boundingBox = o.clone());
		let s = e.boundingSphere;
		return s !== null && (this.boundingSphere = s.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
var jr = new vn();
var Mr = new _n();
var Nr = new ln();
var Pr = new z();
var Fr = new z();
var Ir = new z();
var Lr = new z();
var Rr = new z();
var zr = new z();
var Br = new z();
var Vr = new z();
var Hr = class extends Gn {
	constructor(e = new Ar(), t = new mr()) {
		super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
	getVertexPosition(e, t) {
		let n = this.geometry, r = n.attributes.position, i = n.morphAttributes.position, a = n.morphTargetsRelative;
		t.fromBufferAttribute(r, e);
		let o = this.morphTargetInfluences;
		if (i && o) {
			zr.set(0, 0, 0);
			for (let n = 0, r = i.length; n < r; n++) {
				let r = o[n], s = i[n];
				r !== 0 && (Rr.fromBufferAttribute(s, e), a ? zr.addScaledVector(Rr, r) : zr.addScaledVector(Rr.sub(t), r));
			}
			t.add(zr);
		}
		return t;
	}
	raycast(e, t) {
		let n = this.geometry, r = this.material, i = this.matrixWorld;
		if (r !== void 0) {
			if (n.boundingSphere === null && n.computeBoundingSphere(), Nr.copy(n.boundingSphere), Nr.applyMatrix4(i), Mr.copy(e.ray).recast(e.near), !1 === Nr.containsPoint(Mr.origin) && (Mr.intersectSphere(Nr, Pr) === null || Mr.origin.distanceToSquared(Pr) > (e.far - e.near) ** 2)) return;
			jr.copy(i).invert(), Mr.copy(e.ray).applyMatrix4(jr), n.boundingBox !== null && !1 === Mr.intersectsBox(n.boundingBox) || this._computeIntersections(e, t, Mr);
		}
	}
	_computeIntersections(e, t, n) {
		let r, i = this.geometry, a = this.material, o = i.index, s = i.attributes.position, c = i.attributes.uv, l = i.attributes.uv1, u = i.attributes.normal, d = i.groups, f = i.drawRange;
		if (o !== null) if (Array.isArray(a)) for (let i = 0, s = d.length; i < s; i++) {
			let s = d[i], p = a[s.materialIndex];
			for (let i = Math.max(s.start, f.start), a = Math.min(o.count, Math.min(s.start + s.count, f.start + f.count)); i < a; i += 3) r = Ur(this, p, e, n, c, l, u, o.getX(i), o.getX(i + 1), o.getX(i + 2)), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = s.materialIndex, t.push(r));
		}
		else for (let i = Math.max(0, f.start), s = Math.min(o.count, f.start + f.count); i < s; i += 3) r = Ur(this, a, e, n, c, l, u, o.getX(i), o.getX(i + 1), o.getX(i + 2)), r && (r.faceIndex = Math.floor(i / 3), t.push(r));
		else if (s !== void 0) if (Array.isArray(a)) for (let i = 0, o = d.length; i < o; i++) {
			let o = d[i], p = a[o.materialIndex];
			for (let i = Math.max(o.start, f.start), a = Math.min(s.count, Math.min(o.start + o.count, f.start + f.count)); i < a; i += 3) r = Ur(this, p, e, n, c, l, u, i, i + 1, i + 2), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = o.materialIndex, t.push(r));
		}
		else for (let i = Math.max(0, f.start), o = Math.min(s.count, f.start + f.count); i < o; i += 3) r = Ur(this, a, e, n, c, l, u, i, i + 1, i + 2), r && (r.faceIndex = Math.floor(i / 3), t.push(r));
	}
};
function Ur(e, t, n, r, i, a, o, s, c, l) {
	e.getVertexPosition(s, Fr), e.getVertexPosition(c, Ir), e.getVertexPosition(l, Lr);
	let u = function(e, t, n, r, i, a, o, s) {
		let c;
		if (c = t.side === 1 ? r.intersectTriangle(o, a, i, !0, s) : r.intersectTriangle(i, a, o, t.side === 0, s), c === null) return null;
		Vr.copy(s), Vr.applyMatrix4(e.matrixWorld);
		let l = n.ray.origin.distanceTo(Vr);
		return l < n.near || l > n.far ? null : {
			distance: l,
			point: Vr.clone(),
			object: e
		};
	}(e, t, n, r, Fr, Ir, Lr, Br);
	if (u) {
		let e = new z();
		ar.getBarycoord(Br, Fr, Ir, Lr, e), i && (u.uv = ar.getInterpolatedAttribute(i, s, c, l, e, new R())), a && (u.uv1 = ar.getInterpolatedAttribute(a, s, c, l, e, new R())), o && (u.normal = ar.getInterpolatedAttribute(o, s, c, l, e, new z()), u.normal.dot(r.direction) > 0 && u.normal.multiplyScalar(-1));
		let t = {
			a: s,
			b: c,
			c: l,
			normal: new z(),
			materialIndex: 0
		};
		ar.getNormal(Fr, Ir, Lr, t.normal), u.face = t, u.barycoord = e;
	}
	return u;
}
var Wr = class e extends Ar {
	constructor(e = 1, t = 1, n = 1, r = 1, i = 1, a = 1) {
		super(), this.type = "BoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			widthSegments: r,
			heightSegments: i,
			depthSegments: a
		};
		let o = this;
		r = Math.floor(r), i = Math.floor(i), a = Math.floor(a);
		let s = [], c = [], l = [], u = [], d = 0, f = 0;
		function p(e, t, n, r, i, a, p, m, h, g, _) {
			let v = a / h, y = p / g, b = a / 2, x = p / 2, S = m / 2, C = h + 1, w = g + 1, T = 0, E = 0, D = new z();
			for (let a = 0; a < w; a++) {
				let o = a * y - x;
				for (let s = 0; s < C; s++) D[e] = (s * v - b) * r, D[t] = o * i, D[n] = S, c.push(D.x, D.y, D.z), D[e] = 0, D[t] = 0, D[n] = m > 0 ? 1 : -1, l.push(D.x, D.y, D.z), u.push(s / h), u.push(1 - a / g), T += 1;
			}
			for (let e = 0; e < g; e++) for (let t = 0; t < h; t++) {
				let n = d + t + C * e, r = d + t + C * (e + 1), i = d + (t + 1) + C * (e + 1), a = d + (t + 1) + C * e;
				s.push(n, r, a), s.push(r, i, a), E += 6;
			}
			o.addGroup(f, E, _), f += E, d += T;
		}
		p("z", "y", "x", -1, -1, n, t, e, a, i, 0), p("z", "y", "x", 1, -1, n, t, -e, a, i, 1), p("x", "z", "y", 1, 1, e, n, t, r, a, 2), p("x", "z", "y", 1, -1, e, n, -t, r, a, 3), p("x", "y", "z", 1, -1, e, t, n, r, i, 4), p("x", "y", "z", -1, -1, e, t, -n, r, i, 5), this.setIndex(s), this.setAttribute("position", new Sr(c, 3)), this.setAttribute("normal", new Sr(l, 3)), this.setAttribute("uv", new Sr(u, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
	}
};
function Gr(e) {
	let t = {};
	for (let n in e) {
		t[n] = {};
		for (let r in e[n]) {
			let i = e[n][r];
			i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[n][r] = null) : t[n][r] = i.clone() : Array.isArray(i) ? t[n][r] = i.slice() : t[n][r] = i;
		}
	}
	return t;
}
function Kr(e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = Gr(e[n]);
		for (let e in r) t[e] = r[e];
	}
	return t;
}
function qr(e) {
	let t = e.getRenderTarget();
	return t === null ? e.outputColorSpace : !0 === t.isXRRenderTarget ? t.texture.colorSpace : Et.workingColorSpace;
}
var Jr = {
	clone: Gr,
	merge: Kr
};
var Yr = class extends pr {
	constructor(e) {
		super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", this.fragmentShader = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
			clipCullDistance: !1,
			multiDraw: !1
		}, this.defaultAttributeValues = {
			color: [
				1,
				1,
				1
			],
			uv: [0, 0],
			uv1: [0, 0]
		}, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Gr(e.uniforms), this.uniformsGroups = function(e) {
			let t = [];
			for (let n = 0; n < e.length; n++) t.push(e[n].clone());
			return t;
		}(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		t.glslVersion = this.glslVersion, t.uniforms = {};
		for (let n in this.uniforms) {
			let r = this.uniforms[n].value;
			r && r.isTexture ? t.uniforms[n] = {
				type: "t",
				value: r.toJSON(e).uuid
			} : r && r.isColor ? t.uniforms[n] = {
				type: "c",
				value: r.getHex()
			} : r && r.isVector2 ? t.uniforms[n] = {
				type: "v2",
				value: r.toArray()
			} : r && r.isVector3 ? t.uniforms[n] = {
				type: "v3",
				value: r.toArray()
			} : r && r.isVector4 ? t.uniforms[n] = {
				type: "v4",
				value: r.toArray()
			} : r && r.isMatrix3 ? t.uniforms[n] = {
				type: "m3",
				value: r.toArray()
			} : r && r.isMatrix4 ? t.uniforms[n] = {
				type: "m4",
				value: r.toArray()
			} : t.uniforms[n] = { value: r };
		}
		Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
		let n = {};
		for (let e in this.extensions) !0 === this.extensions[e] && (n[e] = !0);
		return Object.keys(n).length > 0 && (t.extensions = n), t;
	}
};
var Xr = class extends Gn {
	constructor() {
		super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new vn(), this.projectionMatrix = new vn(), this.projectionMatrixInverse = new vn(), this.coordinateSystem = nt;
	}
	copy(e, t) {
		return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
	}
	getWorldDirection(e) {
		return super.getWorldDirection(e).negate();
	}
	updateMatrixWorld(e) {
		super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
	}
	updateWorldMatrix(e, t) {
		super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
var Zr = new z();
var Qr = new R();
var $r = new R();
var ei = class extends Xr {
	constructor(e = 50, t = 1, n = .1, r = 2e3) {
		super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
	}
	setFocalLength(e) {
		let t = .5 * this.getFilmHeight() / e;
		this.fov = 2 * ot * Math.atan(t), this.updateProjectionMatrix();
	}
	getFocalLength() {
		let e = Math.tan(.5 * at * this.fov);
		return .5 * this.getFilmHeight() / e;
	}
	getEffectiveFOV() {
		return 2 * ot * Math.atan(Math.tan(.5 * at * this.fov) / this.zoom);
	}
	getFilmWidth() {
		return this.filmGauge * Math.min(this.aspect, 1);
	}
	getFilmHeight() {
		return this.filmGauge / Math.max(this.aspect, 1);
	}
	getViewBounds(e, t, n) {
		Zr.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), t.set(Zr.x, Zr.y).multiplyScalar(-e / Zr.z), Zr.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), n.set(Zr.x, Zr.y).multiplyScalar(-e / Zr.z);
	}
	getViewSize(e, t) {
		return this.getViewBounds(e, Qr, $r), t.subVectors($r, Qr);
	}
	setViewOffset(e, t, n, r, i, a) {
		this.aspect = e / t, this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = this.near, t = e * Math.tan(.5 * at * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, i = -.5 * r, a = this.view;
		if (this.view !== null && this.view.enabled) {
			let e = a.fullWidth, o = a.fullHeight;
			i += a.offsetX * r / e, t -= a.offsetY * n / o, r *= a.width / e, n *= a.height / o;
		}
		let o = this.filmOffset;
		o !== 0 && (i += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(i, i + r, t, t - n, e, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
	}
};
var ti = -90;
var ni = class extends Gn {
	constructor(e, t, n) {
		super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
		let r = new ei(ti, 1, e, t);
		r.layers = this.layers, this.add(r);
		let i = new ei(ti, 1, e, t);
		i.layers = this.layers, this.add(i);
		let a = new ei(ti, 1, e, t);
		a.layers = this.layers, this.add(a);
		let o = new ei(ti, 1, e, t);
		o.layers = this.layers, this.add(o);
		let s = new ei(ti, 1, e, t);
		s.layers = this.layers, this.add(s);
		let c = new ei(ti, 1, e, t);
		c.layers = this.layers, this.add(c);
	}
	updateCoordinateSystem() {
		let e = this.coordinateSystem, t = this.children.concat(), [n, r, i, a, o, s] = t;
		for (let e of t) this.remove(e);
		if (e === 2e3) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), i.up.set(0, 0, -1), i.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), s.up.set(0, 1, 0), s.lookAt(0, 0, -1);
		else {
			if (e !== 2001) throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
			n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), i.up.set(0, 0, 1), i.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), s.up.set(0, -1, 0), s.lookAt(0, 0, -1);
		}
		for (let e of t) this.add(e), e.updateMatrixWorld();
	}
	update(e, t) {
		this.parent === null && this.updateMatrixWorld();
		let { renderTarget: n, activeMipmapLevel: r } = this;
		this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
		let [i, a, o, s, c, l] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), p = e.xr.enabled;
		e.xr.enabled = !1;
		let m = n.texture.generateMipmaps;
		n.texture.generateMipmaps = !1, e.setRenderTarget(n, 0, r), e.render(t, i), e.setRenderTarget(n, 1, r), e.render(t, a), e.setRenderTarget(n, 2, r), e.render(t, o), e.setRenderTarget(n, 3, r), e.render(t, s), e.setRenderTarget(n, 4, r), e.render(t, c), n.texture.generateMipmaps = m, e.setRenderTarget(n, 5, r), e.render(t, l), e.setRenderTarget(u, d, f), e.xr.enabled = p, n.texture.needsPMREMUpdate = !0;
	}
};
var ri = class extends Ft {
	constructor(e = [], t = 301, n, r, i, a, o, s, c, l) {
		super(e, t, n, r, i, a, o, s, c, l), this.isCubeTexture = !0, this.flipY = !1;
	}
	get images() {
		return this.image;
	}
	set images(e) {
		this.image = e;
	}
};
var ii = class extends Rt {
	constructor(e = 1, t = {}) {
		super(e, e, t), this.isWebGLCubeRenderTarget = !0;
		let n = {
			width: e,
			height: e,
			depth: 1
		}, r = [
			n,
			n,
			n,
			n,
			n,
			n
		];
		this.texture = new ri(r, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = t.generateMipmaps !== void 0 && t.generateMipmaps, this.texture.minFilter = t.minFilter === void 0 ? Te : t.minFilter;
	}
	fromEquirectangularTexture(e, t) {
		this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
		let n = {
			uniforms: { tEquirect: { value: null } },
			vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			",
			fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			"
		}, r = new Wr(5, 5, 5), i = new Yr({
			name: "CubemapFromEquirect",
			uniforms: Gr(n.uniforms),
			vertexShader: n.vertexShader,
			fragmentShader: n.fragmentShader,
			side: 1,
			blending: 0
		});
		i.uniforms.tEquirect.value = t;
		let a = new Hr(r, i), o = t.minFilter;
		return t.minFilter === 1008 && (t.minFilter = 1006), new ni(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
	}
	clear(e, t = !0, n = !0, r = !0) {
		let i = e.getRenderTarget();
		for (let i = 0; i < 6; i++) e.setRenderTarget(this, i), e.clear(t, n, r);
		e.setRenderTarget(i);
	}
};
var ai = class extends Gn {
	constructor() {
		super(), this.isGroup = !0, this.type = "Group";
	}
};
var oi = { type: "move" };
var si = class {
	constructor() {
		this._targetRay = null, this._grip = null, this._hand = null;
	}
	getHandSpace() {
		return this._hand === null && (this._hand = new ai(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
	}
	getTargetRaySpace() {
		return this._targetRay === null && (this._targetRay = new ai(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new z(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new z()), this._targetRay;
	}
	getGripSpace() {
		return this._grip === null && (this._grip = new ai(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new z(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new z()), this._grip;
	}
	dispatchEvent(e) {
		return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
	}
	connect(e) {
		if (e && e.hand) {
			let t = this._hand;
			if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
		}
		return this.dispatchEvent({
			type: "connected",
			data: e
		}), this;
	}
	disconnect(e) {
		return this.dispatchEvent({
			type: "disconnected",
			data: e
		}), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
	}
	update(e, t, n) {
		let r = null, i = null, a = null, o = this._targetRay, s = this._grip, c = this._hand;
		if (e && t.session.visibilityState !== "visible-blurred") {
			if (c && e.hand) {
				a = !0;
				for (let r of e.hand.values()) {
					let e = t.getJointPose(r, n), i = this._getHandJoint(c, r);
					e !== null && (i.matrix.fromArray(e.transform.matrix), i.matrix.decompose(i.position, i.rotation, i.scale), i.matrixWorldNeedsUpdate = !0, i.jointRadius = e.radius), i.visible = e !== null;
				}
				let r = c.joints["index-finger-tip"], i = c.joints["thumb-tip"], o = r.position.distanceTo(i.position), s = .02, l = .005;
				c.inputState.pinching && o > s + l ? (c.inputState.pinching = !1, this.dispatchEvent({
					type: "pinchend",
					handedness: e.handedness,
					target: this
				})) : !c.inputState.pinching && o <= s - l && (c.inputState.pinching = !0, this.dispatchEvent({
					type: "pinchstart",
					handedness: e.handedness,
					target: this
				}));
			} else s !== null && e.gripSpace && (i = t.getPose(e.gripSpace, n), i !== null && (s.matrix.fromArray(i.transform.matrix), s.matrix.decompose(s.position, s.rotation, s.scale), s.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(i.linearVelocity)) : s.hasLinearVelocity = !1, i.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(i.angularVelocity)) : s.hasAngularVelocity = !1));
			o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && i !== null && (r = i), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(oi)));
		}
		return o !== null && (o.visible = r !== null), s !== null && (s.visible = i !== null), c !== null && (c.visible = a !== null), this;
	}
	_getHandJoint(e, t) {
		if (e.joints[t.jointName] === void 0) {
			let n = new ai();
			n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
		}
		return e.joints[t.jointName];
	}
};
var ci = class extends Gn {
	constructor() {
		super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new On(), this.environmentIntensity = 1, this.environmentRotation = new On(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	copy(e, t) {
		return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
	}
};
var ui = new z();
var di = new z();
var fi = new pt();
var pi = class {
	constructor(e = new z(1, 0, 0), t = 0) {
		this.isPlane = !0, this.normal = e, this.constant = t;
	}
	set(e, t) {
		return this.normal.copy(e), this.constant = t, this;
	}
	setComponents(e, t, n, r) {
		return this.normal.set(e, t, n), this.constant = r, this;
	}
	setFromNormalAndCoplanarPoint(e, t) {
		return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
	}
	setFromCoplanarPoints(e, t, n) {
		let r = ui.subVectors(n, t).cross(di.subVectors(e, t)).normalize();
		return this.setFromNormalAndCoplanarPoint(r, e), this;
	}
	copy(e) {
		return this.normal.copy(e.normal), this.constant = e.constant, this;
	}
	normalize() {
		let e = 1 / this.normal.length();
		return this.normal.multiplyScalar(e), this.constant *= e, this;
	}
	negate() {
		return this.constant *= -1, this.normal.negate(), this;
	}
	distanceToPoint(e) {
		return this.normal.dot(e) + this.constant;
	}
	distanceToSphere(e) {
		return this.distanceToPoint(e.center) - e.radius;
	}
	projectPoint(e, t) {
		return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
	}
	intersectLine(e, t) {
		let n = e.delta(ui), r = this.normal.dot(n);
		if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
		let i = -(e.start.dot(this.normal) + this.constant) / r;
		return i < 0 || i > 1 ? null : t.copy(e.start).addScaledVector(n, i);
	}
	intersectsLine(e) {
		let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
		return t < 0 && n > 0 || n < 0 && t > 0;
	}
	intersectsBox(e) {
		return e.intersectsPlane(this);
	}
	intersectsSphere(e) {
		return e.intersectsPlane(this);
	}
	coplanarPoint(e) {
		return e.copy(this.normal).multiplyScalar(-this.constant);
	}
	applyMatrix4(e, t) {
		let n = t || fi.getNormalMatrix(e), r = this.coplanarPoint(ui).applyMatrix4(e), i = this.normal.applyMatrix3(n).normalize();
		return this.constant = -r.dot(i), this;
	}
	translate(e) {
		return this.constant -= e.dot(this.normal), this;
	}
	equals(e) {
		return e.normal.equals(this.normal) && e.constant === this.constant;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
var mi = new ln();
var hi = new z();
var gi = class {
	constructor(e = new pi(), t = new pi(), n = new pi(), r = new pi(), i = new pi(), a = new pi()) {
		this.planes = [
			e,
			t,
			n,
			r,
			i,
			a
		];
	}
	set(e, t, n, r, i, a) {
		let o = this.planes;
		return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(a), this;
	}
	copy(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
		return this;
	}
	setFromProjectionMatrix(e, t = 2e3) {
		let n = this.planes, r = e.elements, i = r[0], a = r[1], o = r[2], s = r[3], c = r[4], l = r[5], u = r[6], d = r[7], f = r[8], p = r[9], m = r[10], h = r[11], g = r[12], _ = r[13], v = r[14], y = r[15];
		if (n[0].setComponents(s - i, d - c, h - f, y - g).normalize(), n[1].setComponents(s + i, d + c, h + f, y + g).normalize(), n[2].setComponents(s + a, d + l, h + p, y + _).normalize(), n[3].setComponents(s - a, d - l, h - p, y - _).normalize(), n[4].setComponents(s - o, d - u, h - m, y - v).normalize(), t === 2e3) n[5].setComponents(s + o, d + u, h + m, y + v).normalize();
		else {
			if (t !== 2001) throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
			n[5].setComponents(o, u, m, v).normalize();
		}
		return this;
	}
	intersectsObject(e) {
		if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
		else {
			let t = e.geometry;
			t.boundingSphere === null && t.computeBoundingSphere(), mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
		}
		return this.intersectsSphere(mi);
	}
	intersectsSprite(e) {
		return mi.center.set(0, 0, 0), mi.radius = .7071067811865476, mi.applyMatrix4(e.matrixWorld), this.intersectsSphere(mi);
	}
	intersectsSphere(e) {
		let t = this.planes, n = e.center, r = -e.radius;
		for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(n) < r) return !1;
		return !0;
	}
	intersectsBox(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) {
			let r = t[n];
			if (hi.x = r.normal.x > 0 ? e.max.x : e.min.x, hi.y = r.normal.y > 0 ? e.max.y : e.min.y, hi.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(hi) < 0) return !1;
		}
		return !0;
	}
	containsPoint(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
		return !0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
var vi = class extends Ft {
	constructor(e, t, n = 1014, r, i, a, o = 1003, s = 1003, c, l = 1026) {
		if (l !== 1026 && l !== 1027) throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
		super(null, r, i, a, o, s, l, n, c), this.isDepthTexture = !0, this.image = {
			width: e,
			height: t
		}, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
	}
	copy(e) {
		return super.copy(e), this.source = new Mt(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
	}
};
var yi = class {
	constructor() {
		this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
	}
	getPoint() {
		console.warn("THREE.Curve: .getPoint() not implemented.");
	}
	getPointAt(e, t) {
		let n = this.getUtoTmapping(e);
		return this.getPoint(n, t);
	}
	getPoints(e = 5) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
		return t;
	}
	getSpacedPoints(e = 5) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
		return t;
	}
	getLength() {
		let e = this.getLengths();
		return e[e.length - 1];
	}
	getLengths(e = this.arcLengthDivisions) {
		if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
		this.needsUpdate = !1;
		let t = [], n, r = this.getPoint(0), i = 0;
		t.push(0);
		for (let a = 1; a <= e; a++) n = this.getPoint(a / e), i += n.distanceTo(r), t.push(i), r = n;
		return this.cacheArcLengths = t, t;
	}
	updateArcLengths() {
		this.needsUpdate = !0, this.getLengths();
	}
	getUtoTmapping(e, t = null) {
		let n = this.getLengths(), r = 0, i = n.length, a;
		a = t || e * n[i - 1];
		let o, s = 0, c = i - 1;
		for (; s <= c;) if (r = Math.floor(s + (c - s) / 2), o = n[r] - a, o < 0) s = r + 1;
		else {
			if (!(o > 0)) {
				c = r;
				break;
			}
			c = r - 1;
		}
		if (r = c, n[r] === a) return r / (i - 1);
		let l = n[r];
		return (r + (a - l) / (n[r + 1] - l)) / (i - 1);
	}
	getTangent(e, t) {
		let n = 1e-4, r = e - n, i = e + n;
		r < 0 && (r = 0), i > 1 && (i = 1);
		let a = this.getPoint(r), o = this.getPoint(i), s = t || (a.isVector2 ? new R() : new z());
		return s.copy(o).sub(a).normalize(), s;
	}
	getTangentAt(e, t) {
		let n = this.getUtoTmapping(e);
		return this.getTangent(n, t);
	}
	computeFrenetFrames(e, t = !1) {
		let n = new z(), r = [], i = [], a = [], o = new z(), s = new vn();
		for (let t = 0; t <= e; t++) {
			let n = t / e;
			r[t] = this.getTangentAt(n, new z());
		}
		i[0] = new z(), a[0] = new z();
		let c = Number.MAX_VALUE, l = Math.abs(r[0].x), u = Math.abs(r[0].y), d = Math.abs(r[0].z);
		l <= c && (c = l, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(r[0], n).normalize(), i[0].crossVectors(r[0], o), a[0].crossVectors(r[0], i[0]);
		for (let t = 1; t <= e; t++) {
			if (i[t] = i[t - 1].clone(), a[t] = a[t - 1].clone(), o.crossVectors(r[t - 1], r[t]), o.length() > 2 ** -52) {
				o.normalize();
				let e = Math.acos(ct(r[t - 1].dot(r[t]), -1, 1));
				i[t].applyMatrix4(s.makeRotationAxis(o, e));
			}
			a[t].crossVectors(r[t], i[t]);
		}
		if (!0 === t) {
			let t = Math.acos(ct(i[0].dot(i[e]), -1, 1));
			t /= e, r[0].dot(o.crossVectors(i[0], i[e])) > 0 && (t = -t);
			for (let n = 1; n <= e; n++) i[n].applyMatrix4(s.makeRotationAxis(r[n], t * n)), a[n].crossVectors(r[n], i[n]);
		}
		return {
			tangents: r,
			normals: i,
			binormals: a
		};
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.arcLengthDivisions = e.arcLengthDivisions, this;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.6,
			type: "Curve",
			generator: "Curve.toJSON"
		} };
		return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
	}
	fromJSON(e) {
		return this.arcLengthDivisions = e.arcLengthDivisions, this;
	}
};
var bi = class extends yi {
	constructor(e = 0, t = 0, n = 1, r = 1, i = 0, a = 2 * Math.PI, o = !1, s = 0) {
		super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = i, this.aEndAngle = a, this.aClockwise = o, this.aRotation = s;
	}
	getPoint(e, t = new R()) {
		let n = t, r = 2 * Math.PI, i = this.aEndAngle - this.aStartAngle, a = Math.abs(i) < 2 ** -52;
		for (; i < 0;) i += r;
		for (; i > r;) i -= r;
		i < 2 ** -52 && (i = a ? 0 : r), !0 !== this.aClockwise || a || (i === r ? i = -r : i -= r);
		let o = this.aStartAngle + e * i, s = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
		if (this.aRotation !== 0) {
			let e = Math.cos(this.aRotation), t = Math.sin(this.aRotation), n = s - this.aX, r = c - this.aY;
			s = n * e - r * t + this.aX, c = n * t + r * e + this.aY;
		}
		return n.set(s, c);
	}
	copy(e) {
		return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
	}
};
var xi = class extends bi {
	constructor(e, t, n, r, i, a) {
		super(e, t, n, n, r, i, a), this.isArcCurve = !0, this.type = "ArcCurve";
	}
};
function Si() {
	let e = 0, t = 0, n = 0, r = 0;
	function i(i, a, o, s) {
		e = i, t = o, n = -3 * i + 3 * a - 2 * o - s, r = 2 * i - 2 * a + o + s;
	}
	return {
		initCatmullRom: function(e, t, n, r, a) {
			i(t, n, a * (n - e), a * (r - t));
		},
		initNonuniformCatmullRom: function(e, t, n, r, a, o, s) {
			let c = (t - e) / a - (n - e) / (a + o) + (n - t) / o, l = (n - t) / o - (r - t) / (o + s) + (r - n) / s;
			c *= o, l *= o, i(t, n, c, l);
		},
		calc: function(i) {
			let a = i * i;
			return e + t * i + n * a + a * i * r;
		}
	};
}
var Ci = new z();
var wi = new Si();
var Ti = new Si();
var Ei = new Si();
var Di = class extends yi {
	constructor(e = [], t = !1, n = "centripetal", r = .5) {
		super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
	}
	getPoint(e, t = new z()) {
		let n = t, r = this.points, i = r.length, a = (i - +!this.closed) * e, o, s, c = Math.floor(a), l = a - c;
		this.closed ? c += c > 0 ? 0 : (Math.floor(Math.abs(c) / i) + 1) * i : l === 0 && c === i - 1 && (c = i - 2, l = 1), this.closed || c > 0 ? o = r[(c - 1) % i] : (Ci.subVectors(r[0], r[1]).add(r[0]), o = Ci);
		let u = r[c % i], d = r[(c + 1) % i];
		if (this.closed || c + 2 < i ? s = r[(c + 2) % i] : (Ci.subVectors(r[i - 1], r[i - 2]).add(r[i - 1]), s = Ci), this.curveType === "centripetal" || this.curveType === "chordal") {
			let e = this.curveType === "chordal" ? .5 : .25, t = o.distanceToSquared(u) ** +e, n = u.distanceToSquared(d) ** +e, r = d.distanceToSquared(s) ** +e;
			n < 1e-4 && (n = 1), t < 1e-4 && (t = n), r < 1e-4 && (r = n), wi.initNonuniformCatmullRom(o.x, u.x, d.x, s.x, t, n, r), Ti.initNonuniformCatmullRom(o.y, u.y, d.y, s.y, t, n, r), Ei.initNonuniformCatmullRom(o.z, u.z, d.z, s.z, t, n, r);
		} else this.curveType === "catmullrom" && (wi.initCatmullRom(o.x, u.x, d.x, s.x, this.tension), Ti.initCatmullRom(o.y, u.y, d.y, s.y, this.tension), Ei.initCatmullRom(o.z, u.z, d.z, s.z, this.tension));
		return n.set(wi.calc(l), Ti.calc(l), Ei.calc(l)), n;
	}
	copy(e) {
		super.copy(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(n.clone());
		}
		return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
	}
	toJSON() {
		let e = super.toJSON();
		e.points = [];
		for (let t = 0, n = this.points.length; t < n; t++) {
			let n = this.points[t];
			e.points.push(n.toArray());
		}
		return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(new z().fromArray(n));
		}
		return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
	}
};
function Oi(e, t, n, r, i) {
	let a = .5 * (r - t), o = .5 * (i - n), s = e * e;
	return (2 * n - 2 * r + a + o) * (e * s) + (-3 * n + 3 * r - 2 * a - o) * s + a * e + n;
}
function ki(e, t, n, r) {
	return function(e, t) {
		let n = 1 - e;
		return n * n * t;
	}(e, t) + function(e, t) {
		return 2 * (1 - e) * e * t;
	}(e, n) + function(e, t) {
		return e * e * t;
	}(e, r);
}
function Ai(e, t, n, r, i) {
	return function(e, t) {
		let n = 1 - e;
		return n * n * n * t;
	}(e, t) + function(e, t) {
		let n = 1 - e;
		return 3 * n * n * e * t;
	}(e, n) + function(e, t) {
		return 3 * (1 - e) * e * e * t;
	}(e, r) + function(e, t) {
		return e * e * e * t;
	}(e, i);
}
var ji = class extends yi {
	constructor(e = new R(), t = new R(), n = new R(), r = new R()) {
		super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
	}
	getPoint(e, t = new R()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
		return n.set(Ai(e, r.x, i.x, a.x, o.x), Ai(e, r.y, i.y, a.y, o.y)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
	}
};
var Mi = class extends yi {
	constructor(e = new z(), t = new z(), n = new z(), r = new z()) {
		super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
	}
	getPoint(e, t = new z()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
		return n.set(Ai(e, r.x, i.x, a.x, o.x), Ai(e, r.y, i.y, a.y, o.y), Ai(e, r.z, i.z, a.z, o.z)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
	}
};
var Ni = class extends yi {
	constructor(e = new R(), t = new R()) {
		super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
	}
	getPoint(e, t = new R()) {
		let n = t;
		return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
	}
	getPointAt(e, t) {
		return this.getPoint(e, t);
	}
	getTangent(e, t = new R()) {
		return t.subVectors(this.v2, this.v1).normalize();
	}
	getTangentAt(e, t) {
		return this.getTangent(e, t);
	}
	copy(e) {
		return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
var Pi = class extends yi {
	constructor(e = new z(), t = new z()) {
		super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
	}
	getPoint(e, t = new z()) {
		let n = t;
		return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
	}
	getPointAt(e, t) {
		return this.getPoint(e, t);
	}
	getTangent(e, t = new z()) {
		return t.subVectors(this.v2, this.v1).normalize();
	}
	getTangentAt(e, t) {
		return this.getTangent(e, t);
	}
	copy(e) {
		return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
var Fi = class extends yi {
	constructor(e = new R(), t = new R(), n = new R()) {
		super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
	}
	getPoint(e, t = new R()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2;
		return n.set(ki(e, r.x, i.x, a.x), ki(e, r.y, i.y, a.y)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
var Ii = class extends yi {
	constructor(e = new z(), t = new z(), n = new z()) {
		super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
	}
	getPoint(e, t = new z()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2;
		return n.set(ki(e, r.x, i.x, a.x), ki(e, r.y, i.y, a.y), ki(e, r.z, i.z, a.z)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
var Li = class extends yi {
	constructor(e = []) {
		super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
	}
	getPoint(e, t = new R()) {
		let n = t, r = this.points, i = (r.length - 1) * e, a = Math.floor(i), o = i - a, s = r[a === 0 ? a : a - 1], c = r[a], l = r[a > r.length - 2 ? r.length - 1 : a + 1], u = r[a > r.length - 3 ? r.length - 1 : a + 2];
		return n.set(Oi(o, s.x, c.x, l.x, u.x), Oi(o, s.y, c.y, l.y, u.y)), n;
	}
	copy(e) {
		super.copy(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(n.clone());
		}
		return this;
	}
	toJSON() {
		let e = super.toJSON();
		e.points = [];
		for (let t = 0, n = this.points.length; t < n; t++) {
			let n = this.points[t];
			e.points.push(n.toArray());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(new R().fromArray(n));
		}
		return this;
	}
};
var Ri = Object.freeze({
	__proto__: null,
	ArcCurve: xi,
	CatmullRomCurve3: Di,
	CubicBezierCurve: ji,
	CubicBezierCurve3: Mi,
	EllipseCurve: bi,
	LineCurve: Ni,
	LineCurve3: Pi,
	QuadraticBezierCurve: Fi,
	QuadraticBezierCurve3: Ii,
	SplineCurve: Li
});
var Wi = class e extends Ar {
	constructor(e = 1, t = 1, n = 1, r = 32, i = 1, a = !1, o = 0, s = 2 * Math.PI) {
		super(), this.type = "CylinderGeometry", this.parameters = {
			radiusTop: e,
			radiusBottom: t,
			height: n,
			radialSegments: r,
			heightSegments: i,
			openEnded: a,
			thetaStart: o,
			thetaLength: s
		};
		let c = this;
		r = Math.floor(r), i = Math.floor(i);
		let l = [], u = [], d = [], f = [], p = 0, m = [], h = n / 2, g = 0;
		function _(n) {
			let i = p, a = new R(), m = new z(), _ = 0, v = !0 === n ? e : t, y = !0 === n ? 1 : -1;
			for (let e = 1; e <= r; e++) u.push(0, h * y, 0), d.push(0, y, 0), f.push(.5, .5), p++;
			let b = p;
			for (let e = 0; e <= r; e++) {
				let t = e / r * s + o, n = Math.cos(t), i = Math.sin(t);
				m.x = v * i, m.y = h * y, m.z = v * n, u.push(m.x, m.y, m.z), d.push(0, y, 0), a.x = .5 * n + .5, a.y = .5 * i * y + .5, f.push(a.x, a.y), p++;
			}
			for (let e = 0; e < r; e++) {
				let t = i + e, r = b + e;
				!0 === n ? l.push(r, r + 1, t) : l.push(r + 1, r, t), _ += 3;
			}
			c.addGroup(g, _, !0 === n ? 1 : 2), g += _;
		}
		(function() {
			let a = new z(), _ = new z(), v = 0, y = (t - e) / n;
			for (let c = 0; c <= i; c++) {
				let l = [], g = c / i, v = g * (t - e) + e;
				for (let e = 0; e <= r; e++) {
					let t = e / r, i = t * s + o, c = Math.sin(i), m = Math.cos(i);
					_.x = v * c, _.y = -g * n + h, _.z = v * m, u.push(_.x, _.y, _.z), a.set(c, y, m).normalize(), d.push(a.x, a.y, a.z), f.push(t, 1 - g), l.push(p++);
				}
				m.push(l);
			}
			for (let n = 0; n < r; n++) for (let r = 0; r < i; r++) {
				let a = m[r][n], o = m[r + 1][n], s = m[r + 1][n + 1], c = m[r][n + 1];
				(e > 0 || r !== 0) && (l.push(a, o, c), v += 3), (t > 0 || r !== i - 1) && (l.push(o, s, c), v += 3);
			}
			c.addGroup(g, v, 0), g += v;
		})(), !1 === a && (e > 0 && _(!0), t > 0 && _(!1)), this.setIndex(l), this.setAttribute("position", new Sr(u, 3)), this.setAttribute("normal", new Sr(d, 3)), this.setAttribute("uv", new Sr(f, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
	}
};
var Pa = class e extends Ar {
	constructor(e = 1, t = 1, n = 1, r = 1) {
		super(), this.type = "PlaneGeometry", this.parameters = {
			width: e,
			height: t,
			widthSegments: n,
			heightSegments: r
		};
		let i = e / 2, a = t / 2, o = Math.floor(n), s = Math.floor(r), c = o + 1, l = s + 1, u = e / o, d = t / s, f = [], p = [], m = [], h = [];
		for (let e = 0; e < l; e++) {
			let t = e * d - a;
			for (let n = 0; n < c; n++) {
				let r = n * u - i;
				p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s);
			}
		}
		for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) {
			let n = t + c * e, r = t + c * (e + 1), i = t + 1 + c * (e + 1), a = t + 1 + c * e;
			f.push(n, r, a), f.push(r, i, a);
		}
		this.setIndex(f), this.setAttribute("position", new Sr(p, 3)), this.setAttribute("normal", new Sr(m, 3)), this.setAttribute("uv", new Sr(h, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.widthSegments, t.heightSegments);
	}
};
var La = class e extends Ar {
	constructor(e = 1, t = 32, n = 16, r = 0, i = 2 * Math.PI, a = 0, o = Math.PI) {
		super(), this.type = "SphereGeometry", this.parameters = {
			radius: e,
			widthSegments: t,
			heightSegments: n,
			phiStart: r,
			phiLength: i,
			thetaStart: a,
			thetaLength: o
		}, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
		let s = Math.min(a + o, Math.PI), c = 0, l = [], u = new z(), d = new z(), f = [], p = [], m = [], h = [];
		for (let f = 0; f <= n; f++) {
			let g = [], _ = f / n, v = 0;
			f === 0 && a === 0 ? v = .5 / t : f === n && s === Math.PI && (v = -.5 / t);
			for (let n = 0; n <= t; n++) {
				let s = n / t;
				u.x = -e * Math.cos(r + s * i) * Math.sin(a + _ * o), u.y = e * Math.cos(a + _ * o), u.z = e * Math.sin(r + s * i) * Math.sin(a + _ * o), p.push(u.x, u.y, u.z), d.copy(u).normalize(), m.push(d.x, d.y, d.z), h.push(s + v, 1 - _), g.push(c++);
			}
			l.push(g);
		}
		for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
			let t = l[e][r + 1], i = l[e][r], o = l[e + 1][r], c = l[e + 1][r + 1];
			(e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c);
		}
		this.setIndex(f), this.setAttribute("position", new Sr(p, 3)), this.setAttribute("normal", new Sr(m, 3)), this.setAttribute("uv", new Sr(h, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
	}
};
var za = class e extends Ar {
	constructor(e = 1, t = .4, n = 12, r = 48, i = 2 * Math.PI) {
		super(), this.type = "TorusGeometry", this.parameters = {
			radius: e,
			tube: t,
			radialSegments: n,
			tubularSegments: r,
			arc: i
		}, n = Math.floor(n), r = Math.floor(r);
		let a = [], o = [], s = [], c = [], l = new z(), u = new z(), d = new z();
		for (let a = 0; a <= n; a++) for (let f = 0; f <= r; f++) {
			let p = f / r * i, m = a / n * Math.PI * 2;
			u.x = (e + t * Math.cos(m)) * Math.cos(p), u.y = (e + t * Math.cos(m)) * Math.sin(p), u.z = t * Math.sin(m), o.push(u.x, u.y, u.z), l.x = e * Math.cos(p), l.y = e * Math.sin(p), d.subVectors(u, l).normalize(), s.push(d.x, d.y, d.z), c.push(f / r), c.push(a / n);
		}
		for (let e = 1; e <= n; e++) for (let t = 1; t <= r; t++) {
			let n = (r + 1) * e + t - 1, i = (r + 1) * (e - 1) + t - 1, o = (r + 1) * (e - 1) + t, s = (r + 1) * e + t;
			a.push(n, i, s), a.push(i, o, s);
		}
		this.setIndex(a), this.setAttribute("position", new Sr(o, 3)), this.setAttribute("normal", new Sr(s, 3)), this.setAttribute("uv", new Sr(c, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
	}
};
var Va = class e extends Ar {
	constructor(e = new Ii(new z(-1, -1, 0), new z(-1, 1, 0), new z(1, 1, 0)), t = 64, n = 1, r = 8, i = !1) {
		super(), this.type = "TubeGeometry", this.parameters = {
			path: e,
			tubularSegments: t,
			radius: n,
			radialSegments: r,
			closed: i
		};
		let a = e.computeFrenetFrames(t, i);
		this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
		let o = new z(), s = new z(), c = new R(), l = new z(), u = [], d = [], f = [], p = [];
		function m(i) {
			l = e.getPointAt(i / t, l);
			let c = a.normals[i], f = a.binormals[i];
			for (let e = 0; e <= r; e++) {
				let t = e / r * Math.PI * 2, i = Math.sin(t), a = -Math.cos(t);
				s.x = a * c.x + i * f.x, s.y = a * c.y + i * f.y, s.z = a * c.z + i * f.z, s.normalize(), d.push(s.x, s.y, s.z), o.x = l.x + n * s.x, o.y = l.y + n * s.y, o.z = l.z + n * s.z, u.push(o.x, o.y, o.z);
			}
		}
		(function() {
			for (let e = 0; e < t; e++) m(e);
			m(!1 === i ? t : 0), function() {
				for (let e = 0; e <= t; e++) for (let n = 0; n <= r; n++) c.x = e / t, c.y = n / r, f.push(c.x, c.y);
			}(), function() {
				for (let e = 1; e <= t; e++) for (let t = 1; t <= r; t++) {
					let n = (r + 1) * (e - 1) + (t - 1), i = (r + 1) * e + (t - 1), a = (r + 1) * e + t, o = (r + 1) * (e - 1) + t;
					p.push(n, i, o), p.push(i, a, o);
				}
			}();
		})(), this.setIndex(p), this.setAttribute("position", new Sr(u, 3)), this.setAttribute("normal", new Sr(d, 3)), this.setAttribute("uv", new Sr(f, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.path = this.parameters.path.toJSON(), e;
	}
	static fromJSON(t) {
		return new e(new Ri[t.path.type]().fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed);
	}
};
var Wa = class extends pr {
	constructor(e) {
		super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
	}
};
var Ga = class extends pr {
	constructor(e) {
		super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
	}
};
var co = class extends Xr {
	constructor(e = -1, t = 1, n = 1, r = -1, i = .1, a = 2e3) {
		super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = i, this.far = a, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
	}
	setViewOffset(e, t, n, r, i, a) {
		this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2, i = n - e, a = n + e, o = r + t, s = r - t;
		if (this.view !== null && this.view.enabled) {
			let e = (this.right - this.left) / this.view.fullWidth / this.zoom, t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
			i += e * this.view.offsetX, a = i + e * this.view.width, o -= t * this.view.offsetY, s = o - t * this.view.height;
		}
		this.projectionMatrix.makeOrthographic(i, a, o, s, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
	}
};
var lo = class extends ei {
	constructor(e = []) {
		super(), this.isArrayCamera = !0, this.cameras = e, this.index = 0;
	}
};
function vo(e, t, n, r) {
	let i = function(e) {
		switch (e) {
			case Oe:
			case ke: return {
				byteLength: 1,
				components: 1
			};
			case je:
			case Ae:
			case Fe: return {
				byteLength: 2,
				components: 1
			};
			case L:
			case Ie: return {
				byteLength: 2,
				components: 4
			};
			case Ne:
			case Me:
			case Pe: return {
				byteLength: 4,
				components: 1
			};
			case Le: return {
				byteLength: 4,
				components: 3
			};
		}
		throw Error(`Unknown texture type ${e}.`);
	}(r);
	switch (n) {
		case 1021:
		case 1024: return e * t;
		case 1025: return e * t * 2;
		case Be:
		case Ve: return e * t / i.components * i.byteLength;
		case 1030:
		case 1031: return e * t * 2 / i.components * i.byteLength;
		case 1022: return e * t * 3 / i.components * i.byteLength;
		case Re:
		case 1033: return e * t * 4 / i.components * i.byteLength;
		case 33776:
		case 33777: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case 33778:
		case 33779: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case 35841:
		case 35843: return Math.max(e, 16) * Math.max(t, 8) / 4;
		case 35840:
		case 35842: return Math.max(e, 8) * Math.max(t, 8) / 2;
		case 36196:
		case 37492: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case 37496:
		case 37808: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case 37809: return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
		case 37810: return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
		case 37811: return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
		case 37812: return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
		case 37813: return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
		case 37814: return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
		case 37815: return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
		case 37816: return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
		case 37817: return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
		case 37818: return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
		case 37819: return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
		case 37820: return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
		case 37821: return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
		case 36492:
		case 36494:
		case 36495: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
		case 36283:
		case 36284: return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
		case 36285:
		case 36286: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
	}
	throw Error(`Unable to determine texture byte length for ${n} format.`);
}
function yo() {
	let e = null, t = !1, n = null, r = null;
	function i(t, a) {
		n(t, a), r = e.requestAnimationFrame(i);
	}
	return {
		start: function() {
			!0 !== t && n !== null && (r = e.requestAnimationFrame(i), t = !0);
		},
		stop: function() {
			e.cancelAnimationFrame(r), t = !1;
		},
		setAnimationLoop: function(e) {
			n = e;
		},
		setContext: function(t) {
			e = t;
		}
	};
}
function bo(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		get: function(e) {
			return e.isInterleavedBufferAttribute && (e = e.data), t.get(e);
		},
		remove: function(n) {
			n.isInterleavedBufferAttribute && (n = n.data);
			let r = t.get(n);
			r && (e.deleteBuffer(r.buffer), t.delete(n));
		},
		update: function(n, r) {
			if (n.isInterleavedBufferAttribute && (n = n.data), n.isGLBufferAttribute) {
				let e = t.get(n);
				(!e || e.version < n.version) && t.set(n, {
					buffer: n.buffer,
					type: n.type,
					bytesPerElement: n.elementSize,
					version: n.version
				});
				return;
			}
			let i = t.get(n);
			if (i === void 0) t.set(n, function(t, n) {
				let r = t.array, i = t.usage, a = r.byteLength, o = e.createBuffer(), s;
				if (e.bindBuffer(n, o), e.bufferData(n, r, i), t.onUploadCallback(), r instanceof Float32Array) s = e.FLOAT;
				else if (r instanceof Uint16Array) s = t.isFloat16BufferAttribute ? e.HALF_FLOAT : e.UNSIGNED_SHORT;
				else if (r instanceof Int16Array) s = e.SHORT;
				else if (r instanceof Uint32Array) s = e.UNSIGNED_INT;
				else if (r instanceof Int32Array) s = e.INT;
				else if (r instanceof Int8Array) s = e.BYTE;
				else if (r instanceof Uint8Array) s = e.UNSIGNED_BYTE;
				else {
					if (!(r instanceof Uint8ClampedArray)) throw Error("THREE.WebGLAttributes: Unsupported buffer data format: " + r);
					s = e.UNSIGNED_BYTE;
				}
				return {
					buffer: o,
					type: s,
					bytesPerElement: r.BYTES_PER_ELEMENT,
					version: t.version,
					size: a
				};
			}(n, r));
			else if (i.version < n.version) {
				if (i.size !== n.array.byteLength) throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
				(function(t, n, r) {
					let i = n.array, a = n.updateRanges;
					if (e.bindBuffer(r, t), a.length === 0) e.bufferSubData(r, 0, i);
					else {
						a.sort(((e, t) => e.start - t.start));
						let t = 0;
						for (let e = 1; e < a.length; e++) {
							let n = a[t], r = a[e];
							r.start <= n.start + n.count + 1 ? n.count = Math.max(n.count, r.start + r.count - n.start) : (++t, a[t] = r);
						}
						a.length = t + 1;
						for (let t = 0, n = a.length; t < n; t++) {
							let n = a[t];
							e.bufferSubData(r, n.start * i.BYTES_PER_ELEMENT, i, n.start, n.count);
						}
						n.clearUpdateRanges();
					}
					n.onUploadCallback();
				})(i.buffer, n, r), i.version = n.version;
			}
		}
	};
}
var xo = {
	alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",
	alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif",
	alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",
	alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif",
	alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif",
	aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif",
	aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif",
	batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif",
	batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif",
	begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif",
	beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif",
	bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated",
	iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif",
	bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif",
	clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif",
	clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
	clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif",
	clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif",
	color_fragment: "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif",
	color_pars_fragment: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif",
	color_pars_vertex: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif",
	color_vertex: "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif",
	common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",
	cube_uv_reflection_fragment: "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif",
	defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif",
	displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif",
	displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",
	emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
	emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif",
	colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
	colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",
	envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif",
	envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif",
	envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif",
	envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif",
	envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif",
	envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif",
	fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif",
	fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif",
	fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
	fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif",
	gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}",
	lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif",
	lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",
	lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert",
	lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif",
	lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
	lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon",
	lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
	lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong",
	lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",
	lights_physical_pars_fragment: "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n	return fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",
	lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif",
	lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif",
	lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",
	logdepthbuf_fragment: "#if defined( USE_LOGDEPTHBUF )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
	logdepthbuf_pars_fragment: "#if defined( USE_LOGDEPTHBUF )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_pars_vertex: "#ifdef USE_LOGDEPTHBUF\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_vertex: "#ifdef USE_LOGDEPTHBUF\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif",
	map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif",
	map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif",
	map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
	map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif",
	metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif",
	morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif",
	morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif",
	morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
	morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif",
	morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
	normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;",
	normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
	normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
	normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
	normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif",
	normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif",
	clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif",
	clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",
	clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif",
	iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif",
	opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",
	packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}",
	premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif",
	project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
	dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
	dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif",
	roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif",
	roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif",
	shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		float hard_shadow = step( compare , distribution.x );\n		if (hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x ;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif",
	shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif",
	shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif",
	shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}",
	skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
	skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif",
	skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
	skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif",
	specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif",
	specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif",
	tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
	tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
	transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",
	transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif",
	uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
	uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
	uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",
	worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif",
	background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
	background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	backgroundCube_frag: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
	depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}",
	distanceRGBA_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
	distanceRGBA_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}",
	equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
	equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
	meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
	meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
	meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}",
	meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}",
	meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
	points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}",
	sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
};
var B = {
	common: {
		diffuse: { value: new ur(16777215) },
		opacity: { value: 1 },
		map: { value: null },
		mapTransform: { value: new pt() },
		alphaMap: { value: null },
		alphaMapTransform: { value: new pt() },
		alphaTest: { value: 0 }
	},
	specularmap: {
		specularMap: { value: null },
		specularMapTransform: { value: new pt() }
	},
	envmap: {
		envMap: { value: null },
		envMapRotation: { value: new pt() },
		flipEnvMap: { value: -1 },
		reflectivity: { value: 1 },
		ior: { value: 1.5 },
		refractionRatio: { value: .98 }
	},
	aomap: {
		aoMap: { value: null },
		aoMapIntensity: { value: 1 },
		aoMapTransform: { value: new pt() }
	},
	lightmap: {
		lightMap: { value: null },
		lightMapIntensity: { value: 1 },
		lightMapTransform: { value: new pt() }
	},
	bumpmap: {
		bumpMap: { value: null },
		bumpMapTransform: { value: new pt() },
		bumpScale: { value: 1 }
	},
	normalmap: {
		normalMap: { value: null },
		normalMapTransform: { value: new pt() },
		normalScale: { value: new R(1, 1) }
	},
	displacementmap: {
		displacementMap: { value: null },
		displacementMapTransform: { value: new pt() },
		displacementScale: { value: 1 },
		displacementBias: { value: 0 }
	},
	emissivemap: {
		emissiveMap: { value: null },
		emissiveMapTransform: { value: new pt() }
	},
	metalnessmap: {
		metalnessMap: { value: null },
		metalnessMapTransform: { value: new pt() }
	},
	roughnessmap: {
		roughnessMap: { value: null },
		roughnessMapTransform: { value: new pt() }
	},
	gradientmap: { gradientMap: { value: null } },
	fog: {
		fogDensity: { value: 25e-5 },
		fogNear: { value: 1 },
		fogFar: { value: 2e3 },
		fogColor: { value: new ur(16777215) }
	},
	lights: {
		ambientLightColor: { value: [] },
		lightProbe: { value: [] },
		directionalLights: {
			value: [],
			properties: {
				direction: {},
				color: {}
			}
		},
		directionalLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		directionalShadowMap: { value: [] },
		directionalShadowMatrix: { value: [] },
		spotLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				direction: {},
				distance: {},
				coneCos: {},
				penumbraCos: {},
				decay: {}
			}
		},
		spotLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		spotLightMap: { value: [] },
		spotShadowMap: { value: [] },
		spotLightMatrix: { value: [] },
		pointLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				decay: {},
				distance: {}
			}
		},
		pointLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {},
				shadowCameraNear: {},
				shadowCameraFar: {}
			}
		},
		pointShadowMap: { value: [] },
		pointShadowMatrix: { value: [] },
		hemisphereLights: {
			value: [],
			properties: {
				direction: {},
				skyColor: {},
				groundColor: {}
			}
		},
		rectAreaLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				width: {},
				height: {}
			}
		},
		ltc_1: { value: null },
		ltc_2: { value: null }
	},
	points: {
		diffuse: { value: new ur(16777215) },
		opacity: { value: 1 },
		size: { value: 1 },
		scale: { value: 1 },
		map: { value: null },
		alphaMap: { value: null },
		alphaMapTransform: { value: new pt() },
		alphaTest: { value: 0 },
		uvTransform: { value: new pt() }
	},
	sprite: {
		diffuse: { value: new ur(16777215) },
		opacity: { value: 1 },
		center: { value: new R(.5, .5) },
		rotation: { value: 0 },
		map: { value: null },
		mapTransform: { value: new pt() },
		alphaMap: { value: null },
		alphaMapTransform: { value: new pt() },
		alphaTest: { value: 0 }
	}
};
var So = {
	basic: {
		uniforms: Kr([
			B.common,
			B.specularmap,
			B.envmap,
			B.aomap,
			B.lightmap,
			B.fog
		]),
		vertexShader: xo.meshbasic_vert,
		fragmentShader: xo.meshbasic_frag
	},
	lambert: {
		uniforms: Kr([
			B.common,
			B.specularmap,
			B.envmap,
			B.aomap,
			B.lightmap,
			B.emissivemap,
			B.bumpmap,
			B.normalmap,
			B.displacementmap,
			B.fog,
			B.lights,
			{ emissive: { value: new ur(0) } }
		]),
		vertexShader: xo.meshlambert_vert,
		fragmentShader: xo.meshlambert_frag
	},
	phong: {
		uniforms: Kr([
			B.common,
			B.specularmap,
			B.envmap,
			B.aomap,
			B.lightmap,
			B.emissivemap,
			B.bumpmap,
			B.normalmap,
			B.displacementmap,
			B.fog,
			B.lights,
			{
				emissive: { value: new ur(0) },
				specular: { value: new ur(1118481) },
				shininess: { value: 30 }
			}
		]),
		vertexShader: xo.meshphong_vert,
		fragmentShader: xo.meshphong_frag
	},
	standard: {
		uniforms: Kr([
			B.common,
			B.envmap,
			B.aomap,
			B.lightmap,
			B.emissivemap,
			B.bumpmap,
			B.normalmap,
			B.displacementmap,
			B.roughnessmap,
			B.metalnessmap,
			B.fog,
			B.lights,
			{
				emissive: { value: new ur(0) },
				roughness: { value: 1 },
				metalness: { value: 0 },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: xo.meshphysical_vert,
		fragmentShader: xo.meshphysical_frag
	},
	toon: {
		uniforms: Kr([
			B.common,
			B.aomap,
			B.lightmap,
			B.emissivemap,
			B.bumpmap,
			B.normalmap,
			B.displacementmap,
			B.gradientmap,
			B.fog,
			B.lights,
			{ emissive: { value: new ur(0) } }
		]),
		vertexShader: xo.meshtoon_vert,
		fragmentShader: xo.meshtoon_frag
	},
	matcap: {
		uniforms: Kr([
			B.common,
			B.bumpmap,
			B.normalmap,
			B.displacementmap,
			B.fog,
			{ matcap: { value: null } }
		]),
		vertexShader: xo.meshmatcap_vert,
		fragmentShader: xo.meshmatcap_frag
	},
	points: {
		uniforms: Kr([B.points, B.fog]),
		vertexShader: xo.points_vert,
		fragmentShader: xo.points_frag
	},
	dashed: {
		uniforms: Kr([
			B.common,
			B.fog,
			{
				scale: { value: 1 },
				dashSize: { value: 1 },
				totalSize: { value: 2 }
			}
		]),
		vertexShader: xo.linedashed_vert,
		fragmentShader: xo.linedashed_frag
	},
	depth: {
		uniforms: Kr([B.common, B.displacementmap]),
		vertexShader: xo.depth_vert,
		fragmentShader: xo.depth_frag
	},
	normal: {
		uniforms: Kr([
			B.common,
			B.bumpmap,
			B.normalmap,
			B.displacementmap,
			{ opacity: { value: 1 } }
		]),
		vertexShader: xo.meshnormal_vert,
		fragmentShader: xo.meshnormal_frag
	},
	sprite: {
		uniforms: Kr([B.sprite, B.fog]),
		vertexShader: xo.sprite_vert,
		fragmentShader: xo.sprite_frag
	},
	background: {
		uniforms: {
			uvTransform: { value: new pt() },
			t2D: { value: null },
			backgroundIntensity: { value: 1 }
		},
		vertexShader: xo.background_vert,
		fragmentShader: xo.background_frag
	},
	backgroundCube: {
		uniforms: {
			envMap: { value: null },
			flipEnvMap: { value: -1 },
			backgroundBlurriness: { value: 0 },
			backgroundIntensity: { value: 1 },
			backgroundRotation: { value: new pt() }
		},
		vertexShader: xo.backgroundCube_vert,
		fragmentShader: xo.backgroundCube_frag
	},
	cube: {
		uniforms: {
			tCube: { value: null },
			tFlip: { value: -1 },
			opacity: { value: 1 }
		},
		vertexShader: xo.cube_vert,
		fragmentShader: xo.cube_frag
	},
	equirect: {
		uniforms: { tEquirect: { value: null } },
		vertexShader: xo.equirect_vert,
		fragmentShader: xo.equirect_frag
	},
	distanceRGBA: {
		uniforms: Kr([
			B.common,
			B.displacementmap,
			{
				referencePosition: { value: new z() },
				nearDistance: { value: 1 },
				farDistance: { value: 1e3 }
			}
		]),
		vertexShader: xo.distanceRGBA_vert,
		fragmentShader: xo.distanceRGBA_frag
	},
	shadow: {
		uniforms: Kr([
			B.lights,
			B.fog,
			{
				color: { value: new ur(0) },
				opacity: { value: 1 }
			}
		]),
		vertexShader: xo.shadow_vert,
		fragmentShader: xo.shadow_frag
	}
};
So.physical = {
	uniforms: Kr([So.standard.uniforms, {
		clearcoat: { value: 0 },
		clearcoatMap: { value: null },
		clearcoatMapTransform: { value: new pt() },
		clearcoatNormalMap: { value: null },
		clearcoatNormalMapTransform: { value: new pt() },
		clearcoatNormalScale: { value: new R(1, 1) },
		clearcoatRoughness: { value: 0 },
		clearcoatRoughnessMap: { value: null },
		clearcoatRoughnessMapTransform: { value: new pt() },
		dispersion: { value: 0 },
		iridescence: { value: 0 },
		iridescenceMap: { value: null },
		iridescenceMapTransform: { value: new pt() },
		iridescenceIOR: { value: 1.3 },
		iridescenceThicknessMinimum: { value: 100 },
		iridescenceThicknessMaximum: { value: 400 },
		iridescenceThicknessMap: { value: null },
		iridescenceThicknessMapTransform: { value: new pt() },
		sheen: { value: 0 },
		sheenColor: { value: new ur(0) },
		sheenColorMap: { value: null },
		sheenColorMapTransform: { value: new pt() },
		sheenRoughness: { value: 1 },
		sheenRoughnessMap: { value: null },
		sheenRoughnessMapTransform: { value: new pt() },
		transmission: { value: 0 },
		transmissionMap: { value: null },
		transmissionMapTransform: { value: new pt() },
		transmissionSamplerSize: { value: new R() },
		transmissionSamplerMap: { value: null },
		thickness: { value: 0 },
		thicknessMap: { value: null },
		thicknessMapTransform: { value: new pt() },
		attenuationDistance: { value: 0 },
		attenuationColor: { value: new ur(0) },
		specularColor: { value: new ur(1, 1, 1) },
		specularColorMap: { value: null },
		specularColorMapTransform: { value: new pt() },
		specularIntensity: { value: 1 },
		specularIntensityMap: { value: null },
		specularIntensityMapTransform: { value: new pt() },
		anisotropyVector: { value: new R() },
		anisotropyMap: { value: null },
		anisotropyMapTransform: { value: new pt() }
	}]),
	vertexShader: xo.meshphysical_vert,
	fragmentShader: xo.meshphysical_frag
};
var Co = {
	r: 0,
	b: 0,
	g: 0
};
var wo = new On();
var To = new vn();
function Eo(e, t, n, r, i, a, o) {
	let s = new ur(0), c, l, u = !0 === a ? 0 : 1, d = null, f = 0, p = null;
	function m(e) {
		let r = !0 === e.isScene ? e.background : null;
		return r && r.isTexture && (r = (e.backgroundBlurriness > 0 ? n : t).get(r)), r;
	}
	function h(t, n) {
		t.getRGB(Co, qr(e)), r.buffers.color.setClear(Co.r, Co.g, Co.b, n, o);
	}
	return {
		getClearColor: function() {
			return s;
		},
		setClearColor: function(e, t = 1) {
			s.set(e), u = t, h(s, u);
		},
		getClearAlpha: function() {
			return u;
		},
		setClearAlpha: function(e) {
			u = e, h(s, u);
		},
		render: function(t) {
			let n = !1, i = m(t);
			i === null ? h(s, u) : i && i.isColor && (h(i, 1), n = !0);
			let a = e.xr.getEnvironmentBlendMode();
			a === "additive" ? r.buffers.color.setClear(0, 0, 0, 1, o) : a === "alpha-blend" && r.buffers.color.setClear(0, 0, 0, 0, o), (e.autoClear || n) && (r.buffers.depth.setTest(!0), r.buffers.depth.setMask(!0), r.buffers.color.setMask(!0), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
		},
		addToRenderList: function(t, n) {
			let r = m(n);
			r && (r.isCubeTexture || r.mapping === 306) ? (l === void 0 && (l = new Hr(new Wr(1, 1, 1), new Yr({
				name: "BackgroundCubeMaterial",
				uniforms: Gr(So.backgroundCube.uniforms),
				vertexShader: So.backgroundCube.vertexShader,
				fragmentShader: So.backgroundCube.fragmentShader,
				side: 1,
				depthTest: !1,
				depthWrite: !1,
				fog: !1,
				allowOverride: !1
			})), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(e, t, n) {
				this.matrixWorld.copyPosition(n.matrixWorld);
			}, Object.defineProperty(l.material, "envMap", { get: function() {
				return this.uniforms.envMap.value;
			} }), i.update(l)), wo.copy(n.backgroundRotation), wo.x *= -1, wo.y *= -1, wo.z *= -1, r.isCubeTexture && !1 === r.isRenderTargetTexture && (wo.y *= -1, wo.z *= -1), l.material.uniforms.envMap.value = r, l.material.uniforms.flipEnvMap.value = r.isCubeTexture && !1 === r.isRenderTargetTexture ? -1 : 1, l.material.uniforms.backgroundBlurriness.value = n.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(To.makeRotationFromEuler(wo)), l.material.toneMapped = Et.getTransfer(r.colorSpace) !== Qe, d === r && f === r.version && p === e.toneMapping || (l.material.needsUpdate = !0, d = r, f = r.version, p = e.toneMapping), l.layers.enableAll(), t.unshift(l, l.geometry, l.material, 0, 0, null)) : r && r.isTexture && (c === void 0 && (c = new Hr(new Pa(2, 2), new Yr({
				name: "BackgroundMaterial",
				uniforms: Gr(So.background.uniforms),
				vertexShader: So.background.vertexShader,
				fragmentShader: So.background.fragmentShader,
				side: 0,
				depthTest: !1,
				depthWrite: !1,
				fog: !1,
				allowOverride: !1
			})), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
				return this.uniforms.t2D.value;
			} }), i.update(c)), c.material.uniforms.t2D.value = r, c.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, c.material.toneMapped = Et.getTransfer(r.colorSpace) !== "srgb", !0 === r.matrixAutoUpdate && r.updateMatrix(), c.material.uniforms.uvTransform.value.copy(r.matrix), d === r && f === r.version && p === e.toneMapping || (c.material.needsUpdate = !0, d = r, f = r.version, p = e.toneMapping), c.layers.enableAll(), t.unshift(c, c.geometry, c.material, 0, 0, null));
		},
		dispose: function() {
			l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
		}
	};
}
function Do(e, t) {
	let n = e.getParameter(e.MAX_VERTEX_ATTRIBS), r = {}, i = l(null), a = i, o = !1;
	function s(t) {
		return e.bindVertexArray(t);
	}
	function c(t) {
		return e.deleteVertexArray(t);
	}
	function l(e) {
		let t = [], r = [], i = [];
		for (let e = 0; e < n; e++) t[e] = 0, r[e] = 0, i[e] = 0;
		return {
			geometry: null,
			program: null,
			wireframe: !1,
			newAttributes: t,
			enabledAttributes: r,
			attributeDivisors: i,
			object: e,
			attributes: {},
			index: null
		};
	}
	function u() {
		let e = a.newAttributes;
		for (let t = 0, n = e.length; t < n; t++) e[t] = 0;
	}
	function d(e) {
		f(e, 0);
	}
	function f(t, n) {
		let r = a.newAttributes, i = a.enabledAttributes, o = a.attributeDivisors;
		r[t] = 1, i[t] === 0 && (e.enableVertexAttribArray(t), i[t] = 1), o[t] !== n && (e.vertexAttribDivisor(t, n), o[t] = n);
	}
	function p() {
		let t = a.newAttributes, n = a.enabledAttributes;
		for (let r = 0, i = n.length; r < i; r++) n[r] !== t[r] && (e.disableVertexAttribArray(r), n[r] = 0);
	}
	function m(t, n, r, i, a, o, s) {
		!0 === s ? e.vertexAttribIPointer(t, n, r, a, o) : e.vertexAttribPointer(t, n, r, i, a, o);
	}
	function h() {
		g(), o = !0, a !== i && (a = i, s(a.object));
	}
	function g() {
		i.geometry = null, i.program = null, i.wireframe = !1;
	}
	return {
		setup: function(n, i, c, h, g) {
			let _ = !1, v = function(t, n, i) {
				let a = !0 === i.wireframe, o = r[t.id];
				o === void 0 && (o = {}, r[t.id] = o);
				let s = o[n.id];
				s === void 0 && (s = {}, o[n.id] = s);
				let c = s[a];
				return c === void 0 && (c = l(e.createVertexArray()), s[a] = c), c;
			}(h, c, i);
			a !== v && (a = v, s(a.object)), _ = function(e, t, n, r) {
				let i = a.attributes, o = t.attributes, s = 0, c = n.getAttributes();
				for (let t in c) if (c[t].location >= 0) {
					let n = i[t], r = o[t];
					if (r === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (r = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (r = e.instanceColor)), n === void 0 || n.attribute !== r || r && n.data !== r.data) return !0;
					s++;
				}
				return a.attributesNum !== s || a.index !== r;
			}(n, h, c, g), _ && function(e, t, n, r) {
				let i = {}, o = t.attributes, s = 0, c = n.getAttributes();
				for (let t in c) if (c[t].location >= 0) {
					let n = o[t];
					n === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (n = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (n = e.instanceColor));
					let r = {};
					r.attribute = n, n && n.data && (r.data = n.data), i[t] = r, s++;
				}
				a.attributes = i, a.attributesNum = s, a.index = r;
			}(n, h, c, g), g !== null && t.update(g, e.ELEMENT_ARRAY_BUFFER), (_ || o) && (o = !1, function(n, r, i, a) {
				u();
				let o = a.attributes, s = i.getAttributes(), c = r.defaultAttributeValues;
				for (let r in s) {
					let i = s[r];
					if (i.location >= 0) {
						let s = o[r];
						if (s === void 0 && (r === "instanceMatrix" && n.instanceMatrix && (s = n.instanceMatrix), r === "instanceColor" && n.instanceColor && (s = n.instanceColor)), s !== void 0) {
							let r = s.normalized, o = s.itemSize, c = t.get(s);
							if (c === void 0) continue;
							let l = c.buffer, u = c.type, p = c.bytesPerElement, h = u === e.INT || u === e.UNSIGNED_INT || s.gpuType === 1013;
							if (s.isInterleavedBufferAttribute) {
								let t = s.data, c = t.stride, g = s.offset;
								if (t.isInstancedInterleavedBuffer) {
									for (let e = 0; e < i.locationSize; e++) f(i.location + e, t.meshPerAttribute);
									!0 !== n.isInstancedMesh && a._maxInstanceCount === void 0 && (a._maxInstanceCount = t.meshPerAttribute * t.count);
								} else for (let e = 0; e < i.locationSize; e++) d(i.location + e);
								e.bindBuffer(e.ARRAY_BUFFER, l);
								for (let e = 0; e < i.locationSize; e++) m(i.location + e, o / i.locationSize, u, r, c * p, (g + o / i.locationSize * e) * p, h);
							} else {
								if (s.isInstancedBufferAttribute) {
									for (let e = 0; e < i.locationSize; e++) f(i.location + e, s.meshPerAttribute);
									!0 !== n.isInstancedMesh && a._maxInstanceCount === void 0 && (a._maxInstanceCount = s.meshPerAttribute * s.count);
								} else for (let e = 0; e < i.locationSize; e++) d(i.location + e);
								e.bindBuffer(e.ARRAY_BUFFER, l);
								for (let e = 0; e < i.locationSize; e++) m(i.location + e, o / i.locationSize, u, r, o * p, o / i.locationSize * e * p, h);
							}
						} else if (c !== void 0) {
							let t = c[r];
							if (t !== void 0) switch (t.length) {
								case 2:
									e.vertexAttrib2fv(i.location, t);
									break;
								case 3:
									e.vertexAttrib3fv(i.location, t);
									break;
								case 4:
									e.vertexAttrib4fv(i.location, t);
									break;
								default: e.vertexAttrib1fv(i.location, t);
							}
						}
					}
				}
				p();
			}(n, i, c, h), g !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(g).buffer));
		},
		reset: h,
		resetDefaultState: g,
		dispose: function() {
			h();
			for (let e in r) {
				let t = r[e];
				for (let e in t) {
					let n = t[e];
					for (let e in n) c(n[e].object), delete n[e];
					delete t[e];
				}
				delete r[e];
			}
		},
		releaseStatesOfGeometry: function(e) {
			if (r[e.id] === void 0) return;
			let t = r[e.id];
			for (let e in t) {
				let n = t[e];
				for (let e in n) c(n[e].object), delete n[e];
				delete t[e];
			}
			delete r[e.id];
		},
		releaseStatesOfProgram: function(e) {
			for (let t in r) {
				let n = r[t];
				if (n[e.id] === void 0) continue;
				let i = n[e.id];
				for (let e in i) c(i[e].object), delete i[e];
				delete n[e.id];
			}
		},
		initAttributes: u,
		enableAttribute: d,
		disableUnusedAttributes: p
	};
}
function Oo(e, t, n) {
	let r;
	function i(t, i, a) {
		a !== 0 && (e.drawArraysInstanced(r, t, i, a), n.update(i, r, a));
	}
	this.setMode = function(e) {
		r = e;
	}, this.render = function(t, i) {
		e.drawArrays(r, t, i), n.update(i, r, 1);
	}, this.renderInstances = i, this.renderMultiDraw = function(e, i, a) {
		if (a === 0) return;
		t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, e, 0, i, 0, a);
		let o = 0;
		for (let e = 0; e < a; e++) o += i[e];
		n.update(o, r, 1);
	}, this.renderMultiDrawInstances = function(e, a, o, s) {
		if (o === 0) return;
		let c = t.get("WEBGL_multi_draw");
		if (c === null) for (let t = 0; t < e.length; t++) i(e[t], a[t], s[t]);
		else {
			c.multiDrawArraysInstancedWEBGL(r, e, 0, a, 0, s, 0, o);
			let t = 0;
			for (let e = 0; e < o; e++) t += a[e] * s[e];
			n.update(t, r, 1);
		}
	};
}
function ko(e, t, n, r) {
	let i;
	function a(t) {
		if (t === "highp") {
			if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
			t = "mediump";
		}
		return t === "mediump" && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
	}
	let o = n.precision === void 0 ? "highp" : n.precision, s = a(o);
	s !== o && (console.warn("THREE.WebGLRenderer:", o, "not supported, using", s, "instead."), o = s);
	let c = !0 === n.logarithmicDepthBuffer, l = !0 === n.reverseDepthBuffer && t.has("EXT_clip_control"), u = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), d = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
	return {
		isWebGL2: !0,
		getMaxAnisotropy: function() {
			if (i !== void 0) return i;
			if (!0 === t.has("EXT_texture_filter_anisotropic")) {
				let n = t.get("EXT_texture_filter_anisotropic");
				i = e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
			} else i = 0;
			return i;
		},
		getMaxPrecision: a,
		textureFormatReadable: function(t) {
			return t === 1023 || r.convert(t) === e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT);
		},
		textureTypeReadable: function(n) {
			let i = n === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
			return !(n !== 1009 && r.convert(n) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE) && n !== 1015 && !i);
		},
		precision: o,
		logarithmicDepthBuffer: c,
		reverseDepthBuffer: l,
		maxTextures: u,
		maxVertexTextures: d,
		maxTextureSize: e.getParameter(e.MAX_TEXTURE_SIZE),
		maxCubemapSize: e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),
		maxAttributes: e.getParameter(e.MAX_VERTEX_ATTRIBS),
		maxVertexUniforms: e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),
		maxVaryings: e.getParameter(e.MAX_VARYING_VECTORS),
		maxFragmentUniforms: e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),
		vertexTextures: d > 0,
		maxSamples: e.getParameter(e.MAX_SAMPLES)
	};
}
function Ao(e) {
	let t = this, n = null, r = 0, i = !1, a = !1, o = new pi(), s = new pt(), c = {
		value: null,
		needsUpdate: !1
	};
	function l(e, n, r, i) {
		let a = e === null ? 0 : e.length, l = null;
		if (a !== 0) {
			if (l = c.value, !0 !== i || l === null) {
				let t = r + 4 * a, i = n.matrixWorldInverse;
				s.getNormalMatrix(i), (l === null || l.length < t) && (l = new Float32Array(t));
				for (let t = 0, n = r; t !== a; ++t, n += 4) o.copy(e[t]).applyMatrix4(i, s), o.normal.toArray(l, n), l[n + 3] = o.constant;
			}
			c.value = l, c.needsUpdate = !0;
		}
		return t.numPlanes = a, t.numIntersection = 0, l;
	}
	this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e, t) {
		let n = e.length !== 0 || t || r !== 0 || i;
		return i = t, r = e.length, n;
	}, this.beginShadows = function() {
		a = !0, l(null);
	}, this.endShadows = function() {
		a = !1;
	}, this.setGlobalState = function(e, t) {
		n = l(e, t, 0);
	}, this.setState = function(o, s, u) {
		let d = o.clippingPlanes, f = o.clipIntersection, p = o.clipShadows, m = e.get(o);
		if (!i || d === null || d.length === 0 || a && !p) a ? l(null) : function() {
			c.value !== n && (c.value = n, c.needsUpdate = r > 0), t.numPlanes = r, t.numIntersection = 0;
		}();
		else {
			let e = a ? 0 : r, t = 4 * e, i = m.clippingState || null;
			c.value = i, i = l(d, s, t, u);
			for (let e = 0; e !== t; ++e) i[e] = n[e];
			m.clippingState = i, this.numIntersection = f ? this.numPlanes : 0, this.numPlanes += e;
		}
	};
}
function jo(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(e, t) {
		return t === 303 ? e.mapping = 301 : t === 304 && (e.mapping = 302), e;
	}
	function r(e) {
		let n = e.target;
		n.removeEventListener("dispose", r);
		let i = t.get(n);
		i !== void 0 && (t.delete(n), i.dispose());
	}
	return {
		get: function(i) {
			if (i && i.isTexture) {
				let a = i.mapping;
				if (a === 303 || a === 304) {
					if (t.has(i)) return n(t.get(i).texture, i.mapping);
					{
						let a = i.image;
						if (a && a.height > 0) {
							let o = new ii(a.height);
							return o.fromEquirectangularTexture(e, i), t.set(i, o), i.addEventListener("dispose", r), n(o.texture, i.mapping);
						}
						return null;
					}
				}
			}
			return i;
		},
		dispose: function() {
			t = /* @__PURE__ */ new WeakMap();
		}
	};
}
var Mo = [
	.125,
	.215,
	.35,
	.446,
	.526,
	.582
];
var No = 20;
var Po = new co();
var Fo = new ur();
var Io = null;
var Lo = 0;
var Ro = 0;
var zo = !1;
var Bo = (1 + Math.sqrt(5)) / 2;
var Vo = 1 / Bo;
var Ho = [
	new z(-Bo, Vo, 0),
	new z(Bo, Vo, 0),
	new z(-Vo, 0, Bo),
	new z(Vo, 0, Bo),
	new z(0, Bo, -Vo),
	new z(0, Bo, Vo),
	new z(-1, 1, -1),
	new z(1, 1, -1),
	new z(-1, 1, 1),
	new z(1, 1, 1)
];
var Uo = new z();
var Wo = class {
	constructor(e) {
		this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
	}
	fromScene(e, t = 0, n = .1, r = 100, i = {}) {
		let { size: a = 256, position: o = Uo } = i;
		Io = this._renderer.getRenderTarget(), Lo = this._renderer.getActiveCubeFace(), Ro = this._renderer.getActiveMipmapLevel(), zo = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(a);
		let s = this._allocateTargets();
		return s.depthBuffer = !0, this._sceneToCubeUV(e, n, r, s, o), t > 0 && this._blur(s, 0, 0, t), this._applyPMREM(s), this._cleanup(s), s;
	}
	fromEquirectangular(e, t = null) {
		return this._fromTexture(e, t);
	}
	fromCubemap(e, t = null) {
		return this._fromTexture(e, t);
	}
	compileCubemapShader() {
		this._cubemapMaterial === null && (this._cubemapMaterial = Jo(), this._compileMaterial(this._cubemapMaterial));
	}
	compileEquirectangularShader() {
		this._equirectMaterial === null && (this._equirectMaterial = qo(), this._compileMaterial(this._equirectMaterial));
	}
	dispose() {
		this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
	}
	_setSize(e) {
		this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = 2 ** this._lodMax;
	}
	_dispose() {
		this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
		for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
	}
	_cleanup(e) {
		this._renderer.setRenderTarget(Io, Lo, Ro), this._renderer.xr.enabled = zo, e.scissorTest = !1, Ko(e, 0, 0, e.width, e.height);
	}
	_fromTexture(e, t) {
		e.mapping === 301 || e.mapping === 302 ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Io = this._renderer.getRenderTarget(), Lo = this._renderer.getActiveCubeFace(), Ro = this._renderer.getActiveMipmapLevel(), zo = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
		let n = t || this._allocateTargets();
		return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
	}
	_allocateTargets() {
		let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
			magFilter: Te,
			minFilter: Te,
			generateMipmaps: !1,
			type: Fe,
			format: Re,
			colorSpace: Xe,
			depthBuffer: !1
		}, r = Go(e, t, n);
		if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
			this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Go(e, t, n);
			let { _lodMax: r } = this;
			({sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas} = function(e) {
				let t = [], n = [], r = [], i = e, a = e - 4 + 1 + Mo.length;
				for (let o = 0; o < a; o++) {
					let a = 2 ** i;
					n.push(a);
					let s = 1 / a;
					o > e - 4 ? s = Mo[o - e + 4 - 1] : o === 0 && (s = 0), r.push(s);
					let c = 1 / (a - 2), l = -c, u = 1 + c, d = [
						l,
						l,
						u,
						l,
						u,
						u,
						l,
						l,
						u,
						u,
						l,
						u
					], f = new Float32Array(108), p = new Float32Array(72), m = new Float32Array(36);
					for (let e = 0; e < 6; e++) {
						let t = e % 3 * 2 / 3 - 1, n = e > 2 ? 0 : -1, r = [
							t,
							n,
							0,
							t + 2 / 3,
							n,
							0,
							t + 2 / 3,
							n + 1,
							0,
							t,
							n,
							0,
							t + 2 / 3,
							n + 1,
							0,
							t,
							n + 1,
							0
						];
						f.set(r, 18 * e), p.set(d, 12 * e);
						let i = [
							e,
							e,
							e,
							e,
							e,
							e
						];
						m.set(i, 6 * e);
					}
					let h = new Ar();
					h.setAttribute("position", new yr(f, 3)), h.setAttribute("uv", new yr(p, 2)), h.setAttribute("faceIndex", new yr(m, 1)), t.push(h), i > 4 && i--;
				}
				return {
					lodPlanes: t,
					sizeLods: n,
					sigmas: r
				};
			}(r)), this._blurMaterial = function(e, t, n) {
				let r = new Float32Array(No), i = new z(0, 1, 0);
				return new Yr({
					name: "SphericalGaussianBlur",
					defines: {
						n: No,
						CUBEUV_TEXEL_WIDTH: 1 / t,
						CUBEUV_TEXEL_HEIGHT: 1 / n,
						CUBEUV_MAX_MIP: `${e}.0`
					},
					uniforms: {
						envMap: { value: null },
						samples: { value: 1 },
						weights: { value: r },
						latitudinal: { value: !1 },
						dTheta: { value: 0 },
						mipInt: { value: 0 },
						poleAxis: { value: i }
					},
					vertexShader: Yo(),
					fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n			uniform int samples;\n			uniform float weights[ n ];\n			uniform bool latitudinal;\n			uniform float dTheta;\n			uniform float mipInt;\n			uniform vec3 poleAxis;\n\n			#define ENVMAP_TYPE_CUBE_UV\n			#include <cube_uv_reflection_fragment>\n\n			vec3 getSample( float theta, vec3 axis ) {\n\n				float cosTheta = cos( theta );\n				// Rodrigues' axis-angle rotation\n				vec3 sampleDirection = vOutputDirection * cosTheta\n					+ cross( axis, vOutputDirection ) * sin( theta )\n					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n				return bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n			}\n\n			void main() {\n\n				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n				}\n\n				axis = normalize( axis );\n\n				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n				for ( int i = 1; i < n; i++ ) {\n\n					if ( i >= samples ) {\n\n						break;\n\n					}\n\n					float theta = dTheta * float( i );\n					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n				}\n\n			}\n		",
					blending: 0,
					depthTest: !1,
					depthWrite: !1
				});
			}(r, e, t);
		}
		return r;
	}
	_compileMaterial(e) {
		let t = new Hr(this._lodPlanes[0], e);
		this._renderer.compile(t, Po);
	}
	_sceneToCubeUV(e, t, n, r, i) {
		let a = new ei(90, 1, t, n), o = [
			1,
			-1,
			1,
			1,
			1,
			1
		], s = [
			1,
			1,
			1,
			-1,
			-1,
			-1
		], c = this._renderer, l = c.autoClear, u = c.toneMapping;
		c.getClearColor(Fo), c.toneMapping = 0, c.autoClear = !1;
		let d = new mr({
			name: "PMREM.Background",
			side: 1,
			depthWrite: !1,
			depthTest: !1
		}), f = new Hr(new Wr(), d), p = !1, m = e.background;
		m ? m.isColor && (d.color.copy(m), e.background = null, p = !0) : (d.color.copy(Fo), p = !0);
		for (let t = 0; t < 6; t++) {
			let n = t % 3;
			n === 0 ? (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x + s[t], i.y, i.z)) : n === 1 ? (a.up.set(0, 0, o[t]), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y + s[t], i.z)) : (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y, i.z + s[t]));
			let l = this._cubeSize;
			Ko(r, n * l, t > 2 ? l : 0, l, l), c.setRenderTarget(r), p && c.render(f, a), c.render(e, a);
		}
		f.geometry.dispose(), f.material.dispose(), c.toneMapping = u, c.autoClear = l, e.background = m;
	}
	_textureToCubeUV(e, t) {
		let n = this._renderer, r = e.mapping === 301 || e.mapping === 302;
		r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Jo()), this._cubemapMaterial.uniforms.flipEnvMap.value = !1 === e.isRenderTargetTexture ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = qo());
		let i = r ? this._cubemapMaterial : this._equirectMaterial, a = new Hr(this._lodPlanes[0], i);
		i.uniforms.envMap.value = e;
		let o = this._cubeSize;
		Ko(t, 0, 0, 3 * o, 2 * o), n.setRenderTarget(t), n.render(a, Po);
	}
	_applyPMREM(e) {
		let t = this._renderer, n = t.autoClear;
		t.autoClear = !1;
		let r = this._lodPlanes.length;
		for (let t = 1; t < r; t++) {
			let n = Math.sqrt(this._sigmas[t] * this._sigmas[t] - this._sigmas[t - 1] * this._sigmas[t - 1]), i = Ho[(r - t - 1) % Ho.length];
			this._blur(e, t - 1, t, n, i);
		}
		t.autoClear = n;
	}
	_blur(e, t, n, r, i) {
		let a = this._pingPongRenderTarget;
		this._halfBlur(e, a, t, n, r, "latitudinal", i), this._halfBlur(a, e, n, n, r, "longitudinal", i);
	}
	_halfBlur(e, t, n, r, i, a, o) {
		let s = this._renderer, c = this._blurMaterial;
		a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
		let l = new Hr(this._lodPlanes[r], c), u = c.uniforms, d = this._sizeLods[n] - 1, f = isFinite(i) ? Math.PI / (2 * d) : 2 * Math.PI / 39, p = i / f, m = isFinite(i) ? 1 + Math.floor(3 * p) : No;
		m > No && console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);
		let h = [], g = 0;
		for (let e = 0; e < No; ++e) {
			let t = e / p, n = Math.exp(-t * t / 2);
			h.push(n), e === 0 ? g += n : e < m && (g += 2 * n);
		}
		for (let e = 0; e < h.length; e++) h[e] = h[e] / g;
		u.envMap.value = e.texture, u.samples.value = m, u.weights.value = h, u.latitudinal.value = a === "latitudinal", o && (u.poleAxis.value = o);
		let { _lodMax: _ } = this;
		u.dTheta.value = f, u.mipInt.value = _ - n;
		let v = this._sizeLods[r];
		Ko(t, 3 * v * (r > _ - 4 ? r - _ + 4 : 0), 4 * (this._cubeSize - v), 3 * v, 2 * v), s.setRenderTarget(t), s.render(l, Po);
	}
};
function Go(e, t, n) {
	let r = new Rt(e, t, n);
	return r.texture.mapping = 306, r.texture.name = "PMREM.cubeUv", r.scissorTest = !0, r;
}
function Ko(e, t, n, r, i) {
	e.viewport.set(t, n, r, i), e.scissor.set(t, n, r, i);
}
function qo() {
	return new Yr({
		name: "EquirectangularToCubeUV",
		uniforms: { envMap: { value: null } },
		vertexShader: Yo(),
		fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n\n			#include <common>\n\n			void main() {\n\n				vec3 outputDirection = normalize( vOutputDirection );\n				vec2 uv = equirectUv( outputDirection );\n\n				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n			}\n		",
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Jo() {
	return new Yr({
		name: "CubemapToCubeUV",
		uniforms: {
			envMap: { value: null },
			flipEnvMap: { value: -1 }
		},
		vertexShader: Yo(),
		fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			uniform float flipEnvMap;\n\n			varying vec3 vOutputDirection;\n\n			uniform samplerCube envMap;\n\n			void main() {\n\n				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n			}\n		",
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Yo() {
	return "\n\n		precision mediump float;\n		precision mediump int;\n\n		attribute float faceIndex;\n\n		varying vec3 vOutputDirection;\n\n		// RH coordinate system; PMREM face-indexing convention\n		vec3 getDirection( vec2 uv, float face ) {\n\n			uv = 2.0 * uv - 1.0;\n\n			vec3 direction = vec3( uv, 1.0 );\n\n			if ( face == 0.0 ) {\n\n				direction = direction.zyx; // ( 1, v, u ) pos x\n\n			} else if ( face == 1.0 ) {\n\n				direction = direction.xzy;\n				direction.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n			} else if ( face == 2.0 ) {\n\n				direction.x *= -1.0; // ( -u, v, 1 ) pos z\n\n			} else if ( face == 3.0 ) {\n\n				direction = direction.zyx;\n				direction.xz *= -1.0; // ( -1, v, -u ) neg x\n\n			} else if ( face == 4.0 ) {\n\n				direction = direction.xzy;\n				direction.xy *= -1.0; // ( -u, -1, v ) neg y\n\n			} else if ( face == 5.0 ) {\n\n				direction.z *= -1.0; // ( u, v, -1 ) neg z\n\n			}\n\n			return direction;\n\n		}\n\n		void main() {\n\n			vOutputDirection = getDirection( uv, faceIndex );\n			gl_Position = vec4( position, 1.0 );\n\n		}\n	";
}
function Xo(e) {
	let t = /* @__PURE__ */ new WeakMap(), n = null;
	function r(e) {
		let n = e.target;
		n.removeEventListener("dispose", r);
		let i = t.get(n);
		i !== void 0 && (t.delete(n), i.dispose());
	}
	return {
		get: function(i) {
			if (i && i.isTexture) {
				let a = i.mapping, o = a === 303 || a === 304, s = a === 301 || a === 302;
				if (o || s) {
					let a = t.get(i), c = a === void 0 ? 0 : a.texture.pmremVersion;
					if (i.isRenderTargetTexture && i.pmremVersion !== c) return n === null && (n = new Wo(e)), a = o ? n.fromEquirectangular(i, a) : n.fromCubemap(i, a), a.texture.pmremVersion = i.pmremVersion, t.set(i, a), a.texture;
					if (a !== void 0) return a.texture;
					{
						let c = i.image;
						return o && c && c.height > 0 || s && c && function(e) {
							let t = 0;
							for (let n = 0; n < 6; n++) e[n] !== void 0 && t++;
							return t === 6;
						}(c) ? (n === null && (n = new Wo(e)), a = o ? n.fromEquirectangular(i) : n.fromCubemap(i), a.texture.pmremVersion = i.pmremVersion, t.set(i, a), i.addEventListener("dispose", r), a.texture) : null;
					}
				}
			}
			return i;
		},
		dispose: function() {
			t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
		}
	};
}
function Zo(e) {
	let t = {};
	function n(n) {
		if (t[n] !== void 0) return t[n];
		let r;
		switch (n) {
			case "WEBGL_depth_texture":
				r = e.getExtension("WEBGL_depth_texture") || e.getExtension("MOZ_WEBGL_depth_texture") || e.getExtension("WEBKIT_WEBGL_depth_texture");
				break;
			case "EXT_texture_filter_anisotropic":
				r = e.getExtension("EXT_texture_filter_anisotropic") || e.getExtension("MOZ_EXT_texture_filter_anisotropic") || e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
				break;
			case "WEBGL_compressed_texture_s3tc":
				r = e.getExtension("WEBGL_compressed_texture_s3tc") || e.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
				break;
			case "WEBGL_compressed_texture_pvrtc":
				r = e.getExtension("WEBGL_compressed_texture_pvrtc") || e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
				break;
			default: r = e.getExtension(n);
		}
		return t[n] = r, r;
	}
	return {
		has: function(e) {
			return n(e) !== null;
		},
		init: function() {
			n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance"), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture"), n("WEBGL_render_shared_exponent");
		},
		get: function(e) {
			let t = n(e);
			return t === null && yt("THREE.WebGLRenderer: " + e + " extension not supported."), t;
		}
	};
}
function Qo(e, t, n, r) {
	let i = {}, a = /* @__PURE__ */ new WeakMap();
	function o(e) {
		let s = e.target;
		s.index !== null && t.remove(s.index);
		for (let e in s.attributes) t.remove(s.attributes[e]);
		s.removeEventListener("dispose", o), delete i[s.id];
		let c = a.get(s);
		c && (t.remove(c), a.delete(s)), r.releaseStatesOfGeometry(s), !0 === s.isInstancedBufferGeometry && delete s._maxInstanceCount, n.memory.geometries--;
	}
	function s(e) {
		let n = [], r = e.index, i = e.attributes.position, o = 0;
		if (r !== null) {
			let e = r.array;
			o = r.version;
			for (let t = 0, r = e.length; t < r; t += 3) {
				let r = e[t + 0], i = e[t + 1], a = e[t + 2];
				n.push(r, i, i, a, a, r);
			}
		} else {
			if (i === void 0) return;
			{
				let e = i.array;
				o = i.version;
				for (let t = 0, r = e.length / 3 - 1; t < r; t += 3) {
					let e = t + 0, r = t + 1, i = t + 2;
					n.push(e, r, r, i, i, e);
				}
			}
		}
		let s = new (ht(n) ? xr : br)(n, 1);
		s.version = o;
		let c = a.get(e);
		c && t.remove(c), a.set(e, s);
	}
	return {
		get: function(e, t) {
			return !0 === i[t.id] || (t.addEventListener("dispose", o), i[t.id] = !0, n.memory.geometries++), t;
		},
		update: function(n) {
			let r = n.attributes;
			for (let n in r) t.update(r[n], e.ARRAY_BUFFER);
		},
		getWireframeAttribute: function(e) {
			let t = a.get(e);
			if (t) {
				let n = e.index;
				n !== null && t.version < n.version && s(e);
			} else s(e);
			return a.get(e);
		}
	};
}
function $o(e, t, n) {
	let r, i, a;
	function o(t, o, s) {
		s !== 0 && (e.drawElementsInstanced(r, o, i, t * a, s), n.update(o, r, s));
	}
	this.setMode = function(e) {
		r = e;
	}, this.setIndex = function(e) {
		i = e.type, a = e.bytesPerElement;
	}, this.render = function(t, o) {
		e.drawElements(r, o, i, t * a), n.update(o, r, 1);
	}, this.renderInstances = o, this.renderMultiDraw = function(e, a, o) {
		if (o === 0) return;
		t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, a, 0, i, e, 0, o);
		let s = 0;
		for (let e = 0; e < o; e++) s += a[e];
		n.update(s, r, 1);
	}, this.renderMultiDrawInstances = function(e, s, c, l) {
		if (c === 0) return;
		let u = t.get("WEBGL_multi_draw");
		if (u === null) for (let t = 0; t < e.length; t++) o(e[t] / a, s[t], l[t]);
		else {
			u.multiDrawElementsInstancedWEBGL(r, s, 0, i, e, 0, l, 0, c);
			let t = 0;
			for (let e = 0; e < c; e++) t += s[e] * l[e];
			n.update(t, r, 1);
		}
	};
}
function es(e) {
	let t = {
		frame: 0,
		calls: 0,
		triangles: 0,
		points: 0,
		lines: 0
	};
	return {
		memory: {
			geometries: 0,
			textures: 0
		},
		render: t,
		programs: null,
		autoReset: !0,
		reset: function() {
			t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
		},
		update: function(n, r, i) {
			switch (t.calls++, r) {
				case e.TRIANGLES:
					t.triangles += n / 3 * i;
					break;
				case e.LINES:
					t.lines += n / 2 * i;
					break;
				case e.LINE_STRIP:
					t.lines += i * (n - 1);
					break;
				case e.LINE_LOOP:
					t.lines += i * n;
					break;
				case e.POINTS:
					t.points += i * n;
					break;
				default: console.error("THREE.WebGLInfo: Unknown draw mode:", r);
			}
		}
	};
}
function ts(e, t, n) {
	let r = /* @__PURE__ */ new WeakMap(), i = new It();
	return { update: function(a, o, s) {
		let c = a.morphTargetInfluences, l = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = l === void 0 ? 0 : l.length, d = r.get(o);
		if (d === void 0 || d.count !== u) {
			d !== void 0 && d.texture.dispose();
			let e = o.morphAttributes.position !== void 0, n = o.morphAttributes.normal !== void 0, a = o.morphAttributes.color !== void 0, s = o.morphAttributes.position || [], c = o.morphAttributes.normal || [], l = o.morphAttributes.color || [], f = 0;
			!0 === e && (f = 1), !0 === n && (f = 2), !0 === a && (f = 3);
			let p = o.attributes.position.count * f, m = 1;
			p > t.maxTextureSize && (m = Math.ceil(p / t.maxTextureSize), p = t.maxTextureSize);
			let h = new Float32Array(p * m * 4 * u), g = new zt(h, p, m, u);
			g.type = Pe, g.needsUpdate = !0;
			let _ = 4 * f;
			for (let t = 0; t < u; t++) {
				let r = s[t], o = c[t], u = l[t], d = p * m * 4 * t;
				for (let t = 0; t < r.count; t++) {
					let s = t * _;
					!0 === e && (i.fromBufferAttribute(r, t), h[d + s + 0] = i.x, h[d + s + 1] = i.y, h[d + s + 2] = i.z, h[d + s + 3] = 0), !0 === n && (i.fromBufferAttribute(o, t), h[d + s + 4] = i.x, h[d + s + 5] = i.y, h[d + s + 6] = i.z, h[d + s + 7] = 0), !0 === a && (i.fromBufferAttribute(u, t), h[d + s + 8] = i.x, h[d + s + 9] = i.y, h[d + s + 10] = i.z, h[d + s + 11] = u.itemSize === 4 ? i.w : 1);
				}
			}
			function v() {
				g.dispose(), r.delete(o), o.removeEventListener("dispose", v);
			}
			d = {
				count: u,
				texture: g,
				size: new R(p, m)
			}, r.set(o, d), o.addEventListener("dispose", v);
		}
		if (!0 === a.isInstancedMesh && a.morphTexture !== null) s.getUniforms().setValue(e, "morphTexture", a.morphTexture, n);
		else {
			let t = 0;
			for (let e = 0; e < c.length; e++) t += c[e];
			let n = o.morphTargetsRelative ? 1 : 1 - t;
			s.getUniforms().setValue(e, "morphTargetBaseInfluence", n), s.getUniforms().setValue(e, "morphTargetInfluences", c);
		}
		s.getUniforms().setValue(e, "morphTargetsTexture", d.texture, n), s.getUniforms().setValue(e, "morphTargetsTextureSize", d.size);
	} };
}
function ns(e, t, n, r) {
	let i = /* @__PURE__ */ new WeakMap();
	function a(e) {
		let t = e.target;
		t.removeEventListener("dispose", a), n.remove(t.instanceMatrix), t.instanceColor !== null && n.remove(t.instanceColor);
	}
	return {
		update: function(o) {
			let s = r.render.frame, c = o.geometry, l = t.get(o, c);
			if (i.get(l) !== s && (t.update(l), i.set(l, s)), o.isInstancedMesh && (!1 === o.hasEventListener("dispose", a) && o.addEventListener("dispose", a), i.get(o) !== s && (n.update(o.instanceMatrix, e.ARRAY_BUFFER), o.instanceColor !== null && n.update(o.instanceColor, e.ARRAY_BUFFER), i.set(o, s))), o.isSkinnedMesh) {
				let e = o.skeleton;
				i.get(e) !== s && (e.update(), i.set(e, s));
			}
			return l;
		},
		dispose: function() {
			i = /* @__PURE__ */ new WeakMap();
		}
	};
}
var rs = new Ft();
var is = new vi(1, 1);
var as = new zt();
var os = new Bt();
var ss = new ri();
var cs = [];
var ls = [];
var us = new Float32Array(16);
var ds = new Float32Array(9);
var fs = new Float32Array(4);
function ps(e, t, n) {
	let r = e[0];
	if (r <= 0 || r > 0) return e;
	let i = t * n, a = cs[i];
	if (a === void 0 && (a = new Float32Array(i), cs[i] = a), t !== 0) {
		r.toArray(a, 0);
		for (let r = 1, i = 0; r !== t; ++r) i += n, e[r].toArray(a, i);
	}
	return a;
}
function ms(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function hs(e, t) {
	for (let n = 0, r = t.length; n < r; n++) e[n] = t[n];
}
function gs(e, t) {
	let n = ls[t];
	n === void 0 && (n = new Int32Array(t), ls[t] = n);
	for (let r = 0; r !== t; ++r) n[r] = e.allocateTextureUnit();
	return n;
}
function _s(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1f(this.addr, t), n[0] = t);
}
function vs(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y || (e.uniform2f(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (ms(n, t)) return;
		e.uniform2fv(this.addr, t), hs(n, t);
	}
}
function ys(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y && n[2] === t.z || (e.uniform3f(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else if (t.r !== void 0) n[0] === t.r && n[1] === t.g && n[2] === t.b || (e.uniform3f(this.addr, t.r, t.g, t.b), n[0] = t.r, n[1] = t.g, n[2] = t.b);
	else {
		if (ms(n, t)) return;
		e.uniform3fv(this.addr, t), hs(n, t);
	}
}
function bs(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y && n[2] === t.z && n[3] === t.w || (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (ms(n, t)) return;
		e.uniform4fv(this.addr, t), hs(n, t);
	}
}
function xs(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (ms(n, t)) return;
		e.uniformMatrix2fv(this.addr, !1, t), hs(n, t);
	} else {
		if (ms(n, r)) return;
		fs.set(r), e.uniformMatrix2fv(this.addr, !1, fs), hs(n, r);
	}
}
function Ss(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (ms(n, t)) return;
		e.uniformMatrix3fv(this.addr, !1, t), hs(n, t);
	} else {
		if (ms(n, r)) return;
		ds.set(r), e.uniformMatrix3fv(this.addr, !1, ds), hs(n, r);
	}
}
function Cs(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (ms(n, t)) return;
		e.uniformMatrix4fv(this.addr, !1, t), hs(n, t);
	} else {
		if (ms(n, r)) return;
		us.set(r), e.uniformMatrix4fv(this.addr, !1, us), hs(n, r);
	}
}
function ws(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1i(this.addr, t), n[0] = t);
}
function Ts(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y || (e.uniform2i(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (ms(n, t)) return;
		e.uniform2iv(this.addr, t), hs(n, t);
	}
}
function Es(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y && n[2] === t.z || (e.uniform3i(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (ms(n, t)) return;
		e.uniform3iv(this.addr, t), hs(n, t);
	}
}
function Ds(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y && n[2] === t.z && n[3] === t.w || (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (ms(n, t)) return;
		e.uniform4iv(this.addr, t), hs(n, t);
	}
}
function Os(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1ui(this.addr, t), n[0] = t);
}
function ks(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y || (e.uniform2ui(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (ms(n, t)) return;
		e.uniform2uiv(this.addr, t), hs(n, t);
	}
}
function As(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y && n[2] === t.z || (e.uniform3ui(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (ms(n, t)) return;
		e.uniform3uiv(this.addr, t), hs(n, t);
	}
}
function js(e, t) {
	let n = this.cache;
	if (t.x !== void 0) n[0] === t.x && n[1] === t.y && n[2] === t.z && n[3] === t.w || (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (ms(n, t)) return;
		e.uniform4uiv(this.addr, t), hs(n, t);
	}
}
function Ms(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit(), a;
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), this.type === e.SAMPLER_2D_SHADOW ? (is.compareFunction = 515, a = is) : a = rs, n.setTexture2D(t || a, i);
}
function Ns(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture3D(t || os, i);
}
function Ps(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTextureCube(t || ss, i);
}
function Fs(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture2DArray(t || as, i);
}
function Is(e, t) {
	e.uniform1fv(this.addr, t);
}
function Ls(e, t) {
	let n = ps(t, this.size, 2);
	e.uniform2fv(this.addr, n);
}
function Rs(e, t) {
	let n = ps(t, this.size, 3);
	e.uniform3fv(this.addr, n);
}
function zs(e, t) {
	let n = ps(t, this.size, 4);
	e.uniform4fv(this.addr, n);
}
function Bs(e, t) {
	let n = ps(t, this.size, 4);
	e.uniformMatrix2fv(this.addr, !1, n);
}
function Vs(e, t) {
	let n = ps(t, this.size, 9);
	e.uniformMatrix3fv(this.addr, !1, n);
}
function Hs(e, t) {
	let n = ps(t, this.size, 16);
	e.uniformMatrix4fv(this.addr, !1, n);
}
function Us(e, t) {
	e.uniform1iv(this.addr, t);
}
function Ws(e, t) {
	e.uniform2iv(this.addr, t);
}
function Gs(e, t) {
	e.uniform3iv(this.addr, t);
}
function Ks(e, t) {
	e.uniform4iv(this.addr, t);
}
function qs(e, t) {
	e.uniform1uiv(this.addr, t);
}
function Js(e, t) {
	e.uniform2uiv(this.addr, t);
}
function Ys(e, t) {
	e.uniform3uiv(this.addr, t);
}
function Xs(e, t) {
	e.uniform4uiv(this.addr, t);
}
function Zs(e, t, n) {
	let r = this.cache, i = t.length, a = gs(n, i);
	ms(r, a) || (e.uniform1iv(this.addr, a), hs(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture2D(t[e] || rs, a[e]);
}
function Qs(e, t, n) {
	let r = this.cache, i = t.length, a = gs(n, i);
	ms(r, a) || (e.uniform1iv(this.addr, a), hs(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture3D(t[e] || os, a[e]);
}
function $s(e, t, n) {
	let r = this.cache, i = t.length, a = gs(n, i);
	ms(r, a) || (e.uniform1iv(this.addr, a), hs(r, a));
	for (let e = 0; e !== i; ++e) n.setTextureCube(t[e] || ss, a[e]);
}
function ec(e, t, n) {
	let r = this.cache, i = t.length, a = gs(n, i);
	ms(r, a) || (e.uniform1iv(this.addr, a), hs(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture2DArray(t[e] || as, a[e]);
}
var tc = class {
	constructor(e, t, n) {
		this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = function(e) {
			switch (e) {
				case 5126: return _s;
				case 35664: return vs;
				case 35665: return ys;
				case 35666: return bs;
				case 35674: return xs;
				case 35675: return Ss;
				case 35676: return Cs;
				case 5124:
				case 35670: return ws;
				case 35667:
				case 35671: return Ts;
				case 35668:
				case 35672: return Es;
				case 35669:
				case 35673: return Ds;
				case 5125: return Os;
				case 36294: return ks;
				case 36295: return As;
				case 36296: return js;
				case 35678:
				case 36198:
				case 36298:
				case 36306:
				case 35682: return Ms;
				case 35679:
				case 36299:
				case 36307: return Ns;
				case 35680:
				case 36300:
				case 36308:
				case 36293: return Ps;
				case 36289:
				case 36303:
				case 36311:
				case 36292: return Fs;
			}
		}(t.type);
	}
};
var nc = class {
	constructor(e, t, n) {
		this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = function(e) {
			switch (e) {
				case 5126: return Is;
				case 35664: return Ls;
				case 35665: return Rs;
				case 35666: return zs;
				case 35674: return Bs;
				case 35675: return Vs;
				case 35676: return Hs;
				case 5124:
				case 35670: return Us;
				case 35667:
				case 35671: return Ws;
				case 35668:
				case 35672: return Gs;
				case 35669:
				case 35673: return Ks;
				case 5125: return qs;
				case 36294: return Js;
				case 36295: return Ys;
				case 36296: return Xs;
				case 35678:
				case 36198:
				case 36298:
				case 36306:
				case 35682: return Zs;
				case 35679:
				case 36299:
				case 36307: return Qs;
				case 35680:
				case 36300:
				case 36308:
				case 36293: return $s;
				case 36289:
				case 36303:
				case 36311:
				case 36292: return ec;
			}
		}(t.type);
	}
};
var rc = class {
	constructor(e) {
		this.id = e, this.seq = [], this.map = {};
	}
	setValue(e, t, n) {
		let r = this.seq;
		for (let i = 0, a = r.length; i !== a; ++i) {
			let a = r[i];
			a.setValue(e, t[a.id], n);
		}
	}
};
var ic = /(\w+)(\])?(\[|\.)?/g;
function ac(e, t) {
	e.seq.push(t), e.map[t.id] = t;
}
function oc(e, t, n) {
	let r = e.name, i = r.length;
	for (ic.lastIndex = 0;;) {
		let a = ic.exec(r), o = ic.lastIndex, s = a[1], c = a[2] === "]", l = a[3];
		if (c && (s |= 0), l === void 0 || l === "[" && o + 2 === i) {
			ac(n, l === void 0 ? new tc(s, e, t) : new nc(s, e, t));
			break;
		}
		{
			let e = n.map[s];
			e === void 0 && (e = new rc(s), ac(n, e)), n = e;
		}
	}
}
var sc = class {
	constructor(e, t) {
		this.seq = [], this.map = {};
		let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
		for (let r = 0; r < n; ++r) {
			let n = e.getActiveUniform(t, r);
			oc(n, e.getUniformLocation(t, n.name), this);
		}
	}
	setValue(e, t, n, r) {
		let i = this.map[t];
		i !== void 0 && i.setValue(e, n, r);
	}
	setOptional(e, t, n) {
		let r = t[n];
		r !== void 0 && this.setValue(e, n, r);
	}
	static upload(e, t, n, r) {
		for (let i = 0, a = t.length; i !== a; ++i) {
			let a = t[i], o = n[a.id];
			!1 !== o.needsUpdate && a.setValue(e, o.value, r);
		}
	}
	static seqWithValue(e, t) {
		let n = [];
		for (let r = 0, i = e.length; r !== i; ++r) {
			let i = e[r];
			i.id in t && n.push(i);
		}
		return n;
	}
};
function cc(e, t, n) {
	let r = e.createShader(t);
	return e.shaderSource(r, n), e.compileShader(r), r;
}
var lc = 0;
var uc = new pt();
function dc(e, t, n) {
	let r = e.getShaderParameter(t, e.COMPILE_STATUS), i = e.getShaderInfoLog(t).trim();
	if (r && i === "") return "";
	let a = /ERROR: 0:(\d+)/.exec(i);
	if (a) {
		let r = parseInt(a[1]);
		return n.toUpperCase() + "\n\n" + i + "\n\n" + function(e, t) {
			let n = e.split("\n"), r = [], i = Math.max(t - 6, 0), a = Math.min(t + 6, n.length);
			for (let e = i; e < a; e++) {
				let i = e + 1;
				r.push(`${i === t ? ">" : " "} ${i}: ${n[e]}`);
			}
			return r.join("\n");
		}(e.getShaderSource(t), r);
	}
	return i;
}
function fc(e, t) {
	let n = function(e) {
		Et._getMatrix(uc, Et.workingColorSpace, e);
		let t = `mat3( ${uc.elements.map(((e) => e.toFixed(4)))} )`;
		switch (Et.getTransfer(e)) {
			case Ze: return [t, "LinearTransferOETF"];
			case Qe: return [t, "sRGBTransferOETF"];
			default: return console.warn("THREE.WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"];
		}
	}(t);
	return [
		`vec4 ${e}( vec4 value ) {`,
		`\treturn ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,
		"}"
	].join("\n");
}
function pc(e, t) {
	let n;
	switch (t) {
		case 1:
			n = "Linear";
			break;
		case 2:
			n = "Reinhard";
			break;
		case 3:
			n = "Cineon";
			break;
		case 4:
			n = "ACESFilmic";
			break;
		case 6:
			n = "AgX";
			break;
		case 7:
			n = "Neutral";
			break;
		case 5:
			n = "Custom";
			break;
		default: console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), n = "Linear";
	}
	return "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
var mc = new z();
function hc() {
	return Et.getLuminanceCoefficients(mc), [
		"float luminance( const in vec3 rgb ) {",
		`\tconst vec3 weights = vec3( ${mc.x.toFixed(4)}, ${mc.y.toFixed(4)}, ${mc.z.toFixed(4)} );`,
		"	return dot( weights, rgb );",
		"}"
	].join("\n");
}
function gc(e) {
	return e !== "";
}
function _c(e, t) {
	let n = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
	return e.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function vc(e, t) {
	return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var yc = /^[ \t]*#include +<([\w\d./]+)>/gm;
function bc(e) {
	return e.replace(yc, Sc);
}
var xc = /* @__PURE__ */ new Map();
function Sc(e, t) {
	let n = xo[t];
	if (n === void 0) {
		let e = xc.get(t);
		if (e === void 0) throw Error("Can not resolve #include <" + t + ">");
		n = xo[e], console.warn("THREE.WebGLRenderer: Shader chunk \"%s\" has been deprecated. Use \"%s\" instead.", t, e);
	}
	return bc(n);
}
var Cc = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function wc(e) {
	return e.replace(Cc, Tc);
}
function Tc(e, t, n, r) {
	let i = "";
	for (let e = parseInt(t); e < parseInt(n); e++) i += r.replace(/\[\s*i\s*\]/g, "[ " + e + " ]").replace(/UNROLLED_LOOP_INDEX/g, e);
	return i;
}
function Ec(e) {
	let t = `precision ${e.precision} float;\n\tprecision ${e.precision} int;\n\tprecision ${e.precision} sampler2D;\n\tprecision ${e.precision} samplerCube;\n\tprecision ${e.precision} sampler3D;\n\tprecision ${e.precision} sampler2DArray;\n\tprecision ${e.precision} sampler2DShadow;\n\tprecision ${e.precision} samplerCubeShadow;\n\tprecision ${e.precision} sampler2DArrayShadow;\n\tprecision ${e.precision} isampler2D;\n\tprecision ${e.precision} isampler3D;\n\tprecision ${e.precision} isamplerCube;\n\tprecision ${e.precision} isampler2DArray;\n\tprecision ${e.precision} usampler2D;\n\tprecision ${e.precision} usampler3D;\n\tprecision ${e.precision} usamplerCube;\n\tprecision ${e.precision} usampler2DArray;\n\t`;
	return e.precision === "highp" ? t += "\n#define HIGH_PRECISION" : e.precision === "mediump" ? t += "\n#define MEDIUM_PRECISION" : e.precision === "lowp" && (t += "\n#define LOW_PRECISION"), t;
}
function Dc(e, t, n, r) {
	let i = e.getContext(), a = n.defines, o = n.vertexShader, s = n.fragmentShader, c = function(e) {
		let t = "SHADOWMAP_TYPE_BASIC";
		return e.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : e.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : e.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
	}(n), l = function(e) {
		let t = "ENVMAP_TYPE_CUBE";
		if (e.envMap) switch (e.envMapMode) {
			case 301:
			case 302:
				t = "ENVMAP_TYPE_CUBE";
				break;
			case 306: t = "ENVMAP_TYPE_CUBE_UV";
		}
		return t;
	}(n), u = function(e) {
		let t = "ENVMAP_MODE_REFLECTION";
		return e.envMap && e.envMapMode === 302 && (t = "ENVMAP_MODE_REFRACTION"), t;
	}(n), d = function(e) {
		let t = "ENVMAP_BLENDING_NONE";
		if (e.envMap) switch (e.combine) {
			case 0:
				t = "ENVMAP_BLENDING_MULTIPLY";
				break;
			case 1:
				t = "ENVMAP_BLENDING_MIX";
				break;
			case 2: t = "ENVMAP_BLENDING_ADD";
		}
		return t;
	}(n), f = function(e) {
		let t = e.envMapCubeUVHeight;
		if (t === null) return null;
		let n = Math.log2(t) - 2, r = 1 / t;
		return {
			texelWidth: 1 / (3 * Math.max(2 ** n, 112)),
			texelHeight: r,
			maxMip: n
		};
	}(n), p = function(e) {
		return [e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(gc).join("\n");
	}(n), m = function(e) {
		let t = [];
		for (let n in e) {
			let r = e[n];
			!1 !== r && t.push("#define " + n + " " + r);
		}
		return t.join("\n");
	}(a), h = i.createProgram(), g, _, v = n.glslVersion ? "#version " + n.glslVersion + "\n" : "";
	n.isRawShaderMaterial ? (g = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m
	].filter(gc).join("\n"), g.length > 0 && (g += "\n"), _ = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m
	].filter(gc).join("\n"), _.length > 0 && (_ += "\n")) : (g = [
		Ec(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m,
		n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
		n.batching ? "#define USE_BATCHING" : "",
		n.batchingColor ? "#define USE_BATCHING_COLOR" : "",
		n.instancing ? "#define USE_INSTANCING" : "",
		n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
		n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.map ? "#define USE_MAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + u : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.mapUv ? "#define MAP_UV " + n.mapUv : "",
		n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
		n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
		n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
		n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
		n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
		n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
		n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
		n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
		n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
		n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
		n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
		n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
		n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
		n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
		n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
		n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
		n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
		n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
		n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
		n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
		n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
		n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
		n.vertexTangents && !1 === n.flatShading ? "#define USE_TANGENT" : "",
		n.vertexColors ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.skinning ? "#define USE_SKINNING" : "",
		n.morphTargets ? "#define USE_MORPHTARGETS" : "",
		n.morphNormals && !1 === n.flatShading ? "#define USE_MORPHNORMALS" : "",
		n.morphColors ? "#define USE_MORPHCOLORS" : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
		n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
		n.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
		"uniform mat4 modelMatrix;",
		"uniform mat4 modelViewMatrix;",
		"uniform mat4 projectionMatrix;",
		"uniform mat4 viewMatrix;",
		"uniform mat3 normalMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		"#ifdef USE_INSTANCING",
		"	attribute mat4 instanceMatrix;",
		"#endif",
		"#ifdef USE_INSTANCING_COLOR",
		"	attribute vec3 instanceColor;",
		"#endif",
		"#ifdef USE_INSTANCING_MORPH",
		"	uniform sampler2D morphTexture;",
		"#endif",
		"attribute vec3 position;",
		"attribute vec3 normal;",
		"attribute vec2 uv;",
		"#ifdef USE_UV1",
		"	attribute vec2 uv1;",
		"#endif",
		"#ifdef USE_UV2",
		"	attribute vec2 uv2;",
		"#endif",
		"#ifdef USE_UV3",
		"	attribute vec2 uv3;",
		"#endif",
		"#ifdef USE_TANGENT",
		"	attribute vec4 tangent;",
		"#endif",
		"#if defined( USE_COLOR_ALPHA )",
		"	attribute vec4 color;",
		"#elif defined( USE_COLOR )",
		"	attribute vec3 color;",
		"#endif",
		"#ifdef USE_SKINNING",
		"	attribute vec4 skinIndex;",
		"	attribute vec4 skinWeight;",
		"#endif",
		"\n"
	].filter(gc).join("\n"), _ = [
		Ec(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m,
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
		n.map ? "#define USE_MAP" : "",
		n.matcap ? "#define USE_MATCAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + l : "",
		n.envMap ? "#define " + u : "",
		n.envMap ? "#define " + d : "",
		f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
		f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
		f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoat ? "#define USE_CLEARCOAT" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.dispersion ? "#define USE_DISPERSION" : "",
		n.iridescence ? "#define USE_IRIDESCENCE" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaTest ? "#define USE_ALPHATEST" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.sheen ? "#define USE_SHEEN" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.vertexTangents && !1 === n.flatShading ? "#define USE_TANGENT" : "",
		n.vertexColors || n.instancingColor || n.batchingColor ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.gradientMap ? "#define USE_GRADIENTMAP" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
		n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
		n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
		n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
		n.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
		"uniform mat4 viewMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		n.toneMapping === 0 ? "" : "#define TONE_MAPPING",
		n.toneMapping === 0 ? "" : xo.tonemapping_pars_fragment,
		n.toneMapping === 0 ? "" : pc("toneMapping", n.toneMapping),
		n.dithering ? "#define DITHERING" : "",
		n.opaque ? "#define OPAQUE" : "",
		xo.colorspace_pars_fragment,
		fc("linearToOutputTexel", n.outputColorSpace),
		hc(),
		n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
		"\n"
	].filter(gc).join("\n")), o = bc(o), o = _c(o, n), o = vc(o, n), s = bc(s), s = _c(s, n), s = vc(s, n), o = wc(o), s = wc(s), !0 !== n.isRawShaderMaterial && (v = "#version 300 es\n", g = [
		p,
		"#define attribute in",
		"#define varying out",
		"#define texture2D texture"
	].join("\n") + "\n" + g, _ = [
		"#define varying in",
		n.glslVersion === "300 es" ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
		n.glslVersion === "300 es" ? "" : "#define gl_FragColor pc_fragColor",
		"#define gl_FragDepthEXT gl_FragDepth",
		"#define texture2D texture",
		"#define textureCube texture",
		"#define texture2DProj textureProj",
		"#define texture2DLodEXT textureLod",
		"#define texture2DProjLodEXT textureProjLod",
		"#define textureCubeLodEXT textureLod",
		"#define texture2DGradEXT textureGrad",
		"#define texture2DProjGradEXT textureProjGrad",
		"#define textureCubeGradEXT textureGrad"
	].join("\n") + "\n" + _);
	let y = v + g + o, b = v + _ + s, x = cc(i, i.VERTEX_SHADER, y), S = cc(i, i.FRAGMENT_SHADER, b);
	function C(t) {
		if (e.debug.checkShaderErrors) {
			let n = i.getProgramInfoLog(h).trim(), r = i.getShaderInfoLog(x).trim(), a = i.getShaderInfoLog(S).trim(), o = !0, s = !0;
			if (!1 === i.getProgramParameter(h, i.LINK_STATUS)) if (o = !1, typeof e.debug.onShaderError == "function") e.debug.onShaderError(i, h, x, S);
			else {
				let e = dc(i, x, "vertex"), r = dc(i, S, "fragment");
				console.error("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(h, i.VALIDATE_STATUS) + "\n\nMaterial Name: " + t.name + "\nMaterial Type: " + t.type + "\n\nProgram Info Log: " + n + "\n" + e + "\n" + r);
			}
			else n === "" ? r !== "" && a !== "" || (s = !1) : console.warn("THREE.WebGLProgram: Program Info Log:", n);
			s && (t.diagnostics = {
				runnable: o,
				programLog: n,
				vertexShader: {
					log: r,
					prefix: g
				},
				fragmentShader: {
					log: a,
					prefix: _
				}
			});
		}
		i.deleteShader(x), i.deleteShader(S), w = new sc(i, h), T = function(e, t) {
			let n = {}, r = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
			for (let i = 0; i < r; i++) {
				let r = e.getActiveAttrib(t, i), a = r.name, o = 1;
				r.type === e.FLOAT_MAT2 && (o = 2), r.type === e.FLOAT_MAT3 && (o = 3), r.type === e.FLOAT_MAT4 && (o = 4), n[a] = {
					type: r.type,
					location: e.getAttribLocation(t, a),
					locationSize: o
				};
			}
			return n;
		}(i, h);
	}
	let w, T;
	i.attachShader(h, x), i.attachShader(h, S), n.index0AttributeName === void 0 ? !0 === n.morphTargets && i.bindAttribLocation(h, 0, "position") : i.bindAttribLocation(h, 0, n.index0AttributeName), i.linkProgram(h), this.getUniforms = function() {
		return w === void 0 && C(this), w;
	}, this.getAttributes = function() {
		return T === void 0 && C(this), T;
	};
	let E = !1 === n.rendererExtensionParallelShaderCompile;
	return this.isReady = function() {
		return !1 === E && (E = i.getProgramParameter(h, 37297)), E;
	}, this.destroy = function() {
		r.releaseStatesOfProgram(this), i.deleteProgram(h), this.program = void 0;
	}, this.type = n.shaderType, this.name = n.shaderName, this.id = lc++, this.cacheKey = t, this.usedTimes = 1, this.program = h, this.vertexShader = x, this.fragmentShader = S, this;
}
var Oc = 0;
var kc = class {
	constructor() {
		this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
	}
	update(e) {
		let t = e.vertexShader, n = e.fragmentShader, r = this._getShaderStage(t), i = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
		return !1 === a.has(r) && (a.add(r), r.usedTimes++), !1 === a.has(i) && (a.add(i), i.usedTimes++), this;
	}
	remove(e) {
		let t = this.materialCache.get(e);
		for (let e of t) e.usedTimes--, e.usedTimes === 0 && this.shaderCache.delete(e.code);
		return this.materialCache.delete(e), this;
	}
	getVertexShaderID(e) {
		return this._getShaderStage(e.vertexShader).id;
	}
	getFragmentShaderID(e) {
		return this._getShaderStage(e.fragmentShader).id;
	}
	dispose() {
		this.shaderCache.clear(), this.materialCache.clear();
	}
	_getShaderCacheForMaterial(e) {
		let t = this.materialCache, n = t.get(e);
		return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
	}
	_getShaderStage(e) {
		let t = this.shaderCache, n = t.get(e);
		return n === void 0 && (n = new Ac(e), t.set(e, n)), n;
	}
};
var Ac = class {
	constructor(e) {
		this.id = Oc++, this.code = e, this.usedTimes = 0;
	}
};
function jc(e, t, n, r, i, a, o) {
	let s = new kn(), c = new kc(), l = /* @__PURE__ */ new Set(), u = [], d = i.logarithmicDepthBuffer, f = i.vertexTextures, p = i.precision, m = {
		MeshDepthMaterial: "depth",
		MeshDistanceMaterial: "distanceRGBA",
		MeshNormalMaterial: "normal",
		MeshBasicMaterial: "basic",
		MeshLambertMaterial: "lambert",
		MeshPhongMaterial: "phong",
		MeshToonMaterial: "toon",
		MeshStandardMaterial: "physical",
		MeshPhysicalMaterial: "physical",
		MeshMatcapMaterial: "matcap",
		LineBasicMaterial: "basic",
		LineDashedMaterial: "dashed",
		PointsMaterial: "points",
		ShadowMaterial: "shadow",
		SpriteMaterial: "sprite"
	};
	function h(e) {
		return l.add(e), e === 0 ? "uv" : `uv${e}`;
	}
	return {
		getParameters: function(a, s, u, g, _) {
			let v = g.fog, y = _.geometry, b = a.isMeshStandardMaterial ? g.environment : null, x = (a.isMeshStandardMaterial ? n : t).get(a.envMap || b), S = x && x.mapping === 306 ? x.image.height : null, C = m[a.type];
			a.precision !== null && (p = i.getMaxPrecision(a.precision), p !== a.precision && console.warn("THREE.WebGLProgram.getParameters:", a.precision, "not supported, using", p, "instead."));
			let w = y.morphAttributes.position || y.morphAttributes.normal || y.morphAttributes.color, T = w === void 0 ? 0 : w.length, E, D, O, k, A = 0;
			if (y.morphAttributes.position !== void 0 && (A = 1), y.morphAttributes.normal !== void 0 && (A = 2), y.morphAttributes.color !== void 0 && (A = 3), C) {
				let e = So[C];
				E = e.vertexShader, D = e.fragmentShader;
			} else E = a.vertexShader, D = a.fragmentShader, c.update(a), O = c.getVertexShaderID(a), k = c.getFragmentShaderID(a);
			let j = e.getRenderTarget(), M = e.state.buffers.depth.getReversed(), N = !0 === _.isInstancedMesh, P = !0 === _.isBatchedMesh, F = !!a.map, ee = !!a.matcap, te = !!x, ne = !!a.aoMap, re = !!a.lightMap, ie = !!a.bumpMap, ae = !!a.normalMap, oe = !!a.displacementMap, se = !!a.emissiveMap, ce = !!a.metalnessMap, le = !!a.roughnessMap, ue = a.anisotropy > 0, de = a.clearcoat > 0, fe = a.dispersion > 0, pe = a.iridescence > 0, me = a.sheen > 0, I = a.transmission > 0, he = ue && !!a.anisotropyMap, ge = de && !!a.clearcoatMap, _e = de && !!a.clearcoatNormalMap, ve = de && !!a.clearcoatRoughnessMap, ye = pe && !!a.iridescenceMap, be = pe && !!a.iridescenceThicknessMap, xe = me && !!a.sheenColorMap, Se = me && !!a.sheenRoughnessMap, Ce = !!a.specularMap, we = !!a.specularColorMap, Te = !!a.specularIntensityMap, Ee = I && !!a.transmissionMap, De = I && !!a.thicknessMap, Oe = !!a.gradientMap, ke = !!a.alphaMap, Ae = a.alphaTest > 0, je = !!a.alphaHash, Me = !!a.extensions, Ne = 0;
			a.toneMapped && (j !== null && !0 !== j.isXRRenderTarget || (Ne = e.toneMapping));
			let Pe = {
				shaderID: C,
				shaderType: a.type,
				shaderName: a.name,
				vertexShader: E,
				fragmentShader: D,
				defines: a.defines,
				customVertexShaderID: O,
				customFragmentShaderID: k,
				isRawShaderMaterial: !0 === a.isRawShaderMaterial,
				glslVersion: a.glslVersion,
				precision: p,
				batching: P,
				batchingColor: P && _._colorsTexture !== null,
				instancing: N,
				instancingColor: N && _.instanceColor !== null,
				instancingMorph: N && _.morphTexture !== null,
				supportsVertexTextures: f,
				outputColorSpace: j === null ? e.outputColorSpace : !0 === j.isXRRenderTarget ? j.texture.colorSpace : Xe,
				alphaToCoverage: !!a.alphaToCoverage,
				map: F,
				matcap: ee,
				envMap: te,
				envMapMode: te && x.mapping,
				envMapCubeUVHeight: S,
				aoMap: ne,
				lightMap: re,
				bumpMap: ie,
				normalMap: ae,
				displacementMap: f && oe,
				emissiveMap: se,
				normalMapObjectSpace: ae && a.normalMapType === 1,
				normalMapTangentSpace: ae && a.normalMapType === 0,
				metalnessMap: ce,
				roughnessMap: le,
				anisotropy: ue,
				anisotropyMap: he,
				clearcoat: de,
				clearcoatMap: ge,
				clearcoatNormalMap: _e,
				clearcoatRoughnessMap: ve,
				dispersion: fe,
				iridescence: pe,
				iridescenceMap: ye,
				iridescenceThicknessMap: be,
				sheen: me,
				sheenColorMap: xe,
				sheenRoughnessMap: Se,
				specularMap: Ce,
				specularColorMap: we,
				specularIntensityMap: Te,
				transmission: I,
				transmissionMap: Ee,
				thicknessMap: De,
				gradientMap: Oe,
				opaque: !1 === a.transparent && a.blending === 1 && !1 === a.alphaToCoverage,
				alphaMap: ke,
				alphaTest: Ae,
				alphaHash: je,
				combine: a.combine,
				mapUv: F && h(a.map.channel),
				aoMapUv: ne && h(a.aoMap.channel),
				lightMapUv: re && h(a.lightMap.channel),
				bumpMapUv: ie && h(a.bumpMap.channel),
				normalMapUv: ae && h(a.normalMap.channel),
				displacementMapUv: oe && h(a.displacementMap.channel),
				emissiveMapUv: se && h(a.emissiveMap.channel),
				metalnessMapUv: ce && h(a.metalnessMap.channel),
				roughnessMapUv: le && h(a.roughnessMap.channel),
				anisotropyMapUv: he && h(a.anisotropyMap.channel),
				clearcoatMapUv: ge && h(a.clearcoatMap.channel),
				clearcoatNormalMapUv: _e && h(a.clearcoatNormalMap.channel),
				clearcoatRoughnessMapUv: ve && h(a.clearcoatRoughnessMap.channel),
				iridescenceMapUv: ye && h(a.iridescenceMap.channel),
				iridescenceThicknessMapUv: be && h(a.iridescenceThicknessMap.channel),
				sheenColorMapUv: xe && h(a.sheenColorMap.channel),
				sheenRoughnessMapUv: Se && h(a.sheenRoughnessMap.channel),
				specularMapUv: Ce && h(a.specularMap.channel),
				specularColorMapUv: we && h(a.specularColorMap.channel),
				specularIntensityMapUv: Te && h(a.specularIntensityMap.channel),
				transmissionMapUv: Ee && h(a.transmissionMap.channel),
				thicknessMapUv: De && h(a.thicknessMap.channel),
				alphaMapUv: ke && h(a.alphaMap.channel),
				vertexTangents: !!y.attributes.tangent && (ae || ue),
				vertexColors: a.vertexColors,
				vertexAlphas: !0 === a.vertexColors && !!y.attributes.color && y.attributes.color.itemSize === 4,
				pointsUvs: !0 === _.isPoints && !!y.attributes.uv && (F || ke),
				fog: !!v,
				useFog: !0 === a.fog,
				fogExp2: !!v && v.isFogExp2,
				flatShading: !0 === a.flatShading,
				sizeAttenuation: !0 === a.sizeAttenuation,
				logarithmicDepthBuffer: d,
				reverseDepthBuffer: M,
				skinning: !0 === _.isSkinnedMesh,
				morphTargets: y.morphAttributes.position !== void 0,
				morphNormals: y.morphAttributes.normal !== void 0,
				morphColors: y.morphAttributes.color !== void 0,
				morphTargetsCount: T,
				morphTextureStride: A,
				numDirLights: s.directional.length,
				numPointLights: s.point.length,
				numSpotLights: s.spot.length,
				numSpotLightMaps: s.spotLightMap.length,
				numRectAreaLights: s.rectArea.length,
				numHemiLights: s.hemi.length,
				numDirLightShadows: s.directionalShadowMap.length,
				numPointLightShadows: s.pointShadowMap.length,
				numSpotLightShadows: s.spotShadowMap.length,
				numSpotLightShadowsWithMaps: s.numSpotLightShadowsWithMaps,
				numLightProbes: s.numLightProbes,
				numClippingPlanes: o.numPlanes,
				numClipIntersection: o.numIntersection,
				dithering: a.dithering,
				shadowMapEnabled: e.shadowMap.enabled && u.length > 0,
				shadowMapType: e.shadowMap.type,
				toneMapping: Ne,
				decodeVideoTexture: F && !0 === a.map.isVideoTexture && Et.getTransfer(a.map.colorSpace) === "srgb",
				decodeVideoTextureEmissive: se && !0 === a.emissiveMap.isVideoTexture && Et.getTransfer(a.emissiveMap.colorSpace) === "srgb",
				premultipliedAlpha: a.premultipliedAlpha,
				doubleSided: a.side === 2,
				flipSided: a.side === 1,
				useDepthPacking: a.depthPacking >= 0,
				depthPacking: a.depthPacking || 0,
				index0AttributeName: a.index0AttributeName,
				extensionClipCullDistance: Me && !0 === a.extensions.clipCullDistance && r.has("WEBGL_clip_cull_distance"),
				extensionMultiDraw: (Me && !0 === a.extensions.multiDraw || P) && r.has("WEBGL_multi_draw"),
				rendererExtensionParallelShaderCompile: r.has("KHR_parallel_shader_compile"),
				customProgramCacheKey: a.customProgramCacheKey()
			};
			return Pe.vertexUv1s = l.has(1), Pe.vertexUv2s = l.has(2), Pe.vertexUv3s = l.has(3), l.clear(), Pe;
		},
		getProgramCacheKey: function(t) {
			let n = [];
			if (t.shaderID ? n.push(t.shaderID) : (n.push(t.customVertexShaderID), n.push(t.customFragmentShaderID)), t.defines !== void 0) for (let e in t.defines) n.push(e), n.push(t.defines[e]);
			return !1 === t.isRawShaderMaterial && (function(e, t) {
				e.push(t.precision), e.push(t.outputColorSpace), e.push(t.envMapMode), e.push(t.envMapCubeUVHeight), e.push(t.mapUv), e.push(t.alphaMapUv), e.push(t.lightMapUv), e.push(t.aoMapUv), e.push(t.bumpMapUv), e.push(t.normalMapUv), e.push(t.displacementMapUv), e.push(t.emissiveMapUv), e.push(t.metalnessMapUv), e.push(t.roughnessMapUv), e.push(t.anisotropyMapUv), e.push(t.clearcoatMapUv), e.push(t.clearcoatNormalMapUv), e.push(t.clearcoatRoughnessMapUv), e.push(t.iridescenceMapUv), e.push(t.iridescenceThicknessMapUv), e.push(t.sheenColorMapUv), e.push(t.sheenRoughnessMapUv), e.push(t.specularMapUv), e.push(t.specularColorMapUv), e.push(t.specularIntensityMapUv), e.push(t.transmissionMapUv), e.push(t.thicknessMapUv), e.push(t.combine), e.push(t.fogExp2), e.push(t.sizeAttenuation), e.push(t.morphTargetsCount), e.push(t.morphAttributeCount), e.push(t.numDirLights), e.push(t.numPointLights), e.push(t.numSpotLights), e.push(t.numSpotLightMaps), e.push(t.numHemiLights), e.push(t.numRectAreaLights), e.push(t.numDirLightShadows), e.push(t.numPointLightShadows), e.push(t.numSpotLightShadows), e.push(t.numSpotLightShadowsWithMaps), e.push(t.numLightProbes), e.push(t.shadowMapType), e.push(t.toneMapping), e.push(t.numClippingPlanes), e.push(t.numClipIntersection), e.push(t.depthPacking);
			}(n, t), function(e, t) {
				s.disableAll(), t.supportsVertexTextures && s.enable(0), t.instancing && s.enable(1), t.instancingColor && s.enable(2), t.instancingMorph && s.enable(3), t.matcap && s.enable(4), t.envMap && s.enable(5), t.normalMapObjectSpace && s.enable(6), t.normalMapTangentSpace && s.enable(7), t.clearcoat && s.enable(8), t.iridescence && s.enable(9), t.alphaTest && s.enable(10), t.vertexColors && s.enable(11), t.vertexAlphas && s.enable(12), t.vertexUv1s && s.enable(13), t.vertexUv2s && s.enable(14), t.vertexUv3s && s.enable(15), t.vertexTangents && s.enable(16), t.anisotropy && s.enable(17), t.alphaHash && s.enable(18), t.batching && s.enable(19), t.dispersion && s.enable(20), t.batchingColor && s.enable(21), e.push(s.mask), s.disableAll(), t.fog && s.enable(0), t.useFog && s.enable(1), t.flatShading && s.enable(2), t.logarithmicDepthBuffer && s.enable(3), t.reverseDepthBuffer && s.enable(4), t.skinning && s.enable(5), t.morphTargets && s.enable(6), t.morphNormals && s.enable(7), t.morphColors && s.enable(8), t.premultipliedAlpha && s.enable(9), t.shadowMapEnabled && s.enable(10), t.doubleSided && s.enable(11), t.flipSided && s.enable(12), t.useDepthPacking && s.enable(13), t.dithering && s.enable(14), t.transmission && s.enable(15), t.sheen && s.enable(16), t.opaque && s.enable(17), t.pointsUvs && s.enable(18), t.decodeVideoTexture && s.enable(19), t.decodeVideoTextureEmissive && s.enable(20), t.alphaToCoverage && s.enable(21), e.push(s.mask);
			}(n, t), n.push(e.outputColorSpace)), n.push(t.customProgramCacheKey), n.join();
		},
		getUniforms: function(e) {
			let t = m[e.type], n;
			if (t) {
				let e = So[t];
				n = Jr.clone(e.uniforms);
			} else n = e.uniforms;
			return n;
		},
		acquireProgram: function(t, n) {
			let r;
			for (let e = 0, t = u.length; e < t; e++) {
				let t = u[e];
				if (t.cacheKey === n) {
					r = t, ++r.usedTimes;
					break;
				}
			}
			return r === void 0 && (r = new Dc(e, n, t, a), u.push(r)), r;
		},
		releaseProgram: function(e) {
			if (--e.usedTimes == 0) {
				let t = u.indexOf(e);
				u[t] = u[u.length - 1], u.pop(), e.destroy();
			}
		},
		releaseShaderCache: function(e) {
			c.remove(e);
		},
		programs: u,
		dispose: function() {
			c.dispose();
		}
	};
}
function Mc() {
	let e = /* @__PURE__ */ new WeakMap();
	return {
		has: function(t) {
			return e.has(t);
		},
		get: function(t) {
			let n = e.get(t);
			return n === void 0 && (n = {}, e.set(t, n)), n;
		},
		remove: function(t) {
			e.delete(t);
		},
		update: function(t, n, r) {
			e.get(t)[n] = r;
		},
		dispose: function() {
			e = /* @__PURE__ */ new WeakMap();
		}
	};
}
function Nc(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.material.id === t.material.id ? e.z === t.z ? e.id - t.id : e.z - t.z : e.material.id - t.material.id : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function Pc(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.z === t.z ? e.id - t.id : t.z - e.z : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function Fc() {
	let e = [], t = 0, n = [], r = [], i = [];
	function a(n, r, i, a, o, s) {
		let c = e[t];
		return c === void 0 ? (c = {
			id: n.id,
			object: n,
			geometry: r,
			material: i,
			groupOrder: a,
			renderOrder: n.renderOrder,
			z: o,
			group: s
		}, e[t] = c) : (c.id = n.id, c.object = n, c.geometry = r, c.material = i, c.groupOrder = a, c.renderOrder = n.renderOrder, c.z = o, c.group = s), t++, c;
	}
	return {
		opaque: n,
		transmissive: r,
		transparent: i,
		init: function() {
			t = 0, n.length = 0, r.length = 0, i.length = 0;
		},
		push: function(e, t, o, s, c, l) {
			let u = a(e, t, o, s, c, l);
			o.transmission > 0 ? r.push(u) : !0 === o.transparent ? i.push(u) : n.push(u);
		},
		unshift: function(e, t, o, s, c, l) {
			let u = a(e, t, o, s, c, l);
			o.transmission > 0 ? r.unshift(u) : !0 === o.transparent ? i.unshift(u) : n.unshift(u);
		},
		finish: function() {
			for (let n = t, r = e.length; n < r; n++) {
				let t = e[n];
				if (t.id === null) break;
				t.id = null, t.object = null, t.geometry = null, t.material = null, t.group = null;
			}
		},
		sort: function(e, t) {
			n.length > 1 && n.sort(e || Nc), r.length > 1 && r.sort(t || Pc), i.length > 1 && i.sort(t || Pc);
		}
	};
}
function Ic() {
	let e = /* @__PURE__ */ new WeakMap();
	return {
		get: function(t, n) {
			let r = e.get(t), i;
			return r === void 0 ? (i = new Fc(), e.set(t, [i])) : n >= r.length ? (i = new Fc(), r.push(i)) : i = r[n], i;
		},
		dispose: function() {
			e = /* @__PURE__ */ new WeakMap();
		}
	};
}
function Lc() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "DirectionalLight":
				n = {
					direction: new z(),
					color: new ur()
				};
				break;
			case "SpotLight":
				n = {
					position: new z(),
					direction: new z(),
					color: new ur(),
					distance: 0,
					coneCos: 0,
					penumbraCos: 0,
					decay: 0
				};
				break;
			case "PointLight":
				n = {
					position: new z(),
					color: new ur(),
					distance: 0,
					decay: 0
				};
				break;
			case "HemisphereLight":
				n = {
					direction: new z(),
					skyColor: new ur(),
					groundColor: new ur()
				};
				break;
			case "RectAreaLight": n = {
				color: new ur(),
				position: new z(),
				halfWidth: new z(),
				halfHeight: new z()
			};
		}
		return e[t.id] = n, n;
	} };
}
var Rc = 0;
function zc(e, t) {
	return (t.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + +!!t.map - !!e.map;
}
function Bc(e) {
	let t = new Lc(), n = function() {
		let e = {};
		return { get: function(t) {
			if (e[t.id] !== void 0) return e[t.id];
			let n;
			switch (t.type) {
				case "DirectionalLight":
				case "SpotLight":
					n = {
						shadowIntensity: 1,
						shadowBias: 0,
						shadowNormalBias: 0,
						shadowRadius: 1,
						shadowMapSize: new R()
					};
					break;
				case "PointLight": n = {
					shadowIntensity: 1,
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new R(),
					shadowCameraNear: 1,
					shadowCameraFar: 1e3
				};
			}
			return e[t.id] = n, n;
		} };
	}(), r = {
		version: 0,
		hash: {
			directionalLength: -1,
			pointLength: -1,
			spotLength: -1,
			rectAreaLength: -1,
			hemiLength: -1,
			numDirectionalShadows: -1,
			numPointShadows: -1,
			numSpotShadows: -1,
			numSpotMaps: -1,
			numLightProbes: -1
		},
		ambient: [
			0,
			0,
			0
		],
		probe: [],
		directional: [],
		directionalShadow: [],
		directionalShadowMap: [],
		directionalShadowMatrix: [],
		spot: [],
		spotLightMap: [],
		spotShadow: [],
		spotShadowMap: [],
		spotLightMatrix: [],
		rectArea: [],
		rectAreaLTC1: null,
		rectAreaLTC2: null,
		point: [],
		pointShadow: [],
		pointShadowMap: [],
		pointShadowMatrix: [],
		hemi: [],
		numSpotLightShadowsWithMaps: 0,
		numLightProbes: 0
	};
	for (let e = 0; e < 9; e++) r.probe.push(new z());
	let i = new z(), a = new vn(), o = new vn();
	return {
		setup: function(i) {
			let a = 0, o = 0, s = 0;
			for (let e = 0; e < 9; e++) r.probe[e].set(0, 0, 0);
			let c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0;
			i.sort(zc);
			for (let e = 0, y = i.length; e < y; e++) {
				let y = i[e], b = y.color, x = y.intensity, S = y.distance, C = y.shadow && y.shadow.map ? y.shadow.map.texture : null;
				if (y.isAmbientLight) a += b.r * x, o += b.g * x, s += b.b * x;
				else if (y.isLightProbe) {
					for (let e = 0; e < 9; e++) r.probe[e].addScaledVector(y.sh.coefficients[e], x);
					v++;
				} else if (y.isDirectionalLight) {
					let e = t.get(y);
					if (e.color.copy(y.color).multiplyScalar(y.intensity), y.castShadow) {
						let e = y.shadow, t = n.get(y);
						t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, r.directionalShadow[c] = t, r.directionalShadowMap[c] = C, r.directionalShadowMatrix[c] = y.shadow.matrix, p++;
					}
					r.directional[c] = e, c++;
				} else if (y.isSpotLight) {
					let e = t.get(y);
					e.position.setFromMatrixPosition(y.matrixWorld), e.color.copy(b).multiplyScalar(x), e.distance = S, e.coneCos = Math.cos(y.angle), e.penumbraCos = Math.cos(y.angle * (1 - y.penumbra)), e.decay = y.decay, r.spot[u] = e;
					let i = y.shadow;
					if (y.map && (r.spotLightMap[g] = y.map, g++, i.updateMatrices(y), y.castShadow && _++), r.spotLightMatrix[u] = i.matrix, y.castShadow) {
						let e = n.get(y);
						e.shadowIntensity = i.intensity, e.shadowBias = i.bias, e.shadowNormalBias = i.normalBias, e.shadowRadius = i.radius, e.shadowMapSize = i.mapSize, r.spotShadow[u] = e, r.spotShadowMap[u] = C, h++;
					}
					u++;
				} else if (y.isRectAreaLight) {
					let e = t.get(y);
					e.color.copy(b).multiplyScalar(x), e.halfWidth.set(.5 * y.width, 0, 0), e.halfHeight.set(0, .5 * y.height, 0), r.rectArea[d] = e, d++;
				} else if (y.isPointLight) {
					let e = t.get(y);
					if (e.color.copy(y.color).multiplyScalar(y.intensity), e.distance = y.distance, e.decay = y.decay, y.castShadow) {
						let e = y.shadow, t = n.get(y);
						t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, t.shadowCameraNear = e.camera.near, t.shadowCameraFar = e.camera.far, r.pointShadow[l] = t, r.pointShadowMap[l] = C, r.pointShadowMatrix[l] = y.shadow.matrix, m++;
					}
					r.point[l] = e, l++;
				} else if (y.isHemisphereLight) {
					let e = t.get(y);
					e.skyColor.copy(y.color).multiplyScalar(x), e.groundColor.copy(y.groundColor).multiplyScalar(x), r.hemi[f] = e, f++;
				}
			}
			d > 0 && (!0 === e.has("OES_texture_float_linear") ? (r.rectAreaLTC1 = B.LTC_FLOAT_1, r.rectAreaLTC2 = B.LTC_FLOAT_2) : (r.rectAreaLTC1 = B.LTC_HALF_1, r.rectAreaLTC2 = B.LTC_HALF_2)), r.ambient[0] = a, r.ambient[1] = o, r.ambient[2] = s;
			let y = r.hash;
			y.directionalLength === c && y.pointLength === l && y.spotLength === u && y.rectAreaLength === d && y.hemiLength === f && y.numDirectionalShadows === p && y.numPointShadows === m && y.numSpotShadows === h && y.numSpotMaps === g && y.numLightProbes === v || (r.directional.length = c, r.spot.length = u, r.rectArea.length = d, r.point.length = l, r.hemi.length = f, r.directionalShadow.length = p, r.directionalShadowMap.length = p, r.pointShadow.length = m, r.pointShadowMap.length = m, r.spotShadow.length = h, r.spotShadowMap.length = h, r.directionalShadowMatrix.length = p, r.pointShadowMatrix.length = m, r.spotLightMatrix.length = h + g - _, r.spotLightMap.length = g, r.numSpotLightShadowsWithMaps = _, r.numLightProbes = v, y.directionalLength = c, y.pointLength = l, y.spotLength = u, y.rectAreaLength = d, y.hemiLength = f, y.numDirectionalShadows = p, y.numPointShadows = m, y.numSpotShadows = h, y.numSpotMaps = g, y.numLightProbes = v, r.version = Rc++);
		},
		setupView: function(e, t) {
			let n = 0, s = 0, c = 0, l = 0, u = 0, d = t.matrixWorldInverse;
			for (let t = 0, f = e.length; t < f; t++) {
				let f = e[t];
				if (f.isDirectionalLight) {
					let e = r.directional[n];
					e.direction.setFromMatrixPosition(f.matrixWorld), i.setFromMatrixPosition(f.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(d), n++;
				} else if (f.isSpotLight) {
					let e = r.spot[c];
					e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), e.direction.setFromMatrixPosition(f.matrixWorld), i.setFromMatrixPosition(f.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(d), c++;
				} else if (f.isRectAreaLight) {
					let e = r.rectArea[l];
					e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), o.identity(), a.copy(f.matrixWorld), a.premultiply(d), o.extractRotation(a), e.halfWidth.set(.5 * f.width, 0, 0), e.halfHeight.set(0, .5 * f.height, 0), e.halfWidth.applyMatrix4(o), e.halfHeight.applyMatrix4(o), l++;
				} else if (f.isPointLight) {
					let e = r.point[s];
					e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), s++;
				} else if (f.isHemisphereLight) {
					let e = r.hemi[u];
					e.direction.setFromMatrixPosition(f.matrixWorld), e.direction.transformDirection(d), u++;
				}
			}
		},
		state: r
	};
}
function Vc(e) {
	let t = new Bc(e), n = [], r = [], i = {
		lightsArray: n,
		shadowsArray: r,
		camera: null,
		lights: t,
		transmissionRenderTarget: {}
	};
	return {
		init: function(e) {
			i.camera = e, n.length = 0, r.length = 0;
		},
		state: i,
		setupLights: function() {
			t.setup(n);
		},
		setupLightsView: function(e) {
			t.setupView(n, e);
		},
		pushLight: function(e) {
			n.push(e);
		},
		pushShadow: function(e) {
			r.push(e);
		}
	};
}
function Hc(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		get: function(n, r = 0) {
			let i = t.get(n), a;
			return i === void 0 ? (a = new Vc(e), t.set(n, [a])) : r >= i.length ? (a = new Vc(e), i.push(a)) : a = i[r], a;
		},
		dispose: function() {
			t = /* @__PURE__ */ new WeakMap();
		}
	};
}
function Uc(e, t, n) {
	let r = new gi(), i = new R(), a = new R(), o = new It(), s = new Wa({ depthPacking: Je }), c = new Ga(), l = {}, u = n.maxTextureSize, d = {
		0: 1,
		1: 0,
		2: 2
	}, f = new Yr({
		defines: { VSM_SAMPLES: 8 },
		uniforms: {
			shadow_pass: { value: null },
			resolution: { value: new R() },
			radius: { value: 4 }
		},
		vertexShader: "void main() {\n	gl_Position = vec4( position, 1.0 );\n}",
		fragmentShader: "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( squared_mean - mean * mean );\n	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"
	}), p = f.clone();
	p.defines.HORIZONTAL_PASS = 1;
	let m = new Ar();
	m.setAttribute("position", new yr(new Float32Array([
		-1,
		-1,
		.5,
		3,
		-1,
		.5,
		-1,
		3,
		.5
	]), 3));
	let h = new Hr(m, f), g = this;
	this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
	let _ = this.type;
	function v(n, r) {
		let a = t.update(h);
		f.defines.VSM_SAMPLES !== n.blurSamples && (f.defines.VSM_SAMPLES = n.blurSamples, p.defines.VSM_SAMPLES = n.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), n.mapPass === null && (n.mapPass = new Rt(i.x, i.y)), f.uniforms.shadow_pass.value = n.map.texture, f.uniforms.resolution.value = n.mapSize, f.uniforms.radius.value = n.radius, e.setRenderTarget(n.mapPass), e.clear(), e.renderBufferDirect(r, null, a, f, h, null), p.uniforms.shadow_pass.value = n.mapPass.texture, p.uniforms.resolution.value = n.mapSize, p.uniforms.radius.value = n.radius, e.setRenderTarget(n.map), e.clear(), e.renderBufferDirect(r, null, a, p, h, null);
	}
	function y(t, n, r, i) {
		let a = null, o = !0 === r.isPointLight ? t.customDistanceMaterial : t.customDepthMaterial;
		if (o !== void 0) a = o;
		else if (a = !0 === r.isPointLight ? c : s, e.localClippingEnabled && !0 === n.clipShadows && Array.isArray(n.clippingPlanes) && n.clippingPlanes.length !== 0 || n.displacementMap && n.displacementScale !== 0 || n.alphaMap && n.alphaTest > 0 || n.map && n.alphaTest > 0) {
			let e = a.uuid, t = n.uuid, r = l[e];
			r === void 0 && (r = {}, l[e] = r);
			let i = r[t];
			i === void 0 && (i = a.clone(), r[t] = i, n.addEventListener("dispose", x)), a = i;
		}
		return a.visible = n.visible, a.wireframe = n.wireframe, a.side = i === 3 ? n.shadowSide === null ? n.side : n.shadowSide : n.shadowSide === null ? d[n.side] : n.shadowSide, a.alphaMap = n.alphaMap, a.alphaTest = n.alphaTest, a.map = n.map, a.clipShadows = n.clipShadows, a.clippingPlanes = n.clippingPlanes, a.clipIntersection = n.clipIntersection, a.displacementMap = n.displacementMap, a.displacementScale = n.displacementScale, a.displacementBias = n.displacementBias, a.wireframeLinewidth = n.wireframeLinewidth, a.linewidth = n.linewidth, !0 === r.isPointLight && !0 === a.isMeshDistanceMaterial && (e.properties.get(a).light = r), a;
	}
	function b(n, i, a, o, s) {
		if (!1 === n.visible) return;
		if (n.layers.test(i.layers) && (n.isMesh || n.isLine || n.isPoints) && (n.castShadow || n.receiveShadow && s === 3) && (!n.frustumCulled || r.intersectsObject(n))) {
			n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse, n.matrixWorld);
			let r = t.update(n), c = n.material;
			if (Array.isArray(c)) {
				let t = r.groups;
				for (let l = 0, u = t.length; l < u; l++) {
					let u = t[l], d = c[u.materialIndex];
					if (d && d.visible) {
						let t = y(n, d, o, s);
						n.onBeforeShadow(e, n, i, a, r, t, u), e.renderBufferDirect(a, null, r, t, n, u), n.onAfterShadow(e, n, i, a, r, t, u);
					}
				}
			} else if (c.visible) {
				let t = y(n, c, o, s);
				n.onBeforeShadow(e, n, i, a, r, t, null), e.renderBufferDirect(a, null, r, t, n, null), n.onAfterShadow(e, n, i, a, r, t, null);
			}
		}
		let c = n.children;
		for (let e = 0, t = c.length; e < t; e++) b(c[e], i, a, o, s);
	}
	function x(e) {
		e.target.removeEventListener("dispose", x);
		for (let t in l) {
			let n = l[t], r = e.target.uuid;
			r in n && (n[r].dispose(), delete n[r]);
		}
	}
	this.render = function(t, n, s) {
		if (!1 === g.enabled || !1 === g.autoUpdate && !1 === g.needsUpdate || t.length === 0) return;
		let c = e.getRenderTarget(), l = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), f = e.state;
		f.setBlending(0), f.buffers.color.setClear(1, 1, 1, 1), f.buffers.depth.setTest(!0), f.setScissorTest(!1);
		let p = _ !== 3 && this.type === 3, m = _ === 3 && this.type !== 3;
		for (let c = 0, l = t.length; c < l; c++) {
			let l = t[c], d = l.shadow;
			if (d === void 0) {
				console.warn("THREE.WebGLShadowMap:", l, "has no shadow.");
				continue;
			}
			if (!1 === d.autoUpdate && !1 === d.needsUpdate) continue;
			i.copy(d.mapSize);
			let h = d.getFrameExtents();
			if (i.multiply(h), a.copy(d.mapSize), (i.x > u || i.y > u) && (i.x > u && (a.x = Math.floor(u / h.x), i.x = a.x * h.x, d.mapSize.x = a.x), i.y > u && (a.y = Math.floor(u / h.y), i.y = a.y * h.y, d.mapSize.y = a.y)), d.map === null || !0 === p || !0 === m) {
				let e = this.type === 3 ? {} : {
					minFilter: Se,
					magFilter: Se
				};
				d.map !== null && d.map.dispose(), d.map = new Rt(i.x, i.y, e), d.map.texture.name = l.name + ".shadowMap", d.camera.updateProjectionMatrix();
			}
			e.setRenderTarget(d.map), e.clear();
			let g = d.getViewportCount();
			for (let e = 0; e < g; e++) {
				let t = d.getViewport(e);
				o.set(a.x * t.x, a.y * t.y, a.x * t.z, a.y * t.w), f.viewport(o), d.updateMatrices(l, e), r = d.getFrustum(), b(n, s, d.camera, l, this.type);
			}
			!0 !== d.isPointLightShadow && this.type === 3 && v(d, s), d.needsUpdate = !1;
		}
		_ = this.type, g.needsUpdate = !1, e.setRenderTarget(c, l, d);
	};
}
var Wc = {
	0: 1,
	2: 6,
	4: 7,
	3: 5,
	1: 0,
	6: 2,
	7: 4,
	5: 3
};
function Gc(e, t) {
	let n = new function() {
		let t = !1, n = new It(), r = null, i = new It(0, 0, 0, 0);
		return {
			setMask: function(n) {
				r === n || t || (e.colorMask(n, n, n, n), r = n);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t, r, a, o, s) {
				!0 === s && (t *= o, r *= o, a *= o), n.set(t, r, a, o), !1 === i.equals(n) && (e.clearColor(t, r, a, o), i.copy(n));
			},
			reset: function() {
				t = !1, r = null, i.set(-1, 0, 0, 0);
			}
		};
	}(), r = new function() {
		let n = !1, r = !1, i = null, a = null, o = null;
		return {
			setReversed: function(e) {
				if (r !== e) {
					let n = t.get("EXT_clip_control");
					e ? n.clipControlEXT(n.LOWER_LEFT_EXT, n.ZERO_TO_ONE_EXT) : n.clipControlEXT(n.LOWER_LEFT_EXT, n.NEGATIVE_ONE_TO_ONE_EXT), r = e;
					let i = o;
					o = null, this.setClear(i);
				}
			},
			getReversed: function() {
				return r;
			},
			setTest: function(t) {
				t ? ie(e.DEPTH_TEST) : ae(e.DEPTH_TEST);
			},
			setMask: function(t) {
				i === t || n || (e.depthMask(t), i = t);
			},
			setFunc: function(t) {
				if (r && (t = Wc[t]), a !== t) {
					switch (t) {
						case 0:
							e.depthFunc(e.NEVER);
							break;
						case 1:
							e.depthFunc(e.ALWAYS);
							break;
						case 2:
							e.depthFunc(e.LESS);
							break;
						case 3:
							e.depthFunc(e.LEQUAL);
							break;
						case 4:
							e.depthFunc(e.EQUAL);
							break;
						case 5:
							e.depthFunc(e.GEQUAL);
							break;
						case 6:
							e.depthFunc(e.GREATER);
							break;
						case 7:
							e.depthFunc(e.NOTEQUAL);
							break;
						default: e.depthFunc(e.LEQUAL);
					}
					a = t;
				}
			},
			setLocked: function(e) {
				n = e;
			},
			setClear: function(t) {
				o !== t && (r && (t = 1 - t), e.clearDepth(t), o = t);
			},
			reset: function() {
				n = !1, i = null, a = null, o = null, r = !1;
			}
		};
	}(), i = new function() {
		let t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
		return {
			setTest: function(n) {
				t || (n ? ie(e.STENCIL_TEST) : ae(e.STENCIL_TEST));
			},
			setMask: function(r) {
				n === r || t || (e.stencilMask(r), n = r);
			},
			setFunc: function(t, n, o) {
				r === t && i === n && a === o || (e.stencilFunc(t, n, o), r = t, i = n, a = o);
			},
			setOp: function(t, n, r) {
				o === t && s === n && c === r || (e.stencilOp(t, n, r), o = t, s = n, c = r);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t) {
				l !== t && (e.clearStencil(t), l = t);
			},
			reset: function() {
				t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
			}
		};
	}(), a = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap(), s = {}, c = {}, l = /* @__PURE__ */ new WeakMap(), u = [], d = null, f = !1, p = null, m = null, h = null, g = null, _ = null, v = null, y = null, b = new ur(0, 0, 0), x = 0, S = !1, C = null, w = null, T = null, E = null, D = null, O = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS), k = !1, A = 0, j = e.getParameter(e.VERSION);
	j.indexOf("WebGL") === -1 ? j.indexOf("OpenGL ES") !== -1 && (A = parseFloat(/^OpenGL ES (\d)/.exec(j)[1]), k = A >= 2) : (A = parseFloat(/^WebGL (\d)/.exec(j)[1]), k = A >= 1);
	let M = null, N = {}, P = e.getParameter(e.SCISSOR_BOX), F = e.getParameter(e.VIEWPORT), ee = new It().fromArray(P), te = new It().fromArray(F);
	function ne(t, n, r, i) {
		let a = new Uint8Array(4), o = e.createTexture();
		e.bindTexture(t, o), e.texParameteri(t, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(t, e.TEXTURE_MAG_FILTER, e.NEAREST);
		for (let o = 0; o < r; o++) t === e.TEXTURE_3D || t === e.TEXTURE_2D_ARRAY ? e.texImage3D(n, 0, e.RGBA, 1, 1, i, 0, e.RGBA, e.UNSIGNED_BYTE, a) : e.texImage2D(n + o, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, a);
		return o;
	}
	let re = {};
	function ie(t) {
		!0 !== s[t] && (e.enable(t), s[t] = !0);
	}
	function ae(t) {
		!1 !== s[t] && (e.disable(t), s[t] = !1);
	}
	re[e.TEXTURE_2D] = ne(e.TEXTURE_2D, e.TEXTURE_2D, 1), re[e.TEXTURE_CUBE_MAP] = ne(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), re[e.TEXTURE_2D_ARRAY] = ne(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), re[e.TEXTURE_3D] = ne(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), n.setClear(0, 0, 0, 1), r.setClear(1), i.setClear(0), ie(e.DEPTH_TEST), r.setFunc(3), le(!1), ue(1), ie(e.CULL_FACE), ce(0);
	let oe = {
		100: e.FUNC_ADD,
		101: e.FUNC_SUBTRACT,
		102: e.FUNC_REVERSE_SUBTRACT
	};
	oe[103] = e.MIN, oe[104] = e.MAX;
	let se = {
		200: e.ZERO,
		201: e.ONE,
		202: e.SRC_COLOR,
		204: e.SRC_ALPHA,
		210: e.SRC_ALPHA_SATURATE,
		208: e.DST_COLOR,
		206: e.DST_ALPHA,
		203: e.ONE_MINUS_SRC_COLOR,
		205: e.ONE_MINUS_SRC_ALPHA,
		209: e.ONE_MINUS_DST_COLOR,
		207: e.ONE_MINUS_DST_ALPHA,
		211: e.CONSTANT_COLOR,
		212: e.ONE_MINUS_CONSTANT_COLOR,
		213: e.CONSTANT_ALPHA,
		214: e.ONE_MINUS_CONSTANT_ALPHA
	};
	function ce(t, n, r, i, a, o, s, c, l, u) {
		if (t !== 0) {
			if (!1 === f && (ie(e.BLEND), f = !0), t === 5) a ||= n, o ||= r, s ||= i, n === m && a === _ || (e.blendEquationSeparate(oe[n], oe[a]), m = n, _ = a), r === h && i === g && o === v && s === y || (e.blendFuncSeparate(se[r], se[i], se[o], se[s]), h = r, g = i, v = o, y = s), !1 !== c.equals(b) && l === x || (e.blendColor(c.r, c.g, c.b, l), b.copy(c), x = l), p = t, S = !1;
			else if (t !== p || u !== S) {
				if (m === 100 && _ === 100 || (e.blendEquation(e.FUNC_ADD), m = 100, _ = 100), u) switch (t) {
					case 1:
						e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFunc(e.ONE, e.ONE);
						break;
					case 3:
						e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
						break;
					case 4:
						e.blendFuncSeparate(e.ZERO, e.SRC_COLOR, e.ZERO, e.SRC_ALPHA);
						break;
					default: console.error("THREE.WebGLState: Invalid blending: ", t);
				}
				else switch (t) {
					case 1:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFunc(e.SRC_ALPHA, e.ONE);
						break;
					case 3:
						e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
						break;
					case 4:
						e.blendFunc(e.ZERO, e.SRC_COLOR);
						break;
					default: console.error("THREE.WebGLState: Invalid blending: ", t);
				}
				h = null, g = null, v = null, y = null, b.set(0, 0, 0), x = 0, p = t, S = u;
			}
		} else !0 === f && (ae(e.BLEND), f = !1);
	}
	function le(t) {
		C !== t && (t ? e.frontFace(e.CW) : e.frontFace(e.CCW), C = t);
	}
	function ue(t) {
		t === 0 ? ae(e.CULL_FACE) : (ie(e.CULL_FACE), t !== w && (t === 1 ? e.cullFace(e.BACK) : t === 2 ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))), w = t;
	}
	function de(t, n, r) {
		t ? (ie(e.POLYGON_OFFSET_FILL), E === n && D === r || (e.polygonOffset(n, r), E = n, D = r)) : ae(e.POLYGON_OFFSET_FILL);
	}
	return {
		buffers: {
			color: n,
			depth: r,
			stencil: i
		},
		enable: ie,
		disable: ae,
		bindFramebuffer: function(t, n) {
			return c[t] !== n && (e.bindFramebuffer(t, n), c[t] = n, t === e.DRAW_FRAMEBUFFER && (c[e.FRAMEBUFFER] = n), t === e.FRAMEBUFFER && (c[e.DRAW_FRAMEBUFFER] = n), !0);
		},
		drawBuffers: function(t, n) {
			let r = u, i = !1;
			if (t) {
				r = l.get(n), r === void 0 && (r = [], l.set(n, r));
				let a = t.textures;
				if (r.length !== a.length || r[0] !== e.COLOR_ATTACHMENT0) {
					for (let t = 0, n = a.length; t < n; t++) r[t] = e.COLOR_ATTACHMENT0 + t;
					r.length = a.length, i = !0;
				}
			} else r[0] !== e.BACK && (r[0] = e.BACK, i = !0);
			i && e.drawBuffers(r);
		},
		useProgram: function(t) {
			return d !== t && (e.useProgram(t), d = t, !0);
		},
		setBlending: ce,
		setMaterial: function(t, a) {
			t.side === 2 ? ae(e.CULL_FACE) : ie(e.CULL_FACE);
			let o = t.side === 1;
			a && (o = !o), le(o), t.blending === 1 && !1 === t.transparent ? ce(0) : ce(t.blending, t.blendEquation, t.blendSrc, t.blendDst, t.blendEquationAlpha, t.blendSrcAlpha, t.blendDstAlpha, t.blendColor, t.blendAlpha, t.premultipliedAlpha), r.setFunc(t.depthFunc), r.setTest(t.depthTest), r.setMask(t.depthWrite), n.setMask(t.colorWrite);
			let s = t.stencilWrite;
			i.setTest(s), s && (i.setMask(t.stencilWriteMask), i.setFunc(t.stencilFunc, t.stencilRef, t.stencilFuncMask), i.setOp(t.stencilFail, t.stencilZFail, t.stencilZPass)), de(t.polygonOffset, t.polygonOffsetFactor, t.polygonOffsetUnits), !0 === t.alphaToCoverage ? ie(e.SAMPLE_ALPHA_TO_COVERAGE) : ae(e.SAMPLE_ALPHA_TO_COVERAGE);
		},
		setFlipSided: le,
		setCullFace: ue,
		setLineWidth: function(t) {
			t !== T && (k && e.lineWidth(t), T = t);
		},
		setPolygonOffset: de,
		setScissorTest: function(t) {
			t ? ie(e.SCISSOR_TEST) : ae(e.SCISSOR_TEST);
		},
		activeTexture: function(t) {
			t === void 0 && (t = e.TEXTURE0 + O - 1), M !== t && (e.activeTexture(t), M = t);
		},
		bindTexture: function(t, n, r) {
			r === void 0 && (r = M === null ? e.TEXTURE0 + O - 1 : M);
			let i = N[r];
			i === void 0 && (i = {
				type: void 0,
				texture: void 0
			}, N[r] = i), i.type === t && i.texture === n || (M !== r && (e.activeTexture(r), M = r), e.bindTexture(t, n || re[t]), i.type = t, i.texture = n);
		},
		unbindTexture: function() {
			let t = N[M];
			t !== void 0 && t.type !== void 0 && (e.bindTexture(t.type, null), t.type = void 0, t.texture = void 0);
		},
		compressedTexImage2D: function() {
			try {
				e.compressedTexImage2D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		compressedTexImage3D: function() {
			try {
				e.compressedTexImage3D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		texImage2D: function() {
			try {
				e.texImage2D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		texImage3D: function() {
			try {
				e.texImage3D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		updateUBOMapping: function(t, n) {
			let r = o.get(n);
			r === void 0 && (r = /* @__PURE__ */ new WeakMap(), o.set(n, r));
			let i = r.get(t);
			i === void 0 && (i = e.getUniformBlockIndex(n, t.name), r.set(t, i));
		},
		uniformBlockBinding: function(t, n) {
			let r = o.get(n).get(t);
			a.get(n) !== r && (e.uniformBlockBinding(n, r, t.__bindingPointIndex), a.set(n, r));
		},
		texStorage2D: function() {
			try {
				e.texStorage2D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		texStorage3D: function() {
			try {
				e.texStorage3D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		texSubImage2D: function() {
			try {
				e.texSubImage2D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		texSubImage3D: function() {
			try {
				e.texSubImage3D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		compressedTexSubImage2D: function() {
			try {
				e.compressedTexSubImage2D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		compressedTexSubImage3D: function() {
			try {
				e.compressedTexSubImage3D(...arguments);
			} catch (e) {
				console.error("THREE.WebGLState:", e);
			}
		},
		scissor: function(t) {
			!1 === ee.equals(t) && (e.scissor(t.x, t.y, t.z, t.w), ee.copy(t));
		},
		viewport: function(t) {
			!1 === te.equals(t) && (e.viewport(t.x, t.y, t.z, t.w), te.copy(t));
		},
		reset: function() {
			e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(e.LESS), r.setReversed(!1), e.clearDepth(1), e.stencilMask(4294967295), e.stencilFunc(e.ALWAYS, 0, 4294967295), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), s = {}, M = null, N = {}, c = {}, l = /* @__PURE__ */ new WeakMap(), u = [], d = null, f = !1, p = null, m = null, h = null, g = null, _ = null, v = null, y = null, b = new ur(0, 0, 0), x = 0, S = !1, C = null, w = null, T = null, E = null, D = null, ee.set(0, 0, e.canvas.width, e.canvas.height), te.set(0, 0, e.canvas.width, e.canvas.height), n.reset(), r.reset(), i.reset();
		}
	};
}
function Kc(e, t, n, r, i, a, o) {
	let s = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator < "u" && /OculusBrowser/g.test(navigator.userAgent), l = new R(), u = /* @__PURE__ */ new WeakMap(), d, f = /* @__PURE__ */ new WeakMap(), p = !1;
	try {
		p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
	} catch {}
	function m(e, t) {
		return p ? new OffscreenCanvas(e, t) : gt("canvas");
	}
	function h(e, t, n) {
		let r = 1, i = ae(e);
		if ((i.width > n || i.height > n) && (r = n / Math.max(i.width, i.height)), r < 1) {
			if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap || typeof VideoFrame < "u" && e instanceof VideoFrame) {
				let n = Math.floor(r * i.width), a = Math.floor(r * i.height);
				d === void 0 && (d = m(n, a));
				let o = t ? m(n, a) : d;
				return o.width = n, o.height = a, o.getContext("2d").drawImage(e, 0, 0, n, a), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + i.width + "x" + i.height + ") to (" + n + "x" + a + ")."), o;
			}
			return "data" in e && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + i.width + "x" + i.height + ")."), e;
		}
		return e;
	}
	function g(e) {
		return e.generateMipmaps;
	}
	function _(t) {
		e.generateMipmap(t);
	}
	function v(t) {
		return t.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : t.isWebGL3DRenderTarget ? e.TEXTURE_3D : t.isWebGLArrayRenderTarget || t.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D;
	}
	function y(n, r, i, a, o = !1) {
		if (n !== null) {
			if (e[n] !== void 0) return e[n];
			console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n + "'");
		}
		let s = r;
		if (r === e.RED && (i === e.FLOAT && (s = e.R32F), i === e.HALF_FLOAT && (s = e.R16F), i === e.UNSIGNED_BYTE && (s = e.R8)), r === e.RED_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.R8UI), i === e.UNSIGNED_SHORT && (s = e.R16UI), i === e.UNSIGNED_INT && (s = e.R32UI), i === e.BYTE && (s = e.R8I), i === e.SHORT && (s = e.R16I), i === e.INT && (s = e.R32I)), r === e.RG && (i === e.FLOAT && (s = e.RG32F), i === e.HALF_FLOAT && (s = e.RG16F), i === e.UNSIGNED_BYTE && (s = e.RG8)), r === e.RG_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.RG8UI), i === e.UNSIGNED_SHORT && (s = e.RG16UI), i === e.UNSIGNED_INT && (s = e.RG32UI), i === e.BYTE && (s = e.RG8I), i === e.SHORT && (s = e.RG16I), i === e.INT && (s = e.RG32I)), r === e.RGB_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.RGB8UI), i === e.UNSIGNED_SHORT && (s = e.RGB16UI), i === e.UNSIGNED_INT && (s = e.RGB32UI), i === e.BYTE && (s = e.RGB8I), i === e.SHORT && (s = e.RGB16I), i === e.INT && (s = e.RGB32I)), r === e.RGBA_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.RGBA8UI), i === e.UNSIGNED_SHORT && (s = e.RGBA16UI), i === e.UNSIGNED_INT && (s = e.RGBA32UI), i === e.BYTE && (s = e.RGBA8I), i === e.SHORT && (s = e.RGBA16I), i === e.INT && (s = e.RGBA32I)), r === e.RGB && i === e.UNSIGNED_INT_5_9_9_9_REV && (s = e.RGB9_E5), r === e.RGBA) {
			let t = o ? Ze : Et.getTransfer(a);
			i === e.FLOAT && (s = e.RGBA32F), i === e.HALF_FLOAT && (s = e.RGBA16F), i === e.UNSIGNED_BYTE && (s = t === "srgb" ? e.SRGB8_ALPHA8 : e.RGBA8), i === e.UNSIGNED_SHORT_4_4_4_4 && (s = e.RGBA4), i === e.UNSIGNED_SHORT_5_5_5_1 && (s = e.RGB5_A1);
		}
		return s !== e.R16F && s !== e.R32F && s !== e.RG16F && s !== e.RG32F && s !== e.RGBA16F && s !== e.RGBA32F || t.get("EXT_color_buffer_float"), s;
	}
	function b(t, n) {
		let r;
		return t ? n === null || n === 1014 || n === 1020 ? r = e.DEPTH24_STENCIL8 : n === 1015 ? r = e.DEPTH32F_STENCIL8 : n === 1012 && (r = e.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : n === null || n === 1014 || n === 1020 ? r = e.DEPTH_COMPONENT24 : n === 1015 ? r = e.DEPTH_COMPONENT32F : n === 1012 && (r = e.DEPTH_COMPONENT16), r;
	}
	function x(e, t) {
		return !0 === g(e) || e.isFramebufferTexture && e.minFilter !== 1003 && e.minFilter !== 1006 ? Math.log2(Math.max(t.width, t.height)) + 1 : e.mipmaps !== void 0 && e.mipmaps.length > 0 ? e.mipmaps.length : e.isCompressedTexture && Array.isArray(e.image) ? t.mipmaps.length : 1;
	}
	function S(e) {
		let t = e.target;
		t.removeEventListener("dispose", S), function(e) {
			let t = r.get(e);
			if (t.__webglInit === void 0) return;
			let n = e.source, i = f.get(n);
			if (i) {
				let r = i[t.__cacheKey];
				r.usedTimes--, r.usedTimes === 0 && w(e), Object.keys(i).length === 0 && f.delete(n);
			}
			r.remove(e);
		}(t), t.isVideoTexture && u.delete(t);
	}
	function C(t) {
		let n = t.target;
		n.removeEventListener("dispose", C), function(t) {
			let n = r.get(t);
			if (t.depthTexture && (t.depthTexture.dispose(), r.remove(t.depthTexture)), t.isWebGLCubeRenderTarget) for (let t = 0; t < 6; t++) {
				if (Array.isArray(n.__webglFramebuffer[t])) for (let r = 0; r < n.__webglFramebuffer[t].length; r++) e.deleteFramebuffer(n.__webglFramebuffer[t][r]);
				else e.deleteFramebuffer(n.__webglFramebuffer[t]);
				n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer[t]);
			}
			else {
				if (Array.isArray(n.__webglFramebuffer)) for (let t = 0; t < n.__webglFramebuffer.length; t++) e.deleteFramebuffer(n.__webglFramebuffer[t]);
				else e.deleteFramebuffer(n.__webglFramebuffer);
				if (n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer), n.__webglMultisampledFramebuffer && e.deleteFramebuffer(n.__webglMultisampledFramebuffer), n.__webglColorRenderbuffer) for (let t = 0; t < n.__webglColorRenderbuffer.length; t++) n.__webglColorRenderbuffer[t] && e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);
				n.__webglDepthRenderbuffer && e.deleteRenderbuffer(n.__webglDepthRenderbuffer);
			}
			let i = t.textures;
			for (let t = 0, n = i.length; t < n; t++) {
				let n = r.get(i[t]);
				n.__webglTexture && (e.deleteTexture(n.__webglTexture), o.memory.textures--), r.remove(i[t]);
			}
			r.remove(t);
		}(n);
	}
	function w(t) {
		let n = r.get(t);
		e.deleteTexture(n.__webglTexture);
		let i = t.source;
		delete f.get(i)[n.__cacheKey], o.memory.textures--;
	}
	let T = 0;
	function E(t, i) {
		let a = r.get(t);
		if (t.isVideoTexture && function(e) {
			let t = o.render.frame;
			u.get(e) !== t && (u.set(e, t), e.update());
		}(t), !1 === t.isRenderTargetTexture && t.version > 0 && a.__version !== t.version) {
			let e = t.image;
			if (e === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
			else {
				if (!1 !== e.complete) return void M(a, t, i);
				console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
			}
		}
		n.bindTexture(e.TEXTURE_2D, a.__webglTexture, e.TEXTURE0 + i);
	}
	let D = {
		[ye]: e.REPEAT,
		[be]: e.CLAMP_TO_EDGE,
		[xe]: e.MIRRORED_REPEAT
	}, O = {
		[Se]: e.NEAREST,
		[Ce]: e.NEAREST_MIPMAP_NEAREST,
		[we]: e.NEAREST_MIPMAP_LINEAR,
		[Te]: e.LINEAR,
		[Ee]: e.LINEAR_MIPMAP_NEAREST,
		[De]: e.LINEAR_MIPMAP_LINEAR
	}, k = {
		512: e.NEVER,
		519: e.ALWAYS,
		513: e.LESS,
		515: e.LEQUAL,
		514: e.EQUAL,
		518: e.GEQUAL,
		516: e.GREATER,
		517: e.NOTEQUAL
	};
	function A(n, a) {
		if (a.type !== 1015 || !1 !== t.has("OES_texture_float_linear") || a.magFilter !== 1006 && a.magFilter !== 1007 && a.magFilter !== 1005 && a.magFilter !== 1008 && a.minFilter !== 1006 && a.minFilter !== 1007 && a.minFilter !== 1005 && a.minFilter !== 1008 || console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), e.texParameteri(n, e.TEXTURE_WRAP_S, D[a.wrapS]), e.texParameteri(n, e.TEXTURE_WRAP_T, D[a.wrapT]), n !== e.TEXTURE_3D && n !== e.TEXTURE_2D_ARRAY || e.texParameteri(n, e.TEXTURE_WRAP_R, D[a.wrapR]), e.texParameteri(n, e.TEXTURE_MAG_FILTER, O[a.magFilter]), e.texParameteri(n, e.TEXTURE_MIN_FILTER, O[a.minFilter]), a.compareFunction && (e.texParameteri(n, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(n, e.TEXTURE_COMPARE_FUNC, k[a.compareFunction])), !0 === t.has("EXT_texture_filter_anisotropic")) {
			if (a.magFilter === 1003 || a.minFilter !== 1005 && a.minFilter !== 1008 || a.type === 1015 && !1 === t.has("OES_texture_float_linear")) return;
			if (a.anisotropy > 1 || r.get(a).__currentAnisotropy) {
				let o = t.get("EXT_texture_filter_anisotropic");
				e.texParameterf(n, o.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(a.anisotropy, i.getMaxAnisotropy())), r.get(a).__currentAnisotropy = a.anisotropy;
			}
		}
	}
	function j(t, n) {
		let r = !1;
		t.__webglInit === void 0 && (t.__webglInit = !0, n.addEventListener("dispose", S));
		let i = n.source, a = f.get(i);
		a === void 0 && (a = {}, f.set(i, a));
		let s = function(e) {
			let t = [];
			return t.push(e.wrapS), t.push(e.wrapT), t.push(e.wrapR || 0), t.push(e.magFilter), t.push(e.minFilter), t.push(e.anisotropy), t.push(e.internalFormat), t.push(e.format), t.push(e.type), t.push(e.generateMipmaps), t.push(e.premultiplyAlpha), t.push(e.flipY), t.push(e.unpackAlignment), t.push(e.colorSpace), t.join();
		}(n);
		if (s !== t.__cacheKey) {
			a[s] === void 0 && (a[s] = {
				texture: e.createTexture(),
				usedTimes: 0
			}, o.memory.textures++, r = !0), a[s].usedTimes++;
			let i = a[t.__cacheKey];
			i !== void 0 && (a[t.__cacheKey].usedTimes--, i.usedTimes === 0 && w(n)), t.__cacheKey = s, t.__webglTexture = a[s].texture;
		}
		return r;
	}
	function M(t, o, s) {
		let c = e.TEXTURE_2D;
		(o.isDataArrayTexture || o.isCompressedArrayTexture) && (c = e.TEXTURE_2D_ARRAY), o.isData3DTexture && (c = e.TEXTURE_3D);
		let l = j(t, o), u = o.source;
		n.bindTexture(c, t.__webglTexture, e.TEXTURE0 + s);
		let d = r.get(u);
		if (u.version !== d.__version || !0 === l) {
			n.activeTexture(e.TEXTURE0 + s);
			let t = Et.getPrimaries(Et.workingColorSpace), r = o.colorSpace === "" ? null : Et.getPrimaries(o.colorSpace), f = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
			e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), e.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, f);
			let p = h(o.image, !1, i.maxTextureSize);
			p = ie(o, p);
			let m = a.convert(o.format, o.colorSpace), v = a.convert(o.type), S, C = y(o.internalFormat, m, v, o.colorSpace, o.isVideoTexture);
			A(c, o);
			let w = o.mipmaps, T = !0 !== o.isVideoTexture, E = d.__version === void 0 || !0 === l, D = u.dataReady, O = x(o, p);
			if (o.isDepthTexture) C = b(o.format === ze, o.type), E && (T ? n.texStorage2D(e.TEXTURE_2D, 1, C, p.width, p.height) : n.texImage2D(e.TEXTURE_2D, 0, C, p.width, p.height, 0, m, v, null));
			else if (o.isDataTexture) if (w.length > 0) {
				T && E && n.texStorage2D(e.TEXTURE_2D, O, C, w[0].width, w[0].height);
				for (let t = 0, r = w.length; t < r; t++) S = w[t], T ? D && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, S.width, S.height, m, v, S.data) : n.texImage2D(e.TEXTURE_2D, t, C, S.width, S.height, 0, m, v, S.data);
				o.generateMipmaps = !1;
			} else T ? (E && n.texStorage2D(e.TEXTURE_2D, O, C, p.width, p.height), D && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, p.width, p.height, m, v, p.data)) : n.texImage2D(e.TEXTURE_2D, 0, C, p.width, p.height, 0, m, v, p.data);
			else if (o.isCompressedTexture) if (o.isCompressedArrayTexture) {
				T && E && n.texStorage3D(e.TEXTURE_2D_ARRAY, O, C, w[0].width, w[0].height, p.depth);
				for (let t = 0, r = w.length; t < r; t++) if (S = w[t], o.format !== 1023) if (m !== null) if (T) {
					if (D) if (o.layerUpdates.size > 0) {
						let r = vo(S.width, S.height, o.format, o.type);
						for (let i of o.layerUpdates) {
							let a = S.data.subarray(i * r / S.data.BYTES_PER_ELEMENT, (i + 1) * r / S.data.BYTES_PER_ELEMENT);
							n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, i, S.width, S.height, 1, m, a);
						}
						o.clearLayerUpdates();
					} else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, 0, S.width, S.height, p.depth, m, S.data);
				} else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY, t, C, S.width, S.height, p.depth, 0, S.data, 0, 0);
				else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
				else T ? D && n.texSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, 0, S.width, S.height, p.depth, m, v, S.data) : n.texImage3D(e.TEXTURE_2D_ARRAY, t, C, S.width, S.height, p.depth, 0, m, v, S.data);
			} else {
				T && E && n.texStorage2D(e.TEXTURE_2D, O, C, w[0].width, w[0].height);
				for (let t = 0, r = w.length; t < r; t++) S = w[t], o.format === 1023 ? T ? D && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, S.width, S.height, m, v, S.data) : n.texImage2D(e.TEXTURE_2D, t, C, S.width, S.height, 0, m, v, S.data) : m === null ? console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : T ? D && n.compressedTexSubImage2D(e.TEXTURE_2D, t, 0, 0, S.width, S.height, m, S.data) : n.compressedTexImage2D(e.TEXTURE_2D, t, C, S.width, S.height, 0, S.data);
			}
			else if (o.isDataArrayTexture) if (T) {
				if (E && n.texStorage3D(e.TEXTURE_2D_ARRAY, O, C, p.width, p.height, p.depth), D) if (o.layerUpdates.size > 0) {
					let t = vo(p.width, p.height, o.format, o.type);
					for (let r of o.layerUpdates) {
						let i = p.data.subarray(r * t / p.data.BYTES_PER_ELEMENT, (r + 1) * t / p.data.BYTES_PER_ELEMENT);
						n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, r, p.width, p.height, 1, m, v, i);
					}
					o.clearLayerUpdates();
				} else n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, p.width, p.height, p.depth, m, v, p.data);
			} else n.texImage3D(e.TEXTURE_2D_ARRAY, 0, C, p.width, p.height, p.depth, 0, m, v, p.data);
			else if (o.isData3DTexture) T ? (E && n.texStorage3D(e.TEXTURE_3D, O, C, p.width, p.height, p.depth), D && n.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, p.width, p.height, p.depth, m, v, p.data)) : n.texImage3D(e.TEXTURE_3D, 0, C, p.width, p.height, p.depth, 0, m, v, p.data);
			else if (o.isFramebufferTexture) {
				if (E) if (T) n.texStorage2D(e.TEXTURE_2D, O, C, p.width, p.height);
				else {
					let t = p.width, r = p.height;
					for (let i = 0; i < O; i++) n.texImage2D(e.TEXTURE_2D, i, C, t, r, 0, m, v, null), t >>= 1, r >>= 1;
				}
			} else if (w.length > 0) {
				if (T && E) {
					let t = ae(w[0]);
					n.texStorage2D(e.TEXTURE_2D, O, C, t.width, t.height);
				}
				for (let t = 0, r = w.length; t < r; t++) S = w[t], T ? D && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, m, v, S) : n.texImage2D(e.TEXTURE_2D, t, C, m, v, S);
				o.generateMipmaps = !1;
			} else if (T) {
				if (E) {
					let t = ae(p);
					n.texStorage2D(e.TEXTURE_2D, O, C, t.width, t.height);
				}
				D && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, m, v, p);
			} else n.texImage2D(e.TEXTURE_2D, 0, C, m, v, p);
			g(o) && _(c), d.__version = u.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function N(t, i, o, c, l, u) {
		let d = a.convert(o.format, o.colorSpace), f = a.convert(o.type), p = y(o.internalFormat, d, f, o.colorSpace), m = r.get(i), h = r.get(o);
		if (h.__renderTarget = i, !m.__hasExternalTextures) {
			let t = Math.max(1, i.width >> u), r = Math.max(1, i.height >> u);
			l === e.TEXTURE_3D || l === e.TEXTURE_2D_ARRAY ? n.texImage3D(l, u, p, t, r, i.depth, 0, d, f, null) : n.texImage2D(l, u, p, t, r, 0, d, f, null);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, t), re(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, c, l, h.__webglTexture, 0, ne(i)) : (l === e.TEXTURE_2D || l >= e.TEXTURE_CUBE_MAP_POSITIVE_X && l <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, c, l, h.__webglTexture, u), n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	function P(t, n, r) {
		if (e.bindRenderbuffer(e.RENDERBUFFER, t), n.depthBuffer) {
			let i = n.depthTexture, a = i && i.isDepthTexture ? i.type : null, o = b(n.stencilBuffer, a), c = n.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, l = ne(n);
			re(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, l, o, n.width, n.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, l, o, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, o, n.width, n.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, c, e.RENDERBUFFER, t);
		} else {
			let t = n.textures;
			for (let i = 0; i < t.length; i++) {
				let o = t[i], c = a.convert(o.format, o.colorSpace), l = a.convert(o.type), u = y(o.internalFormat, c, l, o.colorSpace), d = ne(n);
				r && !1 === re(n) ? e.renderbufferStorageMultisample(e.RENDERBUFFER, d, u, n.width, n.height) : re(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, d, u, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, u, n.width, n.height);
			}
		}
		e.bindRenderbuffer(e.RENDERBUFFER, null);
	}
	function F(t) {
		let i = r.get(t), a = !0 === t.isWebGLCubeRenderTarget;
		if (i.__boundDepthTexture !== t.depthTexture) {
			let e = t.depthTexture;
			if (i.__depthDisposeCallback && i.__depthDisposeCallback(), e) {
				let t = () => {
					delete i.__boundDepthTexture, delete i.__depthDisposeCallback, e.removeEventListener("dispose", t);
				};
				e.addEventListener("dispose", t), i.__depthDisposeCallback = t;
			}
			i.__boundDepthTexture = e;
		}
		if (t.depthTexture && !i.__autoAllocateDepthBuffer) {
			if (a) throw Error("target.depthTexture not supported in Cube render targets");
			(function(t, i) {
				if (i && i.isWebGLCubeRenderTarget) throw Error("Depth Texture with cube render targets is not supported");
				if (n.bindFramebuffer(e.FRAMEBUFFER, t), !i.depthTexture || !i.depthTexture.isDepthTexture) throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
				let a = r.get(i.depthTexture);
				a.__renderTarget = i, a.__webglTexture && i.depthTexture.image.width === i.width && i.depthTexture.image.height === i.height || (i.depthTexture.image.width = i.width, i.depthTexture.image.height = i.height, i.depthTexture.needsUpdate = !0), E(i.depthTexture, 0);
				let o = a.__webglTexture, c = ne(i);
				if (i.depthTexture.format === 1026) re(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, o, 0, c) : e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, o, 0);
				else {
					if (i.depthTexture.format !== 1027) throw Error("Unknown depthTexture format");
					re(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, e.DEPTH_STENCIL_ATTACHMENT, e.TEXTURE_2D, o, 0, c) : e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_STENCIL_ATTACHMENT, e.TEXTURE_2D, o, 0);
				}
			})(i.__webglFramebuffer, t);
		} else if (a) {
			i.__webglDepthbuffer = [];
			for (let r = 0; r < 6; r++) if (n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[r]), i.__webglDepthbuffer[r] === void 0) i.__webglDepthbuffer[r] = e.createRenderbuffer(), P(i.__webglDepthbuffer[r], t, !1);
			else {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, a = i.__webglDepthbuffer[r];
				e.bindRenderbuffer(e.RENDERBUFFER, a), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, a);
			}
		} else if (n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer), i.__webglDepthbuffer === void 0) i.__webglDepthbuffer = e.createRenderbuffer(), P(i.__webglDepthbuffer, t, !1);
		else {
			let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, r = i.__webglDepthbuffer;
			e.bindRenderbuffer(e.RENDERBUFFER, r), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, r);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	let ee = [], te = [];
	function ne(e) {
		return Math.min(i.maxSamples, e.samples);
	}
	function re(e) {
		let n = r.get(e);
		return e.samples > 0 && !0 === t.has("WEBGL_multisampled_render_to_texture") && !1 !== n.__useRenderToTexture;
	}
	function ie(e, t) {
		let n = e.colorSpace, r = e.format, i = e.type;
		return !0 === e.isCompressedTexture || !0 === e.isVideoTexture || n !== "srgb-linear" && n !== "" && (Et.getTransfer(n) === "srgb" ? r === 1023 && i === 1009 || console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", n)), t;
	}
	function ae(e) {
		return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement ? (l.width = e.naturalWidth || e.width, l.height = e.naturalHeight || e.height) : typeof VideoFrame < "u" && e instanceof VideoFrame ? (l.width = e.displayWidth, l.height = e.displayHeight) : (l.width = e.width, l.height = e.height), l;
	}
	this.allocateTextureUnit = function() {
		let e = T;
		return e >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + e + " texture units while this GPU supports only " + i.maxTextures), T += 1, e;
	}, this.resetTextureUnits = function() {
		T = 0;
	}, this.setTexture2D = E, this.setTexture2DArray = function(t, i) {
		let a = r.get(t);
		t.version > 0 && a.__version !== t.version ? M(a, t, i) : n.bindTexture(e.TEXTURE_2D_ARRAY, a.__webglTexture, e.TEXTURE0 + i);
	}, this.setTexture3D = function(t, i) {
		let a = r.get(t);
		t.version > 0 && a.__version !== t.version ? M(a, t, i) : n.bindTexture(e.TEXTURE_3D, a.__webglTexture, e.TEXTURE0 + i);
	}, this.setTextureCube = function(t, o) {
		let s = r.get(t);
		t.version > 0 && s.__version !== t.version ? function(t, o, s) {
			if (o.image.length !== 6) return;
			let c = j(t, o), l = o.source;
			n.bindTexture(e.TEXTURE_CUBE_MAP, t.__webglTexture, e.TEXTURE0 + s);
			let u = r.get(l);
			if (l.version !== u.__version || !0 === c) {
				n.activeTexture(e.TEXTURE0 + s);
				let t = Et.getPrimaries(Et.workingColorSpace), r = o.colorSpace === "" ? null : Et.getPrimaries(o.colorSpace), d = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
				e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), e.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, d);
				let f = o.isCompressedTexture || o.image[0].isCompressedTexture, p = o.image[0] && o.image[0].isDataTexture, m = [];
				for (let e = 0; e < 6; e++) m[e] = f || p ? p ? o.image[e].image : o.image[e] : h(o.image[e], !0, i.maxCubemapSize), m[e] = ie(o, m[e]);
				let v = m[0], b = a.convert(o.format, o.colorSpace), S = a.convert(o.type), C = y(o.internalFormat, b, S, o.colorSpace), w = !0 !== o.isVideoTexture, T = u.__version === void 0 || !0 === c, E = l.dataReady, D, O = x(o, v);
				if (A(e.TEXTURE_CUBE_MAP, o), f) {
					w && T && n.texStorage2D(e.TEXTURE_CUBE_MAP, O, C, v.width, v.height);
					for (let t = 0; t < 6; t++) {
						D = m[t].mipmaps;
						for (let r = 0; r < D.length; r++) {
							let i = D[r];
							o.format === 1023 ? w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, b, S, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, C, i.width, i.height, 0, b, S, i.data) : b === null ? console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : w ? E && n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, b, i.data) : n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, C, i.width, i.height, 0, i.data);
						}
					}
				} else {
					if (D = o.mipmaps, w && T) {
						D.length > 0 && O++;
						let t = ae(m[0]);
						n.texStorage2D(e.TEXTURE_CUBE_MAP, O, C, t.width, t.height);
					}
					for (let t = 0; t < 6; t++) if (p) {
						w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, m[t].width, m[t].height, b, S, m[t].data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, C, m[t].width, m[t].height, 0, b, S, m[t].data);
						for (let r = 0; r < D.length; r++) {
							let i = D[r].image[t].image;
							w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, i.width, i.height, b, S, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, C, i.width, i.height, 0, b, S, i.data);
						}
					} else {
						w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, b, S, m[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, C, b, S, m[t]);
						for (let r = 0; r < D.length; r++) {
							let i = D[r];
							w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, b, S, i.image[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, C, b, S, i.image[t]);
						}
					}
				}
				g(o) && _(e.TEXTURE_CUBE_MAP), u.__version = l.version, o.onUpdate && o.onUpdate(o);
			}
			t.__version = o.version;
		}(s, t, o) : n.bindTexture(e.TEXTURE_CUBE_MAP, s.__webglTexture, e.TEXTURE0 + o);
	}, this.rebindTextures = function(t, n, i) {
		let a = r.get(t);
		n !== void 0 && N(a.__webglFramebuffer, t, t.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), i !== void 0 && F(t);
	}, this.setupRenderTarget = function(t) {
		let i = t.texture, s = r.get(t), c = r.get(i);
		t.addEventListener("dispose", C);
		let l = t.textures, u = !0 === t.isWebGLCubeRenderTarget, d = l.length > 1;
		if (d || (c.__webglTexture === void 0 && (c.__webglTexture = e.createTexture()), c.__version = i.version, o.memory.textures++), u) {
			s.__webglFramebuffer = [];
			for (let t = 0; t < 6; t++) if (i.mipmaps && i.mipmaps.length > 0) {
				s.__webglFramebuffer[t] = [];
				for (let n = 0; n < i.mipmaps.length; n++) s.__webglFramebuffer[t][n] = e.createFramebuffer();
			} else s.__webglFramebuffer[t] = e.createFramebuffer();
		} else {
			if (i.mipmaps && i.mipmaps.length > 0) {
				s.__webglFramebuffer = [];
				for (let t = 0; t < i.mipmaps.length; t++) s.__webglFramebuffer[t] = e.createFramebuffer();
			} else s.__webglFramebuffer = e.createFramebuffer();
			if (d) for (let t = 0, n = l.length; t < n; t++) {
				let n = r.get(l[t]);
				n.__webglTexture === void 0 && (n.__webglTexture = e.createTexture(), o.memory.textures++);
			}
			if (t.samples > 0 && !1 === re(t)) {
				s.__webglMultisampledFramebuffer = e.createFramebuffer(), s.__webglColorRenderbuffer = [], n.bindFramebuffer(e.FRAMEBUFFER, s.__webglMultisampledFramebuffer);
				for (let n = 0; n < l.length; n++) {
					let r = l[n];
					s.__webglColorRenderbuffer[n] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
					let i = a.convert(r.format, r.colorSpace), o = a.convert(r.type), c = y(r.internalFormat, i, o, r.colorSpace, !0 === t.isXRRenderTarget), u = ne(t);
					e.renderbufferStorageMultisample(e.RENDERBUFFER, u, c, t.width, t.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + n, e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
				}
				e.bindRenderbuffer(e.RENDERBUFFER, null), t.depthBuffer && (s.__webglDepthRenderbuffer = e.createRenderbuffer(), P(s.__webglDepthRenderbuffer, t, !0)), n.bindFramebuffer(e.FRAMEBUFFER, null);
			}
		}
		if (u) {
			n.bindTexture(e.TEXTURE_CUBE_MAP, c.__webglTexture), A(e.TEXTURE_CUBE_MAP, i);
			for (let n = 0; n < 6; n++) if (i.mipmaps && i.mipmaps.length > 0) for (let r = 0; r < i.mipmaps.length; r++) N(s.__webglFramebuffer[n][r], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, r);
			else N(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, 0);
			g(i) && _(e.TEXTURE_CUBE_MAP), n.unbindTexture();
		} else if (d) {
			for (let i = 0, a = l.length; i < a; i++) {
				let a = l[i], o = r.get(a);
				n.bindTexture(e.TEXTURE_2D, o.__webglTexture), A(e.TEXTURE_2D, a), N(s.__webglFramebuffer, t, a, e.COLOR_ATTACHMENT0 + i, e.TEXTURE_2D, 0), g(a) && _(e.TEXTURE_2D);
			}
			n.unbindTexture();
		} else {
			let r = e.TEXTURE_2D;
			if ((t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (r = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(r, c.__webglTexture), A(r, i), i.mipmaps && i.mipmaps.length > 0) for (let n = 0; n < i.mipmaps.length; n++) N(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, r, n);
			else N(s.__webglFramebuffer, t, i, e.COLOR_ATTACHMENT0, r, 0);
			g(i) && _(r), n.unbindTexture();
		}
		t.depthBuffer && F(t);
	}, this.updateRenderTargetMipmap = function(e) {
		let t = e.textures;
		for (let i = 0, a = t.length; i < a; i++) {
			let a = t[i];
			if (g(a)) {
				let t = v(e), i = r.get(a).__webglTexture;
				n.bindTexture(t, i), _(t), n.unbindTexture();
			}
		}
	}, this.updateMultisampleRenderTarget = function(t) {
		if (t.samples > 0) {
			if (!1 === re(t)) {
				let i = t.textures, a = t.width, o = t.height, s = e.COLOR_BUFFER_BIT, l = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, u = r.get(t), d = i.length > 1;
				if (d) for (let t = 0; t < i.length; t++) n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, null), n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, null, 0);
				n.bindFramebuffer(e.READ_FRAMEBUFFER, u.__webglMultisampledFramebuffer), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer);
				for (let n = 0; n < i.length; n++) {
					if (t.resolveDepthBuffer && (t.depthBuffer && (s |= e.DEPTH_BUFFER_BIT), t.stencilBuffer && t.resolveStencilBuffer && (s |= e.STENCIL_BUFFER_BIT)), d) {
						e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, u.__webglColorRenderbuffer[n]);
						let t = r.get(i[n]).__webglTexture;
						e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0);
					}
					e.blitFramebuffer(0, 0, a, o, 0, 0, a, o, s, e.NEAREST), !0 === c && (ee.length = 0, te.length = 0, ee.push(e.COLOR_ATTACHMENT0 + n), t.depthBuffer && !1 === t.resolveDepthBuffer && (ee.push(l), te.push(l), e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, te)), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, ee));
				}
				if (n.bindFramebuffer(e.READ_FRAMEBUFFER, null), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), d) for (let t = 0; t < i.length; t++) {
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, u.__webglColorRenderbuffer[t]);
					let a = r.get(i[t]).__webglTexture;
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, a, 0);
				}
				n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglMultisampledFramebuffer);
			} else if (t.depthBuffer && !1 === t.resolveDepthBuffer && c) {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
				e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [n]);
			}
		}
	}, this.setupDepthRenderbuffer = F, this.setupFrameBufferTexture = N, this.useMultisampledRTT = re;
}
function qc(e, t) {
	return { convert: function(n, r = "") {
		let i, a = Et.getTransfer(r);
		if (n === 1009) return e.UNSIGNED_BYTE;
		if (n === 1017) return e.UNSIGNED_SHORT_4_4_4_4;
		if (n === 1018) return e.UNSIGNED_SHORT_5_5_5_1;
		if (n === 35902) return e.UNSIGNED_INT_5_9_9_9_REV;
		if (n === 1010) return e.BYTE;
		if (n === 1011) return e.SHORT;
		if (n === 1012) return e.UNSIGNED_SHORT;
		if (n === 1013) return e.INT;
		if (n === 1014) return e.UNSIGNED_INT;
		if (n === 1015) return e.FLOAT;
		if (n === 1016) return e.HALF_FLOAT;
		if (n === 1021) return e.ALPHA;
		if (n === 1022) return e.RGB;
		if (n === 1023) return e.RGBA;
		if (n === 1024) return e.LUMINANCE;
		if (n === 1025) return e.LUMINANCE_ALPHA;
		if (n === 1026) return e.DEPTH_COMPONENT;
		if (n === 1027) return e.DEPTH_STENCIL;
		if (n === 1028) return e.RED;
		if (n === 1029) return e.RED_INTEGER;
		if (n === 1030) return e.RG;
		if (n === 1031) return e.RG_INTEGER;
		if (n === 1033) return e.RGBA_INTEGER;
		if (n === 33776 || n === 33777 || n === 33778 || n === 33779) if (a === "srgb") {
			if (i = t.get("WEBGL_compressed_texture_s3tc_srgb"), i === null) return null;
			if (n === 33776) return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;
			if (n === 33777) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
			if (n === 33778) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
			if (n === 33779) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
		} else {
			if (i = t.get("WEBGL_compressed_texture_s3tc"), i === null) return null;
			if (n === 33776) return i.COMPRESSED_RGB_S3TC_DXT1_EXT;
			if (n === 33777) return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;
			if (n === 33778) return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;
			if (n === 33779) return i.COMPRESSED_RGBA_S3TC_DXT5_EXT;
		}
		if (n === 35840 || n === 35841 || n === 35842 || n === 35843) {
			if (i = t.get("WEBGL_compressed_texture_pvrtc"), i === null) return null;
			if (n === 35840) return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
			if (n === 35841) return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
			if (n === 35842) return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
			if (n === 35843) return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
		}
		if (n === 36196 || n === 37492 || n === 37496) {
			if (i = t.get("WEBGL_compressed_texture_etc"), i === null) return null;
			if (n === 36196 || n === 37492) return a === "srgb" ? i.COMPRESSED_SRGB8_ETC2 : i.COMPRESSED_RGB8_ETC2;
			if (n === 37496) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : i.COMPRESSED_RGBA8_ETC2_EAC;
		}
		if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821) {
			if (i = t.get("WEBGL_compressed_texture_astc"), i === null) return null;
			if (n === 37808) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : i.COMPRESSED_RGBA_ASTC_4x4_KHR;
			if (n === 37809) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : i.COMPRESSED_RGBA_ASTC_5x4_KHR;
			if (n === 37810) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : i.COMPRESSED_RGBA_ASTC_5x5_KHR;
			if (n === 37811) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : i.COMPRESSED_RGBA_ASTC_6x5_KHR;
			if (n === 37812) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : i.COMPRESSED_RGBA_ASTC_6x6_KHR;
			if (n === 37813) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : i.COMPRESSED_RGBA_ASTC_8x5_KHR;
			if (n === 37814) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : i.COMPRESSED_RGBA_ASTC_8x6_KHR;
			if (n === 37815) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : i.COMPRESSED_RGBA_ASTC_8x8_KHR;
			if (n === 37816) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : i.COMPRESSED_RGBA_ASTC_10x5_KHR;
			if (n === 37817) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : i.COMPRESSED_RGBA_ASTC_10x6_KHR;
			if (n === 37818) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : i.COMPRESSED_RGBA_ASTC_10x8_KHR;
			if (n === 37819) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : i.COMPRESSED_RGBA_ASTC_10x10_KHR;
			if (n === 37820) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : i.COMPRESSED_RGBA_ASTC_12x10_KHR;
			if (n === 37821) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : i.COMPRESSED_RGBA_ASTC_12x12_KHR;
		}
		if (n === 36492 || n === 36494 || n === 36495) {
			if (i = t.get("EXT_texture_compression_bptc"), i === null) return null;
			if (n === 36492) return a === "srgb" ? i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : i.COMPRESSED_RGBA_BPTC_UNORM_EXT;
			if (n === 36494) return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
			if (n === 36495) return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
		}
		if (n === 36283 || n === 36284 || n === 36285 || n === 36286) {
			if (i = t.get("EXT_texture_compression_rgtc"), i === null) return null;
			if (n === 36492) return i.COMPRESSED_RED_RGTC1_EXT;
			if (n === 36284) return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;
			if (n === 36285) return i.COMPRESSED_RED_GREEN_RGTC2_EXT;
			if (n === 36286) return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
		}
		return n === 1020 ? e.UNSIGNED_INT_24_8 : e[n] === void 0 ? null : e[n];
	} };
}
var Jc = class {
	constructor() {
		this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
	}
	init(e, t, n) {
		if (this.texture === null) {
			let r = new Ft();
			e.properties.get(r).__webglTexture = t.texture, t.depthNear === n.depthNear && t.depthFar === n.depthFar || (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = r;
		}
	}
	getMesh(e) {
		if (this.texture !== null && this.mesh === null) {
			let t = e.cameras[0].viewport, n = new Yr({
				vertexShader: "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}",
				fragmentShader: "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}",
				uniforms: {
					depthColor: { value: this.texture },
					depthWidth: { value: t.z },
					depthHeight: { value: t.w }
				}
			});
			this.mesh = new Hr(new Pa(20, 20), n);
		}
		return this.mesh;
	}
	reset() {
		this.texture = null, this.mesh = null;
	}
	getDepthTexture() {
		return this.texture;
	}
};
var Yc = class extends rt {
	constructor(e, t) {
		super();
		let n = this, r = null, i = 1, a = null, o = "local-floor", s = 1, c = null, l = null, u = null, d = null, f = null, p = null, m = new Jc(), h = t.getContextAttributes(), g = null, _ = null, v = [], y = [], b = new R(), x = null, S = new ei();
		S.viewport = new It();
		let C = new ei();
		C.viewport = new It();
		let w = [S, C], T = new lo(), E = null, D = null;
		function O(e) {
			let t = y.indexOf(e.inputSource);
			if (t === -1) return;
			let n = v[t];
			n !== void 0 && (n.update(e.inputSource, e.frame, c || a), n.dispatchEvent({
				type: e.type,
				data: e.inputSource
			}));
		}
		function k() {
			r.removeEventListener("select", O), r.removeEventListener("selectstart", O), r.removeEventListener("selectend", O), r.removeEventListener("squeeze", O), r.removeEventListener("squeezestart", O), r.removeEventListener("squeezeend", O), r.removeEventListener("end", k), r.removeEventListener("inputsourceschange", A);
			for (let e = 0; e < v.length; e++) {
				let t = y[e];
				t !== null && (y[e] = null, v[e].disconnect(t));
			}
			E = null, D = null, m.reset(), e.setRenderTarget(g), f = null, d = null, u = null, r = null, _ = null, F.stop(), n.isPresenting = !1, e.setPixelRatio(x), e.setSize(b.width, b.height, !1), n.dispatchEvent({ type: "sessionend" });
		}
		function A(e) {
			for (let t = 0; t < e.removed.length; t++) {
				let n = e.removed[t], r = y.indexOf(n);
				r >= 0 && (y[r] = null, v[r].disconnect(n));
			}
			for (let t = 0; t < e.added.length; t++) {
				let n = e.added[t], r = y.indexOf(n);
				if (r === -1) {
					for (let e = 0; e < v.length; e++) {
						if (e >= y.length) {
							y.push(n), r = e;
							break;
						}
						if (y[e] === null) {
							y[e] = n, r = e;
							break;
						}
					}
					if (r === -1) break;
				}
				let i = v[r];
				i && i.connect(n);
			}
		}
		this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(e) {
			let t = v[e];
			return t === void 0 && (t = new si(), v[e] = t), t.getTargetRaySpace();
		}, this.getControllerGrip = function(e) {
			let t = v[e];
			return t === void 0 && (t = new si(), v[e] = t), t.getGripSpace();
		}, this.getHand = function(e) {
			let t = v[e];
			return t === void 0 && (t = new si(), v[e] = t), t.getHandSpace();
		}, this.setFramebufferScaleFactor = function(e) {
			i = e, !0 === n.isPresenting && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
		}, this.setReferenceSpaceType = function(e) {
			o = e, !0 === n.isPresenting && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
		}, this.getReferenceSpace = function() {
			return c || a;
		}, this.setReferenceSpace = function(e) {
			c = e;
		}, this.getBaseLayer = function() {
			return d === null ? f : d;
		}, this.getBinding = function() {
			return u;
		}, this.getFrame = function() {
			return p;
		}, this.getSession = function() {
			return r;
		}, this.setSession = async function(l) {
			if (r = l, r !== null) {
				if (g = e.getRenderTarget(), r.addEventListener("select", O), r.addEventListener("selectstart", O), r.addEventListener("selectend", O), r.addEventListener("squeeze", O), r.addEventListener("squeezestart", O), r.addEventListener("squeezeend", O), r.addEventListener("end", k), r.addEventListener("inputsourceschange", A), !0 !== h.xrCompatible && await t.makeXRCompatible(), x = e.getPixelRatio(), e.getSize(b), typeof XRWebGLBinding < "u" && "createProjectionLayer" in XRWebGLBinding.prototype) {
					let n = null, a = null, o = null;
					h.depth && (o = h.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, n = h.stencil ? 1027 : 1026, a = h.stencil ? 1020 : 1014);
					let s = {
						colorFormat: t.RGBA8,
						depthFormat: o,
						scaleFactor: i
					};
					u = new XRWebGLBinding(r, t), d = u.createProjectionLayer(s), r.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, !1), _ = new Rt(d.textureWidth, d.textureHeight, {
						format: Re,
						type: Oe,
						depthTexture: new vi(d.textureWidth, d.textureHeight, a, void 0, void 0, void 0, void 0, void 0, void 0, n),
						stencilBuffer: h.stencil,
						colorSpace: e.outputColorSpace,
						samples: h.antialias ? 4 : 0,
						resolveDepthBuffer: !1 === d.ignoreDepthValues,
						resolveStencilBuffer: !1 === d.ignoreDepthValues
					});
				} else {
					let n = {
						antialias: h.antialias,
						alpha: !0,
						depth: h.depth,
						stencil: h.stencil,
						framebufferScaleFactor: i
					};
					f = new XRWebGLLayer(r, t, n), r.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, !1), _ = new Rt(f.framebufferWidth, f.framebufferHeight, {
						format: Re,
						type: Oe,
						colorSpace: e.outputColorSpace,
						stencilBuffer: h.stencil,
						resolveDepthBuffer: !1 === f.ignoreDepthValues,
						resolveStencilBuffer: !1 === f.ignoreDepthValues
					});
				}
				_.isXRRenderTarget = !0, this.setFoveation(s), c = null, a = await r.requestReferenceSpace(o), F.setContext(r), F.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
			}
		}, this.getEnvironmentBlendMode = function() {
			if (r !== null) return r.environmentBlendMode;
		}, this.getDepthTexture = function() {
			return m.getDepthTexture();
		};
		let j = new z(), M = new z();
		function N(e, t) {
			t === null ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix), e.matrixWorldInverse.copy(e.matrixWorld).invert();
		}
		this.updateCamera = function(e) {
			if (r === null) return;
			let t = e.near, n = e.far;
			m.texture !== null && (m.depthNear > 0 && (t = m.depthNear), m.depthFar > 0 && (n = m.depthFar)), T.near = C.near = S.near = t, T.far = C.far = S.far = n, E === T.near && D === T.far || (r.updateRenderState({
				depthNear: T.near,
				depthFar: T.far
			}), E = T.near, D = T.far), S.layers.mask = 2 | e.layers.mask, C.layers.mask = 4 | e.layers.mask, T.layers.mask = S.layers.mask | C.layers.mask;
			let i = e.parent, a = T.cameras;
			N(T, i);
			for (let e = 0; e < a.length; e++) N(a[e], i);
			a.length === 2 ? function(e, t, n) {
				j.setFromMatrixPosition(t.matrixWorld), M.setFromMatrixPosition(n.matrixWorld);
				let r = j.distanceTo(M), i = t.projectionMatrix.elements, a = n.projectionMatrix.elements, o = i[14] / (i[10] - 1), s = i[14] / (i[10] + 1), c = (i[9] + 1) / i[5], l = (i[9] - 1) / i[5], u = (i[8] - 1) / i[0], d = (a[8] + 1) / a[0], f = o * u, p = o * d, m = r / (-u + d), h = m * -u;
				if (t.matrixWorld.decompose(e.position, e.quaternion, e.scale), e.translateX(h), e.translateZ(m), e.matrixWorld.compose(e.position, e.quaternion, e.scale), e.matrixWorldInverse.copy(e.matrixWorld).invert(), i[10] === -1) e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse);
				else {
					let t = o + m, n = s + m, i = f - h, a = p + (r - h), u = c * s / n * t, d = l * s / n * t;
					e.projectionMatrix.makePerspective(i, a, u, d, t, n), e.projectionMatrixInverse.copy(e.projectionMatrix).invert();
				}
			}(T, S, C) : T.projectionMatrix.copy(S.projectionMatrix), function(e, t, n) {
				n === null ? e.matrix.copy(t.matrixWorld) : (e.matrix.copy(n.matrixWorld), e.matrix.invert(), e.matrix.multiply(t.matrixWorld)), e.matrix.decompose(e.position, e.quaternion, e.scale), e.updateMatrixWorld(!0), e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse), e.isPerspectiveCamera && (e.fov = 2 * ot * Math.atan(1 / e.projectionMatrix.elements[5]), e.zoom = 1);
			}(e, T, i);
		}, this.getCamera = function() {
			return T;
		}, this.getFoveation = function() {
			if (d !== null || f !== null) return s;
		}, this.setFoveation = function(e) {
			s = e, d !== null && (d.fixedFoveation = e), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = e);
		}, this.hasDepthSensing = function() {
			return m.texture !== null;
		}, this.getDepthSensingMesh = function() {
			return m.getMesh(T);
		};
		let P = null, F = new yo();
		F.setAnimationLoop((function(t, i) {
			if (l = i.getViewerPose(c || a), p = i, l !== null) {
				let t = l.views;
				f !== null && (e.setRenderTargetFramebuffer(_, f.framebuffer), e.setRenderTarget(_));
				let n = !1;
				t.length !== T.cameras.length && (T.cameras.length = 0, n = !0);
				for (let r = 0; r < t.length; r++) {
					let i = t[r], a = null;
					if (f !== null) a = f.getViewport(i);
					else {
						let t = u.getViewSubImage(d, i);
						a = t.viewport, r === 0 && (e.setRenderTargetTextures(_, t.colorTexture, t.depthStencilTexture), e.setRenderTarget(_));
					}
					let o = w[r];
					o === void 0 && (o = new ei(), o.layers.enable(r), o.viewport = new It(), w[r] = o), o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.projectionMatrix.fromArray(i.projectionMatrix), o.projectionMatrixInverse.copy(o.projectionMatrix).invert(), o.viewport.set(a.x, a.y, a.width, a.height), r === 0 && (T.matrix.copy(o.matrix), T.matrix.decompose(T.position, T.quaternion, T.scale)), !0 === n && T.cameras.push(o);
				}
				let i = r.enabledFeatures;
				if (i && i.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && u) {
					let n = u.getDepthInformation(t[0]);
					n && n.isValid && n.texture && m.init(e, n, r.renderState);
				}
			}
			for (let e = 0; e < v.length; e++) {
				let t = y[e], n = v[e];
				t !== null && n !== void 0 && n.update(t, i, c || a);
			}
			P && P(t, i), i.detectedPlanes && n.dispatchEvent({
				type: "planesdetected",
				data: i
			}), p = null;
		})), this.setAnimationLoop = function(e) {
			P = e;
		}, this.dispose = function() {};
	}
};
var Xc = new On();
var Zc = new vn();
function Qc(e, t) {
	function n(e, t) {
		!0 === e.matrixAutoUpdate && e.updateMatrix(), t.value.copy(e.matrix);
	}
	function r(e, r) {
		e.opacity.value = r.opacity, r.color && e.diffuse.value.copy(r.color), r.emissive && e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity), r.map && (e.map.value = r.map, n(r.map, e.mapTransform)), r.alphaMap && (e.alphaMap.value = r.alphaMap, n(r.alphaMap, e.alphaMapTransform)), r.bumpMap && (e.bumpMap.value = r.bumpMap, n(r.bumpMap, e.bumpMapTransform), e.bumpScale.value = r.bumpScale, r.side === 1 && (e.bumpScale.value *= -1)), r.normalMap && (e.normalMap.value = r.normalMap, n(r.normalMap, e.normalMapTransform), e.normalScale.value.copy(r.normalScale), r.side === 1 && e.normalScale.value.negate()), r.displacementMap && (e.displacementMap.value = r.displacementMap, n(r.displacementMap, e.displacementMapTransform), e.displacementScale.value = r.displacementScale, e.displacementBias.value = r.displacementBias), r.emissiveMap && (e.emissiveMap.value = r.emissiveMap, n(r.emissiveMap, e.emissiveMapTransform)), r.specularMap && (e.specularMap.value = r.specularMap, n(r.specularMap, e.specularMapTransform)), r.alphaTest > 0 && (e.alphaTest.value = r.alphaTest);
		let i = t.get(r), a = i.envMap, o = i.envMapRotation;
		a && (e.envMap.value = a, Xc.copy(o), Xc.x *= -1, Xc.y *= -1, Xc.z *= -1, a.isCubeTexture && !1 === a.isRenderTargetTexture && (Xc.y *= -1, Xc.z *= -1), e.envMapRotation.value.setFromMatrix4(Zc.makeRotationFromEuler(Xc)), e.flipEnvMap.value = a.isCubeTexture && !1 === a.isRenderTargetTexture ? -1 : 1, e.reflectivity.value = r.reflectivity, e.ior.value = r.ior, e.refractionRatio.value = r.refractionRatio), r.lightMap && (e.lightMap.value = r.lightMap, e.lightMapIntensity.value = r.lightMapIntensity, n(r.lightMap, e.lightMapTransform)), r.aoMap && (e.aoMap.value = r.aoMap, e.aoMapIntensity.value = r.aoMapIntensity, n(r.aoMap, e.aoMapTransform));
	}
	return {
		refreshFogUniforms: function(t, n) {
			n.color.getRGB(t.fogColor.value, qr(e)), n.isFog ? (t.fogNear.value = n.near, t.fogFar.value = n.far) : n.isFogExp2 && (t.fogDensity.value = n.density);
		},
		refreshMaterialUniforms: function(e, i, a, o, s) {
			i.isMeshBasicMaterial || i.isMeshLambertMaterial ? r(e, i) : i.isMeshToonMaterial ? (r(e, i), function(e, t) {
				t.gradientMap && (e.gradientMap.value = t.gradientMap);
			}(e, i)) : i.isMeshPhongMaterial ? (r(e, i), function(e, t) {
				e.specular.value.copy(t.specular), e.shininess.value = Math.max(t.shininess, 1e-4);
			}(e, i)) : i.isMeshStandardMaterial ? (r(e, i), function(e, t) {
				e.metalness.value = t.metalness, t.metalnessMap && (e.metalnessMap.value = t.metalnessMap, n(t.metalnessMap, e.metalnessMapTransform)), e.roughness.value = t.roughness, t.roughnessMap && (e.roughnessMap.value = t.roughnessMap, n(t.roughnessMap, e.roughnessMapTransform)), t.envMap && (e.envMapIntensity.value = t.envMapIntensity);
			}(e, i), i.isMeshPhysicalMaterial && function(e, t, r) {
				e.ior.value = t.ior, t.sheen > 0 && (e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen), e.sheenRoughness.value = t.sheenRoughness, t.sheenColorMap && (e.sheenColorMap.value = t.sheenColorMap, n(t.sheenColorMap, e.sheenColorMapTransform)), t.sheenRoughnessMap && (e.sheenRoughnessMap.value = t.sheenRoughnessMap, n(t.sheenRoughnessMap, e.sheenRoughnessMapTransform))), t.clearcoat > 0 && (e.clearcoat.value = t.clearcoat, e.clearcoatRoughness.value = t.clearcoatRoughness, t.clearcoatMap && (e.clearcoatMap.value = t.clearcoatMap, n(t.clearcoatMap, e.clearcoatMapTransform)), t.clearcoatRoughnessMap && (e.clearcoatRoughnessMap.value = t.clearcoatRoughnessMap, n(t.clearcoatRoughnessMap, e.clearcoatRoughnessMapTransform)), t.clearcoatNormalMap && (e.clearcoatNormalMap.value = t.clearcoatNormalMap, n(t.clearcoatNormalMap, e.clearcoatNormalMapTransform), e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale), t.side === 1 && e.clearcoatNormalScale.value.negate())), t.dispersion > 0 && (e.dispersion.value = t.dispersion), t.iridescence > 0 && (e.iridescence.value = t.iridescence, e.iridescenceIOR.value = t.iridescenceIOR, e.iridescenceThicknessMinimum.value = t.iridescenceThicknessRange[0], e.iridescenceThicknessMaximum.value = t.iridescenceThicknessRange[1], t.iridescenceMap && (e.iridescenceMap.value = t.iridescenceMap, n(t.iridescenceMap, e.iridescenceMapTransform)), t.iridescenceThicknessMap && (e.iridescenceThicknessMap.value = t.iridescenceThicknessMap, n(t.iridescenceThicknessMap, e.iridescenceThicknessMapTransform))), t.transmission > 0 && (e.transmission.value = t.transmission, e.transmissionSamplerMap.value = r.texture, e.transmissionSamplerSize.value.set(r.width, r.height), t.transmissionMap && (e.transmissionMap.value = t.transmissionMap, n(t.transmissionMap, e.transmissionMapTransform)), e.thickness.value = t.thickness, t.thicknessMap && (e.thicknessMap.value = t.thicknessMap, n(t.thicknessMap, e.thicknessMapTransform)), e.attenuationDistance.value = t.attenuationDistance, e.attenuationColor.value.copy(t.attenuationColor)), t.anisotropy > 0 && (e.anisotropyVector.value.set(t.anisotropy * Math.cos(t.anisotropyRotation), t.anisotropy * Math.sin(t.anisotropyRotation)), t.anisotropyMap && (e.anisotropyMap.value = t.anisotropyMap, n(t.anisotropyMap, e.anisotropyMapTransform))), e.specularIntensity.value = t.specularIntensity, e.specularColor.value.copy(t.specularColor), t.specularColorMap && (e.specularColorMap.value = t.specularColorMap, n(t.specularColorMap, e.specularColorMapTransform)), t.specularIntensityMap && (e.specularIntensityMap.value = t.specularIntensityMap, n(t.specularIntensityMap, e.specularIntensityMapTransform));
			}(e, i, s)) : i.isMeshMatcapMaterial ? (r(e, i), function(e, t) {
				t.matcap && (e.matcap.value = t.matcap);
			}(e, i)) : i.isMeshDepthMaterial ? r(e, i) : i.isMeshDistanceMaterial ? (r(e, i), function(e, n) {
				let r = t.get(n).light;
				e.referencePosition.value.setFromMatrixPosition(r.matrixWorld), e.nearDistance.value = r.shadow.camera.near, e.farDistance.value = r.shadow.camera.far;
			}(e, i)) : i.isMeshNormalMaterial ? r(e, i) : i.isLineBasicMaterial ? (function(e, t) {
				e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, t.map && (e.map.value = t.map, n(t.map, e.mapTransform));
			}(e, i), i.isLineDashedMaterial && function(e, t) {
				e.dashSize.value = t.dashSize, e.totalSize.value = t.dashSize + t.gapSize, e.scale.value = t.scale;
			}(e, i)) : i.isPointsMaterial ? function(e, t, r, i) {
				e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.size.value = t.size * r, e.scale.value = .5 * i, t.map && (e.map.value = t.map, n(t.map, e.uvTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
			}(e, i, a, o) : i.isSpriteMaterial ? function(e, t) {
				e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.rotation.value = t.rotation, t.map && (e.map.value = t.map, n(t.map, e.mapTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
			}(e, i) : i.isShadowMaterial ? (e.color.value.copy(i.color), e.opacity.value = i.opacity) : i.isShaderMaterial && (i.uniformsNeedUpdate = !1);
		}
	};
}
function $c(e, t, n, r) {
	let i = {}, a = {}, o = [], s = e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);
	function c(e, t, n, r) {
		let i = e.value, a = t + "_" + n;
		if (r[a] === void 0) return r[a] = typeof i == "number" || typeof i == "boolean" ? i : i.clone(), !0;
		{
			let e = r[a];
			if (typeof i == "number" || typeof i == "boolean") {
				if (e !== i) return r[a] = i, !0;
			} else if (!1 === e.equals(i)) return e.copy(i), !0;
		}
		return !1;
	}
	function l(e) {
		let t = {
			boundary: 0,
			storage: 0
		};
		return typeof e == "number" || typeof e == "boolean" ? (t.boundary = 4, t.storage = 4) : e.isVector2 ? (t.boundary = 8, t.storage = 8) : e.isVector3 || e.isColor ? (t.boundary = 16, t.storage = 12) : e.isVector4 ? (t.boundary = 16, t.storage = 16) : e.isMatrix3 ? (t.boundary = 48, t.storage = 48) : e.isMatrix4 ? (t.boundary = 64, t.storage = 64) : e.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", e), t;
	}
	function u(t) {
		let n = t.target;
		n.removeEventListener("dispose", u);
		let r = o.indexOf(n.__bindingPointIndex);
		o.splice(r, 1), e.deleteBuffer(i[n.id]), delete i[n.id], delete a[n.id];
	}
	return {
		bind: function(e, t) {
			let n = t.program;
			r.uniformBlockBinding(e, n);
		},
		update: function(n, d) {
			let f = i[n.id];
			f === void 0 && (function(e) {
				let t = e.uniforms, n = 0;
				for (let e = 0, r = t.length; e < r; e++) {
					let r = Array.isArray(t[e]) ? t[e] : [t[e]];
					for (let e = 0, t = r.length; e < t; e++) {
						let t = r[e], i = Array.isArray(t.value) ? t.value : [t.value];
						for (let e = 0, r = i.length; e < r; e++) {
							let r = l(i[e]), a = n % 16, o = a % r.boundary, s = a + o;
							n += o, s !== 0 && 16 - s < r.storage && (n += 16 - s), t.__data = new Float32Array(r.storage / Float32Array.BYTES_PER_ELEMENT), t.__offset = n, n += r.storage;
						}
					}
				}
				let r = n % 16;
				r > 0 && (n += 16 - r), e.__size = n, e.__cache = {};
			}(n), f = function(t) {
				let n = function() {
					for (let e = 0; e < s; e++) if (o.indexOf(e) === -1) return o.push(e), e;
					return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
				}();
				t.__bindingPointIndex = n;
				let r = e.createBuffer(), i = t.__size, a = t.usage;
				return e.bindBuffer(e.UNIFORM_BUFFER, r), e.bufferData(e.UNIFORM_BUFFER, i, a), e.bindBuffer(e.UNIFORM_BUFFER, null), e.bindBufferBase(e.UNIFORM_BUFFER, n, r), r;
			}(n), i[n.id] = f, n.addEventListener("dispose", u));
			let p = d.program;
			r.updateUBOMapping(n, p);
			let m = t.render.frame;
			a[n.id] !== m && (function(t) {
				let n = i[t.id], r = t.uniforms, a = t.__cache;
				e.bindBuffer(e.UNIFORM_BUFFER, n);
				for (let t = 0, n = r.length; t < n; t++) {
					let n = Array.isArray(r[t]) ? r[t] : [r[t]];
					for (let r = 0, i = n.length; r < i; r++) {
						let i = n[r];
						if (!0 === c(i, t, r, a)) {
							let t = i.__offset, n = Array.isArray(i.value) ? i.value : [i.value], r = 0;
							for (let a = 0; a < n.length; a++) {
								let o = n[a], s = l(o);
								typeof o == "number" || typeof o == "boolean" ? (i.__data[0] = o, e.bufferSubData(e.UNIFORM_BUFFER, t + r, i.__data)) : o.isMatrix3 ? (i.__data[0] = o.elements[0], i.__data[1] = o.elements[1], i.__data[2] = o.elements[2], i.__data[3] = 0, i.__data[4] = o.elements[3], i.__data[5] = o.elements[4], i.__data[6] = o.elements[5], i.__data[7] = 0, i.__data[8] = o.elements[6], i.__data[9] = o.elements[7], i.__data[10] = o.elements[8], i.__data[11] = 0) : (o.toArray(i.__data, r), r += s.storage / Float32Array.BYTES_PER_ELEMENT);
							}
							e.bufferSubData(e.UNIFORM_BUFFER, t, i.__data);
						}
					}
				}
				e.bindBuffer(e.UNIFORM_BUFFER, null);
			}(n), a[n.id] = m);
		},
		dispose: function() {
			for (let t in i) e.deleteBuffer(i[t]);
			o = [], i = {}, a = {};
		}
	};
}
var el = class {
	constructor(e = {}) {
		let { canvas: t = _t(), context: n = null, depth: r = !0, stencil: i = !1, alpha: a = !1, antialias: o = !1, premultipliedAlpha: s = !0, preserveDrawingBuffer: c = !1, powerPreference: l = "default", failIfMajorPerformanceCaveat: u = !1, reverseDepthBuffer: d = !1 } = e, f;
		if (this.isWebGLRenderer = !0, n !== null) {
			if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
			f = n.getContextAttributes().alpha;
		} else f = a;
		let p = new Uint32Array(4), m = new Int32Array(4), h = null, g = null, _ = [], v = [];
		this.domElement = t, this.debug = {
			checkShaderErrors: !0,
			onShaderError: null
		}, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
		let y = this, b = !1;
		this._outputColorSpace = Ye;
		let x = 0, S = 0, C = null, w = -1, T = null, E = new It(), D = new It(), O = null, k = new ur(0), A = 0, j = t.width, M = t.height, N = 1, P = null, F = null, ee = new It(0, 0, j, M), te = new It(0, 0, j, M), ne = !1, re = new gi(), ie = !1, ae = !1, oe = new vn(), se = new vn(), ce = new z(), le = new It(), ue = {
			background: null,
			fog: null,
			environment: null,
			overrideMaterial: null,
			isScene: !0
		}, de = !1;
		function fe() {
			return C === null ? N : 1;
		}
		let pe, me, I, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe, L = n;
		function Ie(e, n) {
			return t.getContext(e, n);
		}
		try {
			let e = {
				alpha: !0,
				depth: r,
				stencil: i,
				antialias: o,
				premultipliedAlpha: s,
				preserveDrawingBuffer: c,
				powerPreference: l,
				failIfMajorPerformanceCaveat: u
			};
			if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r175"), t.addEventListener("webglcontextlost", ze, !1), t.addEventListener("webglcontextrestored", Be, !1), t.addEventListener("webglcontextcreationerror", Ve, !1), L === null) {
				let t = "webgl2";
				if (L = Ie(t, e), L === null) throw Ie(t) ? /* @__PURE__ */ Error("Error creating WebGL context with your selected attributes.") : /* @__PURE__ */ Error("Error creating WebGL context.");
			}
		} catch (e) {
			throw console.error("THREE.WebGLRenderer: " + e.message), e;
		}
		function Le() {
			pe = new Zo(L), pe.init(), Ne = new qc(L, pe), me = new ko(L, pe, e, Ne), I = new Gc(L, pe), me.reverseDepthBuffer && d && I.buffers.depth.setReversed(!0), he = new es(L), ge = new Mc(), _e = new Kc(L, pe, I, ge, me, Ne, he), ve = new jo(y), ye = new Xo(y), be = new bo(L), Pe = new Do(L, be), xe = new Qo(L, be, he, Pe), Se = new ns(L, xe, be, he), Ae = new ts(L, me, _e), De = new Ao(ge), Ce = new jc(y, ve, ye, pe, me, Pe, De), we = new Qc(y, ge), Te = new Ic(), Ee = new Hc(pe), ke = new Eo(y, ve, ye, I, Se, f, s), Oe = new Uc(y, Se, me), Fe = new $c(L, he, me, I), je = new Oo(L, pe, he), Me = new $o(L, pe, he), he.programs = Ce.programs, y.capabilities = me, y.extensions = pe, y.properties = ge, y.renderLists = Te, y.shadowMap = Oe, y.state = I, y.info = he;
		}
		Le();
		let Re = new Yc(y, L);
		function ze(e) {
			e.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), b = !0;
		}
		function Be() {
			console.log("THREE.WebGLRenderer: Context Restored."), b = !1;
			let e = he.autoReset, t = Oe.enabled, n = Oe.autoUpdate, r = Oe.needsUpdate, i = Oe.type;
			Le(), he.autoReset = e, Oe.enabled = t, Oe.autoUpdate = n, Oe.needsUpdate = r, Oe.type = i;
		}
		function Ve(e) {
			console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", e.statusMessage);
		}
		function He(e) {
			let t = e.target;
			t.removeEventListener("dispose", He), function(e) {
				(function(e) {
					let t = ge.get(e).programs;
					t !== void 0 && (t.forEach((function(e) {
						Ce.releaseProgram(e);
					})), e.isShaderMaterial && Ce.releaseShaderCache(e));
				})(e), ge.remove(e);
			}(t);
		}
		function Ue(e, t, n) {
			!0 === e.transparent && e.side === 2 && !1 === e.forceSinglePass ? (e.side = 1, e.needsUpdate = !0, tt(e, t, n), e.side = 0, e.needsUpdate = !0, tt(e, t, n), e.side = 2) : tt(e, t, n);
		}
		this.xr = Re, this.getContext = function() {
			return L;
		}, this.getContextAttributes = function() {
			return L.getContextAttributes();
		}, this.forceContextLoss = function() {
			let e = pe.get("WEBGL_lose_context");
			e && e.loseContext();
		}, this.forceContextRestore = function() {
			let e = pe.get("WEBGL_lose_context");
			e && e.restoreContext();
		}, this.getPixelRatio = function() {
			return N;
		}, this.setPixelRatio = function(e) {
			e !== void 0 && (N = e, this.setSize(j, M, !1));
		}, this.getSize = function(e) {
			return e.set(j, M);
		}, this.setSize = function(e, n, r = !0) {
			Re.isPresenting ? console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.") : (j = e, M = n, t.width = Math.floor(e * N), t.height = Math.floor(n * N), !0 === r && (t.style.width = e + "px", t.style.height = n + "px"), this.setViewport(0, 0, e, n));
		}, this.getDrawingBufferSize = function(e) {
			return e.set(j * N, M * N).floor();
		}, this.setDrawingBufferSize = function(e, n, r) {
			j = e, M = n, N = r, t.width = Math.floor(e * r), t.height = Math.floor(n * r), this.setViewport(0, 0, e, n);
		}, this.getCurrentViewport = function(e) {
			return e.copy(E);
		}, this.getViewport = function(e) {
			return e.copy(ee);
		}, this.setViewport = function(e, t, n, r) {
			e.isVector4 ? ee.set(e.x, e.y, e.z, e.w) : ee.set(e, t, n, r), I.viewport(E.copy(ee).multiplyScalar(N).round());
		}, this.getScissor = function(e) {
			return e.copy(te);
		}, this.setScissor = function(e, t, n, r) {
			e.isVector4 ? te.set(e.x, e.y, e.z, e.w) : te.set(e, t, n, r), I.scissor(D.copy(te).multiplyScalar(N).round());
		}, this.getScissorTest = function() {
			return ne;
		}, this.setScissorTest = function(e) {
			I.setScissorTest(ne = e);
		}, this.setOpaqueSort = function(e) {
			P = e;
		}, this.setTransparentSort = function(e) {
			F = e;
		}, this.getClearColor = function(e) {
			return e.copy(ke.getClearColor());
		}, this.setClearColor = function() {
			ke.setClearColor(...arguments);
		}, this.getClearAlpha = function() {
			return ke.getClearAlpha();
		}, this.setClearAlpha = function() {
			ke.setClearAlpha(...arguments);
		}, this.clear = function(e = !0, t = !0, n = !0) {
			let r = 0;
			if (e) {
				let e = !1;
				if (C !== null) {
					let t = C.texture.format;
					e = t === 1033 || t === 1031 || t === 1029;
				}
				if (e) {
					let e = C.texture.type, t = e === 1009 || e === 1014 || e === 1012 || e === 1020 || e === 1017 || e === 1018, n = ke.getClearColor(), r = ke.getClearAlpha(), i = n.r, a = n.g, o = n.b;
					t ? (p[0] = i, p[1] = a, p[2] = o, p[3] = r, L.clearBufferuiv(L.COLOR, 0, p)) : (m[0] = i, m[1] = a, m[2] = o, m[3] = r, L.clearBufferiv(L.COLOR, 0, m));
				} else r |= L.COLOR_BUFFER_BIT;
			}
			t && (r |= L.DEPTH_BUFFER_BIT), n && (r |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), L.clear(r);
		}, this.clearColor = function() {
			this.clear(!0, !1, !1);
		}, this.clearDepth = function() {
			this.clear(!1, !0, !1);
		}, this.clearStencil = function() {
			this.clear(!1, !1, !0);
		}, this.dispose = function() {
			t.removeEventListener("webglcontextlost", ze, !1), t.removeEventListener("webglcontextrestored", Be, !1), t.removeEventListener("webglcontextcreationerror", Ve, !1), ke.dispose(), Te.dispose(), Ee.dispose(), ge.dispose(), ve.dispose(), ye.dispose(), Se.dispose(), Pe.dispose(), Fe.dispose(), Ce.dispose(), Re.dispose(), Re.removeEventListener("sessionstart", Ge), Re.removeEventListener("sessionend", Ke), qe.stop();
		}, this.renderBufferDirect = function(e, t, n, r, i, a) {
			t === null && (t = ue);
			let o = i.isMesh && i.matrixWorld.determinant() < 0, s = function(e, t, n, r, i) {
				!0 !== t.isScene && (t = ue), _e.resetTextureUnits();
				let a = t.fog, o = r.isMeshStandardMaterial ? t.environment : null, s = C === null ? y.outputColorSpace : !0 === C.isXRRenderTarget ? C.texture.colorSpace : Xe, c = (r.isMeshStandardMaterial ? ye : ve).get(r.envMap || o), l = !0 === r.vertexColors && !!n.attributes.color && n.attributes.color.itemSize === 4, u = !!n.attributes.tangent && (!!r.normalMap || r.anisotropy > 0), d = !!n.morphAttributes.position, f = !!n.morphAttributes.normal, p = !!n.morphAttributes.color, m = 0;
				r.toneMapped && (C !== null && !0 !== C.isXRRenderTarget || (m = y.toneMapping));
				let h = n.morphAttributes.position || n.morphAttributes.normal || n.morphAttributes.color, _ = h === void 0 ? 0 : h.length, v = ge.get(r), b = g.state.lights;
				if (!0 === ie && (!0 === ae || e !== T)) {
					let t = e === T && r.id === w;
					De.setState(r, e, t);
				}
				let x = !1;
				r.version === v.__version ? v.needsLights && v.lightsStateVersion !== b.state.version || v.outputColorSpace !== s || i.isBatchedMesh && !1 === v.batching ? x = !0 : i.isBatchedMesh || !0 !== v.batching ? i.isBatchedMesh && !0 === v.batchingColor && i.colorTexture === null || i.isBatchedMesh && !1 === v.batchingColor && i.colorTexture !== null || i.isInstancedMesh && !1 === v.instancing ? x = !0 : i.isInstancedMesh || !0 !== v.instancing ? i.isSkinnedMesh && !1 === v.skinning ? x = !0 : i.isSkinnedMesh || !0 !== v.skinning ? i.isInstancedMesh && !0 === v.instancingColor && i.instanceColor === null || i.isInstancedMesh && !1 === v.instancingColor && i.instanceColor !== null || i.isInstancedMesh && !0 === v.instancingMorph && i.morphTexture === null || i.isInstancedMesh && !1 === v.instancingMorph && i.morphTexture !== null || v.envMap !== c || !0 === r.fog && v.fog !== a ? x = !0 : v.numClippingPlanes === void 0 || v.numClippingPlanes === De.numPlanes && v.numIntersection === De.numIntersection ? (v.vertexAlphas !== l || v.vertexTangents !== u || v.morphTargets !== d || v.morphNormals !== f || v.morphColors !== p || v.toneMapping !== m || v.morphTargetsCount !== _) && (x = !0) : x = !0 : x = !0 : x = !0 : x = !0 : (x = !0, v.__version = r.version);
				let S = v.currentProgram;
				!0 === x && (S = tt(r, t, i));
				let E = !1, D = !1, O = !1, k = S.getUniforms(), A = v.uniforms;
				if (I.useProgram(S.program) && (E = !0, D = !0, O = !0), r.id !== w && (w = r.id, D = !0), E || T !== e) {
					I.buffers.depth.getReversed() ? (oe.copy(e.projectionMatrix), xt(oe), St(oe), k.setValue(L, "projectionMatrix", oe)) : k.setValue(L, "projectionMatrix", e.projectionMatrix), k.setValue(L, "viewMatrix", e.matrixWorldInverse);
					let t = k.map.cameraPosition;
					t !== void 0 && t.setValue(L, ce.setFromMatrixPosition(e.matrixWorld)), me.logarithmicDepthBuffer && k.setValue(L, "logDepthBufFC", 2 / (Math.log(e.far + 1) / Math.LN2)), (r.isMeshPhongMaterial || r.isMeshToonMaterial || r.isMeshLambertMaterial || r.isMeshBasicMaterial || r.isMeshStandardMaterial || r.isShaderMaterial) && k.setValue(L, "isOrthographic", !0 === e.isOrthographicCamera), T !== e && (T = e, D = !0, O = !0);
				}
				if (i.isSkinnedMesh) {
					k.setOptional(L, i, "bindMatrix"), k.setOptional(L, i, "bindMatrixInverse");
					let e = i.skeleton;
					e && (e.boneTexture === null && e.computeBoneTexture(), k.setValue(L, "boneTexture", e.boneTexture, _e));
				}
				i.isBatchedMesh && (k.setOptional(L, i, "batchingTexture"), k.setValue(L, "batchingTexture", i._matricesTexture, _e), k.setOptional(L, i, "batchingIdTexture"), k.setValue(L, "batchingIdTexture", i._indirectTexture, _e), k.setOptional(L, i, "batchingColorTexture"), i._colorsTexture !== null && k.setValue(L, "batchingColorTexture", i._colorsTexture, _e));
				let j = n.morphAttributes;
				j.position === void 0 && j.normal === void 0 && j.color === void 0 || Ae.update(i, n, S), (D || v.receiveShadow !== i.receiveShadow) && (v.receiveShadow = i.receiveShadow, k.setValue(L, "receiveShadow", i.receiveShadow)), r.isMeshGouraudMaterial && r.envMap !== null && (A.envMap.value = c, A.flipEnvMap.value = c.isCubeTexture && !1 === c.isRenderTargetTexture ? -1 : 1), r.isMeshStandardMaterial && r.envMap === null && t.environment !== null && (A.envMapIntensity.value = t.environmentIntensity), D && (k.setValue(L, "toneMappingExposure", y.toneMappingExposure), v.needsLights && (F = O, (P = A).ambientLightColor.needsUpdate = F, P.lightProbe.needsUpdate = F, P.directionalLights.needsUpdate = F, P.directionalLightShadows.needsUpdate = F, P.pointLights.needsUpdate = F, P.pointLightShadows.needsUpdate = F, P.spotLights.needsUpdate = F, P.spotLightShadows.needsUpdate = F, P.rectAreaLights.needsUpdate = F, P.hemisphereLights.needsUpdate = F), a && !0 === r.fog && we.refreshFogUniforms(A, a), we.refreshMaterialUniforms(A, r, N, M, g.state.transmissionRenderTarget[e.id]), sc.upload(L, nt(v), A, _e));
				var P, F;
				if (r.isShaderMaterial && !0 === r.uniformsNeedUpdate && (sc.upload(L, nt(v), A, _e), r.uniformsNeedUpdate = !1), r.isSpriteMaterial && k.setValue(L, "center", i.center), k.setValue(L, "modelViewMatrix", i.modelViewMatrix), k.setValue(L, "normalMatrix", i.normalMatrix), k.setValue(L, "modelMatrix", i.matrixWorld), r.isShaderMaterial || r.isRawShaderMaterial) {
					let e = r.uniformsGroups;
					for (let t = 0, n = e.length; t < n; t++) {
						let n = e[t];
						Fe.update(n, S), Fe.bind(n, S);
					}
				}
				return S;
			}(e, t, n, r, i);
			I.setMaterial(r, o);
			let c = n.index, l = 1;
			if (!0 === r.wireframe) {
				if (c = xe.getWireframeAttribute(n), c === void 0) return;
				l = 2;
			}
			let u = n.drawRange, d = n.attributes.position, f = u.start * l, p = (u.start + u.count) * l;
			a !== null && (f = Math.max(f, a.start * l), p = Math.min(p, (a.start + a.count) * l)), c === null ? d != null && (f = Math.max(f, 0), p = Math.min(p, d.count)) : (f = Math.max(f, 0), p = Math.min(p, c.count));
			let m = p - f;
			if (m < 0 || m === Infinity) return;
			let h;
			Pe.setup(i, r, s, n, c);
			let _ = je;
			if (c !== null && (h = be.get(c), _ = Me, _.setIndex(h)), i.isMesh) !0 === r.wireframe ? (I.setLineWidth(r.wireframeLinewidth * fe()), _.setMode(L.LINES)) : _.setMode(L.TRIANGLES);
			else if (i.isLine) {
				let e = r.linewidth;
				e === void 0 && (e = 1), I.setLineWidth(e * fe()), i.isLineSegments ? _.setMode(L.LINES) : i.isLineLoop ? _.setMode(L.LINE_LOOP) : _.setMode(L.LINE_STRIP);
			} else i.isPoints ? _.setMode(L.POINTS) : i.isSprite && _.setMode(L.TRIANGLES);
			if (i.isBatchedMesh) if (i._multiDrawInstances !== null) yt("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), _.renderMultiDrawInstances(i._multiDrawStarts, i._multiDrawCounts, i._multiDrawCount, i._multiDrawInstances);
			else if (pe.get("WEBGL_multi_draw")) _.renderMultiDraw(i._multiDrawStarts, i._multiDrawCounts, i._multiDrawCount);
			else {
				let e = i._multiDrawStarts, t = i._multiDrawCounts, n = i._multiDrawCount, a = c ? be.get(c).bytesPerElement : 1, o = ge.get(r).currentProgram.getUniforms();
				for (let r = 0; r < n; r++) o.setValue(L, "_gl_DrawID", r), _.render(e[r] / a, t[r]);
			}
			else if (i.isInstancedMesh) _.renderInstances(f, m, i.count);
			else if (n.isInstancedBufferGeometry) {
				let e = n._maxInstanceCount === void 0 ? Infinity : n._maxInstanceCount, t = Math.min(n.instanceCount, e);
				_.renderInstances(f, m, t);
			} else _.render(f, m);
		}, this.compile = function(e, t, n = null) {
			n === null && (n = e), g = Ee.get(n), g.init(t), v.push(g), n.traverseVisible((function(e) {
				e.isLight && e.layers.test(t.layers) && (g.pushLight(e), e.castShadow && g.pushShadow(e));
			})), e !== n && e.traverseVisible((function(e) {
				e.isLight && e.layers.test(t.layers) && (g.pushLight(e), e.castShadow && g.pushShadow(e));
			})), g.setupLights();
			let r = /* @__PURE__ */ new Set();
			return e.traverse((function(e) {
				if (!(e.isMesh || e.isPoints || e.isLine || e.isSprite)) return;
				let t = e.material;
				if (t) if (Array.isArray(t)) for (let i = 0; i < t.length; i++) {
					let a = t[i];
					Ue(a, n, e), r.add(a);
				}
				else Ue(t, n, e), r.add(t);
			})), g = v.pop(), r;
		}, this.compileAsync = function(e, t, n = null) {
			let r = this.compile(e, t, n);
			return new Promise(((t) => {
				function n() {
					r.forEach((function(e) {
						ge.get(e).currentProgram.isReady() && r.delete(e);
					})), r.size === 0 ? t(e) : setTimeout(n, 10);
				}
				pe.get("KHR_parallel_shader_compile") === null ? setTimeout(n, 10) : n();
			}));
		};
		let We = null;
		function Ge() {
			qe.stop();
		}
		function Ke() {
			qe.start();
		}
		let qe = new yo();
		function Je(e, t, n, r) {
			if (!1 === e.visible) return;
			if (e.layers.test(t.layers)) {
				if (e.isGroup) n = e.renderOrder;
				else if (e.isLOD) !0 === e.autoUpdate && e.update(t);
				else if (e.isLight) g.pushLight(e), e.castShadow && g.pushShadow(e);
				else if (e.isSprite) {
					if (!e.frustumCulled || re.intersectsSprite(e)) {
						r && le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(se);
						let t = Se.update(e), i = e.material;
						i.visible && h.push(e, t, i, n, le.z, null);
					}
				} else if ((e.isMesh || e.isLine || e.isPoints) && (!e.frustumCulled || re.intersectsObject(e))) {
					let t = Se.update(e), i = e.material;
					if (r && (e.boundingSphere === void 0 ? (t.boundingSphere === null && t.computeBoundingSphere(), le.copy(t.boundingSphere.center)) : (e.boundingSphere === null && e.computeBoundingSphere(), le.copy(e.boundingSphere.center)), le.applyMatrix4(e.matrixWorld).applyMatrix4(se)), Array.isArray(i)) {
						let r = t.groups;
						for (let a = 0, o = r.length; a < o; a++) {
							let o = r[a], s = i[o.materialIndex];
							s && s.visible && h.push(e, t, s, n, le.z, o);
						}
					} else i.visible && h.push(e, t, i, n, le.z, null);
				}
			}
			let i = e.children;
			for (let e = 0, a = i.length; e < a; e++) Je(i[e], t, n, r);
		}
		function Ze(e, t, n, r) {
			let i = e.opaque, a = e.transmissive, o = e.transparent;
			g.setupLightsView(n), !0 === ie && De.setGlobalState(y.clippingPlanes, n), r && I.viewport(E.copy(r)), i.length > 0 && $e(i, t, n), a.length > 0 && $e(a, t, n), o.length > 0 && $e(o, t, n), I.buffers.depth.setTest(!0), I.buffers.depth.setMask(!0), I.buffers.color.setMask(!0), I.setPolygonOffset(!1);
		}
		function Qe(e, t, n, r) {
			if ((!0 === n.isScene ? n.overrideMaterial : null) !== null) return;
			g.state.transmissionRenderTarget[r.id] === void 0 && (g.state.transmissionRenderTarget[r.id] = new Rt(1, 1, {
				generateMipmaps: !0,
				type: pe.has("EXT_color_buffer_half_float") || pe.has("EXT_color_buffer_float") ? 1016 : 1009,
				minFilter: 1008,
				samples: 4,
				stencilBuffer: i,
				resolveDepthBuffer: !1,
				resolveStencilBuffer: !1,
				colorSpace: Et.workingColorSpace
			}));
			let a = g.state.transmissionRenderTarget[r.id], o = r.viewport || E;
			a.setSize(o.z * y.transmissionResolutionScale, o.w * y.transmissionResolutionScale);
			let s = y.getRenderTarget();
			y.setRenderTarget(a), y.getClearColor(k), A = y.getClearAlpha(), A < 1 && y.setClearColor(16777215, .5), y.clear(), de && ke.render(n);
			let c = y.toneMapping;
			y.toneMapping = 0;
			let l = r.viewport;
			if (r.viewport !== void 0 && (r.viewport = void 0), g.setupLightsView(r), !0 === ie && De.setGlobalState(y.clippingPlanes, r), $e(e, n, r), _e.updateMultisampleRenderTarget(a), _e.updateRenderTargetMipmap(a), !1 === pe.has("WEBGL_multisampled_render_to_texture")) {
				let e = !1;
				for (let i = 0, a = t.length; i < a; i++) {
					let a = t[i], o = a.object, s = a.geometry, c = a.material, l = a.group;
					if (c.side === 2 && o.layers.test(r.layers)) {
						let t = c.side;
						c.side = 1, c.needsUpdate = !0, et(o, n, r, s, c, l), c.side = t, c.needsUpdate = !0, e = !0;
					}
				}
				!0 === e && (_e.updateMultisampleRenderTarget(a), _e.updateRenderTargetMipmap(a));
			}
			y.setRenderTarget(s), y.setClearColor(k, A), l !== void 0 && (r.viewport = l), y.toneMapping = c;
		}
		function $e(e, t, n) {
			let r = !0 === t.isScene ? t.overrideMaterial : null;
			for (let i = 0, a = e.length; i < a; i++) {
				let a = e[i], o = a.object, s = a.geometry, c = a.group, l = a.material;
				!0 === l.allowOverride && r !== null && (l = r), o.layers.test(n.layers) && et(o, t, n, s, l, c);
			}
		}
		function et(e, t, n, r, i, a) {
			e.onBeforeRender(y, t, n, r, i, a), e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld), e.normalMatrix.getNormalMatrix(e.modelViewMatrix), i.onBeforeRender(y, t, n, r, e, a), !0 === i.transparent && i.side === 2 && !1 === i.forceSinglePass ? (i.side = 1, i.needsUpdate = !0, y.renderBufferDirect(n, t, r, i, e, a), i.side = 0, i.needsUpdate = !0, y.renderBufferDirect(n, t, r, i, e, a), i.side = 2) : y.renderBufferDirect(n, t, r, i, e, a), e.onAfterRender(y, t, n, r, i, a);
		}
		function tt(e, t, n) {
			!0 !== t.isScene && (t = ue);
			let r = ge.get(e), i = g.state.lights, a = g.state.shadowsArray, o = i.state.version, s = Ce.getParameters(e, i.state, a, t, n), c = Ce.getProgramCacheKey(s), l = r.programs;
			r.environment = e.isMeshStandardMaterial ? t.environment : null, r.fog = t.fog, r.envMap = (e.isMeshStandardMaterial ? ye : ve).get(e.envMap || r.environment), r.envMapRotation = r.environment !== null && e.envMap === null ? t.environmentRotation : e.envMapRotation, l === void 0 && (e.addEventListener("dispose", He), l = /* @__PURE__ */ new Map(), r.programs = l);
			let u = l.get(c);
			if (u !== void 0) {
				if (r.currentProgram === u && r.lightsStateVersion === o) return rt(e, s), u;
			} else s.uniforms = Ce.getUniforms(e), e.onBeforeCompile(s, y), u = Ce.acquireProgram(s, c), l.set(c, u), r.uniforms = s.uniforms;
			let d = r.uniforms;
			return (e.isShaderMaterial || e.isRawShaderMaterial) && !0 !== e.clipping || (d.clippingPlanes = De.uniform), rt(e, s), r.needsLights = function(e) {
				return e.isMeshLambertMaterial || e.isMeshToonMaterial || e.isMeshPhongMaterial || e.isMeshStandardMaterial || e.isShadowMaterial || e.isShaderMaterial && !0 === e.lights;
			}(e), r.lightsStateVersion = o, r.needsLights && (d.ambientLightColor.value = i.state.ambient, d.lightProbe.value = i.state.probe, d.directionalLights.value = i.state.directional, d.directionalLightShadows.value = i.state.directionalShadow, d.spotLights.value = i.state.spot, d.spotLightShadows.value = i.state.spotShadow, d.rectAreaLights.value = i.state.rectArea, d.ltc_1.value = i.state.rectAreaLTC1, d.ltc_2.value = i.state.rectAreaLTC2, d.pointLights.value = i.state.point, d.pointLightShadows.value = i.state.pointShadow, d.hemisphereLights.value = i.state.hemi, d.directionalShadowMap.value = i.state.directionalShadowMap, d.directionalShadowMatrix.value = i.state.directionalShadowMatrix, d.spotShadowMap.value = i.state.spotShadowMap, d.spotLightMatrix.value = i.state.spotLightMatrix, d.spotLightMap.value = i.state.spotLightMap, d.pointShadowMap.value = i.state.pointShadowMap, d.pointShadowMatrix.value = i.state.pointShadowMatrix), r.currentProgram = u, r.uniformsList = null, u;
		}
		function nt(e) {
			if (e.uniformsList === null) {
				let t = e.currentProgram.getUniforms();
				e.uniformsList = sc.seqWithValue(t.seq, e.uniforms);
			}
			return e.uniformsList;
		}
		function rt(e, t) {
			let n = ge.get(e);
			n.outputColorSpace = t.outputColorSpace, n.batching = t.batching, n.batchingColor = t.batchingColor, n.instancing = t.instancing, n.instancingColor = t.instancingColor, n.instancingMorph = t.instancingMorph, n.skinning = t.skinning, n.morphTargets = t.morphTargets, n.morphNormals = t.morphNormals, n.morphColors = t.morphColors, n.morphTargetsCount = t.morphTargetsCount, n.numClippingPlanes = t.numClippingPlanes, n.numIntersection = t.numClipIntersection, n.vertexAlphas = t.vertexAlphas, n.vertexTangents = t.vertexTangents, n.toneMapping = t.toneMapping;
		}
		qe.setAnimationLoop((function(e) {
			We && We(e);
		})), typeof self < "u" && qe.setContext(self), this.setAnimationLoop = function(e) {
			We = e, Re.setAnimationLoop(e), e === null ? qe.stop() : qe.start();
		}, Re.addEventListener("sessionstart", Ge), Re.addEventListener("sessionend", Ke), this.render = function(e, t) {
			if (t !== void 0 && !0 !== t.isCamera) return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
			if (!0 === b) return;
			if (!0 === e.matrixWorldAutoUpdate && e.updateMatrixWorld(), t.parent === null && !0 === t.matrixWorldAutoUpdate && t.updateMatrixWorld(), !0 === Re.enabled && !0 === Re.isPresenting && (!0 === Re.cameraAutoUpdate && Re.updateCamera(t), t = Re.getCamera()), !0 === e.isScene && e.onBeforeRender(y, e, t, C), g = Ee.get(e, v.length), g.init(t), v.push(g), se.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), re.setFromProjectionMatrix(se), ae = this.localClippingEnabled, ie = De.init(this.clippingPlanes, ae), h = Te.get(e, _.length), h.init(), _.push(h), !0 === Re.enabled && !0 === Re.isPresenting) {
				let e = y.xr.getDepthSensingMesh();
				e !== null && Je(e, t, -Infinity, y.sortObjects);
			}
			Je(e, t, 0, y.sortObjects), h.finish(), !0 === y.sortObjects && h.sort(P, F), de = !1 === Re.enabled || !1 === Re.isPresenting || !1 === Re.hasDepthSensing(), de && ke.addToRenderList(h, e), this.info.render.frame++, !0 === ie && De.beginShadows();
			let n = g.state.shadowsArray;
			Oe.render(n, e, t), !0 === ie && De.endShadows(), !0 === this.info.autoReset && this.info.reset();
			let r = h.opaque, i = h.transmissive;
			if (g.setupLights(), t.isArrayCamera) {
				let n = t.cameras;
				if (i.length > 0) for (let t = 0, a = n.length; t < a; t++) Qe(r, i, e, n[t]);
				de && ke.render(e);
				for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					Ze(h, e, r, r.viewport);
				}
			} else i.length > 0 && Qe(r, i, e, t), de && ke.render(e), Ze(h, e, t);
			C !== null && S === 0 && (_e.updateMultisampleRenderTarget(C), _e.updateRenderTargetMipmap(C)), !0 === e.isScene && e.onAfterRender(y, e, t), Pe.resetDefaultState(), w = -1, T = null, v.pop(), v.length > 0 ? (g = v[v.length - 1], !0 === ie && De.setGlobalState(y.clippingPlanes, g.state.camera)) : g = null, _.pop(), h = _.length > 0 ? _[_.length - 1] : null;
		}, this.getActiveCubeFace = function() {
			return x;
		}, this.getActiveMipmapLevel = function() {
			return S;
		}, this.getRenderTarget = function() {
			return C;
		}, this.setRenderTargetTextures = function(e, t, n) {
			let r = ge.get(e);
			r.__autoAllocateDepthBuffer = !1 === e.resolveDepthBuffer, !1 === r.__autoAllocateDepthBuffer && (r.__useRenderToTexture = !1), ge.get(e.texture).__webglTexture = t, ge.get(e.depthTexture).__webglTexture = r.__autoAllocateDepthBuffer ? void 0 : n, r.__hasExternalTextures = !0;
		}, this.setRenderTargetFramebuffer = function(e, t) {
			let n = ge.get(e);
			n.__webglFramebuffer = t, n.__useDefaultFramebuffer = t === void 0;
		};
		let it = L.createFramebuffer();
		this.setRenderTarget = function(e, t = 0, n = 0) {
			C = e, x = t, S = n;
			let r = !0, i = null, a = !1, o = !1;
			if (e) {
				let s = ge.get(e);
				if (s.__useDefaultFramebuffer !== void 0) I.bindFramebuffer(L.FRAMEBUFFER, null), r = !1;
				else if (s.__webglFramebuffer === void 0) _e.setupRenderTarget(e);
				else if (s.__hasExternalTextures) _e.rebindTextures(e, ge.get(e.texture).__webglTexture, ge.get(e.depthTexture).__webglTexture);
				else if (e.depthBuffer) {
					let t = e.depthTexture;
					if (s.__boundDepthTexture !== t) {
						if (t !== null && ge.has(t) && (e.width !== t.image.width || e.height !== t.image.height)) throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
						_e.setupDepthRenderbuffer(e);
					}
				}
				let c = e.texture;
				(c.isData3DTexture || c.isDataArrayTexture || c.isCompressedArrayTexture) && (o = !0);
				let l = ge.get(e).__webglFramebuffer;
				e.isWebGLCubeRenderTarget ? (i = Array.isArray(l[t]) ? l[t][n] : l[t], a = !0) : i = e.samples > 0 && !1 === _e.useMultisampledRTT(e) ? ge.get(e).__webglMultisampledFramebuffer : Array.isArray(l) ? l[n] : l, E.copy(e.viewport), D.copy(e.scissor), O = e.scissorTest;
			} else E.copy(ee).multiplyScalar(N).floor(), D.copy(te).multiplyScalar(N).floor(), O = ne;
			if (n !== 0 && (i = it), I.bindFramebuffer(L.FRAMEBUFFER, i) && r && I.drawBuffers(e, i), I.viewport(E), I.scissor(D), I.setScissorTest(O), a) {
				let r = ge.get(e.texture);
				L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + t, r.__webglTexture, n);
			} else if (o) {
				let r = ge.get(e.texture), i = t;
				L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, r.__webglTexture, n, i);
			} else if (e !== null && n !== 0) {
				let t = ge.get(e.texture);
				L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, t.__webglTexture, n);
			}
			w = -1;
		}, this.readRenderTargetPixels = function(e, t, n, r, i, a, o) {
			if (!e || !e.isWebGLRenderTarget) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
			let s = ge.get(e).__webglFramebuffer;
			if (e.isWebGLCubeRenderTarget && o !== void 0 && (s = s[o]), s) {
				I.bindFramebuffer(L.FRAMEBUFFER, s);
				try {
					let o = e.texture, s = o.format, c = o.type;
					if (!me.textureFormatReadable(s)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
					if (!me.textureTypeReadable(c)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
					t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i && L.readPixels(t, n, r, i, Ne.convert(s), Ne.convert(c), a);
				} finally {
					let e = C === null ? null : ge.get(C).__webglFramebuffer;
					I.bindFramebuffer(L.FRAMEBUFFER, e);
				}
			}
		}, this.readRenderTargetPixelsAsync = async function(e, t, n, r, i, a, o) {
			if (!e || !e.isWebGLRenderTarget) throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
			let s = ge.get(e).__webglFramebuffer;
			if (e.isWebGLCubeRenderTarget && o !== void 0 && (s = s[o]), s) {
				if (t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i) {
					I.bindFramebuffer(L.FRAMEBUFFER, s);
					let o = e.texture, c = o.format, l = o.type;
					if (!me.textureFormatReadable(c)) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
					if (!me.textureTypeReadable(l)) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
					let u = L.createBuffer();
					L.bindBuffer(L.PIXEL_PACK_BUFFER, u), L.bufferData(L.PIXEL_PACK_BUFFER, a.byteLength, L.STREAM_READ), L.readPixels(t, n, r, i, Ne.convert(c), Ne.convert(l), 0);
					let d = C === null ? null : ge.get(C).__webglFramebuffer;
					I.bindFramebuffer(L.FRAMEBUFFER, d);
					let f = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
					return L.flush(), await bt(L, f, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, u), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, a), L.deleteBuffer(u), L.deleteSync(f), a;
				}
				throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
			}
		}, this.copyFramebufferToTexture = function(e, t = null, n = 0) {
			let r = 2 ** -n, i = Math.floor(e.image.width * r), a = Math.floor(e.image.height * r), o = t === null ? 0 : t.x, s = t === null ? 0 : t.y;
			_e.setTexture2D(e, 0), L.copyTexSubImage2D(L.TEXTURE_2D, n, 0, 0, o, s, i, a), I.unbindTexture();
		};
		let at = L.createFramebuffer(), ot = L.createFramebuffer();
		this.copyTextureToTexture = function(e, t, n = null, r = null, i = 0, a = null) {
			let o, s, c, l, u, d, f, p, m;
			a === null && (i === 0 ? a = 0 : (yt("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), a = i, i = 0));
			let h = e.isCompressedTexture ? e.mipmaps[a] : e.image;
			if (n !== null) o = n.max.x - n.min.x, s = n.max.y - n.min.y, c = n.isBox3 ? n.max.z - n.min.z : 1, l = n.min.x, u = n.min.y, d = n.isBox3 ? n.min.z : 0;
			else {
				let t = 2 ** -i;
				o = Math.floor(h.width * t), s = Math.floor(h.height * t), c = e.isDataArrayTexture ? h.depth : e.isData3DTexture ? Math.floor(h.depth * t) : 1, l = 0, u = 0, d = 0;
			}
			r === null ? (f = 0, p = 0, m = 0) : (f = r.x, p = r.y, m = r.z);
			let g = Ne.convert(t.format), _ = Ne.convert(t.type), v;
			t.isData3DTexture ? (_e.setTexture3D(t, 0), v = L.TEXTURE_3D) : t.isDataArrayTexture || t.isCompressedArrayTexture ? (_e.setTexture2DArray(t, 0), v = L.TEXTURE_2D_ARRAY) : (_e.setTexture2D(t, 0), v = L.TEXTURE_2D), L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, t.flipY), L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha), L.pixelStorei(L.UNPACK_ALIGNMENT, t.unpackAlignment);
			let y = L.getParameter(L.UNPACK_ROW_LENGTH), b = L.getParameter(L.UNPACK_IMAGE_HEIGHT), x = L.getParameter(L.UNPACK_SKIP_PIXELS), S = L.getParameter(L.UNPACK_SKIP_ROWS), C = L.getParameter(L.UNPACK_SKIP_IMAGES);
			L.pixelStorei(L.UNPACK_ROW_LENGTH, h.width), L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, h.height), L.pixelStorei(L.UNPACK_SKIP_PIXELS, l), L.pixelStorei(L.UNPACK_SKIP_ROWS, u), L.pixelStorei(L.UNPACK_SKIP_IMAGES, d);
			let w = e.isDataArrayTexture || e.isData3DTexture, T = t.isDataArrayTexture || t.isData3DTexture;
			if (e.isDepthTexture) {
				let n = ge.get(e), r = ge.get(t), h = ge.get(n.__renderTarget), g = ge.get(r.__renderTarget);
				I.bindFramebuffer(L.READ_FRAMEBUFFER, h.__webglFramebuffer), I.bindFramebuffer(L.DRAW_FRAMEBUFFER, g.__webglFramebuffer);
				for (let n = 0; n < c; n++) w && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, ge.get(e).__webglTexture, i, d + n), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, ge.get(t).__webglTexture, a, m + n)), L.blitFramebuffer(l, u, o, s, f, p, o, s, L.DEPTH_BUFFER_BIT, L.NEAREST);
				I.bindFramebuffer(L.READ_FRAMEBUFFER, null), I.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
			} else if (i !== 0 || e.isRenderTargetTexture || ge.has(e)) {
				let n = ge.get(e), r = ge.get(t);
				I.bindFramebuffer(L.READ_FRAMEBUFFER, at), I.bindFramebuffer(L.DRAW_FRAMEBUFFER, ot);
				for (let e = 0; e < c; e++) w ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, n.__webglTexture, i, d + e) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, n.__webglTexture, i), T ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, r.__webglTexture, a, m + e) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, r.__webglTexture, a), i === 0 ? T ? L.copyTexSubImage3D(v, a, f, p, m + e, l, u, o, s) : L.copyTexSubImage2D(v, a, f, p, l, u, o, s) : L.blitFramebuffer(l, u, o, s, f, p, o, s, L.COLOR_BUFFER_BIT, L.NEAREST);
				I.bindFramebuffer(L.READ_FRAMEBUFFER, null), I.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
			} else T ? e.isDataTexture || e.isData3DTexture ? L.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h.data) : t.isCompressedArrayTexture ? L.compressedTexSubImage3D(v, a, f, p, m, o, s, c, g, h.data) : L.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h) : e.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, a, f, p, o, s, g, _, h.data) : e.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, a, f, p, h.width, h.height, g, h.data) : L.texSubImage2D(L.TEXTURE_2D, a, f, p, o, s, g, _, h);
			L.pixelStorei(L.UNPACK_ROW_LENGTH, y), L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, b), L.pixelStorei(L.UNPACK_SKIP_PIXELS, x), L.pixelStorei(L.UNPACK_SKIP_ROWS, S), L.pixelStorei(L.UNPACK_SKIP_IMAGES, C), a === 0 && t.generateMipmaps && L.generateMipmap(v), I.unbindTexture();
		}, this.copyTextureToTexture3D = function(e, t, n = null, r = null, i = 0) {
			return yt("WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use \"copyTextureToTexture\" instead."), this.copyTextureToTexture(e, t, n, r, i);
		}, this.initRenderTarget = function(e) {
			ge.get(e).__webglFramebuffer === void 0 && _e.setupRenderTarget(e);
		}, this.initTexture = function(e) {
			e.isCubeTexture ? _e.setTextureCube(e, 0) : e.isData3DTexture ? _e.setTexture3D(e, 0) : e.isDataArrayTexture || e.isCompressedArrayTexture ? _e.setTexture2DArray(e, 0) : _e.setTexture2D(e, 0), I.unbindTexture();
		}, this.resetState = function() {
			x = 0, S = 0, C = null, I.reset(), Pe.reset();
		}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	get coordinateSystem() {
		return nt;
	}
	get outputColorSpace() {
		return this._outputColorSpace;
	}
	set outputColorSpace(e) {
		this._outputColorSpace = e;
		let t = this.getContext();
		t.drawingBufferColorSpace = Et._getDrawingBufferColorSpace(e), t.unpackColorSpace = Et._getUnpackColorSpace();
	}
};
var V = Math.PI;
var tl = 2 * V;
var H = Math.sin;
var U = Math.cos;
var nl = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e));
var rl = (e, t, n) => e + (t - e) * n;
var W = (e) => (e = nl(e), e * e * (3 - 2 * e));
var il = (e = 0, t = 0, n = 0) => new z(e, t, n);
function al(e, t = 0, n = 0, r = 0) {
	let i = new ai();
	return e?.add(i), i.position.set(t, n, r), i;
}
var ol = new mr({
	vertexColors: !0,
	side: 2
});
function sl(e, t, n, r, i, a) {
	let o = new Hr(t, ol);
	return o.userData.tint = new ur(n), o.position.set(r, i, a), e.add(o), o;
}
var cl = /* @__PURE__ */ new Map();
var ll = !1;
function dl(e, t) {
	return cl.size > 600 && cl.clear(), cl.has(e) || cl.set(e, t()), cl.get(e);
}
function G(e, t, n, r, i, a, o = a, s = a, c = 14) {
	ll && (c = Math.max(7, Math.round(c * .67)));
	let l = sl(e, dl("s" + c, () => new La(1, c, Math.max(5, Math.round(c * .65)))), t, n, r, i);
	return l.scale.set(a, o, s), l;
}
function K(e, t, n, r, i, a, o, s, c = 0) {
	return sl(e, dl([
		a,
		o,
		s,
		c,
		ll
	].join(","), () => {
		if (!c) return new Wr(a, o, s);
		c = Math.min(c, a * .49, o * .49, s * .49);
		let e = ll ? 3 : 4, t = new Wr(a, o, s, e, e, e), { position: n, normal: r } = t.attributes;
		for (let e = 0; e < n.count; e++) {
			let t = il().fromBufferAttribute(n, e), i = t.clone().clamp(il(-a / 2 + c, -o / 2 + c, -s / 2 + c), il(a / 2 - c, o / 2 - c, s / 2 - c)), l = t.sub(i).normalize();
			i.addScaledVector(l, c), r.setXYZ(e, ...l), n.setXYZ(e, ...i);
		}
		return t;
	}), t, n, r, i);
}
function fl(e, t, n, r, i, a, o, s, c = 16) {
	return ll && (c = Math.max(6, Math.round(c * .72))), sl(e, dl("c" + [
		a,
		o,
		s,
		c
	].join(","), () => new Wi(a, o, s, c)), t, n, r, i);
}
function pl(e, t, n, r, i, a = i, o = 9) {
	let s = il(...n), c = il(...r), l = s.clone().lerp(c, .5), u = c.sub(s), d = fl(e, t, ...l, a, i, u.length(), o);
	return d.quaternion.setFromUnitVectors(il(0, 1, 0), u.normalize()), d;
}
function ml(e, t, n, r, i, a, o, s = tl, c = 28) {
	let l = ll ? 5 : 8;
	return ll && (c = Math.max(6, Math.round(c * .78))), sl(e, dl("t" + [
		a,
		o,
		s,
		c,
		l
	].join(","), () => new za(a, o, l, c, s)), t, n, r, i);
}
function hl(e, t, n, r, i = 16) {
	return sl(e, new Va(new Di(n.map((e) => il(...e))), i, r, 6, !1), t, 0, 0, 0);
}
function gl(e, t, n, r, i = !0) {
	let a = new Ar();
	return a.setAttribute("position", new Sr(n.flat(), 3)), a.setIndex(r.flat()), i && (a = a.toNonIndexed()), a.computeVertexNormals(), sl(e, a, t, 0, 0, 0);
}
var Uu = (e, t, n, r = .55, i = .55) => W((e - t) / r) * W((n - e) / i);
function Md(e, t, n) {
	let r = (r) => Math.round(rl(parseInt(e.slice(r, r + 2), 16), parseInt(t.slice(r, r + 2), 16), n)).toString(16).padStart(2, "0");
	return "#" + r(1) + r(3) + r(5);
}
var q = (e, t) => (e % t + t) % t;
function Kd(e) {
	return () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0) / 4294967296;
}
function J(e, t, n, r, i, a, o = 0) {
	e.beginPath(), e.ellipse(n, r, i, a, o, 0, tl), e.fillStyle = t, e.fill();
}
function Y(e, t, ...n) {
	e.fillStyle = t, e.beginPath(), e.moveTo(n[0], n[1]);
	for (let t = 2; t < n.length; t += 2) e.lineTo(n[t], n[t + 1]);
	e.closePath(), e.fill();
}
function X(e, t, ...n) {
	e.fillStyle = t, e.fillRect(...n);
}
function Yd() {
	let e = Kd(425), t = [];
	for (let n = 0; n < 36; n++) {
		let r = n < 2;
		t.push({
			x: r ? [.102, .879][n] : .128 + n * 24 / 36 + (e() - .5) * .22,
			type: r ? n : Math.floor(e() * 5),
			z: r ? [.98, .86][n] : .47 + e() * .68,
			seed: n * 137 + 24
		});
	}
	return t;
}
var Qd = /* @__PURE__ */ new Map();
function Z(e, t, n) {
	Qd.has(n) || Qd.set(n, new Path2D(n)), e.fillStyle = t, e.fill(Qd.get(n));
}
function $d(e, t, n, r, i) {
	e.save(), e.translate(t, n), e.scale(r, Math.abs(r)), e.rotate(i), Z(e, "#ecf1deaa", "M0 0 Q80 -49 224 -65 Q188 -64 166 -65 Q217 -101 307 -100 Q357 -138 425 -115 L501 -10 Q402 -44 293 -36 Q317 -31 341 -29 Q255 -35 0 0Z"), Z(e, "#fffdf1", "M0 0 Q132 -33 206 -34 Q221 -53 265 -59 Q235 -54 192 -37 Q266 -84 317 -81 C333 -134 424 -167 452 -101 L501 -17 Q427 -43 310 -42 Q387 -29 444 -6 Q334 -31 207 -27 Q153 -25 0 0"), Z(e, "#fffef2", "M97 2 Q135 -6 204 -7 Q168 1 97 2 M31 -26 Q69 -46 120 -53 Q65 -37 31 -26"), e.restore();
}
function ef(e, t, n, r, i) {
	e.save(), e.translate(t, n), e.scale(r, r);
	let a = new Path2D();
	for (let e = -6; e <= 6; e++) {
		let t = e * 24, n = (1 - Math.abs(e) / 7) * (.47 + .66 * i()), r = 24 + i() * 23, o = 9 + 44 * n;
		a.moveTo(t + r, -o * .43), a.ellipse(t, -o * .43, r, o, 0, 0, tl);
	}
	e.fillStyle = "#fffceb", e.fill(a), Z(e, "#e4ebdd", "M-173 2 Q-130 -8 -102 -5 Q-63 -28 15 -21 Q33 -42 73 -21 L91 -12 Q142 -15 172 3Z"), Z(e, "#fffef4", "M-241 3 Q-94 -4 -51 -2 Q-62 -5 -74 -7 Q-1 -8 17 -3 Q144 -7 222 4 Q113 4 -241 3"), e.restore();
}
function tf(e, t, n, r, i, a, o) {
	e.save(), e.translate(t, n), e.scale(r, r);
	let s = Kd(a), c = Md("#307678", "#103155", o), l = Md("#205f66", "#071e36", o), u = Md("#6fa39a", "#1f4868", o);
	function d(t, n, r) {
		Y(e, c, t - r * .24, n, t - r * .1, n - r * .45, t - r * .18, n - r * .43, t, n - r, t + r * .24, n - r * .38, t + r * .13, n - r * .48, t + r * .26, n);
	}
	function f(t, n, r, i) {
		X(e, "#efdfbb", t - r, n - r * .81, r * 2, r), X(e, l, t + r * .42, n - r * .81, r * .6, r * .88), X(e, c, t - r * .56, n - r * .55, r * .31, r * .48), Y(e, i, t - r * 1.2, n - r * .76, t - .5 * r, n - r * 1.47, t + .65 * r, n - r * 1.47, t + 1.3 * r, n - r * .76);
	}
	if (i === 1 || i === 3) {
		for (let e = 0; e < 26; e++) d(-104 + 8 * e, -10 - s() * 14, s() * 38 + 11);
		if (i === 1) {
			X(e, c, 14, -125, 2, 77), Y(e, "#f7e5c8", 3, -41, 8, -103, 22, -103, 27, -41);
			for (let t = 0; t < 3; t++) X(e, "#a84d30", 7 - t, -101 + 21 * t, 16 + t * 2, 10);
			Y(e, "#29586695", 12, -103, 22, -103, 27, -41, 16, -41), X(e, l, 4, -107, 22, 5), X(e, l, 8, -117, 14, 11), X(e, "#ffdc89", 10, -115, 10, 7), Y(e, l, 5, -116, 15, -124, 25, -116), f(-13, -37, 11, "#9e5238");
		} else for (let e = 0; e < 7; e++) f(-62 + e * 21, -19 - 12 * H(e * .5), 9 + s() * 7, e % 3 ? l : "#b7704c");
		Z(e, l, "M-173 0 L-155 -8 -131 -9 -124 -15 -96 -22 -68 -20 -48 -36 1 -41 25 -44 51 -36 67 -38 84 -24 118 -20 134 -11 169 -7 181 0Z"), Z(e, u, "M-62 -24 L-48 -36 25 -44 51 -36 14 -36 -29 -26 -4 -30 -41 -17Z M-140 -8 L-103 -22 -73 -19 -119 -13Z");
	} else if (i === 4) Z(e, c, "M-141 0L-105 -18 -92 -37 -74 -42 -60 -73 -10 -89 19 -70 43 -58 74 -15 106 -2 38 0 26 -32 6 -49 -18 -52 -43 -28 -36 0Z"), Z(e, l, "M-80 -2L-57 -41 -9 -60 7 -49 -18 -52 -43 -28 -36 0Z"), Z(e, u, "M-60 -73L-10 -89 19 -70 -12 -77 -55 -60Z");
	else {
		let t = i === 2 ? 102 : 61;
		for (let e = 0; e < 42; e++) {
			let n = e * 5 - 94;
			d(n, -Math.max(4, t * .57 * (1 - Math.abs(n) / 88)), 5 + s() * 28);
		}
		Z(e, c, "M-168 0 L-137 -9 -110 -12 -88 -27 -62 -28 -48 -35 -9 -45 18 -39 50 -35 70 -22 86 -21 92 -14 135 -9 161 0Z"), Z(e, l, "M-145 0 L-101 -10 -87 -20 -81 -13 -39 -21 -22 -30 -34 -13 -5 -25 19 -21 11 -10 36 -12 69 0Z"), Z(e, u, "M-9 -38 L14 -36 56 -28 32 -27 21 -29 7 -28Z M89 -13 L92 -14 135 -9 146 -4Z");
	}
	J(e, l, 11, -1, 154, 2.8);
	for (let t = 0; t < 7; t++) {
		let t = 330 * s() - 165;
		J(e, l, t, 1, 16 * s() + 3, 5 * s() + 1), J(e, "#ccf0d3", t, 3, 21 * s() + 8, .5 + s());
	}
	e.restore();
}
function nf(e, t, n, r, i, a, o) {
	let s = Kd(i * 58 + 21);
	for (let c = 0; c < i; c++) {
		let l = (q(c * 1.6 / i - r * (i === 9 ? .05 : .08) + .3, 1.6) - .3) * t, u = (.1 + s() * .19) * t, d = (12 + s() * 48) * a * (.24 + Math.abs(l / t - .39) * 1.58);
		e.save(), e.translate(l, n), e.scale(u / 100, d / 100), Z(e, o[0], "M-114 2 L-75 -20 -60 -21 -38 -51 -36 -48 -30 -65 -28 -60 -9 -93 -5 -91 2 -102 7 -91 10 -95 22 -71 28 -66 35 -53 48 -43 56 -29 68 -28 118 1Z"), Z(e, o[1], "M-76 0 L-36 -48 -9 -93 -19 -54 2 -102 7 -91 -14 -31 -11 -46 -27 -21 -23 -34Z"), e.restore();
	}
}
function rf(e, t, n, r) {
	e.save(), e.translate(t, n), e.scale(r, r), Z(e, "#367e81", "M-17 -5L15 -5 8 0H-13Z M-2 -6V-65H-1V-6Z"), Z(e, "#fffef1", "M-4 -7L-4 -61Q-29 -21 -21 -7Z M1 -56L20 -9H1Z"), Z(e, "#c6deda", "M1 -44L20 -9H12Z M-4 -61Q-17 -30 -15 -7H-21Q-29 -21 -4 -61Z"), Y(e, "#cc6146", -2, -66, -14, -63, -2, -61), J(e, "#fff6d9", -2, 1, 29, .97), e.restore();
}
var vm = {
	logbook: "<g stroke=\"#52291b\" stroke-linejoin=\"round\"><path fill=\"#ffc770\" d=\"M3 5Q3 3 6 3L19 1V19L6 22Q3 22 3 20Z\"/><path fill=\"#ffebbb\" d=\"M4 6L20 3V19L6 22Q3 22 4 20Z\"/><path fill=\"#a9472c\" d=\"M4 5L18 2V18L4 21Z\"/><path stroke=\"#ffcb66\" fill=\"none\" d=\"M6 5V20M8 6L17 4V16L8 18Z\"/><path fill=\"#fff5bb\" stroke=\"none\" d=\"M12 6L13 10L16 10L13 12L12 16L11 12L8 12L11 10Z\"/><path fill=\"#22bfae\" d=\"M14 19V24L16 22L18 23V18\"/></g>",
	bottle: "<path d=\"M9.6 1.6h4.8v2.7H9.6Z\" fill=\"#c98a4b\" stroke=\"#6b3d1c\" stroke-width=\".8\"/><path d=\"M10.2 4.3h3.6v3.6q4.6 1.7 4.6 6.7v5.6q0 1.6-1.6 1.6H7.2q-1.6 0-1.6-1.6v-5.6q0-5 4.6-6.7Z\" fill=\"#9fe3d9\" stroke=\"#0b4a5c\" stroke-width=\".9\"/><path d=\"M8.4 12.6h7.2v6.2H8.4Z\" fill=\"#fff1bc\" stroke=\"#a5401a\" stroke-width=\".6\"/><path d=\"M8.4 15.7h7.2\" stroke=\"#f15633\" stroke-width=\"1.1\"/><path d=\"M7.5 12.9q0-2.6 2.1-4\" stroke=\"#effffd\" stroke-width=\".9\"/>",
	tank: "<path d=\"M6.5 4.5h11l-.3 2.6Q21.8 9.5 21.4 14.6Q20.6 21 12 21.4Q3.4 21 2.6 14.6Q2.2 9.5 6.8 7.1Z\" fill=\"#c9f3f5\" stroke=\"#0b4a5c\" stroke-width=\".9\"/><path d=\"M3.1 11.2Q12 9.6 20.9 11.2Q21.6 14.8 20 17.6Q17 21 12 21Q7 21 4 17.6Q2.4 14.8 3.1 11.2Z\" fill=\"#26a4bb\" stroke=\"none\"/><path d=\"M4.4 18.3Q12 16.5 19.6 18.3Q17 20.9 12 21Q7 20.9 4.4 18.3Z\" fill=\"#ffd673\" stroke=\"none\"/><path d=\"M7.4 18.2Q6.5 15.6 7.9 13.4M8.6 18q1.1-2.5-.2-4.3\" stroke=\"#3fc77e\" stroke-width=\"1.2\"/><path d=\"M11 14.4q2.3-2.3 4.7 0-2.4 2.3-4.7 0Zm4.7 0 1.9-1.4v2.8Z\" fill=\"#ff8a3d\" stroke=\"#a5401a\" stroke-width=\".6\"/><circle cx=\"17.4\" cy=\"12.6\" r=\".7\" stroke=\"#e8fcff\" stroke-width=\".6\"/><path d=\"M5 12.6q.2 2.8 1.9 4.8\" stroke=\"#e8fcff\" stroke-width=\".9\" opacity=\".7\"/><ellipse cx=\"12\" cy=\"4.8\" rx=\"5.6\" ry=\"1.3\" fill=\"#e8fcff\" stroke=\"#0b4a5c\" stroke-width=\".9\"/>",
	atlas: "<g stroke-width=\".9\" stroke=\"#16384d\"><path d=\"M1 5L8 2L16 5L23 2V19L16 22L8 19L1 22Z\" fill=\"#ffdb85\"/><path d=\"M8 2L16 5V22L8 19Z\" fill=\"#d99a49\"/><path d=\"M2 6L7 4V18L2 20ZM17 6L22 4V18L17 20Z\" fill=\"#fff0b8\" stroke=\"none\"/><path d=\"M3 17Q4 11 9 14T16 9\" fill=\"none\" stroke=\"#135463\" stroke-dasharray=\"1.5 2\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"10\" r=\"5.8\" fill=\"#114666\" stroke=\"#ffcc70\"/><path d=\"M19.5 5.6L17 11L12.3 14.6L15 9Z\" fill=\"#fff6cb\" stroke=\"none\"/><path d=\"M19.5 5.6L17 11L15 9Z\" fill=\"#ff6944\" stroke=\"none\"/></g>",
	box: "<g stroke=\"#622d20\" stroke-width=\".7\" stroke-linejoin=\"round\"><path d=\"M2 10V7Q2 3 6 3H18Q22 3 22 7V10Z\" fill=\"#ffb541\"/><path fill=\"#cd5930\" d=\"M2 10H22V20L20 21H4L2 20Z\"/><path fill=\"#ffd962\" d=\"M5 3H8V21H5ZM16 3H19V21H16Z\"/><rect x=\"1\" y=\"9\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#ffde71\"/><path d=\"M8 10L12 7L16 10V14L12 17L8 14Z\" fill=\"#fff5a0\"/><path d=\"M10 12L12 9L14 12L12 15Z\" fill=\"#0ac1b3\"/></g>",
	outfit: "<g stroke=\"#673525\" stroke-width=\".9\"><path fill=\"#ef9b26\" d=\"m7 3 1.4-1q3.6 3 7.2 0L17 3l5.9 5-3 5-2.1-.7.7 8.8q-6.4 1.5-13 0l.7-8.8-2.1.7-3-5Z\"/><path d=\"M6 20l.8-12L12 6l5.2 2 .8 12Z\" fill=\"#ffcf4e\" stroke=\"none\"/><path d=\"m8.4 2-2 1.4c.3 3 3 5.5 5.6 6.6 2.6-1.1 5.3-3.6 5.6-6.6L15.6 2Q12 8.5 8.4 2Z\" fill=\"#fc613f\"/><path d=\"M12 10v10M3 7l2.9 4.4M21 7l-2.9 4.4M7 15h3v2H7zm7 0h3v2h-3z\" stroke=\"#b45d25\" fill=\"#fff097\"/></g>",
	lock: "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2.4\" stroke-width=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3m-4 5v2\" stroke-width=\"2\"/>",
	check: "<path d=\"m4 12 5 5L20 6\" stroke-width=\"3\"/>",
	refresh: "<path d=\"M4 10a8.25 8.25 0 0 1 14-4l2 2m0-5v5h-5M20 14a8.25 8.25 0 0 1-14 4l-2-2m0 5v-5h5\" stroke-width=\"2.3\"/>",
	podium: "<g stroke=\"#574229\" stroke-width=\".85\"><path fill=\"#9befee\" d=\"M2 13h7v8H2z\"/><path fill=\"#f49a5d\" d=\"M15 15h7v6h-7z\"/><path fill=\"#ffb831\" d=\"M8 10h8v11H8z\"/><path fill=\"#ffe5a0\" stroke=\"none\" d=\"M9 11h6v2H9z\"/><path fill=\"#ffdd63\" d=\"M12 .4l1.6 3.2 3.6.5-2.6 2.6.6 3.5L12 8.6l-3.2 1.6.6-3.5-2.6-2.6 3.6-.5Z\"/><path d=\"m11 15 1.4-1v4.5\" stroke-width=\"1.3\"/></g>",
	sun: "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"currentColor\"/><path d=\"M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20\"/>",
	moon: "<path d=\"M18 17A10 10 0 0 1 9 2a10 10 0 1 0 12 15Z\" fill=\"currentColor\"/><path d=\"M17 5v5m-2.5-2.5h5\"/>",
	squall: "<path d=\"M7 15H5a4 4 0 0 1 0-8 6 6 0 0 1 12 0 4 4 0 0 1 1 8h-1\" fill=\"currentColor\"/><path d=\"M12 12 9 17h4l-3 5 6-6h-4l2-4\" fill=\"currentColor\"/>",
	journal: "<g stroke=\"#673e22\" stroke-width=\".85\" stroke-linejoin=\"round\"><path d=\"m3 2 16 .6 2 2 .3 15.9-2 1.7L3 21Z\" fill=\"#573626\"/><path d=\"m3 17 17 .2V21l-16-.6Z\" fill=\"#fff1bc\"/><path d=\"M3 2h16l1 16.8-17-.4Z\" fill=\"#ea962e\"/><path d=\"M5 2h14v16H5Z\" fill=\"#ffd673\"/><path d=\"M6.5 3.4h11V17h-11Z\" fill=\"#128594\"/><path d=\"m6 2-3-.2Q1.4 1.9 2 19l3.8-.6Z\" fill=\"#c6712f\"/><path d=\"M2 5h3m-3 8h3\" stroke=\"#f7d074\" stroke-width=\"1.5\"/><path d=\"m12 18 3 .2.4 5-1.9-1.3-1.5 1.4Z\" fill=\"#f15633\"/></g><path d=\"M7.5 10q3-4.6 7-1l2-1.5V12l-2-1.4Q11 14.5 7.5 10\" fill=\"#fff0b2\" stroke=\"none\"/><circle cx=\"10\" cy=\"9.8\" r=\".6\" fill=\"#09354a\" stroke=\"none\"/><path d=\"M9.5 14q2.7 1.3 5-.5\" stroke=\"#85e5da\" stroke-width=\"1\"/>",
	cup: "<path d=\"M6 4H1.2Q1 12 9 12m9-8h4.8Q23 12 15 12\" stroke=\"#ffce50\" stroke-width=\"1.85\"/><path d=\"M5 2h14l-1 7Q17 13 13 14v3q1 2 4 2v2H7v-2q3 0 4-2v-3Q6 13 6 10Z\" fill=\"#ffb334\" stroke=\"#a55417\" stroke-width=\".85\"/><path d=\"M6 2Q6 11 12 14l2-1Q9 9 11 2\" fill=\"#fff19c\" stroke=\"none\"/><path d=\"M5 2h14M7 19h10\" stroke=\"#ffdb68\"/><path d=\"M12 4.2l1.1 2.3 2.6.3-2 1.8.5 2.5-2.2-1.2-2.3 1.2.5-2.5-1.8-1.8 2.6-.3Z\" fill=\"#fffbc2\" stroke=\"#e19223\" stroke-width=\".54\"/><path d=\"M6 20h12l1 3H5Z\" fill=\"#934b22\" stroke=\"#ffcb55\" stroke-width=\".85\"/>",
	plus: "<path d=\"M5 12h14M12 5v14\"/>",
	minus: "<path d=\"M5 12h14\"/>",
	book: "<path d=\"M12 6C9 4 5 4 2 5v14q6-2 10 .4Q16 17 22 19V5q-5-1.8-10 1v13.4\"/>",
	trophy: "<path d=\"M6 3h12v6a6 6 0 1 1-12 0zM12 15v5m-4 1h8M6 5H2q0 6 5 6m11-6h4q0 6-5 6\"/>",
	pin: "<path d=\"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"10\" r=\"3\" stroke=\"none\" fill=\"#a6d7d7\"/>",
	down: "<path d=\"m6 9 6 6 6-6\"/>",
	sound: "<path d=\"M3 9h4l5-4v14l-5-4H3Z\" fill=\"currentColor\"/><path d=\"M16 8.5a6 6 0 0 1 0 7m3-10.5a10 10 0 0 1 0 14\"/>",
	muted: "<path d=\"M2.5 9h4l5-4v14l-5-4h-4Z\" fill=\"currentColor\"/><path d=\"m16 10 5 5m0-5-5 5\"/>",
	pip: "<rect x=\"2.2\" y=\"4.5\" width=\"19.6\" height=\"15\" rx=\"2.5\"/><rect x=\"11\" y=\"11\" width=\"8\" height=\"6\" stroke=\"none\" rx=\"1.2\" fill=\"currentColor\"/>",
	full: "<path d=\"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5\"/>",
	small: "<path d=\"M4 9h5V4m6 0v5h5m0 6h-5v5M9 20v-5H4\"/>",
	settings: "<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" d=\"m9.7 1 4.6 0 .8 2.6 1.4.6 2.4-1.3 3.2 3.3-1.2 2.3.5 1.4 2.2.7v3.7l-2.5.8-.6 1.2 1.2 2.4-3.1 3.1-2.6-1.3-1.2.5-.8 2.3h-4l-.9-2.5-1.2-.5-2.4 1.2-3.2-3.2 1.3-2.5-.6-1.2-2.5-.8V9.9l2.6-.8.5-1.3-1.1-2.3 3.1-3.1L8 3.6l1.1-.4ZM12 7.45a4.55 4.55 0 1 0 .01 9.1A4.55 4.55 0 0 0 12 7.45Z\"/>",
	close: "<path d=\"m6 6 12 12M18 6 6 18\"/>",
	pause: "<path d=\"M8.5 6v12m7-12v12\" stroke-width=\"4.8\"/>",
	play: "<path fill=\"currentColor\" d=\"m7 5 12 7-12 7Z\"/>",
	lock: "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"11\" rx=\"2\" fill=\"currentColor\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
	wave: "<path d=\"M2 10q3 3 5 0t5 0 5 0 5 0M2 16q3 3 5 0t5 0 5 0 5 0\"/>",
	check: "<path d=\"m5 13 4 4L19 7\"/>"
};
var { sin: Gm, cos: Km, PI: qm, abs: Jm } = Math;
var Ym = qm * 2;
var Xm = 1e3;
var Zm = 560;
var Qm = 2;
var $m = "#ffdb8c";
var eh = "#fff1c3";
var th = "#092e48";
var nh = [
	[435, 142],
	[522, 120],
	[623, 99],
	[709, 139],
	[798, 159],
	[850, 213],
	[819, 278],
	[850, 340],
	[787, 393],
	[703, 388],
	[627, 426],
	[542, 459],
	[463, 425],
	[385, 409],
	[288, 435],
	[197, 413],
	[149, 359],
	[180, 303],
	[131, 252],
	[153, 190],
	[218, 165],
	[274, 114],
	[328, 101],
	[379, 130]
];
var mmAh = [[900, 290], [904, 239], [835, 198], [798, 149], [695, 132], [611, 100], [505, 110], [399, 99], [313, 130], [210, 148], [178, 199], [112, 239], [110, 290], [139, 337], [148, 389], [235, 420], [298, 463], [407, 465], [505, 487], [602, 464], [710, 461], [776, 420], [862, 389], [873, 337]];
function rh(e, t = !1) {
	let n = (e % 24 + 24) % 24, r = Math.floor(n), i = n - r, a = (e) => (t === 2 ? mmAh : t ? Mh : nh)[(r + e + 24) % 24];
	return a(0).map((e, t) => {
		let n = a(-1)[t], r = a(1)[t], o = a(2)[t];
		return e + .5 * i * (r - n + i * (2 * n - 5 * e + 4 * r - o + i * (3 * (e - r) + o - n)));
	});
}
var ih = [
	[
		404,
		65,
		.66
	],
	[
		478,
		78,
		.88
	],
	[
		558,
		58,
		.67
	],
	[
		577,
		184,
		.57
	],
	[
		633,
		207,
		.7
	],
	[
		679,
		195,
		.87
	],
	[
		761,
		91,
		.54
	],
	[
		828,
		87,
		1.06
	],
	[
		876,
		115,
		.53
	],
	[
		930,
		162,
		1.02
	],
	[
		922,
		241,
		.81
	],
	[
		767,
		244,
		.48
	],
	[
		673,
		325,
		.78
	],
	[
		731,
		313,
		.91
	],
	[
		781,
		339,
		.58
	],
	[
		635,
		363,
		.48
	],
	[
		699,
		493,
		.79
	],
	[
		618,
		508,
		1.02
	],
	[
		547,
		517,
		.47
	],
	[
		492,
		359,
		.39
	],
	[
		421,
		361,
		.79
	],
	[
		349,
		331,
		.79
	],
	[
		292,
		365,
		.94
	],
	[
		249,
		333,
		.47
	],
	[
		256,
		515,
		.75
	],
	[
		183,
		477,
		.73
	],
	[
		120,
		446,
		.45
	],
	[
		69,
		372,
		.85
	],
	[
		87,
		310,
		.66
	],
	[
		58,
		249,
		.82
	],
	[
		64,
		182,
		.68
	],
	[
		248,
		232,
		.61
	],
	[
		296,
		209,
		.65
	],
	[
		347,
		182,
		.58
	],
	[
		206,
		72,
		.8
	],
	[
		367,
		51,
		.43
	]
];
var ah = Yd().map((e, t) => {
	let [n, r, i] = ih[t];
	return {
		...e,
		x: n,
		y: r,
		s: i * (.84 + .18 * e.z),
		index: t
	};
});
var oh = (e, t, n, ...r) => {
	e.beginPath();
	for (let t = 0; t < r.length; t += 2) e.lineTo(r[t], r[t + 1]);
	e.strokeStyle = t, e.lineWidth = n, e.stroke();
};
function sh(e, t, n, r, i, a = 1) {
	e.beginPath(), e.arc(t, n, r, 0, Ym), e.lineWidth = a, e.strokeStyle = i, e.stroke();
}
function ch(e, t, n, r, i) {
	e.save(), e.translate(t, n), e.scale(r, r), i(), e.restore();
}
function lh(e) {
	let t = document.createElement("canvas");
	t.width = Xm, t.height = Zm;
	let n = t.getContext("2d"), r = n.createImageData(Xm, Zm), i = r.data, a = new Float32Array(Xm * Zm), o = Kd(312);
	for (let { x: e, y: t, s: n } of ah) {
		let r = 40 + 78 * n, i = r * .68;
		for (let n = Math.max(0, Math.floor(t - i)); n <= Math.min(Zm - 1, t + i); n++) {
			let o = ((n - t) / i) ** 2;
			for (let t = Math.max(0, Math.floor(e - r)); t <= Math.min(Xm - 1, e + r); t++) {
				let i = 1 - o - ((t - e) / r) ** 2;
				i > 0 && (a[n * Xm + t] += i * i);
			}
		}
	}
	let s = [
		[
			6,
			45,
			74
		],
		[
			7,
			71,
			98
		],
		[
			9,
			94,
			118
		],
		[
			11,
			125,
			143
		],
		[
			13,
			153,
			162
		],
		[
			21,
			181,
			181
		],
		[
			60,
			205,
			189
		],
		[
			122,
			228,
			200
		]
	], c = Array.from({ length: Xm }, (e, t) => [Gm(t * .037) * 4 + Gm(t * .213) * 1.4 + Gm(t * .94) * .6, Km(t * .066) * 1.7 + Gm(t * .134)]);
	for (let e = 0; e < Zm; e++) for (let t = 0; t < Xm; t++) {
		let n = (t + e * Xm) * 4, r = Math.min(Xm - 1, Math.max(0, Math.round(t + c[e][0] + c[t][1]))), l = Math.min(Zm - 1, Math.max(0, Math.round(e + c[t][0] + c[e][1]))), u = Gm(t * .014 + e * .023) + .57 * Km(e * .049 + Gm(t * .026)) + .25 * Gm(t * .046 - e * .09), d = 1.04 + .78 * Math.min(1, Math.min(t, Xm - t, e, Zm - e) / 68) + .26 * u + 4.15 * a[l * Xm + r] + .035 * (o() - .5), f = Math.max(0, Math.min(6.99, d)), p = Math.floor(f), m = f - p, h = (o() - .5) * 9 + (m < .035 && f > 2 ? 14 : 0);
		for (let e = 0; e < 3; e++) i[n + e] = s[p][e] + (s[p + 1][e] - s[p][e]) * (.14 + .68 * m) + h;
		i[n + 3] = 255;
	}
	n.putImageData(r, 0, 0), e.drawImage(t, 0, 0);
	for (let t = 20; t < Xm; t += 48) oh(e, "#d0ffff14", .8, t, 0, t, Zm);
	for (let t = 16; t < Zm; t += 48) oh(e, "#d0ffff14", .8, 0, t, Xm, t);
	for (let t = 20; t < Xm; t += 96) for (let n = 16; n < Zm; n += 96) oh(e, "#dafff637", 1, t - 2, n, t + 2, n), oh(e, "#dafff637", 1, t, n - 2, t, n + 2);
	for (let t = 0; t < 1400; t++) {
		let n = o() * Xm, r = o() * Zm;
		J(e, t % 4 ? "#bdf2e82b" : "#07315538", n, r, 1 + o() ** 3 * 7, .3 + o() * .55);
	}
	for (let t = 0; t < 46; t++) {
		let t = o() * Xm, n = o() * Zm;
		Jm(t - 500) < 163 && Jm(n - 273) < 72 || ch(e, t, n, .55 + o() * .65, () => {
			for (let t = 0; t < 2; t++) oh(e, "#b4f2e652", 1.4, -10 + t * 6, t * 4, -6 + t * 6, t * 4 - 2, -1 + t * 6, t * 4, 3 + t * 6, t * 4 - 2, 8 + t * 6, t * 4);
		});
	}
}
function uh(e, t, n, r) {
	ch(e, t, n, r, () => {
		Z(e, "#114c47", "M-1 2L-1-5H-10L-5-13H-8L-3-21H-5L0-33L5-21H3L8-13H5L10-5H1V2Z"), Z(e, "#398855", "M0-32L-5-21H-3L-8-13H-5L-10-5L1-8L-1-13L2-16L0-20L2-22Z"), Z(e, "#a9cf5e", "M0-33L-5-21L0-24L-1-19L-8-13L-4-20L-5-21Z");
	});
}
function dh(e, t, n, r, i) {
	ch(e, t, n, r, () => {
		Z(e, "#6d4634", "M-12 0V-14L-5-22H7L14-12V0Z"), X(e, "#bf8250", -10, -12, 22, 11), Z(e, "#fff0ba", "M-11 0V-12L-5-20L2-12V0Z"), X(e, "#563f39", -7, -8, 5, 8), X(e, "#583e38", 5, -9, 4, 5), X(e, "#ffce55", 5, -9, 3, 3), X(e, "#705648", 5, -25, 3, 8), Z(e, i ? "#bd3924" : "#204b62", "M-15-11L-6-23H8L17-11H1L-5-19L-11-11Z"), Z(e, i ? "#ff7941" : "#5e878b", "M-6-23H8L15-14H1Z"), oh(e, "#ffe396", 1.6, -14, -12, -6, -23, 8, -23);
	});
}
function fh(e, t, n, r) {
	ch(e, t, n, 1, () => {
		Z(e, "#173e4a", "M-11 1L-6-43H6L11 1Z"), Z(e, "#fff3cc", "M-9 0L-5-41H5L9 0Z"), Z(e, r, "M-6-36H6L7-28H-7ZM-8-19H8L9-10H-9Z"), Z(e, "#281e4870", "M1-42H5L10 0H1Z"), X(e, "#173e4a", -4, -7, 5, 8), X(e, "#173e4a", -2, -26, 3, 5), X(e, "#123744", -10, -44, 20, 4), X(e, "#11364c", -6, -54, 12, 10), X(e, "#ffdf68", -4, -52, 8, 7), X(e, "#fffcd1", -4, -52, 4, 7), Y(e, "#bf3324", -9, -54, 1, -62, 9, -54), Y(e, "#ff8d43", -9, -54, 1, -62, -1, -54), oh(e, "#5d3b27", 1.5, 0, -62, 0, -67);
		let t = e.createRadialGradient(0, -49, 1, 0, -49, 16);
		t.addColorStop(0, "#fff9adac"), t.addColorStop(1, "#ffce5000"), X(e, t, -16, -65, 32, 32);
	});
}
function ph(e, t) {
	e.save(), e.scale(t % 2 ? -1 : 1, .77 + .55 * Kd(t * 31)()), Z(e, "#214357", "M-43 3L-31-11L-24-28L-8-42L7-43L28-25L36-7L44 2L20 5L15-11L8-19L-3-20L-15-12L-17 3Z"), Z(e, "#47747c", "M-43 3L-31-13L-24-28L-8-42L7-43L28-25L19-23L9-29L-7-24L-22-8L-25 1Z"), Z(e, "#9db2a2", "M-36-6L-24-28L-8-42L0-41L-12-32L-17-20L-23-21Z"), Z(e, "#d9dbb5", "M-24-28L-8-42L7-43L15-36L5-39L-7-36Z"), Z(e, "#0f3747", "M-26 0L-18-18L-7-24L8-24L15-11L7-18L-4-19L-15-10L-17 3Z"), Z(e, "#75987d", "M10-28L24-26L35-9L26-16L23-13Z"), Z(e, "#b9d75f", "M-18-33L-8-43L5-45L13-40L-6-40Z"), oh(e, "#e9ffed", 1.5, -44, 3, -33, 4, -25, 3, -14, 5), oh(e, "#e9ffed", 1.5, 17, 5, 29, 6, 42, 3), uh(e, -24, -14, .42), uh(e, -18, -24, .36), e.restore();
}
function mh(e, { x: t, y: n, s: r, seed: i, type: a }) {
	let o = Kd(i);
	ch(e, t, n, r, () => {
		e.scale(.97 + .13 * o(), .92 + .12 * o());
		let t = new Path2D(), n = 3 + Math.floor(4 * o()), r = Ym * o();
		for (let e = 0; e < 54; e++) {
			let i = e * Ym / 54, a = 1 + .13 * Gm(n * i + r) + .056 * Km(9 * i + r) + .09 * o();
			t.lineTo(42 * Km(i) * a, 17 * Gm(i) * a);
		}
		t.closePath();
		for (let [n, r] of [
			[28, "#8aeacc33"],
			[14, "#bbffe45a"],
			[5, "#f7ffe3d2"]
		]) e.lineWidth = n, e.strokeStyle = r, e.stroke(t);
		e.fillStyle = "#e7a969", e.fill(t), e.translate(0, -3), e.fillStyle = "#ffe29c", e.fill(t), J(e, "#fff3b7", -8, -3, 31, 12), e.save(), e.scale(.84, .85), e.translate(-1, -5), e.fillStyle = "#73543c", e.fill(t), e.translate(0, -4), e.fillStyle = "#759d49", e.fill(t), e.translate(-4, -2), e.fillStyle = "#b4cd5f", e.fill(t), e.restore();
		for (let t = 0; t < 9; t++) {
			let n = Ym * o(), r = Km(n) * (46 + 11 * o()), i = Gm(n) * (22 + 6 * o());
			J(e, "#c8ffeaae", r, i, 5, 1.6), !(t % 2) && (Y(e, "#306269", r - 4, i, r - 2, i - 4, r + 2, i - 5, r + 5, i), Y(e, "#a8b5a1", r - 4, i, r - 2, i - 4, r + 2, i - 5, r, i - 2));
		}
		if (a === 4) Z(e, "#198894", "M-16 7L-14-22H12L21 8L27 13L18 19L5 20L-19 16Z"), Z(e, "#4bcbbb", "M-19 4Q0-3 21 2L28 14L10 21L-25 16Z"), Z(e, "#aaf2d7", "M-24 7L-8 4L-13 8L2 10L-20 11ZM9 5L23 5L26 11L19 9L22 7Z"), oh(e, "#fffae4", 1.6, -12, 15, -2, 14, 7, 15, 17, 14), oh(e, "#d8fff3", 1.4, -4, 8, 4, 7, 14, 8), ph(e, i);
		else {
			let t = a === 3, n = a === 1;
			for (let r = 0; r < 11; r++) {
				let i = r * 5.7 - 29;
				uh(e, i, -5 - 8 * o(), (.47 + .67 * o()) * (1 - Jm(i) / 57) * (t || n ? .75 : a === 2 ? 1.23 : 1));
			}
			if (n && (fh(e, 5, -3, i % 5 == 0 ? "#157d94" : "#f24d32"), dh(e, -15, -1, .76, !0)), t) {
				dh(e, -16, -5, .78, !1), dh(e, 14, -7, .93, !0), dh(e, -2, 1, 1, !0), oh(e, "#6b3e2e", 7, 8, 6, 13, 24, 23, 24), oh(e, "#d29755", 4, 7, 6, 12, 23, 23, 23);
				for (let t = 0; t < 4; t++) oh(e, "#583c32", 1.5, 5 + t * 1.5, 9 + t * 4, 12 + t * 1.5, 7 + t * 4);
			}
			if (uh(e, -24, 0, .52), uh(e, 25, -1, .65), !t && !n) for (let t = 0; t < 4; t++) uh(e, -17 + t * 10, 1, .6 + .35 * o());
		}
	});
}
function hh(e, t, n) {
	ch(e, t, n, 1, () => {
		let t = "#e6c381";
		sh(e, 0, 0, 42, t, 1.2), sh(e, 0, 0, 38, t, .7);
		for (let n = 0; n < 48; n++) e.rotate(Ym / 48), oh(e, t, n % 3 ? 1 : 1.6, 0, 40, 0, n % 3 ? 37 : 34);
		for (let t = 0; t < 8; t++) {
			let n = t % 2 ? 32 : 53, r = t % 2 ? 6 : 9;
			Y(e, "#073450", 0, -n - 3, r + 1, -r, 0, 2, -r - 1, -r), Y(e, eh, 0, -n, 0, 0, -r, -r), Y(e, t === 0 ? "#f15a39" : "#c19156", 0, -n, 0, 0, r, -r), e.rotate(qm / 4);
		}
		J(e, th, 0, 0, 9, 9), sh(e, 0, 0, 7, t, 2), J(e, eh, 0, 0, 3, 3), e.fillStyle = eh, e.font = "bold 15px Georgia,serif", e.textAlign = "center";
		for (let [t, n, r] of [
			[
				"N",
				0,
				-58
			],
			[
				"S",
				0,
				69
			],
			[
				"O",
				-65,
				5
			],
			[
				"L",
				65,
				5
			]
		]) e.fillText(t, n, r);
	});
}
function gh(e) {
	for (let t = 0; t < 24; t += 6) {
		for (let [n, r, i] of [[
			t,
			t + 4,
			!1
		], [
			t + 4,
			t + 6,
			!0
		]]) {
			let t = new Path2D();
			for (let e = 0; e < 96; e++) t.lineTo(...rh(n + (r - n) * e / 95));
			let a = (n, r, i = []) => {
				e.setLineDash(i), e.strokeStyle = n, e.lineWidth = r, e.stroke(t);
			};
			i ? (a("#82e2dc88", 13), a("#072746", 11), a("#13345c", 7), a("#7fdcf4", 4.6, [.1, 11])) : (a("#09294060", 6), a("#ffe6a4", 3.8, [8, 9])), e.setLineDash([]);
		}
		let n = t + 2.28, [r, i] = rh(n), [a, o] = rh(n + .02);
		ch(e, r, i, 1, () => {
			e.rotate(Math.atan2(o - i, a - r)), Y(e, "#11465a", -10, -10, 12, 0, -10, 10, -6, 0), Y(e, "#ffda78", -7, -7, 9, 0, -7, 7, -4, 0);
		});
	}
}
function _h(e) {
	for (let [t, n, r] of [
		[
			93,
			132,
			.72
		],
		[
			917,
			78,
			.74
		],
		[
			503,
			507,
			.63
		],
		[
			742,
			185,
			.53
		],
		[
			346,
			251,
			.5
		],
		[
			922,
			341,
			.95
		],
		[
			212,
			282,
			.51
		],
		[
			313,
			483,
			.62
		]
	]) ch(e, t, n, r, () => {
		oh(e, "#bdfffbc2", 2, -19, 4, -3, 5, 18, 4), oh(e, "#8cfaf1a6", 1.6, -6, 8, 11, 9), Y(e, "#672f2e", -14, -3, 13, -3, 7, 3, -9, 3), oh(e, "#ffe76c", 2, -14, -3, 12, -3), oh(e, "#754940", 1.7, -1, -5, -1, -32), Z(e, "#fff6cb", "M-3-29L-3-6L-15-6Q-14-19-3-29"), Y(e, "#dfcc94", 1, -22, 13, -6, 1, -6), Y(e, "#ff7441", 0, -33, 9, -30, 0, -28);
	});
	for (let [t, n, r] of [
		[
			384,
			487,
			.84
		],
		[
			892,
			208,
			.32
		],
		[
			129,
			117,
			.5
		]
	]) ch(e, t, n, r, () => {
		e.rotate(.18), Z(e, "#062742a8", "M-44-4Q-36-16-7-11L-13-19Q0-18 10-9Q24-5 32-2L44-11L42 0L45 10L30 3Q18 4 9 7Q-7 18-15 16L-10 9Q-40 10-44-4"), Z(e, "#428d9d", "M-42-4Q-35-11-19-10Q-32-8-42-4"), J(e, "#9fd6ce", -33, -5, 1.6, 1);
		for (let t = 0; t < 6; t++) sh(e, -38 + Gm(t * 3) * 13, -11 - t * 4, 1 + t % 3, "#bffdf68c");
	});
	for (let [t, n, r] of [
		[
			110,
			72,
			.76
		],
		[
			730,
			71,
			.68
		],
		[
			473,
			210,
			.69
		],
		[
			815,
			498,
			.57
		],
		[
			771,
			489,
			.56
		],
		[
			552,
			339,
			.5
		]
	]) ch(e, t, n, r, () => {
		for (let t = 0; t < 3; t++) ch(e, t * 21, t === 1 ? -16 : 4, t === 1 ? 1 : .72, () => {
			Z(e, "#f7f6cd", "M-14-7 Q-5-7 0-2 Q8-8 16-6 Q6-4 0 3Q-4-3-14-7");
		});
	});
	for (let [t, n, r] of [
		[
			601,
			279,
			.31
		],
		[
			228,
			300,
			-.2
		],
		[
			793,
			456,
			.12
		],
		[
			386,
			193,
			-.6
		],
		[
			459,
			514,
			.57
		],
		[
			726,
			217,
			.25
		],
		[
			115,
			397,
			.33
		]
	]) ch(e, t, n, 1, () => {
		e.rotate(r);
		for (let t = 0; t < 9; t++) {
			let n = t * 4, r = 11 * Gm(t * 4.17) + t % 2 * 5;
			J(e, "#072c45a3", n, r, 4.6, 1.7), Y(e, "#072c45a3", n + 3, r, n + 7, r - 2.1, n + 7, r + 2.1);
		}
	});
}
var vh;
function yh(e) {
	e.lineJoin = "round", e.lineCap = "round", lh(e);
	for (let t of [
		0,
		.22,
		.49,
		.74,
		.93,
		1.22,
		1.48,
		1.72,
		2.01,
		2.29,
		2.59,
		2.92
	]) oh(e, "#f1dfab20", .8, 908 - 1150 * Km(t), 467 - 1150 * Gm(t), 908 + 1150 * Km(t), 467 + 1150 * Gm(t));
	_h(e);
	for (let t of [...ah].sort((e, t) => e.y - t.y)) mh(e, t);
	gh(e), hh(e, 908, 467);
	for (let t = 0; t < 4; t++) e.save(), e.translate(t % 2 ? Xm : 0, t > 1 ? Zm : 0), e.scale(t % 2 ? -1 : 1, t > 1 ? -1 : 1), oh(e, "#f7db9eb0", 1.5, 65, 13, 26, 13, 13, 26, 13, 66), Y(e, $m, 12, 12, 23, 12, 12, 23), e.restore();
}
function bh() {
	if (!vh) {
		vh = document.createElement("canvas"), vh.width = Xm * Qm, vh.height = Zm * Qm;
		let e = vh.getContext("2d");
		e.scale(Qm, Qm), yh(e);
	}
	return vh;
}
var xh = "<svg viewBox=\"0 0 60 60\" aria-hidden=\"true\">\n <circle cx=\"30\" cy=\"30\" r=\"28\" fill=\"#08263c\" stroke=\"#ffde8c\" stroke-width=\"3\"/>\n <circle cx=\"30\" cy=\"30\" r=\"23\" fill=\"#146076\" stroke=\"#86c7ba\" stroke-width=\"1\"/>\n <path d=\"M12 36q12 5 36-4l-8 10H19Z\" fill=\"#fa5235\" stroke=\"#5b2b23\" stroke-width=\"1.5\"/>\n <path d=\"M12 34q18 5 36-4\" stroke=\"#fff3c1\" stroke-width=\"3\" fill=\"none\"/>\n <path d=\"M18 33V22h13l4 11Z\" fill=\"#ffebb1\"/><path d=\"M21 26h4v5h-4zm6 0h3l2 5h-5Z\" fill=\"#17405b\"/>\n <path d=\"M16 22h17\" stroke=\"#ff8b39\" stroke-width=\"3\"/>\n <path d=\"M26 20V11\" stroke=\"#ffdc87\" stroke-width=\"2\"/>\n <path d=\"M27 11l11 3-11 4Z\" fill=\"#ff6341\"/>\n <path d=\"M14 43q4-4 8 0t8 0 8 0 8 0\" fill=\"none\" stroke=\"#a6ffec\" stroke-width=\"2.7\"/>\n</svg>";
var Th = "<svg viewBox=\"0 0 60 60\" aria-hidden=\"true\">\n <path fill=\"#c6a1ff\" d=\"M17 30C9 2 51 2 43 30Q39 39 47 36Q54 32 49 28Q57 29 54 38Q50 44 42 41Q44 48 50 46Q43 56 36 43Q34 48 39 53Q30 52 30 41Q30 52 21 53Q26 48 24 43Q17 56 10 46Q16 48 18 41Q10 44 6 38Q3 29 11 28Q6 32 13 36Q21 39 17 30Z\"/>\n <path d=\"M18 23l11 5q-8 10-11-5m24 0L31 28q8 10 11-5\" fill=\"#38153b\"/>\n <path d=\"M21 26l6 3q-5 5-6-3m18 0l-6 3q5 5 6-3\" fill=\"#ff7d48\"/>\n <path d=\"M21 19q2-6 10-6\" stroke=\"#ffe9ff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n</svg>";
var Mh = [
	[411, 117],
	[486, 72],
	[603, 106],
	[713, 84],
	[812, 128],
	[865, 191],
	[764, 249],
	[823, 316],
	[906, 383],
	[801, 465],
	[670, 438],
	[577, 371],
	[488, 407],
	[399, 475],
	[273, 451],
	[219, 390],
	[303, 336],
	[247, 279],
	[110, 295],
	[95, 205],
	[190, 150],
	[251, 202],
	[322, 179],
	[317, 93]
];
function Ug(e, t, n, r, i, a, o, s) {
	let c = il(-1.246, (t.cooler === 1 ? 1.975 : t.cooler ? 1.774 : 1.649) + .164, t.cooler === 1 ? .071 : .215), l = al(e);
	l.name = "coffee-mug", fl(l, 15283483, 0, 0, 0, .19, .159, .313, 18), fl(l, 16774612, 0, -.121, 0, .166, .164, .045), ml(l, 16776419, 0, .154, 0, .185, .021).rotation.x = V / 2, fl(l, 4399379, 0, .157, 0, .165, .165, .008), G(l, 12216874, -.072, .163, .054, .061, .006, .021), ml(l, 16772540, .198, .008, 0, .103, .032), yl(l);
	let u = il(), d = il(), f = il(.68, .608, .38), mmW = il(), mmOff = il();
	s.cupFix = (x) => {
		let k = s.mmLift || 0;
		if (k < .001 || !x.hand || !(x.coffee > .001)) return;
		n.updateWorldMatrix(!0, !1), n.localToWorld(mmW.copy(x.hand)), e.worldToLocal(mmW);
		mmOff.set(.274, .006, 0).applyQuaternion(l.quaternion), mmW.sub(mmOff);
		l.position.lerp(mmW, Math.min(1, k * 1.6)), l.updateWorldMatrix(!0, !1), l.localToWorld(s.coffee.set(0, .159, 0));
	};
	return s.coffee = il(), (t, p) => {
		let m = t?.coffeeAge ?? -1;
		if (l.position.copy(c), l.rotation.set(0, 0, 0), p.coffee = 0, s.steam = 0, m < 0 || m >= 10 || t.phase !== "wait") return;
		let h = (1 - W((t.weather.storm - .2) * 2)) * (1 - (t.legend?.strength || 0)) * (1 - W(t.weather.apparition * 3)), g = Math.min(m, 10 - m, h * 3.4), _ = W(g / 1.23), v = W((g - 1.42) / 1.64), y = Uu(g, 0, 2.92, 1.12, 1.49), b = (Uu(m, 3, 4.75, .7, .61) + Uu(m, 5.05, 6.94, .65, .8)) * W((g - 3) / .4), x = W(g / .78), S = H(V * v);
		r.rotation.y = rl(r.rotation.y, .79 - 1.92 * y, x), r.rotation.x = rl(r.rotation.x, .24 + .19 * y - .42 * b, x), r.rotation.z += .12 * y - .066 * b, i.rotation.z += .29 * y + .055 * b, o.rotation.z -= .126 * x, a.scale.y *= 1 - .91 * b, e.worldToLocal(r.localToWorld(d.set(0, -.256, .779))), l.rotation.set(-.28 * b, -2.23 * v, .44 * b, "ZXY"), l.position.lerp(d, v), l.position.x += v * (.27 - .132 * b), l.position.y += .366 * S - v * (.382 - .264 * b), l.position.z += .587 * S + v * (.18 - .083 * b), n.worldToLocal(l.localToWorld(u.set(.274, .006, 0))), u.lerpVectors(f, u, _), u.z += .412 * H(V * _), p.coffee = _, p.grip = u, p.turn = y, s.steam = x * (1 - .85 * b), s.mist *= 1 - x, l.localToWorld(s.coffee.set(0, .159, 0)), s.mmLift = v;
	};
}
var i_ = 1057590;
var a_ = 1515821;
var o_ = 1066599;
var s_ = 16773837;
var c_ = 11161636;
var l_ = 15308108;
var u_ = 16759105;
var d_ = 15417121;
var f_ = 1540003;
var p_ = [
	16012333,
	1083269,
	1586520,
	16036140
];
var m_ = [
	[-3.65, 0],
	[-3.65, .93],
	[-3.4, 1.25],
	[-2.94, 1.37],
	[-2, 1.43],
	[.85, 1.45],
	[2.22, 1.32],
	[2.94, 1.06],
	[3.55, .62],
	[3.86, 0]
];
m_.push(...m_.slice(1, -1).reverse().map(([e, t]) => [e, -t]));
function h_(e, t, n) {
	let [r, i, a, o, s] = n, c = p_[t.roof || 0], l = m_.length;
	function u(t, n, r, i, a) {
		let o = (e, t) => m_.map(([n, r]) => [
			n * t,
			e + Math.max(0, n - 2.3) ** 2 * .079,
			r * t
		]), s = [];
		for (let e = 0; e < l; e++) {
			let t = (e + 1) % l;
			s.push([
				e,
				e + l,
				t
			], [
				t,
				e + l,
				t + l
			]);
		}
		gl(e, a, [...o(t, n), ...o(r, i)], s);
	}
	u(-.28, .79, .28, .92, s), u(.28, .92, .88, .99, r), u(.88, .99, 1, 1, a), u(1, 1, 1.09, 1.014, i_), u(1.09, 1.014, 1.16, 1.014, i), u(1.16, 1.014, 1.18, .955, l_), u(1.18, .955, .975, .94, c_), u(.975, .94, .975, 0, l_);
	for (let t = 0; t < 10; t++) K(e, c_, -.17, .982, -1.13 + .25 * t, 5.99, .012, .018);
	K(e, i_, -2.92, 1.14, .28, 1.44, .34, 1.56, .08), K(e, u_, -2.92, 1.33, .28, 1.46, .1, 1.58, .035), K(e, c_, -2.92, 1.392, .28, 1.38, .045, 1.47);
	for (let t = -2; t <= 2; t++) K(e, l_, -2.92 + t * .263, 1.424, .28, .25, .031, 1.42);
	for (let t of [-3.05, 1.32]) {
		let n = t < 0 ? 1.38 : 1.46;
		hl(e, s_, [
			[
				t - .2,
				1.18,
				n - .11
			],
			[
				t,
				.99,
				n + .09
			],
			[
				t + .2,
				1.18,
				n - .11
			]
		], .039, 6), ml(e, a_, t, .741, n + .045, .336, .129), ml(e, 3490383, t, .741, n + .156, .33, .023);
	}
	ml(e, s_, -1.02, .825, 1.51, .378, .118);
	for (let t = 0; t < 4; t++) ml(e, d_, -1.02, .825, 1.51, .378, .122, .63, 8).rotation.z = t * V / 2 + .45;
	for (let t of [
		-2.17,
		-1.98,
		-.15,
		.05,
		.25,
		1.96,
		2.13
	]) G(e, u_, t, .718, 1.42, .046, .046, .036, 8);
	let d = al(e, 2.73, .765, 1.16);
	if (d.rotation.y = .42, !t.port) ml(d, s_, 0, .2, 0, .073, .026), pl(d, s_, [
		0,
		.13,
		0
	], [
		0,
		-.18,
		0
	], .032), hl(d, s_, [
		[
			-.19,
			-.04,
			0
		],
		[
			0,
			-.17,
			0
		],
		[
			.19,
			-.04,
			0
		]
	], .03, 6), K(d, s_, 0, .07, 0, .28, .056, .05);
	else for (let e of t.port === 2 ? [-.2, .2] : [0]) {
		let n = al(d, e, 0, .032);
		n.scale.x = t.port === 3 ? 1.6 : 1;
		let r = t.port === 2 ? .15 : .208;
		ml(n, u_, 0, 0, 0, r, .042), G(n, o_, 0, 0, 0, r, r, .046), G(n, 7657706, -.044, .064, .049, .071, .032, .019).rotation.z = .45;
	}
	K(e, o_, -.865, 2.37, -1.01, 2.79, 2.78, .16, .05), K(e, i_, -.86, 1.016, -.21, 2.72, .063, 1.58);
	for (let t of [-2.19, .48]) {
		K(e, s_, t, 2.36, -.23, .15, 2.76, 1.69, .07), K(e, o_, t + .071, 2.933, -.26, .1, .93, 1.46, .05);
		for (let n of [-.57, .076]) K(e, f_, t + .123, 2.96, n, .03, .76, .56);
	}
	K(e, s_, -1.626, 2.35, .545, 1.33, 2.73, .14, .056), K(e, s_, -.849, 3.614, .56, 2.8, .261, .16, .06);
	for (let t of [-.98, .495]) K(e, c_, t, 2.249, .638, .078, 2.488, .117, .03);
	K(e, u_, -.235, 1.042, .62, 1.53, .098, .22, .032), K(e, i_, -1.665, 2.924, .647, .96, .918, .11, .084), K(e, f_, -1.665, 2.93, .718, .825, .74, .042, .02);
	for (let t = 0; t < 2; t++) K(e, 7986667, -1.88 + t * .22, 3.04, .747, .066 + t * .065, .48, .012).rotation.z = -.39;
	K(e, l_, -1.667, 2.428, .664, 1.02, .091, .23, .038);
	for (let t = 0; t < 4; t++) K(e, o_, -1.66, 1.56 + t * .136, .657, .72, .062, .063, .022);
	for (let t = 0; t < 11; t++) K(e, t % 2 ? 9717027 : 8469540, -2.055 + t * .247, 2.37, -.91, .237, 2.62, .058), K(e, t % 2 ? l_ : c_, -2.055 + t * .247, 1.064, -.18, .242, .03, 1.51);
	for (let t of [
		1.2,
		1.78,
		3.29
	]) K(e, c_, -.86, t, -.85, 2.65, .084, .09);
	K(e, 5514268, -.235, 1.364, -.586, 1.36, .565, .48, .036);
	for (let t of [-.56, .09]) K(e, c_, t, 1.36, -.335, .594, .46, .046, .035), G(e, u_, t, 1.486, -.291, .047);
	K(e, l_, -.235, 1.682, -.558, 1.39, .094, .62, .025), ml(e, i_, -.278, 2.715, -.77, .393, .09), ml(e, u_, -.278, 2.715, -.677, .398, .049), G(e, 2133675, -.278, 2.715, -.731, .368, .368, .024), G(e, 8643042, -.278, 2.828, -.692, .326, .21, .019), G(e, s_, -.395, 2.927, -.663, .123, .042, .022).rotation.z = .59, pl(e, i_, [
		.104,
		1.72,
		-.397
	], [
		.104,
		2.035,
		-.393
	], .061);
	for (let t = 0; t < 4; t++) {
		let n = .298 * U(t * V / 4), r = .298 * H(t * V / 4);
		pl(e, l_, [
			.104 - n,
			2.033 - r,
			-.283
		], [
			.104 + n,
			2.033 + r,
			-.283
		], .029);
	}
	ml(e, 5645335, .104, 2.033, -.285, .218, .051), ml(e, u_, .104, 2.033, -.236, .218, .019), G(e, u_, .104, 2.033, -.235, .069), fl(e, d_, -.703, 1.849, -.447, .124, .105, .231), ml(e, s_, -.703, 1.965, -.447, .121, .015).rotation.x = V / 2, ml(e, s_, -.559, 1.863, -.447, .059, .017), G(e, o_, -.289, 1.781, -.427, .192, .071, .144);
	for (let t = 0; t < 3; t++) G(e, [
		d_,
		16757271,
		9162037
	][t], -.393 + t * .102, 1.855 + t % 2 * .066, -.427, .082);
	pl(e, i_, [
		-.765,
		3.58,
		.091
	], [
		-.765,
		3.217,
		.091
	], .019), G(e, 16773017, -.765, 3.106, .091, .103, .153, .104), fl(e, u_, -.765, 3.241, .091, .074, .165, .115), fl(e, u_, -.765, 2.97, .091, .099, .071, .054), K(e, i_, -.856, 3.717, -.13, 3.17, .172, 2.27, .072), K(e, c, -.856, 3.865, -.13, 3.23, .222, 2.36, .107), K(e, u_, -.856, 3.988, -.13, 3.09, .052, 2.2, .02), fl(e, i_, -1.875, 4.37, -.61, .198, .24, .764, 14), fl(e, c, -1.875, 4.49, -.61, .204, .22, .194, 14), fl(e, i_, -1.875, 4.79, -.61, .259, .24, .102, 14), fl(e, u_, .402, 4.14, -.64, .11, .16, .28), G(e, 16773039, .402, 4.3, -.64, .122, .162, .122), pl(e, i_, [
		-2.33,
		3.83,
		.3
	], [
		-2.46,
		5.19,
		.3
	], .039), G(e, u_, -2.46, 5.19, .3, .072);
	for (let t of [-1, 1]) {
		let n = [
			[
				2.66,
				1.65,
				t * 1.08
			],
			[
				3.3,
				1.7,
				t * .74
			],
			[
				3.68,
				1.79,
				0
			]
		];
		hl(e, s_, n, .042, 8);
		for (let [t, r, i] of n) pl(e, i_, [
			t,
			1.15,
			i
		], [
			t,
			r,
			i
		], .031);
	}
	K(e, c_, 3.003, 1.3, 0, .83, .14, 1.5, .054);
	let f = t.bench || 0, p = [
		l_,
		1090457,
		14168882,
		3225955
	][f];
	if (fl(e, o_, 1.38, 1.19, 0, .143, .21, .415), fl(e, u_, 1.38, 1.036, 0, .335, .34, .085), K(e, i_, 1.38, 1.352, 0, .786, .13, .889, .053), f) {
		K(e, s_, 1.38, 1.408, 0, .81, .076, .91, .038), K(e, p, 1.38, 1.486, 0, .804, .143, .907, .068), K(e, p, 1, 1.747, 0, .156, .656, .892, .077).rotation.z = .14;
		for (let t of [-.33, .33]) G(e, u_, .915, 1.796, t, .037);
	} else for (let t = -1; t <= 1; t++) K(e, l_, 1.38 + t * .253, 1.45, 0, .238, .125, .869, .03);
	fl(e, u_, 1.79, 1.016, -.48, .18, .186, .074), pl(e, o_, [
		1.79,
		1.022,
		-.48
	], [
		1.924,
		1.506,
		-.48
	], .109), pl(e, u_, [
		1.912,
		1.46,
		-.48
	], [
		1.924,
		1.51,
		-.48
	], .12), K(e, u_, 2.175, 1.008, .672, .87, .074, .908, .036), K(e, i_, 2.175, 1.05, .672, .801, .036, .826);
}
function g_(e, t) {
	let n = al(e, -.25, 1.064, .794);
	n.name = "cabin-door", K(n, c_, 0, 1.22, 0, 1.401, 2.44, .102, .05);
	for (let e = -2; e <= 2; e++) K(n, l_, e * .258, 1.21, .063, .247, 2.31, .041);
	ml(n, u_, 0, 1.73, .112, .441, .057), G(n, o_, 0, 1.73, .115, .393, .393, .061), G(n, f_, 0, 1.79, .14, .332, .313, .056), G(n, 12188671, -.129, 1.908, .203, .142, .059, .024).rotation.z = .52, K(n, u_, .48, .916, .128, .073, .323, .116, .035);
	for (let e of [.18, 2.28]) K(n, i_, 0, e, .101, 1.36, .049, .05);
	yl(n);
	let r = al(e, 2.175, 1.075, .254);
	r.name = "hold-hatch", K(r, c_, 0, 0, .408, .797, .065, .81, .027);
	for (let e of [
		-.25,
		0,
		.25
	]) K(r, l_, e, .04, .413, .233, .025, .769);
	return K(r, i_, 0, .083, .69, .229, .068, .054), yl(r), {
		door: n,
		lid: r
	};
}
function __(e, t) {
	let n = [
		1659749,
		4356293,
		14461035,
		10310522
	][t.pants || 0], r = [-1, 1].map((t) => {
		let r = al(e, 0, .17, .225 * t);
		pl(r, n, [
			0,
			0,
			0
		], [
			.492,
			0,
			0
		], .191, .15), G(r, n, .488, 0, 0, .16), yl(r);
		let i = al(r, .488, 0, 0);
		return pl(i, n, [
			0,
			0,
			0
		], [
			.083,
			-.367,
			0
		], .146, .13), (i.mmA = al(null, .083, -.367, 0)), K(i.mmA, 7549471, .077, .047, 0, .396, .242, .306, .082), K(i.mmA, i_, .08, -.069, 0, .42, .09, .324, .036), yl(i), yl(i.mmA), i.add(i.mmA), {
			ankle: i.mmA,
			hip: r,
			knee: i,
			side: t
		};
	});
	return (e, t, c) => {
		for (let { hip: n, knee: i, side: a, ankle: o } of r) {
			let m = c?.legs.find((e) => e.sd === a);
			m ? (n.rotation.z = -1.47 * e + m.da, i.rotation.z = 1.395 * e + m.db, o.rotation.z = -(m.da + m.db)) : (n.rotation.z = -1.47 * e + a * t * .46, i.rotation.z = 1.395 * e - .44 * Math.max(0, a * t), o.rotation.z = 0);
		}
	};
}
var mmWalkT = null;
function mmWalk(E, A, D) {
	if (!mmWalkT) {
		let T = [0], px = 0, pz = 0;
		for (let q = 0; q <= 96; q++) {
			let e = q / 96, x = 1.38 - 1.63 * W((e - .24) / .49), z = .014 + 1.1 * W((e - .14) / .24) - 1.55 * W((e - .69) / .26);
			q && T.push(T[q - 1] + Math.hypot(x - px, z - pz)), px = x, pz = z;
		}
		mmWalkT = T;
	}
	let T = mmWalkT, L = T[96], f = nl(E) * 96, q = Math.min(95, Math.floor(f)), s = T[q] + (T[q + 1] - T[q]) * (f - q), n = Math.max(1, Math.round(L / 1.3)), amp = Math.min(.55, L / n / 4 / .79), ph = (A ? -1 : 1) * n * s / L, env = nl(D * 1.6) * W(s / .35) * W((L - s) / .35);
	let leg = (sd) => {
		let u = ((ph + (sd > 0 ? 0 : .5)) % 1 + 1) % 1;
		if (u < .5) return [amp * (1 - 4 * u), 0];
		u = (u - .5) * 2;
		return [amp * (((-8 * u + 12) * u - 2) * u - 1), Math.sin(V * u) ** 2];
	};
	let c0 = -.075 * D, foot = (da, db) => {
		let a = -1.47 * D + da, c = a + 1.395 * D + db;
		return .17 + .488 * Math.sin(a) + .083 * Math.sin(c) - .367 * Math.cos(c) + .08 * Math.sin(c0) - .069 * Math.cos(c0) - .045;
	}, legs = [-1, 1].map((sd) => {
		let [o, l] = leg(sd);
		return { sd, da: Math.asin(env * o) + .25 * env * l, db: -1.1 * env * l };
	});
	return { legs, j: env * leg(1)[0] / amp, g: .813 * (foot(0, 0) - Math.min(...legs.map((e) => foot(e.da, e.db)))) };
}
function v_(e, t, n, r, i, a) {
	let { man: o, head: s, eyes: c, pole: l, expression: u, joint: d } = n, { door: f, lid: p } = a;
	o.name = "farol-sailor";
	let m = al(r), h = al(r);
	m.name = "galley-coffee", h.name = "galley-apple", fl(m, d_, 0, 0, 0, .173, .14, .296), ml(m, s_, 0, .15, 0, .168, .014).rotation.x = V / 2, fl(m, 4199175, 0, .15, 0, .145, .145, .008), ml(m, s_, .189, .006, 0, .097, .022), yl(m), G(h, 14362910, -.053, 0, 0, .15, .186, .176), G(h, d_, .06, .01, 0, .144, .18, .17), pl(h, c_, [
		0,
		.125,
		0
	], [
		.014,
		.25,
		0
	], .023), G(h, 8239139, .073, .237, 0, .114, .048, .042).rotation.z = .54, G(h, s_, .09, .091, .117, .037), yl(h), u.coffee = il();
	let g = il(), _ = il(), v = il(1.99, 1.73, -.48), y = il(.69, .608, .38), b = l.quaternion.clone().setFromAxisAngle(il(0, 0, 1), 1.29), mmOff = il(), mmR = null;
	n.cupFix = (x) => {
		let e = n.mmCup;
		if (!e || !x.hand || !(x.coffee > .001)) return;
		mmOff.set(n.mmCupW ? .07 : .262, n.mmCupW ? 0 : .006, n.mmCupW ? .1 : 0).multiplyScalar(e.scale.x).applyEuler(e.rotation);
		e.position.copy(x.hand).sub(mmOff);
		e.updateWorldMatrix(!0, !1), e.localToWorld(u.coffee.set(0, .15, 0));
	};
	return o.scale.setScalar(.813), (t, n, a, x) => {
		let mmQ = t?.chalana ? mmChPre(t, a, mmR = mmChRig(mmR, { boat: e, man: o, head: s, eyes: c, ex: u, joint: d, door: f, legs: i, arms: r, apple: h })) : void 0, S = t?.coffeeAge ?? -1, C = a === "wait" && S >= 0 && S < 10 && !t.sharkLine, w = C && t.dropPhase > 2.6, T = a === "hold" && t?.depart ? Math.max(0, (x - .21) / .79) : a === "travel" ? 1 : a === "cast" && t?.landing < 0 ? Math.min(1, -t.landing / 2.85) : 0, E = mmQ ?? (C ? Math.min(1, S / 2.86, Math.max(0, (6.1 - S) / 2.86)) : T), D = W((E - .07) / .22), O = W((E - .24) / .49), k = W((E - .69) / .26), A = a === "cast" || C && S > 3, j = (A ? -1 : 1) * H(4 * V * O + 2 * V * k) * H(V * W((E - .17) / .76)), M = W((E - .14) / .24), N = W((E - .125) / .245) * (1 - W((E - .916) / .084)), mmW = mmWalk(E, A, D);
		j = mmW.j;
		f.mmHinge ? f.mmHinge(N) : f.position.x = -.25 - 1.433 * N;
		let P = a === "reel" && !t?.miss ? W((x - .32) * 4.8) * (1 - W((x - .938) * 16)) : 0;
		p.rotation.x = -1.55 * P, o.position.set(1.38 - 1.63 * O, 1.502 + .185 * D + mmW.g - .047 * k, .014 + 1.1 * M - 1.55 * k);
		let F = W((E - .56) / .185);
		o.rotation.y = -(A ? 0 : V * W((E - .14) / .26)) - V / 2 * F + (A ? V / 2 * H(V * W((E - .13) / .3)) : 0), o.rotation.z = o.rotation.z * (1 - D) - .079 * D + .048 * j, s.rotation.y = rl(s.rotation.y, 1.51, M), s.rotation.x += .25 * k, i(D, j, mmW), o.visible = E < .942, u.inside = !o.visible, E > .04 && (u.sleep = u.surprise = u.mist = 0);
		let ee = W(E / .145);
		l.position.set(.697, .62, .312), l.scale.setScalar(1), l.rotation.y = -.188, l.rotation.x = 0, ee && (e.attach(l), l.position.lerp(v, ee), l.quaternion.slerp(b, ee));
		let te = C && S > 2.98 && S < 9.84, ne = te ? W((S - 6.21) / .76) - W((S - 7.15) / .55) + W((S - 7.78) / .55) - W((S - 8.56) / .62) : 0, re = te ? 1 - W((S - 9.1) / .74) : 0;
		if (u.steam = 0, ee && (d.rotation.z = rl(d.rotation.z, te ? -.04 : -.54 - .24 * j, ee)), n.coffee = ee, ee && (n.turn = 0, n.grip = g.set(.21 - .24 * j, .108, .493)), m.visible = te && !w, h.visible = te && w, te) {
			let e = w ? h : m;
			s.rotation.y = rl(s.rotation.y, .785, ne), s.rotation.x -= .26 * ne, c.scale.y *= 1 - .87 * ne, r.worldToLocal(s.localToWorld(_.set(0, -.237, .886))), e.position.set(.52, .656, .744).lerp(_, ne), e.position.y -= .35 * (1 - re), e.scale.setScalar(re * (w ? 1 - .38 * W(S - 7) : 1)), e.rotation.z = .43 * ne, g.copy(e.position), g.x += w ? .076 : .242, g.z += w ? .1 : 0, g.lerp(y, 1 - re), n.coffee = re, n.turn = 0, n.grip = g, u.steam = w ? 0 : re, e.localToWorld(u.coffee.set(0, .15, 0));
		}
		n.mmCup = te ? (w ? h : m) : null, n.mmCupW = w;
		t?.chalana && mmChMan(t, n, a, x, mmR);
	};
}
function y_(e, t, n, r, i, a) {
	let o = il(.048, .702, .38), s = il(.276, .422, .57), c = il(.68, .608, .38), l = il().subVectors(s, o), u = il().subVectors(c, s), d = l.length(), f = u.length();
	l.normalize(), u.normalize(), n.userData.mmArm = [l, d, u, f];
	for (let [r, i] of [[e, o], [t, s]]) r.children[0].geometry.translate(-i.x, -i.y, -i.z), r.position.copy(i), n.add(r);
	e.name = "fisher-shoulder", t.name = "fisher-forearm";
	let p = il(), m = il(), h = il(), g = il(), _ = il(), v = il(), y = new Vt();
	return (b, x) => {
		let { greet: S, hat: C, warm: w, offer: T, cycle: E } = x, D = x.coffee || 0, O = S + C + w + T + D;
		if (O < 1e-4) {
			e.position.copy(o), e.quaternion.identity(), t.quaternion.identity(), t.position.copy(s);
			return;
		}
		h.copy(c), C > .001 && (v.set(-.4, i ? .166 : .247, a ? .82 : i ? .46 : .59), n.worldToLocal(r.localToWorld(v)), h.lerp(v, C)), S > .001 && (g.set(-.69 + .206 * H(7.7 * E), 1.223 + .108 * U(7.7 * E), .741 + .044 * H(7.7 * E)), h.lerp(g, S)), T > .001 && (g.set(-.931, .885 + .058 * U(4.1 * E), .66), h.lerp(g, T)), w > .001 && (g.set(.28 + .06 * U(b * 10), .92 + .045 * H(b * 10), .47), h.lerp(g, w));
		let k = nl(O);
		if (h.z += .3 * H(Math.PI * k), e.position.copy(o), e.position.x -= .205 * (S + T), e.position.y += .11 * S + .129 * C, e.position.z += .068 * S, D) {
			h.lerp(x.grip, D), e.position.x -= .238 * D * x.turn, p.subVectors(h, e.position);
			let t = p.length() - (d + f - .004);
			t > 0 && e.position.addScaledVector(p.normalize(), t);
		}
		p.subVectors(h, e.position);
		let A = nl(p.length(), Math.abs(d - f) + .001, d + f - .003);
		p.normalize(), _.set(.228 * (1 - k) - .18 * S, -.28 - .31 * k, .19 + .24 * k), _.addScaledVector(p, -_.dot(p)).normalize();
		let j = (A * A + d * d - f * f) / (2 * A);
		m.copy(e.position).addScaledVector(p, j).addScaledVector(_, Math.sqrt(Math.max(0, d * d - j * j))), h.copy(e.position).addScaledVector(p, A), e.quaternion.setFromUnitVectors(l, g.subVectors(m, e.position).normalize()), t.position.copy(m), t.quaternion.setFromUnitVectors(u, g.subVectors(h, m).normalize()), y.setFromAxisAngle(g, .46 * C + .36 * S * H(E * 7.7)), t.quaternion.premultiply(y), x.hand = h;
	};
}
function b_() {
	let e = {
		greet: 0,
		offer: 0,
		warm: 0,
		hat: 0,
		cycle: 0
	}, t = -1, n = 0;
	return (r, i, a, o) => {
		let { t: s, phase: c, wind: l, visit: u, weather: d, cold: f, legend: p } = r, { head: m, man: h, eyes: g, brows: _, joint: v, pole: y, expression: b } = o, x = s - t, S = t < 0 || x < 0 || x > .65;
		t = s;
		let C = c === "travel" || c === "wait", w = C ? (1 - Uu(r.coffeeAge ?? -1, 0, 10, .47, .43)) * (1 - a) * (1 - (p?.strength || 0)) * (1 - (i?.strength || 0)) : 0, T = S ? 1 : 1 - Math.exp(-x * (C ? 6.4 : 28)), E = (u?.look || 0) * w * (1 - .85 * d.brace), D = l.hold, O = Uu(s % 23, 17.36, 21.67, 1.21, 1.13) * w * (1 - E), k = .5 + .5 * U(2.31 * Math.floor(s / 23)), A = f * O * (.64 + .36 * k), j = (1 - f) * (1 - d.storm) * (1 - d.night) * O * W(k * 2), M = (1 - f) * d.night * O, N = w * nl(d.brace * .72 + D * .36);
		n += ((E || 0) - n) * T;
		let P = (u?.wave || 0) * E * (1 - D), F = u?.kind === "gull" && !r.cabin, ee = F ? 0 : P, te = F ? P : 0, ne = Math.max(j, w * nl(D * 1.6 + .72 * d.brace)), re = A * (1 - ne);
		e.greet += (ee - e.greet) * T, e.offer += (te - e.offer) * T, e.hat += (ne - e.hat) * T, e.warm += (re - e.warm) * T, e.cycle = u?.age ?? s;
		let ie = n * (1 - .56 * N);
		if (u && ie > 1e-4) {
			let e = u.recoil * ie;
			m.rotation.y = rl(m.rotation.y, u.yaw, ie), m.rotation.x = rl(m.rotation.x, u.pitch, ie) - e * .22 + .063 * P * U(6 * u.age), m.rotation.z += ie * u.tilt, m.position.y += .074 * e + .032 * P * H(6 * u.age), h.rotation.z += ie * u.lean, v.rotation.z += ie * u.grip, y.rotation.z += .14 * e - .057 * P, g.scale.y *= 1 + .64 * e - .22 * P, b.surprise = Math.max(b.surprise, e * (u.kind === "shark" ? 1 : .72));
		}
		return m.rotation.x += .27 * N - .14 * j - .68 * M + .21 * re + .28 * (1 - k) * O, m.rotation.y -= (.39 + 1.14 * (1 - k)) * O + .16 * N, m.rotation.z += re * .053 * H(s * 24) + .08 * N, m.position.y -= .069 * N + .046 * re, h.rotation.z += .091 * M - .112 * N - .065 * re, v.rotation.z += .046 * N - .05 * re, g.scale.y *= 1 - .52 * N - .32 * j - .29 * re, _.position.y = .031 * P + .059 * (u?.recoil || 0) * ie - .046 * N - .019 * j, b.mist = f * (.55 + .43 * re), b.side = H(m.rotation.y - .21), b.mist && m.localToWorld(b.mouth.set(0, -.25, .713)), e;
	};
}
var x_ = 1189696;
var S_ = 1197139;
var C_ = 1146274;
var w_ = 3634308;
var T_ = 15242787;
var E_ = 15578163;
var D_ = 13579550;
var O_ = 11804697;
var k_ = 16775130;
var A_ = 16770731;
var j_ = 12739880;
var M_ = 8402457;
var N_ = 4201752;
var P_ = [
	[-2.55, 0],
	[-2.55, .61],
	[-2.4, .85],
	[-2.1, .95],
	[-1.45, 1.03],
	[-.6, 1.07],
	[.3, 1.065],
	[1.06, .97],
	[1.7, .79],
	[2.23, .51],
	[2.61, .19],
	[2.78, 0]
];
P_.push(...P_.slice(1, -1).reverse().map(([e, t]) => [e, -t]));
var F_ = [
	[
		D_,
		O_,
		k_,
		j_,
		S_
	],
	[
		417697,
		337740,
		2992843,
		16768923,
		539731
	],
	[
		11537472,
		5641017,
		15817830,
		16760166,
		5902892
	],
	[
		296311,
		341308,
		9039292,
		16374677,
		673624
	],
	[
		16212e3,
		9904420,
		16760378,
		6562870,
		6370360
	],
	[
		2234700,
		1051178,
		6767270,
		15052130,
		1318977
	],
	[
		5216830,
		15896002,
		15985608,
		9071162,
		2972202
	]
];
function I_(e) {
	if (mmSuitOf(e)) return mmSuits[e.suit].hull;
	let t = e.ink?.hull;
	return t ? [
		t[0],
		792629,
		t[1],
		14071675,
		600378
	] : F_[e.hull || 0];
}
function L_(e, t) {
	let [n, r, i, a, o] = I_(t), s = P_.length;
	function c(t, n, r, i, a) {
		let o = (e, t) => P_.map(([n, r]) => [
			n * t,
			e + .022 * n * n + .14 * Math.max(0, n - 1.5) ** 2,
			r * t
		]), c = [...o(t, n), ...o(r, i)], l = [];
		for (let e = 0; e < s; e++) {
			let t = (e + 1) % s;
			l.push([
				e,
				t,
				t + s
			], [
				e,
				t + s,
				e + s
			]);
		}
		gl(e, a, c, l);
	}
	c(-.11, .78, .18, .86, x_), c(.18, .86, .24, .88, o), c(.24, .88, .59, .963, n), c(.59, .963, .625, .968, r), c(.625, .968, .89, 1, i), c(.89, 1, .93, 1.016, M_), c(.93, 1.016, 1.015, 1.016, a), c(1.015, 1.016, 1.05, 1.003, 16761957), c(1.05, 1.003, 1.05, .87, 16163143), c(1.05, .87, 1, .856, 16764283), c(1, .856, .43, .78, M_), c(.43, .78, .43, 0, j_);
	for (let t of [
		-2,
		-1.79,
		-1.58,
		-.25,
		-.04,
		.9,
		1.11,
		1.8,
		2.05
	]) {
		let n = 1.045 - (t * .35) ** 2 * .29 - Math.max(0, t - 1) * .26;
		G(e, M_, t, .773 + .024 * t * t, n, .041, .041, .028, 9);
	}
	for (let t of [
		-1.78,
		-.19,
		1.25
	]) K(e, j_, t, .905, 0, .52, .13, t > 1 ? 1.62 : 1.89, .04), K(e, 15901006, t, .981, 0, .51, .035, t > 1 ? 1.57 : 1.85, .016);
	gl(e, 15307841, [
		[
			1.67,
			1.121,
			.72
		],
		[
			2.73,
			1.42,
			0
		],
		[
			1.67,
			1.121,
			-.72
		]
	], [[
		0,
		1,
		2
	]]);
	for (let t of [-2.18, 2.05]) {
		let n = t < 0 ? 1.16 : 1.26, r = t < 0 ? .88 : .44;
		for (let i of [-1, 1]) pl(e, x_, [
			t + i * .055,
			n - .05,
			r
		], [
			t + i * .055,
			n + .08,
			r
		], .042);
		K(e, S_, t, n + .1, r, .34, .085, .11, .04);
	}
	for (let t = 0; t < 3; t++) ml(e, t % 2 ? 16434292 : A_, 1.24, 1.045 + .045 * t, 0, .25, .038).rotation.x = V / 2;
	let l = al(e, -1.12, .715, 1.09);
	l.rotation.y = -.055, l.rotation.x = .15, ml(l, k_, 0, 0, 0, .328, .112);
	for (let e = 0; e < 4; e++) ml(l, D_, 0, 0, 0, .328, .117, .71, 8).rotation.z = e * V / 2 + .44;
	for (let t of [-1, 1]) hl(e, A_, [
		[
			-1.12 + t * .24,
			1,
			1.12
		],
		[
			-1.12 + t * .28,
			1.11,
			.98
		],
		[
			-1.12 + t * .29,
			1,
			.86
		]
	], .028);
	if (t.port) {
		let n = t.port === 3;
		for (let r of t.port === 2 ? [.94, 1.51] : [1.35]) {
			let i = al(e, r, .695, r > 1.4 ? .903 : 1.01);
			i.rotation.set(.22, .31, 0);
			let a = t.port === 2 ? .177 : .243;
			if (n) {
				K(i, A_, 0, 0, .018, .82, .405, .104, .07), K(i, x_, 0, 0, .068, .733, .33, .075, .05);
				for (let e = -1; e <= 1; e++) K(i, 6741238, e * .218, .012, .113, .19, .204, .04, .024);
			} else G(i, x_, 0, 0, 0, a, a, .065), ml(i, t.port === 2 ? k_ : 16759609, 0, 0, .053, a, .042), G(i, C_, 0, 0, .042, a * .79, a * .79, .047), G(i, 9433087, -.037, .046, .086, .065, .033, .014).rotation.z = .49;
		}
	} else {
		let t = al(e, 1.54, .69, .86);
		t.rotation.y = .33, t.rotation.x = .26, ml(t, S_, 0, .15, 0, .067, .024), pl(t, S_, [
			0,
			.1,
			0
		], [
			0,
			-.19,
			0
		], .028), pl(t, S_, [
			-.116,
			.045,
			0
		], [
			.116,
			.045,
			0
		], .025), hl(t, S_, [
			[
				-.19,
				-.067,
				0
			],
			[
				-.145,
				-.146,
				0
			],
			[
				0,
				-.208,
				0
			],
			[
				.145,
				-.146,
				0
			],
			[
				.19,
				-.067,
				0
			]
		], .028);
		for (let e of [-1, 1]) fl(t, S_, e * .18, -.059, 0, .006, .067, .117, 6).rotation.z = -e * .3;
	}
	if (K(e, x_, -2.69, .64, 0, .52, 1, .43, .11).rotation.z = -.16, K(e, x_, -2.76, 1.15, 0, .72, .6, .69, .18), K(e, S_, -2.76, 1.33, 0, .72, .34, .71, .145), K(e, n, -2.76, 1.2, 0, .737, .088, .719, .039), K(e, k_, -2.81, 1.35, .357, .36, .046, .02), t.cooler === 1) {
		K(e, 9322528, -1.64, 1.3, .02, 1.13, .64, .77, .045), fl(e, j_, -1.64, 1.59, .02, .371, .371, 1.12, 16).rotation.z = V / 2;
		for (let t of [-2.02, -1.26]) K(e, T_, t, 1.33, .02, .071, .7, .795, .02), ml(e, 16760138, t, 1.59, .02, .371, .036).rotation.y = V / 2;
		K(e, A_, -1.64, 1.59, .446, .18, .205, .038, .022);
	} else if (t.cooler) {
		let n = t.cooler === 3;
		if (K(e, n ? 15943236 : 14744319, -1.64, 1.36, 0, 1.045, .735, .811, n ? .15 : .05), K(e, n ? A_ : C_, -1.64, 1.704, 0, 1.081, .135, .854, .065), K(e, n ? k_ : S_, -1.64, 1.506, .42, .48, .069, .058, .022), n) G(e, k_, -1.64, 1.286, .417, .2, .092, .023);
		else for (let t = 0; t < 3; t++) K(e, C_, -1.64, 1.256, .416, .25, .039, .032).rotation.z = t * V / 3;
	} else K(e, C_, -1.64, 1.27, .02, 1.03, .59, .8, .092), K(e, w_, -1.64, 1.29, .032, 1.042, .495, .79, .075), K(e, k_, -1.64, 1.57, .02, 1.095, .157, .85, .062), K(e, S_, -1.64, 1.49, .463, .17, .21, .049, .022), K(e, k_, -1.64, 1.49, .493, .09, .14, .024, .01);
	pl(e, x_, [
		-2.313,
		2.035,
		-.42
	], [
		-2.797,
		2.035,
		-.42
	], .032), pl(e, x_, [
		-2.301,
		1.876,
		-.42
	], [
		-2.585,
		2.035,
		-.42
	], .024), fl(e, T_, -2.313, 2.035, -.42, .062, .062, .091, 10), G(e, T_, -2.797, 2.035, -.42, .047), pl(e, M_, [
		-2.22,
		.8,
		-.42
	], [
		-2.36,
		2.64,
		-.42
	], .044, .033), G(e, T_, -2.36, 2.68, -.42, .074);
	for (let t of [2.11, 2.54]) fl(e, A_, -2.34, t, -.42, .05, .05, .065, 9);
}
function R_(e, t = 0, n) {
	function r(e, t) {
		return [
			-e * .15,
			.048 * H(e * .92) + .084 * t * e / 7 + .09 * e / 7 - t * .41,
			.12 * H(e * .9)
		];
	}
	for (let i = 0; i < 7; i++) {
		let a = t === 3 ? 3 : 1;
		for (let o = 0; o < a; o++) {
			let s = n ? i === 0 || i === 6 ? n[1] : n[0] : t === 3 ? (i + o) % 2 ? x_ : k_ : [
				i < 1 || i > 4 ? 16069671 : 16730403,
				901057,
				5843612
			][t], c = o / a, l = (o + 1) / a;
			gl(e, s, [
				r(i, c),
				r(i + 1, c),
				r(i + 1, l),
				r(i, l)
			], [[
				0,
				1,
				2
			], [
				0,
				2,
				3
			]]);
		}
	}
	if (n) {
		for (let t = -1; t <= 1; t++) {
			let r = -.5 + t * .18, i = t ? .047 : .096;
			gl(e, n[1], [
				[
					r - i,
					-.15,
					.14
				],
				[
					r,
					-.15 + i * 1.5,
					.14
				],
				[
					r + i,
					-.15,
					.14
				],
				[
					r,
					-.15 - i * 1.5,
					.14
				]
			], [[
				0,
				1,
				2
			], [
				0,
				2,
				3
			]]);
		}
		return;
	}
	if (t !== 3) {
		if (t === 1) {
			G(e, 16766011, -.48, -.139, .102, .149, .149, .021);
			return;
		}
		if (t === 2) {
			for (let t = 0; t < 5; t++) {
				let n = t * tl / 5, r = (e, t) => [
					-.46 + H(e) * t,
					-.13 + U(e) * t,
					.11
				];
				gl(e, A_, [
					r(n, .193),
					r(n - .7, .071),
					r(n + .7, .071),
					r(n, 0)
				], [[
					0,
					1,
					2
				], [
					1,
					2,
					3
				]]);
			}
			return;
		}
		G(e, k_, -.47, -.15, .064, .14, .073, .025, 10), gl(e, k_, [
			[
				-.56,
				-.15,
				.063
			],
			[
				-.68,
				-.075,
				.04
			],
			[
				-.68,
				-.217,
				.04
			]
		], [[
			0,
			2,
			1
		]]), G(e, O_, -.403, -.132, .093, .018);
	}
}
var mmSuits = [null, {
	id: "boto", name: "Boto Encantado", rare: "Lendária",
	cloth: [16052454, 16052454, 15262420, 15591644, 16092341, 14244975],
	scarf: 1,
	hull: [16316902, 14244975, 16092341, 16052454, 2905958],
	flag: [16092341, 16316902],
	rod: [16316902, 16092341]
}, {
	id: "mata", name: "Guardião da Floresta", rare: "Épica",
	cloth: [4104762, 15325616, 15325616, 8017202, 3046962, 2648876],
	scarf: 0,
	hull: [4094266, 2774317, 13214042, 9131322, 2304302],
	flag: [3046962, 16234538],
	rod: [9289290, 5142058]
}, {
	id: "viking", name: "Pescador Viking", rare: "Épica",
	cloth: [8014634, 4020864, 4020864, 5981750, 13153440, 11046770],
	scarf: 0,
	hull: [9198132, 6110238, 14240570, 5913628, 3088430],
	flag: [14240570, 16380390],
	rod: [7029800, 12618302]
}, {
	id: "rainha", name: "Rainha das Águas", rare: "Épica",
	cloth: [2864064, 8378590, 8378590, 2064282, 15986421, 14274534],
	scarf: 1,
	hull: [2002856, 1336422, 16049089, 15320170, 1265255],
	flag: [2864064, 16049089],
	rod: [2864064, 15986421]
}, {
	id: "natal", name: "Natal no Mar", rare: "Sazonal",
	cloth: [14169146, 14169146, 14169146, 11872816, 3107642, 1990442],
	scarf: 1,
	hull: [12597547, 9118496, 16052712, 15320170, 3107642],
	flag: [3107642, 16052712],
	rod: [16052712, 14169146]
}];
var mmSuitOf = (t) => t && t.suit > 0 && mmSuits[t.suit] ? t.suit : 0;
function mmTorso(a, y, k = 1.02) {
	let q = Math.sqrt(Math.max(0, 1 - ((y - .51) / .553) ** 2)) * k;
	return [-.04 + .455 * U(a) * q, y, .486 * H(a) * q];
}
function mmFlat(e, c, a, y, sx, sy, sz, tilt = 0) {
	let m = G(e, c, ...mmTorso(a, y), sx, sy, sz, 10);
	return m.rotation.order = "YXZ", m.rotation.set(-.15, V / 2 - a, tilt), m;
}
function mmSuitBody(e, f, s, crew) {
	if (s === 1) {
		// Boto: paletó branco com lapela, botões de pérola rosa, flor na lapela
		for (let k = -1; k <= 1; k += 2) {
			let m = mmFlat(e, 15262420, .42 * k, .72, .07, .2, .03, -.35 * k);
		}
		for (let j = 0; j < 3; j++) G(e, 16092341, ...mmTorso(0, .36 + j * .13, 1.04), .042);
		let p = mmTorso(.62, .7, 1.05);
		for (let j = 0; j < 5; j++) G(e, 16760795, p[0] + .05 * U(j * 1.256), p[1] + .05 * H(j * 1.256), p[2] + .02, .045, .045, .03, 8);
		G(e, 16768106, p[0], p[1], p[2] + .035, .03);
		fl(e, 15262420, -.04, .27, 0, .5, .5, .07, 24);
	} else if (s === 2) {
		// Guardião: colete de folhas, cinto de cipó, colar de sementes
		let cols = [3046962, 4104762, 5817915, 2648876];
		for (let row = 0; row < 4; row++) for (let j = -5; j <= 5; j++) {
			let a = j * .27 + (row % 2) * .13;
			mmFlat(e, cols[(row + j + 8) % 4], a, .38 + row * .12, .085, .14, .025, .25 * Math.sign(j || 1));
		}
		ml(e, 9131322, -.04, .3, 0, .48, .035).rotation.x = V / 2;
		ml(e, 7029800, -.03, .84, 0, .37, .016).rotation.x = V / 2;
		for (let j = -4; j <= 4; j++) {
			let a = j * .22, y = .8 - .05 * Math.cos(j * .4);
			G(e, [14169146, 16234538, 3046962, 8017202][(j + 8) % 4], -.03 + .4 * U(a), y, .4 * H(a), .04);
		}
		G(e, 16234538, .37, .74, 0, .07, .09, .04);
	} else if (s === 3) {
		// Viking: colete de pele, gola de pelo, cinto largo com fivela de bronze
		ml(e, 13153440, -.03, .84, 0, .36, .12, tl, 22).rotation.x = V / 2;
		for (let j = 0; j < 14; j++) {
			let a = j * tl / 14;
			G(e, j % 2 ? 12232328 : 14272436, -.03 + .4 * U(a), .87 + .03 * H(j * 2.1), .4 * H(a), .13, .1, .13, 8);
		}
		for (let k = -1; k <= 1; k += 2) mmFlat(e, 13153440, .5 * k, .55, .1, .3, .04, -.1 * k);
		fl(e, 4204060, -.04, .31, 0, .5, .505, .12, 24);
		K(e, 12618302, .45, .31, 0, .05, .12, .17, .02), K(e, 7029800, .47, .31, 0, .02, .06, .09, .01);
		for (let j = 0; j < 3; j++) G(e, 12618302, ...mmTorso(.8 - j * .1, .55 + j * .1, 1.04), .035);
	} else if (s === 4) {
		// Rainha das Águas: corpete com escamas brilhantes, colar de pérolas, conchas nos ombros
		for (let row = 0; row < 4; row++) for (let j = -6; j <= 6; j++) {
			let a = j * .22 + (row % 2) * .11;
			mmFlat(e, row % 2 ? 4644305 : 3460550, a, .3 + row * .1, .07, .06, .02);
		}
		for (let j = -6; j <= 6; j++) {
			let a = j * .19;
			G(e, 16316664, -.03 + .41 * U(a), .8 - .07 * Math.cos(j * .3) - .02 * Math.abs(j) * 0, .41 * H(a), .036);
		}
		G(e, 16760795, .4, .7, 0, .06);
		for (let k = -1; k <= 1; k += 2) {
			let q = al(e, .02, .86, .38 * k);
			q.rotation.x = -.6 * k;
			for (let j = 0; j < 5; j++) G(q, j % 2 ? 16371663 : 16052454, 0, .06 * U((j - 2) * .5), .06 * H((j - 2) * .5) * k, .05, .14, .03, 8).rotation.x = (j - 2) * .45 * k;
		}
	} else if (s === 5) {
		// Natal: casaco vermelho com pelo branco, cinto preto e fivela dourada
		fl(e, 1907492, -.04, .33, 0, .5, .505, .11, 24);
		K(e, 15253050, .46, .33, 0, .04, .13, .15, .02), K(e, 1907492, .475, .33, 0, .02, .07, .08, .01);
		for (let j = 0; j < 7; j++) G(e, 16316664, ...mmTorso(0, .2 + j * .095, 1.05), .07, .06, .07, 8);
		fl(e, 16316664, -.04, .18, 0, .5, .48, .1, 24);
	}
}
function mmSuitScarf(e, s) {
	let path = [[-.13, .92, -.324], [-.344, .89, -.22], [-.46, .887, .134], [-.32, .86, .422], [0, .84, .452], [.24, .84, .375], [.39, .91, .136]];
	if (s === 5) {
		let c = [16725568, 16766011, 4174591, 5099851];
		for (let j = 0; j < path.length; j++) {
			let p = path[j];
			G(e, c[j % 4], p[0] * 1.12, p[1] + .04, p[2] * 1.12, .045, .06, .045, 8);
		}
	} else if (s === 4) for (let j = 0; j < path.length - 1; j++) for (let k = 0; k < 2; k++) {
		let a = path[j], b = path[j + 1], t = k / 2;
		G(e, 16316664, (a[0] + (b[0] - a[0]) * t) * 1.13, a[1] + (b[1] - a[1]) * t + .05, (a[2] + (b[2] - a[2]) * t) * 1.13, .03);
	}
}
function mmSuitHat(y, g, s, crew) {
	if (s === 1) {
		// chapéu panamá branco com fita e flor rosa (o boto esconde o furinho no chapéu)
		fl(y, 16316902, 0, .0, 0, .96, 1, .045, 32);
		ml(y, 15262420, 0, .02, 0, .97, .03, tl, 32).rotation.x = V / 2;
		fl(y, 16316902, 0, .27, 0, .5, .64, .46, 32);
		G(y, 15722976, 0, .5, -.02, .45, .07, .5, 22);
		fl(y, 16092341, 0, .11, 0, .655, .665, .13, 32);
		let q = al(y, -.55, .13, .3);
		q.rotation.y = -1;
		for (let j = 0; j < 5; j++) G(q, 16760795, .07 * U(j * 1.256), .07 * H(j * 1.256), 0, .06, .06, .03, 8);
		G(q, 16768106, 0, 0, .02, .04);
	} else if (s === 2) {
		// palha trançada com pena de arara
		fl(y, 16104045, 0, .061, 0, 1.058, 1.095, .08, 32), fl(y, 16767629, 0, .267, 0, .441, .62, .415, 28);
		for (let e = 0; e < 5; e++) ml(y, 14387264, 0, .108, 0, .704 + e * .088, .016).rotation.x = V / 2;
		fl(y, 3046962, 0, .199, 0, .54, .6, .126, 32);
		let q = al(y, -.52, .2, -.2);
		q.rotation.z = .55, q.rotation.x = -.35;
		G(q, 14169146, 0, .3, 0, .07, .32, .025, 10), G(q, 16234538, 0, .55, 0, .055, .1, .022, 8), G(q, 2654138, 0, .68, 0, .05, .12, .02, 8);
		pl(q, 9131322, [0, -.02, 0], [0, .62, .0], .012);
		let r = al(y, -.5, .2, .1);
		r.rotation.z = .9, r.rotation.x = .2;
		G(r, 2654138, 0, .2, 0, .05, .22, .02, 8), G(r, 16234538, 0, .38, 0, .04, .08, .018, 8);
	} else if (s === 3) {
		// capacete com chifres
		G(y, 10134702, 0, .1, 0, .64, .58, .62, 24);
		fl(y, 12618302, 0, .06, 0, .67, .68, .14, 30);
		K(y, 12618302, 0, .38, 0, .1, .1, 1.1, .04).rotation.x = 0;
		for (let j = 0; j < 12; j++) G(y, 15912026, .675 * H(j * tl / 12), .06, .675 * U(j * tl / 12), .028);
		for (let k = -1; k <= 1; k += 2) {
			let P = [[.55, .18, 0], [.78, .24, .02], [.95, .4, .04], [1.02, .62, .05], [.98, .82, .04]], R = [.13, .11, .085, .06, .03];
			for (let j = 0; j < 4; j++) pl(y, 15853256, [P[j][0] * k, P[j][1], P[j][2]], [P[j + 1][0] * k, P[j + 1][1], P[j + 1][2]], R[j], R[j + 1], 10), G(y, 15853256, P[j + 1][0] * k, P[j + 1][1], P[j + 1][2], R[j + 1]);
			G(y, 12618302, .6 * k, .18, 0, .14, .14, .14, 10);
		}
	} else if (s === 4) {
		// Dona Rosa: tiara de concha; Seu Chico: coroa de coral
		ml(y, 15320170, 0, .05, 0, .6, .035, tl, 30).rotation.x = V / 2;
		if (crew) {
			let q = al(y, 0, .22, .48);
			q.rotation.x = -.3;
			for (let j = 0; j < 9; j++) {
				let a = (j - 4) * .27;
				G(q, j % 2 ? 16371663 : 16760795, .2 * H(a), .2 * U(a), 0, .075, .25, .04, 10).rotation.z = -a;
			}
			G(q, 16316664, 0, .02, .06, .1);
			for (let k = -1; k <= 1; k += 2) G(q, 16316664, .3 * k, -.04, .02, .055);
			for (let k = -1; k <= 1; k += 2) G(y, 16316664, .45 * k, .1, .42, .045);
		} else {
			for (let j = 0; j < 7; j++) {
				let a = j * tl / 7, x = .6 * H(a), z = .6 * U(a), h = j % 2 ? .3 : .42;
				pl(y, 16739179, [x, .06, z], [x * 1.05, .06 + h, z * 1.05], .07, .025, 8);
				G(y, 16316664, x * 1.06, .1 + h, z * 1.06, .05);
			}
		}
	} else if (s === 5) {
		// gorro de Papai Noel com a ponta caída e pompom
		ml(y, 16316664, 0, .05, 0, .63, .11, tl, 30).rotation.x = V / 2;
		let P = [[0, .05, 0], [0, .35, -.03], [-.05, .6, -.08], [-.2, .76, -.18], [-.4, .76, -.32], [-.55, .6, -.4]], R = [.6, .5, .36, .22, .13, .08];
		for (let j = 0; j < P.length - 1; j++) pl(y, 14169146, P[j], P[j + 1], R[j], R[j + 1], 20), G(y, 14169146, ...P[j + 1], R[j + 1]);
		G(y, 16316664, -.58, .52, -.42, .15);
	}
}
function mmSuitBoat(n, s, cabin) {
	if (cabin) return;
	let half = P_.slice(0, 12), rim = (x, side, up = 0) => {
		let z = 0;
		for (let j = 0; j < half.length - 1; j++) {
			let [x0, z0] = half[j], [x1, z1] = half[j + 1];
			if (x >= x0 && x <= x1) { z = x1 > x0 ? z0 + (z1 - z0) * (x - x0) / (x1 - x0) : z1; break; }
		}
		return [x * 1.016, 1.0 + .022 * x * x + .14 * Math.max(0, x - 1.5) ** 2 + up, z * 1.03 * side];
	};
	if (s === 2) {
		// cipós e folhas pendurados na borda
		for (let side of [1, -1]) {
			let pts = [];
			for (let x = -2.3; x <= 2.3; x += .23) {
				let p = rim(x, side, -.06 - .08 * Math.abs(H(x * 2.7)));
				pts.push(p);
			}
			hl(n, 3046962, pts, .03, 40);
			for (let j = 0; j < pts.length; j += 2) {
				let p = pts[j], m = G(n, j % 4 ? 4104762 : 5817915, p[0], p[1] - .07, p[2] + .03 * side, .1, .05, .03, 8);
				m.rotation.z = .5 * H(j);
			}
		}
		for (let x of [-1.6, .2, 1.5]) {
			let p = rim(x, 1, -.12);
			for (let j = 0; j < 5; j++) G(n, [16725568, 16766011, 16092341][j % 3], p[0] + .05 * U(j * 1.256), p[1] + .05 * H(j * 1.256), p[2] + .06, .04, .04, .02, 8);
		}
	} else if (s === 3) {
		// escudos redondos na lateral
		let cols = [14240570, 16380390, 3964060, 15912026];
		for (let side of [1, -1]) for (let j = 0; j < 6; j++) {
			let x = -1.9 + j * .72, p = rim(x, side, -.18), q = al(n, p[0], p[1], p[2] + .03 * side);
			q.rotation.y = side > 0 ? 0 : V;
			fl(q, cols[j % 4], 0, 0, 0, .23, .23, .04, 20).rotation.x = V / 2;
			ml(q, 7029800, 0, 0, .02, .225, .02, tl, 20);
			G(q, 12618302, 0, 0, .04, .07, .07, .04);
		}
	} else if (s === 4) {
		// conchas e pérolas na borda
		for (let side of [1, -1]) for (let j = 0; j < 8; j++) {
			let x = -2.1 + j * .6, p = rim(x, side, -.14);
			if (j % 2) G(n, 16316664, p[0], p[1], p[2] + .03 * side, .06);
			else {
				let q = al(n, p[0], p[1], p[2] + .04 * side);
				q.rotation.y = side > 0 ? 0 : V;
				for (let k = 0; k < 5; k++) G(q, k % 2 ? 16371663 : 16760795, .07 * H((k - 2) * .42), .07 * U((k - 2) * .42), 0, .035, .1, .02, 8).rotation.z = -(k - 2) * .42;
			}
		}
	} else if (s === 5 || s === 1) {
		// cordão de luzinhas (Natal) ou de pérolas rosas (Boto)
		for (let side of [1, -1]) {
			let pts = [];
			for (let x = -2.35; x <= 2.45; x += .2) pts.push(rim(x, side, .02 - .05 * Math.abs(H(x * 3.2))));
			hl(n, s === 5 ? 1907492 : 16092341, pts, .012, 48);
			let c = s === 5 ? [16725568, 16766011, 4174591, 5099851, 16747775] : [16760795, 16316664];
			for (let j = 0; j < pts.length; j++) G(n, c[j % c.length], pts[j][0], pts[j][1] - .045, pts[j][2], .04, .055, .04, 8);
		}
	}
}
function mmSuitFlag(e, s) {
	let r = (e, t) => [-e * .15, .048 * H(e * .92) + .084 * t * e / 7 + .09 * e / 7 - t * .41, .12 * H(e * .9)], [c0, c1] = mmSuits[s].flag;
	for (let i = 0; i < 7; i++) {
		let n = s === 3 ? 3 : 1;
		for (let o = 0; o < n; o++) {
			let col = s === 3 ? (o % 2 ? c1 : c0) : i === 0 ? c1 : c0, a = o / n, b = (o + 1) / n;
			gl(e, col, [r(i, a), r(i + 1, a), r(i + 1, b), r(i, b)], [[0, 1, 2], [0, 2, 3]]);
		}
	}
	let z = .135, d = (x, y, sx, sy, c, rot = 0) => {
		let m = G(e, c, x, y, z - .01, sx, sy, .02, 12);
		return m.rotation.z = rot, m;
	};
	if (s === 1) {
		// boto rosa saltando
		d(-.52, -.17, .2, .075, 16316902, .35), d(-.35, -.11, .06, .03, 16316902, .9), d(-.69, -.24, .07, .045, 16316902, -.6), d(-.52, -.1, .03, .05, 16316902, -.2);
		G(e, 1907492, -.42, -.13, z + .01, .012);
	} else if (s === 2) {
		// folha com sol
		G(e, 16234538, -.6, -.1, z, .07, .07, .02, 12);
		d(-.45, -.2, .13, .05, 5817915, .6), d(-.45, -.2, .1, .01, 3046962, .6);
	} else if (s === 3) {
		// sol nórdico
		G(e, 15912026, -.5, -.17, z + .01, .08, .08, .02, 12);
		for (let j = 0; j < 8; j++) d(-.5 + .12 * U(j * V / 4), -.17 + .12 * H(j * V / 4), .035, .012, 15912026, j * V / 4);
	} else if (s === 4) {
		// concha
		for (let j = 0; j < 7; j++) {
			let a = (j - 3) * .3;
			d(-.5 + .1 * H(a), -.22 + .1 * U(a), .025, .09, j % 2 ? 16371663 : 16760795, -a);
		}
		G(e, 16316664, -.5, -.23, z + .01, .03);
	} else if (s === 5) {
		// pinheirinho com estrela
		for (let j = 0; j < 3; j++) d(-.5, -.27 + j * .07, .11 - j * .03, .05, 5099851);
		G(e, 16766011, -.5, -.05, z + .01, .03);
	}
}
function mmNewHat(y, h) {
	if (h === 6) {
		fl(y, 8014634, 0, .0, 0, .95, .99, .05, 32);
		ml(y, 6110238, 0, .02, 0, .96, .03, tl, 32).rotation.x = V / 2;
		fl(y, 9198132, 0, .26, 0, .5, .62, .44, 28);
		G(y, 7029800, 0, .48, -.02, .44, .07, .5, 20);
		fl(y, 3876374, 0, .1, 0, .63, .635, .12, 28);
		for (let k = 0; k < 3; k++) G(y, [14169146, 16234538, 3046962][k], -.6, .1, .15 - k * .12, .035);
	} else if (h === 7) {
		G(y, 2846896, 0, .12, 0, .66, .6, .64, 22);
		for (let k = 0; k < 3; k++) ml(y, 14240570, 0, .22 + k * .13, 0, .655 - k * .05 - k * k * .045, .03, tl, 26).rotation.x = V / 2;
		fl(y, 16380390, 0, .05, 0, .68, .69, .15, 28);
		for (let k = -1; k <= 1; k += 2) {
			G(y, 2846896, .6 * k, -.22, .02, .13, .3, .24, 12);
			G(y, 16380390, .62 * k, -.42, .03, .1, .07, .17, 10);
			pl(y, 16380390, [.62 * k, -.45, .04], [.6 * k, -.75, .08], .018);
			G(y, 14240570, .6 * k, -.78, .08, .05);
		}
		G(y, 16380390, 0, .74, 0, .17);
	}
}
function mmLeafShirt(e) {
	for (let row = 0; row < 3; row++) for (let j = -4; j <= 4; j++) {
		let a = j * .33 + (row % 2) * .16;
		mmFlat(e, (row + j) % 2 ? 2648876 : 5817915, a, .42 + row * .14, .08, .12, .02, .5 * (j % 2 ? 1 : -1));
	}
}
function z_(e, t) {
	const mmS = mmSuitOf(t);
	if (mmS) t = { ...t, winter: !1, hat: 0, ink: {}, shirt: 2, pants: 1, scarf: mmSuits[mmS].scarf };
	let n = t.crew === 1, r = t.winter && t.hat !== 5 ? [
		14765352,
		560283,
		8537517,
		3046735,
		15909424,
		2833001,
		15223434
	][t.parka || 0] || 14765352 : 0, i = n ? 16229232 : 16753509, a = n ? 14604780 : 16774361, [o, s, c] = [
		[
			16292355,
			T_,
			E_
		],
		[
			16774612,
			2645931,
			16775133
		],
		[
			14561625,
			14824532,
			16745875
		],
		[
			1425305,
			688762,
			6416564
		],
		[
			4099649,
			3046962,
			15325616
		]
	][t.shirt || 0], l = [
		S_,
		3758251,
		13142866,
		8856920
	][t.pants || 0], [u, d] = [
		[D_, O_],
		[3664639, 1477872],
		[13803775, 8996046],
		[16766536, 16741636],
		[14693934, 2781142]
	][t.scarf || 0];
	const mmPir = t.hat === 5 && !t.ink?.hat;
	if (mmPir) o = 9312812, s = 6950939, c = 9312812, l = 2301225, u = 1972516, d = 9312812;
	if (mmS) [o, s, c, l, u, d] = mmSuits[mmS].cloth;
	if (!t.cabin) for (let n of [-1, 1]) {
		let r = n * .225;
		pl(e, l, [
			0,
			.18,
			r
		], [
			.535,
			.155,
			r
		], .197, .158), G(e, l, .511, .149, r, .179), pl(e, t.pants ? l : x_, [
			.526,
			.18,
			r
		], [
			.62,
			-.205,
			r
		], .158, .135), K(e, 7681312, .692, -.159, r, .417, .268, .317, .102), K(e, N_, .696, -.28, r, .44, .093, .33, .044);
	}
	G(e, o, -.04, .51, 0, .455, .553, .486, 20), fl(e, l, 0, .298, 0, .487, .49, .32, 28), G(e, l, .279, .526, .077, .226, .308, .36);
	for (let t of [-1, 1]) {
		let n = t * .267;
		K(e, l, .284, .679, n, .147, .466, .131, .028).rotation.z = .6, G(e, T_, .437, .59, n, .035);
	}
	if (t.shirt === 1) for (let t of [
		.542,
		.678,
		.808
	]) fl(e, S_, -.03, t, 0, .47, .47, .05, 20);
	let f = al(e);
	if (t.scarf && hl(f, u, [
		[
			-.27,
			.894,
			.369
		],
		[
			-.53,
			.715,
			.45
		],
		[
			-.72,
			.766,
			.461
		],
		[
			-.92,
			.62,
			.405
		]
	], .084), hl(e, u, [
		[
			-.13,
			.92,
			-.324
		],
		[
			-.344,
			.89,
			-.22
		],
		[
			-.46,
			.887,
			.134
		],
		[
			-.32,
			.86,
			.422
		],
		[
			0,
			.84,
			.452
		],
		[
			.24,
			.84,
			.375
		],
		[
			.39,
			.91,
			.136
		]
	], .097), G(e, u, -.34, .864, .359, .155, .125, .133), G(f, d, -.465, .709, .388, .095, .26, .076).rotation.z = -.46, r) {
		G(e, r, -.033, .535, 0, .526, .592, .548, 22);
		for (let t = 0; t < 3; t++) fl(e, r, -.035, .37 + .168 * t, 0, .536, .539, .147, 22);
		fl(e, A_, -.035, .835, 0, .563, .556, .15, 24);
		for (let t = 0; t < 3; t++) G(e, S_, .495, .4 + .151 * t, .12, .04);
		if (!t.hood) G(e, r, -.4, .93, 0, .24, .21, .42, 18), G(e, A_, -.34, 1.06, 0, .16, .07, .36, 14);
	}
	mmS && (mmSuitBody(e, f, mmS, n), mmSuitScarf(e, mmS));
	!mmS && !r && t.shirt === 4 && mmLeafShirt(e);
	let p = al(e), m = al(p), h = al(p);
	for (let e of [-1, 1]) {
		let n = e > 0, a = n ? m : p, o = n ? h : p, l = [
			.048,
			.702,
			.38 * e
		], u = [
			n ? .276 : .442,
			.422,
			n ? .57 : -.36
		], d = [
			n ? .68 : .835,
			n ? .608 : .785,
			n ? .38 : .313
		];
		pl(a, r || s, l, u, .207, .16), G(a, r || s, ...l, .202), G(o, r || s, ...u, .17), pl(o, c, u, d, .169, .135);
		let f = il(...d).lerp(il(...u), .17);
		pl(o, t.shirt || t.hat === 5 && !t.ink?.hat ? s : 14644230, [...f], d, .144, .133), r && (pl(o, r, u, d, .201, .165), G(o, A_, ...f, .189)), G(o, r ? S_ : i, ...d, .166, .163, .164), G(o, r ? S_ : i, d[0] - .025, d[1] + .094, d[2] + .012, .081);
	}
	let g = al(e, -.023, 1.386, 0);
	g.rotation.y = 1.005, g.rotation.x = .065, G(g, a, 0, .025, -.12, .659, .633, .603, 24), G(g, i, 0, 0, .04, .62, .595, .57, 26);
	let _ = al(g, 0, .037, .572), v = al(g);
	for (let e of [-1, 1]) G(g, a, e * .49, -.034, -.207, .201, .324, .254), G(g, i, e * .59, -.02, .075, .121, .151, .099), G(g, 15498312, e * .613, -.03, .134, .062, .086, .058), n || G(g, a, e * .46, -.218, .166, .144, .218, .21), G(g, 16282955, e * .34, -.083, .49, .112, .058, .048).rotation.y = e * .48, G(_, 3283234, e * .239, 0, 0, .054, .085, .038, 12), G(_, 16777215, e * .239 - .008, .029, .035, .017), G(v, 9059358, e * .24, .165, .548, .097, .035, .034).rotation.z = -e * .14;
	if (n) {
		G(g, a, 0, .09, -.719, .374, .369, .375, 20), ml(g, 12205922, 0, .09, -.606, .334, .052);
		for (let e of [-1, 1]) G(g, a, .407 * e, .239, .24, .17, .24, .19).rotation.z = e * .48, G(g, 16763716, .593 * e, -.182, .082, .063, .082, .068), ml(g, 5776966, .23 * e, .032, .608, .174, .024), pl(g, 5776966, [
			e * .39,
			.04,
			.603
		], [
			e * .603,
			.038,
			.118
		], .018), G(g, 16744578, .333 * e, -.123, .49, .129, .058, .062);
		pl(g, 5776966, [
			-.065,
			.051,
			.609
		], [
			.065,
			.051,
			.609
		], .022), hl(g, 9976640, [
			[
				-.114,
				-.186,
				.553
			],
			[
				0,
				-.233,
				.551
			],
			[
				.114,
				-.186,
				.553
			]
		], .022);
	} else {
		G(g, a, 0, -.298, .249, .51, .367, .395, 20);
		for (let e = -2; e <= 2; e++) G(g, a, e * .15, -.481 + .035 * e * e, .38, .165, .17, .184);
		G(g, N_, 0, -.312, .638, .081, .055, .022);
		for (let e of [-1, 1]) G(g, 16776174, e * .174, -.21, .599, .245, .116, .133, 18).rotation.z = -e * .32;
	}
	G(g, 16749140, 0, -.092, .628, .117, .097, .115);
	let y = al(g, 0, .309, -.035);
	if (y.rotation.z = -.045, y.rotation.x = -.12, mmS) mmSuitHat(y, g, mmS, n);
	else if (t.ink?.hat) {
		let [e, n] = t.ink.hat;
		if (e === 4291758) {
			G(y, e, 0, .185, 0, .68, .6, .66, 24), fl(y, n, 0, .1, 0, .727, .73, .18, 28);
			for (let t of [-1, 1]) fl(y, e, .46 * t, .64, .05, .01, .24, .5, 12).rotation.z = -t * .25, G(y, n, .464 * t, .6, .209, .091, .114, .048);
		} else fl(y, e, 0, .085, 0, 1, .99, .09, 30), fl(y, e, 0, .324, 0, .53, .69, .47, 30), fl(y, n, 0, .22, 0, .67, .71, .14, 30), G(y, T_, 0, .222, .71, .1, .1, .05);
	} else if (r && t.hood) {
		G(y, r, 0, .08, -.17, .761, .678, .749, 26), G(y, S_, 0, .243, .044, .71, .465, .71, 25);
		for (let e = -11; e <= 11; e++) {
			let t = e * .194;
			G(y, e % 2 ? A_ : 16772820, .68 * H(t), .69 * U(t) - .43, .29, .155, .177, .154, 10);
		}
		fl(y, r, 0, .13, 0, .73, .743, .178, 26), G(y, A_, 0, .76, .04, .185);
	} else if (mmPir) {
		const K = 1907492, Au = 14855996;
		fl(y, K, 0, .06, 0, .64, .66, .08, 28), G(y, K, 0, .3, 0, .56, .5, .56, 24), fl(y, 9312812, 0, .12, 0, .6, .62, .1, 28);
		for (let k = 0; k < 3; k++) {
			const f = Math.PI / 3 + k * 2 * Math.PI / 3, w = G(y, K, Math.sin(f) * .44, .36, Math.cos(f) * .44, .8, .4, .07, 22);
			w.rotation.order = "YXZ", w.rotation.set(.32, f, 0);
			const a0 = f - Math.PI / 3, a1 = f + Math.PI / 3;
			pl(y, Au, [Math.sin(a0) * .9, .34, Math.cos(a0) * .9], [Math.sin(f) * .58, .72, Math.cos(f) * .58], .026), pl(y, Au, [Math.sin(f) * .58, .72, Math.cos(f) * .58], [Math.sin(a1) * .9, .34, Math.cos(a1) * .9], .026);
		}
		for (let k = 0; k < 3; k++) { const f = k * 2 * Math.PI / 3; G(y, Au, Math.sin(f) * .9, .34, Math.cos(f) * .9, .05); }
		G(y, 16249329, 0, .5, .76, .11, .1, .05, 14);
		for (let e of [-1, 1]) G(y, K, e * .038, .51, .805, .026, .03, .02, 8), pl(y, 16249329, [-.11 * e, .37, .78], [.11 * e, .28, .78], .017);
		G(g, 1446420, .239, .045, .615, .13, .14, .05, 14);
		pl(g, 1446420, [.32, .12, .6], [.62, .22, .16], .02), pl(g, 1446420, [.16, .13, .63], [-.42, .36, .5], .02);
	} else if (t.hat >= 6) mmNewHat(y, t.hat);
	else if (t.hat === 1) {
		G(y, 10298182, 0, .183, 0, .657, .531, .62, 24), fl(y, 14565984, 0, .068, 0, .702, .694, .226, 28);
		for (let e = 0; e < 28; e++) fl(y, 16413805, H(e * tl / 28) * .697, .077, U(e * tl / 28) * .697, .025, .025, .18, 6);
		G(y, A_, 0, .802, 0, .182);
	} else if (t.hat === 2) G(y, x_, 0, .03, .47, .68, .061, .562, 24), fl(y, S_, 0, .09, 0, .699, .65, .227, 28), fl(y, k_, 0, .312, 0, .809, .684, .259, 28), G(y, k_, 0, .43, 0, .81, .158, .81, 24), ml(y, T_, 0, .057, 0, .689, .034).rotation.x = V / 2, G(y, T_, 0, .241, .719, .11, .11, .046);
	else if (t.hat === 3) {
		fl(y, 16104045, 0, .061, 0, 1.058, 1.095, .08, 32), fl(y, 16767629, 0, .267, 0, .441, .62, .415, 28);
		for (let e = 0; e < 5; e++) ml(y, 14387264, 0, .108, 0, .704 + e * .088, .016).rotation.x = V / 2;
		fl(y, 431262, 0, .199, 0, .54, .6, .126, 32);
	} else if (t.hat === 4) fl(y, 2365267, 0, .025, 0, .666, .626, .164, 24), G(y, 8868034, -.123, .196, -.058, .786, .316, .732, 24).rotation.z = .18, G(y, 5843349, -.193, .513, 0, .085, .082, .082);
	else {
		fl(y, 15238150, 0, -.012, 0, .821, .866, .061, 32), fl(y, E_, 0, .067, 0, .626, .868, .13, 32), ml(y, T_, 0, -.025, 0, .841, .039, tl, 32).rotation.x = V / 2, fl(y, E_, 0, .276, 0, .543, .64, .395, 32), G(y, E_, 0, .465, 0, .546, .15, .55, 26), fl(y, 16742413, 0, .184, 0, .614, .643, .132, 32), G(y, T_, 0, .61, 0, .082, .044, .082);
		let e = al(y, -.36, .258, .504);
		e.rotation.y = -.62, e.rotation.x = -.21, G(e, C_, 0, 0, 0, .155, .145, .038), ml(e, A_, 0, 0, .021, .146, .014), G(e, k_, .017, 0, .046, .079, .049, .018), gl(e, k_, [
			[
				-.027,
				0,
				.055
			],
			[
				-.094,
				.052,
				.055
			],
			[
				-.094,
				-.052,
				.055
			]
		], [[
			0,
			1,
			2
		]]);
	}
	return {
		head: g,
		arms: p,
		eyes: _,
		upper: m,
		lower: h,
		ribbon: f,
		brows: v
	};
}
function B_(e, t = 0, n) {
	n && (t = 1);
	let [r, i, a] = n ? [...n, 4203064] : [
		[
			x_,
			D_,
			M_
		],
		[
			16764523,
			7361323,
			12546599
		],
		[
			16725346,
			A_,
			11674180
		],
		[
			5172986,
			9970428,
			4072303
		]
	][t], o = (e) => [
		e,
		-.038 * e * e - .009 * e * e * e,
		0
	];
	pl(e, a, [
		-.43,
		0,
		0
	], [
		.66,
		0,
		0
	], .047, .042), pl(e, A_, [
		-.405,
		0,
		0
	], [
		-.35,
		0,
		0
	], .055), pl(e, N_, [
		-.35,
		0,
		0
	], [
		.061,
		0,
		0
	], .052, .047);
	for (let n = 0; n < 18; n++) {
		let s = n * .2, c = t ? n % 4 == 2 : n === 2 || n === 3 || n === 10, l = (t ? .052 : .038) - n * .00148;
		pl(e, c ? i : r, o(s), o(s + .21), l, l - .00148, 8), t === 1 && c && G(e, a, ...o(s), .063), t === 3 && c && G(e, k_, ...o(s), .071, .071, .071, 6);
	}
	for (let t of [
		.53,
		.8,
		1.49,
		2.16,
		2.78,
		3.29,
		3.55
	]) {
		let n = o(t);
		pl(e, T_, n, o(t + .052), .045 - t * .007), ml(e, x_, n[0], n[1] - .056, n[2], .05 - t * .007, .012, tl, 8).rotation.y = .82;
	}
	let s = al(e, .27, -.154, .024);
	K(s, t ? i : x_, 0, .114, 0, .068, .19, .072);
	for (let [e, n, i] of [
		[
			0,
			.147,
			x_
		],
		[
			.044,
			.113,
			t ? r : T_
		],
		[
			.08,
			.074,
			S_
		]
	]) fl(s, i, 0, 0, e, n, n, .059, 16).rotation.x = V / 2;
	return pl(s, x_, [
		0,
		0,
		.098
	], [
		.12,
		.085,
		.139
	], .019), G(s, M_, .12, .085, .153, .045), il(...o(3.6));
}
const mmChC = {
	wall: 0xf4efe4, // paredes da cabine
	trim: 0x3b5166, // molduras, grades e postes (azul-ardósia)
	steel: 0xc8d3dc, // corrimãos e escada (inox)
	mus: 0xf2b134, // para-choque e boias (amarelo-mostarda)
	mus2: 0xc98a22,
	glass: 0x23627f,
	deck: 0xd9a066, // assoalho
	plank: 0x9c6a3c,
	inner: 0x9a6a3e, // forro de madeira por dentro
	inner2: 0x7f5532
};
const mmChPts = {
	pile: [-.62, 3.62, .18], // meio da caixinha de moedas (terraço, acima da porta, perto do pescador)
	spy: [-1.85, 3.62, .45], // onde ele fica com a luneta
	cat: [-2.75, 4.0, .45], // gato no terraço, em cima do caixotinho (na almofada), ao lado das moedas que ele vigia
	perch: [.3, 4.47, .5], // poleiro do papagaio/macaco
	dog: [3.25, 1.05, .3], // cachorro na proa
	ladder: [-4.46, 1.0, 1.12], // pé da escada (popa, por fora)
	smoke: [-3.3, 5.02, -.55], // chaminé
	lamp: [.34, 2.78, .8], // lampião ao lado da porta
	bell: [-3.98, 4.03, .87], // sino (no poste ao lado da escada)
	gull: [-3.45, 4.25, .8], // onde a gaivota pousa (corrimão do terraço)
	rod1: [-5.74, 1.32, 1.0], // porta-vara 1 (grade da popa)
	rod2: [-5.32, 1.32, 1.38], // porta-vara 2 (grade lateral da popa)
	flag: [-5.05, 5.78, -.25] // bandeira (mastro na ponta de trás do terraço)
};
function mmChDeckY(x) {
	return 1 + Math.max(0, x - 2.4) ** 2 * .065;
}
function mmChRing(t, out = 0) {
	let xs = -5.95 + (1 - t) * .2 - out, w = 1.5 - (1 - t) ** 1.5 * .14 + out, xb = 2.9 + 1.3 * t ** .8 + out, rc = .42, x1 = 1.7, h = [[xs, 0], [xs, (w - rc) * .5]];
	for (let k = 0; k <= 4; k++) {
		let a = k / 4 * Math.PI / 2;
		h.push([xs + rc - rc * Math.cos(a), w - rc + rc * Math.sin(a)]);
	}
	h.push([-1.4, w], [x1, w]);
	for (let k = 1; k <= 10; k++) {
		let a = k / 10 * Math.PI / 2;
		h.push([x1 + (xb - x1) * Math.sin(a), w * Math.cos(a) ** .75]);
	}
	return [...h, ...h.slice(1, -1).reverse().map(([x, z]) => [x, -z])].map(([x, z]) => [x, -.3 + (mmChDeckY(x) + .3) * t, z]);
}
function mmChalana(e, t, n) {
	let [r, i, a, o, s] = n, c = p_[t.roof || 0], C = mmChC, T = C.trim, Wc = C.wall, L = mmChRing(0).length, PI = Math.PI;
	let band = (t0, t1, col) => {
		let A = mmChRing(t0), B = mmChRing(t1), f = [];
		for (let j = 0; j < L; j++) {
			let q = (j + 1) % L;
			f.push([j, j + L, q], [q, j + L, q + L]);
		}
		gl(e, col, [...A, ...B], f);
	};
	// ---------- casco chato (pontão) ----------
	band(0, .14, s), band(.14, .28, s), band(.28, .34, o), band(.34, .6, r), band(.6, .84, r), band(.84, .89, a), band(.89, 1, i);
	{
		let R = mmChRing(1), f = [];
		for (let j = 0; j < L; j++) f.push([0, j + 1, (j + 1) % L + 1]);
		gl(e, C.deck, [[-.3, 1, 0], ...R], f);
	}
	for (let z = -1.25; z <= 1.26; z += .25) {
		let az = Math.abs(z), ca = Math.min(1, (az / 1.5) ** (1 / .75)), xe = 1.7 + 2.5 * Math.sin(Math.acos(ca)) - .06, x0 = -5.95 + (az > 1.08 ? .42 - Math.sqrt(Math.max(0, .42 ** 2 - (az - 1.08) ** 2)) : 0) + .06, xm = Math.min(2.4, xe);
		K(e, C.plank, (x0 + xm) / 2, 1.006, z, xm - x0, .012, .02);
		xe > 2.4 && pl(e, C.plank, [2.4, 1.006, z], [xe, mmChDeckY(xe) + .006, z], .01, .01, 4);
	}
	// para-choque amarelo em volta do convés
	{
		let R = mmChRing(.985, .07);
		hl(e, C.mus, [...R, R[0], R[1]], .078, 170);
	}
	// boias amarelas penduradas (como na referência)
	for (let x of [-2.9, -2.52, .12, .5]) {
		fl(e, C.mus, x, .6, 1.6, .12, .12, .34, 12), G(e, C.mus, x, .77, 1.6, .12, .06, .12, 10), G(e, C.mus, x, .43, 1.6, .12, .06, .12, 10), fl(e, C.mus2, x, .6, 1.6, .126, .126, .05, 12);
		pl(e, 15261120, [x, .83, 1.6], [x, 1.0, 1.55], .012);
	}
	// plaquinha com o nome
	K(e, C.mus2, -4.4, .6, 1.49, 1.0, .22, .04, .05), K(e, 16769450, -4.4, .6, 1.505, .92, .15, .03, .04);
	for (let j = 0; j < 7; j++) K(e, T, -4.73 + j * .11, .6, 1.52, .06, .08, .012);
	// ---------- cabine ----------
	K(e, 12881242, -2.175, 1.03, -.3, 5.5, .05, 1.9); // piso
	K(e, Wc, -2.175, 2.22, -1.26, 5.55, 2.44, .1); // parede do fundo
	for (let j = 0; j < 22; j++) K(e, j % 2 ? C.inner : C.inner2, -4.8 + j * .253, 2.22, -1.19, .245, 2.4, .05); // forro de madeira
	for (let x of [-4.86, .51]) K(e, Wc, x, 2.22, -.3, .3, 2.44, 2.0, .14); // pontas arredondadas
	let fw = (x0, x1, y0, y1) => K(e, Wc, (x0 + x1) / 2, (y0 + y1) / 2, .63, x1 - x0, y1 - y0, .12);
	fw(-4.8, -.72, 1.0, 2.25), fw(-4.8, -.72, 2.95, 3.44), fw(-4.8, -3.58, 2.25, 2.95), fw(-2.82, -2.63, 2.25, 2.95), fw(-1.87, -1.68, 2.25, 2.95), fw(-.92, -.72, 2.25, 2.95), fw(-.72, .22, 3.06, 3.44), fw(.22, .45, 1.0, 3.44);
	// rodapé escuro e friso de cima
	K(e, T, -2.76, 1.11, .7, 4.1, .2, .04, .02), K(e, T, .44, 1.11, .7, .44, .2, .04, .02), K(e, T, -2.175, 3.39, .7, 5.65, .07, .04, .02);
	// janelas largas (abertas: dá para vê-lo passando lá dentro)
	for (let x of [-3.2, -2.25, -1.3]) {
		for (let y of [2.25, 2.95]) K(e, T, x, y, .71, .86, .08, .06, .03);
		for (let d of [-.4, .4]) K(e, T, x + d, 2.6, .71, .08, .78, .06, .03);
		K(e, T, x, 2.19, .74, .92, .05, .13, .02);
	}
	// ventilador redondo
	ml(e, T, -4.2, 2.62, .7, .19, .035), G(e, 2240831, -4.2, 2.62, .69, .17, .17, .02, 12);
	for (let j = 0; j < 4; j++) K(e, 10664904, -4.2, 2.62, .71, .05, .3, .015, .01).rotation.z = j * PI / 4 + .3;
	G(e, T, -4.2, 2.62, .72, .04, .04, .02, 8);
	// batente da porta e soleira
	K(e, T, -.75, 2.06, .7, .06, 2.0, .05, .02), K(e, T, .25, 2.06, .7, .06, 2.0, .05, .02), K(e, T, -.25, 3.08, .7, 1.06, .06, .05, .02), K(e, C.mus2, -.25, 1.04, .62, .96, .05, .2, .02);
	// janela da ponta da proa
	K(e, T, .67, 2.6, -.3, .05, .72, 1.02, .05), K(e, C.glass, .69, 2.6, -.3, .03, .58, .88, .04), K(e, 12577266, .705, 2.72, -.45, .01, .12, .4, .01).rotation.x = .5;
	// ---------- dentro da cabine ----------
	K(e, 8215100, -.25, 1.5, -.95, 1.3, .9, .5, .03), K(e, 15328472, -.25, 1.97, -.95, 1.36, .06, .56, .02); // armário e tampo
	K(e, 3095109, .05, 2.02, -.92, .5, .05, .4, .02);
	for (let x of [-.08, .18]) ml(e, 5595243, x, 2.05, -.92, .08, .015).rotation.x = PI / 2;
	fl(e, d_, -.08, 2.15, -.92, .11, .13, .18, 12), pl(e, i_, [-.08, 2.24, -.92], [-.08, 2.3, -.92], .02), pl(e, d_, [.04, 2.15, -.92], [.15, 2.23, -.92], .025); // chaleira do café
	K(e, 9069119, -.25, 2.95, -1.02, 1.3, .5, .3, .03);
	for (let x of [-.58, .08]) K(e, 10975823, x, 2.95, -.86, .6, .42, .03, .02), G(e, u_, x + (x < 0 ? .2 : -.2), 2.95, -.84, .03);
	K(e, 12749394, -1.3, 1.86, -.82, 1.0, .06, .56, .02); // mesa
	for (let x of [-1.72, -.88]) pl(e, 9069119, [x, 1.05, -.82], [x, 1.83, -.82], .035);
	fl(e, 15262162, -1.3, 1.94, -.78, .26, .17, .1, 14); // fruteira: maçã, laranja, banana e pera
	G(e, d_, -1.42, 2.04, -.78, .1), G(e, 16751150, -1.2, 2.03, -.74, .09);
	for (let j = 0; j < 3; j++) G(e, 16769357, -1.34 + j * .05, 2.08 + j * .015, -.7, .045, .14, .045, 8).rotation.z = 1.2 - j * .25;
	G(e, 10212426, -1.13, 2.06, -.84, .07, .095, .07, 10);
	for (let y of [2.35, 2.85]) K(e, 9069119, -2.25, y, -1.02, 1.1, .05, .3, .02); // estante
	for (let j = 0; j < 4; j++) fl(e, [2788492, d_, C.mus, 7049018][j], -2.62 + j * .25, 2.48, -1.0, .07, .08, .2, 10);
	for (let j = 0; j < 6; j++) K(e, [3890058, 11879471, 4882250, 14263094, 6966412, 3108723][j], -2.65 + j * .12, 2.99 - (j % 3) * .015, -1.0, .09, .24 - (j % 3) * .03, .2, .01);
	K(e, 7031343, -1.3, 2.75, -1.14, .6, .4, .03, .02), K(e, 12575724, -1.3, 2.75, -1.12, .52, .32, .02), G(e, 15895592, -1.3, 2.75, -1.1, .14, .07, .02, 10); // quadro de peixe
	pl(e, i_, [-1.75, 3.42, -.4], [-1.75, 3.15, -.4], .012), fl(e, C.mus, -1.75, 3.1, -.4, .06, .16, .12, 12), G(e, 16773040, -1.75, 3.03, -.4, .06); // luminária
	K(e, 11879471, -2.1, 1.06, -.3, 2.6, .02, .7, .02); // tapete
	// sofazinho atrás da janela da popa, com almofadas e um abajur
	K(e, 3108723, -3.2, 1.32, -.95, 1.3, .36, .55, .06), K(e, 3108723, -3.2, 1.78, -1.12, 1.3, .6, .18, .07);
	for (let x of [-3.83, -2.57]) K(e, 2318167, x, 1.5, -.95, .14, .44, .58, .05);
	K(e, 4882250, -3.48, 1.55, -.95, .5, .12, .46, .05), K(e, 4882250, -2.92, 1.55, -.95, .5, .12, .46, .05);
	K(e, 16761932, -3.55, 1.76, -1.0, .3, .28, .1, .05).rotation.z = .15, K(e, 15255121, -2.85, 1.76, -1.0, .3, .28, .1, .05).rotation.z = -.12;
	pl(e, 9069119, [-4.25, 1.05, -.95], [-4.25, 1.9, -.95], .025), fl(e, 16773837, -4.25, 2.0, -.95, .08, .16, .2, 12); // abajur
	K(e, 7031343, -3.2, 2.75, -1.14, .5, .34, .03, .02), K(e, 6735416, -3.2, 2.75, -1.12, .42, .26, .02); // quadrinho
	pl(e, i_, [-3.6, 3.42, -.4], [-3.6, 3.15, -.4], .012), fl(e, C.mus, -3.6, 3.1, -.4, .06, .16, .12, 12), G(e, 16773040, -3.6, 3.03, -.4, .06); // luminária 2
	// ---------- teto e terraço ----------
	K(e, c, -2.163, 3.5, -.3, 5.875, .16, 2.34, .07); // borda do teto (cor do teto escolhida)
	K(e, T, -2.163, 3.405, -.3, 5.675, .04, 2.16), K(e, C.deck, -2.163, 3.59, -.3, 5.695, .03, 2.18, .015);
	for (let j = 0; j < 9; j++) K(e, C.plank, -2.163, 3.607, -1.3 + j * .25, 5.655, .008, .018);
	let post = (x, z) => pl(e, T, [x, 3.6, z], [x, 4.22, z], .026), rail = (x0, z0, x1, z1) => {
		pl(e, T, [x0, 4.22, z0], [x1, 4.22, z1], .032), pl(e, T, [x0, 3.93, z0], [x1, 3.93, z1], .018);
	};
	for (let x = -4.1; x < .6; x += .48) post(x, .8);
	post(.72, .8);
	for (let z = .32; z > -1.45; z -= .43) post(.72, z), post(-5.05, z);
	for (let x = -4.81; x < .7; x += .48) post(x, -1.4);
	rail(-4.1, .8, .72, .8), rail(.72, .8, .72, -1.4), rail(.72, -1.4, -5.05, -1.4), rail(-5.05, -1.4, -5.05, .32);
	for (let [x, z] of [[.72, .8], [.72, -1.4], [-5.05, -1.4]]) G(e, T, x, 4.22, z, .045);
	// escada por fora, na popa
	for (let x of [-4.62, -4.3]) pl(e, C.steel, [x, 1.0, .96], [x, 3.62, .96], .028), hl(e, C.steel, [[x, 3.6, .96], [x, 4.05, .96], [x, 4.2, .88], [x, 4.08, .78], [x, 3.62, .76]], .028, 12);
	for (let y = 1.3; y < 3.5; y += .3) pl(e, C.steel, [-4.62, y, .96], [-4.3, y, .96], .022);
	for (let y of [1.6, 3.0]) for (let x of [-4.62, -4.3]) pl(e, C.steel, [x, y, .96], [x, y, .69], .018);
	// barris, caixotes e baú (como a carga no teto da referência)
	for (let z of [-1.05, -.6]) {
		fl(e, 9067058, -4.65, 3.92, z, .2, .2, .6, 14), G(e, 7029798, -4.65, 4.22, z, .19, .02, .19, 12);
		for (let y of [3.72, 4.12]) fl(e, T, -4.65, y, z, .207, .207, .04, 14);
	}
	K(e, 12158546, -4.05, 3.83, -1.05, .5, .44, .5, .03), K(e, 12158546, -4.08, 4.24, -1.02, .38, .38, .38, .03);
	for (let [y, w] of [[3.83, .51], [4.24, .39]]) K(e, 9067058, -4.06, y, -1.04, w + .01, .06, w + .01, .01);
	// mais um caixote e um rolo de corda (o terraço ficou maior)
	K(e, 12158546, -1.45, 3.8, -1.12, .42, .38, .4, .03), K(e, 9067058, -1.45, 3.8, -1.12, .43, .05, .41, .01);
	ml(e, 15261120, -2.0, 3.66, -1.0, .17, .05).rotation.x = PI / 2, ml(e, 15261120, -2.0, 3.74, -1.0, .11, .045).rotation.x = PI / 2;
	K(e, 8014378, -.55, 3.83, -1.1, .7, .42, .44, .05), K(e, 8014378, -.55, 4.06, -1.1, .7, .12, .44, .06);
	for (let x of [-.8, -.3]) K(e, C.mus, x, 3.92, -1.1, .07, .58, .46, .02);
	K(e, C.mus, -.55, 3.9, -.87, .1, .12, .03, .02);
	// arvorezinha no vaso (como a da referência)
	fl(e, T, .15, 3.78, -.85, .26, .2, .36, 14), G(e, 6966058, .15, 3.96, -.85, .24, .03, .24, 12);
	hl(e, 8014378, [[.15, 3.92, -.85], [.05, 4.25, -.85], [.22, 4.55, -.85], [.12, 4.9, -.85]], .05, 10);
	for (let [x, y, sx] of [[.05, 4.5, .55], [.28, 4.72, .44], [.1, 4.98, .34]]) G(e, 6735416, x, y, -.85, sx, .1, sx * .8, 14), G(e, 8247360, x - .05, y + .05, -.78, sx * .8, .07, sx * .6, 12);
	// chaminé (cano fino) e varal
	pl(e, 2832960, [-3.3, 3.6, -.55], [-3.3, 4.78, -.55], .08), ml(e, C.mus, -3.3, 4.4, -.55, .085, .018).rotation.x = PI / 2;
	for (let j = 0; j < 3; j++) pl(e, 2832960, [-3.3 + .07 * Math.cos(j * 2.1), 4.76, -.55 + .07 * Math.sin(j * 2.1)], [-3.3 + .1 * Math.cos(j * 2.1), 4.92, -.55 + .1 * Math.sin(j * 2.1)], .012);
	fl(e, 2832960, -3.3, 4.94, -.55, .16, .17, .04, 14), G(e, 2832960, -3.3, 4.96, -.55, .12, .04, .12, 10); // chapeuzinho da chaminé
	for (let x of [-3.55, -1.95]) pl(e, 9067058, [x, 3.6, -1.32], [x, 4.66, -1.32], .03);
	pl(e, 15261120, [-3.55, 4.6, -1.32], [-1.95, 4.6, -1.32], .01);
	// almofada do gato, poleiro, holofote e mastro da bandeira
	K(e, 12158546, -2.75, 3.79, .45, .56, .34, .44, .03), K(e, 9067058, -2.75, 3.79, .45, .57, .05, .45, .01); // caixotinho
	fl(e, C.mus, -2.75, 3.97, .45, .3, .32, .07, 16), G(e, 16761932, -2.75, 4.01, .45, .27, .04, .27, 12);
	pl(e, 9067058, [.3, 3.6, .5], [.3, 4.47, .5], .03), pl(e, 9067058, [.3, 4.47, .25], [.3, 4.47, .75], .025), fl(e, C.mus, .3, 4.5, .75, .05, .04, .06, 8);
	pl(e, T, [.5, 3.6, -.55], [.5, 3.86, -.55], .04), K(e, T, .52, 3.95, -.55, .3, .2, .22, .05), G(e, 16773040, .68, 3.95, -.55, .03, .09, .09, 10);
	pl(e, i_, [-5.05, 3.6, -.25], [-5.05, 5.95, -.25], .036), G(e, u_, -5.05, 5.98, -.25, .065);
	// braço do sino e suporte do lampião
	pl(e, T, [-4.1, 4.18, .8], [-3.98, 4.18, .87], .018), pl(e, T, [.34, 2.96, .69], [.34, 2.96, .8], .02);
	// ---------- popa: grade, porta-varas e carga ----------
	for (let [x, z] of [[-5.82, -1.0], [-5.82, -.35], [-5.82, .35], [-5.82, 1.0], [-5.4, 1.38]]) pl(e, T, [x, 1.0, z], [x, 1.62, z], .026);
	hl(e, C.steel, [[-5.82, 1.62, -1.25], [-5.82, 1.62, .6], [-5.82, 1.62, .95], [-5.68, 1.62, 1.3], [-5.4, 1.62, 1.38], [-5.15, 1.62, 1.4]], .032, 24);
	for (let [x, y, z] of [mmChPts.rod1, mmChPts.rod2]) {
		let px = x < -5.55 ? -5.82 : -5.4;
		fl(e, T, x, y, z, .055, .045, .34, 10), ml(e, C.mus, x, y + .15, z, .058, .014).rotation.x = PI / 2;
		for (let dy of [-.1, .1]) K(e, T, (x + px) / 2, y + dy, z, x - px + .02, .05, .06, .01);
	}
	K(e, 12158546, -5.42, 1.24, -.88, .44, .44, .44, .03), K(e, 9067058, -5.42, 1.24, -.88, .45, .06, .45, .01);
	fl(e, 3989386, -5.42, 1.29, -.3, .17, .17, .54, 12);
	for (let y of [1.12, 1.46]) fl(e, T, -5.42, y, -.3, .175, .175, .035, 12);
	// ---------- proa: corrimão de inox, cunho e corda ----------
	for (let sg of [-1, 1]) {
		let q = [[2.3, 1.6, sg * 1.38], [3.3, 1.68, sg * 1.08], [3.9, 1.8, sg * .6], [4.12, 1.83, 0]];
		hl(e, C.steel, q, .036, 16);
		for (let [x, y, z] of q.slice(0, 3)) pl(e, T, [x, mmChDeckY(x), z], [x, y, z], .026);
	}
	pl(e, T, [4.12, mmChDeckY(4.12), 0], [4.12, 1.83, 0], .026);
	ml(e, 15261120, 3.35, mmChDeckY(3.35) + .04, -.55, .15, .045).rotation.x = PI / 2, ml(e, 15261120, 3.35, mmChDeckY(3.35) + .1, -.55, .1, .04).rotation.x = PI / 2;
	K(e, T, 3.6, mmChDeckY(3.6) + .05, .65, .26, .06, .08, .02);
	// banquinho (personalizável, igual ao Farol), cabide da vara e base da escotilha
	let f = t.bench || 0, p = [l_, 1090457, 14168882, 3225955][f];
	if (fl(e, o_, 1.38, 1.19, 0, .143, .21, .415), fl(e, u_, 1.38, 1.036, 0, .335, .34, .085), K(e, i_, 1.38, 1.352, 0, .786, .13, .889, .053), f) {
		K(e, s_, 1.38, 1.408, 0, .81, .076, .91, .038), K(e, p, 1.38, 1.486, 0, .804, .143, .907, .068), K(e, p, 1, 1.747, 0, .156, .656, .892, .077).rotation.z = .14;
		for (let z of [-.33, .33]) G(e, u_, .915, 1.796, z, .037);
	} else for (let j = -1; j <= 1; j++) K(e, l_, 1.38 + j * .253, 1.45, 0, .238, .125, .869, .03);
	fl(e, u_, 1.79, 1.016, -.48, .18, .186, .074), pl(e, o_, [1.79, 1.022, -.48], [1.924, 1.506, -.48], .109), pl(e, u_, [1.912, 1.46, -.48], [1.924, 1.51, -.48], .12), K(e, u_, 2.175, 1.008, .672, .87, .074, .908, .036), K(e, i_, 2.175, 1.05, .672, .801, .036, .826);
}
function mmChDoor(t, e) {
	let n = al(t, -.72, 1.064, .64);
	n.name = "cabin-door", K(n, 11892286, .47, .99, 0, .92, 1.98, .08, .03);
	for (let j = -1; j <= 1; j++) K(n, 13208142, .47 + j * .29, .66, .045, .25, 1.1, .02, .01);
	K(n, mmChC.trim, .47, 1.55, .05, .46, .52, .03, .07), K(n, mmChC.glass, .47, 1.55, .062, .36, .42, .03, .06), K(n, 12577266, .4, 1.62, .08, .05, .2, .01, .01).rotation.z = .5;
	G(n, u_, .82, .95, .07, .045), K(n, u_, .82, .95, .05, .05, .16, .03, .02), yl(n);
	n.mmHinge = (N) => {
		n.rotation.y = 1.75 * N;
	};
	let r = al(t, 2.175, 1.075, .254);
	r.name = "hold-hatch", K(r, c_, 0, 0, .408, .797, .065, .81, .027);
	for (let x of [-.25, 0, .25]) K(r, l_, x, .04, .413, .233, .025, .769);
	return K(r, i_, 0, .083, .69, .229, .068, .054), yl(r), {
		door: n,
		lid: r
	};
}
function mmChalanaLive(t, e) {
	let L = {}, g = (name, x, y, z) => {
		let q = al(t, x, y, z);
		return q.name = name, q;
	};
	// persianas de enrolar (descem na chuva): scale.y vai de .08 (enrolada) a 1 (fechada)
	L.blinds = [];
	for (let x of [-3.2, -2.25, -1.3]) {
		let q = g("chalana-blind", x, 2.92, .67);
		K(q, 16769450, 0, -.33, 0, .74, .66, .02, .01);
		for (let j = 0; j < 5; j++) K(q, 15255121, 0, -.06 - j * .13, .012, .74, .03, .01);
		yl(q), q.scale.y = .08, L.blinds.push(q);
		let rr = g("chalana-blind-roll", x, 2.92, .67);
		fl(rr, 15255121, 0, 0, 0, .04, .04, .78, 10).rotation.z = Math.PI / 2, yl(rr);
	}
	// cortininhas (dentro, nos lados da janela)
	L.curtains = [];
	for (let x of [-3.2, -2.25, -1.3]) for (let s of [-1, 1]) {
		let q = g("chalana-curtain", x + .3 * s, 2.92, .5);
		G(q, s < 0 ? 16092341 : 16773837, 0, -.3, 0, .1, .32, .03, 8), yl(q), L.curtains.push(q);
	}
	// lampião ao lado da porta
	L.lamp = g("chalana-lamp", ...mmChPts.lamp);
	{
		// armação escura + vidro apagado + vidro aceso (o jogo troca um pelo outro)
		let fr = al(L.lamp), off = al(L.lamp), on = al(L.lamp);
		fl(fr, i_, 0, .14, 0, .05, .1, .06, 8), fl(fr, i_, 0, -.13, 0, .08, .06, .04, 8), pl(fr, i_, [0, .17, 0], [0, .17, -.12], .015), yl(fr);
		G(off, 12436385, 0, 0, 0, .09, .13, .09, 10), G(off, 7300660, 0, -.03, .02, .025, .04, .025, 6), yl(off);
		G(on, 16775351, 0, 0, 0, .095, .135, .095, 10), G(on, 16777215, 0, -.02, .03, .04, .06, .04, 8), yl(on);
		on.visible = !1, L.lampOff = off, L.lampOn = on;
	}
	// sino
	L.bell = g("chalana-bell", ...mmChPts.bell);
	pl(L.bell, i_, [0, .15, 0], [0, .08, 0], .012), fl(L.bell, u_, 0, -.04, 0, .05, .12, .18, 12), G(L.bell, u_, 0, .05, 0, .06, .05, .06, 10), G(L.bell, i_, 0, -.15, 0, .03, .03, .03, 6), yl(L.bell);
	// âncora no costado da popa (desce ao chegar no ponto)
	L.anchor = g("chalana-anchor", -5.35, .64, 1.62);
	pl(L.anchor, 9677748, [0, .3, 0], [0, -.3, 0], .035), pl(L.anchor, 9677748, [-.16, .18, 0], [.16, .18, 0], .03), hl(L.anchor, 9677748, [[-.24, -.1, 0], [-.18, -.3, 0], [0, -.38, 0], [.18, -.3, 0], [.24, -.1, 0]], .035, 8), ml(L.anchor, 9677748, 0, .36, 0, .06, .02), yl(L.anchor);
	// corrente (do convés até a âncora: estica quando ela desce) e respingos na água
	L.chain = g("chalana-chain", -5.35, 1.0, 1.62);
	fl(L.chain, 3816772, 0, -.5, 0, .026, .026, 1, 6);
	for (let j = 0; j < 9; j++) K(L.chain, 10133674, 0, -.055 - j * .11, 0, j % 2 ? .03 : .085, .085, j % 2 ? .085 : .03, .01);
	yl(L.chain), L.chain.scale.y = .001, L.chain.visible = !1;
	L.splash = g("chalana-splash", -5.35, .3, 1.62), L.drops = [];
	for (let j = 0; j < 7; j++) {
		let q = al(L.splash);
		G(q, j % 3 ? 15201279 : 16777215, 0, 0, 0, .05, .07, .05, 6), yl(q), L.drops.push(q);
	}
	L.ring = al(L.splash), ml(L.ring, 15201279, 0, 0, 0, .2, .025).rotation.x = Math.PI / 2, yl(L.ring), L.splash.visible = !1;
	// roupinhas no varal
	L.clothes = [];
	[[-3.3, 16092341, "shirt"], [-2.85, 1540003, "sock"], [-2.5, 16766011, "shirt"], [-2.12, 15417121, "sock"]].forEach(([x, col, k]) => {
		let q = g("chalana-clothes", x, 4.6, -1.32);
		k === "shirt" ? (K(q, col, 0, -.2, 0, .34, .34, .03, .03), K(q, col, -.2, -.07, 0, .13, .13, .03, .02), K(q, col, .2, -.07, 0, .13, .13, .03, .02)) : (K(q, col, 0, -.14, 0, .1, .26, .03, .02), K(q, col, .05, -.27, 0, .19, .09, .03, .02));
		G(q, 16773837, 0, 0, .02, .03, .03, .03, 6), yl(q), L.clothes.push(q);
	});
	// vasinhos na beira do terraço (balançam com o vento)
	L.pots = [];
	[[-3.75, 16725568], [-2.25, 16766011], [-1.55, 16092341]].forEach(([x, col]) => {
		let q = g("chalana-pot", x, 3.62, .62);
		fl(q, 11879471, 0, .1, 0, .12, .09, .2, 12), G(q, 4882250, 0, .25, 0, .14, .1, .14, 10);
		for (let j = 0; j < 3; j++) G(q, col, -.08 + j * .08, .33 + (j % 2) * .04, .04, .05, .05, .04, 8);
		yl(q), L.pots.push(q);
	});
	// varas extras (aparecem quando o porta-vara é comprado e a vara equipada)
	L.rods = [mmChPts.rod1, mmChPts.rod2].map(([x, y, z], k) => {
		let q = g("chalana-rod", x, y, z), [c0, c1, c2] = mmChRodCols(e.rodSt?.[k] ?? 0);
		pl(q, c2, [0, -.15, 0], [0, .3, 0], .03), pl(q, c0, [0, .3, 0], [0, 1.75, 0], .02, .012), K(q, c1, 0, .02, .06, .08, .1, .1, .02), G(q, c1, 0, .04, .1, .045);
		for (let j = 1; j < 5; j++) ml(q, s_, 0, .3 + j * .35, 0, .03, .008).rotation.y = Math.PI / 2;
		return yl(q), q.rotation.set(k ? .3 : -.12, 0, k ? .72 : .48), q.visible = (e.rods || 0) > k, q;
	});
	return L;
}
function mmChRodCols(i) {
	return [[x_, D_, M_], [16764523, 7361323, 12546599], [16725346, A_, 11674180], [5172986, 9970428, 4072303]][i] || [x_, D_, M_];
}
const mmChP0 = [-.25, 1.64, -.436];
const mmChWalkV = 1.15;
const mmChClimbV = .85;
const mmChTurn = .55;
function mmChHash(a, b = 0) {
	let x = (Math.floor((a || 0) * 997) ^ Math.imul(b + 1, 668265261)) | 0;
	x = Math.imul(x ^ x >>> 15, 739982445), x = Math.imul(x ^ x >>> 12, 695872825), x ^= x >>> 15;
	return (x >>> 0) / 4294967296;
}
function mmChTrack(steps, p0 = mmChP0, h0 = Math.PI / 2) {
	let S = [], t = 0, p = p0, odo = 0, hy = 0, wrap = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI)), H = h0;
	for (let s of steps) {
		let g = { t0: t, a: p, b: p, odo, hy, kind: "hold", look: s.look, sweep: s.sweep || 0, spy: s.spy || 0, lean: s.lean || 0, care: s.care || 0, lamp: s.lamp || 0 }, h;
		if (s.hold != null) g.t1 = t + s.hold, h = s.look;
		else {
			let dx = s.to[0] - p[0], dz = s.to[2] - p[2], len = s.climb ? Math.abs(s.to[1] - p[1]) : Math.hypot(dx, dz);
			Object.assign(g, { b: s.to, len, kind: s.climb ? "climb" : "walk", back: !!s.back, t1: t + (s.dur ?? len / (s.climb ? mmChClimbV : mmChWalkV)) });
			h = s.climb ? Math.PI / 2 : s.face ?? Math.atan2(-dz, dx);
			s.climb ? hy += len : odo += (s.back ? -1 : 1) * len, p = s.to;
		}
		g.H = H = H + wrap(h - H), S.push(g), t = g.t1;
	}
	return { S, T: t, p0, h0 };
}
function mmChRaw(K, t) {
	let S = K.S, s = t <= 0 ? null : S.find((e) => t < e.t1);
	if (!s) return { p: K.p0, kind: "hold", odo: t <= 0 ? 0 : S.at(-1).odo, hy: t <= 0 ? 0 : S.at(-1).hy, s: null };
	let f = nl((t - s.t0) / Math.max(1e-6, s.t1 - s.t0)), p = [0, 1, 2].map((i) => s.a[i] + (s.b[i] - s.a[i]) * f);
	return { p, kind: s.kind, f, s, odo: s.odo + (s.kind === "walk" ? (s.back ? -1 : 1) * s.len * f : 0), hy: s.hy + (s.kind === "climb" ? s.len * f : 0) };
}
function mmChPose(K, t) {
	let x = 0, y = 0, z = 0, ww = 0, cw = 0, sw = 0, W0 = 0;
	for (let k = -3; k <= 3; k++) {
		let w = 4 - Math.abs(k), q = mmChRaw(K, t + k * .1);
		x += w * q.p[0], y += w * q.p[1], z += w * q.p[2], ww += w * (q.kind === "walk"), cw += w * (q.kind === "climb"), W0 += w;
		q.s?.spy && (sw += w * W(q.f * (q.s.t1 - q.s.t0) / .9) * W((1 - q.f) * (q.s.t1 - q.s.t0) / .9));
	}
	let q = mmChRaw(K, t), th = K.h0, lean = 0, look = 0;
	K.S.forEach((s, i) => {
		let d = s.H - (i ? K.S[i - 1].H : K.h0);
		d && (th += d * W(i ? (t - s.t0) / mmChTurn + .5 : t / mmChTurn));
	});
	if (q.s?.kind === "hold") {
		let d = q.s.t1 - q.s.t0, n = Math.max(1, Math.round(d / 7)), e = W(q.f * d / .8) * W((1 - q.f) * d / .8);
		th += q.s.sweep * Math.sin(2 * Math.PI * n * q.f), lean = q.s.lean * e, look = e;
	}
	// perto da escada a altura não é suavizada: quem dá o ritmo do corpo são os pés (mmChClimbAt)
	// na escada: u = quanto já subiu (na descida, o mesmo movimento ao contrário)
	let cs = q.s?.kind === "climb" ? q.s : null, cl = cs && { u: cs.b[1] > cs.a[1] ? q.hy - cs.hy : cs.len - (q.hy - cs.hy), H: cs.len, base: Math.min(cs.a[1], cs.b[1]) };
	return { x: x / W0, y: cw ? q.p[1] : y / W0, z: z / W0, ww: ww / W0, cw: cw / W0, spy: sw / W0, odo: q.odo, hy: q.hy, cl, th, lean, look, care: q.s?.care ? look : 0, lamp: q.s?.lamp ? look : 0, hold: q.s?.kind === "hold" ? q.s : null };
}
var mmChRungTop = 1.687 + 2.39;
function mmChRig(R, P) {
	if (!R || R.man !== P.man || R.head !== P.head || R.boat !== P.boat) return P;
	return Object.assign(R, P);
}
function mmChClimbAt(u, H) {
	let s = -.3 + u * (H + .3) / H, b = (s + Math.sqrt(s * s + .0064)) / 2 - .0052 * (1 - u / H),
		lv = (k) => k < 0 ? 0 : .29 + .3 * k, seq = [[-1, 0, 2, 4, 6, 7], [-1, 1, 3, 5, 7]],
		feet = seq.map((L, f) => {
			for (let i = 0; i < L.length - 1; i++) {
				let s0 = -.3 + .3 * (2 * i + f), g = W((s - s0) / .28);
				if (s < s0 + .28 || i === L.length - 2) return { y: lv(L[i]) + (lv(L[i + 1]) - lv(L[i])) * g, back: .09 * Math.sin(Math.PI * nl((s - s0) / .28)), on: L[g > .5 ? i + 1 : i] };
			}
		});
	return { b, feet };
}
function mmChLegs(odo, env, hy, cw) {
	let amp = .41, ph = odo / 1.3, leg = (sd) => {
		let u = ((ph + (sd > 0 ? 0 : .5)) % 1 + 1) % 1;
		if (u < .5) return [amp * (1 - 4 * u), 0];
		u = (u - .5) * 2;
		return [amp * (((-8 * u + 12) * u - 2) * u - 1), Math.sin(Math.PI * u) ** 2];
	}, c0 = -.075, foot = (da, db) => {
		let a = -1.47 + da, c = a + 1.395 + db;
		return .17 + .488 * Math.sin(a) + .083 * Math.sin(c) - .367 * Math.cos(c) + .08 * Math.sin(c0) - .069 * Math.cos(c0) - .045;
	}, e = env * (1 - cw), legs = [-1, 1].map((sd) => {
		let [o, l] = leg(sd);
		return { sd, da: Math.asin(e * o) + .25 * e * l, db: -1.1 * e * l };
	});
	return { legs, j: e * leg(1)[0] / amp, g: (1 - cw) * .813 * (foot(0, 0) - Math.min(...legs.map((q) => foot(q.da, q.db)))) };
}
function mmChCabin(A) {
	let y = 1.687, pts = [[-.55, y, .02], [-1.3, y, -.08], [-2.25, y, -.08], [-3.2, y, -.08], [-.55, y, .02], mmChP0], len = 0, p = mmChP0;
	for (let q of pts) len += Math.hypot(q[0] - p[0], q[2] - p[2]), p = q;
	let free = A - len / mmChWalkV - .8;
	if (free < 2.4) return null;
	let [a, b, c] = [.28, .24, .48].map((k, i) => Math.min([3.5, 3, 6][i], free * k)), L = -Math.PI / 2;
	return mmChTrack([{ hold: .4, look: Math.PI / 2 }, { to: pts[0] }, { to: pts[1] }, { hold: a, look: L, lean: -.06 }, { to: pts[2] }, { hold: b, look: L, sweep: .25 }, { to: pts[3] }, { hold: c, look: L, lean: -.08, sweep: .2 }, { to: pts[4] }, { to: pts[5] }, { hold: .4, look: Math.PI / 2 }]);
}
function mmChSpy(A, sx, sz) {
	let y = 1.687, Y = 4.29, Yc = mmChRungTop, P = Math.PI / 2, go = [{ hold: .4, look: P }, { to: [-.25, y, .25] }, { to: [-.25, y, 1.12] }, { to: [-4.46, y, 1.2] }, { hold: .35, look: P }, { to: [-4.46, Yc, 1.2], climb: 1 }, { to: [-4.46, Y, .5] }],
		top = sx < -3 ? [] : [{ to: [-4.0, Y, .05] }, { to: [-2.35, Y, .0] }], back = [...top].reverse(),
		trip = (look) => mmChTrack([...go, ...top, { to: [sx, Y, sz] }, { hold: look, look: .08, sweep: .32, spy: 1 }, ...back, { to: [-4.46, Y, .5] }, { hold: .45, look: P }, { to: [-4.46, Yc, 1.2], face: P, back: 1 }, { to: [-4.46, y, 1.2], climb: 1 }, { to: [-.25, y, 1.12] }, { to: [-.25, y, .25] }, { to: mmChP0 }, { hold: .4, look: P }]),
		look = Math.min(18, A - trip(0).T);
	return look >= 4 ? Object.assign(trip(look), { door: 1 }) : null;
}
function mmChTrip(P, dur) {
	let key = P.start + ":" + dur;
	if (mmChTrip.k === key) return mmChTrip.v;
	let A = dur - 1.7, r = mmChHash(P.start, 3), K = dur >= 26 && r < .5 ? mmChSpy(A, -1.9, .32) || mmChSpy(A, -3.55, .22) : null;
	K || !(dur >= 26 || r < .7) || (K = mmChCabin(A));
	return mmChTrip.k = key, mmChTrip.v = K;
}
function mmChSnack(n, R, P) {
	let h = R.apple, k = n.mmCup === h && P ? Math.floor(mmChHash(P.start, 7) * 3) : 0;
	if (!k && !R.sn) return;
	if (!R.sn) {
		let b = al(h), w = al(h);
		hl(b, 16769357, [[-.19, .1, 0], [-.08, -.02, 0], [.07, -.04, 0], [.2, .05, 0]], .05, 8), G(b, 7029798, -.2, .11, 0, .025), G(b, 7029798, .21, .06, 0, .02), yl(b);
		K(w, 14723168, 0, -.05, 0, .28, .05, .22, .015), K(w, 6735416, 0, -.015, 0, .31, .025, .25), K(w, 16766011, .01, .01, 0, .29, .02, .23), K(w, 15893368, -.01, .03, 0, .28, .025, .21), K(w, 14723168, 0, .065, 0, .28, .05, .22, .015), yl(w);
		R.sn = [b, w];
	}
	h.children[0].visible = !k, R.sn[0].visible = k === 1, R.sn[1].visible = k === 2;
}
function mmChScope(s) {
	let q = al(s, -.239, .03, .6), g = al(q);
	g.rotation.x = Math.PI / 2;
	fl(g, u_, 0, .06, 0, .06, .06, .12, 8), fl(g, 5913122, 0, .29, 0, .08, .072, .36, 8), fl(g, u_, 0, .48, 0, .088, .088, .05, 8), fl(g, u_, 0, .65, 0, .1, .088, .3, 8), fl(g, i_, 0, .805, 0, .105, .105, .025, 8);
	return yl(q), q.visible = !1, q;
}
const mmChBench = [1.38, 1.502, .014];
function mmChRodTrack(k) {
	let y = 1.687, at = k ? [-4.8, y, 1.15] : [-5.15, y, 1.08], rod = k ? mmChPts.rod2 : mmChPts.rod1, look = Math.atan2(-(rod[2] - at[2]), rod[0] - at[0]);
	return mmChTrack([{ hold: .5, look: 0 }, { to: [1.38, y, .36], dur: 1.2, face: -.7 }, { to: [1.05, y, 1.1] }, { to: [at[0] + .6, y, 1.12] }, { to: at }, { hold: 3.8, look, care: 1, sweep: .12 },
		{ to: [at[0] + .6, y, 1.12] }, { to: [1.05, y, 1.1] }, { to: [1.38, y, .36] }, { to: mmChBench, dur: 1.2, face: 0 }, { hold: .5, look: 0 }], mmChBench, 0);
}
function mmChCare(t, R) {
	let P = globalThis.mmGame?.p, w = P?.phases?.wait;
	if (!w) return null;
	let key = P.start + ":" + w;
	if (R.careK === key) return R.careV;
	R.careK = key, R.careV = null;
	R.rodObjs ??= R.boat.children.filter((q) => q.name === "chalana-rod");
	let rods = R.rodObjs.filter((q) => q.visible).length;
	if (!rods || mmChHash(P.start, 13) >= .45) return null;
	let k = rods > 1 && mmChHash(P.start, 19) < .5 ? 1 : 0, K = mmChRodTrack(k), T = K.T,
		w0 = t.t - t.elapsed, a = 4 + (18 - (w0 + 4) % 40 + 40) % 40, dp = P.dropPhase, nap = dp < 2.7 ? 34 + dp * 12 : Infinity, cof = dp <= 5.16 && a + 11 <= Math.min(w - 2, nap), s0 = 6 + 8 * mmChHash(P.start, 17);
	cof && s0 + T > a - 1.5 && s0 < a + 11.5 && (s0 = a + 11.5);
	return s0 + T > Math.min(w - 5, nap - 2) ? null : R.careV = Object.assign(K, { s0, rod: R.rodObjs[k] });
}
function mmChPre(t, a, R) {
	let el = t.elapsed || 0, J = null;
	if (a === "wait" && !t.sharkLine && !globalThis.mmChStill) for (let K of [mmChCare(t, R), mmChLampJob(t, R)]) K && el > K.s0 && el < K.s0 + K.T && (J = K);
	if (!(R.care = J)) return;
	let tt = el - J.s0;
	return R.careE = .145 * Math.min(W(tt / .8), W((J.T - tt) / .8));
}
function mmChMan(t, n, a, x, R) {
	let P = globalThis.mmGame?.p;
	mmChSnack(n, R, P);
	R.scope && (R.scope.visible = !1);
	if (!P || globalThis.mmChStill) return;
	let K = null, tt = 0;
	if (a === "travel") K = mmChTrip(P, P.phases?.travel || 0), tt = (t.elapsed || 0) - .7;
	else if (a === "wait" && R.care) K = R.care, tt = (t.elapsed || 0) - K.s0;
	if (!K || tt <= 0 || tt >= K.T) return;
	let q = mmChPose(K, tt), o = R.man, s = R.head, L = mmChLegs(q.odo, q.ww, q.hy, q.cw), V3 = R.arms.position.constructor,
		sit = K === R.care, D = sit ? nl((q.y - 1.502) / .185) : 1, ee = sit ? W(R.careE / .145) : 1;
	R.gv || (R.gv = new V3(), R.tv = new V3(), R.scope = mmChScope(s));
	o.visible = !0, R.ex.inside = !1;
	o.position.set(q.x, q.y + L.g * D, q.z), o.rotation.y = q.th, o.rotation.z = o.rotation.z * (1 - D) + D * (-.079 + .048 * L.j - .12 * q.cw + q.lean);
	// escada: o corpo sobe no ritmo dos pés; cada pé vai até o degrau (cinemática inversa da perna)
	let CL = q.cl && mmChClimbAt(q.cl.u, q.cl.H);
	if (CL) {
		o.position.y += q.cl.base + CL.b - (q.cl.base + q.cl.u);
		o.updateMatrixWorld(!0);
		let P = o.parent, l1 = .488, l2 = .3763, zf = o.position.z - .084;
		L.legs.forEach((g) => {
			let f = CL.feet[g.sd > 0 ? 0 : 1], z = (f.y < .29 ? rl(zf, 1.04, f.y / .29) : 1.04) + f.back,
				v = o.worldToLocal(P.localToWorld(R.tv.set(o.position.x, q.cl.base - .557 + f.y, z))), x = v.x, y = v.y - .17,
				d = nl(Math.hypot(x, y), .2, l1 + l2 - 1e-4), A = Math.atan2(y, x) + Math.acos(nl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)),
				C = Math.atan2(y - l1 * Math.sin(A), x - l1 * Math.cos(A)) + 1.3484;
			g.da = A + 1.47, g.db = C - A - 1.395;
		});
	}
	R.legs(D, L.j, L);
	sit ? s.rotation.y = rl(s.rotation.y, 1.51, D) : s.rotation.x -= .25;
	q.hold && !q.spy && !q.care && (s.rotation.y += .3 * q.look * Math.sin(2 * Math.PI * (tt - q.hold.t0) / 3.1));
	let gv = R.gv.set(.21 - .24 * L.j, .108, .493);
	// braços: soltos ao andar; os dois à frente na escada; o outro braço meio baixo com a luneta ou na vara
	R.joint.rotation.z = rl(R.joint.rotation.z, rl(rl(rl(rl(rl(-.54 - .24 * L.j, .9, q.cw), -.3, q.spy), -.8, K.door || sit ? 0 : q.look), -.25, q.care), .12, q.lamp), ee);
	// alvos da mão em coordenadas do corpo (ou da cabeça/da vara), passados para o espaço do braço
	s.updateWorldMatrix(!0, !1), R.arms.updateWorldMatrix(!0, !1);
	let arm = (from, x, y, z) => (from.updateWorldMatrix(!0, !1), R.arms.worldToLocal(from.localToWorld(R.tv.set(x, y, z))));
	if (CL) {
		// mãos nos degraus: seguram um degrau enquanto o corpo sobe e passam para o de cima
		let yb = q.cl.base + CL.b, v = (yb + 1.16 - 1.3) / .3, m = Math.floor(v), hy = Math.min(4.1, 1.33 + .3 * (m + W((v - m - .75) / .25))),
			w = o.parent.worldToLocal(o.localToWorld(R.tv.set(.32, 1.3, .2)));
		w.y = hy, gv.lerp(R.arms.worldToLocal(o.parent.localToWorld(w)), q.cw);
	} else q.cw > .01 && gv.lerp(arm(o, .32, 1.3, .2), q.cw); // pé da escada
	!K.door && !sit && q.look > .01 && gv.lerp(arm(o, .3, .55, .3), q.look); // mão por dentro, abaixo do parapeito
	q.care > .01 && gv.lerp(arm(K.rod, 0, .42 + .07 * Math.sin(2 * Math.PI * (tt - q.hold.t0) / 1.4), 0), q.care); // ajeitando a vara extra
	if (q.lamp > .01) {
		// acendendo o lampião: a mão vai até o vidro; na metade da parada ele acende
		R.lampObj ??= R.boat.getObjectByName("chalana-lamp");
		let hf = (tt - q.hold.t0) / (q.hold.t1 - q.hold.t0);
		R.lampObj && gv.lerp(arm(R.lampObj, .06, -.08 + .04 * Math.sin(2 * Math.PI * hf * 2), .16), q.lamp);
		hf > .5 && (mmChLamp.lit = !0, mmChLamp.dark = 0);
	}
	if (q.spy > .01) R.scope.visible = !0, R.scope.scale.setScalar(Math.max(.01, q.spy)), gv.lerp(arm(s, -.239, -.08, 1.06), q.spy);
	n.coffee = ee, n.turn = 0, n.grip = gv;
	K.door ? R.door.mmHinge?.(W((1.05 - Math.hypot(q.x + .25, q.z - .63)) / .45)) : R.door.mmHinge?.(0);
}
const mmChLamp = { lit: !1, init: !1, dark: 0, k: 0 };
function mmChLampTrack() {
	let y = 1.687, at = [.8, y, 1.1], lp = mmChPts.lamp, look = Math.atan2(-(lp[2] - at[2]), lp[0] - at[0]);
	return mmChTrack([{ hold: .5, look: 0 }, { to: [1.38, y, .36], dur: 1.2, face: -.7 }, { to: [1.05, y, 1.1] }, { to: at }, { hold: 2.6, look, lamp: 1 },
		{ to: [1.05, y, 1.1] }, { to: [1.38, y, .36] }, { to: mmChBench, dur: 1.2, face: 0 }, { hold: .5, look: 0 }], mmChBench, 0);
}
function mmChLampJob(t, R) {
	let P = globalThis.mmGame?.p, w = P?.phases?.wait;
	if (!w) return null;
	let key = P.start + ":" + w, need = mmChLamp.init && !mmChLamp.lit && (t.weather?.light || 0) > .15;
	// já marcado: só vai se ainda precisar (ou se já saiu do banco)
	if (R.lampK === key) return R.lampV && (need || (t.elapsed || 0) > R.lampV.s0) ? R.lampV : null;
	if (!need || (t.weather?.light || 0) <= .2) return null;
	R.lampK = key, R.lampV = null;
	let K = mmChLampTrack(), T = K.T, el = t.elapsed || 0, w0 = t.t - el, a = 4 + (18 - (w0 + 4) % 40 + 40) % 40, dp = P.dropPhase,
		nap = dp < 2.7 ? 34 + dp * 12 : Infinity, cof = dp <= 5.16 && a + 11 <= Math.min(w - 2, nap), C = mmChCare(t, R), s0 = Math.max(el + .4, 1.2);
	for (let k = 0; k < 3; k++) cof && s0 + T > a - 1.5 && s0 < a + 11.5 && (s0 = a + 11.5), C && s0 + T > C.s0 - .5 && s0 < C.s0 + C.T + .5 && (s0 = C.s0 + C.T + .5);
	return s0 + T > Math.min(w - 4, nap - 2) ? null : R.lampV = Object.assign(K, { s0 });
}
function mmSmoother(root, sh, fo) {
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
function V_(e = {}) {
	let t = al(), n = al(t), r = !!e.cabin;
	r ? (e.chalana ? mmChalana(n, e, I_(e)) : h_(n, e, I_(e))) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);
	let mmCL = r && e.chalana ? mmChalanaLive(t, e) : null;
	let i = r ? e.chalana ? mmChDoor(t, e) : g_(t, e) : null, a = r ? e.chalana ? al(t, ...mmChPts.flag) : al(t, -2.448, 5.09, .3) : al(t, -2.34, 2.55, -.42);
	mmSuitOf(e) ? mmSuitFlag(a, e.suit) : R_(a, e.flag, e.ink?.flag), yl(a);
	let o = al(t, .012, 1.004, .05), { head: s, arms: c, eyes: l, upper: u, lower: d, ribbon: f, brows: p } = z_(o, e);
	yl(l, o), yl(p, o), s.remove(l, p), yl(u, o), yl(d, o), c.remove(u, d), yl(s, o), yl(c, o), yl(f, o), o.remove(s, c, f), yl(o), o.add(s, f), s.add(l, p), f.children[0].geometry.translate(.34, -.864, -.359), f.position.set(-.34, .864, .359);
	let m = y_(u, d, c, s, e.winter && e.hood && !mmSuitOf(e), mmSuitOf(e) ? e.suit < 3 : e.hat === 3), h = al(o, .05, .66, 0);
	c.position.set(-.05, -.66, 0), h.add(c), s.name = "fisher-head", s.scale.setScalar(.89), s.position.y = 1.35;
	let g = al(c, .697, .62, .312), _ = B_(g, e.rod, mmSuitOf(e) ? mmSuits[e.suit].rod : e.ink?.rod);
	yl(g);
	let v = il(), y = g.children[0].geometry.attributes.position, b = y.array.slice(), x = a.children[0].geometry.attributes.position, S = x.array.slice();
	for (let e of [x, y]) e.setUsage(tt);
	t.traverse((e) => {
		if (!e.isMesh) return;
		let { color: t, position: r } = e.geometry.attributes;
		for (let i = 0; i < t.count; i++) {
			let a = r.getX(i), o = r.getY(i), c = .83 - .16 * W(a * .6 + .18);
			e.parent === s && (c *= .66 + .49 * W((o - .09) * 5)), e.parent === n && (c *= .54 + .53 * W(o)), t.setXYZ(i, t.getX(i) * c + .003, t.getY(i) * c + .02, t.getZ(i) * c * .83 + .024);
		}
	});
	let C = !1, w = new ur(), T = {
		sleep: 0,
		surprise: 0,
		origin: il(),
		mist: 0,
		mouth: il(),
		side: 1
	}, E = r ? null : Ug(t, e, c, s, o, l, h, T), D = b_(), O = {
		head: s,
		man: o,
		eyes: l,
		brows: p,
		joint: h,
		pole: g,
		expression: T
	}, k = r ? v_(t, e, O, c, __(o, e), i) : null, A = {
		greet: 0,
		offer: 0,
		warm: 0,
		hat: 0,
		cycle: 0
	}, mmS = mmSmoother(t, u, d);
	return {
		boat: t,
		mmS: mmS,
		mmCL: mmCL,
		expression: T,
		update(n, i, u, d, p, j, M = 0, N = 0, P = 0, F = null, ee = null, te = 0, ne = 0, re = null) {
			mmS.pre();
			let { sea: ie = 0, storm: ae = 0, shock: oe = 0, wonder: se = 0, brace: ce = 0, night: le = 0 } = p?.weather || {};
			r && g.parent !== c && (c.add(g), g.rotation.set(0, -.188, 0), g.scale.setScalar(1));
			let ue = j === "hold" ? H(V * W(M * 2)) * (p?.miss ? -1.42 : 1) : 0, de = p?.miss ? 0 : j === "reel" ? W((M - .5) * 2.45) : j === "hold" ? 1 - W(M * 4.2) : 0, fe = j === "bite" ? H(M * 6 * V) * H(V * M) : 0, pe = j === "reel" ? H(M * V) * U(M * V * 5) : 0, me = j === "cast" ? H(Math.PI * W(M * 2.1)) - .58 * H(Math.PI * W((M - .27) * 2)) : 0, I = j === "reel" ? H(V * W(M * 1.55)) : 0, he = Math.max(-u, 0) + I * .64, ge = .105 * H(n * 1.23) * .18 + .17 * u + .12 * me + .115 * I + .04 * pe + .034 * fe + .204 * oe - .11 * se - .135 * ae - .12 * ce + .074 * ue;
			t.rotation.order = "YXZ", t.rotation.y = -.22 + .067 * H(n * .48) + d * .068, t.rotation.x = p?.roll ?? 0, t.rotation.z = p?.pitch ?? 0;
			let _e = te * (j === "bite" ? W(M * 4) : j === "reel" ? 1 - W((M - .5) * 2.4) : 0), ve = _e * (.71 + .29 * U(n * 9)), ye = .028 + .57 * ve + .96 * he + .081 * pe + .084 * ie + .09 * oe + .12 * (1 - i);
			for (let e = 0; e < y.count; e++) {
				let t = Math.max(0, b[e * 3] / 3.6);
				y.setXY(e, b[3 * e] - .31 * ye * t ** 3, b[e * 3 + 1] - ye * t ** 2);
			}
			y.needsUpdate = !0;
			let be = re?.wind?.power ?? ae;
			f.rotation.z = .12 * H(n * 3.8) - be * (.63 + .16 * U(n * 7.61)), f.rotation.x = .16 * U(n * 3.73) - be * .18;
			for (let e = 0; e < x.count; e++) {
				let t = S[e * 3];
				x.setXYZ(e, t, S[3 * e + 1] + (.045 + .102 * be) * t * H(n * 8 + t * 6 + H(n * 6) * be), S[3 * e + 2] + t * (.12 + .13 * be) * H(8 * t + n * 7));
			}
			x.needsUpdate = !0, a.rotation.z = .07 * U(n * 3.3) + .16 * (1 - d) * (1 - ae) - .18 * be, o.rotation.z = ge - t.rotation.z * .51 - .037 + .015 * H(n * 2) - t.rotation.z * ie * .35, s.rotation.order = "YXZ";
			let xe = W(1 - Math.abs((n + .28 * H(n * .7)) % 4.1 - 1.66) * 10);
			l.scale.y = (1 - .92 * xe) * (1 + .59 * oe + .34 * se + .31 * he - .32 * ae - .64 * ce), s.rotation.y = 1.06 + .19 * H(n * .67) + .065 * U(n * 1.7) - .92 * se - .22 * ue - .32 * ce - .14 * le - (r ? -.16 : 1.84) * de, s.rotation.x = .17 - .12 * d + .07 * H(n * 1.14) - .18 * I + .55 * se - .19 * oe - .22 * ue + .18 * ae + .25 * ce - .15 * le - .16 * ie * U(n * 1.6) - .34 * H(V * de) + de * (r ? .71 : .14), s.rotation.z = .047 * H(n * 2.16) - .18 * oe + .1 * ue + .12 * ae, h.rotation.z = .16 * (1 - i) + .285 * me + .225 * u + .083 * pe + .055 * fe + .14 * ue + .13 * ae + .145 * oe - .098 * se + .036 * H(n * 1.26), g.rotation.z = .78 + .255 * (1 - i) + .36 * me + .245 * u + .118 * pe + .12 * I + .078 * ue + .04 * fe + .089 * ie + .11 * oe + .03 * H(n * 1.63);
			let Se = (1 - (re?.visit?.wake || 0)) * (1 - W(Math.max(ae, p?.weather?.apparition || 0, ee?.strength || 0) * 3.5)), Ce = W(N / 1.55) - W((N - 1.6) / .54), we = W((N - 2.65) / 2.45), Te = Se * (.57 * Ce + we), Ee = j === "bite" ? P : 0, De = Te * (1 - W((Ee - .045) / .16)), Oe = Te * (W((Ee - .045) / .15) - W((Ee - .2) / .24)), ke = Te * H(V * W((Ee - .33) / .36)), Ae = H(n * 1.89), je = Oe - .29 * ke;
			if (o.rotation.z += De * (-.119 + .015 * Ae) + .218 * je, s.position.set(-.023 + .096 * De - .06 * je, 1.35 - De * (.115 + .024 * Ae) + .098 * je, 0), s.rotation.x = rl(s.rotation.x, .64 + .08 * Ae + .045 * H(n * 3.78), De) - .51 * je, s.rotation.y = rl(s.rotation.y, .94 + .045 * U(n * 1.89), De) - .19 * je, s.rotation.z += .095 * De - .156 * je, l.scale.y = rl(l.scale.y, .09, Te * (1 - W((Ee - .025) / .068))) + .92 * Oe, h.rotation.z += De * (-.072 + .018 * Ae) + .136 * je, g.rotation.z += -.062 * De + .097 * je, T.sleep = Se * we * (1 - W(Ee / .115)), T.surprise = Te * (W((Ee - .055) / .1) - W((Ee - .225) / .235)), ee) {
				let { id: e, age: t, duration: n, strength: r } = ee, i = W((t / n - .18) / .64), a = W(t / 1.25) * (1 - W((t - 3) / 1.7)), c = j === "wait" || j === "travel" ? 1 : .32, u = 1, d = 0, f = 0, p = 0, m = 0, g = 0;
				switch (e) {
					case "ship":
						u = 1.42 - 2.66 * i, d = -.12, f = -.16 + .03 * H(t * 11), p = .16 + .11 * a, g = a, m = .13;
						break;
					case "kraken":
						u = 1.21 * H(t * 1.31), d = .51 + .16 * U(t * 2.62), f = .19 * U(t * 1.31), p = .22 + .035 * H(t * 21), m = .21 + .045 * U(t * 17), g = Math.max(a, oe);
						break;
					case "whale":
						u = -1.28 + 2.62 * i, d = .59 + .39 * H(V * i), p = -.23, m = -.1, f = .12 * U(V * i);
						break;
					case "stars":
						u = .44 + .64 * H(t * 1.27), d = -.91 + .11 * U(t * 2.54), p = .17, f = .12 * H(t * 1.27);
						break;
					case "isle":
						u = 1.37 + .12 * H(t * .68), d = -.21 + .14 * U(t), p = -.16 - .065 * U(t), f = .16, m = -.075;
						break;
					case "sirens":
						u = 1.19 + .14 * H(t * 1.6), d = -.05 + .14 * H(t * 3.2), f = .27 * U(t * 1.6), p = .084 * H(t * 1.6), m = .055 * U(t * 3.2);
						break;
					case "vortex":
						u = 1.12 + .22 * U(t * 2.8), d = .44 + .12 * H(t * 2.8), f = -.22, p = .27 + .076 * H(t * 4.6), m = .23 + .042 * U(t * 4.6), g = a;
						break;
					case "stag":
						u = -1.1 + 2.52 * i, d = -.3, f = .11 * H(t * 1.3), p = .08;
						break;
					case "tusk":
						u = -1.34 + 2.61 * i, d = .22 + .14 * U(t), m = .12, p = -.15;
						break;
					case "palace":
						u = 1.34, d = -.42 + .14 * U(t), p = -.1, f = .15;
						break;
					case "fox":
						u = 1.17, d = .05 + .15 * H(t * 2.7), f = .25 * U(t), m = -.13;
						break;
					case "compass":
						u = .9 + .32 * H(t), d = -.5 + .17 * U(t), f = .23 * H(t);
						break;
					case "wyrm":
						u = -1.4 + 2.7 * i, d = .13 * U(t * 2), m = .28, p = .24 + .04 * H(19 * t), g = a;
						break;
					case "suns":
						u = .66 + .51 * H(t * .91), d = -.74, f = -.23, p = .17;
						break;
				}
				let _ = ee.step === 1 ? .43 : ee.step === 2 ? .7 : ee.step === 3 ? .88 : 1, v = r * _ * (.55 + .45 * c);
				p *= _, m *= _, g *= _, s.rotation.y = rl(s.rotation.y, u, v), s.rotation.x = rl(s.rotation.x, d, v), s.rotation.z += f * v, o.rotation.z += p * c * r, h.rotation.z += m * c * r, l.scale.y += r * (.24 + .5 * g), T.surprise = Math.max(T.surprise, r * g);
			}
			let Me = W((ne - .18) * 3) * (e.winter ? .19 : 1) * (.45 + .55 * U(n * 1.53)) * (1 - De), Ne = H(n * 31) * Me;
			o.rotation.z += .28 * ve - .11 * Me + .034 * Ne, s.rotation.z += .051 * Ne - .12 * ve, s.rotation.x += .16 * _e + .13 * Me, h.rotation.z += .15 * ve + .1 * Me + .028 * Ne, g.rotation.z += .085 * ve, l.scale.y *= 1 - .5 * ve;
			let Pe = F?.strength || 0, Fe = F?.kind === "ghost" ? Pe : 0;
			if (o.position.y = 1.004 + Fe * .042 * Math.abs(H(17 * n)), Pe && (s.rotation.x -= .45 * Pe, s.rotation.y += Pe * (Fe ? 1.26 * H(n * 2.4) - .8 : .69 * H(n * 1.6) - .42), s.rotation.z += .14 * Pe * U(n * 3), o.rotation.z += Fe * (.18 + .058 * H(38 * n)), l.scale.y += .74 * Pe, h.rotation.z += Fe * (.22 + .066 * U(n * 32)), T.surprise = Math.max(T.surprise, Fe * W(.6 + .6 * H(n * 3)))), re) {
				let e = (1 - De) * (j === "wait" || j === "travel" ? 1 : .32), t = Math.tanh(p.dp || 0) * e, n = Math.tanh((p.dy || 0) * .81) * e;
				o.rotation.z -= .099 * t, s.rotation.x -= .082 * n, s.rotation.z += .14 * t, s.position.y -= .048 * n, h.rotation.z += .055 * t;
			}
			let L = re ? D(re, F, De, O) : A;
			L.hand = null, r ? k(re, L, j, M) : E(re, L), m(n, L), r || (g.rotation.y = -.188), mmS.post(n, L), (r ? O : T).cupFix?.(L);
			let Ie = F?.kind === "rainbow" ? Pe : 0;
			if (Ie || C) {
				let e = 0;
				o.traverse((t) => {
					if (!t.isMesh || t.parent === l) return;
					let r = t.geometry.attributes.color, i = r.array, a = t.userData.undyed ??= i.slice();
					if (w.setHSL((n * .83 + .103 * e++) % 1, 1, .57), !Ie) i.set(a);
					else for (let e = 0; e < i.length; e += 3) {
						let t = (.18 + .23 * (a[e] + a[e + 1] + a[e + 2])) * Ie;
						i[e] = a[e] * (1 - .55 * Ie) + w.r * t, i[e + 1] = a[e + 1] * (1 - .55 * Ie) + w.g * t, i[e + 2] = a[e + 2] * (1 - .55 * Ie) + w.b * t;
					}
					r.needsUpdate = !0;
				}), C = !!Ie;
			}
			return s.localToWorld(T.origin.set(0, 0, 0)), r && T.mist && s.localToWorld(T.mouth.set(0, -.25, .713)), v.copy(_), v.x -= .31 * ye, v.y -= ye, g.updateWorldMatrix(!0, !1), g.localToWorld(v);
		}
	};
}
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

export { el as WebGLRenderer, ci as Scene, ai as Group, Hr as Mesh, ei as PerspectiveCamera, co as OrthographicCamera, Yr as ShaderMaterial, Rt as WebGLRenderTarget, Ft as Texture, Pa as PlaneGeometry, ur as Color, z as Vector3, vn as Matrix4, Ar as BufferGeometry, Sr as Float32BufferAttribute, La as SphereGeometry, pt as Matrix3, V_ as criarBarco, ol as materialBase, P_ as contornoDoBarco, al as grupo, G as bola, fl as cilindro, pl as capsula, ml as aro, hl as tubo, gl as triangulos, $d as nuvemRisco, ef as nuvemFofa, tf as ilha, nf as montanhas, rf as veleiro, Kd as sorteio, P as climaDoJogo, vm as icones, bh as cartaDoMar, rh as rotaDaCarta, xh as barcoDaCarta, Th as polvoDaCarta };
