#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
node scripts/validate.mjs
printf "%s\n" "See docs/getting-started.md for manual tool configuration."
