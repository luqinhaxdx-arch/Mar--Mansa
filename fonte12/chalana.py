# Chalana (barco 3): casa-barco de dois andares. Desenho em chalana/chalana.js.
# gear.chalana = 1 junto com gear.cabin = true (a Chalana reaproveita a lógica do Farol no térreo).
# Nenhuma chave de save muda; só campos novos opcionais.
js = (here / 'chalana' / 'chalana.js').read_text(encoding='utf-8')
once('function mmSmoother(root, sh, fo) {', js + 'function mmSmoother(root, sh, fo) {')
once('\tr ? h_(n, e, I_(e)) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);',
     '\tr ? (e.chalana ? mmChalana(n, e, I_(e)) : h_(n, e, I_(e))) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);\n\tlet mmCL = r && e.chalana ? mmChalanaLive(t, e) : null;')
once('let i = r ? g_(t, e) : null, a = r ? al(t, -2.448, 5.09, .3)',
     'let i = r ? g_(t, e) : null, a = r ? e.chalana ? al(t, -3.95, 6.78, .3) : al(t, -2.448, 5.09, .3)')
once('\t\tboat: t,\n\t\tmmS: mmS,', '\t\tboat: t,\n\t\tmmS: mmS,\n\t\tmmCL: mmCL,')
