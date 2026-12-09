"""Local server for Dharohar.

- Clean URLs: /states serves states.html, / serves index.html.
- No caching, so every refresh shows the latest files.
"""
import functools, http.server, os, sys, urllib.parse

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


class Handler(http.server.SimpleHTTPRequestHandler):
    def _clean(self):
        parts = urllib.parse.urlsplit(self.path)
        path = parts.path
        if path != "/" and not os.path.splitext(path)[1] and os.path.exists(os.path.join(ROOT, path.lstrip("/") + ".html")):
            self.path = urllib.parse.urlunsplit(("", "", path + ".html", parts.query, ""))

    def do_GET(self):
        self._clean()
        super().do_GET()

    def do_HEAD(self):
        self._clean()
        super().do_HEAD()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
    http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Handler, directory=ROOT)).serve_forever()
