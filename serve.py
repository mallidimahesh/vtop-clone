"""Local preview server for the VTOP clone.

Same as `python -m http.server`, but tells the browser not to cache files,
so edits show up on a normal refresh.

    python serve.py          # serves this folder at http://localhost:8137
"""
import functools
import http.server
import os

PORT = 8137
ROOT = os.path.dirname(os.path.abspath(__file__))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    handler = functools.partial(NoCacheHandler, directory=ROOT)
    with http.server.ThreadingHTTPServer(('127.0.0.1', PORT), handler) as httpd:
        print(f'Serving {ROOT} at http://localhost:{PORT}')
        httpd.serve_forever()
