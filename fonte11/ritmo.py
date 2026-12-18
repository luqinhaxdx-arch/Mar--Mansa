# Ritmo do jogo (carregado pelo build11.py depois do lendas.py). Ver patch-notes/ na raiz do repositório.

# ---------- Maré de principiante ----------
# Os primeiros 30 peixes do save mordem em 1/3 do tempo; do peixe 30 ao 100 a espera volta aos
# poucos ao normal. Só a espera pela mordida muda: viagem do barco, fisgada e recolher continuam iguais.
# Depende só do número de lançamentos do save (turns), então é igual no celular e no PC.
once('C = 45 + 195 * m()', 'C = (45 + 195 * m()) * mmRamp(t)')
once('function ve(e, t, r, i = 0, a = !0, o = -1, s = o, l = !0, u = !0, p = null) {',
     'function mmRamp(t) { return t < 30 ? 1 / 3 : t < 100 ? 1 / 3 + 2 / 3 * (t - 30) / 70 : 1; }\n'
     'function ve(e, t, r, i = 0, a = !0, o = -1, s = o, l = !0, u = !0, p = null) {')
