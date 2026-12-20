# Amazônia: visual novo (20/12/2026)

## Resumo

- **As 7 lendas foram redesenhadas do zero**, no mesmo padrão das lendas do Ártico: brilho, reflexo na água e faíscas subindo.
  - **Onça Lendária:** onça-pintada sentada na margem, com olhos dourados que brilham.
  - **Boto cor-de-rosa:** salta em arco com o chapéu branco boiando no rio.
  - **Mula sem cabeça:** galopa pela margem com fogo no lugar da cabeça, na crina e no rabo.
  - **Boitatá:** cobra de fogo azul e laranja ondulando sobre a água, com um olho enorme.
  - **Mapinguari:** gigante peludo com um olho só na testa, boca na barriga e garras de preguiça-gigante.
  - **Iara:** sereia na pedra com musgo, arrumando o cabelo e cantando (notas douradas).
  - **Naiá (Vitória-régia):** a flor abre na lua cheia e o espírito de luz sobe em direção à lua.
- **Pistas:** na terceira pista, um vulto da lenda aparece e some na neblina.
- **Piracema:** os peixes que saltam agora são desenhados com escamas, nadadeiras e respingos (jaraqui, matrinxã e curimatã).
- **Céu novo:** degradê tropical, sol com raios no mormaço, lua com crateras, estrelas e Via Láctea à noite.
- **Nuvens de verdade:** torres de nuvem nascendo atrás da mata, cúmulos no meio do céu e fiapos altos. A cor muda com a hora: brancas de dia, rosadas no fim de tarde, escuras contra a lua.
- **Floresta com volume:** copas com luz em cima e sombra embaixo, espécies de cores diferentes, samaúmas em forma de guarda-chuva e palmeiras com folhas recortadas. A floresta ficou mais nítida no celular.
- **Bichos:** jacaré-açu novo (couraça, crista dupla no rabo, olho dourado) e botos visitantes com o desenho do boto das lendas.
- A água continua igual. Nada muda em moedas, níveis ou saves.

## Detalhes

### Lendas
| Lenda | Onde aparece | Tamanho na tela |
|---|---|---|
| Onça Lendária | margem | 0,74 |
| Mula sem cabeça | margem, atravessa a tela | 0,78 |
| Mapinguari | margem | 0,72 |
| Boto cor-de-rosa | água, atravessa a tela | 0,9 |
| Boitatá | água, atravessa a tela | 0,85 |
| Iara | água | 0,95 |
| Naiá | água | 1 |

- Cada lenda é pintada numa tela separada (30 quadros por segundo, 15 no modo leve) e depois colocada no cenário com brilho, reflexo em 12 faixas e 14 faíscas.
- Vulto da pista: aparece na pista 3 de todas as lendas (no Mapinguari já na pista 2), bem transparente.
- Os desenhos antigos das lendas foram apagados do código.

### Céu e floresta
- O céu do Mar Aberto não é mais desenhado escondido embaixo do céu da Amazônia (economiza trabalho).
- As nuvens são pintadas uma vez e só são repintadas quando a luz do dia muda (no máximo 2 por quadro).
- A floresta é desenhada em resolução maior (até 2 vezes) e só repinta uma camada por quadro quando a luz muda, para não engasgar.
- Modo leve: sem raios de sol, sem Via Láctea e floresta na resolução normal.
