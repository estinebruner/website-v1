#!/usr/bin/env bash
# Deploy the latest version from GitHub. Run on the server with:
#   sudo /opt/amethyst-care/deploy/update.sh
# Code is fetched and built as the unprivileged "amethyst" user; only the restart runs as root.
set -euo pipefail
APP=/opt/amethyst-care

sudo -u amethyst bash -euo pipefail -c "
  cd $APP
  git fetch --quiet origin main
  git reset --hard origin/main
  git lfs pull
  set -a; source .env; set +a
  pnpm install --frozen-lockfile
  pnpm build   # also applies any new database migrations
"

# Install the service file from the repo, in case it changed.
install -m 644 "$APP/deploy/amethyst-care.service" /etc/systemd/system/amethyst-care.service
systemctl daemon-reload
systemctl restart amethyst-care
echo "Deployed $(sudo -u amethyst git -C $APP rev-parse --short HEAD)."
