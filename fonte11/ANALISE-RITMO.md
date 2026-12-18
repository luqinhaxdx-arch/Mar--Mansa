# Análise de ritmo: começo, meio e fim de jogo (18/12/2026)

## Resumo (para ler rápido)
- **O começo é lento porque tudo rende pouco e as melhorias demoram demais para se pagar.**
  Um Amigo I (50 moedas) leva ~10 h para se pagar; uma Isca I (100 moedas), ~75 h.
  Por isso comprar melhoria "não parece fazer diferença".
- **Quem joga AFK hoje praticamente nunca chega no Farol** (dia 13 na simulação): a caixinha enche
  em ~35 min e, cheia, o pirata leva 5% a cada passagem.
- **Quem joga monitorando (2º monitor) leva ~3 dias** para o Farol. Só quem clica em todo Gold Fish
  chega no Farol no primeiro dia.
- **Depois do Farol o jogo acelera bem** (Petisco e Caixa de gelo se somam), então o problema é o
  começo e o meio, não o fim.

**Proposta (Etapa 4, Ritmo):** pesca 30% mais rápida, visita e peixe valendo o dobro, caixinha
bem maior, pirata mais leve e itens mais fortes. Resultado simulado: Farol em ~10 h monitorando,
~24 h em AFK e ~6 h para quem clica em todo Gold Fish.

## Como foi medido
1. **Jogo real, save zerado** (navegador com o tempo acelerado, `scratchpad/gpt/early.js`): um jogador
   ativo (coleta a cada 2 min, fisgada perfeita) e um AFK (coleta a cada 30 min), comprando a melhoria
   mais barata sempre que dá.
   - ~14 peixes por hora do começo ao fim (1º peixe em ~3,5 min, 100 peixes em ~7 h).
   - ~640 a 720 moedas ganhas nas primeiras 7 h; a 1ª melhoria só com ~1 h.
   - Jogar ativo quase não muda os peixes por hora.
2. **Simulador novo** (`simulador/ritmo.js`, calibrado com a medição acima), com três perfis:
   - **Ativo:** 12 h por dia, coleta a cada 2 min, pega 85% dos Gold Fish, fisgada perfeita.
   - **Monitorando:** 10 h por dia no 2º monitor, coleta a cada 30 min, pega 35% dos Gold Fish.
   - **AFK:** 24 h ligado, coleta a cada 3 h, sem Gold Fish.

   Ele compra pets, o Farol e as melhorias que se pagam em até 3 h. Depois do Farol, compra tudo.

## De onde vêm as moedas hoje (save novo, por hora)
| Fonte | Moedas/h | Observação |
|---|---|---|
| Visitas dos bichos | ~40 | 45/h de dia e ~30 à noite; limitadas pela caixinha |
| Peixes | ~17 | 14 peixes/h × ~1,2 moeda |
| Descobertas | ~60 no começo, cai depois | 5 a 30 por espécie nova |
| Gold Fish | até ~130 | só para quem clica: ~5 por hora, 15 a 50 moedas cada |
| Lendas | 500 a 1.000 por lenda | demoram horas (ótimo como está) |

## Resultado da simulação
**Hoje (já com a Maré de principiante)**

| Perfil | 100 peixes | Farol | Renda/h no dia 1 | dia 3 | dia 7 | dia 14 |
|---|---|---|---|---|---|---|
| Ativo (12 h por dia) | 4,9 h | 12,5 h (dia 2) | 333 | 4.001 | 8.181 | 11.445 |
| Monitorando (2º monitor) | 4,9 h | 26,9 h (dia 3) | 136 | 440 | 2.513 | 4.532 |
| AFK (24 h, coleta a cada 3 h) | 4,9 h | 297 h (dia 13) | 75 | 81 | 81 | 627 |

**Proposta (Etapa 4)**

| Perfil | 100 peixes | Farol | Renda/h no dia 1 | dia 3 | dia 7 | dia 14 |
|---|---|---|---|---|---|---|
| Ativo (12 h por dia) | 4,1 h | 5,6 h (dia 1) | 3.650 | 27.964 | 55.756 | 70.692 |
| Monitorando (2º monitor) | 4,1 h | 10,5 h (dia 2) | 402 | 7.231 | 21.920 | 31.278 |
| AFK (24 h, coleta a cada 3 h) | 4,1 h | 24 h (dia 2) | 249 | 12.513 | 25.432 | 32.944 |

(As horas são de jogo ligado. "Dia 2" para quem monitora quer dizer a segunda sessão de 10 h.)

## Diagnóstico por fase
**Começo (0 a 100 peixes):** peixe a cada ~4 min, ~60 a 100 moedas/h. As primeiras melhorias custam
50 a 100 moedas, mas dão +5 moedas/h ou menos. O item "Isca especial" (+30% por 15 min) rende ~1 peixe
a mais. A Maré de principiante (já no ar) resolve os primeiros 30 minutos; o resto continua lento.

**Meio (100 peixes até o Farol):** é aqui que o jogador trava.
- A caixinha pequena (25 a 60 visitas) obriga a coletar a cada meia hora.
- O pirata leva 5% por passagem quando a caixinha passa de 1/4. Quem fica 3 h fora perde quase tudo
  que passou do limite.
- O Farol (3.500) equivale a ~25 a 45 h de renda de quem não clica em todo Gold Fish.

**Fim (depois do Farol):** a renda cresce rápido (Petisco + Caixa de gelo + coleção) e chega a milhares
por hora em uma semana. Esse é o lugar certo para os próximos barcos e mapas: cada barco novo pode
custar ~1 a 2 dias da renda daquele momento.

## Proposta detalhada (Etapa 4, Ritmo)
| # | Mudança | Hoje | Proposta | Por quê |
|---|---|---|---|---|
| 1 | Espera pela mordida (média) | 142 s | 100 s | ~14 → ~18 peixes/h sem melhoria; a viagem do barco não muda |
| 2 | Isca por nível | −7% de espera | −9% de espera | a Isca vira a melhoria de "pescar mais" de verdade (Isca VIII: ~32 peixes/h) |
| 3 | Valor base da visita | 1 moeda | 2 moedas | todas as melhorias se pagam na metade do tempo |
| 4 | Moedas por peixe | comum 0,4 … único 1.500 | tudo ×2 | pescar passa a pesar na renda (combo e Caixa de gelo junto) |
| 5 | Caixinha (visitas) | 25, 40, 60, 90, 130, 180, 250 | 120, 180, 250, 350, 500, 700, 1.000 | AFK aguenta ~3 h no começo e ~20 h no máximo |
| 6 | Pirata | 5% da pilha acima de 1/4 | 2% da pilha acima de 1/2 (abaixo: 1 moeda) | continua aparecendo, mas não zera quem está AFK; o gato segue útil |
| 7 | Isca especial (item) | +30% por 15 min | peixes 2× mais rápidos por 15 min | o item precisa render mais do que custa |
| 8 | Apito (item) | visitas ×2 | visitas ×3 | mesmo motivo |
| 9 | Começo | — | nenhum peixe escapa nos primeiros 20; Isca I com 10 peixes, Molinete I com 20, Linha I com 25 | primeira meia hora mais gostosa |
| 10 | Gold Fish | 15 a 50 × valor | igual | já é forte para quem joga ativo |

**Ideia extra, estilo Cookie Clicker (opcional):** quem pega todas as moedas de um Gold Fish ganha
"Maré dourada", com todas as moedas ×2 por 2 minutos. Junto com o Apito e o combo de fisgadas, isso
cria aqueles momentos de "combo" que multiplicam a renda.

**Regra para conteúdo novo:** cada barco depois do Farol multiplica o valor por 2 e custa ~1 a 2 dias
da renda de quem está monitorando naquele ponto. Cada mapa novo traz espécies novas, e com elas o bônus
de coleção e as descobertas.

**Saves atuais:** nada é cobrado nem devolvido. Os níveis continuam os mesmos e a renda de todo mundo
sobe na hora (~2×), e a caixinha fica maior.

## Meio e fim de jogo (conferido antes de implementar)
`node fonte11/simulador/fases.js` mostra, a cada fase (2 h a 300 h de jogo), a renda por hora, em quanto
tempo a melhor compra se paga e quanto tempo leva para juntar o dinheiro dela.

| Monitorando | 2 h | 24 h | 48 h | 96 h | 168 h | 300 h |
|---|---|---|---|---|---|---|
| Proposta sem barcos novos: renda/h | 404 | 3,4 mil | 14,5 mil | 26,7 mil | 33,7 mil | 40 mil |
| Proposta sem barcos novos: compra se paga em | 3 h | 8 h | 57 h | 200 h | 484 h | 1.000 h |
| Proposta + barcos futuros: compra se paga em | 3 h | 8 h | 8 h | 8 h | 8 h | 9 h |

- **Começo e meio (até ~4 dias):** sempre há compra em 10 a 20 minutos, e ela se paga em poucas horas.
- **Fim sem conteúdo novo:** a renda quase para de subir e as melhorias infinitas ficam caras demais. É o
  ponto de entrar barco e mapa novo.
- **Com barcos novos** (valor ×2 cada, preços 250 mil, 2,5 mi e 25 mi): o ritmo fica estável. Monitorando chega
  ao Barco 3 com ~80 h e ao Barco 4 com ~230 h; AFK ao Barco 3 com ~130 h.
- **Testado e descartado:** melhorias infinitas dobrando a cada 10 níveis (estilo Cookie Clicker). A renda
  explode para bilhões por hora em 2 dias.
- **Regra combinada:** dinheiro (Petisco, Caixa de gelo) sem limite; velocidade e chance (Isca, Linha,
  Molinete) com limite que sobe a cada barco novo, para não deixar correr as lendas.

## Arquivos
- `simulador/ritmo.js`: simulador (rode `node fonte11/simulador/ritmo.js hoje,rampa,H`).
- `simulador/ritmo-propostas.js`: variações testadas (A a I; a proposta é a **H**).
- `simulador/tabela.js`: gera as tabelas acima.
- `simulador/fases.js`: tabela por fase (meio e fim de jogo), com e sem barcos futuros.
