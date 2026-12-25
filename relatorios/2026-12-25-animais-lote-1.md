# Animais das ilhas, lote 1: coelho e gaivota

No ramo `visual/cena-3d`, nas Ilhas do Norte e na Enseada das Velas. O jogo publicado não mudou.

## O que entrou
- **Coelho**, do tamanho do gatinho, em três cores: caramelo, cinza e malhado de branco. Três por ilha.
  - Senta, come capim, fica em pé olhando em volta, lava o rosto, deita e anda aos pulinhos.
  - Quando o pescador chega perto, ergue as orelhas, foge em zigue-zague e entra na toca. Depois põe a cabeça para fora e volta.
- **Tocas:** montinho de grama com entrada de pedrinhas, duas por ilha. São maciças e nenhuma planta nasce em cima da entrada.
- **Gaivota**, numa cor só. Três nas Ilhas do Norte e quatro na Enseada das Velas, no lugar das gaivotas paradas do cais.
  - Olha em volta, limpa a pena, grita (sem som por enquanto), estica a asa, se sacode, senta, anda e bica na areia.
  - Quando ele chega perto, se agacha e sai voando. Plana em volta da baía e volta a pousar num poste, numa pedra, no telhado ou na areia, freando de asa aberta.
- **Chuva:** os coelhos vão para a toca e as gaivotas ficam mais quietas. **De noite:** parte dos coelhos se recolhe e as gaivotas dormem sentadas.
- **Gatinho:** às vezes repara num bicho e dá uma corridinha atrás. Nunca pega.
- Se ele estiver parado ou sentado, os bichos deixam chegar mais perto. Se vier correndo, fogem de mais longe.

Os modelos seguem a técnica do gatinho: pele única macia, com esqueleto.

## Testado
- Simulação de dois minutos e meio em cada ilha, com o pescador passeando perto e chuva no meio: nenhum bicho preso, dentro do chão ou dando salto.
- Fuga, toca, decolagem, pouso, noite, tempestade e a corridinha do gatinho.
- O modelo do gatinho continua idêntico ao de antes, ponto por ponto.
- Testes antigos completos, sem erro: salvar, casa, porão, troféus, compras, café, cama, laguinho, pesca, atracar com os três barcos e gato.
- Tempo por quadro (1600x900, Ultra): cais 6,01 ms, casa das velas 6,91 ms, mata 7,05 ms, tempestade 6,67 ms, Ilhas do Norte 6,70 ms. No Leve (1200x675): 4,31 ms. Quase igual a antes; o que mais subiu foi a mata, de 6,57 para 7,05 ms.
- Os bichos são criados aos poucos ao chegar na ilha. O passo mais pesado leva cerca de 12 ms.

## Corrigido no caminho
Tirar a gaivota parada do cais deixou a casa sem abrir, porque o enfeite da estante usava o mesmo modelo. A bateria pegou isso e o enfeite voltou, antes de enviar.

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## Falta
Lote 2: caranguejo, borboleta em várias cores e pombinha. Lote 3: sapinho, garça e coruja. Os outros entram junto com a ilha de cada um. O som dos bichos fica para a etapa de som.
