# Lote 3 das animações: mãos, vara e rosto sem boca
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: tirar a boca e deixar a emoção no bigode, nos olhos e nas sobrancelhas; fazer o lote 3.

## O que foi feito
- Boca retirada, em terra e no barco. O bigode agora sobe, cai, junta e treme mais, para as oito expressões continuarem claras. A boca ficou só desligada no código.
- Vara nas costas, encolhida. Ele puxa, ela estica como telescópio; correndo, encolhe um pouco; sentado, fica no colo.
- Pesca da praia e do cais: lançar, esperar, peixe beliscando, fisgar, brigar com a vara vergada, peixe saltando para a mão e ele mostrando para a câmera. Se demorar para fisgar, o peixe foge e ele fica decepcionado.
- Pegar do chão: ele agacha, pega conchas, búzios e estrelas, olha, sorri e guarda.
- As três estrelas que faziam parte do cenário viraram objetos que dá para pegar.
- Barco: a borda rasgada na manga, na calça e na cintura foi corrigida.

## Como foi testado
- 90 pescarias completas em lugares ao acaso, 29 delas no cais: nenhuma travou e a boia sempre caiu na água.
- Milhares de ações ao acaso misturando vara, pulo, sentar e pegar: nenhum erro, nunca dentro de parede, mão sempre na vara.
- Teclado e botões ao vivo. Um defeito apareceu e foi corrigido: clicar no botão assim que a vara chegava à mão guardava a vara em vez de lançar.
- Repetidos os testes de antes: rota da ilha, passeios, pulos, sentar e botões.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora:

| Nível | A pé | Barco |
|---|---|---|
| Leve | 4,11 / 3,75 ms | 3,01 / 2,92 ms |
| Ultra | 5,51 / 5,84 ms | 6,19 / 6,18 ms |

## Pendências
- É só movimento: o peixe e as conchas não contam para nada ainda.
- Na tempestade as ondas podem esconder a boia. No cais, um barril ou poste pode ficar na frente dela.
- Pescar sentado não existe ainda.
- Sem som na cena 3D.
- Não testado num PC fraco de verdade, no Edge, no celular nem com controle físico.

## Próximo
- Entrar e sair do barco com movimento de verdade, reaproveitando o sentar.

## Save
- Nenhuma chave ou formato de save mudou.
