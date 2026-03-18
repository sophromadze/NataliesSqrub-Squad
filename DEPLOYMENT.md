# Scrub Squad – Deploy on Hostinger VPS

This guide explains how to run the **Angular frontend** and **Node.js email API** on your Hostinger VPS so the quote form sends emails to your inbox.

---

## 1. What You Need

- Hostinger VPS with SSH (root or sudo)
- A domain (e.g. `scrubsquad.com`) pointed to the VPS IP
- An email account for sending (Hostinger mail, Gmail, or any SMTP)

---

## 2. Server Setup (SSH)

Connect:

```bash
ssh root@YOUR_VPS_IP
```

### 2.1 Install Node.js 20

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt update && sudo apt install -y nodejs
node -v   # should show v20.x
```

### 2.2 Install Nginx and PM2

```bash
sudo apt update
sudo apt install -y nginx
sudo npm install -g pm2
```

---

## 3. Email (SMTP) – Choose One

### Option A: Hostinger Email (recommended if you have a domain there)

1. In Hostinger: **Emails** → create `info@yourdomain.com` (or similar).
2. Use Hostinger’s SMTP:
   - **Host:** `smtp.hostinger.com`
   - **Port:** `587` (TLS) or `465` (SSL)
   - **User:** `info@yourdomain.com`
   - **Pass:** the password you set for that mailbox

### Option B: Gmail

1. Turn on 2FA for your Google account.
2. Create an **App Password**: [Google App Passwords](https://myaccount.google.com/apppasswords).
3. Use:
   - **Host:** `smtp.gmail.com`
   - **Port:** `587`
   - **User:** your Gmail
   - **Pass:** the 16‑character app password

### Option C: Another SMTP

Use your provider’s SMTP host, port, user, and password.

---

## 4. Deploy the Project on the VPS

### 4.1 Upload and build (from your PC or via Git)

**From your PC:**

```bash
# On your PC
cd C:\Users\NIKA\Desktop\Scrub-Squad
npm run build
```

Create `/var/www/scrub-squad` on the VPS (e.g. `ssh root@YOUR_VPS_IP "mkdir -p /var/www/scrub-squad"`), then copy the built frontend and `server` folder (replace `YOUR_VPS_IP`):

```bash
scp -r dist/scrub-squad/browser server root@YOUR_VPS_IP:/var/www/scrub-squad/
```

**Or clone from Git on the VPS and build there:**

```bash
# On VPS
sudo mkdir -p /var/www && cd /var/www
sudo git clone YOUR_REPO_URL scrub-squad
cd scrub-squad
npm ci
npm run build
```

### 4.2 Frontend files on VPS

- **If you used SCP:** files are in `/var/www/scrub-squad/browser`.
- **If you used Git:** use `/var/www/scrub-squad/dist/scrub-squad/browser` as the web root in Nginx (see step 5).

### 4.3 Backend (Node API)

```bash
cd /var/www/scrub-squad/server
npm install
```

Create `.env`:

```bash
nano /var/www/scrub-squad/server/.env
```

Paste (adjust with your real values):

```env
PORT=3001

# SMTP – Hostinger example
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@yourdomain.com
SMTP_PASS=your-email-password

# Where to receive quotes
MAIL_TO=ciyvi94@gmail.com
```

Save (Ctrl+O, Enter, Ctrl+X).

### 4.4 Run the API with PM2

```bash
cd /var/www/scrub-squad/server
pm2 start index.js --name scrub-squad-api
pm2 save
pm2 startup
```

---

## 5. Nginx – Serve Frontend and Proxy /api to the Backend

```bash
sudo nano /etc/nginx/sites-available/scrub-squad
```

Paste (replace `yourdomain.com`):

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    # Use /var/www/scrub-squad/browser if you deployed via SCP; use .../dist/scrub-squad/browser if you built from Git on the VPS
    root /var/www/scrub-squad/browser;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable and reload:

```bash
sudo ln -sf /etc/nginx/sites-available/scrub-squad /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

(Optional) SSL with Let’s Encrypt:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## 6. Checklist

| Step | Check |
|------|--------|
| DNS | `yourdomain.com` → VPS IP |
| Backend | `pm2 list` shows `scrub-squad-api` running |
| Nginx | `http://yourdomain.com` shows the site |
| API | `curl https://yourdomain.com/api/health` → `{"ok":true,...}` |
| Form | Submit quote form; email arrives at `MAIL_TO` |

---

## 7. Local Development

1. **Start the API:**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your SMTP and MAIL_TO
   npm install && npm start
   ```

2. **Start Angular (uses `proxy.conf.json` to forward /api to 3001):**
   ```bash
   npm start
   ```

3. Open `http://localhost:4200`, submit the form; the request goes to `localhost:3001/api/quote` and sends the email.

---

## 8. Troubleshooting

**No email received**

- Check `pm2 logs scrub-squad-api` for “Email send error”.
- Confirm `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `SMTP_PORT` in `server/.env`.
- For Gmail: use an App Password, not your normal password.
- For Hostinger: use the exact mailbox and password from the panel.

**502 Bad Gateway on /api**

- `pm2 list` → `scrub-squad-api` must be “online”.
- `pm2 restart scrub-squad-api`
- Port in `.env` must be `3001` (or match `proxy_pass` in nginx).

**CORS errors**

- The backend allows `origin: true`. If you use another frontend URL, adjust `cors({ origin: 'https://yourdomain.com' })` in `server/index.js`.

---

## 9. Files Reference

- **Backend:** `server/index.js` – Express app, `POST /api/quote`, `GET /api/health`
- **Env:** `server/.env` (create from `server/.env.example`)
- **Frontend:** Sends `POST /api/quote` with `name`, `email`, `phone`, `zipCode`, `message`
- **Dev proxy:** `proxy.conf.json` forwards `/api` to `http://localhost:3001`
