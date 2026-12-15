#!/usr/bin/env bash
# Deploy spacefromthree.keanrosales.com on the Arch box. Safe to run again any time.
#
#   bash scripts/deploy.sh             pull main, build, publish a release, restart, health-check
#   bash scripts/deploy.sh --no-pull   deploy what is on disk right now
#
# Run it as the normal user that owns the clone, not as root. It uses sudo only for systemctl.
#
# What it does: builds Next.js as a standalone server, copies it into a timestamped folder under
# /srv/spacefromthree/releases, atomically points /srv/spacefromthree/current at it, restarts the
# spacefromthree systemd service, and checks that it answers. Roll back by re-pointing the symlink:
#   ln -sfn /srv/spacefromthree/releases/<older> /srv/spacefromthree/current && sudo systemctl restart spacefromthree
#
# Not handled here (done in the keanrosales.com repo, see its deploy/ folder and DEPLOYMENT.md):
# the Caddy block on :4003 and the Cloudflare tunnel route for spacefromthree.keanrosales.com.
set -euo pipefail

SERVICE="spacefromthree"
SITE_ROOT="/srv/spacefromthree"
APP_PORT=4013
CADDY_PORT=4003
BRANCH="main"
KEEP_RELEASES=5

DO_PULL=1
for a in "$@"; do
  case "$a" in
    --no-pull) DO_PULL=0 ;;
    -h|--help) sed -n '2,13p' "${BASH_SOURCE[0]}"; exit 0 ;;
    *) echo "Unknown option: $a (try --help)"; exit 2 ;;
  esac
done

log()  { printf '\n\033[1m==> %s\033[0m\n' "$1"; }
ok()   { printf '  ok: %s\n' "$*"; }
fail() { printf '\n!! %s\n' "$1" >&2; exit 1; }

[ "$(id -u)" -ne 0 ] || fail "Do not run this as root. Run it as the user that owns the git clone."
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"
for c in git node npm curl sudo; do command -v "$c" >/dev/null || fail "$c is not installed."; done
[ -d "$SITE_ROOT" ] && [ -w "$SITE_ROOT" ] || fail "$SITE_ROOT is missing or not writable. One-time setup: sudo mkdir -p $SITE_ROOT/releases && sudo chown -R \"\$USER\": $SITE_ROOT"
systemctl cat "$SERVICE" >/dev/null 2>&1 || fail "The $SERVICE systemd unit is not installed. See deploy/spacefromthree.service"

# ------------------------------------------------------------------ code
log "Code: $(git log -1 --oneline)"
if [ "$DO_PULL" = 1 ]; then
  # A regenerated lockfile is safe to drop; anything else is real work on the box, so stop.
  dirty="$(git status --porcelain --untracked-files=no | awk '{print $2}')"
  lock="$(echo "$dirty" | grep -E 'package-lock\.json$' || true)"
  [ -z "$lock" ] || { git checkout -- package-lock.json; ok "dropped a regenerated package-lock.json"; }
  other="$(git status --porcelain --untracked-files=no | awk '{print $2}')"
  [ -z "$other" ] || fail "Uncommitted changes on the box, refusing to pull over them:
$other
Commit or stash them, or run with --no-pull."
  git pull --ff-only origin "$BRANCH"
  ok "now at $(git log -1 --oneline)"
else
  ok "--no-pull: deploying the files as they are on disk"
fi
REV="$(git rev-parse --short HEAD)"
[ -z "$(git status --porcelain --untracked-files=no)" ] || REV="$REV-dirty"

# ------------------------------------------------------------------ build (before touching anything live)
log "Building"
npm ci --no-audit --no-fund --loglevel=error
rm -rf .next
NEXT_STANDALONE=1 npm run build
[ -f .next/standalone/server.js ] || fail "The build produced no .next/standalone/server.js. Nothing live was touched."
ok "built"

# ------------------------------------------------------------------ publish a release
log "Publishing"
RELEASE="$SITE_ROOT/releases/$(date +%Y%m%d-%H%M%S)-$REV"
mkdir -p "$SITE_ROOT/releases"
cp -r .next/standalone "$RELEASE"
mkdir -p "$RELEASE/.next"
cp -r .next/static "$RELEASE/.next/static"
[ ! -d public ] || cp -r public "$RELEASE/public"
# The service sees releases as read-only. Next caches resized images in .next/cache, so point that at the
# unit's private /tmp (PrivateTmp=true). It empties on restart and simply refills.
rm -rf "$RELEASE/.next/cache"
ln -s /tmp "$RELEASE/.next/cache"
ln -sfn "$RELEASE" "$SITE_ROOT/current.tmp"
mv -T "$SITE_ROOT/current.tmp" "$SITE_ROOT/current"   # atomic swap
ls -1dt "$SITE_ROOT"/releases/*/ | tail -n +$((KEEP_RELEASES + 1)) | xargs -r rm -rf
ok "live release: $RELEASE (keeping the last $KEEP_RELEASES)"

# ------------------------------------------------------------------ restart + checks
log "Restarting $SERVICE"
sudo systemctl restart "$SERVICE"
sleep 3
systemctl is-active --quiet "$SERVICE" || fail "$SERVICE is not active: sudo journalctl -u $SERVICE -n 50"
curl -fsS -o /dev/null "http://127.0.0.1:$APP_PORT/" || fail "$SERVICE is active but not answering on :$APP_PORT: sudo journalctl -u $SERVICE -n 50"
ok "app answers on 127.0.0.1:$APP_PORT"
if curl -fsS -o /dev/null "http://127.0.0.1:$CADDY_PORT/" 2>/dev/null; then
  ok "Caddy answers on 127.0.0.1:$CADDY_PORT"
else
  printf '  WARNING: nothing answers on 127.0.0.1:%s yet. The Caddy block comes from the keanrosales.com repo (bash scripts/deploy-all.sh there).\n' "$CADDY_PORT"
fi

printf '\nDeployed %s. Live at https://spacefromthree.keanrosales.com once the tunnel route exists.\n' "$REV"
