# Sumit Kumar - Portfolio 👨‍💻

[![Deploy Portfolio](https://github.com/krsumit193-crypto/krsumit193-crypto.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/krsumit193-crypto/krsumit193-crypto.github.io/actions/workflows/deploy.yml)

**Live:** https://krsumit193-crypto.github.io

A React + Vite portfolio that reads profile and repository data from the **public GitHub API** at runtime. A committed snapshot in `src/data/profile.json` is used when GitHub rate-limits the browser or the network is unavailable.

## What is inside

- Hero with real GitHub name, bio, avatar, location and member-since year
- Stat cards: public repos, followers, stars across repos, languages used
- Skills derived from repository languages and descriptions
- Searchable / filterable project grid with language chips, fork toggle and sorting
- Responsive dark UI, plain CSS, no UI framework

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
