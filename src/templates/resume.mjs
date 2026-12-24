import { resume, site } from "../data/site.mjs";
import { esc, icons } from "./layout.mjs";

export function renderResume() {
  const highlightsHtml = resume.highlights
    .map(
      (h) => `
          <div class="resume-highlight">
            <span class="resume-highlight__val">${esc(h.value)}</span>
            <span class="resume-highlight__lbl">${esc(h.label)}</span>
          </div>`
    )
    .join("");

  const experienceHtml = resume.experience
    .map(
      (role) => `
        <article class="resume-role">
          <div class="resume-role__head">
            <div>
              <span class="resume-role__company">${esc(role.company)}</span>
              <span class="resume-role__title">${esc(role.role)}</span>
            </div>
            <span class="resume-role__period">${esc(role.period)}</span>
          </div>
          <ul class="resume-role__bullets">
            ${role.bullets.map((b) => `<li>${esc(b)}</li>`).join("\n            ")}
          </ul>
        </article>`
    )
    .join("");

  const projectsHtml = resume.selectedProjects
    .map((p) => {
      const displayHost = (p.url || p.repo).replace(/^https?:\/\//, "").replace(/\/$/, "");
      return `
        <div class="resume-project">
          <div class="resume-project__head">
            <a class="resume-project__name" href="${esc(p.url || p.repo)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a>
            <a class="resume-project__link" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">${esc(displayHost)}</a>
          </div>
          <p>${esc(p.detail)}</p>
        </div>`;
    })
    .join("");

  const skillsHtml = resume.skills
    .map(
      (s) => `
        <div class="resume-skill-row">
          <dt>${esc(s.group)}</dt>
          <dd>${esc(s.items.join(", "))}</dd>
        </div>`
    )
    .join("");

  const educationHtml = resume.education
    .map(
      (e) => `
        <div class="resume-edu">
          <div>
            <div class="resume-edu__school">${esc(e.school)}</div>
            <div class="resume-edu__degree">${esc(e.degree)}</div>
          </div>
          <span class="resume-role__period">${esc(e.period)}</span>
        </div>`
    )
    .join("");

  return `
    <div class="resume-wrap">
      <div class="container">
        <div class="resume-toolbar no-print">
          <div class="resume-toolbar__meta">
            <a href="/">Home</a>
            <span>/</span>
            <span>Resume</span>
          </div>
          <div class="resume-toolbar__actions">
            <button type="button" class="btn btn--primary" data-print-resume>
              ${icons.printer}
              <span>Print / Save PDF</span>
            </button>
            <button type="button" class="btn btn--ghost" data-copy="${esc(site.resumeEmail)}">
              ${icons.copy}
              <span data-copy-label>${esc(site.resumeEmail)}</span>
            </button>
            <a class="btn btn--ghost" href="${esc(site.socials.linkedin)}" target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span>
              ${icons.arrowUpRight}
            </a>
            <a class="btn btn--ghost" href="${esc(site.socials.github)}" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              ${icons.arrowUpRight}
            </a>
          </div>
        </div>

        <article class="resume-sheet" aria-label="Resume of ${esc(site.name)}">
          <header class="resume-header">
            <div>
              <h1 class="resume-header__name">${esc(site.name)}</h1>
              <p class="resume-header__role">${esc(resume.headline)} · ${esc(resume.subheadline)}</p>
            </div>
            <div class="resume-contact">
              <a href="mailto:${esc(site.resumeEmail)}">${esc(site.resumeEmail)}</a>
              <a href="${esc(site.url)}">${esc(site.domain)}</a>
              <a href="${esc(site.socials.linkedin)}" target="_blank" rel="noopener noreferrer">linkedin.com/in/krishnanunnir</a>
              <a href="${esc(site.socials.github)}" target="_blank" rel="noopener noreferrer">github.com/krishnanunnir</a>
            </div>
          </header>

          <p class="resume-summary">${esc(resume.summary)}</p>

          <div class="resume-highlights" aria-label="Selected impact metrics">
            ${highlightsHtml}
          </div>

          <section id="experience" class="resume-section">
            <h2 class="resume-section__title">Experience</h2>
            ${experienceHtml}
          </section>

          <section id="open-source" class="resume-section">
            <h2 class="resume-section__title">Selected Open Source &amp; Projects</h2>
            <div class="resume-projects-grid">
              ${projectsHtml}
            </div>
          </section>

          <section id="skills" class="resume-section">
            <h2 class="resume-section__title">Technical Skills</h2>
            <dl class="resume-skills">
              ${skillsHtml}
            </dl>
          </section>

          <section id="education" class="resume-section">
            <h2 class="resume-section__title">Education</h2>
            ${educationHtml}
          </section>
        </article>
      </div>
    </div>`;
}
