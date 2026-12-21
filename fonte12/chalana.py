# Chalana (barco 3): casa flutuante com terraço. Desenho em chalana/chalana.js.
# gear.chalana = 1 junto com gear.cabin = true (a Chalana reaproveita a lógica do Farol no térreo).
# Nenhuma chave de save muda; só campos novos opcionais.
js = (here / 'chalana' / 'chalana.js').read_text(encoding='utf-8')
once('function mmSmoother(root, sh, fo) {', js + 'function mmSmoother(root, sh, fo) {')
once('\tr ? h_(n, e, I_(e)) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);',
     '\tr ? (e.chalana ? mmChalana(n, e, I_(e)) : h_(n, e, I_(e))) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);\n\tlet mmCL = r && e.chalana ? mmChalanaLive(t, e) : null;')
once('let i = r ? g_(t, e) : null, a = r ? al(t, -2.448, 5.09, .3)',
     'let i = r ? e.chalana ? mmChDoor(t, e) : g_(t, e) : null, a = r ? e.chalana ? al(t, ...mmChPts.flag) : al(t, -2.448, 5.09, .3)')
# porta da Chalana gira na dobradiça; a do Farol continua correndo de lado
once('\t\tf.position.x = -.25 - 1.433 * N;', '\t\tf.mmHinge ? f.mmHinge(N) : f.position.x = -.25 - 1.433 * N;')
once('\t\tboat: t,\n\t\tmmS: mmS,', '\t\tboat: t,\n\t\tmmS: mmS,\n\t\tmmCL: mmCL,')
