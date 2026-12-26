"""Rebuild the shared parts of the site after adding or editing a lesson: menu + search data, home page, script tags on every page.
Usage: py -I tools/build.py   (raise V after changing app/explore/m3d/models files, so phones fetch the new version)"""
import glob, html, json, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace('\\', '/') + '/'
V = "7"
rd = lambda p: open(p, encoding="utf-8", newline="").read()
def wr(p, s): open(p, "w", encoding="utf-8", newline="").write(s)
clean = lambda x: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", x))).strip()

MODEL = dict(zip([f"{i:04d}" for i in range(1, 23)], "firewall server ap router hdmi hdd mb laser laptop cooler tester winlogo term pcs penguin lock bug shield drill bsod tape chat".split()))
TITLE = {"0001": "Cổng và giao thức", "0002": "DNS, DHCP, VLAN, VPN", "0003": "Wi-Fi và dịch vụ mạng", "0004": "Thiết bị mạng, IP, đồ nghề", "0005": "Màn hình, cáp, đầu nối", "0006": "RAM, ổ lưu trữ, RAID", "0007": "Bo mạch, CPU, tản nhiệt", "0008": "Bộ nguồn và máy in", "0009": "Laptop, di động, ảo hoá, cloud", "0010": "Bắt bệnh phần cứng", "0011": "Bắt bệnh màn hình, mạng, máy in",
         "0012": "Hệ điều hành, cài Windows", "0013": "Công cụ và lệnh Windows", "0014": "Mạng Windows, macOS", "0015": "Linux và ứng dụng cloud", "0016": "Bảo mật cơ bản", "0017": "Malware và lừa đảo", "0018": "Gỡ malware, gia cố máy", "0019": "Huỷ dữ liệu, router, trình duyệt", "0020": "Bắt bệnh phần mềm", "0021": "Ticket, backup, an toàn", "0022": "Giao tiếp, script, từ xa, AI"}
OBJ = {"0001": "2.1", "0002": "2.4", "0003": "2.2, 2.3", "0004": "2.5–2.8", "0005": "3.1, 3.2", "0006": "3.3, 3.4", "0007": "3.5", "0008": "3.6–3.8", "0009": "1.1–1.3, 4.1–4.2", "0010": "5.1–5.2", "0011": "5.3–5.6",
       "0012": "1.1–1.3", "0013": "1.4–1.6", "0014": "1.7–1.8", "0015": "1.9–1.11", "0016": "2.1–2.3", "0017": "2.4–2.5", "0018": "2.6–2.8", "0019": "2.9–2.11", "0020": "3.1–3.4", "0021": "4.1–4.5", "0022": "4.6–4.10"}
files = {os.path.basename(p)[:4]: "lessons/" + os.path.basename(p) for p in glob.glob(R + "lessons/*.html")}
lessons = [dict(n=n, t=TITLE[n], href=files[n], core=1 if n < "0012" else 2, m=MODEL[n], o=OBJ[n]) for n in sorted(files)]
tests = [("tests/pbq-mo-phong.html", "PBQ mô phỏng tình huống", "28 bài có hình, thiết bị bấm được", "pc"), ("tests/thuc-hanh-lenh.html", "Gõ lệnh Windows và Linux", "32 tình huống trong terminal", "term"),
         ("tests/de-thi-thu-core1.html", "Đề thi thử Core 1", "90 câu · 90 phút", "clock"), ("tests/de-thi-thu-core2.html", "Đề thi thử Core 2", "90 câu · 90 phút", "clock"), ("tests/pbq-core1.html", "PBQ Core 1", "17 câu kéo thả, sắp xếp", "gear"), ("tests/pbq-core2.html", "PBQ Core 2", "17 câu kéo thả, sắp xếp", "gear"),
         ("tests/c1-2-networking.html", "Chương Networking", "Core 1 · 48 câu", "net"), ("tests/c1-3-hardware.html", "Chương Hardware", "Core 1 · 67 câu", "mb"), ("tests/c1-1-4-mobile-cloud.html", "Chương Mobile + Cloud", "Core 1 · 56 câu", "phone"), ("tests/c1-5-troubleshoot.html", "Chương Troubleshooting", "Core 1 · 61 câu", "lens"),
         ("tests/c2-1-os.html", "Chương Operating Systems", "Core 2 · 70 câu", "winlogo"), ("tests/c2-2-security.html", "Chương Security", "Core 2 · 76 câu", "lock"), ("tests/c2-3-software-troubleshooting.html", "Chương Software Troubleshooting", "Core 2 · 62 câu", "bsod"), ("tests/c2-4-operational-procedures.html", "Chương Operational Procedures", "Core 2 · 69 câu", "clip")]
tools = [("reference/on-diem-yeu.html", "Ôn điểm yếu", "Câu sai tự quay lại đúng ngày", "dice"), ("reference/lo-trinh-30-ngay.html", "Lộ trình của bạn", "Tự tính việc nên làm tiếp", "cal"), ("reference/ket-qua.html", "Kết quả học tập", "Mọi lần làm bài, chỉ bạn thấy", "chart"), ("reference/tu-viet-tat.html", "Từ điển viết tắt", "Từ gốc và nghĩa tiếng Việt", "book"), ("reference/objectives.html", "63 objectives", "Đề cương chính thức V15", "cert")]
refs = [("cong-giao-thuc", "Cổng và giao thức", "firewall"), ("dns-dhcp", "DNS, DHCP, VLAN, VPN", "server"), ("wifi-dich-vu", "Wi-Fi, dịch vụ mạng", "ap"), ("thiet-bi-ip", "Thiết bị, IP, đồ nghề", "router"), ("man-hinh-cap", "Màn hình, cáp, đầu nối", "hdmi"), ("ram-luu-tru", "RAM, ổ lưu trữ, RAID", "hdd"), ("bo-mach-cpu", "Bo mạch, CPU, BIOS", "mb"), ("nguon-may-in", "Bộ nguồn, máy in", "laser"), ("di-dong-cloud", "Laptop, di động, cloud", "laptop"), ("xu-ly-su-co-phan-cung", "Bắt bệnh phần cứng", "cooler"), ("xu-ly-su-co-ngoai-vi-mang", "Bắt bệnh ngoại vi, mạng", "tester"),
        ("he-dieu-hanh-cai-dat", "Hệ điều hành, cài đặt", "winlogo"), ("cong-cu-windows-dong-lenh", "Công cụ, lệnh Windows", "term"), ("mang-windows-macos", "Mạng Windows, macOS", "pcs"), ("linux-cai-ung-dung-cloud", "Linux, cloud", "penguin"), ("bao-mat-co-ban", "Bảo mật cơ bản", "lock"), ("malware-tan-cong", "Malware, tấn công", "bug"), ("go-malware-hardening", "Gỡ malware, hardening", "shield"), ("huy-du-lieu-soho-trinh-duyet", "Huỷ dữ liệu, router", "drill"), ("xu-ly-su-co-phan-mem", "Bắt bệnh phần mềm", "bsod"), ("ticket-thay-doi-backup-an-toan", "Ticket, backup, an toàn", "tape"), ("su-co-giao-tiep-script-tu-xa-ai", "Giao tiếp, script, AI", "chat")]
refs = [("reference/" + a + ".html", b, "Core 1" if i < 11 else "Core 2", m) for i, (a, b, m) in enumerate(refs)]
for h, *_ in tests + tools + refs: assert os.path.exists(R + h), h
S = dict(v=V, lessons=lessons, tests=[dict(href=a, t=b) for a, b, *_ in tests], tools=[dict(href=a, t=b) for a, b, *_ in tools], refs=[dict(href=a, t="Bảng: " + b) for a, b, *_ in refs])
wr(R + "assets/data-site.js", "// Site map for the menu, search and home page.\nwindow.SITE = " + json.dumps(S, ensure_ascii=False, separators=(",", ":")) + ";\n")

# search index: every first cell of a lesson table -> lesson, h2 number, start of its explanation
idx, raw = [], []
for n, f in sorted(files.items()):
    s = rd(R + f); s = re.sub(r"<script.*?</script>", "", s, flags=re.S)
    for h, part in enumerate(re.split(r"<h2[ >]", s)[1:]):
        for t in re.findall(r"<table.*?</table>", part, flags=re.S):
            for r in re.findall(r"<tr[^>]*>(.*?)</tr>", t, flags=re.S):
                c = re.findall(r"<td[^>]*>(.*?)</td>", r, flags=re.S)
                if len(c) > 1: idx.append([clean(c[0]), n, h, " · ".join(clean(x) for x in c[1:])[:140]]); raw.append((n, h, c))
wr(R + "assets/data-index.js", "// Search index (built from the lesson tables).\nwindow.SEARCH_INDEX = " + json.dumps(idx, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("index", len(idx))

# the same index in English: cell by cell through the dictionaries of assets/en (same hash as key() in i18n.js)
def key(t):
    t = re.sub(r"\s+", " ", t).strip(); h, g = 2166136261, 5381
    for i in range(0, len(b := t.encode("utf-16-le")), 2):
        c = b[i] | b[i + 1] << 8; h = ((h ^ c) * 16777619) & 0xFFFFFFFF; g = (g * 33 + c) & 0xFFFFFFFF
    def b36(x):
        o = ""
        while True:
            x, d = divmod(x, 36); o = "0123456789abcdefghijklmnopqrstuvwxyz"[d] + o
            if not x: return o
    return b36(h) + b36(g % 1296)
EN = {}
for p in glob.glob(R + "assets/en/l00*.js"): EN.update(json.loads(rd(p).split("I18N.add(", 1)[1].rsplit(");", 1)[0]))
cell = lambda x: clean(EN.get(key(x), x))
wr(R + "assets/en/index.js", "// Search index in English (built).\nwindow.SEARCH_INDEX = " + json.dumps([[cell(c[0]), n, h, " · ".join(cell(x) for x in c[1:])[:140]] for n, h, c in raw], ensure_ascii=False, separators=(",", ":")) + ";\n")

# dark mode now follows data-theme
c = rd(R + "assets/course.css")
c = c.replace("@media (prefers-color-scheme: dark) {\n  :root {", "@media all {\n  html[data-theme=dark] {").replace("@media (prefers-color-scheme: dark) { .tag.tcp { color: #7fa8ee; } .tag.udp { color: #c79be6; } }", "html[data-theme=dark] .tag.tcp { color: #7fa8ee; } html[data-theme=dark] .tag.udp { color: #c79be6; }")
c = c.replace("@media (prefers-color-scheme: dark) { :root { --mark:", "@media all { html[data-theme=dark] { --mark:")
assert "prefers-color-scheme" not in c, c.count("prefers-color-scheme"); wr(R + "assets/course.css", c)
c = rd(R + "assets/scene.css").replace("@media (prefers-color-scheme: dark) {\n  .scene {", "@media all {\n  html[data-theme=dark] .scene {")
assert "prefers-color-scheme" not in c; wr(R + "assets/scene.css", c)

# versions of the older shared files: raise one here after editing it
SHARED = {"results.js": 8, "drill.js": 11, "checklist.js": 2, "data-weak.js": 34, "data-notebook.js": 9, "notebook.js": 2, "quiz.js": 7, "test.js": 13, "scene.js": 4, "scene.css": 4, "sim.js": 8, "pbq.js": 4, "order.js": 7, "terminal.js": 5, "lang.js": 2, "abbr.js": 8, "abbr-data.js": 46, "figures.js": 35}

# pages
for p in glob.glob(R + "lessons/*.html") + glob.glob(R + "reference/*.html") + glob.glob(R + "tests/*.html"):
    s = rd(p); nl = "\r\n" if "\r\n" in s else "\n"
    s = re.sub(r'[ \t]*<(?:script|link)[^>]*assets/(?:theme|store|i18n|app|data-site|review|m3d|models-hw|models-idea|data-map|demo|demo-c1|demo-c2|demo-ref|explore)\.(?:js|css)[^>]*>(?:</script>)?\r?\n', "", s)
    s = re.sub(r"course\.css\?v=\d+", "course.css?v=27", s); s = re.sub(r"scene\.css\?v=\d+", "scene.css?v=2", s)
    last = list(re.finditer(r'<link rel="stylesheet"[^>]*>', s))[-1].end()
    s = s[:last] + nl + f'<link rel="stylesheet" href="../assets/app.css?v={V}">' + nl + ("" if "/tests" in p.replace("\\", "/") else f'<link rel="stylesheet" href="../assets/demo.css?v={V}">' + nl) + f'<script src="../assets/theme.js?v={V}"></script>' + nl + f'<script src="../assets/store.js?v={V}"></script>' + s[last:]
    for a, v in SHARED.items(): s = re.sub(rf"assets/{re.escape(a)}(?:\?v=\d+)?\"", f'assets/{a}?v={v}"', s)
    s = s.replace("</main>", "</main>" + nl + f'<script src="../assets/i18n.js?v={V}"></script>', 1)
    js = ["data-site", "review", "m3d", "models-hw", "models-idea"] + (["data-map", "demo", "demo-c1", "demo-c2", "demo-ref", "explore"] if "/tests" not in p.replace("\\", "/") else [])
    tags = "".join(f'<script src="../assets/{j}.js?v={V}"></script>{nl}' for j in js + ["app"])
    if "/tests" in p.replace("\\", "/"): tags = f'<script src="../assets/data-site.js?v={V}"></script>{nl}<script src="../assets/app.js?v={V}"></script>{nl}'
    if "/reference" in p.replace("\\", "/") and "assets/scene.css" not in s: s = s.replace('<link rel="stylesheet" href="../assets/app.css', f'<link rel="stylesheet" href="../assets/scene.css?v={SHARED["scene.css"]}">{nl}<link rel="stylesheet" href="../assets/app.css', 1)
    if "/reference" in p.replace("\\", "/") and "assets/scene.js" not in s: tags = f'<script src="../assets/scene.js?v={SHARED["scene.js"]}"></script>{nl}' + tags   # icons of the live pictures
    assert s.count("</body>") == 1, p
    s = s.replace("</body>", tags + "</body>")
    wr(p, s)

esc = lambda x: html.escape(x, quote=False)
lc = lambda l: f'''      <a class="lcard card3" data-lesson="{l["n"]}" href="{l["href"]}"><canvas data-m3="{l["m"]}"></canvas><span class="tx"><small>Bài {int(l["n"])} · {OBJ[l["n"]]}<span class="st"></span></small><b>{esc(l["t"])}</b></span></a>'''
sc = lambda x: f'''      <a class="scard card3" href="{x[0]}"><canvas data-m3="{x[3]}"></canvas><span><b>{esc(x[1])}</b><small>{esc(x[2])}</small></span></a>'''
J = "\n".join
wr(R + "index.html", f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CompTIA A+ — Góc học</title>
<link rel="stylesheet" href="assets/course.css?v=27">
<link rel="stylesheet" href="assets/app.css?v={V}">
<script src="assets/theme.js?v={V}"></script>
<script src="assets/store.js?v={V}"></script>
</head>
<body data-no-abbr-list>
<main class="page" data-home>
  <section class="hero">
    <div>
      <h1>Học A+ bằng cách tháo ra xem</h1>
      <p>Xoay, tháo rời, bấm vào từng bộ phận. Mỗi bài là vài chặng ngắn, có đố vui và tình huống như phòng thi.</p>
      <a class="btn3 go" data-continue href="lessons/0001-cong-va-giao-thuc.html"><span>Học tiếp</span> →</a>
      <div class="stat"><span class="pill g">✓ <b data-done>0/22</b> bài đã làm quiz</span><span class="pill y">220-1201 · 220-1202</span></div>
    </div>
    <div class="hero3d"><div data-hero3d="mb,hdd,laptop,cooler,laser,rj45,gpu,lcd"></div><div class="herobar"><button type="button" class="chip" data-hero="-1" aria-label="Mô hình trước">←</button><b data-herocap></b><button type="button" class="chip" data-hero="apart">⧉ Tháo / lắp</button><button type="button" class="chip" data-hero="1" aria-label="Mô hình tiếp">→</button></div><div class="heroparts"><div class="heropart" data-heropart aria-live="polite"></div><div class="ex-chips" data-herochips></div></div></div>
  </section>

  <h2>Hôm nay làm gì</h2>
  <div class="ptasks" data-next></div>

  <h2>Core 1: phần cứng và mạng</h2>
  <div class="cards">
{J(lc(l) for l in lessons if l["core"] == 1)}
  </div>

  <h2>Core 2: hệ điều hành và bảo mật</h2>
  <div class="cards">
{J(lc(l) for l in lessons if l["core"] == 2)}
  </div>

  <h2>Luyện thi</h2>
  <div class="scards">
{J(sc(t) for t in tests)}
  </div>

  <h2>Theo dõi việc học</h2>
  <div class="scards">
{J(sc(t) for t in tools)}
  </div>

  <h2>Bảng tra Core 2</h2>
  <div class="scards">
{J(sc(t) for t in refs[11:])}
  </div>

  <h2>Bảng tra Core 1</h2>
  <div class="scards">
{J(sc(t) for t in refs[:11])}
  </div>
</main>
<script src="assets/i18n.js?v={V}"></script>
<script src="assets/abbr-data.js?v={SHARED["abbr-data.js"]}"></script>
<script src="assets/data-site.js?v={V}"></script>
<script src="assets/review.js?v={V}"></script>
<script src="assets/m3d.js?v={V}"></script>
<script src="assets/models-hw.js?v={V}"></script>
<script src="assets/models-idea.js?v={V}"></script>
<script src="assets/app.js?v={V}"></script>
</body>
</html>
''')
print("done")
