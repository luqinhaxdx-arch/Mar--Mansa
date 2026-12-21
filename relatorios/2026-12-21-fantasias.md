# Fantasias completas, Ártico com chapéu e peças novas
- Data: 21/12/2026
- Branch: `fantasias` → `amazonia` → `main`
- Publicado no ar? Sim (`version.txt`: 7ff9399f6595)
- O que o dono pediu: "das fantasias, pode meter pau, faz todas elas" e, depois de ver as imagens, "tá tudo aprovado as fantasias". Ele também aprovou o sorteio nos baús (Boto 3 vezes mais raro, Natal só em dez/jan, cores de casaco e peças avulsas no baú).

## O que foi feito
- `fonte12/fantasias/fantasias.js`: o desenho de tudo no boneco atual. Inclui `mmSuits`, `mmSuitBody`, `mmSuitScarf`, `mmSuitHat`, `mmSuitBoat` (só no Clássico), `mmSuitFlag`, `mmNewHat` e `mmLeafShirt`.
- `fonte12/fantasias.py` (rodado pelo `build12.py`, passo 3c):
  - Liga no pescador (`z_`), no barco (`V_`, `I_`), na bandeira e na vara.
  - Ártico: o chapéu aparece com o casaco; `gear.hood` levanta o capuz; 7 cores de casaco.
  - Personalizar: abas "Fantasia" e "Casaco" (a seção Personagem passou de 5 para 7 abas), raridade na legenda e botões do capuz.
  - Baús (`dg`): pesos e época do Natal.
  - Brilho rosa do Boto desenhado em 2D, por cima do barco.
- `build12.py` de teste também expõe `V_` e `Sl` (só no build de teste).

## Como foi testado
- Renders de todas as fantasias no Seu Chico e na Dona Rosa, no barco Clássico e no Farol.
- Personalizar no celular deitado:
  - aba Fantasia: equipar o Boto e conferir no jogo;
  - aba Casaco: as 7 cores.
- Sorteio de 6.000 baús: o Boto saiu cerca de 3 vezes menos que as outras peças, e o Natal sai em dezembro.
- Teste geral de telas: só as linhas de CORTE que já existiam. Nenhum erro no console.

## Problemas e pendências
- Os enfeites do barco (cipós, escudos, luzinhas) só aparecem no Clássico. No Farol entram as cores, a bandeira e a vara.
- Próximo: deixar as animações do pescador mais suaves.

## Save
- Só campos novos opcionais em `gear` (`suit`, `hood`). Nenhuma chave ou formato mudou.
