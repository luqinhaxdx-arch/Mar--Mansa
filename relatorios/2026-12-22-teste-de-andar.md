# Teste de andar na enseada
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: um teste básico de andar só na enseada, para sentir a câmera e o tamanho das coisas. Fora do barco, câmera de terceira pessoa mais fixa; no barco continua a panorâmica.

## O que foi feito
- Botão "Andar na ilha" (tecla E). O barco fica amarrado no cais, vazio, enquanto ele passeia.
- Anda e corre com WASD ou controle. A câmera fica atrás dele, em distância fixa, e encurta quando há parede ou morro no caminho.
- Não atravessa casa, farol, cercas, troncos, pedras e objetos, e não entra no mar.
- Folhas e objetos que ficam na frente dele abrem um pontilhado, para ele não sumir.
- Corpo provisório em pé, com a cabeça que já existe no jogo.
- O cais não encostava na areia: ganhou uma passarela de madeira.
- As pedras da trilha agora acompanham a inclinação do morro. Antes travavam a subida.

## Como foi testado
- Andarilho automático: cais, areia, porta da casinha, porta do farol, praia e volta ao barco, sem prender.
- 140 passeios ao acaso, de 10 segundos ou mais cada: nenhuma vez dentro de parede ou na água.
- Controle simulado: andar, girar, correr, sair e voltar. Três barcos, noite, entardecer e tempestade.
- 28 fotos comparadas: a vista do barco e as outras regiões continuam iguais (na tempestade muda só o raio).
- Tempo de cada quadro a pé (Radeon RX 6650 XT, 1600x900): Leve 2,49 ms (1200x675), Médio 3,23, Alto 5,29, Ultra 5,67.

## Pendências
- Mouse preso na tela: o navegador de teste recusou; a conta foi testada simulada. Arrastar com o botão apertado funciona. Conferir no Chrome de verdade.
- Controle de verdade não foi ligado, só simulado.
- Dentro do mato fechado a câmera fica cheia de folhas.
- Os pés não se inclinam com o morro. Fica para o personagem definitivo.
- Não testado no notebook, no Edge, no celular nem em tela cheia. Não há comando de toque para andar.
- Fora deste teste: entrar na casinha, pescar da praia, pilotar o barco.

## Save
- Nenhuma chave ou formato de save mudou.
