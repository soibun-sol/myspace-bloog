# Keegan's MySpace-style blog

A small personal blog and profile page styled like a 2006 MySpace profile. React + Vite, plain JavaScript, no backend, no analytics, no external fonts or CDNs. It builds to a static site that is deployed on Render and works on phones.

## Run locally

```
npm install
npm run dev
```

Open the URL Vite prints. Use `npm run build` to make the production build in `dist/` and `npm run preview` to look at it.

## How to add a post

1. Create a file in `src/posts/`, for example `src/posts/my-new-post.md`. The filename (without `.md`) becomes the URL: `/blog/my-new-post`.
2. Start it with this frontmatter, then write in Markdown:

```
---
title: My new post
date: 2026-12-20
summary: One line about the post
---
Your post goes here.
```

3. `date` must be `YYYY-MM-DD`. Posts with a missing title or bad date are skipped (a warning shows in the browser console).
4. Commit and push to `main`. Render redeploys automatically.

Raw HTML in posts is not rendered, on purpose. Links to other sites open in a new tab.

## Change the profile photo

Replace `public/keegan.svg` with your own image, or add `public/keegan.jpg` and change `photo` in `src/data/profile.js` to `'/keegan.jpg'`. Everything else about the profile (details, interests, links, blurbs) is in the same file.

## Edit the Top 8 projects

Edit `src/data/projects.js`. Each entry has a slug, name, short abbreviation for the tile, summary, status, and description paragraphs. This repo is public, so do not put IP addresses, hostnames, domain names, usernames, or other internal network details in there.

## Deploy to Render

1. Push this repo to GitHub.
2. In Render choose New > Blueprint and connect the repo.
3. Render reads `render.yaml` and creates a static site named `keegan-myspace-blog`.
4. Every push to `main` redeploys.

`render.yaml` also sets the security headers (strict Content-Security-Policy, HSTS, no framing, and more) and rewrites all paths to `index.html` so deep links work.

## Security checks

- `npm audit` must report 0 vulnerabilities.
- `npm run lint` must pass.
- A GitHub Actions workflow (`.github/workflows/security.yml`) runs on every push and pull request to `main`: `npm ci`, `npm audit`, lint, build, and a gitleaks secret scan.
- No `dangerouslySetInnerHTML`, no inline styles or scripts, and no raw HTML in Markdown, so the CSP can stay strict.
- Never commit secrets. `.env*` files are git-ignored.
