"""Local server for the A+ workspace. Usage: python tools/serve.py [port] [data folder]

1. Serves the site and tells the browser to re-check every file, so edited lessons never show up stale.
2. Keeps the learner's own data (results, review cards, plan) in private/me.json on this computer, through /api/me.
   That folder is not part of the published site: .gitignore only lets the site folders through, and it is never served as a file.
   Another web site cannot read or change the data: requests need a special header and must come from this address."""
import datetime, functools, http.server, json, os, sys, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
DATA = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "private")
HIDDEN = ("private", "learning-records")
LOCK = threading.Lock()


def save(raw):
    os.makedirs(os.path.join(DATA, "backup"), exist_ok=True)
    path = os.path.join(DATA, "me.json")
    if os.path.exists(path):                      # one copy per day, the last 14 days
        copy = os.path.join(DATA, "backup", f"me-{datetime.date.today():%Y-%m-%d}.json")
        if not os.path.exists(copy):
            with open(path, "rb") as a, open(copy, "wb") as b:
                b.write(a.read())
            for old in sorted(os.listdir(os.path.join(DATA, "backup")))[:-14]:
                os.remove(os.path.join(DATA, "backup", old))
    with open(path + ".tmp", "wb") as f:
        f.write(raw)
    os.replace(path + ".tmp", path)


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def reply(self, code, body=b""):
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def trusted(self):
        host = self.headers.get("Host", "")
        origin = self.headers.get("Origin")
        return host in (f"localhost:{PORT}", f"127.0.0.1:{PORT}") and origin in (None, "http://" + host) and self.headers.get("X-Aplus") == "1"

    def api(self):
        return self.path.split("?")[0] == "/api/me"

    def send_head(self):
        parts = [p for p in self.translate_path(self.path)[len(ROOT):].replace("\\", "/").split("/") if p]
        if parts and (parts[0].lower() in HIDDEN or parts[0].startswith(".") or parts[0].lower().endswith(".md") and parts[0].lower() != "readme.md"):
            self.send_error(404)
            return None
        return super().send_head()

    def do_GET(self):
        if not self.api():
            return super().do_GET()
        if not self.trusted():
            return self.reply(403)
        try:
            with LOCK, open(os.path.join(DATA, "me.json"), "rb") as f:
                self.reply(200, f.read())
        except FileNotFoundError:
            self.reply(200, b"{}")

    def do_PUT(self):
        if not self.api() or not self.trusted():
            return self.reply(403)
        n = int(self.headers.get("Content-Length") or 0)
        if not 0 < n < 16_000_000:
            return self.reply(413)
        raw = self.rfile.read(n)
        try:
            ok = isinstance(json.loads(raw), dict)
        except ValueError:
            ok = False
        if not ok:
            return self.reply(400)
        with LOCK:
            save(raw)
        self.reply(200, b'{"ok":true}')

    def log_message(self, fmt, *args):
        if "/api/" not in (args[0] if args and isinstance(args[0], str) else ""):
            super().log_message(fmt, *args)


if __name__ == "__main__":
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Handler, directory=ROOT)).serve_forever()
