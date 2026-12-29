#!/usr/bin/env bash
# Does main need a deploy? Used by the `decide` job in .github/workflows/deploy.yml.
#
#   .github/deploy/needed.sh <live-sha> <new-sha>     # prints deploy=true or deploy=false
#
# <live-sha> is the last commit that deployed successfully, NOT the previous
# push: after a failed deploy, a docs-only push must still ship what failed.
# Any doubt (no live commit, one that is not in the new commit's history, a
# failing git) answers true.
set -uo pipefail

# What never reaches production. Anything not listed here deploys, so a missing
# entry costs a needless deploy, never a missed one. `*` also matches `/`.
skips() {
  case "$1" in
    README.md | .gitignore | .vscode/*) return 0 ;;
  esac
  return 1
}

answer() {
  echo "needed: $2" >&2
  echo "deploy=$1"
  exit 0
}

live="${1:-}" new="${2:-HEAD}"
[[ -n "$live" ]] || answer true "live commit unknown, deploying"
git merge-base --is-ancestor "$live" "$new" 2>/dev/null ||
  answer true "live commit $live is not in the history of $new, deploying"
# --no-renames: moving an app file into a skipped folder must show it going away.
files=$(git -c core.quotePath=false diff --name-only --no-renames "$live" "$new") ||
  answer true "could not compare $live with $new, deploying"

while IFS= read -r file; do
  [[ -z "$file" ]] || skips "$file" || answer true "$file changed since ${live:0:7}, deploying"
done <<<"$files"
answer false "nothing production uses changed since ${live:0:7}, not deploying"
