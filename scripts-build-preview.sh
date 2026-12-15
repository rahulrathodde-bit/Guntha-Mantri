#!/usr/bin/env bash
# Builds a static, API-less design preview into ./out-build (forms run in demo mode).
# The real site should be deployed with `next build` (see README).
set -euo pipefail
cd "$(dirname "$0")"
STASH=$(mktemp -d)
for f in api sitemap.ts robots.ts manifest.ts opengraph-image.tsx; do mv "src/app/$f" "$STASH/"; done
restore() { for f in api sitemap.ts robots.ts manifest.ts opengraph-image.tsx; do mv "$STASH/$f" src/app/; done; }
trap restore EXIT
rm -rf out-build
STATIC_PREVIEW=1 NEXT_PUBLIC_STATIC_PREVIEW=true NEXT_PUBLIC_NOINDEX=true npx next build
