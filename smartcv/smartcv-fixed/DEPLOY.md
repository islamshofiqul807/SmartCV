# SmartCV — Zero-Cost Deployment Guide

This guide deploys SmartCV for **$0/month** using:
- **Render** — Backend API (Node.js) + Free PostgreSQL
- **Vercel** — Frontend (React/Vite static site)
- **Neon** (alternative) — Free PostgreSQL if Render DB quota is full

---

## Prerequisites

- GitHub account (push this repo to GitHub first)
- Render account: https://render.com (free)
- Vercel account: https://vercel.com (free)
- Anthropic API key: https://console.anthropic.com

---

## Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smartcv.git
git push -u origin main
```

---

## Step 2: Deploy the Backend on Render

### 2a. Create the Database

1. Go to https://render.com → **New +** → **PostgreSQL**
2. Settings:
   - Name: `smartcv-db`
   - Database: `smartcv`
   - User: `smartcv_user`
   - Region: **Singapore** (closest to Bangladesh)
   - Plan: **Free**
3. Click **Create Database**
4. Wait ~1 min, then copy the **Internal Database URL** (starts with `postgres://`)

### 2b. Create the Web Service (API)

1. **New +** → **Web Service**
2. Connect your GitHub repo
3. Settings:
   - Name: `smartcv-server`
   - Region: **Singapore**
   - Root Directory: `server`
   - Environment: **Node**
   - Build Command: `npm install && npx prisma generate && npx prisma migrate deploy`
   - Start Command: `npm start`
   - Plan: **Free**

4. Add Environment Variables (click **Advanced** → **Add Environment Variable**):

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | *(paste Internal DB URL from Step 2a)* |
| `JWT_SECRET` | *(click "Generate" for a random value)* |
| `ANTHROPIC_API_KEY` | `sk-ant-YOUR_KEY_HERE` |
| `CLIENT_URL` | *(leave blank for now — fill in after Step 3)* |

5. Click **Create Web Service**
6. Wait for build to finish (~3–5 min)
7. Copy your server URL, e.g. `https://smartcv-server.onrender.com`

---

## Step 3: Deploy the Frontend on Vercel

1. Go to https://vercel.com → **Add New Project**
2. Import your GitHub repo
3. Settings:
   - Framework Preset: **Vite**
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add Environment Variable:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://smartcv-server.onrender.com` |

5. Click **Deploy**
6. Copy your Vercel URL, e.g. `https://smartcv.vercel.app`

---

## Step 4: Connect Frontend URL to Backend

1. Go back to Render → your `smartcv-server` service
2. **Environment** tab → Edit `CLIENT_URL`
3. Set value: `https://smartcv.vercel.app` (your Vercel URL)
4. Click **Save** — the service will auto-redeploy

---

## Step 5: Verify Everything Works

Visit your Vercel URL → Register an account → Create a CV → Test AI Enhance.

### Health check:
```
https://smartcv-server.onrender.com/api/health
```
Should return: `{"status":"ok",...}`

---

## Important Notes

### Free Tier Limitations

| Service | Free Limit | Impact |
|---------|-----------|--------|
| Render Web Service | Spins down after 15 min inactivity | First request takes ~30 sec to wake up |
| Render PostgreSQL | 1 GB storage, 90 days (then deleted!) | Export data before day 85 |
| Vercel | 100 GB bandwidth/month | More than enough |
| Anthropic API | Pay per use (not free) | ~$0.01–0.05 per AI request |

### ⚠️ Render Free DB Expires in 90 Days
Render deletes free databases after 90 days. To avoid data loss:
- Set a calendar reminder at day 80
- Export: go to Render DB → **Backups** → download
- Or migrate to [Neon](https://neon.tech) (free, no expiry): create a free DB there, copy the connection string to `DATABASE_URL` in Render

### Keeping Backend Awake (Optional)
Free Render services sleep after 15 minutes. To prevent cold starts:
- Use https://uptimerobot.com (free) to ping `/api/health` every 10 minutes

---

## Alternative: Deploy Everything on Render (Single Platform)

Instead of Vercel, deploy the client as a Render **Static Site**:
- The `render.yaml` in this repo does this automatically
- Connect your GitHub repo → Render will read `render.yaml` and create all services
- Go to render.com → **New** → **Blueprint** → select your repo

---

## Local Development

```bash
# 1. Setup server
cd server
cp .env.example .env
# Edit .env: add your DATABASE_URL and ANTHROPIC_API_KEY
npm install
npx prisma migrate dev
npm run dev

# 2. Setup client (new terminal)
cd client
npm install
npm run dev
```

Visit http://localhost:5173
