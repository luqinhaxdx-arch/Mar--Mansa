# Relatório: vaga iluminada no cais e subida sem esticar

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: um quadrado de luz na água mostrando onde parar o barco, uma chegada curta e suave, e o pescador sem esticar o corpo ao subir no cais.

## O que foi feito
- **Vaga iluminada:** um retângulo de luz na água, colado no cais, sempre aceso. É dourado e fica verde quando o barco está dentro. De longe a luz sobe mais, para servir de guia. O tamanho acompanha o barco em uso. Quando ele está a pé, a luz fica fraca.
- **Único lugar de parar:** só dá para subir no cais de dentro da vaga. Fora dela aparece "Pare na vaga iluminada, ao lado do cais". O aviso "Chegue mais perto do cais" não existe mais. O botão "Andar na ilha", que pulava essa parte, some enquanto ele está no barco.
- **Atracar:** o barco desliza direto de onde está até o cais, em dois a cinco segundos. Encosta com a proa para o mar ou para a areia, o que estiver mais perto, então não dá mais a volta.
- **Sair do cais:** o barco se afasta de lado, abre a proa para a água livre e entrega o leme em uns três segundos.
- **Corpo que esticava:** no barco ele tinha a cabeça mais baixa e, no Farol e na Chalana, era menor. Agora tem o mesmo tamanho nos três barcos e em terra. O pouco que o pescoço ainda sobe acontece enquanto ele levanta. O pulo não foi mexido.
- **Bote parado:** foi para o outro lado do cais, para não ocupar a vaga.

## Como foi testado
- Seis chegadas diferentes em cada um dos três barcos, medidas quadro a quadro: nenhum salto do barco, e o casco nunca entra no cais mais do que já estava no começo da manobra.
- Esse teste achou um defeito meu, já corrigido: ao apertar A, o barco saltava para perto do cais.
- Chegada pilotada pelo controle simulado, de três lados, nos três barcos: atraca, desce, volta e navega de novo.
- Tamanho do corpo e altura do pescoço medidos ao levantar, nos três barcos. Volta ao barco conferida por fotos no Clássico e no Farol.
- Vaga vista de dia, à noite, na neblina, na tempestade e no nível Leve. Bancos e botões ao acaso: nenhum erro.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora: a pé, Leve 4,58 / 4,15 ms e Ultra 5,85 / 5,92 ms; no barco, Leve 3,07 / 3,13 ms e Ultra 6,13 / 6,25 ms.

## Pendências
- Falta o dono ver a chegada e a subida em movimento.
- O tremor das ondas, da etapa passada, também espera a confirmação dele.
- Continua a travadinha de cerca de um quarto de segundo, uns seis segundos depois de abrir.
- A manga da blusa ainda tem a borda serrilhada nos barcos Farol e Chalana.
- A mochila esvazia ao fechar a cena. Sem som. No celular não há direção pelo toque.
- Não testado: controle de verdade, computador fraco, Edge e celular.

## Próxima etapa sugerida
Interior da casa, depois que o dono explicar como quer.
