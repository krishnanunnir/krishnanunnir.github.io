import { site } from "../data/site.mjs";
import { esc, icons } from "./layout.mjs";

export function renderCooking() {
  return `
    <section class="page-head">
      <div class="container container--narrow">
        <span class="section__kicker">Off the Clock</span>
        <h1 class="page-head__title">Cooking</h1>
        <p class="page-head__lead">
          I love experimenting in the kitchen. Cooking is where creativity meets precision — not unlike building software.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container container--narrow">
        <div class="closing-card">
          <div>
            <h3>Recipes &amp; meal planner</h3>
            <p>
              All 24 tested recipes, meal categories, and live calorie tracking live on their own dedicated static site at <strong>cooking.bizzaretor.com</strong>.
            </p>
          </div>
          <div>
            <a class="btn btn--primary" href="${esc(site.socials.cooking)}" target="_blank" rel="noopener noreferrer">
              <span>Open cooking.bizzaretor.com</span>
              ${icons.arrowUpRight}
            </a>
          </div>
        </div>
      </div>
    </section>`;
}

export function renderNotFound() {
  return `
    <section class="not-found">
      <div class="container container--narrow">
        <span class="not-found__code">ERROR 404</span>
        <h1 class="not-found__title">Nothing lives at this address.</h1>
        <p class="not-found__text">
          The page you're looking for may have moved or never existed. Try heading home, browsing projects, or opening my resume.
        </p>
        <div class="hero__actions" style="justify-content:center;">
          <a class="btn btn--primary" href="/">Back home</a>
          <a class="btn btn--secondary" href="/resume/">View Resume</a>
          <a class="btn btn--ghost" href="/blog/">Writing</a>
        </div>
      </div>
    </section>`;
}
