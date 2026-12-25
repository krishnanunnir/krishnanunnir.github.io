import { resume, site } from "../data/site.mjs";
import { esc, icons, personEntity, serializeJsonLd } from "./layout.mjs";

const MONOGRAPH_PROJECTS = [
  {
    name: "Vulcan Launcher",
    href: "https://vulcanlauncher.dev/",
    summary: "0.7 MB Android launcher, 0 permissions, 180+ stars",
  },
  {
    name: "Tandem",
    href: "https://artifact.bizzaretor.com/p/tandem",
    summary: "Rust-sandboxed desktop workspace for coding agents",
  },
  {
    name: "Manre",
    href: "https://github.com/krishnanunnir/manre",
    summary: "React/Django discovery platform, 500+ users",
  },
  {
    name: "Remote Machine Monitor",
    href: "https://github.com/krishnanunnir/rmm",
    summary: "Allowlisted Python Telegram bot, 55+ stars",
  },
];

export function renderResumePage() {
  const title = `Resume — ${site.name}`;
  const description =
    "Engineering resume of Krishnanunni R — Senior Software Engineer building Python, Django, Go, React, and high-throughput data ingestion systems.";
  const canonical = `${site.url}/resume/`;
  const ogImageUrl = `${site.url}/assets/og-resume.png`;
  const resumeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      personEntity(),
      {
        "@type": "ProfilePage",
        "@id": `${canonical}#profile`,
        url: canonical,
        name: title,
        description,
        mainEntity: { "@id": `${site.url}/#person` },
      },
    ],
  };

  const navItems = site.nav
    .map((item) => {
      const current = item.key === "resume" ? ' aria-current="page"' : "";
      return `<a href="${item.href}"${current}>${esc(item.label)}</a>`;
    })
    .join("\n          ");

  const ossHtml = MONOGRAPH_PROJECTS.map(
    (p) => `
            <li class="oss-item">
              <a class="oss-item__name" href="${esc(p.href)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a>
              <p class="oss-item__desc">${esc(p.summary)}</p>
            </li>`
  ).join("");

  const skillsHtml = resume.skills
    .map(
      (s) => `
            <div class="skills-row">
              <dt>${esc(s.group)}</dt>
              <dd>${esc(s.items.join(", "))}</dd>
            </div>`
    )
    .join("");

  const eduHtml = resume.education
    .map(
      (e) => `
            <div class="edu-entry">
              <p class="edu-entry__school">${esc(e.school)}</p>
              <p class="edu-entry__degree">${esc(e.degree)} (${esc(e.period)})</p>
            </div>`
    )
    .join("");

  const experienceHtml = resume.experience
    .map((role, index) => {
      const archNote =
        index === 0
          ? `
            <details class="arch-fold">
              <summary>
                <span class="fold-plus">Read system architecture note +</span>
                <span class="fold-minus">Hide system architecture note −</span>
              </summary>
              <div class="arch-fold__body">
                <p>
                  Domain Specific Language-based SaaS ingestion framework supporting 20+ identity platforms and 60+ data points — scaling throughput to 2.8M API calls/day at a 99% success rate while cutting new integration build times from 5 days to 1 day.
                </p>
                <p>
                  Paired with an O365 document ingestion pipeline built to detect and mitigate data leaks, upstream data-corruption fixes that lifted system-wide accuracy by 3%, and custom AI-assisted debugging tooling built as team AI Champion.
                </p>
              </div>
            </details>`
          : "";

      return `
          <article class="role-entry">
            <div class="role-entry__head">
              <h3 class="role-entry__title">${esc(role.company)}<span class="role-sep" aria-hidden="true">—</span>${esc(role.role)}</h3>
              <span class="role-entry__period">${esc(role.period)}</span>
            </div>
            <ul class="role-entry__bullets">
              ${role.bullets.map((b) => `<li>${esc(b)}</li>`).join("\n              ")}
            </ul>${archNote}
          </article>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="max-image-preview:large" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:type" content="profile" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:site_name" content="${esc(site.name)}" />
  <meta property="og:image" content="${esc(ogImageUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="@${esc(site.handle)}" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImageUrl)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="alternate" type="application/rss+xml" title="${esc(site.name)}" href="/feed.xml" />
  <link rel="stylesheet" href="/assets/resume.css" />
  <script type="application/ld+json">${serializeJsonLd(resumeJsonLd)}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="folio-bar">
    <div class="frame folio-bar__inner">
      <a class="folio-brand" href="/">${esc(site.domain)}</a>
      <nav class="folio-nav" aria-label="Primary">
        ${navItems}
      </nav>
      <div class="folio-contact">
        <button type="button" class="folio-email" data-copy="${esc(site.resumeEmail)}" title="Copy email address">
          <span data-copy-label>${esc(site.resumeEmail)}</span>
        </button>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="masthead" aria-label="Identity and summary">
      <div class="frame masthead__inner">
        <div>
          <h1 class="masthead__name">${esc(site.name)}</h1>
          <p class="masthead__role">${esc(resume.headline)} — ${esc(resume.subheadline)}</p>
          <p class="masthead__summary">
            7+ years building high-throughput data ingestion frameworks, distributed backend platforms, and lean open-source software.
          </p>
        </div>

        <div class="masthead__aside">
          <button type="button" class="print-btn" data-print-resume>
            ${icons.printer}
            <span>Print / Save PDF</span>
          </button>
          <dl class="spec-ledger" aria-label="Profile details">
            <div class="spec-ledger__row spec-ledger__row--print-only">
              <dt>Email</dt>
              <dd><a href="mailto:${esc(site.resumeEmail)}">${esc(site.resumeEmail)}</a></dd>
            </div>
            <div class="spec-ledger__row">
              <dt>Current</dt>
              <dd>${esc(site.company)} · SWE II</dd>
            </div>
            <div class="spec-ledger__row">
              <dt>Exp.</dt>
              <dd>7+ years · ${esc(site.shortLocation)}</dd>
            </div>
            <div class="spec-ledger__row">
              <dt>GitHub</dt>
              <dd><a href="${esc(site.socials.github)}" target="_blank" rel="noopener noreferrer">github.com/krishnanunnir</a></dd>
            </div>
            <div class="spec-ledger__row">
              <dt>LinkedIn</dt>
              <dd><a href="${esc(site.socials.linkedin)}" target="_blank" rel="noopener noreferrer">linkedin.com/in/krishnanunnir</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section class="spread" aria-label="Resume details">
      <div class="frame spread__grid">
        <aside class="spread__rail" aria-label="Open source, skills, and education">
          <section class="rail-section" id="open-source">
            <h2 class="col-heading">Open Source</h2>
            <ul class="oss-list">${ossHtml}
            </ul>
          </section>

          <section class="rail-section" id="skills">
            <h2 class="col-heading">Technical Skills</h2>
            <dl class="skills-list">${skillsHtml}
            </dl>
          </section>

          <section class="rail-section" id="education">
            <h2 class="col-heading">Education</h2>
            ${eduHtml}
          </section>
        </aside>

        <section class="spread__manuscript" id="experience" aria-label="Work experience">
          <h2 class="col-heading">Experience</h2>
          ${experienceHtml}
        </section>
      </div>
    </section>
  </main>

  <footer class="folio-footer">
    <div class="frame folio-footer__inner">
      <span>© ${new Date().getFullYear()} ${esc(site.name)} · ${esc(site.domain)}</span>
      <div class="folio-footer__links">
        <a href="mailto:${esc(site.resumeEmail)}">${esc(site.resumeEmail)}</a>
        <a href="/">Home</a>
        <a href="/projects/">Projects</a>
        <a href="/blog/">Writing</a>
        <a href="${esc(site.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${esc(site.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </div>
  </footer>

  <script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
