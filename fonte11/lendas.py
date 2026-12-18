# Relógio do jogo e lendas mais dinâmicas (carregado pelo build11.py depois do balanceamento.py).
# Usa once() do build11.py: cada trecho original precisa existir uma única vez em main.js.

# ---------- Relógio próprio: um dia inteiro do jogo a cada 1 hora real ----------
# Todos os jogadores veem a mesma hora (a conta sai do relógio do computador), mas o dia
# passa 24× mais rápido: no trampo também tem noite, entardecer e a janela do Navio fantasma.
once('var N = (e) => j(e - 108e5, 864e5) / 36e5;', 'var N = (e) => j(e / 15e4 + 7, 24);')
once('when: "Da meia-noite às 5h BRT",', 'when: "Da meia-noite às 5h (hora do mar)",')
once('"Volte entre 0h e 5h de Brasília."', '"Volte entre 0h e 5h (hora do mar)."')
once('y = t.phase + " · " + v + " BRT";', 'y = t.phase + " · " + v;')
once('"</span><b>" + v + " <small>BRT</small></b>", _.title = "Horário de Brasília"',
     '"</span><b>" + v + "</b>", _.title = "Hora do mar: um dia inteiro a cada 1 hora"')

# ---------- Lendas ----------
# 1) A pista não some: se ninguém clicar no círculo dourado, ele volta em ~90 s
#    (antes a espera inteira era sorteada de novo).
once('!a.clue || pu(a.clue, t) > 0 || (eu(a, i, a.clue.started ?? n), delete a.clue, r = !0);',
     '!a.clue || pu(a.clue, t) > 0 || (a.next = n + 90, delete a.clue, r = !0);')
# 2) Tarefas e fisgadas perfeitas: ligadas a cada captura (com a nota da fisgada).
once('function cu(e, t, n, i, a) {\n\tsu(e, ru[r(t.target, !!t.polar).id], t.end, n, i, a), t.polar || su(e, "stars", t.end, n, i, a);\n}',
     'function cu(e, t, n, i, a, g) {\n'
     '\tlet k = ru[r(t.target, !!t.polar).id];\n'
     '\tsu(e, k, t.end, n, i, a), t.polar || su(e, "stars", t.end, n, i, a), mmLeg(e, k, t, g), t.polar || mmLeg(e, "stars", t, g);\n'
     '}\n'
     '// Etapa 3 (Investigação) ganha uma tarefa; fisgadas perfeitas adiantam a busca (no máximo 30% da espera).\n'
     'var mmTaskOf = (k) => ({ ship: "rare", stars: "rare", stag: "rare", compass: "rare", fox: "rare" })[k] || "night", mmTaskN = (k) => mmTaskOf(k) === "rare" ? 1 : 3;\n'
     'function mmTaskOk(k, o) { return k === "tusk" || !o || o.step !== 3 || !o.mmT || (o.mmTask || 0) >= mmTaskN(k); }\n'
     'function mmTaskTxt(k, o) { let n = o.mmTask || 0, w = k === "stars" ? "no Mar Aberto" : "aqui"; return mmTaskOf(k) === "rare" ? "Investigue: pesque um peixe raro ou melhor " + w + " (" + n + " de 1)" : "Investigue: pesque " + mmTaskN(k) + " peixes à noite " + w + " (" + n + " de " + mmTaskN(k) + ")"; }\n'
     'function mmLeg(e, k, t, g) {\n'
     '\tlet o = k && e.diary?.notes?.[k];\n'
     '\tif (!o || e.diary.focus !== k || o.step >= 4) return;\n'
     '\tif (g === 4 && o.wait) {\n'
     '\t\tlet c = Math.min(180, o.wait * .3 - (o.mmCut || 0));\n'
     '\t\tc > 0 && (o.next -= c, o.mmCut = (o.mmCut || 0) + c);\n'
     '\t}\n'
     '\tif (o.step === 3 && !mmTaskOk(k, o)) {\n'
     '\t\tlet f = t?.fish, w = typeof ub !== "undefined" ? ub?.weather : null;\n'
     '\t\tif (f && (mmTaskOf(k) === "rare" ? (globalThis.mmSpecies?.[f.id]?.rank ?? 0) >= 2 : (w?.night ?? 0) > .6)) {\n'
     '\t\t\to.mmTask = (o.mmTask || 0) + 1;\n'
     '\t\t\tglobalThis.mmLegToast?.(Hl[k].name + " · investigação", mmTaskOk(k, o) ? "Tarefa feita! Agora é esperar a próxima pista." : mmTaskTxt(k, o));\n'
     '\t\t}\n'
     '\t}\n'
     '}')
once('cu(e, this.previous, c, this.seed, this.sightings);', 'cu(e, this.previous, c, this.seed, this.sightings, this.mmGrade);')
# A tarefa vale para quem entrou na etapa 3 a partir desta versão (quem já estava nela não trava).
once('c.step++, c.at = r, c.unread = !0, c.step < 4 ? eu(c, a, t.started ?? n)',
     'c.step++, c.at = r, c.unread = !0, c.mmT = 1, c.mmTask = 0, c.mmCut = 0, c.mmReady = 0, c.step < 4 ? eu(c, a, t.started ?? n)')
once('(_.step !== 2 || _.caught >= tu[g][1]) &', '(_.step !== 2 || _.caught >= tu[g][1]) && mmTaskOk(g, _) &')
once('(n.step !== 2 || n.caught >= tu.isle[1]);', '(n.step !== 2 || n.caught >= tu.isle[1]) && mmTaskOk("isle", n);')
# Diário: mostra a tarefa e que as perfeitas adiantam.
once('\tlet d = lu(s, a.t);\n\tif (d > 0) {\n\t\tlet e = Math.ceil(d / 60);\n\t\treturn "Próxima busca em ~" + (e < 60 ? e + " min" : Math.floor(e / 60) + " h" + (e % 60 ? " " + e % 60 + " min" : ""));',
     '\tlet d = lu(s, a.t);\n'
     '\tif (!mmTaskOk(e, s)) return mmTaskTxt(e, s) + (d > 0 ? " · busca em ~" + Math.ceil(d / 60) + " min" : "");\n'
     '\tif (d > 0) {\n\t\tlet e = Math.ceil(d / 60);\n'
     '\t\treturn "Próxima busca em ~" + (e < 60 ? e + " min" : Math.floor(e / 60) + " h" + (e % 60 ? " " + e % 60 + " min" : "")) + (s.wait && (s.mmCut || 0) < s.wait * .3 ? " · fisgadas perfeitas aqui adiantam" : "");')
# 3) Aviso quando a pista da lenda escolhida fica pronta (uma vez por etapa).
once('var lu = (e, t) => Math.max(0, e.next - t);',
     'var lu = (e, t) => Math.max(0, e.next - t);\n'
     'globalThis.mmLegToast = (a, b) => {\n'
     '\tlet d = document, x = d.getElementById("mmLegToast");\n'
     '\tx || (x = d.createElement("button"), x.id = "mmLegToast", x.type = "button", x.onclick = () => x.hidden = !0, d.body.append(x));\n'
     '\tx.innerHTML = "<small>Lendas</small><strong></strong><span></span>", x.querySelector("strong").textContent = a, x.querySelector("span").textContent = b, x.hidden = !1;\n'
     '\tclearTimeout(x.mmT), x.mmT = setTimeout(() => x.hidden = !0, 9e3);\n'
     '};\n'
     'setInterval(() => {\n'
     '\tlet g = globalThis.mmGame, b = g?.book, k = b?.diary?.focus, o = k && b.diary.notes?.[k];\n'
     '\tif (!o || o.step >= 4 || o.clue || document.hidden || lu(o, g.t) > 0 || o.step === 2 && o.caught < tu[k][1] || !mmTaskOk(k, o) || o.mmReady === o.step) return;\n'
     '\to.mmReady = o.step, mmLegToast("Pista pronta · " + Hl[k].name, "Vá para a região da lenda e fique de olho no círculo dourado. Ele espera você.");\n'
     '}, 5e3);')
# Diário: explica as regras novas.
once('<p>O círculo dourado dura 30 segundos. Se perder a pista, aguarde outro encontro na mesma etapa.</p>',
     '<p>Se perder o círculo dourado, ele volta em uns 2 minutos enquanto você estiver na região. Fisgadas perfeitas na região adiantam a busca, e a investigação pede uma tarefa (peixe raro ou pesca à noite). Um dia do mar dura 1 hora.</p>')
