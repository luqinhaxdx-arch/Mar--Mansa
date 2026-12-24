# Cena 3D: câmera da casa, geladeira e portas

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: a câmera entrava na parede e mostrava o vazio; a geladeira não teria como abrir; tirar as portas do quarto e do banheiro.

## O que foi feito
- **Câmera:** agora fica sempre dentro da casa. Antes ela saía e a parede sumia. Agora ela se aproxima do pescador antes de encostar na parede, como é comum em jogos em terceira pessoa.
- **Sem espaço atrás dele:** a câmera sobe, olha por cima do chapéu e abre a lente. Se ele fica parado, ela gira sozinha até um lado com espaço.
- **Sentado:** a câmera escolhe um lado livre e mostra ele de perfil.
- **Geladeira:** foi para o lado do fogão, com a frente livre. O armário foi para o canto e a pia andou um pouco.
- **Portas:** quarto e banheiro ficaram só com o vão. Continuam a porta da rua e a do porão.

## Como foi testado
- Passeios ao acaso girando a câmera, em tela normal e em tela bem larga: o vazio não apareceu nenhuma vez.
- Caminhada por todos os cômodos, passando por todos os vãos, sem travar.
- Espaço da porta da geladeira conferido: aberta até de lado, não encosta em nada.
- Entrar, sentar, levantar e sair, duas vezes. Fora da casa a câmera volta ao normal.
- Peso: igual ao de antes.

## Pendências
- Ao atravessar um vão girando a câmera depressa, ela ainda pode dar um pulo curto.
- Mais detalhe nas formas dos móveis: o dono pediu para depois; entra no lote 2.
- As demais do relatório do lote 1 continuam.

## Fotos
`cena-3d/fotos/casa-camera/`

## Próxima etapa sugerida
Lote 2 da casa.
