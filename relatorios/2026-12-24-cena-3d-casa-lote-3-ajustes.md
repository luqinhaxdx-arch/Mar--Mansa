# Cena 3D: ajustes do lote 3 da casa, depois do teste do dono

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.

## O que o dono pediu e o que foi feito
- **Brilho branco embaixo do chapéu:** a troca de roupa pintava a testa junto com o chapéu. Agora só o chapéu muda.
- **Pia do banheiro:** cuba refeita, com fundo de verdade, ralo, torneiras e saboneteira. A água parada saiu. A pia da cozinha ganhou a mesma cuba.
- **Espelho:** reflete a casa e o pescador ao vivo. Ficou maior e mais baixo, para o rosto aparecer; a prateleirinha foi para o lado.
- **Café:** cada bule dá uma caneca. Para tomar outra, é preciso fazer de novo.
- **Fogão:** ele encosta a mão no botão, o botão gira e só então o fogo acende, com chamas em volta do bule.
- **Caneca no barco:** assim que ele pisa no barco, ela já aparece atrás dele: em cima da caixa térmica no Clássico, no fundo do banquinho no Farol e na Chalana. Ele se vira, pega, toma e devolve.
- **Pesca automática:** ele quase nunca bebia, porque a contagem zerava a cada peixe. Agora bebe sozinho entre um peixe e outro.
- **Botão que segue o objeto:** o botão aparece em cima do fogão, da porta, do banco, da concha e do barco. Dentro de casa, um pouco mais de longe, aparece uma bolinha. A cadeira escondida não tem bolinha, para continuar sendo surpresa.
- **Menus na setinha:** mochila e armário agora têm todos os itens selecionáveis, mesmo os lugares vazios. A confirma e B volta.

Tomar um gole, levantar e atracar continuam com o aviso no rodapé, porque não ficam presos a um objeto.

## Como foi testado
- Três rodadas completas de café, sempre precisando fazer de novo.
- Embarque com café nos três barcos: a caneca aparece no lugar ao pisar e não some.
- Pesca automática no Clássico e no Farol: no Clássico a caneca acabou em menos de três minutos.
- Setinhas na mochila e no armário, abrir e guardar a cadeira por elas.
- Testes antigos de câmera, porta, cais, pesca, conchas, salvamento e passeios ao acaso repetidos, sem erro.
- Peso, em milésimos de segundo por quadro:

| Lugar | Antes | Agora |
|---|---|---|
| Mar, no Ultra | 7,47 | 7,56 |
| Ilha, no Ultra | 5,98 | 5,94 |
| Casa, no Ultra | 6,12 | 6,18 |
| Casa, no Leve | 3,32 | 3,15 |
| Banheiro com espelho, no Ultra | 6,06 | 6,10 |
| Banheiro com espelho, no Leve | 3,12 | 3,58 |

## Pendências
- O visual geral dos avisos e painéis será refeito depois, a pedido do dono.
- Não testado em controle de verdade nem em PC fraco.

## Fotos
`cena-3d/fotos/casa-lote-3-ajustes/`

## Próxima etapa sugerida
Lote 4 da casa: porão e aquário. Fritar o peixe pescado fica como ideia para depois da mecânica de pesca.
