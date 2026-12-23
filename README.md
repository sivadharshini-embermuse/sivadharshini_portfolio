# Follow the Request — Full-Stack 3D Portfolio

A cinematic, single-journey 3D personal portfolio built with **React + Vite + TypeScript + React Three Fiber + GSAP + Lenis + Tailwind CSS** (`/client`) and **Node.js + Express + TypeScript + Nodemailer** (`/server`).

No Next.js, no centered-avatar hero, no skill progress bars, and no plain card grid.

---

## 1. Edit Your Content (Zero Code Changes Required)

All portfolio content uses explicit placeholders. Update these four JSON files in `/server/data/`:

- `server/data/profile.json` — name, role, tagline, location, availability, email, socials, intro panels, recruiter summary
- `server/data/skills.json` — skill endpoints (`/api/skills/:name`), tools, and `usedIn` project references
- `server/data/projects.json` — 3–4 project case studies, live/GitHub links, and `architecture` diagram nodes/edges
- `server/data/experience.json` — experience and education database records

Then:
- Replace `client/public/resume.pdf` with your real PDF resume.
- Optionally update `client/src/data/fallback.ts` so even first-time offline visitors see your real info before the API wakes up.
- Update SEO meta tags & JSON-LD in `client/index.html`.

---

## 2. Run Locally

### Backend (`/server`)
```bash
cd server
cp .env.example .env   # fill in SMTP values when ready (leave blank for dry-run logging)
npm install
npm run dev            # http://localhost:4000
```

### Frontend (`/client`)
```bash
cd client
cp .env.example .env   # leave VITE_API_BASE_URL empty locally to use Vite's /api proxy
npm install
npm run dev            # http://localhost:5173
```

---

## 3. API Endpoints

| Method | Path | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check for Render |
| `GET` | `/api/profile` | Profile data & intro panels |
| `GET` | `/api/skills` | All skill endpoints |
| `GET` | `/api/skills/:name` | Single skill detail + where it was used |
| `GET` | `/api/projects` | Project case studies & architecture graphs |
| `GET` | `/api/experience` | Experience & education records |
| `POST` | `/api/contact` | Validated, rate-limited Nodemailer email endpoint |

---

## 4. Deploy Backend on Render (`/server`)

1. Push this repository to GitHub.
2. In **Render**, create a new **Web Service** connected to your repo.
3. Configure:
   - **Root Directory:** `server`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Add **Environment Variables** in Render:
   - `NODE_ENV=production`
   - `PORT=4000` (Render may override `PORT` automatically — the server reads `process.env.PORT`)
   - `CLIENT_ORIGIN=https://your-vercel-app.vercel.app` (comma-separated if adding custom domain)
   - `SMTP_HOST=smtp.gmail.com` (or Resend / Brevo / Postmark SMTP)
   - `SMTP_PORT=465`
   - `SMTP_SECURE=true`
   - `SMTP_USER=your-email@gmail.com`
   - `SMTP_PASS=your-16-char-app-password`
   - `CONTACT_TO_EMAIL=your-email@gmail.com`
   - `CONTACT_FROM_EMAIL="Portfolio Contact <your-email@gmail.com>"`
5. Deploy and copy your backend URL (e.g. `https://follow-the-request-api.onrender.com`).
6. Test `https://your-api.onrender.com/api/health` — it should return `{ "status": 200, "ok": true }`.

> **Tip for free-tier cold starts:** The client caches every API response in `localStorage` and falls back cleanly after 4.5s if Render is waking up, marking the HUD badge `CACHE` instead of breaking the page.

---

## 5. Deploy Frontend on Vercel (`/client`)

1. In **Vercel**, import the same GitHub repository.
2. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add **Environment Variable**:
   - `VITE_API_BASE_URL=https://your-api.onrender.com` *(no trailing slash)*
4. Deploy.
5. Copy your live Vercel URL and add it to `CLIENT_ORIGIN` in Render (redeploy/restart Render so CORS picks it up).
6. Add `client/vercel.json` if you later add client-side routes (not required for the single-page journey).

---

## 6. Signature Features

- **Live Telemetry HUD:** Current layer, real HTTP status code, actual latency in `ms`, and `CACHE` / `OFFLINE` fallback state.
- **Hidden Terminal (`~` or `` ` ``):** Commands: `help`, `projects`, `hire`, `clear`, `exit`.
- **Recruiter Mode:** Clean one-page summary with `/resume.pdf` download; pauses the 3D loop while active.
- **Optional Sound:** Synthesized Web Audio cues — **off by default**.
- **Accessibility & Resilience:** Keyboard navigable, visible focus states, `prefers-reduced-motion` support, dedicated lighter mobile path, WebGL error boundary & context-lost fallback.
