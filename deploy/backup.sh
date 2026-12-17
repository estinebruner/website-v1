#!/usr/bin/env bash
# Nightly backup of the database and uploads.
# Install: sudo cp deploy/backup.sh /usr/local/bin/amethyst-backup && sudo chmod 750 /usr/local/bin/amethyst-backup
# Schedule (as root): echo "15 3 * * * root /usr/local/bin/amethyst-backup" | sudo tee /etc/cron.d/amethyst-backup
# Optional: set BACKUP_S3_BUCKET (and give the instance role s3:PutObject on it) to copy backups off the server.
set -euo pipefail

DATA_DIR=/var/lib/amethyst-care
BACKUP_DIR=/var/backups/amethyst-care
STAMP=$(date -u +%Y%m%d-%H%M%S)
mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

# A consistent copy of the SQLite database, safe while the site is running.
sqlite3 "$DATA_DIR/payload.db" ".backup '$BACKUP_DIR/payload-$STAMP.db'"
tar -czf "$BACKUP_DIR/media-$STAMP.tar.gz" -C "$DATA_DIR" media
# Email signature images kept from the old website, if present.
if [ -d /var/www/amethyst-legacy ]; then
  tar -czf "$BACKUP_DIR/legacy-$STAMP.tar.gz" -C /var/www amethyst-legacy
fi

if [ -n "${BACKUP_S3_BUCKET:-}" ]; then
  aws s3 cp "$BACKUP_DIR/payload-$STAMP.db" "s3://$BACKUP_S3_BUCKET/amethyst-care/" --only-show-errors
  aws s3 cp "$BACKUP_DIR/media-$STAMP.tar.gz" "s3://$BACKUP_S3_BUCKET/amethyst-care/" --only-show-errors
fi

# Keep two weeks of local copies.
find "$BACKUP_DIR" -type f -mtime +14 -delete
