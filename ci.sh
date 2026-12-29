#!/usr/bin/env bash
# Every check of this repository. A part that runs fewer tests than its minimum fails: zero work is a failure.
set -euo pipefail
cd "$(dirname "$0")"
export PYTHONDONTWRITEBYTECODE=1
out=$(python3 -m unittest discover -s core -v 2>&1) || { echo "$out"; exit 1; }
echo "$out"
core=$(sed -n 's/^Ran \([0-9]*\) tests\{0,1\} .*/\1/p' <<<"$out")
shopt -s nullglob
files=(web/*.test.mjs)
web=0
if ((${#files[@]})); then
  out=$(node --test --test-reporter=tap "${files[@]}" 2>&1) || { echo "$out"; exit 1; }
  echo "$out"
  web=$(sed -n 's/^# pass //p' <<<"$out")
fi
python3 - "${core:-0}" "${web:-0}" <<'P'
import json, sys
minimums = json.load(open("gate-minimums.json"))
ran = {"core": int(sys.argv[1]), "web": int(sys.argv[2])}
bad = [f"{part}: ran {ran.get(part, 0)}, minimum {need}" for part, need in minimums.items()
       if need < 1 or ran.get(part, 0) < need]
print("tests ran:", ran)
sys.exit("zero-work guard: " + "; ".join(bad) if bad or not minimums else 0)
P
