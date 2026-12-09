"""Find a photo for every dish in the states' "What to eat" lists.

Batched: candidate article titles are looked up 50 at a time (lead image + short description), and a dish
only gets a photo when its article's description reads like food, so "Mawa bati" never gets a photo of a
town. Dishes with no direct article fall back to a search. Already-downloaded photos are kept.
Writes assets/img/food/*.webp, assets/js/data/food-img.js (dish -> photo) and tools/credits-food.json.
"""
import json, os, re, subprocess, time, io, html, urllib.parse, urllib.request, urllib.error
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
OUT = os.path.join(ROOT, "assets", "img", "food")
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "DharoharStudentProject/1.0 (educational, non-commercial)"}
API = "https://en.wikipedia.org/w/api.php?"
FOODY = re.compile(r"\b(dish|dishes|food|cuisine|sweet|dessert|snack|curry|bread|flatbread|pancake|rice|drink|beverage|tea|soup|stew|confection|confectionery|pickle|chutney|dumpling|noodles?|fish|meat|chicken|mutton|pork|lentils?|vegetable|fritter|biscuit|cake|pudding|porridge|condiment|beer|wine|liquor|delicacy|savoury|savory|fried|kebab|pastry|sauce|salad|preparation|recipe)\b", re.I)

def get(url, tries=6):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404 or i == tries - 1:
                raise
            time.sleep(min(int(e.headers.get("Retry-After") or 0) or 4 * (i + 1), 30))
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))

def lookup(titles):
    """title -> (description, original image url) for up to 50 titles per request, following redirects."""
    out = {}
    titles = list(dict.fromkeys(titles))
    for i in range(0, len(titles), 50):
        chunk = titles[i:i + 50]
        q = urllib.parse.urlencode({"action": "query", "titles": "|".join(chunk), "prop": "pageimages|pageterms", "piprop": "original",
                                    "wbptterms": "description", "redirects": 1, "format": "json", "formatversion": 2})
        data = json.loads(get(API + q))["query"]
        alias = {}
        for kind in ("normalized", "redirects"):
            for r in data.get(kind, []):
                alias[r["from"]] = r["to"]
        pages = {p["title"]: p for p in data.get("pages", [])}
        for t in chunk:
            final = t
            while final in alias:
                final = alias[final]
            p = pages.get(final)
            if p and not p.get("missing"):
                desc = " ".join((p.get("terms") or {}).get("description", []))
                out[t] = (final, desc, (p.get("original") or {}).get("source", ""))
        time.sleep(1)
    return out

def good(hit):
    if not hit:
        return False
    _, desc, src = hit
    return urllib.parse.urlparse(src).path.lower().endswith((".jpg", ".jpeg")) and bool(FOODY.search(desc))

def candidates(name):
    base = re.sub(r"\s*\(.*?\)", "", name).strip()
    c = [base, base.capitalize(), base.title()]
    for sep in ("-", " and ", " with ", ","):
        if sep in base:
            part = base.split(sep)[0].strip()
            c += [part, part.capitalize()]
    return list(dict.fromkeys(c))

def strip(x):
    return html.unescape(re.sub(r"<[^>]+>", "", x or "")).strip()

def write_map(mapping):
    open(os.path.join(ROOT, "assets", "js", "data", "food-img.js"), "w", encoding="utf-8").write(
        "window.DH = window.DH || {};\n// dish photos for the state pages, keyed by state id and dish name\nDH.foodImg = " + json.dumps(mapping, ensure_ascii=False, indent=0) + ";\n")

def main():
    dishes = json.loads(subprocess.run(["node", "-e", "global.window=global;require(%r);console.log(JSON.stringify(DH.states.flatMap(s=>s.food.map(f=>({state:s.id,name:f.name})))))" % os.path.join(ROOT, "assets/js/data/states.js")], capture_output=True, text=True).stdout)
    cred_path = os.path.join(HERE, "credits-food.json")
    credits = json.load(open(cred_path)) if os.path.exists(cred_path) else {}
    skip_path = os.path.join(HERE, "food-skip.txt")
    skip = set(open(skip_path).read().split()) if os.path.exists(skip_path) else set()
    mapping, todo = {}, []
    for d in dishes:
        d["file"] = f"{d['state']}--{re.sub(r'[^a-z0-9]+', '-', d['name'].lower()).strip('-')}.webp"
        if d["file"].split("--", 1)[1][:-5] in skip:
            continue
        if os.path.exists(os.path.join(OUT, d["file"])):
            mapping[f"{d['state']}|{d['name']}"] = "food/" + d["file"]
        else:
            todo.append(d)
    print(len(mapping), "already have photos,", len(todo), "to find")

    # pass 1: direct titles, batched
    hits = lookup([c for d in todo for c in candidates(d["name"])])
    chosen = {}
    for d in todo:
        for c in candidates(d["name"]):
            if good(hits.get(c)):
                chosen[d["file"]] = (d, hits[c])
                break
    # pass 2: search for the rest, then batch-check the top results
    rest = [d for d in todo if d["file"] not in chosen]
    found = {}
    for d in rest:
        q = urllib.parse.urlencode({"action": "query", "list": "search", "srsearch": re.sub(r"\s*\(.*?\)", "", d["name"]) + " dish", "format": "json", "srlimit": 3})
        try:
            found[d["file"]] = [h["title"] for h in json.loads(get(API + q))["query"]["search"]]
        except Exception:
            found[d["file"]] = []
        time.sleep(0.7)
    hits2 = lookup([t for ts in found.values() for t in ts])
    for d in rest:
        for t in found.get(d["file"], []):
            if good(hits2.get(t)):
                chosen[d["file"]] = (d, hits2[t])
                break
    print(len(chosen), "matched of", len(todo))

    # batch image info for the chosen files, then download small thumbnails
    files = {}
    for f, (d, (title, desc, src)) in chosen.items():
        path = urllib.parse.urlparse(src).path
        parts = path.split("/")
        files[f] = urllib.parse.unquote(parts[-2] if "/thumb/" in path else parts[-1])
    names = list(dict.fromkeys(files.values()))
    info = {}
    for i in range(0, len(names), 50):
        q = urllib.parse.urlencode({"action": "query", "titles": "|".join("File:" + n for n in names[i:i + 50]), "prop": "imageinfo",
                                    "iiprop": "url|extmetadata", "iiurlwidth": 500, "format": "json", "formatversion": 2})
        data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]
        norm = {n["to"]: n["from"] for n in data.get("normalized", [])}
        for p in data.get("pages", []):
            if p.get("imageinfo"):
                info[norm.get(p["title"], p["title"]).replace("File:", "", 1)] = p["imageinfo"][0]
        time.sleep(1)
    for f, fileName in files.items():
        d, (title, desc, _) = chosen[f]
        ii = info.get(fileName) or info.get(fileName.replace("_", " "))
        if not ii:
            print("no commons info", d["name"]); continue
        try:
            im = Image.open(io.BytesIO(get(ii.get("thumburl") or ii["url"]))).convert("RGB")
            im.thumbnail((500, 500))
            im.save(os.path.join(OUT, f), "WEBP", quality=74, method=6)
            meta = ii.get("extmetadata", {})
            credits["food/" + f] = {"title": f"{d['name']} ({title})", "file": fileName, "page": ii.get("descriptionurl"),
                                    "artist": strip(meta.get("Artist", {}).get("value"))[:120].replace("–", "-").replace("—", "-"),
                                    "license": strip(meta.get("LicenseShortName", {}).get("value"))}
            mapping[f"{d['state']}|{d['name']}"] = "food/" + f
            print("ok", d["state"], d["name"], "->", title, "|", desc)
        except Exception as e:
            print("fail", d["name"], e)
        time.sleep(0.4)
    json.dump(credits, open(cred_path, "w"), indent=1, ensure_ascii=False)
    write_map(mapping)
    print(len(mapping), "of", len(dishes), "dishes have photos")

if __name__ == "__main__":
    main()
