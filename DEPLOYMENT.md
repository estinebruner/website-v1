# Deploying the Amethyst Care website on EC2

The site is a Next.js app with a small built-in admin area (Payload CMS) for press coverage.
It runs as one Node.js process behind nginx, with a single SQLite database file.

```
Internet ──HTTPS──▶ nginx (ports 80/443) ──▶ Node.js on 127.0.0.1:3000 ──▶ /var/lib/amethyst-care/payload.db
```

| Path on the server | What it holds |
|---|---|
| `/opt/amethyst-care` | The code from GitHub and the `.env` settings file |
| `/var/lib/amethyst-care/payload.db` | The database: admin accounts and press coverage |
| `/var/lib/amethyst-care/media` | Images uploaded through `/admin` |
| `/var/backups/amethyst-care` | Nightly backups |

---

## 1. One-time server setup

These commands are for Ubuntu. On Amazon Linux, use `dnf` instead of `apt`.

```bash
# Node.js 24, pnpm, git with large-file support, nginx, certbot and sqlite3
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs git git-lfs nginx certbot python3-certbot-nginx sqlite3
sudo corepack enable && sudo corepack prepare pnpm@10 --activate

# A dedicated user with no login shell, plus the app and data folders
sudo useradd --system --create-home --shell /usr/sbin/nologin amethyst
sudo mkdir -p /opt/amethyst-care /var/lib/amethyst-care/media
sudo chown -R amethyst:amethyst /opt/amethyst-care /var/lib/amethyst-care
sudo chmod 750 /var/lib/amethyst-care
```

In the EC2 security group, allow inbound **80** and **443** from anywhere and **22** only from your IP. Port 3000 must stay closed.

### Get the code

If the GitHub repository is private, add a read-only **deploy key**. In GitHub, go to the repo's **Settings → Deploy keys**, then:

```bash
sudo -u amethyst ssh-keygen -t ed25519 -f /home/amethyst/.ssh/id_ed25519 -N ""
sudo cat /home/amethyst/.ssh/id_ed25519.pub     # paste into GitHub as a deploy key (read-only)
sudo -u amethyst git clone git@github.com:estinebruner/website-v1.git /opt/amethyst-care
cd /opt/amethyst-care && sudo -u amethyst git lfs install --local && sudo -u amethyst git lfs pull
```

`git lfs pull` downloads the real images. Without it, every photo and logo will be blank.

### Settings

```bash
sudo -u amethyst cp /opt/amethyst-care/.env.example /opt/amethyst-care/.env
sudo chmod 600 /opt/amethyst-care/.env
sudo -u amethyst nano /opt/amethyst-care/.env
```

Fill in at least:
- `NEXT_PUBLIC_SITE_URL`, your real address
- `PAYLOAD_SECRET`, generated with `openssl rand -hex 32`
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL`, if contact form emails should keep arriving at info@amethystcare.ie

### Build and start

```bash
cd /opt/amethyst-care
sudo -u amethyst bash -c 'set -a; source .env; set +a; pnpm install --frozen-lockfile && pnpm build'
sudo -u amethyst mkdir -p .next/cache
sudo cp deploy/amethyst-care.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now amethyst-care
curl -I http://127.0.0.1:3000    # should print HTTP/1.1 200
```

The build creates the database tables automatically the first time.

### nginx and HTTPS

```bash
sudo cp deploy/nginx-amethyst-care.conf /etc/nginx/sites-available/amethyst-care
sudo ln -s /etc/nginx/sites-available/amethyst-care /etc/nginx/sites-enabled/
# Create /etc/nginx/snippets/amethyst-proxy.conf from the lines at the bottom of that file
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d amethystcare.ie -d www.amethystcare.ie
```

Change the domain names in the config first if they're different.

### Create the first admin straight away

Open `https://your-domain/admin`. **Whoever opens it first creates the first admin account**, so do this immediately after the site goes live. Better still, uncomment the `location /admin` IP allow-list in the nginx config until you've done it. After that, admins can add other admins from `/admin`.

### Bring over the existing press coverage

The current press items are stored in Figma's database. While the Figma-hosted site is still online, run:

```bash
cd /opt/amethyst-care
sudo -u amethyst bash -c 'set -a; source .env; set +a; pnpm payload run scripts/import-press.ts https://OLD-FIGMA-SITE-ADDRESS/api/press-coverage'
```

This imports published items, skips anything already there, and is safe to run twice. They appear on `/press` within 10 minutes.

### Nightly backups

```bash
sudo cp deploy/backup.sh /usr/local/bin/amethyst-backup && sudo chmod 750 /usr/local/bin/amethyst-backup
echo "15 3 * * * root /usr/local/bin/amethyst-backup" | sudo tee /etc/cron.d/amethyst-backup
```

To also copy backups off the server, set `BACKUP_S3_BUCKET` in that cron line. Then give the instance's IAM role `s3:PutObject` on that bucket.

---

## 2. Updating the site

After changes are merged into `main` on GitHub:

```bash
sudo /opt/amethyst-care/deploy/update.sh
```

This pulls the code and images, installs, builds (applying any database changes) and restarts.

**Restoring a backup:** stop the site (`sudo systemctl stop amethyst-care`), copy a `payload-*.db` backup over `/var/lib/amethyst-care/payload.db`, then start it again.

---

## 3. Site settings

Google Analytics, custom scripts (for example, the HubSpot tracking code), the favicon and search-engine settings are in `src/config/site-settings.json`. For example:

```json
{
  "analytics": { "googleAnalyticsId": "G-XXXXXXX" },
  "customScripts": { "headEnd": "<script ...></script>" }
}
```

Commit the change, then run the update script.

---

## 4. Automatic press updates from Google Alerts

The site is set up so an automated job can add press items safely. It's not built yet.

**How it would work**
1. In Google Alerts, set the alert for "Amethyst Care" to deliver as an **RSS feed**, and copy the feed address.
2. A small scheduled job reads the feed every hour or so. It could run as a cron job on this server or as an AWS Lambda function. For each new article, it sends the title, source and link to `POST /api/press-coverage`.
3. Each item arrives as a **draft**. An admin reviews it in `/admin → Press coverage` and clicks **Publish**. It appears on `/press` immediately.

**What's already in place**
- **A "Press bot" account type.** In `/admin → Admins`, create an account with the role **Press bot**, tick **Enable API key**, and save. The job uses that key in an `Authorization: admins API-Key <key>` header.
- **Drafts only.** The press bot can only add items. Anything it sends is saved as a draft and never featured. It can't publish, edit, delete, see other accounts or sign in to `/admin`. These limits are enforced by the server and tested.
- **No duplicates.** Each link can only be added once, so seeing the same alert twice does nothing.
- **Easy to revoke.** To cut off the job, untick **Enable API key** or delete the press bot account.

Google Alerts links go through a `google.com/url?...&url=` redirect. The job should extract the real article address from that redirect before sending it.
