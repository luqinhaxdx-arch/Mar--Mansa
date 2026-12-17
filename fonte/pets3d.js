<script type="module">
// ==== Maré Mansa · pets em 3D, montados com as mesmas peças e a mesma luz do pescador ====
{
 const R = globalThis.mmRig;
 if (R) {
  const { Dc, Pc, K, Fc, Ic, Lc, Rc, Hc } = R;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

  // "assa" as peças de cada grupo numa malha só (folhas primeiro), como o jogo faz com o pescador
  function bake(g, root) {
   const subs = g.children.filter((c) => !c.isMesh);
   for (const s of subs) bake(s, root);
   if (subs.length) g.remove(...subs);
   if (g.children.length) Hc(g, root);
   if (subs.length) g.add(...subs);
  }
  // mesmo acabamento de cor do barco e do pescador (um pouco mais escuro e frio)
  function grade(root, k) {
   root.traverse((m) => {
    if (!m.isMesh) return;
    const c = m.geometry.attributes.color;
    for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * k + .003, c.getY(i) * k + .02, c.getZ(i) * k * .83 + .024);
    c.needsUpdate = true;
   });
  }
  const finish = (m, k = .84) => { bake(m.root, m.root); grade(m.root, k); return m; };

  // ---------- Kit de modelagem orgânica ----------
  // torno (LatheGeometry), extrusão com bisel (Shape + Bézier), tubo afinado em curva e esfera deformada,
  // com sombra de contato (oclusão) e cor pintada por vértice; a luz é a mesma fórmula do pescador.
  const T = R.T;
  const v3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  const col = (h) => new T.Color(h);
  const LOW = () => !!(R.low && R.low());
  const q = (n) => LOW() ? Math.max(6, Math.round(n * .62)) : n;

  // normais suaves mesmo nas costuras (junta vértices na mesma posição)
  function smoothN(g) {
   const P = g.attributes.position, n = P.count;
   if (!g.attributes.normal) g.setAttribute("normal", new T.F32(new Float32Array(n * 3), 3));
   const N = g.attributes.normal, key = new Map(), gid = new Int32Array(n);
   let k = 0;
   for (let i = 0; i < n; i++) {
    const s = Math.round(P.getX(i) * 2e4) + "," + Math.round(P.getY(i) * 2e4) + "," + Math.round(P.getZ(i) * 2e4);
    let id = key.get(s); if (id === undefined) { id = k++; key.set(s, id); } gid[i] = id;
   }
   const acc = new Float32Array(k * 3), I = g.index ? g.index.array : null, m = I ? I.length : n;
   const a = v3(), b = v3(), c = v3();
   for (let t = 0; t < m; t += 3) {
    const ia = I ? I[t] : t, ib = I ? I[t + 1] : t + 1, ic = I ? I[t + 2] : t + 2;
    a.fromBufferAttribute(P, ia); b.fromBufferAttribute(P, ib); c.fromBufferAttribute(P, ic);
    b.sub(a); c.sub(a); b.cross(c);
    for (const v of [ia, ib, ic]) { const o = gid[v] * 3; acc[o] += b.x; acc[o + 1] += b.y; acc[o + 2] += b.z; }
   }
   for (let i = 0; i < n; i++) { const o = gid[i] * 3; a.set(acc[o], acc[o + 1], acc[o + 2]).normalize(); N.setXYZ(i, a.x, a.y, a.z); }
   N.needsUpdate = true;
   return g;
  }
  // divide cada triângulo em 4 (para poder curvar peças extrudadas)
  function subdiv(g, times = 1) {
   if (g.index) g = g.toNonIndexed();
   for (let k = 0; k < times; k++) {
    const P = g.attributes.position.array, out = [];
    for (let i = 0; i < P.length; i += 9) {
     const A = P.slice(i, i + 3), B = P.slice(i + 3, i + 6), C = P.slice(i + 6, i + 9);
     const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2, (u[2] + v[2]) / 2];
     const ab = mid(A, B), bc = mid(B, C), ca = mid(C, A);
     out.push(...A, ...ab, ...ca, ...ab, ...B, ...bc, ...ca, ...bc, ...C, ...ab, ...bc, ...ca);
    }
    const h = new T.Geometry(); h.setAttribute("position", new T.F32(out, 3)); g = h;
   }
   return g;
  }
  function deform(g, fn) {
   const P = g.attributes.position, v = v3();
   for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); fn(v); P.setXYZ(i, v.x, v.y, v.z); }
   return g;
  }
  // espelha no eixo X sem escala negativa (mantém a ordem dos triângulos certa)
  function mirrorX(g) {
   const h = g.clone(), P = h.attributes.position;
   for (let i = 0; i < P.count; i++) P.setX(i, -P.getX(i));
   if (h.index) { const a = h.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; } }
   else for (const at of Object.values(h.attributes)) { const a = at.array, s = at.itemSize; for (let i = 0; i < a.length; i += 3 * s) for (let j = 0; j < s; j++) { const t = a[i + s + j]; a[i + s + j] = a[i + 2 * s + j]; a[i + 2 * s + j] = t; } }
   return smoothN(h);
  }
  // perfil suave (curva Catmull-Rom) para o torno
  const spline2 = (pts, n) => new T.CatmullRom(pts.map(([x, y]) => v3(x, y, 0)), false, "centripetal").getPoints(n).map((p) => new T.Vector2(Math.max(0, p.x), p.y));
  function lathe(prof, seg = 40, n = 24) {
   const pts = spline2(prof, q(n)); pts[0].x = 0; pts[pts.length - 1].x = 0;
   const g = smoothN(new T.Lathe(pts, q(seg))); g.userData.prof = pts; return g;
  }
  // raio do perfil do torno na altura h (-1 fora)
  function profR(pts, h) {
   for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if ((h - a.y) * (h - b.y) <= 0 && a.y !== b.y) return a.x + (b.x - a.x) * (h - a.y) / (b.y - a.y); }
   return -1;
  }
  // encosta um ponto (x, y) na frente da superfície de uma peça de torno virada para +z (para riscos como a boca)
  function onFront(mesh, x, y, off = 0) {
   mesh.updateMatrix(); const inv = mesh.matrix.clone().invert(), pts = mesh.geometry.userData.prof, v = v3();
   for (let z = .5; z > -.2; z -= .0015) { v.set(x, y, z).applyMatrix4(inv); if (Math.hypot(v.x, v.y) <= profR(pts, v.z)) return [x, y, z + off]; }
   return [x, y, 0];
  }
  // esfera deformada vértice a vértice (fn recebe o ponto da esfera unitária)
  const blob = (fn, ws = 36, hs = 24) => { const g = new T.Sphere(1, q(ws), q(hs)); if (fn) deform(g, fn); return smoothN(g); };
  // tubo sobre curva com raio variável r(t) e pontas arredondadas
  function tube(pts, rf, ts = 24, rs = 12, capA = true, capB = true) {
   const path = new T.CatmullRom(pts.map((p) => v3(...p)), false, "centripetal"), L = path.getLength();
   ts = q(ts); rs = q(rs);
   const g = new T.Tube(path, ts, 1, rs, false), P = g.attributes.position, c = v3(), v = v3();
   const ra = rf(0), rb = rf(1), ea = capA ? Math.min(.45, ra / L) : 0, eb = capB ? Math.min(.45, rb / L) : 0;
   for (let i = 0; i <= ts; i++) {
    const t = i / ts; path.getPointAt(t, c);
    let r = rf(t);
    if (ea && t < ea) r *= Math.sqrt(Math.max(0, 1 - ((ea - t) / ea) ** 2));
    if (eb && t > 1 - eb) r *= Math.sqrt(Math.max(0, 1 - ((t - 1 + eb) / eb) ** 2));
    for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j; v.fromBufferAttribute(P, k).sub(c).multiplyScalar(r).add(c); P.setXYZ(k, v.x, v.y, v.z); }
   }
   return smoothN(g);
  }
  // peça chata de contorno desenhado (Shape + Bézier) extrudada com bisel generoso; bend curva a peça
  function ext(draw, depth, bevel, bend, cs = 8, cuts = 1, bs = 4) {
   const sh = new T.Shape(); draw(sh);
   let g = new T.Extrude(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .8, bevelOffset: 0, bevelSegments: LOW() ? 2 : bs, curveSegments: q(cs), steps: 1 });
   g.translate(0, 0, -depth / 2);
   g = subdiv(g, LOW() ? 0 : cuts);
   if (bend) deform(g, bend);
   return smoothN(g);
  }
  // coloca uma peça num grupo; paint(c, p, n, lp) pinta por vértice (p, n no espaço do bicho; lp = ponto da malha)
  function part(g, geo, color, o = {}) {
   const m = new T.Mesh(geo, R.Oc);
   Object.assign(m.userData, { tint: col(color), paint: o.paint, flat: o.flat, sh: o.sh ?? 1 });
   if (o.p) m.position.set(...o.p);
   if (o.r) m.rotation.set(...o.r);
   if (o.s) m.scale.set(...o.s);
   g.add(m); return m;
  }
  // máscara suave em elipsoide (1 dentro, 0 fora)
  const ell = (p, cx, cy, cz, rx, ry, rz, soft = .45) => 1 - ss(1 - soft, 1, Math.hypot((p.x - cx) / rx, (p.y - cy) / ry, (p.z - cz) / rz));
  const fur = (c, p, a = .045) => c.multiplyScalar(1 + a * Math.sin(p.x * 97 + Math.sin(p.y * 71) * 2.3) * Math.sin(p.y * 83 + p.z * 59 + Math.sin(p.x * 41)));

  // luz: mesma fórmula do pescador (Hc) + sombra de contato pelas "bolhas" de volume do bicho
  const KEY = v3(-.45, .86, .45).normalize(), SPEC = v3(-.4, .68, .8).normalize(), FILL = v3(.75, .1, .55).normalize();
  function occl(w, n, occ) {
   let o = 0;
   for (const s of occ) {
    const dx = s[0] - w.x, dy = s[1] - w.y, dz = s[2] - w.z, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2) || 1e-4;
    const cs = (dx * n.x + dy * n.y + dz * n.z) / d;
    if (cs > 0) o += cs * Math.min(1, s[3] * s[3] / d2);
   }
   o += Math.max(0, -n.y) * .7 * (1 - ss(0, .16, w.y)) + .2 * (1 - ss(0, .08, w.y));
   return cl(1 - .48 * o, .4, 1);
  }
  function shade(c, n, a) {
   const t = n.dot(KEY), dif = cl(.36 + .17 * n.y + .62 * Math.max(t, 0) + .08 * t, .19, 1.25);
   const sp = Math.max(0, n.dot(SPEC)) ** 18 * .072 * a, rim = (1 - Math.abs(n.z)) ** 4 * Math.max(0, n.y) * .16 * a, bo = cl(-n.y) * .035;
   const fill = Math.max(0, n.dot(FILL)) * .05 * a, k = .3 + .7 * a;
   c.setRGB(cl(c.r * dif * 1.11 * k + sp + rim + .004), cl(c.g * (dif * .93 + .09) * k + sp * .9 + rim + bo * .52 + .008), cl(c.b * (dif * .76 + .26) * k + sp * .72 + rim + bo + fill + .015));
  }
  function shadeGroup(g, root, occ) {
   const meshes = g.children.filter((o) => o.isMesh && o.userData.tint);
   if (!meshes.length) return;
   root.updateWorldMatrix(true, true);
   const toRoot = root.matrixWorld.clone().invert(), toG = g.matrixWorld.clone().invert(), M = toRoot.clone(), MG = toRoot.clone();
   const NM = new (meshes[0].normalMatrix.constructor)();
   const pos = [], cols = [], idx = [], p = v3(), w = v3(), n = v3(), lp = v3(), c = col("#fff");
   for (const m of meshes) {
    MG.multiplyMatrices(toG, m.matrixWorld); M.multiplyMatrices(toRoot, m.matrixWorld); NM.getNormalMatrix(M);
    const geo = m.geometry, P = geo.attributes.position, N = geo.attributes.normal, UV = geo.attributes.uv, base = pos.length / 3, u = m.userData;
    for (let i = 0; i < P.count; i++) {
     lp.fromBufferAttribute(P, i);
     p.copy(lp).applyMatrix4(MG); pos.push(p.x, p.y, p.z);
     w.copy(lp).applyMatrix4(M); n.fromBufferAttribute(N, i).applyNormalMatrix(NM);
     c.copy(u.tint); if (u.paint) u.paint(c, w, n, lp, UV ? UV.getX(i) : 0);
     if (!u.flat) shade(c, n, 1 - (1 - occl(w, n, occ)) * (u.sh ?? 1));
     cols.push(c.r, c.g, c.b);
    }
    if (geo.index) for (const i of geo.index.array) idx.push(i + base); else for (let i = 0; i < P.count; i++) idx.push(i + base);
   }
   g.remove(...meshes);
   const geo = new T.Geometry();
   geo.setAttribute("position", new T.F32(pos, 3)); geo.setAttribute("color", new T.F32(cols, 3)); geo.setIndex(idx);
   geo.userData.closed = new Uint8Array(idx.length / 3);
   g.add(new T.Mesh(geo, R.Oc));
  }
  function bakeO(g, root, occ) {
   for (const s of g.children.filter((c) => !c.isMesh)) bakeO(s, root, occ);
   shadeGroup(g, root, occ);
  }
  const finishO = (m, occ, k = .86) => { bakeO(m.root, m.root, occ); grade(m.root, k); return m; };

  // ---------- Cachorro (sentado) ----------
  function dog(sk) {
   const root = Dc(), body = Dc(root), head = Dc(root, 0, .585, .07), jaw = Dc(head, 0, -.105, .13), tail = Dc(root, 0, .12, -.19);
   head.scale.setScalar(1.22);
   const earL = Dc(head, -.14, .12, -.03), earR = Dc(head, .14, .12, -.03);
   const LT = col(sk.light), SP = sk.spots ? col(sk.spots) : null, DK = col(sk.dark), tan = sk.name === "Preto";
   const bodyPaint = (c, p, n) => {
    c.lerp(LT, ell(p, 0, .32, .2, .155, .24, .18, .6) * ss(-.2, .45, n.z));
    if (SP) { c.lerp(SP, ell(p, .13, .36, -.12, .13, .12, .14, .3)); c.lerp(SP, ell(p, -.12, .19, -.15, .1, .09, .11, .3)); }
    fur(c, p);
   };
   const headPaint = (c, p, n) => {
    c.lerp(LT, ell(p, 0, .48, .25, .2, .12, .16, .55) * ss(-.3, .3, n.z));
    if (tan) for (const s of [-1, 1]) c.lerp(LT, ell(p, s * .095, .705, .25, .036, .026, .06, .5));
    if (SP) c.lerp(SP, ell(p, .125, .645, .22, .12, .11, .12, .35));
    fur(c, p, .03);
   };
   const legPaint = (c, p) => { c.lerp(LT, ss(.13, .06, p.y)); fur(c, p); };
   const toes = (c, p, n, lp) => {
    const a = Math.atan2(lp.x, lp.z), front = ss(.1, .5, lp.z) * ss(-.6, -.1, lp.y);
    const g = Math.exp(-(((Math.abs(a) - .3) / .07) ** 2)) * front;
    c.lerp(DK, g * .75);
   };
   // corpo: torno em forma de pera, achatado e inclinado para trás (sentado)
   part(body, lathe([[0, .02], [.14, .026], [.21, .075], [.232, .16], [.222, .25], [.198, .34], [.165, .42], [.13, .49], [.095, .55], [0, .59]], 40, 26), sk.body,
    { p: [0, 0, -.045], r: [.2, 0, 0], s: [1, 1, .88], paint: bodyPaint });
   for (const s of [-1, 1]) {
    // coxa traseira e pé
    part(body, blob((v) => { v.y *= 1 - .22 * Math.max(0, -v.y); }, 28, 20), sk.body, { p: [s * .14, .15, -.07], s: [.105, .135, .165], r: [-.25, s * .15, 0], paint: bodyPaint });
    part(body, blob((v) => { if (v.y < 0) v.y *= .55; v.x *= 1 + .12 * Math.max(0, v.z); }, 24, 16), sk.light, { p: [s * .175, .031, .075], s: [.064, .043, .095], paint: toes });
    // pata da frente: tubo afinado + pé com dedinhos
    part(body, tube([[s * .078, .37, .1], [s * .088, .22, .14], [s * .095, .07, .155]], (t) => .064 - .012 * t, 20, 12, false, false), sk.body, { paint: legPaint });
    part(body, blob((v) => { if (v.y < 0) v.y *= .5; v.x *= 1 + .1 * Math.max(0, v.z); }, 26, 18), sk.light, { p: [s * .095, .037, .178], s: [.07, .047, .08], paint: toes });
   }
   // cabeça: esfera deformada (bochechas cheias, nuca achatada)
   part(head, blob((v) => {
    const lo = Math.max(0, -v.y), up = Math.max(0, v.y), fr = Math.max(0, v.z);
    v.x *= 1 + .15 * lo * (.4 + .6 * fr) - .05 * up;
    v.z *= 1 - .12 * Math.max(0, -v.z);
    v.y *= 1 - .1 * lo;
   }, 44, 30), sk.body, { s: [.205, .18, .175], paint: headPaint });
   // focinho: torno virado para frente
   const muz = lathe([[0, 0], [.07, .004], [.095, .03], [.1, .065], [.09, .1], [.058, .128], [0, .138]], 36, 20);
   muz.rotateX(PI / 2);
   const muzM = part(head, muz, sk.light, { p: [0, -.068, .095], r: [.1, 0, 0], s: [1.2, .76, 1], paint: (c, p) => fur(c, p, .02) });
   part(head, blob((v) => { v.x *= 1 - .32 * Math.max(0, -v.y); v.y += .15 * v.z * v.z; }, 24, 16), "#2a1d1a", { p: [0, -.045, .232], s: [.047, .032, .03], r: [-.15, 0, 0] });
   // boquinha (sorriso)
   for (const s of [-1, 1]) part(head, tube([[0, -.07], [0, -.093], [s * .012, -.103], [s * .03, -.106], [s * .05, -.097], [s * .06, -.086]].map(([x, y]) => onFront(muzM, x, y, .001)), (t) => .006 - .0015 * t, 20, 6), "#4a2a1e", { sh: .4 });
   // olhos grandes com brilho e pálpebra
   // pálpebra: meia-lua desenhada em Bézier, extrudada e encostada na curva do olho
   const lidG = ext((sh) => {
    sh.moveTo(-1.04, .18);
    sh.bezierCurveTo(-.98, .82, -.45, 1.08, 0, 1.08);
    sh.bezierCurveTo(.45, 1.08, .98, .82, 1.04, .18);
    sh.bezierCurveTo(.8, .62, .4, .8, 0, .8);
    sh.bezierCurveTo(-.4, .8, -.8, .62, -1.04, .18);
   }, .05, .06, (v) => { const r = Math.min(.999, Math.hypot(v.x, v.y)); v.z = v.z * .6 + Math.sqrt(1 - r * r) + .05; }, 5, 2, 2);
   for (const s of [-1, 1]) {
    const eye = Dc(head, s * .086, .022, .133); eye.rotation.set(-.12, s * .3, 0);
    part(eye, blob(null, 24, 18), "#4a2812", { s: [.052, .06, .034], sh: .5, paint: (c, p, n, lp) => {
     const r = Math.hypot(lp.x, lp.y + .08);
     c.lerp(col("#8a4a1e"), ss(.1, -.7, lp.y) * ss(.2, .8, r) * .8);
     c.lerp(col("#0d0807"), 1 - ss(.27, .38, r));
    } });
    part(eye, blob(null, 12, 8), "#ffffff", { p: [-.015, .022, .029], s: [.016, .017, .008], flat: true });
    part(eye, blob(null, 10, 6), "#ffffff", { p: [.016, -.02, .029], s: [.007, .007, .004], flat: true });
    part(eye, lidG, sk.dark, { s: [.054, .062, .034], sh: .6 });
   }
   // topete
   part(head, tube([[0, .15, 0], [0, .195, .03], [.003, .21, .068], [0, .195, .09]], (t) => .024 - .016 * t, 16, 8, false, true), sk.body, { paint: headPaint });
   // orelhas caídas: contorno em Bézier extrudado com bisel e curvado em volta da cabeça
   const earDraw = (s) => {
    s.moveTo(-.04, 0);
    s.bezierCurveTo(-.085, -.03, -.09, -.16, -.072, -.235);
    s.bezierCurveTo(-.055, -.305, .035, -.31, .055, -.245);
    s.bezierCurveTo(.075, -.175, .065, -.05, .04, 0);
    s.bezierCurveTo(.015, .018, -.015, .018, -.04, 0);
   };
   const earG = ext(earDraw, .02, .016, (v) => { v.z += .06 * ss(.01, -.17, v.y) + .15 * v.y * v.y - 1.5 * v.x * v.x; });
   earG.rotateY(PI / 2);
   const earPaint = (c, p) => { c.lerp(DK, ss(.45, .32, p.y) * .35); fur(c, p, .03); };
   part(earR, earG, sk.ear, { r: [0, -.1, .07], paint: earPaint });
   part(earL, mirrorX(earG), sk.ear, { r: [0, .1, -.07], paint: earPaint });
   // queixo (abre quando late) e o fundo da boca, que só aparece com ela aberta
   part(head, blob(null, 14, 10), "#5a1f28", { p: [0, -.104, .165], s: [.042, .018, .04], sh: .3 });
   part(jaw, blob((v) => { v.y *= v.y > 0 ? .5 : 1; }, 20, 14), sk.light, { p: [0, 0, .045], s: [.058, .032, .065] });
   part(jaw, blob(null, 16, 10), "#e86a7a", { p: [0, .01, .04], s: [.036, .012, .045] });
   // rabo curvado
   part(tail, tube([[0, 0, 0], [0, .035, -.09], [.02, .13, -.15], [.05, .225, -.13], [.07, .275, -.08]], (t) => .043 - .02 * t, 26, 10, false, true), sk.body,
    { paint: (c, p) => { if (SP) c.lerp(LT, ss(.36, .44, p.y)); fur(c, p); } });
   const occ = [[0, .17, -.03, .19], [0, .37, .03, .14], [0, .575, .07, .2], [0, .5, .23, .08]];
   for (const s of [-1, 1]) occ.push([s * .14, .15, -.07, .12], [s * .088, .22, .14, .055], [s * .095, .037, .178, .055], [s * .175, .032, .075, .05], [s * .22, .52, .05, .07], [s * .1, .6, .225, .055]);
   return finishO({ id: "dog", root, body, head, jaw, tail, earL, earR, top: .92 }, occ);
  }
  function poseDog(m, t, act) {
   const bark = act * Math.max(0, sin(t * 17));
   m.head.rotation.set(-.06 - .22 * act - .08 * bark + .04 * sin(t * .9), .22 * sin(t * .45) * (1 - act), .1 * sin(t * .7) * (1 - act));
   m.jaw.rotation.x = .7 * bark;
   m.earL.rotation.z = -.08 * sin(t * 1.3) - .25 * bark; m.earR.rotation.z = .08 * sin(t * 1.3 + 1) + .25 * bark;
   m.tail.rotation.y = sin(t * (7 + 6 * act)) * .6;
   m.body.scale.y = 1 + .015 * sin(t * 2.3) + .03 * bark;
   m.head.position.y = .585 + .01 * sin(t * 2.3) + .02 * bark;
  }

  // ---------- Gato (sentado) ----------
  function cat(sk) {
   const root = Dc(), body = Dc(root), head = Dc(root, 0, .5, .06), eyes = Dc(head, 0, .028, .122), jaw = Dc(head, 0, -.085, .12), tail = Dc(root, .02, .05, -.14);
   head.scale.setScalar(1.22);
   const LT = col(sk.light), ST = sk.stripe ? col(sk.stripe) : null, tux = !!sk.tux, PK = col("#e9a0a8");
   const stripes = (c, p, n, k = 1) => {
    if (!ST) return;
    const side = 1 - ss(.1, .7, n.z) * ss(.05, .2, Math.abs(p.x) < .06 ? 1 : .2);
    c.lerp(ST, ss(.45, .8, Math.sin(p.y * 62 + Math.abs(p.x) * 14 + Math.sin(p.z * 20))) * side * .85 * k);
   };
   const bodyPaint = (c, p, n) => {
    stripes(c, p, n);
    c.lerp(LT, ell(p, 0, .27, .17, tux ? .13 : .1, .21, .15, .6) * ss(-.1, .5, n.z));
    fur(c, p, .04);
   };
   const legPaint = (c, p, n) => { if (ST) c.lerp(ST, ss(.5, .85, Math.sin(p.y * 70)) * .7); if (tux) c.lerp(LT, ss(.12, .06, p.y)); fur(c, p); };
   const headPaint = (c, p, n) => {
    if (ST) {
     const fore = ell(p, 0, .63, .2, .09, .07, .12, .3) * ss(.1, .5, n.z);
     c.lerp(ST, fore * ss(.35, .75, Math.cos(p.x * 75)) * .9);
     c.lerp(ST, (1 - ss(-.2, .4, n.z)) * ss(.5, .85, Math.sin(p.y * 70 + 1)) * .7);
     for (const s of [-1, 1]) c.lerp(ST, ell(p, s * .2, .47, .16, .05, .012, .08, .4) * .8, ell(p, s * .2, .5, .16, .05, .012, .08, .4) * .8);
    }
    c.lerp(LT, ell(p, 0, .42, .21, tux ? .14 : .11, tux ? .1 : .075, .13, .55) * ss(-.2, .4, n.z));
    if (tux) c.lerp(LT, ell(p, 0, .52, .25, .04, .09, .08, .5));
    fur(c, p, .03);
   };
   const toes = (c, p, n, lp) => {
    const a = Math.atan2(lp.x, lp.z), g = Math.exp(-(((Math.abs(a) - .3) / .08) ** 2)) * ss(.1, .5, lp.z) * ss(-.6, -.1, lp.y);
    c.lerp(col(tux ? "#c9c2b6" : sk.dark), g * .6);
   };
   // corpo
   part(body, lathe([[0, .02], [.12, .025], [.17, .07], [.188, .15], [.178, .24], [.152, .32], [.122, .39], [.092, .45], [0, .5]], 40, 24), sk.body,
    { p: [0, 0, -.035], r: [.13, 0, 0], s: [1, 1, .9], paint: bodyPaint });
   for (const s of [-1, 1]) {
    part(body, blob((v) => { v.y *= 1 - .2 * Math.max(0, -v.y); }, 26, 18), sk.body, { p: [s * .112, .12, -.05], s: [.09, .115, .14], r: [-.25, s * .12, 0], paint: bodyPaint });
    part(body, blob((v) => { if (v.y < 0) v.y *= .55; }, 22, 14), tux ? sk.light : sk.body, { p: [s * .14, .025, .06], s: [.05, .033, .075], paint: (c, p, n, lp) => { legPaint(c, p, n); toes(c, p, n, lp); } });
    part(body, tube([[s * .06, .32, .08], [s * .062, .18, .105], [s * .064, .06, .118]], (t) => .048 - .008 * t, 18, 12, false, false), sk.body, { paint: legPaint });
    part(body, blob((v) => { if (v.y < 0) v.y *= .5; v.x *= 1 + .08 * Math.max(0, v.z); }, 22, 16), tux ? sk.light : sk.body, { p: [s * .064, .03, .135], s: [.052, .036, .06], paint: (c, p, n, lp) => { legPaint(c, p, n); toes(c, p, n, lp); } });
   }
   // cabeça: bochechas largas e testa reta
   part(head, blob((v) => {
    const lo = Math.max(0, -v.y), up = Math.max(0, v.y), fr = Math.max(0, v.z);
    v.x *= 1 + .2 * lo * (.5 + .5 * fr) * (1 - lo * .5) - .04 * up;
    v.y *= 1 - .12 * up * fr - .08 * lo;
    v.z *= 1 - .14 * Math.max(0, -v.z);
   }, 44, 30), sk.body, { s: [.175, .15, .152], paint: headPaint });
   // focinho pequeno (torno) com nariz rosa e boquinha
   const muz = lathe([[0, 0], [.05, .004], [.066, .022], [.064, .045], [.042, .064], [0, .07]], 30, 16);
   muz.rotateX(PI / 2);
   const muzM = part(head, muz, sk.light, { p: [0, -.058, .095], r: [.06, 0, 0], s: [1.35, .7, 1], paint: (c, p) => { if (!tux && !ST) c.lerp(col(sk.body), .55); fur(c, p, .02); } });
   part(head, blob((v) => { v.x *= 1 - .4 * Math.max(0, -v.y); }, 18, 12), "#e58b9a", { p: [0, -.036, .168], s: [.024, .016, .014], r: [-.25, 0, 0] });
   for (const s of [-1, 1]) {
    part(head, tube([[0, -.05], [0, -.062], [s * .012, -.07], [s * .026, -.065]].map(([x, y]) => onFront(muzM, x, y, .001)), () => .0042, 14, 6), "#6b3a3a", { sh: .4 });
    // bigodes
    for (const [dy, ey] of [[0, .02], [-.012, -.008], [-.024, -.036]]) {
     const a = onFront(muzM, s * .055, -.05 + dy, -.004);
     part(head, tube([a, [s * .12, a[1] + ey * .5 + .004, a[2] - .01], [s * .19, a[1] + ey, a[2] - .04]], (t) => .0024 - .0012 * t, 10, 4, false, true), "#f4f1e8", { flat: true });
    }
   }
   // olhos grandes (verdes) com brilho e pálpebra
   const lidG = ext((sh) => {
    sh.moveTo(-1.04, .2);
    sh.bezierCurveTo(-.98, .82, -.45, 1.08, 0, 1.08);
    sh.bezierCurveTo(.45, 1.08, .98, .82, 1.04, .2);
    sh.bezierCurveTo(.8, .5, .4, .7, 0, .7);
    sh.bezierCurveTo(-.4, .7, -.8, .5, -1.04, .2);
   }, .05, .06, (v) => { const r = Math.min(.999, Math.hypot(v.x, v.y)); v.z = v.z * .6 + Math.sqrt(1 - r * r) + .06; }, 5, 2, 2);
   const EY = col(sk.eye);
   for (const s of [-1, 1]) {
    const eye = Dc(eyes, s * .072, 0, 0); eye.rotation.set(-.05, s * .32, s * .06);
    part(eye, blob(null, 24, 18), sk.eye, { s: [.05, .056, .03], sh: .4, paint: (c, p, n, lp) => {
     const r = Math.hypot(lp.x, lp.y + .05);
     c.copy(EY).multiplyScalar(.75 + .45 * ss(.2, -.8, lp.y));
     c.lerp(col("#2a3a14"), ss(.7, 1, r) * .6);
    } });
    part(eye, blob(null, 18, 12), "#0b0a0c", { p: [0, -.004, .022], s: [.026, .033, .01], sh: .3 });
    part(eye, blob(null, 12, 8), "#ffffff", { p: [-.014, .02, .026], s: [.014, .015, .007], flat: true });
    part(eye, blob(null, 10, 6), "#ffffff", { p: [.014, -.018, .027], s: [.006, .006, .004], flat: true });
    part(eye, lidG, sk.dark, { s: [.049, .054, .036], sh: .6, paint: (c) => c.lerp(col(sk.body), .45) });
   }
   // orelhas pontudas (contorno em Bézier, bisel) com miolo rosa
   const earDraw = (sh) => {
    sh.moveTo(-.075, 0);
    sh.bezierCurveTo(-.072, .06, -.035, .12, -.008, .152);
    sh.bezierCurveTo(-.002, .16, .008, .16, .014, .15);
    sh.bezierCurveTo(.035, .115, .068, .055, .07, 0);
    sh.bezierCurveTo(.03, -.016, -.03, -.016, -.075, 0);
   };
   const earG = ext(earDraw, .022, .014, (v) => { v.z += -1.4 * v.x * v.x - .1 * v.y; });
   const inG = ext((sh) => { sh.moveTo(-.05, .01); sh.bezierCurveTo(-.045, .06, -.02, .1, -.002, .12); sh.bezierCurveTo(.015, .1, .045, .055, .048, .01); sh.bezierCurveTo(.02, 0, -.02, 0, -.05, .01); }, .006, .006,
    (v) => { v.z += -1.4 * v.x * v.x - .1 * v.y + .019; });
   const outer = tux || !ST ? sk.body : sk.body;
   for (const s of [-1, 1]) {
    const e = Dc(head, s * .1, .11, -.005); e.rotation.set(-.12, -s * .18, -s * .32);
    part(e, s > 0 ? earG : mirrorX(earG), outer, { paint: (c, p, n) => { if (ST) c.lerp(ST, .3 * ss(.75, .85, p.y)); fur(c, p, .03); } });
    part(e, s > 0 ? inG : mirrorX(inG), "#e9a0a8", { sh: .7, paint: (c, p) => c.lerp(col(sk.light), ss(.66, .7, p.y) * 0) });
   }
   // boca (abre quando bufa)
   part(head, blob(null, 14, 10), "#5a1f28", { p: [0, -.088, .145], s: [.03, .014, .028], sh: .3 });
   part(jaw, blob((v) => { v.y *= v.y > 0 ? .5 : 1; }, 16, 12), tux || ST ? sk.light : sk.body, { p: [0, 0, .035], s: [.04, .02, .045] });
   part(jaw, blob(null, 12, 8), "#7a2a35", { p: [0, .016, .018], s: [.028, .009, .03] });
   // rabo: enrola no chão em volta das patas e a pontinha levanta
   const tailPts = [[0, 0, 0], [.1, -.02, -.05], [.19, -.025, .03], [.21, -.027, .14], [.17, -.027, .25], [.09, -.025, .3], [.03, -.022, .3]];
   const tip = Dc(tail, .03, -.022, .3);
   const tailPaint = (c, p, n, lp, u) => { if (ST) c.lerp(ST, ss(.4, .8, Math.sin(u * 30)) * .85); if (tux) c.lerp(LT, ss(.85, .95, u) * 0); fur(c, p); };
   part(tail, tube(tailPts, (t) => .036 - .004 * t, 30, 10, false, false), sk.body, { paint: (c, p, n, lp, u) => tailPaint(c, p, n, lp, u * .8) });
   part(tip, tube([[0, 0, 0], [-.04, .004, -.002], [-.072, .03, -.012], [-.082, .066, -.03]], (t) => .032 - .01 * t, 14, 10, false, true), sk.body, { paint: (c, p, n, lp, u) => tailPaint(c, p, n, lp, .8 + u * .25) });
   const occ = [[0, .16, -.02, .17], [0, .35, .03, .12], [0, .5, .06, .19], [0, .43, .19, .06], [.2, .03, .14, .04], [.08, .03, .17, .04]];
   for (const s of [-1, 1]) occ.push([s * .112, .12, -.05, .1], [s * .062, .18, .105, .045], [s * .064, .03, .135, .045], [s * .14, .025, .06, .04], [s * .09, .53, .21, .05]);
   return finishO({ id: "cat", root, body, head, eyes, jaw, tail, tip, top: .82 }, occ);
  }
  function poseCat(m, t, act) {
   const blink = (t % 4.3) < .14 ? .15 : 1;
   m.eyes.scale.y = blink;
   m.head.rotation.set(.04 * sin(t * .6) + .18 * act, .3 * sin(t * .33) * (1 - act), .08 * sin(t * .8) * (1 - act));
   m.jaw.rotation.x = .75 * act;
   m.tail.rotation.set(0, .04 * sin(t * .7), 0);
   m.tip.rotation.set(-.6 * act - .15 * Math.max(0, sin(t * 1.4)), .35 * sin(t * 1.4), .2 * sin(t * 2.1) + .5 * act);
   m.tip.scale.setScalar(1 + .25 * act);
   m.body.scale.y = 1 + .015 * sin(t * 2) + .06 * act;
   m.head.position.y = .5 + .01 * sin(t * 2) + .03 * act;
  }

  // ---------- Papagaio ----------
  const BIRD = {
   "Verde": { beak: "#f0a48a", low: "#d98a74", tail: "#2f9a45", ring: "#f3efe0" },
   "Arara-azul": { beak: "#2c2c33", low: "#2c2c33", tail: "#1d5fae", ring: "#ffd23f", long: 1 },
   "Arara-vermelha": { beak: "#f1e6d0", low: "#2c2c33", tail: "#2c6fd1", face: "#f4f1e8", ring: "#f4f1e8", long: 1 },
   "Cacatua": { beak: "#3a3a40", low: "#3a3a40", tail: "#e6e0d2", ring: "#e9edf2" },
   thief: { beak: "#f0a48a", low: "#d98a74", tail: "#2c6fd1", ring: "#f3efe0", long: 1 }
  };
  function parrot(sk, pirate) {
   const x = BIRD[pirate ? "thief" : sk.name] || BIRD.Verde;
   const root = Dc(), body = Dc(root), head = Dc(root, 0, .42, .035), wL = Dc(root, -.1, .33, .0), wR = Dc(root, .1, .33, .0), coin = Dc(head, 0, -.07, .175), tail = Dc(root, 0, .12, -.075);
   const HD = col(sk.head), BL = col(sk.belly), DK = col(sk.dark), BD = col(sk.body);
   // corpo: ovo no torno; a barriga clareia e o pescoço já puxa para a cor da cabeça (sem emenda)
   const bodyPaint = (c, p, n) => {
    c.lerp(BL, ell(p, 0, .19, .12, .11, .2, .1, .7) * ss(-.15, .55, n.z));
    c.lerp(HD, ss(.3, .37, p.y));
    fur(c, p, .03);
   };
   part(body, lathe([[0, .05], [.08, .058], [.124, .1], [.142, .17], [.138, .25], [.122, .32], [.11, .37], [.09, .43], [0, .48]], 36, 24), sk.body,
    { p: [0, 0, 0], r: [.1, 0, 0], s: [1, 1, .92], paint: bodyPaint });
   // perninhas e dedos (tubos com ponta redonda)
   const G = "#8a8e96";
   for (const s of [-1, 1]) {
    part(body, tube([[s * .042, .075, .02], [s * .045, .035, .03], [s * .046, .014, .04]], () => .017, 8, 8), G);
    for (const [dx, dz] of [[-.016, .04], [.016, .04]]) part(body, tube([[s * .046, .014, .04], [s * .046 + dx * .6, .01, .04 + dz * .6], [s * .046 + dx, .004, .04 + dz]], (t) => .011 - .003 * t, 8, 6, false, true), G, { paint: (c, p, n, lp, u) => c.lerp(col("#45474d"), ss(.75, .95, u)) });
    part(body, tube([[s * .046, .014, .04], [s * .046, .008, .015], [s * .046, .004, -.005]], (t) => .01 - .003 * t, 6, 6, false, true), G);
   }
   // cabeça: esfera deformada (bochechas e testa redondinhas)
   part(head, blob((v) => {
    const fr = Math.max(0, v.z), lo = Math.max(0, -v.y);
    // a parte de baixo vira um "pescoço" largo que entra no corpo sem degrau
    const h = Math.hypot(v.x, v.z), k = ss(.15, .85, lo), h2 = h + (.8 - h) * k;
    if (h > 1e-4) { v.x *= h2 / h; v.z *= h2 / h; }
    v.y *= 1 + .25 * ss(.3, 1, lo);
    v.z *= 1 + .1 * fr * (1 - k) - .08 * Math.max(0, -v.z);
    v.x *= 1 + .08 * lo * fr * (1 - k);
   }, 36, 26), sk.head, { s: [.124, .118, .118], paint: (c, p, n) => { if (x.face) for (const s of [-1, 1]) c.lerp(col(x.face), ell(p, s * .07, .43, .12, .05, .055, .06, .5)); fur(c, p, .02); } });
   // olhos com anel claro, brilho e pálpebra
   for (const s of [-1, 1]) {
    const e = Dc(head, s * .06, .026, .088); e.rotation.set(-.08, s * .48, 0);
    part(e, blob(null, 22, 16), x.ring, { s: [.043, .046, .016], sh: .5 });
    if (!(pirate && s > 0)) {
     part(e, blob(null, 20, 14), "#141316", { p: [0, -.002, .009], s: [.029, .032, .012], sh: .4 });
     part(e, blob(null, 10, 6), "#ffffff", { p: [-.009, .011, .019], s: [.009, .009, .004], flat: true });
     part(e, blob(null, 8, 6), "#ffffff", { p: [.009, -.01, .019], s: [.004, .004, .002], flat: true });
    }
   }
   // bico: tubo curvo e afinado (gancho) + parte de baixo; risquinho de sorriso
   part(head, tube([[0, -.008, .095], [0, -.004, .13], [0, -.028, .157], [0, -.058, .148], [0, -.066, .136]], (t) => .046 * (1 - t) ** .75 + .006, 22, 14, true, true), x.beak,
    { s: [1.12, 1, 1], paint: (c, p, n, lp, u) => c.multiplyScalar(1 - .15 * ss(.6, 1, u)) });
   part(head, blob((v) => { v.z *= 1 + .3 * Math.max(0, v.z); }, 18, 12), x.low, { p: [0, -.052, .116], s: [.034, .024, .034], r: [-.3, 0, 0] });
   if (sk.crest) for (let i = 0; i < 5; i++) part(head, tube([[(i - 2) * .012, .09, .02], [(i - 2) * .022, .16 - Math.abs(i - 2) * .01, -.01], [(i - 2) * .03, .19 - Math.abs(i - 2) * .025, -.07]], (t) => .018 - .012 * t, 12, 8, true, true), sk.crest);
   if (pirate) {
    // bandana com nó e bolinhas; tapa-olho
    part(head, blob((v) => { v.y = Math.max(v.y, -.05); }, 30, 20), "#c8352d", { p: [0, .014, -.005], s: [.133, .124, .128], r: [-.25, 0, 0],
     paint: (c, p) => { for (const d of [[.055, .5, .09], [-.045, .51, .08], [0, .54, -.01], [.08, .47, -.03], [-.08, .46, -.02]]) c.lerp(col("#fff6e4"), ell(p, d[0], d[1], d[2], .014, .014, .014, .3)); } });
    part(head, blob(null, 14, 10), "#c8352d", { p: [-.02, .035, -.13], s: [.032, .028, .028] });
    for (const d of [-1, 1]) part(head, tube([[-.02, .035, -.13], [-.03 + d * .015, -.005, -.17], [-.04 + d * .03, -.045, -.19]], (t) => .016 - .008 * t, 10, 6, false, true), "#c8352d");
    const pe = Dc(head, .06, .026, .088); pe.rotation.set(-.08, .48, 0);
    part(pe, blob((v) => { v.z *= .5; }, 16, 10), "#111014", { p: [0, 0, .01], s: [.037, .037, .018] });
    part(head, tube([[.09, .055, .075], [.1, .095, 0], [.05, .115, -.08]], () => .0045, 10, 4), "#111014");
   }
   // asas: contorno de pena em Bézier, extrudado com bisel e curvado em volta do corpo
   const wingDraw = (sh) => {
    sh.moveTo(-.04, .01);
    sh.bezierCurveTo(-.07, -.06, -.06, -.17, -.035, -.235);
    sh.bezierCurveTo(-.025, -.26, -.012, -.255, -.008, -.24);
    sh.bezierCurveTo(-.002, -.265, .012, -.262, .015, -.24);
    sh.bezierCurveTo(.022, -.255, .036, -.245, .036, -.22);
    sh.bezierCurveTo(.06, -.15, .06, -.05, .045, .01);
    sh.bezierCurveTo(.02, .035, -.02, .035, -.04, .01);
   };
   const wingG = ext(wingDraw, .02, .016, (v) => { v.z += -2.4 * v.x * v.x + .12 * v.y * v.y; });
   wingG.rotateY(PI / 2);
   const wingPaint = (c, p, n, lp) => {
    c.lerp(DK, ss(-.12, -.21, lp.y) * .8);
    if (sk.band) c.lerp(col(sk.band), ss(-.035, -.05, lp.y) * ss(-.09, -.075, lp.y));
    c.multiplyScalar(1 - .08 * ss(.4, .9, Math.sin(lp.z * 140)) * ss(-.08, -.16, lp.y));
    fur(c, p, .02);
   };
   part(wR, wingG, sk.wing, { r: [.26, .25, .03], paint: wingPaint });
   part(wL, mirrorX(wingG), sk.wing, { r: [.26, -.25, -.03], paint: wingPaint });
   // cauda: pena extrudada
   const tailG = ext((sh) => {
    sh.moveTo(-.035, 0);
    sh.bezierCurveTo(-.045, -.08, -.03, -.17, -.008, -.2);
    sh.bezierCurveTo(-.003, -.21, .003, -.21, .008, -.2);
    sh.bezierCurveTo(.03, -.17, .045, -.08, .035, 0);
   }, .02, .012, (v) => { v.z += .4 * v.x * v.x; });
   part(tail, tailG, x.tail, { r: [.5, 0, 0], s: [1.3, x.long ? 1.3 : .62, 1], paint: (c, p, n, lp) => c.lerp(DK, ss(-.12, -.2, lp.y) * .7) });
   // moeda no bico (peças do jogo)
   Fc(coin, "#f2c14e", 0, 0, 0, .052, .052, .014, 18).rotation.x = PI / 2;
   K(coin, "#d9962a", 0, 0, .008, .03, .03, .004);
   const occ = [[0, .2, 0, .12], [0, .44, .03, .08], [0, .39, .17, .035], [0, .1, -.1, .03]];
   for (const s of [-1, 1]) occ.push([s * .12, .24, -.02, .05], [s * .045, .02, .045, .02]);
   const m = finishO({ id: "parrot", root, body, head, wL, wR, coin, tail, top: .55 }, occ);
   m.coin.visible = false;
   return m;
  }
  function poseParrot(m, t, fly, coin) {
   m.coin.visible = !!coin;
   const f = fly ? sin(t * 22) : 0;
   m.wL.rotation.set(0, 0, fly ? -(1.25 + .75 * f) : -.03 - .02 * sin(t * 2));
   m.wR.rotation.set(0, 0, fly ? 1.25 + .75 * f : .03 + .02 * sin(t * 2));
   m.head.rotation.set(fly ? -.55 : .1 * sin(t * 1.7) + .12 * Math.max(0, sin(t * 5)) * (sin(t * .7) > .6 ? 1 : 0), fly ? 0 : .5 * sin(t * .55), fly ? 0 : .2 * sin(t * .9));
   m.tail.rotation.x = fly ? -.35 : .05 * sin(t * 2);
   if (m.y0 === undefined) m.y0 = m.root.position.y;
   m.root.position.y = m.y0 + (fly ? .04 * f : 0);
   m.wL.scale.setScalar(fly ? 1.45 : 1); m.wR.scale.setScalar(fly ? 1.45 : 1);
  }

  const BUILD = { dog, cat, parrot: (sk) => parrot(sk, false) };
  const POSE = { dog: poseDog, cat: poseCat, parrot: (m, t, a) => poseParrot(m, t, 0, false) };
  // renderizador próprio (para a loja e para o papagaio voando)
  let sprite = null;
  const spr = () => sprite || (sprite = R.Gc());
  globalThis.mmPet3D = {
   build: (id, sk) => BUILD[id](sk),
   thief: (sk) => parrot(sk, true),
   pose: (m, t, act = 0) => POSE[m.id](m, t, act),
   poseParrot,
   // desenha um modelo solto num canvas de tamanho fixo; devolve o canvas do renderizador
   render(root, w, h, span, cy = .4, pitch = .126) { return spr().render(root, w, h, w / span, pitch, cy, 0); }
  };
 }
}
</script>
