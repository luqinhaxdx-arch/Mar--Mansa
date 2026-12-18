# Etapa 4: Ritmo — 18/12/2026

## Resumo
- **Os peixes mordem mais rápido** (espera média de 142 s para 100 s). A Isca também ficou mais forte.
- **Visitas dos bichos e peixes valem o dobro.**
- **A caixinha ficou bem maior**: dá para ficar ~3 h longe no começo sem encher.
- **O pirata ficou mais leve**: leva 2% da pilha, e só quando a caixinha passa da metade.
- **Itens mais fortes**: a Isca especial deixa os peixes 2× mais rápidos, e o Apito triplica as visitas.
- **Começo mais gostoso**: nenhum peixe escapa nos primeiros 20, e as primeiras melhorias liberam mais cedo.
- **Novo: Maré dourada.** Quem pega todas as moedas de um Gold Fish ganha moedas ×2 por 2 minutos.
- **Novo: botão "Zerar partida"** nas Configurações, com confirmação.
- Saves atuais: nada é cobrado nem devolvido. Os níveis continuam iguais, a renda sobe na hora e a caixinha fica maior.

**Meta:** Farol em ~6 h para quem joga ativo, ~10 h para quem deixa no 2º monitor e ~24 h para quem deixa AFK
(antes: 12,5 h, 27 h e 13 dias). Contas completas em [`fonte11/ANALISE-RITMO.md`](../fonte11/ANALISE-RITMO.md).

## Detalhes
| # | O quê | Antes | Agora |
|---|---|---|---|
| 1 | Espera pela mordida | 45 a 240 s (média 142,5 s) | 32 a 168 s (média 100 s) |
| 2 | Isca, por nível | −7% de espera | −9% de espera (Isca VIII: −72%) |
| 3 | Valor de cada visita | 1 moeda | 2 moedas (Petisco, Farol, Ártico e coleção multiplicam em cima) |
| 4 | Moedas por peixe (comum → único) | 0,4 / 0,8 / 2,5 / 7 / 20 / 80 / 80 / 400 / 1.500 | 0,8 / 1,6 / 5 / 14 / 40 / 160 / 160 / 800 / 3.000 |
| 5 | Caixinha (visitas, nível 0 a VI) | 25 / 40 / 60 / 90 / 130 / 180 / 250 | 120 / 180 / 250 / 350 / 500 / 700 / 1.000 (em moedas: ×2 pelo valor da visita, ×4 no Farol) |
| 6 | Pirata | 1 moeda, ou 5% da pilha acima de 1/4 da caixinha | 1 moeda, ou 2% da pilha acima da metade |
| 7 | Isca especial (item) | peixes 30% mais rápidos | peixes mordem 2× mais rápido |
| 8 | Apito (item) | visitas ×2 | visitas ×3 |
| 9 | Começo | peixe pode escapar desde o 1º | nenhum peixe escapa nos primeiros 20 lançamentos |
| 9 | Peixes para liberar | Isca I: 20 · Molinete I: 30 · Linha I: 40 | Isca I: 10 · Molinete I: 20 · Linha I: 25 |
| 10 | Gold Fish | 15 a 50 moedas × valor | igual |
| — | Maré dourada (novo) | — | pegou todas as moedas do Gold Fish: visitas, peixes e papagaio pet ×2 por 2 minutos (aviso na tela) |
| — | Maré de principiante | continua | primeiros 30 peixes em 1/3 da espera, volta ao normal até o peixe 100 |

**Renda de referência de um save novo** (bichos e peixes, de dia, sem itens): ~144 moedas/h (antes ~67).
Caixinha de um save novo: 240 moedas (antes 25).

**O que ficou igual de propósito:** viagem do barco (o Farol continua sendo o que acelera o barco),
Gold Fish, lendas, pets, Farol (3.500 moedas e 100 peixes), Petisco e Caixa de gelo.
Os itens continuam custando ~10 minutos da sua renda, e as recompensas das lendas ~3 h da renda.
Como a renda dobrou, esses dois também sobem.

**Zerar partida:** Configurações → "Começar do zero" → "Zerar partida" → "Sim, apagar tudo".
Apaga tudo deste aparelho (peixes, moedas, melhorias, pets, lendas, conquistas e o tutorial já visto) e
recarrega o jogo. Uma cópia de segurança fica guardada no próprio navegador (`mare-mansa-antes-zerar`),
mas o jeito certo de guardar a partida é copiar o código de backup antes.

**Medido no jogo real** (save zerado, tempo acelerado no navegador, comprando a melhoria mais barata):

| Tempo de jogo | Peixes antes | Peixes agora | Moedas ganhas antes | Moedas ganhas agora |
|---|---|---|---|---|
| 1 h | 26 | 31 a 35 | 320 | 340 a 390 |
| 2 h | 48 | 57 a 60 | 448 | 630 a 810 |
| 4 h | (não medido) | 99 | (não medido) | 1.040 a 1.320 |
| 7 h | ~100 | 159 | 640 a 720 | 1.750 a 2.310 |

- "Antes" já inclui a Maré de principiante (a linha de 7 h de antes vem da medição anterior, sem ela).
- 100 peixes (o que o Farol pede) chegam em ~4 h (antes ~7 h).
- Sem contar Gold Fish nem lendas. Quem pega Gold Fish ganha bem mais (cada revoada vale ~20 a 65 moedas no começo).
- O teste gasta tudo na melhoria mais barata. Quem junta para o Farol chega nas 3.500 moedas em ~10 a 12 h jogando ativo.

**Próximos conteúdos (regra combinada):** Petisco e Caixa de gelo seguem sem limite. Isca, Linha e Molinete
têm limite, mas cada barco novo libera mais níveis. Cada barco novo dobra o valor e custa ~10× o anterior
(planejado: 250 mil, 2,5 milhões, 25 milhões).
