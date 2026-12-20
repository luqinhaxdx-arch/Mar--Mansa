# Prepara o kit do Mapinguari em camadas (original/) para o jogo.
# Não redesenha nada: reduz pela metade, recorta cada camada no seu tamanho e
# esfuma só as bordas de corte que ficam por cima de outra camada (para a emenda
# não aparecer quando os braços giram ou o corpo respira).
# Uso: python3 -I fonte12/amazonia/mapinguari-rig/preparar.py
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

AQUI = Path(__file__).resolve().parent
ORIG = AQUI / 'original'
K = .5


def carrega(nome):
    return np.array(Image.open(ORIG / nome).convert('RGBA')).astype(np.float32)


def funde_corte(cima, baixo, F=30):
    """Esfuma a borda de corte de 'cima' só onde 'baixo' está embaixo; o contorno de fora fica nítido."""
    m = (cima[..., 3] > 8) | ~(baixo[..., 3] > 200)
    im = Image.fromarray(m.astype(np.uint8) * 255)
    prof = np.zeros(m.shape, np.float32)
    for _ in range(F):
        prof += np.array(im) > 0
        im = im.filter(ImageFilter.MinFilter(3))
    cima[..., 3] = cima[..., 3] * np.clip(prof / F, 0, 1)
    return cima


CAMADAS = [
    ('sombra', '01-sombra-chao.png'),
    ('pernas', '02-pernas-pes.png'),
    ('corpo', '03-corpo-cabeca.png'),
    ('bracoE', '04-braco-esquerdo.png'),
    ('bracoD', '05-braco-direito.png'),
    ('olho', '06-olho-fechado.png'),
    ('boca', '07-boca-fechada.png'),
]


def main():
    rig = json.loads((ORIG / 'rig.json').read_text(encoding='utf-8'))
    W, H = rig['canvas']
    P = {n: carrega(a) for n, a in CAMADAS}
    corpo, pernas = P['corpo'].copy(), P['pernas']
    # o corte de baixo do corpo fica sobre as pernas (o corpo respira, as pernas não)
    P['corpo'] = funde_corte(P['corpo'], pernas)
    # o corte de dentro e de cima de cada braço fica sobre o corpo (o braço gira no ombro)
    P['bracoE'] = funde_corte(P['bracoE'], corpo)
    P['bracoD'] = funde_corte(P['bracoD'], corpo)
    saida = {'canvas': [round(W * K), round(H * K)], 'k': K, 'pivos': {}, 'camadas': []}
    for n, v in rig['pivots_px'].items():
        saida['pivos'][n] = [v[0] * K, v[1] * K]
    for nome, _ in CAMADAS:
        im = Image.fromarray(np.clip(P[nome], 0, 255).astype(np.uint8), 'RGBA')
        im = im.convert('RGBa').resize((round(W * K), round(H * K)), Image.LANCZOS).convert('RGBA')
        bb = im.split()[3].point(lambda v: 255 if v > 2 else 0).getbbox()
        bb = (max(0, bb[0] - 2), max(0, bb[1] - 2), min(im.width, bb[2] + 2), min(im.height, bb[3] + 2))
        im = im.crop(bb)
        im.save(AQUI / (nome + '.webp'), 'WEBP', quality=90, alpha_quality=100, method=6)
        saida['camadas'].append({'id': nome, 'x': bb[0], 'y': bb[1], 'w': im.width, 'h': im.height})
    (AQUI / 'mapinguari-rig.json').write_text(json.dumps(saida, indent=1), encoding='utf-8')
    print(json.dumps(saida))


main()
