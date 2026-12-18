# Ritmo do jogo (carregado pelo build11.py depois do lendas.py). Ver patch-notes/ na raiz do repositório.

# ---------- Maré de principiante ----------
# Os primeiros 30 peixes do save mordem em 1/3 do tempo; do peixe 30 ao 100 a espera volta aos
# poucos ao normal. Só a espera pela mordida muda: viagem do barco, fisgada e recolher continuam iguais.
# Depende só do número de lançamentos do save (turns), então é igual no celular e no PC.
once('C = 45 + 195 * m()', 'C = (45 + 195 * m()) * mmRamp(t)')
once('function ve(e, t, r, i = 0, a = !0, o = -1, s = o, l = !0, u = !0, p = null) {',
     'function mmRamp(t) { return t < 30 ? 1 / 3 : t < 100 ? 1 / 3 + 2 / 3 * (t - 30) / 70 : 1; }\n'
     'function ve(e, t, r, i = 0, a = !0, o = -1, s = o, l = !0, u = !0, p = null) {')

# =====================================================================================
# Etapa 4 (Ritmo): pesca mais rápida, visita e peixe valendo o dobro, caixinha maior,
# pirata mais leve, itens mais fortes, começo mais gostoso e Maré dourada.
# Simulação em fonte11/ANALISE-RITMO.md (proposta H). Saves: nada cobrado nem devolvido.
# =====================================================================================
# 1) Espera pela mordida: média de 142 s → 100 s (a viagem do barco não muda).
once('C = (45 + 195 * m()) * mmRamp(t)', 'C = (32 + 136 * m()) * mmRamp(t)')
# 9a) Nenhum peixe escapa nos primeiros 20 lançamentos.
once('A = m() < .15,', 'A = m() < .15 && t > 20,')
# 2) Isca: −9% de espera por nível (era −7%). 7) Isca especial: peixes 2× mais rápidos.
once('o = C * (1 - .07 * e), s = p[7] == null ? o : Math.min(o, p[7] / 1e3), c = a - C * .07 * e - (p[6] & 1 ? s * (1 - 1 / 1.3) : 0);',
     'o = C * (1 - .09 * e), s = p[7] == null ? o : Math.min(o, p[7] / 1e3), c = a - C * .09 * e - (p[6] & 1 ? s * .5 : 0);')
once('effect: "Peixes aparecem 30% mais rápido.",', 'effect: "Peixes mordem 2× mais rápido.",')
once('now: (e) => e ? "Os peixes mordem " + e * 7 + "% mais rápido." : "Os peixes mordem no ritmo normal.",',
     'now: (e) => e ? "Os peixes mordem " + e * 9 + "% mais rápido." : "Os peixes mordem no ritmo normal.",')
once('next: (e) => "Peixes mordem " + (e + 1) * 7 + "% mais rápido. Renda:', 'next: (e) => "Peixes mordem " + (e + 1) * 9 + "% mais rápido. Renda:')
# 9b) Primeiras melhorias mais cedo: Isca I com 10 peixes, Molinete I com 20, Linha I com 25.
once('levels: [[20, 100], [50, 250],', 'levels: [[10, 100], [50, 250],')
once('levels: [[40, 150], [150, 500],', 'levels: [[25, 150], [150, 500],')
once('levels: [[30, 120], [120, 400],', 'levels: [[20, 120], [120, 400],')
# 3) Cada visita vale 2 moedas (×2 em tudo que vem das visitas e no tamanho da caixinha).
# 5) Caixinha em visitas: 120 a 1.000 (era 25 a 250).
once('var nd = 3500, rd = [25, 40, 60, 90, 130, 180, 250],', 'var mmVisV = 2, nd = 3500, rd = [120, 180, 250, 350, 500, 700, 1e3],')
once('function mmRate(e, o = {}) { return Math.round((mmBase * mmVis(e, o) + mmFishH(e, o) * 1.24 * mmIce(e, o))',
     'function mmTideK() { return (globalThis.mmCoins?.S?.tide || 0) > Date.now() ? 2 : 1; }\n'
     'function mmRate(e, o = {}) { return Math.round((mmBase * mmVisV * mmVis(e, o) + mmFishH(e, o) * 2.48 * mmIce(e, o))')
once('3600 / (65 + 142.5 * (1 - .07 * (o.isca', '3600 / (65 + 100 * (1 - .09 * (o.isca')
once('return Math.round((rd[L] || 25) * (active ? mmFarolCap : 1)', 'return Math.round((rd[L] || 120) * mmVisV * (active ? mmFarolCap : 1)')
# 8) Apito: visitas ×3 (era ×2). Maré dourada dobra tudo por 2 minutos.
once('let v = (p.frac || 0) + n * mmGain(p) * (p.effects?.whistle > (a()?.t ?? 0) ? 2 : 1), k = Math.floor(v);',
     'let v = (p.frac || 0) + n * mmVisV * mmGain(p) * (p.effects?.whistle > (a()?.t ?? 0) ? 3 : 1) * mmTideK(), k = Math.floor(v);')
once('effect: "Cada visita de animal traz o dobro de moedas."', 'effect: "Cada visita de animal traz o triplo de moedas."')
once('r = u(mmRate(p) * (n ? 2 : 1));', 'r = u(mmRate(p) * (n ? 2.5 : 1) * mmTideK());')
once('(n ? " · Apito ativo ×2" : "")', '(n ? " · Apito ativo ×3" : "") + (mmTideK() > 1 ? " · Maré dourada ×2" : "")')
once('s.classList.toggle("mmBoost", n);', 's.classList.toggle("mmBoost", n || mmTideK() > 1);')
once('let mmP = r ? Math.max(1, Math.round(2 * r * mmGain(p))) : 0;', 'let mmP = r ? Math.max(1, Math.round(2 * r * mmVisV * mmGain(p) * mmTideK())) : 0;')
# 4) Moedas por peixe ×2.
once('[.4, .8, 2.5, 7, 20, 80, 80, 400, 1500][s.rank] * (c.variant ? 2 : 1) * t * x * mmIce(p) * mmGain(p)',
     '[.8, 1.6, 5, 14, 40, 160, 160, 800, 3e3][s.rank] * (c.variant ? 2 : 1) * t * x * mmIce(p) * mmGain(p) * mmTideK()')
# 6) Pirata: 1 moeda, ou 2% da pilha se a caixinha passar da metade (era 5% acima de 1/4).
once('let e = n.pile >= id(n) * .25 ? Math.max(1, Math.round(n.pile * .05)) : 1;', 'let e = n.pile >= id(n) * .5 ? Math.max(1, Math.round(n.pile * .02)) : 1;')
once('Ele passa a cada 2 a 5 minutos e leva 1 moeda, ou 5% da pilha se a caixinha passar de 1/4.',
     'Ele passa a cada 2 a 5 minutos e leva 1 moeda, ou 2% da pilha se a caixinha passar da metade.')
once('A cada 2 a 5 minutos o pirata leva 1 moeda, ou 5% da pilha se a caixinha passar de 1/4.',
     'A cada 2 a 5 minutos o pirata leva 1 moeda, ou 2% da pilha se a caixinha passar da metade.')
# Maré dourada: pegou todas as moedas de um Gold Fish → todas as moedas ×2 por 2 minutos.
once('n && (r.perfectFlock = (r.perfectFlock || 0) + 1, t.progress()),', 'n && (r.perfectFlock = (r.perfectFlock || 0) + 1, t.progress(), globalThis.mmGoldTide?.()),')
once('\t\tlet mmFish = (c) => {',
     '\t\tglobalThis.mmGoldTide = () => {\n'
     '\t\t\tp.tide = Date.now() + 12e4, g();\n'
     '\t\t\te.hidden || setTimeout(() => globalThis.mmLegToast?.("Maré dourada!", "Todas as moedas valem o dobro por 2 minutos.", "Gold Fish"), 900);\n'
     '\t\t};\n'
     '\t\tlet mmFish = (c) => {')

# ---------- Configurações: começar do zero (com confirmação) ----------
once('${globalThis.mmSettings?.() || ""}<p class="sub" id="info">',
     '${globalThis.mmSettings?.() || ""}<div class="mmPrefs mmReset"><b>Começar do zero</b>'
     '<p class="sub">Apaga a partida deste aparelho: peixes, moedas, melhorias, pets, lendas e conquistas. Se quiser guardar a atual, copie o código de backup antes.</p>'
     '<div class="seg mmRow"><button type="button" id="mmResetAsk">Zerar partida</button></div>'
     '<div id="mmResetSure" hidden><p class="sub mmWarn">Tem certeza? Isso não pode ser desfeito.</p>'
     '<div class="seg mmRow"><button type="button" id="mmResetNo">Cancelar</button><button type="button" id="mmResetYes" class="mmDanger">Sim, apagar tudo</button></div></div></div>'
     '<p class="sub" id="info">')
once('\t}, hb();\n}\nfunction Wy() {',
     '\t}, hb();\n'
     '\tlet mmRA = Q("#mmResetAsk"), mmRS = Q("#mmResetSure");\n'
     '\tmmRA && (mmRA.onclick = () => { mmRS.hidden = !1, mmRA.hidden = !0; }, Q("#mmResetNo").onclick = () => { mmRS.hidden = !0, mmRA.hidden = !1; }, Q("#mmResetYes").onclick = () => {\n'
     '\t\tglobalThis.mmNoSave = !0;\n'
     '\t\ttry {\n'
     '\t\t\tlet e = {};\n'
     '\t\t\tfor (let t = 0; t < localStorage.length; t++) { let n = localStorage.key(t); /^mare/.test(n) && n !== "mare-mansa-antes-zerar" && (e[n] = localStorage.getItem(n)); }\n'
     '\t\t\ttry { localStorage.setItem("mare-mansa-antes-zerar", JSON.stringify(e)); } catch {}\n'
     '\t\t\tfor (let t of Object.keys(e)) localStorage.removeItem(t);\n'
     '\t\t} catch {}\n'
     '\t\tlocation.reload();\n'
     '\t});\n'
     '}\nfunction Wy() {')
once('let i = n ? "Todas as moedas coletadas!" : "Fim da revoada";', 'let i = n ? "Todas as moedas! Maré dourada ×2" : "Fim da revoada";')
# Aviso grande (o mesmo das lendas) aceita outro título pequeno, para a Maré dourada.
once('globalThis.mmLegToast = (a, b) => {', 'globalThis.mmLegToast = (a, b, c) => {')
once('x.innerHTML = "<small>Lendas</small><strong></strong><span></span>",', 'x.innerHTML = "<small>" + (c || "Lendas") + "</small><strong></strong><span></span>",')
