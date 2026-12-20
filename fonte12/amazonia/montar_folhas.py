# Monta as folhas de imagens da Amazônia a partir das pinturas (rodar só quando mudar uma pintura).
#   folha-lugares.webp : 3×4 lugares, 1500×1049 (fundo do cartão de peixe; igual às folhas "open"/"ice")
#   folha-lendas-a.webp / folha-lendas-b.webp : 2×2 lendas, 1734×907 (páginas do Diário, igual às "sea-a"...)
from pathlib import Path
from PIL import Image

here = Path(__file__).resolve().parent


def fit(im, w, h):
    im = im.convert('RGB')
    r = w / h
    W, H = im.size
    if W / H > r:
        nw = round(H * r)
        im = im.crop(((W - nw) // 2, 0, (W - nw) // 2 + nw, H))
    else:
        nh = round(W / r)
        im = im.crop((0, (H - nh) // 2, W, (H - nh) // 2 + nh))
    return im.resize((w, h), Image.LANCZOS)


places = sorted(here.glob('lugar-*.webp'))
assert len(places) == 12, places
sheet = Image.new('RGB', (1500, 1049))
for k, p in enumerate(places):
    y0, y1 = round(k // 3 * 1049 / 4), round((k // 3 + 1) * 1049 / 4)
    sheet.paste(fit(Image.open(p), 500, y1 - y0), (k % 3 * 500, y0))
sheet.save(here / 'folha-lugares.webp', quality=80, method=6)

legends = sorted(here.glob('lenda-*.webp'))
assert len(legends) == 7, legends
for n, part in (('a', legends[:4]), ('b', legends[4:])):
    sheet = Image.new('RGB', (1734, 907), (10, 24, 20))
    for k, p in enumerate(part):
        sheet.paste(fit(Image.open(p), 867, 453 + (k // 2)), (k % 2 * 867, k // 2 * 453))
    sheet.save(here / f'folha-lendas-{n}.webp', quality=82, method=6)
print('ok')
