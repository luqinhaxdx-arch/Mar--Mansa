# Iara em camadas — 20/12/2026

## Resumo

- A Iara da Amazônia agora usa o desenho do kit em camadas, no lugar do desenho feito em código.
- Ela se mexe por partes: a cauda ondula em 3 partes, o cabelo balança de leve, o peito respira e os olhos piscam e fecham enquanto ela canta. A pedra e o musgo ficam parados.
- As notas douradas da canção continuam saindo da boca dela.
- Só a Iara mudou. As outras lendas continuam como estavam.

## Detalhes

- Camadas (de trás pra frente): pedra, cabelo, cauda 1, cauda 2, cauda 3, corpo, olhos. Pivôs do rig.json.
- Cauda: parte 1 gira até 1,2°, parte 2 até 2,2° e parte 3 até 3,5°, cada uma um pouco atrasada em relação à anterior; uma volta leva 2,5 s.
- Cabelo: até 0,8°, preso na cabeça, sempre atrás do corpo.
- Respiração: o peito cresce até 0,8% a partir da cintura (a cabeça sobe uns 5 px no desenho original); a cintura não sai do lugar, então não abre emenda com a cauda.
- Olhos: piscam por 120 ms a cada 3,7 s e ficam fechados por 1,4 s a cada 9,5 s (cantando). A boca é sempre o "o" de canto: no kit, a camada "boca fechada" também tem a boca aberta.
- Limpeza do kit (sem redesenhar): tirados o contorno da pedra e restos que estavam no corpo e no cabelo; o contorno de cima da cauda passou do corpo para a cauda; respingos soltos da cauda 1 tirados; a borda de corte das partes 2 e 3 da cauda foi esfumada sobre a parte de baixo (some a emenda); a camada dos olhos usa só a área dos olhos (a borda redonda dela passava por cima da flor).
- Imagens reduzidas pela metade e guardadas em webp (cerca de 95 KB no total). O script está em fonte12/amazonia/iara-rig/preparar.py e o kit original em iara-rig/original/.
- Tamanho e posição no rio iguais aos da Iara anterior.
- Notas: as mesmas da Iara anterior (5, ou 3 no modo leve), agora saindo da boca e indo para a esquerda, abaixo dos botões do topo.
- O canto reto no lado direito da pedra vem do kit e ficou como está.
- Saves: nada muda.
