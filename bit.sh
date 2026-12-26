#!/bin/bash
# bitbyte launcher: needs node >= 20, runs the CLI with all args passed through

if ! command -v node >/dev/null 2>&1; then
  echo "bitbyte needs node.js (>= 20) installed: https://nodejs.org" >&2
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "your node is too old (v$NODE_MAJOR), please upgrade to node >= 20" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec node "$SCRIPT_DIR/source/index.js" "$@"
