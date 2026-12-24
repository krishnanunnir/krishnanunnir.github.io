import { ledger, projects, resume, site } from "../data/site.mjs";
import { esc, icons } from "./layout.mjs";

function renderVulcanVignette() {
  return `
      <div class="vulcan-vignette" aria-hidden="true">
        <div class="vulcan-phone">
          <div class="vulcan-phone__bar">
            <span>VULCAN</span>
            <span>0.7 MB</span>
          </div>
          <div class="vulcan-phone__hero">
            <div class="vulcan-phone__time">09:41</div>
            <div class="vulcan-phone__sub">0 PERMISSIONS · 0 ADS</div>
          </div>
          <div class="vulcan-phone__apps">
            <div class="vulcan-phone__tile vulcan-phone__tile--accent">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M2 12h3m14 0h3"/></svg>
            </div>
            <div class="vulcan-phone__tile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
            </div>
            <div class="vulcan-phone__tile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg>
            </div>
            <div class="vulcan-phone__tile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M3 12h18"/></svg>
            </div>
          </div>
          <div class="vulcan-phone__search">
            <span>Search apps…</span>
            <span>⌘K</span>
          </div>
        </div>
      </div>`;
}

export function renderProjectCard(project, { allowLead = false } = {}) {
  const isLead = allowLead && project.lead;
  const metricsHtml = (project.metrics || [])
    .map((m, idx) => `<span class="chip${idx === 0 && isLead ? " chip--accent" : ""}">${esc(m)}</span>`)
    .join("");
  const stackHtml = (project.stack || [])
    .map((s) => `<span class="stack-tag">${esc(s)}</span>`)
    .join("");

  const links = [];
  if (project.liveUrl) {
    links.push(
      `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.liveLabel || "Visit")} ${icons.arrowUpRight}</a>`
    );
  }
  if (project.repoUrl) {
    links.push(
      `<a class="${project.liveUrl ? "link-muted" : ""}" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>`
    );
  }

  const content = `
      <div class="project-card__body">
        <div class="project-card__top">
          <span class="project-card__year">${esc(project.year)}</span>
          <div class="project-card__metrics">${metricsHtml}</div>
        </div>
        <h3 class="project-card__title">${esc(project.name)}</h3>
        <p class="project-card__tagline">${esc(project.tagline)}</p>
        <p class="project-card__desc">${esc(project.description)}</p>
        <div class="project-card__footer">
          <div class="stack-list">${stackHtml}</div>
          <div class="project-links">${links.join("")}</div>
        </div>
      </div>`;

  return `
    <article class="project-card${isLead ? " project-card--lead" : ""}" data-project-card data-category="${esc(project.category)}">
      ${content}
      ${isLead ? renderVulcanVignette() : ""}
    </article>`;
}

export function renderHome({ posts }) {
  const featuredProjects = projects.filter((p) => p.featured);
  const recentPosts = posts.slice(0, 6);

  const ledgerRows = ledger
    .map(
      (item) => `
          <div class="ledger__row">
            <dt>${esc(item.label)}</dt>
            <dd>${esc(item.value)}</dd>
          </div>`
    )
    .join("");

  const careerRows = resume.experience
    .map(
      (item) => `
        <a class="career-row" href="/resume/#experience">
          <span class="career-row__period">${esc(item.shortPeriod)}</span>
          <div>
            <span class="career-row__company">${esc(item.company)}</span>
            <span class="career-row__role">${esc(item.role)}</span>
          </div>
          <p class="career-row__summary">${esc(item.summary)}</p>
        </a>`
    )
    .join("");

  const postRows = recentPosts
    .map(
      (p) => `
        <li class="post-row">
          <a href="/blog/posts/${esc(p.slug)}.html">
            <time class="post-row__date" datetime="${esc(p.isoDate)}">${esc(p.shortDate)}</time>
            <div>
              <span class="post-row__title" style="view-transition-name:p-${esc(p.slug)}">${esc(p.title)}</span>
              ${p.description ? `<span class="post-row__desc">${esc(p.description)}</span>` : ""}
            </div>
            <span class="post-row__meta">${p.minutes} min</span>
          </a>
        </li>`
    )
    .join("");

  return `
    <section class="hero">
      <div class="container hero__grid">
        <div>
          <div class="status-eyebrow">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${esc(site.role)} at ${esc(site.company)} · ${esc(site.shortLocation)}</span>
          </div>
          <h1 class="hero__title">
            Building reliable systems <em>and</em> small, fast tools.
          </h1>
          <p class="hero__lead">
            I'm <strong>${esc(site.name)}</strong> — a senior software engineer with 7+ years building high-throughput data ingestion frameworks, backend platforms, and web applications across <strong>Abnormal AI</strong>, <strong>LevelAI</strong>, <strong>Instawork</strong>, and <strong>Zoho</strong>. Outside work, I ship lean open-source apps — from a 0.7 MB Android launcher to desktop workspaces for coding agents — and log recipes at <a href="${esc(site.socials.cooking)}" target="_blank" rel="noopener noreferrer">cooking.bizzaretor.com</a>.
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="/resume/">
              ${icons.fileText}
              <span>View Resume</span>
            </a>
            <a class="btn btn--secondary" href="/projects/">
              <span>Explore Projects</span>
              ${icons.arrowRight}
            </a>
            <button type="button" class="btn btn--ghost" data-copy="${esc(site.email)}">
              ${icons.copy}
              <span data-copy-label>${esc(site.email)}</span>
            </button>
          </div>
        </div>

        <aside class="ledger" aria-label="Profile overview">
          <div class="ledger__header">
            <span class="ledger__title">At a Glance</span>
            <span class="ledger__badge">@${esc(site.handle)}</span>
          </div>
          <dl class="ledger__list">
            ${ledgerRows}
          </dl>
          <div class="ledger__footer">
            <a href="${esc(site.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub ${icons.arrowUpRight}</a>
            <a href="${esc(site.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ${icons.arrowUpRight}</a>
            <a href="${esc(site.socials.x)}" target="_blank" rel="noopener noreferrer">X / Twitter ${icons.arrowUpRight}</a>
            <a href="/resume/">Resume ${icons.arrowRight}</a>
          </div>
        </aside>
      </div>
    </section>

    <section id="projects" class="section">
      <div class="container">
        <div class="section__head">
          <div>
            <span class="section__kicker">01 / Selected Work</span>
            <h2 class="section__title">Things I've built &amp; shipped</h2>
          </div>
          <a class="section__link" href="/projects/">
            <span>All ${projects.length} projects</span>
            ${icons.arrowRight}
          </a>
        </div>
        <div class="bento">
          ${featuredProjects.map((p) => renderProjectCard(p, { allowLead: true })).join("")}
        </div>
      </div>
    </section>

    <section id="experience" class="section">
      <div class="container">
        <div class="section__head">
          <div>
            <span class="section__kicker">02 / Experience</span>
            <h2 class="section__title">Where I've worked</h2>
          </div>
          <a class="section__link" href="/resume/">
            <span>Full resume &amp; PDF</span>
            ${icons.arrowRight}
          </a>
        </div>
        <div class="career-list">
          ${careerRows}
        </div>
      </div>
    </section>

    <section id="writing" class="section">
      <div class="container">
        <div class="section__head">
          <div>
            <span class="section__kicker">03 / Writing</span>
            <h2 class="section__title">Notes on building &amp; shipping</h2>
          </div>
          <a class="section__link" href="/blog/">
            <span>All ${posts.length} articles</span>
            ${icons.arrowRight}
          </a>
        </div>
        <ol class="post-list">
          ${postRows}
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="closing-grid">
          <div class="closing-card">
            <div>
              <span class="section__kicker">Off the clock</span>
              <h3>In the kitchen</h3>
              <p>
                Cooking is where creativity meets precision — not unlike building software. I keep my tested recipes, meal planner, and calorie notes in a small static site of its own.
              </p>
            </div>
            <div>
              <a class="btn btn--secondary" href="${esc(site.socials.cooking)}" target="_blank" rel="noopener noreferrer">
                <span>Browse cooking.bizzaretor.com</span>
                ${icons.arrowUpRight}
              </a>
            </div>
          </div>

          <div class="closing-card">
            <div>
              <span class="section__kicker">Say hello</span>
              <h3>Always happy to talk shop</h3>
              <p>
                Whether it's backend architecture, data ingestion systems, lean Android engineering, or open source — drop a note or grab my resume.
              </p>
            </div>
            <div class="social-row">
              <a class="btn btn--primary" href="mailto:${esc(site.email)}">Email me</a>
              <a class="btn btn--ghost" href="/resume/">Resume</a>
              <a class="btn btn--ghost" href="${esc(site.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a class="btn btn--ghost" href="${esc(site.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}
