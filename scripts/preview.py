"""Serve the local preview and save footer layouts from ?layout=1."""

import argparse
import json
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import Lock
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]
STYLESHEET = ROOT / 'footer-menu.css'
EDITOR = ROOT / 'scripts' / 'footer-editor.js'
LAYOUT_ROUTE = '/__e2b_footer_layout'
HOME_PAGES = {'/': 'index.html', '/en/': 'en/index.html', '/it/': 'it/index.html'}
COLUMNS = ('brand', 'contact', 'resources')
PROPERTIES = {'gap': re.compile(r'(?:[0-8](?:\.\d)?|9)vw')}
for column in COLUMNS:
    PROPERTIES[f'{column}-width'] = re.compile(r'(?:0\.[5-9]|[1-3](?:\.\d)?|4)fr')
    PROPERTIES[f'{column}-position'] = re.compile(r'stretch|start|center|end')
    PROPERTIES[f'{column}-align'] = re.compile(r'left|center|right')
DECLARATION = re.compile(rb'(--footer-([a-z-]+):)([^;\r\n]+)(;)')
SAVE_LOCK = Lock()


def layout_values(source):
    values = {}
    for match in DECLARATION.finditer(source):
        key = match[2].decode('ascii')
        if key in PROPERTIES:
            values[key] = match[3].decode('ascii').strip()
    if set(values) != set(PROPERTIES):
        raise ValueError('Le impostazioni del footer sono incomplete.')
    return values


def validate_layout(values):
    if not isinstance(values, dict) or set(values) != set(PROPERTIES):
        raise ValueError('Impostazioni del footer non valide.')
    for key, pattern in PROPERTIES.items():
        if not isinstance(values[key], str) or not pattern.fullmatch(values[key]):
            raise ValueError(f'Valore non valido: {key}.')


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def send_content(self, content, mime_type, status=200):
        self.send_response(status)
        self.send_header('Content-Type', mime_type)
        self.send_header('Content-Length', str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def send_json(self, payload, status=200):
        self.send_content(json.dumps(payload).encode('utf-8'), 'application/json', status)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == LAYOUT_ROUTE:
            self.send_json(layout_values(STYLESHEET.read_bytes()))
            return
        if url.path in HOME_PAGES and parse_qs(url.query).get('layout') == ['1']:
            html = (ROOT / HOME_PAGES[url.path]).read_bytes()
            self.send_content(html.replace(b'</body>', b'<script src="/scripts/footer-editor.js" defer></script></body>'), 'text/html; charset=utf-8')
            return
        super().do_GET()

    def do_POST(self):
        if self.path != LAYOUT_ROUTE:
            self.send_error(404)
            return
        origin = f'http://127.0.0.1:{self.server.server_port}'
        if self.headers.get('Origin') != origin or self.headers.get_content_type() != 'application/json':
            self.send_error(403)
            return
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length < 4096:
                raise ValueError('Richiesta non valida.')
            request = json.loads(self.rfile.read(length))
            if not isinstance(request, dict):
                raise ValueError('Richiesta non valida.')
            values = request.get('values')
            validate_layout(values)
            with SAVE_LOCK:
                source = STYLESHEET.read_bytes()
                if layout_values(source) != request.get('previous'):
                    self.send_json({'error': 'Il footer è stato modificato in un’altra scheda. Ricarica l’anteprima.'}, 409)
                    return

                def replace(match):
                    key = match[2].decode('ascii')
                    if key not in values:
                        return match[0]
                    return match[1] + values[key].encode('ascii') + match[4]

                with NamedTemporaryFile(dir=ROOT, delete=False) as temp:
                    temp.write(DECLARATION.sub(replace, source))
                try:
                    os.replace(temp.name, STYLESHEET)
                finally:
                    Path(temp.name).unlink(missing_ok=True)
            self.send_json(values)
        except ValueError as error:
            self.send_json({'error': str(error)}, 400)
        except OSError:
            self.send_json({'error': 'Impossibile scrivere il file del footer.'}, 500)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8875)
    args = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1', args.port), PreviewHandler) as server:
        print(f'Anteprima su http://127.0.0.1:{server.server_port}/?layout=1', flush=True)
        server.serve_forever()
