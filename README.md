# SprintSampleProto

A sample proto to set up the Github.

> **Internal prototype** — not for production use.

---

## Quick Start

```bash
# 1. Clone the repo (or switch to the research branch)
git clone <repo-url>
cd 2026-02-12_SprintSampleProto

# 2. Copy environment variables
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## npm Scripts

| Command             | Description                                |
| ------------------- | ------------------------------------------ |
| `npm install`       | Install all dependencies                   |
| `npm run dev`       | Start Vite dev server with HMR             |
| `npm run build`     | Type-check and build for production        |
| `npm run preview`   | Serve the production build locally         |
| `npm run lint`      | Run ESLint                                 |

## Branch Sharing (Research Sessions)

Each research session or variant gets its own branch:

```bash
# Create a new research branch
git checkout -b research/<label>

# Make changes, commit
git add .
git commit -m "research(<label>): describe what changed"

# Push to remote
git push -u origin research/<label>
```

To review someone else's branch:

```bash
git fetch origin
git checkout research/<label>
npm install
npm run dev
```

## Environment Variables

See `.env.example` for all available variables. Copy it to `.env` and fill in values as needed. **Never commit `.env` — it is git-ignored.**

| Variable             | Purpose                     | Default   |
| -------------------- | --------------------------- | --------- |
| `VITE_APP_VERSION`   | Shown in build info section | `0.0.1`   |
| `VITE_API_BASE_URL`  | API endpoint base URL       | (none)    |
| `VITE_COMMIT_HASH`   | Git commit hash for builds  | `dev`     |

## Sandbox Handoff Checklist

Before handing off this repo to another engineer:

- [ ] **No secrets committed** — run `git log --all -p | grep -i "secret\|password\|api_key"` to verify
- [ ] **Env vars documented** — all variables listed in `.env.example` with placeholder values
- [ ] **Exact commands to run** — documented above; engineer should only need:
  ```bash
  git clone <repo-url>
  cd 2026-02-12_SprintSampleProto
  cp .env.example .env
  npm install
  npm run dev
  ```
- [ ] **Node version** — tested with Node 20+; specify in `.nvmrc` if needed
- [ ] **No build artifacts** — `dist/` and `node_modules/` are git-ignored
- [ ] **Research branch exists** — pushed to `research/<label>` for the session

## Project Structure

```
2026-02-12_SprintSampleProto/
├── public/              # Static assets
├── src/
│   ├── App.tsx          # Main app component (starter UI)
│   ├── App.css          # App styles
│   ├── index.css        # Global styles
│   ├── main.tsx         # Entry point
│   └── vite-env.d.ts    # Vite type declarations
├── docs/                # Documentation / research artifacts
├── .env.example         # Environment variable template
├── NOTES.md             # Study notes + test checklist
├── index.html           # HTML entry point
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Tech Stack

- [Vite](https://vite.dev/) 6.x
- [React](https://react.dev/) 19.x
- [TypeScript](https://www.typescriptlang.org/) 5.7
