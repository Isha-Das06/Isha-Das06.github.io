#!/usr/bin/env python3
"""Dev server for the room.

Identical to `python -m http.server` except every response says "do not cache
this". The stock server sends no Cache-Control header, so browsers happily
reuse an old content.js and you edit a file, reload, and see nothing change.

    python serve.py [port]
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def send_response(self, *args, **kwargs):
        # drop the stock Last-Modified so conditional requests can't 304 either
        super().send_response(*args, **kwargs)

    def send_header(self, key, value):
        if key.lower() == "last-modified":
            return
        super().send_header(key, value)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5500
    handler = partial(NoCacheHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
        print(f"the room is at  http://localhost:{port}")
        print("caching is off — a normal reload always picks up your edits")
        print("ctrl+c to stop")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nbye")


if __name__ == "__main__":
    main()
