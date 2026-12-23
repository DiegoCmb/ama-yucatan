"""Descarga las fotos alojadas en Wix a img/ y actualiza los HTML para usarlas."""
import pathlib
import re
import subprocess

base = pathlib.Path(__file__).resolve().parent
patron = re.compile(r'https://static\.wixstatic\.com/media/3ea251_([0-9a-f]+)~mv2\.(jpg|png)/v1/fill/w_(\d+)[^"]+')

for html in base.glob('*.html'):
    texto = html.read_text(encoding='utf-8')
    for m in list(patron.finditer(texto)):
        nombre = f'img/{m[1][:12]}-{m[3]}.{m[2]}'
        destino = base / nombre
        if not destino.exists():
            # curl usa los certificados del sistema (evita errores de SSL en Mac)
            subprocess.run(['curl', '-fsSL', '-o', str(destino), m[0]], check=True)
            print('Descargada', nombre)
        texto = texto.replace(m[0], nombre)
    html.write_text(texto, encoding='utf-8')
print('Listo: las paginas ya usan las imagenes locales.')
