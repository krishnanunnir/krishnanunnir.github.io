import { projectCategories, projects } from "../data/site.mjs";
import { esc } from "./layout.mjs";
import { renderProjectCard } from "./home.mjs";

export function renderProjects() {
  const filterButtons = projectCategories
    .map(
      (cat, idx) => `
          <button
            type="button"
            class="filter-pill${idx === 0 ? " is-active" : ""}"
            data-filter="${esc(cat.id)}"
            aria-pressed="${idx === 0 ? "true" : "false"}"
          >${esc(cat.label)}</button>`
    )
    .join("");

  return `
    <section class="page-head">
      <div class="container">
        <span class="section__kicker">Archive / ${projects.length} Shipped Builds</span>
        <h1 class="page-head__title">Projects</h1>
        <p class="page-head__lead">
          Open-source apps, developer tools, Android launchers, and web platforms I've built over the years — favoring small footprints, zero bloat, and direct utility.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <div class="filter-pills" data-project-filters role="group" aria-label="Filter projects by category">
            ${filterButtons}
          </div>
          <span class="filter-count" data-project-count>${projects.length} projects</span>
        </div>

        <div class="bento">
          ${projects.map((p) => renderProjectCard(p, { allowLead: p.lead })).join("")}
        </div>
      </div>
    </section>`;
}
