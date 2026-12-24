# Cena 3D: móveis na altura do pescador e banana mordida

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.

## O que o dono pediu
- Fechar o furo que aparecia na banana depois da mordida.
- Baixar o fogão e tudo que ele pega e ficava acima do alcance. As janelas ficam como estão.

## A causa
O tampo do fogão ficava acima do ombro dele. A mão não chegava no bule, na caneca do gancho nem na maçã, e o braço saía do lugar para compensar.

## O que mudou
- **Banana:** a ponta mordida agora é fechada, com marca de dente. Inteira, ela tem a pontinha escura.
- **Mais baixos:** fogão (com bule um pouco menor), pia da cozinha, mesa, armário, geladeira, ganchos das canecas, panelas, guarda-roupa, cômoda, estante de livros, prateleira das conchas, pia do banheiro, espelho, toalha, papel e cabide.
- **Quadros:** os do corredor e do quarto e os enfeites da parede desceram um pouco.
- **Passo a mais:** antes de pegar algo, ele se aproxima sozinho se estiver longe.

## Como foi testado
- Distância da mão até o objeto, em medidas da casa:

| Gesto | Antes | Agora |
|---|---|---|
| Pegar o bule | faltava 0,34 | falta 0,03 |
| Pegar a caneca no gancho | faltava 0,16 | encosta |
| Pegar a maçã | faltava 0,06 | encosta |
| Pegar a banana e girar o botão | encostava | encosta |

- Fotos de cada gesto e de todos os cômodos.
- Testes de câmera, caminhada, porta, sofá, rotina completa do café, salvamento e passeios ao acaso, sem erro.
- Peso, em milésimos de segundo por quadro: mar 7,47; ilha 5,99; casa no Ultra 6,06; casa no Leve 3,08. Igual ao de antes.

## Pendências
- Não testado em controle de verdade nem em PC fraco.
- O quadro do maior peixe e o relógio continuam altos, como enfeite de parede.

## Fotos
`cena-3d/fotos/casa-alturas/`

## Próxima etapa sugerida
Lote 4 da casa: porão e aquário.
