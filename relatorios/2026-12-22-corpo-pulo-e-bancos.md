# Lote 2 das animações: corpo, pulo e sentar
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: andar, correr e subir o morro menos duro; pulo que não bugue; sentar nos bancos da ilha, nunca no chão.

## O que foi feito
- Andar e correr refeitos: o pé apoia do calcanhar à ponta e fica preso no chão; braços e ombros vão contra as pernas.
- Arrancada, freada e curva inclinam o corpo. Ao parar, ele ajeita um pé de cada vez.
- Morro: na subida, corpo para a frente, passo curto e joelho alto; na descida, corpo para trás e braços abertos.
- Parado: respira, olha o mar com as mãos na cintura e ajeita o chapéu.
- Pulo de cerca de um metro, com preparo e pouso. Também cai de verdade quando passa de uma beirada.
- Sentar em três lugares: banco do farol, banco da varanda e a cadeira de praia, onde ele recosta. Perto deles aparece "E Sentar".
- Sentado: a câmera se ajeita para mostrar ele e a vista, gira livre no mouse, e depois de uns segundos os textos da tela somem.
- O guarda-sol da praia subiu cerca de meio metro: a beirada batia no chapéu dele.
- No controle, correr saiu do botão A, que agora é o pulo, e foi para o B (o gatilho direito continua).

## Como foi testado
- 6 mil pulos ao acaso pela ilha: nenhum dentro de parede, no mar, com a cabeça no teto ou preso.
- 260 sentadas ao acaso nos três lugares, com 56 interrompidas no meio: todas terminaram num lugar livre.
- Rota completa a pé sem prender; passeios ao acaso sem entrar em parede ou no mar; 41 cliques nos botões sem erro.
- Teclado ao vivo: sentar, levantar, pular e voltar para o barco, inclusive sentado.
- Durante os testes, a gravidade estava fraca demais por um erro de conta e ele voava morro abaixo. Corrigido.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora:

| Nível | A pé | Barco |
|---|---|---|
| Leve | 3,79 / 3,87 ms | 3,91 / 2,72 ms |
| Ultra | 5,49 / 5,47 ms | 6,18 / 6,18 ms |

## Pendências
- Ainda não há botão de pulo para tela de toque; o de sentar já funciona com toque ou clique.
- Saltando de um barranco alto ele cai sem se machucar, só faz cara de surpresa.
- A borda serrilhada da manga dele no barco continua.
- Não testado num PC fraco de verdade, no Edge, no celular nem com controle físico.

## Próximo
- Lote 3: pegar, guardar e lançar a vara, e pegar objetos.

## Save
- Nenhuma chave ou formato de save mudou.
