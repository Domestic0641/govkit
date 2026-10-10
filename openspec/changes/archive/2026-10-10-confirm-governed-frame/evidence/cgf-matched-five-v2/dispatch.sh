#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
export PI_OFFLINE=1 PI_TELEMETRY=0 PI_OTEL_DISABLED=1 PI_SKIP_VERSION_CHECK=1
node "$ROOT/freeze.mjs"
node "$ROOT/runner.mjs" --run
