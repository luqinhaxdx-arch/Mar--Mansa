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

  // ---------- Cachorro (sentado) ----------
  function dog(sk) {
   const root = Dc(), body = Dc(root), head = Dc(root, 0, .66, .1), jaw = Dc(head, 0, -.075, .11), tail = Dc(root, 0, .17, -.27);
   const earL = Dc(head, -.155, .07, -.02), earR = Dc(head, .155, .07, -.02);
   const c = sk.body, l = sk.light, d = sk.dark, sp = sk.spots;
   K(body, c, 0, .33, -.05, .2, .28, .21).rotation.x = -.28;
   K(body, l, 0, .38, .09, .13, .2, .09).rotation.x = -.22;
   for (const s of [-1, 1]) {
    K(body, c, s * .135, .155, -.09, .11, .135, .175);
    K(body, c, s * .15, .04, .05, .06, .038, .105);
    Ic(body, c, [s * .085, .36, .07], [s * .09, .06, .115], .052, .044);
    K(body, l, s * .09, .035, .145, .057, .036, .068);
    for (const k of [-1, 0, 1]) K(body, d, s * .09 + k * .022, .03, .205, .008, .012, .008);
   }
   if (sp) { K(body, sp, .16, .42, -.1, .06, .1, .1); K(body, sp, -.12, .25, -.15, .08, .08, .09); K(body, sp, .13, .17, -.17, .06, .07, .07); }
   const collar = Lc(body, "#d23b3b", 0, .555, .055, .128, .032); collar.rotation.x = PI / 2 - .35;
   K(body, "#f2c14e", 0, .5, .185, .034, .034, .016).rotation.x = -.3;
   // cabeça
   K(head, c, 0, 0, 0, .175, .16, .165);
   K(head, c, 0, .075, -.02, .14, .09, .13);
   if (sp) K(head, sp, .09, .07, .03, .09, .085, .1);
   K(head, l, 0, -.045, .125, .1, .08, .1);
   K(head, "#1d1a1f", 0, -.008, .225, .036, .028, .026);
   K(head, "#7a5a52", 0, -.075, .2, .022, .006, .01);
   for (const s of [-1, 1]) {
    K(head, "#1b1a20", s * .072, .05, .135, .027, .031, .02);
    K(head, "#ffffff", s * .064, .062, .152, .009, .009, .006);
   }
   K(earL, sk.ear, 0, -.1, 0, .05, .125, .085).rotation.z = .3;
   K(earR, sk.ear, 0, -.1, 0, .05, .125, .085).rotation.z = -.3;
   K(jaw, l, 0, -.006, .05, .072, .028, .07);
   K(jaw, "#e86a7a", 0, .012, .06, .04, .012, .05);
   Ic(tail, c, [0, 0, 0], [0, .13, -.11], .042, .028);
   K(tail, sp ? l : c, 0, .145, -.125, .03, .034, .03);
   return finish({ id: "dog", root, body, head, jaw, tail, earL, earR, top: .9 });
  }
  function poseDog(m, t, act) {
   const bark = act * Math.max(0, sin(t * 17));
   m.head.rotation.set(-.08 - .22 * act - .08 * bark + .04 * sin(t * .9), .22 * sin(t * .45) * (1 - act), .1 * sin(t * .7) * (1 - act));
   m.jaw.rotation.x = .5 * bark;
   m.earL.rotation.z = .12 * sin(t * 1.3) - .25 * bark; m.earR.rotation.z = -.12 * sin(t * 1.3 + 1) + .25 * bark;
   m.tail.rotation.y = sin(t * (7 + 6 * act)) * .75;
   m.body.scale.y = 1 + .018 * sin(t * 2.3) + .03 * bark;
   m.head.position.y = .66 + .012 * sin(t * 2.3) + .02 * bark;
  }

  // ---------- Gato (sentado) ----------
  function cat(sk) {
   const root = Dc(), body = Dc(root), head = Dc(root, 0, .53, .06), eyes = Dc(head, 0, .022, .118), jaw = Dc(head, 0, -.06, .11), tail = Dc(root, .04, .06, -.2);
   const c = sk.body, l = sk.light, tux = sk.tux, st = sk.stripe, chest = tux ? l : sk.stripe ? l : c;
   K(body, c, 0, .26, -.04, .16, .25, .17).rotation.x = -.2;
   K(body, chest, 0, .3, .085, .1, .16, .08).rotation.x = -.18;
   for (const s of [-1, 1]) {
    K(body, c, s * .11, .12, -.07, .1, .12, .15);
    Ic(body, c, [s * .06, .28, .07], [s * .062, .045, .1], .042, .034);
    K(body, tux ? l : c, s * .062, .028, .125, .045, .03, .058);
   }
   if (st) for (let i = 0; i < 3; i++) K(body, st, 0, .2 + i * .1, -.15 + i * .01, .128, .02, .065).rotation.x = -.3;
   // cabeça
   K(head, c, 0, 0, 0, .165, .14, .145);
   K(head, tux || st ? l : c, 0, -.05, .098, .08, .052, .05);
   K(head, "#e58b9a", 0, -.022, .145, .02, .015, .012);
   if (st) { K(head, st, 0, .1, .07, .02, .045, .03); K(head, st, -.05, .095, .065, .014, .035, .02).rotation.z = .4; K(head, st, .05, .095, .065, .014, .035, .02).rotation.z = -.4; }
   if (tux) K(head, l, 0, -.02, .1, .045, .07, .05);
   for (const s of [-1, 1]) {
    K(eyes, sk.eye, s * .066, 0, 0, .036, .04, .02);
    K(eyes, "#121114", s * .066, 0, .016, .011, .031, .008);
    K(eyes, "#ffffff", s * .058, .015, .018, .007, .007, .005);
    Fc(head, c, s * .095, .13, -.01, .003, .058, .13, 5).rotation.z = -s * .32;
    Fc(head, "#e9a0a8", s * .092, .125, .012, .003, .036, .085, 5).rotation.z = -s * .32;
    Ic(head, "#f4f1e8", [s * .055, -.045, .13], [s * .21, -.025, .15], .0045);
    Ic(head, "#f4f1e8", [s * .055, -.055, .13], [s * .2, -.085, .14], .0045);
   }
   K(jaw, "#7a2a35", 0, -.004, .03, .035, .012, .025);
   K(jaw, tux || st ? l : c, 0, -.012, .025, .05, .018, .035);
   Rc(tail, c, [[0, 0, 0], [.06, .015, -.1], [.14, .09, -.14], [.19, .23, -.12], [.18, .34, -.05]], .032, 14);
   K(tail, tux ? l : c, .18, .345, -.05, .033);
   return finish({ id: "cat", root, body, head, eyes, jaw, tail, top: .75 });
  }
  function poseCat(m, t, act) {
   const blink = (t % 4.3) < .14 ? .15 : 1;
   m.eyes.scale.y = blink;
   m.head.rotation.set(.04 * sin(t * .6) + .18 * act, .3 * sin(t * .33) * (1 - act), .08 * sin(t * .8) * (1 - act));
   m.jaw.rotation.x = .5 * act;
   m.tail.rotation.set(-.35 * act, .35 * sin(t * 1.4), .08 * sin(t * 2.1));
   m.tail.scale.setScalar(1 + .25 * act);
   m.body.scale.y = 1 + .015 * sin(t * 2) + .06 * act;
   m.head.position.y = .53 + .01 * sin(t * 2) + .03 * act;
  }

  // ---------- Papagaio ----------
  const BIRD = {
   "Verde": { beak: "#d6c08e", low: "#b9a173", tail: "#2f9a45", ring: "#f3efe0" },
   "Arara-azul": { beak: "#26262c", low: "#26262c", tail: "#1d5fae", ring: "#ffd23f", long: 1 },
   "Arara-vermelha": { beak: "#f1e6d0", low: "#26262c", tail: "#2c6fd1", face: "#f4f1e8", long: 1 },
   "Cacatua": { beak: "#3a3a40", low: "#3a3a40", tail: "#e6e0d2", ring: "#e9edf2" },
   thief: { beak: "#d6c08e", low: "#b9a173", tail: "#2c6fd1", ring: "#f3efe0", long: 1 }
  };
  function parrot(sk, pirate) {
   const x = BIRD[pirate ? "thief" : sk.name] || BIRD.Verde;
   const root = Dc(), body = Dc(root), head = Dc(root, 0, .4, .035), wL = Dc(root, -.088, .33, -.005), wR = Dc(root, .088, .33, -.005), coin = Dc(head, 0, -.075, .15), tail = Dc(root, 0, .12, -.07);
   K(body, sk.body, 0, .23, 0, .105, .175, .105).rotation.x = .28;
   K(body, sk.belly, 0, .2, .048, .078, .135, .06).rotation.x = .28;
   if (sk.band) K(body, sk.band, 0, .32, .02, .1, .03, .1).rotation.x = .28;
   for (const s of [-1, 1]) {
    Ic(body, "#7b7f86", [s * .042, .06, .035], [s * .045, .015, .05], .018);
    K(body, "#7b7f86", s * .045, .012, .07, .022, .012, .034);
   }
   Ic(tail, x.tail, [0, 0, 0], [0, -.2, x.long ? -.3 : -.18], .05, .014);
   Ic(tail, sk.dark, [.02, -.02, -.01], [.03, -.17, x.long ? -.26 : -.15], .03, .01);
   // cabeça
   K(head, sk.head, 0, 0, 0, .095, .092, .092);
   for (const s of [-1, 1]) {
    if (x.face) K(head, x.face, s * .052, -.012, .055, .036, .042, .022);
    K(head, x.ring, s * .056, .016, .062, .022, .022, .012);
    K(head, "#141316", s * .061, .016, .07, .013, .013, .008);
    K(head, "#ffffff", s * .058, .021, .077, .004, .004, .003);
   }
   K(head, x.beak, 0, -.018, .088, .042, .045, .045);
   K(head, x.beak, 0, -.058, .108, .018, .032, .02).rotation.x = -.45;
   K(head, x.low, 0, -.05, .07, .032, .022, .032);
   if (sk.crest) for (let i = 0; i < 4; i++) Ic(head, sk.crest, [0, .07, -.01], [(i - 1.5) * .025, .21 - i * .02, -.09 + i * .03], .022, .006);
   if (pirate) {
    K(head, "#c8352d", 0, .03, -.006, .1, .068, .1);
    K(head, "#c8352d", -.02, .03, -.1, .032, .028, .028);
    Ic(head, "#c8352d", [-.02, .03, -.11], [-.04, -.04, -.17], .018, .008);
    Ic(head, "#c8352d", [-.02, .03, -.11], [.02, -.05, -.16], .018, .008);
    for (const p of [[.05, .075, .05], [-.04, .085, .04], [0, .095, -.03], [.07, .05, -.04]]) K(head, "#fff6e4", ...p, .012, .012, .012);
    K(head, "#111014", .061, .016, .07, .03, .03, .012);
    Ic(head, "#111014", [.075, .035, .06], [.04, .08, -.07], .006);
   }
   for (const [g, s] of [[wL, -1], [wR, 1]]) {
    K(g, sk.wing, 0, -.085, -.02, .035, .15, .09).rotation.x = .35;
    K(g, sk.dark, 0, -.2, -.075, .028, .065, .05).rotation.x = .5;
   }
   Fc(coin, "#f2c14e", 0, 0, 0, .052, .052, .014, 18).rotation.x = PI / 2;
   K(coin, "#d9962a", 0, 0, .008, .03, .03, .004);
   const m = finish({ id: "parrot", root, body, head, wL, wR, coin, tail, top: .55 });
   m.coin.visible = false;
   return m;
  }
  function poseParrot(m, t, fly, coin) {
   m.coin.visible = !!coin;
   const f = fly ? sin(t * 22) : 0;
   m.wL.rotation.set(0, 0, fly ? -(1.25 + .75 * f) : -.03 - .02 * sin(t * 2));
   m.wR.rotation.set(0, 0, fly ? 1.25 + .75 * f : .03 + .02 * sin(t * 2));
   m.head.rotation.set(fly ? -.75 : .1 * sin(t * 1.7) + .12 * Math.max(0, sin(t * 5)) * (sin(t * .7) > .6 ? 1 : 0), fly ? 0 : .5 * sin(t * .55), fly ? 0 : .2 * sin(t * .9));
   m.tail.rotation.x = fly ? -.35 : .05 * sin(t * 2);
   m.root.position.y = fly ? .04 * f : 0;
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
