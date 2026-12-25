"""Add or replace English texts in assets/en. Usage: py -I tools/translate.py lines.txt

1. Run the site (aplus-static) and open http://localhost:8765/tools/i18n.html: it lists every Vietnamese text without English,
   one per line: area <tab> key <tab> Vietnamese.
2. Save those lines with the Vietnamese replaced by English (keep the HTML tags) and pass the file to this script.
3. Run tools/build.py (it also rebuilds the English search index). Buttons and messages live at the top of assets/en/ui.js: edit them there."""
import json, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
EN = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "en")
VI = re.compile("[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịỉĩọỏốồổỗộớờởỡợụủũứừửữựỳỵỷỹ]", re.I)
new = {}
for line in open(sys.argv[1], encoding="utf-8"):
    p = line.rstrip("\n").split("\t")
    if len(p) != 3: print("skipped:", line[:60]); continue
    if VI.search(p[2]): print("still Vietnamese:", p[2][:80])
    new.setdefault(p[0], {})[p[1]] = p[2]
for area, d in new.items():
    f = os.path.join(EN, area + ".js"); s = open(f, encoding="utf-8").read()
    head, body = s.rsplit("I18N.add(", 1); old = json.loads(body.rsplit(");", 1)[0]); old.update(d)
    open(f, "w", encoding="utf-8", newline="\n").write(head + "I18N.add(" + json.dumps(old, ensure_ascii=False, separators=(",", ":")).replace('","', '",\n"') + ");\n")
    print(area, "+", len(d), "=", len(old))
