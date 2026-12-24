# Cena 3D: interior da casa, lote 1

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: entrar na casa pela porta, com tela de carregamento, andar pelos cômodos, sair, e o jogo passar a salvar.

## O que foi feito
- **Porta:** perto dela aparece "Entrar na casa" (A no controle, E no teclado). Tem uma tela curta de carregamento. Ao sair, ele volta para a frente da porta.
- **Cômodos:** sala, cozinha, corredor, quarto e banheiro, com móveis simples. No fim do corredor há uma porta com cadeado: é a do porão, que ainda não abre.
- **Câmera:** em terceira pessoa. A parede entre a câmera e ele some.
- **Luz:** as janelas acompanham a hora e o tempo lá fora. As lâmpadas acendem quando escurece.
- **Sentar:** já dá para sentar no sofá e na poltrona, coisa que era do lote 2.
- **Salvar:** mochila, conchas, hora, barco e lugar, sozinho, neste navegador. O save do jogo atual não é lido nem tocado.
- **Conchas:** agora voltam para a praia um dia do jogo depois. Antes voltavam a cada descida do barco.
- **Começar do zero:** botão na Pausa, com confirmação.

## Como foi testado
- Entrar, andar, sentar, levantar e sair, com o controle simulado, duas vezes seguidas.
- Três passeios com comandos ao acaso, passando por todos os cômodos: não atravessou parede nem móvel e não saiu da casa.
- Fechar e abrir no barco, na ilha e dentro da casa: voltou para o mesmo lugar. Guardado estragado é ignorado e o jogo abre do começo.
- Pesca nos três barcos, pesca na praia, cais, embarque, câmera e casco: repetidos, sem erro.
- Peso, no Ultra: a casa ficou um pouco mais leve que o mar aberto. O mar e a ilha ficaram iguais a antes.

## Pendências
- A escolha dos gráficos ainda não é salva.
- Móveis ainda sem função: cama, guarda-roupa, armário, TV e quadro.
- Não testado: controle de verdade, PC fraco, Edge e celular.
- Continuam: travadinha curta uns segundos depois de abrir e jogo sem som.

## Fotos
`cena-3d/fotos/casa-lote-1/`

## Próxima etapa sugerida
Lote 2: capricho nos cômodos, janelas com a vista da ilha, TV com a previsão do tempo, conchas na estante e quadro do maior peixe.
