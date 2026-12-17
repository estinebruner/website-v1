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

The site moves to a **new server** rather than the existing one. The old server runs Ubuntu 20.04, which no longer gets free security updates, has 1 GB of memory, and serves the current site with Apache. Building alongside it keeps the current site up until the switch, and the old server stays as a fallback.

---

## 1. Choose the server (optimized for cost)

| | Monthly cost (US East, on-demand) |
|---|---|
| Old server (t2.micro, 1 GB) | ~$13: server $8.35, public IP $3.65, disk ~$1 |
| **t4g.small** (Arm, 2 GB) | **Server free through Dec 31, 2026** under the AWS t4g free trial (750 hours/month). IP + 12 GB disk ~$4.60 |
| t4g.micro (Arm, 1 GB) | ~$10.75: server ~$6.10, IP $3.65, disk ~$1 |

**Plan:** launch a **t4g.small**. AWS has extended the t4g free trial every year so far, but that isn't guaranteed. In early January, check the EC2 T4g page:
- **Trial extended:** keep the t4g.small.
- **Trial ended:** shrink to a **t4g.micro**. Stop the instance, choose **Actions → Instance settings → Change instance type**, pick `t4g.micro`, then start it. The disk, settings and Elastic IP stay the same. The 2 GB swap file set up below gives it enough memory to build the site; builds just take longer.

Once the site has been stable for a few months, a 1-year no-upfront savings plan lowers the server cost further.

**Tag everything** belonging to the website with `Project` = `website` (instance, volume, Elastic IP). Then activate the tag in **Billing and Cost Management → Cost allocation tags**. The tag can take up to 24 hours to appear there, and only the management account can activate it. Cost Explorer can then show website-only costs.

---

## 2. Launch the server

Use the **same region** as the old server.

1. **EC2 → Launch instance**
   - **Name:** `amethyst-care-web`
   - **Tags:** **Add additional tags** → `Project` = `website`, applied to **Instances** and **Volumes**
   - **Image:** Ubuntu Server **24.04 LTS**, architecture **64-bit (Arm)**
   - **Instance type:** **t4g.small**
   - **Key pair:** create your own (**ED25519**, **.pem**). Keep the file safe and never share it. Each person who needs access should add their own key rather than copying someone else's.
   - **Network settings:** allow **SSH from My IP**, **HTTP** and **HTTPS** from the internet. Port 3000 must stay closed.
   - **Storage:** **12 GB gp3**
2. **EC2 → Elastic IPs → Allocate**, tag it `Project` = `website`, then **Associate** it with `amethyst-care-web`. Without a fixed address, the IP changes when the server restarts.
3. Connect from your computer (on Windows, use PowerShell and skip `chmod`):
   ```bash
   chmod 400 ~/Downloads/your-key.pem
   ssh -i ~/Downloads/your-key.pem ubuntu@YOUR-ELASTIC-IP
   ```
   If SSH from your computer isn't possible, **EC2 → Instances → Connect → EC2 Instance Connect** opens a terminal in the browser, as long as the security group allows it.

---

## 3. Set up the server

### Install the tools and add swap

```bash
# Node.js 24, pnpm, git with large-file support, nginx, certbot and sqlite3
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs git git-lfs nginx certbot python3-certbot-nginx sqlite3
sudo corepack enable && sudo corepack prepare pnpm@10 --activate

# 2 GB of swap, so builds still work if the server is shrunk to 1 GB of memory
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# A dedicated user with no login shell, plus the app and data folders
sudo useradd --system --create-home --shell /usr/sbin/nologin amethyst
sudo mkdir -p /opt/amethyst-care /var/lib/amethyst-care/media
sudo chown -R amethyst:amethyst /opt/amethyst-care /var/lib/amethyst-care
sudo chmod 750 /var/lib/amethyst-care
```

### Get the code

While the GitHub repository is public:

```bash
sudo -u amethyst git clone https://github.com/estinebruner/website-v1.git /opt/amethyst-care
cd /opt/amethyst-care && sudo -u amethyst git lfs install --local && sudo -u amethyst git lfs pull
```

`git lfs pull` downloads the real images. Without it, photos and logos will be blank.

If the repository is made private, add a read-only **deploy key** instead. In GitHub, go to the repo's **Settings → Deploy keys**, then:

```bash
sudo -u amethyst ssh-keygen -t ed25519 -f /home/amethyst/.ssh/id_ed25519 -N ""
sudo cat /home/amethyst/.ssh/id_ed25519.pub     # paste into GitHub as a deploy key (read-only)
sudo -u amethyst git -C /opt/amethyst-care remote set-url origin git@github.com:estinebruner/website-v1.git
```

### Settings

```bash
cd /opt/amethyst-care
sudo -u amethyst cp .env.example .env
sudo chmod 600 .env
openssl rand -hex 32            # copy the long string this prints
sudo -u amethyst nano .env      # save with Ctrl+O, Enter; exit with Ctrl+X
```

Fill in at least:
- `PAYLOAD_SECRET`: the string from `openssl rand -hex 32`
- `NEXT_PUBLIC_SITE_URL`: your real address (already set to `https://www.amethystcare.ie`)
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL`, only if contact form messages should also be emailed to info@amethystcare.ie. Otherwise they go to HubSpot only.

### Build and start

```bash
cd /opt/amethyst-care
sudo -u amethyst bash -c 'set -a; source .env; set +a; pnpm install --frozen-lockfile && pnpm build'
sudo cp deploy/amethyst-care.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now amethyst-care
sleep 10 && curl -I http://127.0.0.1:3000    # should print HTTP/1.1 200 OK
```

The build takes a few minutes and creates the database tables the first time. The site needs a few seconds to start, hence the `sleep 10`. If `curl` can't connect, `sudo journalctl -u amethyst-care -n 30 --no-pager` shows why.

### nginx

```bash
sudo cp deploy/nginx-amethyst-care.conf /etc/nginx/sites-available/amethyst-care
sudo nano /etc/nginx/sites-available/amethyst-care
```

In the editor, find the commented-out `location /admin` block. Remove the `#` from its six lines and replace `203.0.113.10` with your own IP address (from https://whatismyip.com). Until you remove it, only that address can open `/admin`. Then:

```bash
sudo tee /etc/nginx/snippets/amethyst-proxy.conf > /dev/null <<'EOF'
proxy_http_version 1.1;
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header Connection "";
proxy_read_timeout 60s;
EOF
sudo ln -s /etc/nginx/sites-available/amethyst-care /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### Test before switching the domain

Open `http://YOUR-ELASTIC-IP` in a browser. Click through the home page, the audience pages, How It Works, Press, Contact and the legal pages.

Don't sign in to `/admin` yet. Admin sign-in only works over HTTPS on the real domain.

---

## 4. Switch the domain to the new server

1. **Find where DNS is managed.** From any terminal, run `host -t ns amethystcare.ie`. If the result contains `awsdns`, it's Route 53 in AWS. Otherwise it names the DNS provider.
2. **A day ahead,** lower the TTL on the `amethystcare.ie` and `www.amethystcare.ie` records to **300** seconds, so the switch takes minutes instead of hours.
3. **Switch:** point the `A` records for `amethystcare.ie` and `www.amethystcare.ie` at the new Elastic IP. Leave `insights.amethystcare.ie` alone. On the old server it's only an alias of the main site, so it can be redirected or removed later.
4. **Wait until both names point at the new IP.** Check with `host amethystcare.ie` and `host www.amethystcare.ie`. Then get the HTTPS certificate straight away:
   ```bash
   sudo certbot --nginx -d amethystcare.ie -d www.amethystcare.ie
   ```
   Choose the option to redirect HTTP to HTTPS. Certificates renew automatically.
5. Check `https://www.amethystcare.ie`. If anything is wrong, point the DNS records back at the old server's IP. It's still running unchanged.

### Create the first admin straight away

Open `https://www.amethystcare.ie/admin`. **Whoever opens it first creates the first admin account.** The IP allow-list above keeps others out. Once your account exists, you can leave the allow-list on for extra safety, or put the `#` back and reload nginx so admins can sign in from anywhere. After that, admins can add other admins from `/admin`.

### Bring over the existing press coverage

The 32 press items are saved in `scripts/press-export.json`: 31 exported from the Figma site on 16 December 2026, plus the Trinity Today spinouts profile. Import them once:

```bash
cd /opt/amethyst-care
sudo -u amethyst bash -c 'set -a; source .env; set +a; pnpm payload run scripts/import-press.ts ./scripts/press-export.json'
```

The import skips anything already there, so it's safe to run twice. Items appear on `/press` within 10 minutes.

### Nightly backups

```bash
sudo cp deploy/backup.sh /usr/local/bin/amethyst-backup && sudo chmod 750 /usr/local/bin/amethyst-backup
echo "15 3 * * * root /usr/local/bin/amethyst-backup" | sudo tee /etc/cron.d/amethyst-backup
```

Backups stay on the server, which costs nothing extra. To also copy them off the server for a few cents a month, set `BACKUP_S3_BUCKET` in that cron line and give the instance's IAM role `s3:PutObject` on that bucket.

---

## 5. Retire the old server

Keep the old server running for **about two weeks** after the switch, in case you need to switch back. Then:

1. **Optional:** take a final snapshot of its volume (**EC2 → Volumes → Actions → Create snapshot**). This costs a few cents a month and can be deleted later.
2. **Terminate** the old instance (**EC2 → Instances → Instance state → Terminate**).
3. In **EC2 → Volumes**, delete any volume left with the state **available**. A volume that isn't attached to anything is still billed.
4. In **EC2 → Elastic IPs**, release any address that isn't associated with a running instance. Unused addresses are still billed.
5. Look for other leftovers. Cost Explorer shows a second t2.micro ran in September and October 2026. Check **EC2 → Instances** (filter: all states) and **Volumes** for anything left from it.

---

### Email signature images

Staff email signatures load images from `https://amethystcare.ie/images/email_sig/…`. These files came from the old website and live outside the app, in `/var/www/amethyst-legacy/images/email_sig/`. nginx serves them directly (see `deploy/nginx-amethyst-care.conf`), and `backup.sh` includes them. To add or replace a signature image, copy the file into that folder; no rebuild is needed.

---

## 6. Updating the site

After changes are merged into `main` on GitHub:

```bash
sudo /opt/amethyst-care/deploy/update.sh
```

This pulls the code and images, installs, builds (applying any database changes) and restarts.

**Restoring a backup:** stop the site (`sudo systemctl stop amethyst-care`), copy a `payload-*.db` backup over `/var/lib/amethyst-care/payload.db`, then start it again.

---

## 7. Site settings

Google Analytics, custom scripts (for example, the HubSpot tracking code), the favicon and search-engine settings are in `src/config/site-settings.json`. For example:

```json
{
  "analytics": { "googleAnalyticsId": "G-XXXXXXX" },
  "customScripts": { "headEnd": "<script ...></script>" }
}
```

Commit the change, then run the update script.

---

## 8. Automatic press updates from Google Alerts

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
