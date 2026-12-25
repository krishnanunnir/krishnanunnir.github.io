#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";
import { site } from "../src/data/site.mjs";
import { esc, personEntity, renderLayout } from "../src/templates/layout.mjs";
import { renderHome } from "../src/templates/home.mjs";
import { renderResumePage } from "../src/templates/resume.mjs";
import { renderProjects } from "../src/templates/projects.mjs";
import { renderBlogIndex, renderPost } from "../src/templates/blog.mjs";
import { renderNotFound } from "../src/templates/pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const POSTS_DIR = path.join(ROOT, "content", "posts");

marked.setOptions({
  gfm: true,
  breaks: false,
});

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function writeFile(relPath, content) {
  const target = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
}

function copyDir(srcRel, destRel) {
  const src = path.join(ROOT, srcRel);
  const dest = path.join(ROOT, destRel);
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(path.join(srcRel, entry.name), path.join(destRel, entry.name));
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function parseDateParts(filename, frontmatterDate) {
  if (frontmatterDate instanceof Date && !Number.isNaN(frontmatterDate.getTime())) {
    return {
      year: frontmatterDate.getUTCFullYear(),
      month: frontmatterDate.getUTCMonth() + 1,
      day: frontmatterDate.getUTCDate(),
    };
  }
  const source = typeof frontmatterDate === "string" && frontmatterDate.trim() ? frontmatterDate.trim() : filename;
  const match = source.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!match) {
    throw new Error(`Could not determine date for ${filename}`);
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

function slugFromFilename(filename) {
  const base = filename.replace(/\.md$/i, "");
  const match = base.match(/^\d{4}-\d{1,2}-\d{1,2}-(.+)$/);
  return match ? match[1] : base;
}

function normalizeTags(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map((t) => String(t).trim()).filter(Boolean);
  return String(raw)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function loadPosts() {
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  const posts = files.map((filename) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf8");
    const parsed = matter(raw);
    const data = parsed.data || {};
    const content = parsed.content.trim();
    const { year, month, day } = parseDateParts(filename, data.date);
    const isoDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const utcDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
    const slug = data.slug ? String(data.slug).trim() : slugFromFilename(filename);

    let html = marked.parse(content);
    html = html
      .replaceAll('src="../images/', 'src="/images/')
      .replaceAll("src='../images/", "src='/images/")
      .replaceAll('href="ezhuth.in"', 'href="https://ezhuth.in"');

    const words = content.split(/\s+/).filter(Boolean).length;
    const isDraft = Boolean(data.draft);

    return {
      filename,
      slug,
      title: String(data.title || slug.replaceAll("-", " ")).trim(),
      description: String(data.description || "").trim(),
      tags: normalizeTags(data.tags || data.tag),
      draft: isDraft,
      year,
      isoDate,
      utcDate,
      shortDate: `${MONTHS_SHORT[month - 1]} ${year}`,
      monthDay: `${MONTHS_SHORT[month - 1]} ${day}`,
      longDate: `${MONTHS_LONG[month - 1]} ${day}, ${year}`,
      minutes: Math.max(1, Math.round(words / 200)),
      html,
    };
  });

  posts.sort((a, b) => b.utcDate.getTime() - a.utcDate.getTime());
  return posts;
}

function buildFeed(posts) {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${site.url}/blog/posts/${esc(p.slug)}.html</link>
      <guid isPermaLink="true">${site.url}/blog/posts/${esc(p.slug)}.html</guid>
      <pubDate>${p.utcDate.toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)}</title>
    <link>${site.url}/</link>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(site.description)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function gitLastMod(paths, fallback) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : fallback;
  } catch {
    return fallback;
  }
}

function buildSitemap(publishedPosts) {
  const today = new Date().toISOString().slice(0, 10);
  const latestPostDate = publishedPosts[0]?.isoDate || today;
  const staticUrls = [
    { loc: `${site.url}/`, lastmod: gitLastMod(["src/templates/home.mjs", "src/data/site.mjs"], today) },
    { loc: `${site.url}/projects/`, lastmod: gitLastMod(["src/templates/projects.mjs", "src/data/site.mjs"], today) },
    {
      loc: `${site.url}/blog/`,
      lastmod: gitLastMod(["src/templates/blog.mjs", "content/posts"], latestPostDate),
    },
    { loc: `${site.url}/resume/`, lastmod: gitLastMod(["src/templates/resume.mjs", "src/data/site.mjs"], today) },
  ];

  const postUrls = publishedPosts.map((p) => ({
    loc: `${site.url}/blog/posts/${p.slug}.html`,
    lastmod: p.isoDate,
  }));

  const entries = [...staticUrls, ...postUrls]
    .map(
      (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${esc(u.lastmod)}</lastmod>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function build() {
  const start = Date.now();
  const allPosts = loadPosts();
  const publishedPosts = allPosts.filter((p) => !p.draft);

  // Copy static assets cleanly
  fs.mkdirSync(path.join(ROOT, "assets"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "src", "styles", "main.css"), path.join(ROOT, "assets", "main.css"));
  fs.copyFileSync(path.join(ROOT, "src", "styles", "resume.css"), path.join(ROOT, "assets", "resume.css"));
  fs.copyFileSync(path.join(ROOT, "src", "scripts", "site.js"), path.join(ROOT, "assets", "site.js"));
  fs.copyFileSync(path.join(ROOT, "src", "assets", "favicon.svg"), path.join(ROOT, "favicon.svg"));
  fs.copyFileSync(path.join(ROOT, "src", "assets", "og-default.png"), path.join(ROOT, "assets", "og-default.png"));
  fs.copyFileSync(path.join(ROOT, "src", "assets", "og-resume.png"), path.join(ROOT, "assets", "og-resume.png"));
  copyDir("src/assets/fonts", "assets/fonts");

  // Remove retired /cooking/ route directory if present
  fs.rmSync(path.join(ROOT, "cooking"), { recursive: true, force: true });

  // Disable Jekyll explicitly on GitHub Pages and keep CNAME intact
  writeFile(".nojekyll", "");
  writeFile("CNAME", `${site.domain}\n`);

  // Core pages
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      personEntity(),
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };

  writeFile(
    "index.html",
    renderLayout({
      title: site.name,
      description: site.description,
      path: "/",
      activeNav: "home",
      jsonLd: homeJsonLd,
      body: renderHome({ posts: publishedPosts }),
    })
  );

  writeFile("resume/index.html", renderResumePage());

  writeFile(
    "projects/index.html",
    renderLayout({
      title: "Projects",
      description:
        "Open-source apps, developer tools, Android launchers, and web platforms built by Krishnanunni R.",
      path: "/projects/",
      activeNav: "projects",
      body: renderProjects(),
    })
  );

  writeFile(
    "blog/index.html",
    renderLayout({
      title: "Writing",
      description: "Essays and field notes on building software, open source, and engineering careers.",
      path: "/blog/",
      activeNav: "blog",
      body: renderBlogIndex({ posts: publishedPosts }),
    })
  );

  // Clean and regenerate blog posts (preserving all legacy slugs)
  fs.rmSync(path.join(ROOT, "blog", "posts"), { recursive: true, force: true });
  for (const post of allPosts) {
    const pubIndex = publishedPosts.findIndex((p) => p.slug === post.slug);
    const newer = pubIndex > 0 ? publishedPosts[pubIndex - 1] : null;
    const older = pubIndex >= 0 && pubIndex + 1 < publishedPosts.length ? publishedPosts[pubIndex + 1] : null;
    const postPath = `/blog/posts/${post.slug}.html`;
    const postUrl = `${site.url}${postPath}`;
    const postJsonLd = post.draft
      ? null
      : {
          "@context": "https://schema.org",
          "@graph": [
            personEntity(),
            {
              "@type": "BlogPosting",
              "@id": `${postUrl}#article`,
              headline: post.title,
              description: post.description || site.description,
              datePublished: post.isoDate,
              url: postUrl,
              image: `${site.url}/assets/og-default.png`,
              author: { "@id": `${site.url}/#person` },
              publisher: { "@id": `${site.url}/#person` },
              mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Writing", item: `${site.url}/blog/` },
                { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
              ],
            },
          ],
        };
    writeFile(
      `blog/posts/${post.slug}.html`,
      renderLayout({
        title: post.title,
        description: post.description || site.description,
        path: postPath,
        activeNav: "blog",
        readingProgress: true,
        ogType: "article",
        publishedTime: post.isoDate,
        robots: post.draft ? "noindex, follow" : "max-image-preview:large",
        jsonLd: postJsonLd,
        body: renderPost({ post, newer, older }),
      })
    );
  }

  writeFile(
    "404.html",
    renderLayout({
      title: "Page Not Found",
      description: "This page could not be found.",
      path: "/404.html",
      robots: "noindex, follow",
      omitCanonical: true,
      body: renderNotFound(),
    })
  );

  // Feeds & crawler metadata
  writeFile("feed.xml", buildFeed(publishedPosts));
  writeFile("sitemap.xml", buildSitemap(publishedPosts));
  writeFile("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  const elapsed = Date.now() - start;
  console.log(
    `Built bizzaretor.com (${publishedPosts.length} published posts, ${allPosts.length} total routes) in ${elapsed}ms`
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  build();
}
