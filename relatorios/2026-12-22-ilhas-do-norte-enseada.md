# Ilhas do Norte: a enseada em 3D
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: seguir com a enseada, com a casinha e tudo mais, na mesma paleta; menos chapado, com mais detalhe, geometria e sombra, no nível do barquinho; seguir o visual do Alba.

## O que foi feito
- Terreno novo: dois braços de terra em volta do barco, prainha, gramado, morro e trilha de pedras até o farol.
- Casinha: telhas soltas, chaminé de pedra com fumaça, janelas com veneziana e floreira, porta com telhadinho, varanda, banco, vasos, varas de pesca e lenha.
- Farol: base de pedra, frisos, janelas com moldura, porta em arco, varanda com grade, sala da luz, cúpula com gomos e peixe de cata-vento.
- Cais com cordas, lanterna, escada, caixote de peixe e gaivotas; dois barquinhos; varal; guarda-sol, cadeira, toalha e castelo de areia; cerca e placa.
- Árvores no jeito do Alba: três tipos em massa macia com folhas na beirada, mais arbusto, capim e flor.
- Sombra mais fina só para a enseada. À noite acendem a casa, o cais e o farol.
- As ilhotas em volta foram refeitas no mesmo jeito.

## Como foi testado
- Chrome: dia, amanhecer, entardecer, noite, tempestade, neblina, os três barcos e os quatro níveis. Sem erro no console.
- As outras 11 regiões foram comparadas com as fotos anteriores: iguais.
- Todos os botões de gráficos, hora e clima clicados um por um, sem erro.
- Viagem de 15 segundos no Ultra: nenhum engasgo.
- Tempo de cada quadro neste PC (Radeon RX 6650 XT, 1600x900): Leve 2,87 ms (imagem menor, 1200x675), Médio 3,39, Alto 4,88, Ultra 5,65. Para 60 quadros por segundo cabem 16 ms.

## O que ainda não está bom
- A abertura ficou cerca de meio segundo mais demorada.
- Na vista normal a casinha fica pequena; o detalhe aparece mesmo de perto.
- A montanha de neve da região vizinha (Recifes do Norte), ainda no visual antigo, aparece quando a câmera gira para a esquerda, e destoa.

## Pendências
- Não testado no notebook, no Edge, no celular nem em tela cheia.
- A escolha de qualidade não fica guardada ao fechar.
- `LICENSES.md` ainda não cita o Three.js (MIT).
- As outras 11 regiões continuam no visual antigo.

## Save
- Nenhuma chave ou formato de save mudou. A cena não usa `localStorage`.
