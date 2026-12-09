"""Import the team's ASI ticketed-monument list (pbl_project repo) into Dharohar:
assets/js/data/asi.js plus resized WebP photos in assets/img/asi/."""
import csv, json, os, re, sys
from PIL import Image


STATES = {
    "andhra pradesh": "andhra-pradesh", "assam": "assam", "bihar": "bihar", "chhattisgarh": "chhattisgarh",
    "delhi": "delhi", "goa": "goa", "gujarat": "gujarat", "haryana": "haryana", "himachal pradesh": "himachal-pradesh",
    "jammu & kashmir": "jammu-kashmir", "jammu and kashmir": "jammu-kashmir", "jharkhand": "jharkhand",
    "karnataka": "karnataka", "kerala": "kerala", "madhya pradesh": "madhya-pradesh", "maharashtra": "maharashtra",
    "odisha": "odisha", "orissa": "odisha", "punjab": "punjab", "rajasthan": "rajasthan", "tamil nadu": "tamil-nadu",
    "telangana": "telangana", "uttar pradesh": "uttar-pradesh", "uttarakhand": "uttarakhand", "west bengal": "west-bengal",
    "ladakh": "ladakh", "manipur": "manipur", "meghalaya": "meghalaya", "tripura": "tripura", "sikkim": "sikkim",
    "puducherry": "puducherry", "chandigarh": "chandigarh", "arunachal pradesh": "arunachal-pradesh",
    "nagaland": "nagaland", "mizoram": "mizoram", "lakshadweep": "lakshadweep", "andaman and nicobar islands": "andaman-nicobar",
    "dadra and nagar haveli and daman and diu": "dadra-nagar-haveli-daman-diu",
}

# photos in the team datasets that show the wrong thing (a map, a sign, someone else); never import them
BAD_PHOTOS = {"archaeological-museum-ratnagiri", "archaeological-site-museum-bodhgaya", "archaeological-site-museum-chanderi",
              "archaeological-site-museum-kondapur", "archaeological-site-museum-vaishali"}

def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def main(SRC):
    OUT_IMG = os.path.join(os.path.dirname(__file__), "..", "assets", "img", "asi")
    os.makedirs(OUT_IMG, exist_ok=True)
    credits = {}
    with open(os.path.join(SRC, "credits.csv"), encoding="utf-8") as f:
        for row in csv.reader(f):
            if len(row) >= 4:
                credits[row[0]] = {"artist": row[1], "license": row[2], "page": row[3]}

    rows, missing_state = [], set()
    with open(os.path.join(SRC, "monuments.csv"), encoding="utf-8") as f:
        for r in csv.DictReader(f):
            name = r["name"].strip()
            if "night view" in name.lower():
                continue  # a viewing slot, not a separate monument
            st = STATES.get(r["state"].strip().lower())
            if not st:
                missing_state.add(r["state"]); continue
            s = slug(name)
            img = None
            for ext in (() if s in BAD_PHOTOS else (".jpg", ".jpeg", ".png", ".webp")):
                p = os.path.join(SRC, "static", "images", s + ext)
                if os.path.exists(p):
                    out = os.path.join(OUT_IMG, s + ".webp")
                    if not os.path.exists(out):
                        im = Image.open(p).convert("RGB")
                        if im.width > 900:
                            im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
                        im.save(out, "WEBP", quality=72, method=6)
                    img = "asi/" + s + ".webp"
                    break
            # clean display name: "Rock- cut Caves, Udaigiri & Khandagiri" -> "Rock-cut Caves, Udaigiri & Khandagiri"
            clean = re.sub(r"\s*\(\s*Centrally Protected Monument\s*\)", "", name)
            clean = re.sub(r"-\s+", "-", clean).replace("’", "'").replace("–", "-").replace("—", "-")
            clean = re.sub(r",(?=\S)", ", ", clean)
            rows.append({"id": s, "name": clean, "state": st, "circle": r["circle"].strip(), "img": img,
                         "credit": credits.get(name)})

    js = "window.DH = window.DH || {};\n// ASI monuments with online entry tickets, from the team's pbl_project dataset\nDH.asi = " + json.dumps(rows, ensure_ascii=False, indent=0) + ";\n"
    open(os.path.join(os.path.dirname(__file__), "..", "assets", "js", "data", "asi.js"), "w").write(js)
    print(len(rows), "monuments,", sum(1 for r in rows if r["img"]), "with photos; unmapped states:", missing_state)

if __name__ == "__main__":
    main(sys.argv[1])
