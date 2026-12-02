"""Rewrites a static export so it works from any folder: all /_next/ paths become
relative ./nx/ paths (the artifact host reserves names starting with "_").
Usage: python3 scripts/make-relative.py out preview-artifact
Keeps the homepage, the case study pages (projects/<slug>/index.html) and public images.
Case study pages get <base href="../../">, so every relative link resolves from the preview's root."""
import re, shutil, sys, pathlib
src, dst = map(pathlib.Path, sys.argv[1:3])
if dst.exists(): shutil.rmtree(dst)
dst.mkdir(parents=True)
# The build manifests are only used for client-side page navigation, which the one-page preview never does.
shutil.copytree(src / "_next", dst / "nx", ignore=lambda d, names: [n for n in names if n.startswith("_")])
for f in ["index.html", "favicon.ico"]:
    shutil.copy(src / f, dst / f)
if (src / "images").exists():
    shutil.copytree(src / "images", dst / "images")
pages = [dst / "index.html"]
for page in (src / "projects").glob("*/index.html"):
    out = dst / page.relative_to(src)
    out.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(page, out)
    pages.append(out)
q = re.compile(r'(?<=["\'(`])/_next/|(?<=\\")/_next/')
img = re.compile(r'(?<=["\'(`])/images/|(?<=\\")/images/|(?<=, )/images/')
for page in pages:
    html = page.read_text()
    html = q.sub("./nx/", html).replace('"/favicon.ico', '"./favicon.ico')
    html = img.sub("./images/", html)
    if page != dst / "index.html":
        html = html.replace("<head>", '<head><base href="../../">', 1)
    page.write_text(html)
for js in (dst / "nx").rglob("*.js"):
    js.write_text(q.sub("./nx/", js.read_text()))
for css in (dst / "nx").rglob("*.css"):
    t = css.read_text()
    css.write_text(re.sub(r'url\(\s*["\']?/_next/static/', lambda m: m.group(0).replace("/_next/static/", "../"), t))
left = [str(p) for p in dst.rglob("*") if p.suffix in (".html", ".js", ".css") and re.search(r'["\'(]\.?/_next/', p.read_text())]
print("files still pointing at _next:", left)
bad = [str(p.relative_to(dst)) for p in dst.rglob("*") if any(part.startswith("_") for part in p.relative_to(dst).parts)]
print("underscore paths:", bad)
