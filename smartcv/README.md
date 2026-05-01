# SmartCV AI — Complete CV Builder Platform for Bangladesh

A full-stack, production-ready CV builder with AI enhancement, ATS optimization, PDF export, and cover letter generation. Built specifically for Bangladesh job seekers.

---

## 🚀 DEPLOY IN 15 MINUTES — STEP BY STEP

### Prerequisites
- GitHub account (free)
- Render account (free) — signup at render.com
- Anthropic API key — get from console.anthropic.com

---

### STEP 1: Push to GitHub

```bash
# In your terminal:
cd smartcv
git init
git add .
git commit -m "Initial commit — SmartCV Platform"

# Create a new repo on github.com called "smartcv"
# Then:
git remote add origin https://github.com/YOUR_USERNAME/smartcv.git
git branch -M main
git push -u origin main
```

---

### STEP 2: Deploy on Render

1. Go to **dashboard.render.com**
2. Click **"New"** → **"Blueprint"**
3. Connect your GitHub repo (select "smartcv")
4. Render will auto-detect `render.yaml` and create 3 services:
   - `smartcv-db` (PostgreSQL database)
   - `smartcv-server` (Node.js API)
   - `smartcv-client` (React frontend)
5. Click **"Apply"**

---

### STEP 3: Set Environment Variables

After deployment, go to **smartcv-server** service → **Environment** → Add:

| Variable | Value |
|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-your-key-here` |
| `CLIENT_URL` | `https://smartcv-client.onrender.com` (your client URL) |

---

### STEP 4: Run Database Migration

In Render dashboard → smartcv-server → **Shell**:
```bash
npx prisma migrate deploy
```

Or from your local machine (with DATABASE_URL from Render):
```bash
cd server
DATABASE_URL="your_render_db_url" npx prisma migrate deploy
```

---

### STEP 5: Done! 🎉

Your app is live at: `https://smartcv-client.onrender.com`

---

## 🏃 LOCAL DEVELOPMENT

```bash
# 1. Install all dependencies
npm run install:all

# 2. Set up environment
cp server/.env.example server/.env
# Edit server/.env with your values:
# - DATABASE_URL (local PostgreSQL or get from Render)
# - JWT_SECRET (any random string)
# - ANTHROPIC_API_KEY (from console.anthropic.com)
# - CLIENT_URL=http://localhost:5173

# 3. Push DB schema
npm run db:push

# 4. Start dev servers (both frontend + backend)
npm run dev

# Frontend: http://localhost:5173
# Backend:  http://localhost:3001
```

---

## 🏗️ PROJECT STRUCTURE

```
smartcv/
├── server/                  # Node.js + Express backend
│   ├── src/
│   │   ├── index.js         # Main server entry point
│   │   ├── db.js            # Prisma client singleton
│   │   ├── middleware/
│   │   │   └── auth.js      # JWT middleware
│   │   └── routes/
│   │       ├── auth.js      # Register, login, /me
│   │       ├── resume.js    # Full CRUD + duplicate
│   │       └── ai.js        # Claude AI integration
│   └── prisma/
│       └── schema.prisma    # Database schema
│
├── client/                  # React + Vite frontend
│   └── src/
│       ├── App.jsx          # Routes
│       ├── components/
│       │   ├── cv/
│       │   │   ├── Templates.jsx   # Classic, Modern, Minimal
│       │   │   ├── CVPreview.jsx   # Live A4 preview
│       │   │   └── ScoreWidget.jsx # AI resume scoring
│       │   ├── forms/
│       │   │   └── FormSections.jsx # All form sections
│       │   └── layout/
│       │       └── Navbar.jsx
│       ├── hooks/
│       │   ├── useAuth.jsx  # Auth context
│       │   └── useResume.jsx # Resume state
│       ├── pages/
│       │   ├── Landing.jsx  # Homepage
│       │   ├── Auth.jsx     # Login + Register
│       │   ├── Dashboard.jsx
│       │   ├── Builder.jsx  # Main CV builder
│       │   └── CoverLetter.jsx
│       └── utils/
│           ├── api.js       # Axios instance
│           └── pdf.js       # PDF export
│
└── render.yaml              # One-click Render deployment
```

---

## ✨ FEATURES

- ✅ User accounts (register/login with JWT)
- ✅ Create, edit, duplicate, delete multiple CVs
- ✅ 3 ATS-friendly templates (Classic, Modern, Minimal)
- ✅ Live A4 preview while typing
- ✅ AI Enhancement via Claude (summary, bullets, projects)
- ✅ AI Resume Scoring (ATS, keywords, completeness)
- ✅ AI Cover Letter Generator
- ✅ AI Skill Suggestions
- ✅ AI Bullet Point Improver
- ✅ One-click PDF download
- ✅ Bangladesh job board links (Bdjobs, LinkedIn, Chakri)
- ✅ Auto-save to database
- ✅ Template + accent color customization
- ✅ Rate limiting on AI endpoints

---

## 🔑 API ENDPOINTS

### Auth
- `POST /api/auth/register` — Create account
- `POST /api/auth/login` — Login
- `GET  /api/auth/me` — Get current user

### Resumes
- `GET    /api/resumes` — List all (auth required)
- `GET    /api/resumes/:id` — Get one
- `POST   /api/resumes` — Create
- `PUT    /api/resumes/:id` — Update
- `DELETE /api/resumes/:id` — Delete
- `POST   /api/resumes/:id/duplicate` — Duplicate

### AI (rate limited: 20 req/hour)
- `POST /api/ai/enhance` — Full CV enhancement
- `POST /api/ai/score` — ATS scoring
- `POST /api/ai/cover-letter` — Cover letter generation
- `POST /api/ai/improve-bullet` — Single bullet improver
- `POST /api/ai/suggest-skills` — Skill suggestions

---

## 📈 FUTURE PHASES

- [ ] Bangla language support
- [ ] LinkedIn profile import
- [ ] Job description keyword matching
- [ ] Interview prep guide
- [ ] Premium subscription (Stripe)
- [ ] Mobile app (React Native)
- [ ] HR dashboard for companies

---

Built with ♥ for Bangladesh 🇧🇩
