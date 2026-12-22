# Brilho e granulado na cena 3D
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: um filtro por cima do Mar Aberto 3D, com brilho (principalmente nos reflexos da água) e o granulado do jogo anterior, que dê para desligar.

## O que foi feito
- Brilho nos reflexos do sol e da lua na água, no sol, no lampião, nas janelas, nos faróis e nos cristais.
- O mesmo desenho de granulado do jogo de hoje, um pouco mais forte.
- Botão "Gráficos": brilho desligado, suave ou forte; granulado ligado ou desligado. A tecla F tira e põe tudo, para comparar.
- Começa em "Suave" com granulado. A escolha não fica guardada ao fechar (a cena não grava nada).

## Como foi testado
- Chrome: dia, entardecer, noite, mar agitado, tempestade, neblina, vista de cima e os botões. Sem erro no console.
- Com tudo desligado e o relógio parado, a imagem ficou igual à da versão anterior (dia, noite e tempestade).
- Tempo de cada quadro em 1600x900 neste PC: de 3,65 para 4,54 ms nas Ilhas do Norte; de 3,97 para 5,09 ms na Enseada Verde.

## Pendências
- Não testado no notebook, no Edge, no celular nem em tela cheia.
- O dono quer refinar as ilhas: texturas, geometria melhor e cada região trabalhada separadamente, com algo próprio. A ordem com a etapa 3 (pesca, loja e save) depende dele.

## Save
- Nenhuma chave ou formato de save mudou. A cena não usa `localStorage`.
