"""Rewrites a static export so it works from any folder: all /_next/ paths become
relative ./nx/ paths (the artifact host reserves names starting with "_").
Usage: python3 scripts/make-relative.py out preview-artifact
Only the homepage (index.html) is kept: links to other pages need the real site."""
import re, shutil, sys, pathlib
src, dst = map(pathlib.Path, sys.argv[1:3])
if dst.exists(): shutil.rmtree(dst)
dst.mkdir(parents=True)
# The build manifests are only used for client-side page navigation, which the one-page preview never does.
shutil.copytree(src / "_next", dst / "nx", ignore=lambda d, names: [n for n in names if n.startswith("_")])
for f in ["index.html", "favicon.ico"]:
    shutil.copy(src / f, dst / f)
q = re.compile(r'(?<=["\'(`])/_next/|(?<=\\")/_next/')
html = (dst / "index.html").read_text()
html = q.sub("./nx/", html).replace('"/favicon.ico', '"./favicon.ico')
(dst / "index.html").write_text(html)
for js in (dst / "nx").rglob("*.js"):
    js.write_text(q.sub("./nx/", js.read_text()))
for css in (dst / "nx").rglob("*.css"):
    t = css.read_text()
    css.write_text(re.sub(r'url\(\s*["\']?/_next/static/', lambda m: m.group(0).replace("/_next/static/", "../"), t))
left = [str(p) for p in dst.rglob("*") if p.suffix in (".html", ".js", ".css") and re.search(r'["\'(]\.?/_next/', p.read_text())]
print("files still pointing at _next:", left)
bad = [str(p.relative_to(dst)) for p in dst.rglob("*") if any(part.startswith("_") for part in p.relative_to(dst).parts)]
print("underscore paths:", bad)
