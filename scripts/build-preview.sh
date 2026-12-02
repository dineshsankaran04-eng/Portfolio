#!/usr/bin/env bash
# Builds a one-page shareable preview of the homepage into ./preview-artifact (relative paths, works from any folder),
# for sharing as a link before Vercel is set up.
# sitemap/robots are set aside during this build (they only matter on the real domain) and always put back.
set -euo pipefail
cd "$(dirname "$0")/.."
ASIDE="$(mktemp -d)"
restore() { mv "$ASIDE"/sitemap.ts "$ASIDE"/robots.ts app/ 2>/dev/null || true; rm -rf "$ASIDE"; }
trap restore EXIT
mv app/sitemap.ts app/robots.ts "$ASIDE"/
STATIC_EXPORT=1 NEXT_PUBLIC_PREVIEW=1 npx next build
rm -rf preview-artifact && python3 scripts/make-relative.py out preview-artifact
rm -rf out
echo "Preview built in preview-artifact/"
