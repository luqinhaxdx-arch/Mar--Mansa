# Lote 1 das animações: expressões do rosto
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: o rosto deixar de ser parado, em código e em cima do modelo atual.

## O que foi feito
- Oito expressões: tranquilo, feliz, surpreso, esforço, concentrado, decepcionado, com frio e com sono.
- Sempre ligado: piscar, olhar em volta e mexer o bigode. Com sono ele boceja; com frio, o queixo treme.
- A pé: esforço na ladeira e depois de correr uns 7 segundos; surpreso ao pisar no mar e no raio; frio com a roupa molhada; feliz parado olhando a vista com tempo bom; sono parado por muito tempo, mais cedo à noite.
- No barco: concentrado na pesca e na chuva, feliz navegando com tempo bom, esforço ao lançar, sono pescando de noite.
- Botão "Rosto": escolhe a expressão e traz a câmera para a frente dele. "Automático" volta ao normal.

## Como foi testado
- As oito expressões vistas de perto na praia; no barco, vistas nos três barcos.
- Simulação de cada situação a pé e no barco, conferindo qual expressão aparece e quando.
- Painel usado ao vivo a pé, no Clássico e no Farol, e em janela pequena.
- Rota completa a pé sem prender, 140 passeios ao acaso sem entrar em parede ou no mar, 41 cliques nos botões sem erro.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora:

| Nível | A pé | Barco |
|---|---|---|
| Leve | 3,22 / 3,58 ms | 2,76 / 3,27 ms |
| Ultra | 5,90 / 5,52 ms | 6,15 / 6,18 ms |

## Pendências
- "Decepcionado" só aparece pelo painel: a cena 3D ainda não tem peixe escapando. A surpresa da fisgada e a alegria da captura também esperam a pesca (lote 3).
- No barco, o cachecol cobre parte da boca em alguns ângulos, como no jogo atual.
- A manga da camisa dele no barco tem uma borda serrilhada que já existia antes deste lote.
- Só a roupa padrão foi testada; chapéus e fantasias entram com as skins.
- Não testado num PC fraco de verdade, no Edge, no celular nem com controle.

## Próximo
- Lote 2: andar, correr, morro, parado, pulo e sentar nos bancos da ilha, começando pelo banquinho do farol.

## Save
- Nenhuma chave ou formato de save mudou.
