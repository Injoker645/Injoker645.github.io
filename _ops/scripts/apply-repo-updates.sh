#!/usr/bin/env bash
# Apply README patches from _ops/repo-updates/ to sibling repo clones.
#
# Usage:
#   bash _ops/scripts/apply-repo-updates.sh [--dry-run] [--repos-dir PATH]
#
# Assumes:
#   - gh CLI authenticated as Injoker645
#   - Repo clones live as sibling directories of the parent that contains _ops/
#   - Patch tree at _ops/repo-updates/<repo>/

set -euo pipefail

BRANCH="cursor/readme-final-2026-08-05"
DRY_RUN=0
REPOS_DIR=""

usage() {
  echo "Usage: $0 [--dry-run] [--repos-dir PATH]"
  echo "  --repos-dir  Directory containing repo clones (default: parent of _ops/)"
  exit 1
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) DRY_RUN=1; shift ;;
    --repos-dir) REPOS_DIR="$2"; shift 2 ;;
    -h|--help) usage ;;
    *) echo "Unknown option: $1"; usage ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OPS_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
PATCHES_DIR="$OPS_DIR/repo-updates"

if [[ -z "$REPOS_DIR" ]]; then
  # Default: parent of the site repo so clones sit beside Injoker645.github.io under C:\Kaam
  SITE_ROOT="$(cd "$OPS_DIR/.." && pwd)"
  REPOS_DIR="$(cd "$SITE_ROOT/.." && pwd)"
fi

REPOS=(
  ToSMod
  epiroc-hackathon
  NLP
  Inter-University-Big-Data-Challenge-2022
  AirBnB
  EDAs
  Classifiers
  GAIA-Hackathon-EmpowerMedica
  empower-medica
)

run() {
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "[dry-run] $*"
  else
    "$@"
  fi
}

apply_repo() {
  local repo="$1"
  local clone="$REPOS_DIR/$repo"
  local patch="$PATCHES_DIR/$repo"

  if [[ ! -d "$patch" ]]; then
    echo "SKIP $repo — no patch dir at $patch"
    return 0
  fi
  if [[ ! -f "$patch/README.md" ]]; then
    echo "SKIP $repo — missing README.md patch"
    return 0
  fi
  if [[ ! -d "$clone/.git" ]]; then
    echo "SKIP $repo — clone not found at $clone"
    return 0
  fi

  echo "=== $repo ==="

  local default_branch
  default_branch="$(git -C "$clone" symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|^origin/||' || echo main)"

  run git -C "$clone" fetch origin
  run git -C "$clone" checkout "$default_branch"
  run git -C "$clone" pull origin "$default_branch"

  if git -C "$clone" rev-parse --verify "$BRANCH" >/dev/null 2>&1; then
    run git -C "$clone" checkout "$BRANCH"
    run git -C "$clone" rebase "origin/$default_branch" || true
  else
    run git -C "$clone" checkout -b "$BRANCH"
  fi

  run cp "$patch/README.md" "$clone/README.md"
  run git -C "$clone" add README.md

  if git -C "$clone" diff --cached --quiet; then
    echo "  No README changes to commit"
  else
    run git -C "$clone" commit -m "docs: refresh README and status (2026-08-05)"
  fi

  run git -C "$clone" push -u origin "$BRANCH"

  if [[ -f "$patch/github-description.txt" ]]; then
    local desc
    desc="$(tr -d '\r\n' < "$patch/github-description.txt")"
    run gh repo edit "Injoker645/$repo" --description "$desc"
  fi

  if [[ -f "$patch/github-topics.txt" ]]; then
    local topics_raw topics=()
    topics_raw="$(tr -d '\r\n' < "$patch/github-topics.txt")"
    IFS=',' read -ra topics <<< "$topics_raw"
    local topic_args=()
    for t in "${topics[@]}"; do
      t="$(echo "$t" | xargs)"
      [[ -n "$t" ]] && topic_args+=(--add-topic "$t")
    done
    if [[ ${#topic_args[@]} -gt 0 ]]; then
      run gh repo edit "Injoker645/$repo" "${topic_args[@]}"
    fi
  fi

  if [[ "$DRY_RUN" -eq 0 ]]; then
    if gh pr view --repo "Injoker645/$repo" --head "$BRANCH" >/dev/null 2>&1; then
      echo "  PR already exists for $BRANCH"
    else
      gh pr create \
        --repo "Injoker645/$repo" \
        --head "$BRANCH" \
        --base "$default_branch" \
        --title "docs: README refresh 2026-08-05" \
        --body "Updates README, GitHub description, and topics from kaam-private patches (_ops/repo-updates)."
    fi
  fi

  echo "  Done: $repo"
}

echo "Patches:  $PATCHES_DIR"
echo "Clones:   $REPOS_DIR"
echo "Branch:   $BRANCH"
echo "Dry run:  $DRY_RUN"
echo

for repo in "${REPOS[@]}"; do
  apply_repo "$repo"
done

echo
echo "All repos processed."
echo "See _ops/repo-updates/APPLY.md for archive/privatize/delete steps."
