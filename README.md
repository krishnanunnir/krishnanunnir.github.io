# bizzaretor.com

Personal website, project showcase, writing archive, and print-ready resume for **Krishnanunni R** — served as pure static HTML/CSS/JS on GitHub Pages (`bizzaretor.com`), with Jekyll explicitly disabled via `.nojekyll`.

## Structure

- `src/data/site.mjs` — Single source of truth for profile metadata, projects, career timeline, skills, and resume entries.
- `src/templates/` — Modular HTML templates (`home`, `resume`, `projects`, `blog`, `pages`, `layout`).
- `src/styles/main.css` — Editorial light/dark design system and bespoke `@media print` PDF stylesheet for `/resume/`.
- `src/scripts/site.js` — Progressive enhancements (theme toggle, clipboard copy, project/blog filtering, reading progress bar, code copy).
- `content/posts/` — Markdown essays with YAML frontmatter.
- `scripts/build.mjs` — Builds all static HTML, `feed.xml`, `sitemap.xml`, `robots.txt`, and `assets/` at repo root.
- `scripts/dev.mjs` — Local preview server on `http://localhost:4321` with live rebuild on file changes.
- `scripts/check.mjs` — Verifies internal links, assets, GitHub Pages plumbing, and zero Jekyll remnants.

## Commands

```bash
npm install      # install build dependencies (marked, gray-matter)
npm run build    # rebuild static site to repo root
npm run dev      # watch + serve at http://localhost:4321
npm run check    # verify pages, assets, and internal links
```

## Updating Content

- **Resume, bio, or projects:** Edit `src/data/site.mjs`, then run `npm run build`.
- **New blog post:** Add `content/posts/YYYY-MM-DD-slug.md` with `title`, `description`, and optional `tags`, then run `npm run build`.
