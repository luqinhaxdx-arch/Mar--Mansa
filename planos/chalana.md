# Plano: barco novo "Chalana" (rascunho de 21/12/2026)

Status: **planejado, não implementado. Tudo aprovado pelo dono em 21/12/2026, inclusive as 8 animações extras da seção 10.** Amanhã é só executar.
Referência visual mandada pelo dono: casa-barco de dois andares (cabine com janelas, deck de cima, casco comprido).
Adaptar para o nosso estilo 3D (low-poly, cores por vértice, mesmo traço do Clássico e do Farol).

## 1. Lugar no jogo
- Barco de fim de jogo intermediário, **não é o último**: depois vêm mais mapas, eventos e barcos.
- Meta: uns 3 a 4 dias jogados para conseguir.
- Sem "quadro de meta final" na loja (decisão do dono): ele aparece na loja como os outros barcos.

## 2. Requisitos (decididos)
| Requisito | Valor |
|---|---|
| Moedas | 100.000 |
| Capturas no total (repetidos contam, já salvas no `book.played`) | 1.500 |
| Espécies descobertas | 30 espécies da Amazônia |

## 3. Vantagens
| Item | Farol hoje | Chalana |
|---|---|---|
| Velocidade de navegação | ×1,3 do Clássico | ×1,6 (com Vento favorável: ×2) |
| Troca de ponto de pesca | 15 a 69 s | 12,5 a 56 s |
| Travessia Mar Aberto → Ártico | 3,3 a 8,3 min | 2,7 a 6,8 min |
| Moedas (visitas e peixes) | ×1,5 | ×1,75 |
| Caixinha (capacidade) | ×2 | ×2,5 |
| Pets no barco | 2 | 3 (todos juntos) |
| Porta-varas | não tem | até 2 (compra à parte) |

## 4. Porta-varas (mecânica nova)
- O barco vem **sem** porta-vara. São 2 melhorias compradas uma de cada vez: Porta-vara I e Porta-vara II.
- Preço: I = 60.000 moedas, II = 120.000 moedas.
- Cada porta-vara segura uma vara extra que **pesca sozinha**, fixa na lateral do barco, à mostra para a câmera.
- **Ritmo:** cada vara extra pesca na metade do ritmo da vara principal (espera pela mordida 2 vezes maior).
  Com as 2: o dobro da pesca da vara principal sozinha.
- **Toque (decidido):**
  - A vara extra fisga com um "!" em cima dela.
  - Sem toque, ela pega o peixe normal sozinha.
  - Com toque a tempo, a pesca é perfeita (mesma janela da vara principal).
  - As mordidas das varas nunca coincidem: pelo menos 4 s entre uma e outra.
  - Área de toque grande no celular (mínimo de 44 pt).
- O que as varas extras contam:
  - contam: moedas, capturas, descobertas de espécies e coleção;
  - não contam: tarefas de lenda e combo de fisgada, que ficam na vara principal (assim a lenda continua sendo habilidade de quem joga).
- As varas extras usam os níveis de Isca, Linha e Molinete já comprados.
- **Visual personalizável:**
  - cada vara extra tem cor própria, no mesmo sistema da vara principal;
  - cores novas podem sair nos baús;
  - a vara aparece no porta-vara assim que é equipada.

## 5. Estrutura do barco (planta)
- **Casco:** mais comprido que o Farol, proa alta, faixa colorida (personalizável como os cascos atuais).
- **Térreo:**
  - cabine com janelinhas e porta;
  - deck da popa com o banquinho do pescador (personalizável, igual hoje) e a caixinha de moedas ao lado.
- **Interior:** modelar o que se vê quando a porta abre e pelas janelas: parede, lampião, mesinha com bule de café, começo da escada.
- **Andar de cima:**
  - deck com grade e toldo;
  - escadinha **por fora, na popa**, para subir ao andar de cima.
- **Lugares dos pets:**
  - cachorro na proa;
  - gato no teto da cabine / deck de cima;
  - papagaio ou macaco num poleiro na grade de cima.
  - Os 3 sem esconder a caixinha nem as varas.
- **Caixinha e peixes:** a caixinha fica no deck da popa, perto do pescador; os peixes pescados (das 3 varas) caem nela, como hoje.
- **Porta-varas:** na grade lateral do deck, um perto da popa e outro no meio, inclinados para fora, visíveis de lado.
- **Bandeira, lanternas e farolete:** iguais em estilo aos outros barcos (a bandeira continua personalizável).

## 6. Rotina do Seu Chico e da Dona Rosa
- **Pescando:** sentados no banquinho, iguais a hoje. A rotina da cabine continua como no Farol (sem atrapalhar o ritmo de pesca):
  ele busca café **ou comida** — maçã (já existe), banana e mais um ou dois lanches.
- **Só com o barco andando** (fase de viagem), escolhe uma destas:
  1. **Dentro da cabine:** levanta, a porta abre (vê-se o interior), entra e aparece passando pelas janelinhas.
  2. **Lá em cima com a luneta:** sobe a escada para o andar de cima e fica olhando a paisagem com uma luneta (animação nova). Desce antes de chegar.
- Viagem com mais de 25 s: metade das vezes sobe com a luneta, metade entra na cabine. Viagem curta: entra na cabine ou fica sentado.
  Ele sempre volta ao banquinho **antes** de a viagem acabar, para não atrasar a pesca.
- Usar a emenda suave de poses (já feita em `fonte12/animacoes.py`) e a mesma passada da caminhada do Farol.

## 7. Tela
- O barco é maior. Testar no iPhone deitado (alvo principal) e no PC:
  - escala/zoom do barco para caber sem bater no HUD;
  - toque nas moedas, nas varas extras e no peixe fisgado;
  - pets e caixinha sempre visíveis.
- Se não couber no celular deitado, afastar um pouco a câmera só com a Chalana (aprovado).

## 7b. Outras regras aprovadas
- Dá para voltar ao Clássico ou ao Farol, mas aí valem os bônus daquele barco (os da Chalana só valem nela).
- As fantasias pintam a Chalana como pintam os outros barcos (casco e bandeira).
- A Chalana funciona no Mar Aberto, no Ártico e na Amazônia, com a mesma velocidade.
- Cores das varas extras: mesma lista da vara principal, e cores novas também saem nos baús.

## 8. Save (regras de sempre)
- Nenhuma chave muda. Só campos novos opcionais, por exemplo:
  - posse do barco;
  - porta-varas comprados (0, 1 ou 2);
  - cor de cada vara extra.
- Quem já tem 1.500 capturas cumpre esse requisito na hora (o contador já existe).

## 9. Ordem de trabalho sugerida (amanhã)
1. Conceito visual em imagem (barco, interior, andar de cima, lugares dos pets e das varas) → aprovação.
2. (Números já fechados.)
3. Modelar o barco e o interior no estilo atual.
4. Porta-varas: lógica de pesca, toque, visual e loja.
5. Rotina de viagem (cabine / luneta).
6. As 8 animações extras (seção 10), uma por vez, cada uma com teste de tempo de pesca.
7. Testes (celular e PC), patch note, relatório e publicação.

## 10. Animações extras (todas aprovadas)
Regra do dono: ao acrescentar cada uma, **testar que não muda o tempo de pesca** (mordida, fisgada, puxada, viagem e moedas iguais com e sem a animação).
1. Âncora ao chegar: no fim da viagem ele joga a âncora da popa (corrente + respingo); ao sair, puxa de volta.
2. Cuidar das varas extras: de vez em quando, na espera, ele vai até um porta-vara, ajeita a vara e volta.
3. Lampião ao anoitecer: quando escurece, ele acende o lampião da porta; de manhã apaga.
4. Chaminé com fumaça: quando ele está na cabine (café/comida), sai fumacinha da chaminé.
5. Sino do barco: peixe raro ou lendário, ele toca o sino do deck de cima (som curto).
6. Varal e vasinhos: varal com roupinhas e vasos de planta na janela, balançando com o vento (ambiente).
7. Pets na viagem: cachorro vai para a ponta da proa com as orelhas ao vento; gato se espreguiça no andar de cima.
8. Chuva/tempestade: ele fecha as janelas da cabine e as cortininhas balançam.
