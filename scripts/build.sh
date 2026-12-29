#!/usr/bin/env bash
set -euo pipefail
node scripts/apply-custom.mjs
npm run build
