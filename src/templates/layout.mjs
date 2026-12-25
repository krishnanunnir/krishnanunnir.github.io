import { site } from "../data/site.mjs";

export function esc(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export function personEntity() {
  return {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    alternateName: [site.fullName, site.handle],
    url: `${site.url}/`,
    jobTitle: site.role,
    worksFor: {
      "@type": "Organization",
      name: site.company,
      url: site.companyUrl,
    },
    sameAs: [site.socials.github, site.socials.linkedin, site.socials.x],
  };
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export const icons = {
  sun: `<svg class="icon icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
  moon: `<svg class="icon icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  arrowRight: `<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>`,
  arrowUpRight: `<svg class="icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`,
  copy: `<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  printer: `<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
  fileText: `<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/><path d="M16 13h-2"/></svg>`,
};

export function renderLayout({
  title,
  description = site.description,
  path = "/",
  activeNav = "",
  readingProgress = false,
  ogType = "website",
  ogImage = "/assets/og-default.png",
  publishedTime = "",
  robots = "max-image-preview:large",
  omitCanonical = false,
  jsonLd = null,
  body = "",
}) {
  const fullTitle = title === site.name ? `${site.name} — Software Engineer` : `${title} — ${site.name}`;
  const canonical = `${site.url}${path}`;
  const ogImageUrl = ogImage.startsWith("http") ? ogImage : `${site.url}${ogImage}`;

  const navItems = site.nav
    .map((item) => {
      const current = item.key === activeNav ? ' aria-current="page"' : "";
      return `<a href="${item.href}"${current}>${esc(item.label)}</a>`;
    })
    .join("\n          ");

  const canonicalTag = omitCanonical ? "" : `\n  <link rel="canonical" href="${esc(canonical)}" />`;
  const robotsTag = robots ? `\n  <meta name="robots" content="${esc(robots)}" />` : "";
  const publishedTag =
    ogType === "article" && publishedTime
      ? `\n  <meta property="article:published_time" content="${esc(publishedTime)}" />`
      : "";
  const jsonLdTag = jsonLd
    ? `\n  <script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />${robotsTag}${canonicalTag}
  <meta property="og:type" content="${esc(ogType)}" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:site_name" content="${esc(site.name)}" />
  <meta property="og:image" content="${esc(ogImageUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />${publishedTag}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="@${esc(site.handle)}" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImageUrl)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="alternate" type="application/rss+xml" title="${esc(site.name)}" href="/feed.xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&display=swap" />
  <link rel="stylesheet" href="/assets/main.css" />${jsonLdTag}
  <script>${THEME_INIT_SCRIPT}</script>
</head>
<body>
  ${readingProgress ? '<div class="reading-progress" data-reading-progress aria-hidden="true"></div>' : ""}
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="/" aria-label="${esc(site.name)} Home">
        <span class="brand__mark" aria-hidden="true">KR</span>
        <span class="brand__name">${esc(site.name)}</span>
      </a>
      <div class="header-right">
        <nav class="site-nav" aria-label="Primary">
          ${navItems}
        </nav>
        <button type="button" class="theme-toggle" data-theme-toggle aria-label="Switch theme">
          ${icons.sun}${icons.moon}
        </button>
      </div>
    </div>
  </header>

  <main id="main">
${body}
  </main>

  <footer class="site-footer">
    <div class="container site-footer__inner">
      <span>© ${new Date().getFullYear()} ${esc(site.name)} · <span class="mono">${esc(site.domain)}</span></span>
      <div class="site-footer__links">
        <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        <a href="${esc(site.socials.github)}" rel="me">GitHub</a>
        <a href="${esc(site.socials.linkedin)}" rel="me">LinkedIn</a>
        <a href="${esc(site.socials.x)}" rel="me">X</a>
        <a href="/resume/">Resume</a>
        <a href="/feed.xml">RSS</a>
      </div>
    </div>
  </footer>

  <script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
