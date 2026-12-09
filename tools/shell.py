"""Writes an inner page with the shared head, nav, footer and script order."""

def page(fname, title, desc, body, scripts, body_attrs=""):
    data = "\n".join(f'  <script src="assets/js/data/{d}.js"></script>' for d in scripts.get("data", []))
    vendor = "\n".join(f'  <script src="assets/js/vendor/{v}"></script>' for v in scripts.get("vendor", []))
    html = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#151a3a">
  <link rel="icon" href="assets/img/favicon.svg">
  <script>document.documentElement.classList.add("curtain-in");</script>
  <link rel="preload" href="assets/fonts/zodiak-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/satoshi-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/fonts.css">
  <link rel="stylesheet" href="assets/icons/regular/style.css">
  <link rel="stylesheet" href="assets/icons/fill/style.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/pages.css">
</head>
<body{body_attrs}>
  <div id="site-nav"></div>
{body}
  <div id="site-footer"></div>

  <script src="assets/js/vendor/gsap.min.js"></script>
  <script src="assets/js/vendor/ScrollTrigger.min.js"></script>
  <script src="assets/js/vendor/SplitText.min.js"></script>
  <script src="assets/js/vendor/lenis.min.js"></script>
{vendor}
{data}
  <script src="assets/js/core.js"></script>
  <script src="assets/js/{scripts["page"]}.js"></script>
</body>
</html>
'''
    while "\n\n\n" in html:
        html = html.replace("\n\n\n", "\n\n")
    open(fname, "w").write(html)
