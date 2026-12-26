#!/usr/bin/env bash
# =============================================================================
# Deploy SiriTech Static Showcase Portal -> OCI (colorcode-vm)
# =============================================================================
# Syncs index.html, css/, js/, data/, and assets/ to /var/www/siritech/ on
# colorcode-vm. Excludes .git/, docs/, deploy/, and scripts/.
#
# Usage:
#   ./scripts/deploy_oci.sh                # live deploy
#   ./scripts/deploy_oci.sh --dry-run      # preview synced files
#   ./scripts/deploy_oci.sh --host <ssh> --dest <dir>
# =============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

OCI_HOST="${OCI_HOST:-colorcode-vm}"
OCI_DEST="${OCI_DEST:-/var/www/siritech}"
DRY_RUN=0

while [[ $# -gt 0 ]]; do
    case "$1" in
        --dry-run)
            DRY_RUN=1
            shift
            ;;
        --host)
            OCI_HOST="$2"
            shift 2
            ;;
        --dest)
            OCI_DEST="$2"
            shift 2
            ;;
        -h|--help)
            echo "Usage: $(basename "$0") [--dry-run] [--host <ssh_host>] [--dest <remote_dir>]"
            exit 0
            ;;
        *)
            echo "ERROR: Unknown argument: $1" >&2
            exit 2
            ;;
    esac
done

RSYNC_OPTS=(-a --delete --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r --info=stats1)
if [[ "$DRY_RUN" -eq 1 ]]; then
    RSYNC_OPTS+=(--dry-run -v)
else
    ssh -o BatchMode=yes "$OCI_HOST" "mkdir -p '$OCI_DEST/css' '$OCI_DEST/js' '$OCI_DEST/data' '$OCI_DEST/assets'"
fi

echo "=== Deploying siritech -> ${OCI_HOST}:${OCI_DEST} ==="

rsync "${RSYNC_OPTS[@]}" \
    "$REPO_ROOT/index.html" \
    "${OCI_HOST}:${OCI_DEST}/"

for dir in css js data assets; do
    rsync "${RSYNC_OPTS[@]}" \
        "$REPO_ROOT/${dir}/" \
        "${OCI_HOST}:${OCI_DEST}/${dir}/"
done

echo "=== Deploy complete (dry_run=${DRY_RUN}) ==="
