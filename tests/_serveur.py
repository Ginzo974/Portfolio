"""Serveur local des tests. http.server n'accepte que 5 connexions en attente : plusieurs navigateurs à la fois le font refuser."""
import os, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class S(ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True
    def handle_error(self, *a): pass   # onglet fermé pendant un envoi


class H(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def start():
    s = S(('127.0.0.1', 0), partial(H, directory=ROOT))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return f'http://localhost:{s.server_port}'.replace('localhost', '127.0.0.1')
