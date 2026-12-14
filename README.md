# Adit Prasad — Developer Portfolio

Personal developer portfolio for **Adit Prasad** (B.Tech CSE, VIT Bhopal University), built with a **React JS** (`.jsx`/`.js`), HTML5, Tailwind CSS frontend and a **Python (FastAPI + Pydantic)** backend API.

## Project Structure

```text
Portfolio/
├── backend/
│   ├── __init__.py
│   ├── main.py                    # FastAPI server (/api/* endpoints + optional dist/ SPA serving)
│   ├── schemas.py                 # Pydantic v2 response models
│   ├── requirements.txt           # FastAPI, Uvicorn, Pydantic, Pytest, HTTPX
│   ├── data/
│   │   ├── __init__.py
│   │   └── portfolio_data.py      # Verified portfolio data served by FastAPI
│   └── tests/
│       ├── __init__.py
│       └── test_api.py            # Pytest suite for backend API routes
├── public/
│   ├── Adit_Prasad_Resume.pdf     # Verified resume PDF served by Download Resume CTAs
│   ├── favicon.svg                # Custom AP monogram favicon
│   └── images/nova/               # Verified N.O.V.A v2.0 desktop screenshots
├── src/
│   ├── components/
│   │   ├── About/About.jsx                 # Engineering background, principles, education & coursework
│   │   ├── Achievements/Achievements.jsx   # Numbered hackathon placements, outcomes & leadership
│   │   ├── Contact/Contact.jsx             # Direct email, copy-to-clipboard, profiles & resume
│   │   ├── Exploring/Exploring.jsx         # Ongoing technical exploration areas
│   │   ├── Footer/Footer.jsx               # Monogram, metadata & social links
│   │   ├── Hero/
│   │   │   ├── Hero.jsx                    # Recruiter positioning, light/dark toggle & CTAs
│   │   │   ├── SystemPipelineExplorer.jsx  # Interactive N.O.V.A runtime pipeline explorer
│   │   │   └── SystemArchitectureBand.jsx  # Core capability telemetry band
│   │   ├── Navbar/Navbar.jsx               # Frosted sticky navigation bar with scroll-spy & theme switch
│   │   ├── Projects/
│   │   │   ├── Projects.jsx                # N.O.V.A product showcase & project grid
│   │   │   ├── ProjectVisualPreview.jsx    # Interactive desktop screenshots & architecture previews
│   │   │   └── ProjectModal.jsx            # 8-part technical case study modal
│   │   ├── Skills/                         # Modular stack explorer & verified project evidence
│   │   │   ├── Skills.jsx
│   │   │   ├── SkillsCategoryTabs.jsx
│   │   │   ├── SkillGroupCard.jsx
│   │   │   ├── SkillEvidencePanel.jsx
│   │   │   ├── SkillDomainIcon.jsx
│   │   │   └── skillsConfig.js
│   │   └── ui/                             # Reusable JSX UI primitives (Monogram, BrandIcons, SectionHeading, TechBadge)
│   ├── data/
│   │   ├── achievements.js        # Hackathons & leadership data
│   │   ├── profile.js             # Personal positioning, education, links & architecture layers
│   │   ├── projects.js            # Structured project & case study metadata
│   │   └── skills.js              # Categorized skill groups with verified evidence
│   ├── hooks/
│   │   ├── useScrolled.js         # Passive scroll listener for sticky navbar state
│   │   └── useTheme.js            # Persistent Light / Dark mode hook
│   ├── lib/
│   │   └── utils.js               # Class-name utility
│   ├── services/
│   │   └── api.js                 # Optional Python FastAPI /api/portfolio client
│   ├── styles/
│   │   └── theme.css              # Tailwind CSS v4 setup & Light/Dark surface design tokens
│   ├── App.jsx                    # Root page layout
│   └── main.jsx                   # React JS entry point
├── .env.example                   # Optional API hydration environment config
├── .gitignore
├── .oxlintrc.json                 # Oxlint config for React JS
├── index.html                     # SEO metadata, Open Graph tags, Google Fonts, pre-paint theme init & JSON-LD
├── package.json
└── vite.config.js                 # Vite config with /api proxy to FastAPI
```

## Installation

Prerequisites: **Node.js 20+**, **npm**, and **Python 3.11+**.

```bash
# 1. Install frontend dependencies
npm install

# 2. (Optional) Create & activate a Python virtual environment, then install backend dependencies
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux:        source .venv/bin/activate
pip install -r backend/requirements.txt
```

## Development Commands

### Frontend only (Static Mode)

```bash
# Start local Vite development server (http://localhost:5173)
npm run dev

# Run linter (oxlint)
npm run lint
```

### Full Stack (React JS + Python FastAPI)

1. Start the Python FastAPI backend (Terminal 1):

```bash
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

2. Optionally copy `.env.example` to `.env.local` so the React frontend hydrates live from `/api/portfolio` (via Vite's dev proxy in `vite.config.js`), then start Vite (Terminal 2):

```bash
npm run dev
```

3. Run Python backend tests:

```bash
python -m pytest backend/tests/test_api.py -v
```

### Backend API Endpoints

- `GET /api/health` — Backend health check
- `GET /api/portfolio` — Complete structured portfolio payload (`profile`, `exploring_topics`, `skill_groups`, `featured_projects`, `achievements`)
- `GET /api/projects` — All featured projects and 8-part case study metadata
- `GET /api/projects/{project_id}` — Single project case study (`01`–`05`)
- `GET /api/skills?category=...&applied_only=true` — Categorized skill groups with filtering
- `GET /api/achievements` — Hackathon placements and leadership items
- `GET /api/resume` — Serves `/public/Adit_Prasad_Resume.pdf`

Interactive OpenAPI documentation is available at `http://127.0.0.1:8000/docs` while Uvicorn is running.

## Production Build

```bash
# Build optimized production assets into dist/
npm run build

# Option A: Preview static frontend build with Vite
npm run preview

# Option B: Serve both FastAPI /api/* and built dist/ SPA on port 8000
uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

## Pushing to GitHub

```bash
git add .
git commit -m "Build React JS portfolio with Python FastAPI backend"
git remote add origin https://github.com/IronMan-47/Portfolio.git
git branch -M main
git push -u origin main
```

## Deployment

### Option 1: Vercel (Frontend Static or Full Stack)

1. Push this directory to a GitHub repository.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the detected Vite defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Static deployments work out of the box using bundled JS data (`src/data/*`). If hosting the Python FastAPI backend separately, set `VITE_USE_API=true` and `VITE_API_URL=https://<your-backend-host>`.

### Option 2: GitHub Pages

1. If deploying to `https://<username>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.js` and update root asset paths if needed.
2. Build with `npm run build` and publish `dist/` via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`).
