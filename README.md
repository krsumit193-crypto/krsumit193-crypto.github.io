# Sumit Kumar - Portfolio 👨‍💻

[![Deploy Portfolio](https://github.com/krsumit193-crypto/krsumit193-crypto.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/krsumit193-crypto/krsumit193-crypto.github.io/actions/workflows/deploy.yml)

**Live:** https://krsumit193-crypto.github.io

A React + Vite portfolio that reads profile and repository data from the **public GitHub API** at runtime. A committed snapshot in `src/data/profile.json` is used when GitHub rate-limits the browser or the network is unavailable.

## What is inside

- **Cinematic hero**: animated aurora, grid, cursor glow, light sweep, staggered entry, shimmer title, rotating role line and floating terminal card
- **Scroll progress**: slim animated progress bar at the top of the viewport
- **About + languages**: real GitHub bio and avatar, plus language chips derived from live repositories — no repo/follower/star counters
- **Featured case studies**: BugTrace, Dev Roadmaps and the Terminal ASCII Card with problem → approach → outcome, metrics and stack chips
- **Also shipped** strip for WayHome and VEYRA
- **Capabilities** cards and a **journey timeline** built from the actual repository history
- **Repository archive**: live GitHub data with search, language chips, fork toggle and sorting
- **Contact CTA** with one-click copy of the GitHub handle
- Plain CSS with staggered reveals, feature scan-lines, pulsing contact halo and full `prefers-reduced-motion` support; no UI framework

Curated stories live in `src/data/story.js`. GitHub profile and repo data still come from the public API at runtime, with `src/data/profile.json` as the cached fallback.

## Local development

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # dist/
npm run preview
```

Node **20.19+** is required by Vite 8.

## Data flow

```
GitHub public REST API  ──▶  React state  ──▶  UI
        │ (403 / offline)
        ▼
src/data/profile.json  ────  cached fallback
```

Endpoints used:

- `GET https://api.github.com/users/krsumit193-crypto`
- `GET https://api.github.com/users/krsumit193-crypto/repos?per_page=100&sort=updated&type=owner`

No GitHub token is bundled in the frontend. The snapshot is refreshed with a small script that uses `gh api` locally:

```powershell
$gh = 'C:\Users\krsum\oss-contrib\gh.ps1'
$profile = (& $gh api user --jq '{login,name,bio,location,blog,twitter_username,public_repos,followers,created_at,avatar_url,html_url}')
$repos = (& $gh api 'users/krsumit193-crypto/repos?per_page=100&sort=updated&type=owner' --jq '[.[] | {name,description,language,stargazers_count,forks_count,html_url,fork,updated_at,homepage}]')
# write { fetchedAt, profile, repos } to src/data/profile.json as UTF-8 without BOM
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`:

1. `npm ci` + `npm run build`
2. upload `dist/` as a Pages artifact
3. deploy via `actions/deploy-pages@v5`

Pages is configured with **GitHub Actions** as the source. The site is served at the repo root because this is a user site (`krsumit193-crypto.github.io`).
