# Prepara o kit do Boitatá em camadas (original/) para o jogo.
# Não redesenha nada. Consertos necessários neste kit:
# - na hora de tirar o fundo, o verde-escuro do corpo e da cabeça também ficou transparente
#   (só sobraram os contornos); as áreas fechadas por contorno são preenchidas com o próprio
#   verde-escuro das escamas que sobrou;
# - pontinhos soltos do recorte (nas bordas e em volta da fumaça) são tirados;
# - o fogo de cada quadro é dividido em "fogo da cabeça/crina" e "fogo do corpo", para a
#   chama da crina acompanhar a cabeça quando ela gira.
# Depois reduz pela metade e recorta cada camada no seu tamanho.
# Uso: python3 -I fonte12/amazonia/boitata-rig/preparar.py
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

AQUI = Path(__file__).resolve().parent
ORIG = AQUI / 'original'
K = .5
CORTE_CABECA = 760  # linha (px do kit) que separa o fogo da crina do fogo do corpo


def carrega(nome):
    return np.array(Image.open(ORIG / nome).convert('RGBA')).astype(np.float32)


def buracos(alfa):
    """Áreas transparentes que não se ligam à borda da imagem (fechadas por contorno)."""
    h, w = alfa.shape
    p = Image.new('L', (w + 2, h + 2), 0)
    p.paste(Image.fromarray(np.where(alfa > 0, 255, 0).astype(np.uint8)), (1, 1))
    ImageDraw.floodfill(p, (0, 0), 128)
    return np.array(p)[1:-1, 1:-1] == 0


def tira_pontinhos(p, minimo=80):
    """Apaga grupos de pixels soltos menores que 'minimo' (sobras do recorte)."""
    m = Image.fromarray(np.where(p[..., 3] > 0, 255, 0).astype(np.uint8))
    a = np.array(m)
    while True:
        idx = np.flatnonzero(a == 255)
        if not len(idx):
            break
        y, x = divmod(int(idx[0]), a.shape[1])
        ImageDraw.floodfill(m, (x, y), 100)
        a = np.array(m)
        g = a == 100
        n = int(g.sum())
        a[g] = 0 if n < minimo else 50
        if n < minimo:
            p[g, 3] = 0
        m = Image.fromarray(a)
    return p


def main():
    rig = json.loads((ORIG / 'rig.json').read_text(encoding='utf-8'))
    W, H = rig['canvas']
    base, fumaca = carrega('01-base-vitoria-regia-agua.png'), carrega('02-fumaca.png')
    corpo, cabeca = carrega('03-corpo-enrolado.png'), carrega('04-cabeca-pescoco.png')
    fogos = [carrega('05-fogo-quadro-%d.png' % i) for i in (1, 2, 3)]
    # buracos calculados com a figura inteira montada (as camadas sozinhas são abertas nos cortes)
    junto = np.maximum.reduce([base[..., 3], fumaca[..., 3], corpo[..., 3], cabeca[..., 3]] + [f[..., 3] for f in fogos])
    fura = buracos(junto)
    # cor do preenchimento: o verde-escuro das escamas que sobrou no corpo
    escuro = (corpo[..., 3] > 200) & (corpo[..., :3].sum(2) < 150)
    cor = np.median(corpo[escuro][:, :3], axis=0)
    y = np.mgrid[0:H, 0:W][0]
    for camada, faixa in ((cabeca, y < 820), (corpo, (y >= 650) & (y < 1221)), (base, y >= 1221)):
        f = fura & faixa
        camada[f, :3] = cor
        camada[f, 3] = 255
    for camada in (base, fumaca, corpo, cabeca):
        tira_pontinhos(camada)
    # cada quadro do fogo em duas partes: crina (gira com a cabeça) e corpo
    saida_fogos = {}
    for i, f in enumerate(fogos, 1):
        cima, baixo = f.copy(), f.copy()
        cima[y >= CORTE_CABECA, 3] = 0
        baixo[y < CORTE_CABECA, 3] = 0
        saida_fogos['fogoA%d' % i], saida_fogos['fogoB%d' % i] = cima, baixo
    P = {'base': base, 'fumaca': fumaca, 'corpo': corpo, 'cabeca': cabeca, **saida_fogos}
    saida = {'canvas': [round(W * K), round(H * K)], 'k': K, 'pivos': {}, 'camadas': []}
    for n, v in rig['pivots_px'].items():
        saida['pivos'][n] = [v[0] * K, v[1] * K]
    for nome, p in P.items():
        im = Image.fromarray(np.clip(p, 0, 255).astype(np.uint8), 'RGBA')
        im = im.convert('RGBa').resize((round(W * K), round(H * K)), Image.LANCZOS).convert('RGBA')
        bb = im.split()[3].point(lambda v: 255 if v > 2 else 0).getbbox()
        bb = (max(0, bb[0] - 2), max(0, bb[1] - 2), min(im.width, bb[2] + 2), min(im.height, bb[3] + 2))
        im = im.crop(bb)
        im.save(AQUI / (nome + '.webp'), 'WEBP', quality=88, alpha_quality=100, method=6)
        saida['camadas'].append({'id': nome, 'x': bb[0], 'y': bb[1], 'w': im.width, 'h': im.height})
    (AQUI / 'boitata-rig.json').write_text(json.dumps(saida, indent=1), encoding='utf-8')
    print(json.dumps(saida), 'cor', cor)


main()
