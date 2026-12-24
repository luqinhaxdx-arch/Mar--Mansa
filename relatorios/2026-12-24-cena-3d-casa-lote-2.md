# Cena 3D: interior da casa, lote 2 (capricho do andar de cima)

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: janelas vivas, televisão com a previsão, prateleira das conchas, quadro do maior peixe e mais detalhe nas formas dos móveis.

## O que foi feito
- **Janelas:** mostram a ilha de verdade, vista daquele lado da casa, com o mar mexendo, a hora e o clima do jogo. Na chuva, pingos param e escorrem no vidro.
- **Televisão:** mostra o tempo de agora e as próximas mudanças, com a hora. Dá chuvisco ao trocar de tela e ilumina de leve à noite. Perto dela aparece "Ver a previsão"; sentado no sofá, o aviso abre sozinho.
- **Conchas:** uma fila para cada tipo. Lugares novos aparecem com 1, 2, 3, 5, 8 e 12 achadas.
- **Quadro do maior peixe:** quando o recorde geral cai, o jogo tira uma foto na hora, com o lugar, a luz e o clima daquele momento. Quanto maior o peixe, mais de longe. À noite tem flash. A plaquinha mostra nome, peso e dia. A foto fica guardada ao fechar.
- **Móveis:** todos refeitos com mais forma, nos mesmos lugares e tamanhos. Entraram objetos novos, como relógio de leme que marca a hora do jogo, globo, barquinhos, colcha de retalhos, panelas penduradas e um patinho na banheira.

## Como foi testado
- Passeios ao acaso em todos os cômodos: sem atravessar parede e sem mostrar o vazio.
- Caminhada por todos os vãos, porta da geladeira livre, entrar, sentar, levantar e sair.
- Girando a câmera depressa, as janelas acompanham sem atraso visível, no Leve e no Ultra.
- Previsão comparada com o clima que veio depois, em quatro horários: todas as mudanças vieram, com até 2 minutos do jogo de diferença.
- Foto nos três barcos, na praia, de dia e à noite. Fechar e abrir de novo mantém a foto. Guardado antigo ou estragado não trava. "Começar do zero" apaga tudo.
- Pesca no barco e chegada ao cais continuam funcionando.
- Peso, em milésimos de segundo por quadro:

| Lugar | Antes | Agora |
|---|---|---|
| Mar, no Ultra | 7,46 | 7,42 |
| Ilha, no Ultra | 5,95 | 6,28 |
| Casa, no Ultra | 6,18 | 6,10 |
| Casa, no Leve | 4,07 | 3,27 |

Diferenças pequenas são variação da própria medida, principalmente no Leve. Ligando e desligando as janelas na mesma cena, elas custam cerca de 1 milésimo de segundo no Ultra e bem menos no Leve.

## Pendências
- No barco, o peixe aparece pendurado na linha; na mão, só na praia.
- O enquadramento de peixe gigante está pronto e foi testado com um peixe de mentira. Ainda não existe peixe desse tamanho na cena.
- O quadro ficou na parede da televisão, e não em cima do sofá, porque o sofá agora é solto da parede.
- O espelho do banheiro não reflete.
- Continua a travadinha curta alguns segundos depois de abrir o jogo.
- Não testado em controle de verdade nem em PC fraco.

## Fotos
`cena-3d/fotos/casa-lote-2/`

## Próxima etapa sugerida
Lote 3 da casa: dormir na cama, trocar de roupa no guarda-roupa, armário da cozinha e a cadeira de mochila escondida.
