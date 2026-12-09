"""Turn tools/credits.json (written by fetch_images.py) into assets/js/data/credits.js for the About page."""
import json, os
here = os.path.dirname(__file__)
c = json.load(open(os.path.join(here, "credits.json")))
food = os.path.join(here, "credits-food.json")
if os.path.exists(food):
    c.update(json.load(open(food)))
for v in c.values():
    for k in ("artist", "title"):
        v[k] = (v.get(k) or "").replace("—", "-").replace("–", "-")
open(os.path.join(here, "..", "assets", "js", "data", "credits.js"), "w").write(
    "window.DH = window.DH || {};\nDH.credits = " + json.dumps(c, ensure_ascii=False, indent=0) + ";\n")
print(len(c), "credits")
