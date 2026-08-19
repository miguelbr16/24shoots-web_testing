#!/usr/bin/env bash
# Clone open-source reference repos into research/oss/vendor (gitignored).
# These are NOT app dependencies. See research/oss/README.md.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
VENDOR="$ROOT/vendor"
mkdir -p "$VENDOR"

clone() {
  local repo="$1"
  local dest="$2"
  if [ -d "$dest/.git" ]; then
    echo "already cloned: $dest"
    return
  fi
  echo "cloning $repo"
  git clone --depth 1 "$repo" "$dest"
}

clone https://github.com/vercel-labs/agent-skills.git "$VENDOR/agent-skills"
clone https://github.com/vercel-labs/web-interface-guidelines.git "$VENDOR/web-interface-guidelines"
clone https://github.com/GoogleChrome/web-vitals.git "$VENDOR/web-vitals"
clone https://github.com/google/schema-dts.git "$VENDOR/schema-dts"
clone https://github.com/chunkydotdev/view-template-animations.git "$VENDOR/view-template-animations"
clone https://github.com/shuding/next-view-transitions.git "$VENDOR/next-view-transitions"
clone https://github.com/bramus/sda-utilities.git "$VENDOR/sda-utilities"
clone https://github.com/codrops/TextClipScroll.git "$VENDOR/TextClipScroll"

echo "OSS reference clones ready in $VENDOR"
echo "Next: bash research/oss/sync-cursor-skills.sh"
