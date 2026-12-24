# Relatório: câmera da casa e do porão, e gatinho lote 3

Data: 24/12/2026. Ramo: `visual/cena-3d`. Nada mudou no `main` nem no jogo que está no ar.

## Câmera de dentro
- O defeito: ela media as paredes o tempo todo, desviava das quinas e subia sozinha quando faltava espaço. Daí os trancos.
- Agora a inclinação e a distância são estáveis. A parede de dentro que ficar entre ela e o pescador some, em vez de empurrar a câmera.
- Ela só se move sozinha em dois casos: acompanha de leve quem anda e passa por cima do aquário.
- Colada numa parede de fora, sem espaço, o pescador some por um instante para não tampar a tela.

## Gatinho e porão
- Ele vai junto. Descendo, chega pela escada e pula para o chão. Subindo, sai atrás do pescador no corredor.
- Se está dormindo, fica dormindo e vem depois, sem surgir na frente da câmera.
- No porão ele passeia, senta olhando os peixes e dorme no sofá.
- Quando o aquário aumenta, ele volta pela escada (antes podia ficar preso dentro do móvel).

## Gatinho, lote 3
- Senta, lambe a patinha e lava o rosto, se espreguiça, deita e dorme enrolado, no chão, no sofá, na poltrona e na cama.
- Dá para fazer carinho com ele dormindo: ele continua deitado.

## Testado
- Câmera medida em três voltas na casa e uma no porão. A inclinação, que dava saltos bruscos sozinha, quase não muda mais.
- Gatinho solto por dois minutos e meio em quatro situações, três na casa e uma no porão: não travou, não atravessou móvel nem o chão.
- Descer e subir com ele acordado e dormindo, e aumentar o aquário com ele perto.
- Sentar, dormir, guarda-roupa, café, fruta, conchas, laguinho de treino, cais, pesca e jogo guardado.
- Tempo por quadro (1600x900, Ultra): casa 5,98 ms; perto do gatinho 6,10 ms; porão 5,20 ms; mar 7,54 ms.

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## A melhorar
- No porão, em lugares apertados, a câmera ainda chega bem perto do pescador.
- Se o pescador senta onde o gatinho dorme, os dois ficam bem próximos por um instante, até ele sair.

## Correção depois do teste do dono
- O tubarão e os outros peixes nadavam em volta do barco sem olhar o fundo, e com o barco no cais apareciam na beira da areia. Agora somem aos poucos ao chegar no raso, e tubarão só aparece longe da praia.
- Um peixe podia ser desenhado por cima das tábuas do cais. Agora cais, barco e pescador tampam os peixes.

O lote 3 foi aprovado em 24/12/2026.

## Falta
Lote 4: chegada na porta num dia de chuva e dar peixinho. Lote 5: seguir o pescador e viajar no barco. O ronronar entra na etapa do som.
