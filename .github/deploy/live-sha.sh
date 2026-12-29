#!/usr/bin/env bash
# Prints the last commit whose CI deploy job succeeded, or nothing.
#
#   GH_TOKEN=… .github/deploy/live-sha.sh <owner/repo>     # the token must read Actions
#
# curl and jq, not gh: the self-hosted runner image has no gh.
# A deploy by hand is not seen: the answer is then older than what is live, which
# can only cause an extra deploy.
set -euo pipefail
repo="$1"
api() {
  curl -fsS --max-time 20 -H "Authorization: Bearer $GH_TOKEN" \
    -H "Accept: application/vnd.github+json" "https://api.github.com/repos/$repo/actions/$1"
}
runs=$(api "workflows/deploy.yml/runs?branch=main&per_page=50" |
  jq -r '.workflow_runs[] | "\(.id) \(.head_sha)"')
while read -r id sha; do
  [[ -n "$id" ]] || continue
  ok=$(api "runs/$id/jobs" |
    jq '[.jobs[] | select(.name == "deploy" and .conclusion == "success")] | length')
  if [[ "$ok" != "0" ]]; then
    echo "$sha"
    exit 0
  fi
done <<<"$runs"
