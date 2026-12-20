# Mapinguari em camadas — 20/12/2026

## Resumo

- O Mapinguari da Amazônia agora usa o desenho do kit em camadas, no lugar do desenho feito em código.
- Ele se mexe por partes: os braços abrem e fecham devagar nos ombros, o corpo respira, o olho pisca e a boca fecha e abre. Pernas e sombra ficam paradas.
- Só o Mapinguari mudou.

## Detalhes

- Camadas (de trás pra frente): sombra, pernas, corpo/cabeça, braço esquerdo, braço direito, olho fechado, boca fechada. Pivôs do rig.json.
- Braços: até 1,5° nos ombros, os dois abrindo e fechando juntos (como no preview); uma ida e volta leva 2,5 s.
- Respiração: o corpo cresce até 1% a partir da base; os braços e o rosto acompanham o corpo.
- Boca: fecha 0,35 s três vezes a cada 2,5 s (ritmo do preview). Olho: pisca 130 ms a cada 3,3 s.
- Limpeza (sem redesenhar): só a borda de corte do corpo sobre as pernas e a borda de dentro e de cima de cada braço sobre o corpo foram esfumadas, para a emenda não aparecer quando eles mexem. O contorno de fora continua nítido.
- Imagens reduzidas pela metade, em webp (cerca de 124 KB). Script em fonte12/amazonia/mapinguari-rig/preparar.py e kit original em mapinguari-rig/original/.
- Tamanho e lugar iguais aos do Mapinguari anterior.
- Saves: nada muda.
