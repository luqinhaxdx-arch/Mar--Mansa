# Mar Aberto completo em 3D (etapa 2 do plano 3D)
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: só a etapa 2, o Mar Aberto completo no visual novo, sem gastar créditos pagos.

## O que foi feito
- As ilhas, que eram desenho plano no horizonte, viraram modelos 3D. São as 12 regiões do jogo, cada uma com paisagem e cor de água próprias.
- O barco viaja de uma região a outra pelo mapa, com rastro, respingos e a linha recolhida.
- Dia e noite, com as cores do jogo de hoje: sol, lua com a fase do dia, estrelas, lampião, janelas e faróis acesos.
- Clima: céu limpo, mar agitado, tempestade com chuva e raio, e neblina. No automático usa a mesma conta do jogo.
- Gaivotas, veleiros, boias, espuma nas praias e reflexo das ilhas na água.
- Tudo feito em código, sem baixar modelos e sem serviço pago. Guia em `cena-3d/LEIA-ME.md`.

## Decisões que tomei (o dono pode mudar)
- Hoje as 12 regiões só se diferenciam embaixo d'água. Como o 3D mostra só a superfície, inventei uma paisagem para cada uma a partir do nome.
- A viagem entre vizinhas leva perto de 25 s, mais que no jogo de hoje (perto de 10 s). É só visual; o tempo certo se decide na etapa 3.
- O sol fica baixo o dia todo, como no desenho de hoje, em vez de subir para o alto.
- A cena abre na região Ilhas do Norte, montada para lembrar a tela de hoje (pinheiros à esquerda, farol à direita).

## Como foi testado
- Chrome, 1600x900 e 1366x768: as 12 regiões, 4 horas do dia, 4 climas, os 3 barcos, viagem curta, longa e a volta ao início.
- Mapa, hora, clima, teclas, arrastar e roda do mouse. Sem erro no console e sem nada gravado no `localStorage`.
- Tempo de cada quadro em 1600x900 neste PC: de 4,1 a 5,6 ms (sobra para 60 quadros por segundo).
- Fotos em `cena-3d/fotos/etapa-2/`.

## Problemas e pendências
- Não testado no notebook com RTX 3050, no Edge nem no celular (celular é a etapa 7). Tela cheia não foi testada.
- Serras e nuvens distantes continuam desenhos em volta: ficam longe demais para o 3D fazer diferença.
- Sem som. Pesca, loja e save são da etapa 3; golfinhos, baleias, pets e lendas, da etapa 6.
- `LICENSES.md` ainda não cita o Three.js (licença MIT), que já vem dentro do jogo atual e desta cena.
- Falta marcar a etapa 2 como feita em `planos/plano-3d.md` (branch `equipe`) depois que o dono aprovar.

## Save
- Nenhuma chave ou formato de save mudou. A cena não usa `localStorage`.
