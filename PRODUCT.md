# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS built with Node.js ESM (`scripts/build.mjs` using `marked` + `gray-matter`) and deployed to GitHub Pages at `bizzaretor.com` with `.nojekyll` (zero host build step).

## Users

- **Primary on `/resume/`:** Engineering hiring managers, staff/senior engineers, and technical founders evaluating Krishnanunni R's systems depth, ownership, and real-world craft — and exporting a clean PDF/print copy for interview panels.
- **Primary on `/` and `/blog/`:** Peers, developers, and friends exploring Krishnanunni's open-source builds, recipes, and writing.

## Product Purpose

- **Overall site (`bizzaretor.com`):** A personal home for Krishnanunni R's engineering work, open-source builds, and essays.
- **`/resume/` surface:** Give hiring managers and engineers immediate clarity on Krishnanunni's backend/systems depth, concrete production outcomes, and open-source craft — and provide an effortless, crisp PDF/print export in one click.

## Positioning

A senior software engineer who combines 7+ years of high-throughput backend and data-ingestion engineering (2.8M API calls/day DSL ingestion framework at Abnormal AI, audio pipelines at LevelAI, React/DRF & LLM vetting at Instawork, on-prem Zoho Creator) with obsessively lean open-source craft (a 0.7 MB zero-dependency Android launcher, a web-to-Skia widget engine, and a Rust-sandboxed coding-agent desktop workspace).

## Operating Context

- Typically opened on desktop laptops during technical hiring evaluation, between code reviews and architecture docs, as well as shared as a link on mobile.
- Must print/save cleanly to PDF directly from the browser (`window.print()` / `@media print`) without site navigation chrome or broken page splits.

## Capabilities and Constraints

- Static site served from repository root on `master` via GitHub Pages (`CNAME` = `bizzaretor.com`, `.nojekyll` enabled).
- All data sourced from `src/data/site.mjs` and Markdown posts in `content/posts/`; rebuilt via `npm run build` and verified via `npm run check`.
- Existing routes (`/`, `/projects/`, `/blog/`, `/blog/posts/<slug>.html`, `/cooking/`, `/resume/`, `/feed.xml`, `/sitemap.xml`) must remain intact.
- Use `krishnanunniradhakrishna@gmail.com` for resume/recruiter contact and `hello@bizzaretor.com` for general site contact. Do not publish private phone numbers in public HTML.
- No fabricated metrics, testimonials, client logos, or author photographs.

## Brand Commitments

- Name: Krishnanunni R (full name: Krishnanunni Radhakrishna). Handle and domain: `bizzaretor` / `bizzaretor.com`.
- Grounded, direct, concrete engineering voice — show verified systems, architectures, and numbers without hype or filler.

## Evidence on Hand

- Verified resume history (`Abnormal AI`, `LevelAI`, `Instawork`, `Zoho Corporation`), education (`College of Engineering, Trivandrum`, B.Tech CSE 2015–2019), and verified metrics (`2.8M API calls/day` at 99% success, `5 days to 1 day` integration build time across 20+ platforms and 60+ data points, `3%` system accuracy gain, `2,000+` business partners, `2×` worker retention, `60%` faster ops ticket handling, `20%` pricing lever adoption, `50,000+` users on Year in Rewind, `8%` package size reduction).
- Verified public open-source projects on `github.com/krishnanunnir`: Vulcan Launcher (0.7 MB APK, 0 permissions, 180+ stars), Alloy, Tandem, First Contrib (27+ stars), Remote Machine Monitor (55+ stars), Manre (500+ users), Ember TV, Kino, India Family Tree, BIFL India, Ezhuth.in, Cooking (`cooking.bizzaretor.com`).
- 14 published essays (2018–2021) plus 2 preserved draft routes in `content/posts/`.
- No author portrait photo on hand; do not invent or generate one.

## Product Principles

1. Proof over pitch: lead with concrete systems built, architectures shipped, and real numbers.
2. Effortless readability on screen and spotless fidelity in print/PDF.
3. Say only what is true today — zero invented claims, fake social proof, or filler copy.
4. Keep the static delivery fast, accessible, and self-contained on GitHub Pages.
