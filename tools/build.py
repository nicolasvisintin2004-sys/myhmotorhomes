"""Arma las páginas de web/ a partir de src/layout.html + src/pages/*.html.

Uso:  python tools/build.py

Cada página de src/pages/ empieza con dos comentarios:
    <!-- title: ... -->
    <!-- description: ... -->
El resto es el contenido que va dentro de <main>. El encabezado, el pie y los
símbolos compartidos viven en src/layout.html. No edites web/*.html a mano:
se pisan en el próximo build.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
V = '2026113011'  # cache-buster: subilo en cada publicación
STUDIO = 'https://visintinstudio.com.ar'  # crédito del pie

layout = (ROOT / 'src' / 'layout.html').read_text(encoding='utf-8')
meta_re = re.compile(r'<!--\s*(title|description):\s*(.*?)\s*-->\s*')

for page in sorted((ROOT / 'src' / 'pages').glob('*.html')):
    raw = page.read_text(encoding='utf-8')
    meta = dict(meta_re.findall(raw))
    body = meta_re.sub('', raw).strip()
    html = (layout
            .replace('{{title}}', meta['title'])
            .replace('{{description}}', meta['description'])
            .replace('{{page}}', page.stem)
            .replace('{{body}}', body)
            .replace('{{studio}}', STUDIO)
            .replace('{{v}}', V))
    # Marca la página actual en el menú y en el pie.
    html = html.replace('href="%s"' % page.name, 'href="%s" aria-current="page"' % page.name)
    (ROOT / 'web' / page.name).write_text(html, encoding='utf-8', newline='\n')
    print('ok', page.name)
