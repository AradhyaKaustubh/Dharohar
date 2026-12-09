"""Download lead photos for Wikipedia articles from Wikimedia Commons, resize to WebP,
and keep a credits record (artist + licence) for the credits page.

usage: python3 fetch_images.py manifest.json
manifest: [{"key": "taj-mahal", "folder": "sites", "title": "Taj Mahal", "width": 1100}, ...]
"""
import json, sys, os, io, re, time, html, urllib.parse, urllib.request, urllib.error
from PIL import Image

UA = {"User-Agent": "DharoharStudentProject/1.0 (educational, non-commercial)"}
ROOT = os.path.join(os.path.dirname(__file__), "..", "assets", "img")
CREDITS = os.path.join(os.path.dirname(__file__), "credits.json")

def get(url, tries=6):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404 or i == tries - 1:
                raise
            wait = int(e.headers.get("Retry-After") or 0) or 4 * (i + 1)
            time.sleep(min(wait, 30))
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

def main(path):
    items = json.load(open(path))
    credits = json.load(open(CREDITS)) if os.path.exists(CREDITS) else {}
    for it in items:
        folder, key, title = it["folder"], it["key"], it["title"]
        width = it.get("width", 1100)
        out = os.path.join(ROOT, folder, key + ".webp")
        if os.path.exists(out) and not it.get("force"):
            continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        try:
            if it.get("file"):
                fname = it["file"]
            else:
                summ = json.loads(get("https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title.replace(" ", "_"), safe="")))
                src = (summ.get("originalimage") or {}).get("source")
                if not src:
                    print("NO IMAGE", key, title); continue
                path = urllib.parse.urlparse(src).path
                parts = path.split("/")
                # thumbnail urls look like .../thumb/a/ab/Name.jpg/3840px-Name.jpg
                fname = urllib.parse.unquote(parts[-2] if "/thumb/" in path else parts[-1])
            q = urllib.parse.urlencode({"action": "query", "titles": "File:" + fname, "prop": "imageinfo",
                                        "iiprop": "url|extmetadata|size", "iiurlwidth": 1920 if width > 1300 else 1280, "format": "json"})
            info = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))
            page = next(iter(info["query"]["pages"].values()))
            if "imageinfo" not in page:
                print("NOT ON COMMONS", key, fname); continue
            ii = page["imageinfo"][0]
            meta = ii.get("extmetadata", {})
            raw = get(ii.get("thumburl") or ii["url"])
            im = Image.open(io.BytesIO(raw)).convert("RGB")
            if im.width > width:
                im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
            im.save(out, "WEBP", quality=74, method=6)
            credits[f"{folder}/{key}"] = {
                "title": title, "file": fname, "page": ii.get("descriptionurl"),
                "artist": strip(meta.get("Artist", {}).get("value"))[:120],
                "license": strip(meta.get("LicenseShortName", {}).get("value")),
                "w": im.width, "h": im.height,
            }
            print("ok", folder, key, im.size, os.path.getsize(out) // 1024, "KB", credits[f"{folder}/{key}"]["license"])
        except Exception as e:
            print("FAIL", key, title, e)
        time.sleep(1.2)
    json.dump(credits, open(CREDITS, "w"), indent=1, ensure_ascii=False)

if __name__ == "__main__":
    main(sys.argv[1])
