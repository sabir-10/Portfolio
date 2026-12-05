# Afnan Sabir Mohammed — Portfolio

A single-page portfolio with a networking theme, built with React, Vite and Tailwind CSS v4.

**Live site:** https://sabir-10.github.io/Portfolio/

## Features

- Animated network topology in the hero (nodes, links and moving packets)
- Day/night mode that remembers the visitor's choice
- Sticky navbar with active-section highlighting and a mobile menu
- Experience timeline styled as a `traceroute`
- Certification badges, education and honors

## Project structure

```
.
├── .github/workflows/deploy.yml   # builds and deploys to GitHub Pages on every push to main
├── index.html                     # page shell + theme bootstrap script
├── public/
│   ├── favicon.svg
│   └── badges/                    # certification badge images
├── src/
│   ├── App.jsx                    # all page content and sections (edit the `profile` object to update text)
│   ├── NetworkCanvas.jsx          # animated network background
│   ├── index.css                  # Tailwind import + day/night colour tokens
│   └── main.jsx                   # React entry point
├── vite.config.js                 # base: "./" so it works on GitHub Pages
└── package.json
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview    # serves the built site from dist/
```

## Updating content

Everything shown on the site lives in the `profile` object at the top of `src/App.jsx`:
experience, skills, certifications, education, honors and contact links.
Edit it, commit, and push — the site redeploys automatically.

## Deploying

Deployment runs through GitHub Actions (`.github/workflows/deploy.yml`).
One-time setup: in the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
After that, every push to `main` builds and publishes the site.
