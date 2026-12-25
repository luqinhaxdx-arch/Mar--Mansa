# Animais das ilhas, lote 2: caranguejo, borboleta, pombinha e pegadas na areia

No ramo `visual/cena-3d`, nas Ilhas do Norte e na Enseada das Velas. O jogo publicado não mudou.

## O que entrou
- **Caranguejo**, quatro por ilha, cada um com o seu buraco na areia.
  - Anda de lado, acena com a garra, come areia e descansa. Com alguém chegando, ergue as garras; mais perto, corre para o buraco. Depois espia e volta.
- **Borboleta**, seis por ilha, em seis cores: amarela, azul, laranja, branca, lilás e rosa.
  - Vai de flor em flor num voo torto, pousa bem em cima da flor, balança junto com ela no vento e abre e fecha as asas devagar.
- **Pombinha**, um bando de cinco, só nas Ilhas do Norte.
  - Cisca, anda balançando a cabeça, se limpa, arrulha estufando o peito (sem som por enquanto) e senta. Se uma se assusta, voam todas, dão uma volta na baía e descem juntas em outro canto da praia.
- **Pegadas na areia**, cada bicho com a sua: os pés compridos e as patinhas do coelho, os três dedos com a pele no meio da gaivota, os dedinhos finos da pombinha e os risquinhos das pernas do caranguejo. Somem com o tempo, mais rápido na chuva, e a onda apaga as da beira. Também aparecem na trilha de terra.
- O coelho agora passeia um pouco na areia seca perto da grama, para deixar as marcas dele.
- **Chuva:** caranguejos e coelhos se recolhem, borboletas somem entre as folhas, pombinhas sentam. **De noite:** borboletas dormem, pombinhas sentam e os caranguejos continuam na praia.
- **Gatinho:** também repara nesses três e dá a corridinha dele. Nunca pega.

## Testado
- Simulação de quase dois minutos em cada ilha, com o pescador passeando perto e chuva no meio: nenhum bicho preso, dentro do chão ou dando salto.
- Fuga, buraco, voo do bando, noite, tempestade e o gatinho atrás dos três.
- Gaivota e gatinho continuam idênticos aos de antes, ponto por ponto.
- Testes antigos completos, sem erro: salvar, casa, porão, troféus, compras, café, cama, laguinho, pesca, atracar com os três barcos e gato.
- Tempo por quadro (1600x900, Ultra): cais 5,96 ms, casa das velas 6,79 ms, mata 7,51 ms, tempestade 6,83 ms, Ilhas do Norte 7,13 ms. No Leve (1200x675): 4,83 ms. O que mais subiu foi o Leve, de 4,31 para 4,83 ms, e a mata, de 7,05 para 7,51 ms.
- Os bichos são criados aos poucos ao chegar na ilha. O passo mais pesado leva cerca de 16 ms, uma vez só; antes eram 12.

## Corrigido no caminho
- O caranguejo se perdia depois de sair do buraco pela primeira vez.
- Com o pescador no barco, um caranguejo andando na praia travava o jogo.

Os testes pegaram os dois antes de enviar.

## Limites conhecidos
- No Leve as flores não aparecem, então as borboletas também não.
- Na Enseada das Velas as tocas dos coelhos ficam longe da praia, então as pegadas deles quase só aparecem na trilha.

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## Falta
Lote 3 dos animais: sapinho, garça e coruja. Antes dele, os peixes e a pesca de verdade, que são a prioridade.
