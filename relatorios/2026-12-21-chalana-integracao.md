# Chalana no jogo: maior que o Farol, varas extras e pets
- Data: 21/12/2026
- Branch e commits: `chalana` (commits a225e53 e 4047cfa do modelo, mais o commit "Chalana no jogo: barco maior, varas extras, pets, loja")
- Publicado no ar? Não. Está só na branch `chalana`, esperando o OK do dono para ir para o `main`.
- O que o dono pediu: "Tá aprovado, só que eu quero ele maior que o farol… principalmente uma escala na horizontal um pouco maior… As varas de pesca… precisam funcionar e ter animação de fisgada normal, assim como a vara do pescador tem… Os animais também… A interatividade tem que rolar nesse barco, então pode dar uma aumentada e faz os testes de animação"

## O que foi feito
- `fonte12/chalana/chalana.js` → modelo da Chalana aumentado (casco de -5,95 a 4,2, cabine de 5,55 de largura, terraço maior). Varas extras de verdade: lançam, esperam, mordem com "!", recolhem o peixe e registram a captura. Gato mudado para um caixotinho na frente do terraço (antes ficava escondido atrás da grade). Cartão de peixe novo vai para a direita do terraço na Chalana. Texto "Vara extra 1/2" e aviso "cores novas vêm nos baús" na loja.
- `fonte12/chalana.py` → liga tudo no jogo: desenho maior na tela, velocidade, bônus, 3 pets, aba Barcos da loja (comprar, trocar, porta-varas, cores), moedas das varas extras sem combo, botão invisível de toque no "!", cartão à direita e dica da aba Barcos atualizada.
- `fonte12/build12.py` → só a versão de teste expõe a função que escolhe o peixe das varas extras (nada muda na versão publicada).
- `patch-notes/2026-12-21-chalana.md` → nota da atualização.

## Como foi testado
- Tudo em 127.0.0.1, versão de teste, celular deitado (852×393) e PC (1366×768).
- Tamanho: a Chalana aparece claramente maior e mais comprida que o Farol nas duas telas, sem sair da tela.
- Varas extras: boia na água, "!" sobre a boia na mordida, botão de toque com 56 px ou mais. Toque → fisgada perfeita (nota 4); sem toque → fisgada comum (nota 2). Captura +1, moedas e pilha da caixinha sobem. A vara principal não muda de horário.
- 1.200 sorteios de peixe das varas extras (400 em cada mundo): Mar Aberto só peixes do mar, Ártico só do Ártico, Amazônia só da Amazônia; nenhuma Relíquia.
- Pets: papagaio sai e volta com moedas; papagaio pirata chega e o gato espanta ("Xô, papagaio!"), nenhuma moeda roubada; tubarão aparece e o cachorro late ("AU!"). Os 3 aparecem no barco (zoom do terraço).
- Loja: Chalana trancada sem requisitos; com 1.500 capturas e 30 da Amazônia compra por 100.000; porta-vara I (60.000) e II (120.000) descontam certo; troca Chalana → Farol → Chalana funciona e os 3 pets continuam no save.
- Fantasias: casco e bandeira da Chalana pintados em 3 fantasias.
- Nenhum erro na tela em nenhum teste.

## Problemas e pendências
- Não medi o desempenho num celular de verdade (o teste usa placa de vídeo simulada). As varas extras desenham só 2 linhas a mais por quadro, então não devem pesar.
- Ficam para depois (já aprovadas): rotina de viagem do pescador e as 8 animações extras (âncora, ajeitar a vara, lampião, fumaça, sino, varal e vasinhos, pets no vento, persianas com chuva) e os lanches.
- Falta o dono ver no jogo e liberar para publicar.

## Save
- Nenhuma chave muda. Só campos novos opcionais: nas moedas `chalana`, `ch`, `rods`, `rodSt`; no livro `gear.chalana`, `gear.rods`, `gear.rodSt`, `chFast`; no histórico `mmRod`. Ninguém perde nível nem moedas.
