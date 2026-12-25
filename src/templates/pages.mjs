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
