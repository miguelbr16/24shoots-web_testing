#!/usr/bin/env bash
# Copy the MIT Vercel skills that help a Next.js web app into .cursor/skills.
# Skips React Native, Vercel writing handbook, and claimable-deploy.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$ROOT/../.." && pwd)"
SRC="$ROOT/vendor/agent-skills/skills"
DEST="$REPO/.cursor/skills"

if [ ! -d "$SRC" ]; then
  echo "missing $SRC — run bash research/oss/clone.sh first" >&2
  exit 1
fi

copy_skill() {
  local name="$1"
  local target="$2"
  rm -rf "$DEST/$target"
  cp -a "$SRC/$name" "$DEST/$target"
  echo "synced $name -> .cursor/skills/$target"
}

copy_skill react-best-practices vercel-react-best-practices
copy_skill web-design-guidelines vercel-web-design-guidelines
copy_skill composition-patterns vercel-composition-patterns
copy_skill react-view-transitions vercel-react-view-transitions
# vercel-optimize stays in vendor only (1MB+ of platform playbooks; clone if needed)

GUIDELINES="$ROOT/vendor/web-interface-guidelines/command.md"
SKILL_MD="$DEST/vercel-web-design-guidelines/SKILL.md"
if [ -f "$GUIDELINES" ]; then
  mkdir -p "$DEST/vercel-web-design-guidelines/references"
  cp "$GUIDELINES" "$DEST/vercel-web-design-guidelines/references/command.md"
  python3 - "$SKILL_MD" <<'PY'
from pathlib import Path
import sys
p = Path(sys.argv[1])
text = p.read_text()
if "references/command.md" not in text:
    text = text.replace(
        "Fetch fresh guidelines before each review:",
        "Prefer the local copy (offline, pinned with the clone):\n\n`references/command.md`\n\nIf you need the latest upstream, fetch:",
    )
    p.write_text(text)
PY
  echo "synced web-interface-guidelines -> references/command.md"
fi

echo "Vercel web skills synced. 24SHOOTS overlay (.cursor/rules/24shoots.mdc) wins on conflicts."
