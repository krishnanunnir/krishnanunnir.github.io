#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Required GitHub Pages & static plumbing
assert(fs.existsSync(path.join(ROOT, ".nojekyll")), "Missing .nojekyll");
assert(fs.existsSync(path.join(ROOT, "CNAME")), "Missing CNAME");
if (fs.existsSync(path.join(ROOT, "CNAME"))) {
  const cname = fs.readFileSync(path.join(ROOT, "CNAME"), "utf8").trim();
  assert(cname === "bizzaretor.com", `Unexpected CNAME: ${cname}`);
}
assert(fs.existsSync(path.join(ROOT, "feed.xml")), "Missing feed.xml");
assert(fs.existsSync(path.join(ROOT, "sitemap.xml")), "Missing sitemap.xml");
assert(fs.existsSync(path.join(ROOT, "robots.txt")), "Missing robots.txt");
assert(fs.existsSync(path.join(ROOT, "favicon.svg")), "Missing favicon.svg");
assert(fs.existsSync(path.join(ROOT, "assets", "og-default.png")), "Missing assets/og-default.png");
assert(fs.existsSync(path.join(ROOT, "assets", "og-resume.png")), "Missing assets/og-resume.png");
assert(!fs.existsSync(path.join(ROOT, "cooking", "index.html")), "Retired cooking/index.html should not exist");

// 2. Ensure zero Jekyll remnants
for (const forbidden of [
  "_config.yml",
  "_layouts",
  "_posts",
  "Gemfile",
  "convert.py",
  "requirements.txt",
  "images/jekyll-logo.png",
  "images/jekyll-now-theme-screenshot.jpg",
]) {
  assert(!fs.existsSync(path.join(ROOT, forbidden)), `Legacy/Jekyll artifact still present: ${forbidden}`);
}

// 3. Collect all generated HTML files
const htmlFiles = [];
function walk(rel = "") {
  const full = path.join(ROOT, rel);
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if ([".git", "node_modules", "src", "scripts", "content"].includes(entry.name)) continue;
    const next = rel ? path.join(rel, entry.name) : entry.name;
    if (entry.isDirectory()) walk(next);
    else if (entry.name.endsWith(".html")) htmlFiles.push(next);
  }
}
walk();

for (const reqPage of ["index.html", "resume/index.html", "projects/index.html", "blog/index.html", "404.html"]) {
  assert(htmlFiles.includes(reqPage), `Missing required page: ${reqPage}`);
}

// 4. Verify internal links & assets across all HTML files
const attrRegex = /(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g;
for (const rel of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  assert(html.includes("<title>") && html.includes("<main"), `Malformed HTML in ${rel}`);
  let m;
  while ((m = attrRegex.exec(html)) !== null) {
    const targetPath = m[1];
    if (targetPath === "/") continue;
    const clean = targetPath.replace(/^\//, "");
    const direct = path.join(ROOT, clean);
    const asIndex = path.join(ROOT, clean, "index.html");
    const exists =
      (fs.existsSync(direct) && fs.statSync(direct).isFile()) ||
      (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile());
    assert(exists, `Broken internal reference "${targetPath}" in ${rel}`);
  }
}

// 5. Ensure no private phone number leaked into public HTML
for (const rel of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  assert(!html.includes("82811"), `Phone number should not be exposed in public HTML: ${rel}`);
  assert(html.includes('property="og:image"'), `Missing og:image in ${rel}`);
  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  for (const tag of imgTags) {
    assert(/\balt=/.test(tag), `Image missing alt attribute in ${rel}: ${tag}`);
  }
}

// 6. Sitemap hygiene
const sitemapXml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
assert(!sitemapXml.includes("/cooking/"), "Retired /cooking/ route must not appear in sitemap.xml");
assert(!sitemapXml.includes("reddit-compilation-maker.html"), "Draft route must not appear in sitemap.xml");
assert(!sitemapXml.includes("using-opensource-to-learn-to-sell.html"), "Draft route must not appear in sitemap.xml");

if (errors.length) {
  console.error("Site check FAILED:");
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`Site check PASSED across ${htmlFiles.length} HTML pages.`);
