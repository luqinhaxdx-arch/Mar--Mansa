# Prepara o kit da Iara em camadas (original/) para o jogo.
# Não redesenha nada: só reduz pela metade, recorta cada camada no seu tamanho
# e tira restos de recorte que apareceriam quando as partes se mexem.
# Uso: python3 -I fonte12/amazonia/iara-rig/preparar.py
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

AQUI = Path(__file__).resolve().parent
ORIG = AQUI / 'original'
K = .5  # metade do tamanho do kit (1263x1333 -> 632x667)


def carrega(nome):
    return np.array(Image.open(ORIG / nome).convert('RGBA')).astype(np.float32)


def abre(a, n):
    """Tira linhas finas (menos de ~2n px de largura) da máscara de alfa."""
    m = Image.fromarray((a > 96).astype(np.uint8) * 255)
    for _ in range(n):
        m = m.filter(ImageFilter.MinFilter(3))
    for _ in range(n + 3):
        m = m.filter(ImageFilter.MaxFilter(3))
    return np.array(m) > 0


CONTORNO = {}


def limpa_corpo(p):
    h, w = p.shape[:2]
    y, x = np.mgrid[0:h, 0:w]
    r, g, b, a = p[..., 0], p[..., 1], p[..., 2], p[..., 3]
    # abaixo do cinto só fica o braço e a mão apoiada no musgo
    fica = (y <= 705) | ((x >= 240) & (x <= 470) & (y <= 840))
    # a borda azul da cauda que ficou no corpo (se ficasse, a cauda mexeria e a borda não)
    azul = (b > r + 25) & (g > r + 25) & (y > 600)
    # o contorno fino da pedra que veio junto
    fino = ~abre(a, 2)
    # o contorno da cauda que estava no corpo vai para a parte da cauda onde ele fica,
    # para mexer junto com ela (cortes no meio das sobreposições: 665 e 890)
    # só o que encosta na cauda (até 8 px dela); o resto é risco solto
    perto = Image.fromarray(((carrega('03-cauda-1.png')[..., 3] + carrega('03-cauda-2.png')[..., 3]
                              + carrega('03-cauda-3.png')[..., 3]) > 60).astype(np.uint8) * 255)
    for _ in range(4):
        perto = perto.filter(ImageFilter.MaxFilter(5))
    perto = np.array(perto) > 0
    for nome, x0, x1 in (('cauda1', 0, 665), ('cauda2', 665, 890), ('cauda3', 890, w)):
        q = p.copy()
        q[..., 3] = np.where(azul & perto & (x >= x0) & (x < x1), a, 0)
        CONTORNO[nome] = q
    p[..., 3] = np.where(fica & ~azul & ~(fino & (y > 640)), a, 0)
    return p


def junta(baixo, cima):
    """Põe 'cima' sobre 'baixo' (as duas em RGBA de 0 a 255)."""
    ab, ac = baixo[..., 3:] / 255, cima[..., 3:] / 255
    ao = ac + ab * (1 - ac)
    rgb = (cima[..., :3] * ac + baixo[..., :3] * ab * (1 - ac)) / np.maximum(ao, 1e-6)
    return np.concatenate([rgb, ao * 255], axis=2)


def limpa_cauda1(p):
    # respingos soltos em cima do musgo (são da pedra, não da cauda)
    p[:, :430, 3] = 0
    return p


def limpa_cabelo(p):
    a = p[..., 3]
    # contorno fino do corpo que veio junto com o cabelo
    p[..., 3] = np.where(abre(a, 1), a, 0)
    return p


def funde_corte(cima, baixo, F=40):
    """Esfuma só a borda de corte da parte de cima onde ela fica sobre a parte de baixo.
    O contorno de fora continua nítido; a emenda some quando a cauda gira um pouco."""
    m = (cima[..., 3] > 8) | ~(baixo[..., 3] > 200)
    im = Image.fromarray(m.astype(np.uint8) * 255)
    prof = np.zeros(m.shape, np.float32)
    for _ in range(F):
        prof += np.array(im) > 0
        im = im.filter(ImageFilter.MinFilter(3))
    cima[..., 3] = cima[..., 3] * np.clip(prof / F, 0, 1)
    return cima


def mascara_olhos(p):
    # a camada de olhos abertos tem uma borda redonda esfumada que passa por cima
    # da flor e do cabelo; usamos só a região dos olhos e sobrancelhas, com borda suave
    h, w = p.shape[:2]
    y, x = np.mgrid[0:h, 0:w]
    d = ((x - 503) / 82) ** 2 + ((y - 207) / 44) ** 2
    m = np.clip((1.35 - d) / .35, 0, 1)
    p[..., 3] = p[..., 3] * m
    return p


CAMADAS = [
    ('pedra', '01-pedra-musgo.png', None),
    ('cabelo', '02-cabelo-atras.png', limpa_cabelo),
    ('cauda1', '03-cauda-1.png', limpa_cauda1),
    ('cauda2', '03-cauda-2.png', None),
    ('cauda3', '03-cauda-3.png', None),
    ('corpo', '04-corpo-bracos-cabeca.png', limpa_corpo),
    ('olhos', '05-rosto-olhos-abertos.png', mascara_olhos),
]


def main():
    rig = json.loads((ORIG / 'rig.json').read_text(encoding='utf-8'))
    W, H = rig['canvas']
    saida = {'canvas': [round(W * K), round(H * K)], 'k': K, 'pivos': {}, 'camadas': []}
    for n, v in rig['pivots_px'].items():
        saida['pivos'][n] = [v[0] * K, v[1] * K]
    cauda = {}
    limpa_corpo(carrega('04-corpo-bracos-cabeca.png'))  # separa o contorno da cauda antes
    for nome, arq, f in CAMADAS:
        p = carrega(arq)
        if f:
            p = f(p)
        # emendas da cauda: cada parte esfuma a borda de corte sobre a anterior (antes de esfumar)
        if nome.startswith('cauda'):
            p = junta(p, CONTORNO[nome])
            cauda[nome] = p.copy()
            if nome == 'cauda2':
                p = funde_corte(p, cauda['cauda1'])
            elif nome == 'cauda3':
                p = funde_corte(p, cauda['cauda2'])
        im = Image.fromarray(np.clip(p, 0, 255).astype(np.uint8), 'RGBA')
        # reduz com alfa pré-multiplicado (sem franja escura nas bordas)
        im = im.convert('RGBa').resize((round(W * K), round(H * K)), Image.LANCZOS).convert('RGBA')
        bb = im.split()[3].point(lambda v: 255 if v > 2 else 0).getbbox()
        bb = (max(0, bb[0] - 2), max(0, bb[1] - 2), min(im.width, bb[2] + 2), min(im.height, bb[3] + 2))
        im = im.crop(bb)
        im.save(AQUI / (nome + '.webp'), 'WEBP', quality=90, alpha_quality=100, method=6)
        saida['camadas'].append({'id': nome, 'x': bb[0], 'y': bb[1], 'w': im.width, 'h': im.height})
    (AQUI / 'iara-rig.json').write_text(json.dumps(saida, indent=1), encoding='utf-8')
    print(json.dumps(saida))


main()
