"""Import the larger monument list from the team's second pbl_project repo (AradhyaKaustubh) as DH.monuments.
Entries that are on the ASI online-ticket list (DH.asi) are marked ticketed and reuse those photos."""
import csv, json, os, re, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from import_asi import STATES, slug  # same state names and slugs as the first import

SRC = sys.argv[1]
ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT_IMG = os.path.join(ROOT, "assets", "img", "monuments")
os.makedirs(OUT_IMG, exist_ok=True)
asi_src = open(os.path.join(ROOT, "assets", "js", "data", "asi.js"), encoding="utf-8").read()
asi = {r["id"]: r for r in json.loads(asi_src.split("DH.asi = ", 1)[1].rstrip().rstrip(";"))}

credits = {}
with open(os.path.join(SRC, "credits.csv"), encoding="utf-8") as f:
    for row in csv.reader(f):
        if len(row) >= 4:
            credits[row[0]] = {"artist": row[1].replace("–", "-").replace("—", "-"), "license": row[2], "page": row[3]}

rows, new_imgs = [], 0
with open(os.path.join(SRC, "monuments.csv"), encoding="utf-8") as f:
    for r in csv.DictReader(f):
        name = r["name"].strip()
        if "night view" in name.lower():
            continue
        st = STATES.get(r["state"].strip().lower())
        if not st:
            continue
        s = slug(name)
        if s in asi:
            a = asi[s]
            rows.append({**a, "ticketed": True})
            continue
        img = None
        for ext in (".jpg", ".jpeg", ".png", ".webp"):
            p = os.path.join(SRC, "static", "images", s + ext)
            if os.path.exists(p):
                out = os.path.join(OUT_IMG, s + ".webp")
                if not os.path.exists(out):
                    im = Image.open(p).convert("RGB")
                    if im.width > 900:
                        im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
                    im.save(out, "WEBP", quality=72, method=6)
                    new_imgs += 1
                img = "monuments/" + s + ".webp"
                break
        clean = re.sub(r"-\s+", "-", name).replace("’", "'").replace("–", "-").replace("—", "-")
        clean = re.sub(r",(?=\S)", ", ", clean)
        rows.append({"id": s, "name": clean, "state": st, "circle": r["circle"].strip(), "img": img, "credit": credits.get(name), "ticketed": False})

js = "window.DH = window.DH || {};\n// Monuments from the team's pbl_project datasets; ticketed ones sell ASI entry online\nDH.monuments = " + json.dumps(rows, ensure_ascii=False, indent=0) + ";\n"
open(os.path.join(ROOT, "assets", "js", "data", "monuments.js"), "w", encoding="utf-8").write(js)
print(len(rows), "monuments,", sum(r["ticketed"] for r in rows), "ticketed,", new_imgs, "new photos")
