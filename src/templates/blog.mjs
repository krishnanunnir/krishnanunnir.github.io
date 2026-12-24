import { esc } from "./layout.mjs";

function groupByYear(posts) {
  const map = new Map();
  for (const post of posts) {
    const year = post.year;
    if (!map.has(year)) map.set(year, []);
    map.get(year).push(post);
  }
  return Array.from(map.entries());
}

export function renderBlogIndex({ posts }) {
  const groups = groupByYear(posts)
    .map(([year, items]) => {
      const rows = items
        .map((p) => {
          const searchBlob = `${p.title} ${p.description} ${(p.tags || []).join(" ")} ${year}`;
          return `
            <li class="post-row" data-post-item data-search="${esc(searchBlob)}">
              <a href="/blog/posts/${esc(p.slug)}.html">
                <time class="post-row__date" datetime="${esc(p.isoDate)}">${esc(p.monthDay)}</time>
                <div>
                  <span class="post-row__title" style="view-transition-name:p-${esc(p.slug)}">${esc(p.title)}</span>
                  ${p.description ? `<span class="post-row__desc">${esc(p.description)}</span>` : ""}
                </div>
                <span class="post-row__meta">${p.minutes} min read</span>
              </a>
            </li>`;
        })
        .join("");

      return `
        <div class="year-group" data-year-group>
          <h2 class="year-heading">${year}</h2>
          <ol class="post-list">
            ${rows}
          </ol>
        </div>`;
    })
    .join("");

  return `
    <section class="page-head">
      <div class="container container--narrow">
        <span class="section__kicker">Writing / ${posts.length} Essays</span>
        <h1 class="page-head__title">Writing</h1>
        <p class="page-head__lead">
          Field notes on shipping side projects, developer workflows, open source, and engineering careers. Subscribe via <a href="/feed.xml" style="text-decoration:underline;text-underline-offset:3px;">RSS</a>.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container container--narrow">
        <div class="filter-bar">
          <input
            type="search"
            class="search-input"
            data-blog-search
            placeholder="Filter articles by title or topic…"
            aria-label="Filter articles"
          />
          <span class="filter-count">${posts.length} articles</span>
        </div>

        ${groups}

        <div class="empty-state" data-blog-empty hidden>
          No articles match that filter.
        </div>
      </div>
    </section>`;
}

export function renderPost({ post, newer, older }) {
  const tagsHtml = (post.tags || [])
    .map((t) => `<span class="chip">${esc(t)}</span>`)
    .join("");

  const prevLink = older
    ? `<a class="post-nav__link" href="/blog/posts/${esc(older.slug)}.html">
          <span class="post-nav__dir">← Older</span>
          <span class="post-nav__title">${esc(older.title)}</span>
        </a>`
    : `<div></div>`;

  const nextLink = newer
    ? `<a class="post-nav__link post-nav__link--next" href="/blog/posts/${esc(newer.slug)}.html">
          <span class="post-nav__dir">Newer →</span>
          <span class="post-nav__title">${esc(newer.title)}</span>
        </a>`
    : `<div></div>`;

  return `
    <article class="article-wrap">
      <div class="container container--narrow">
        <a class="back-link" href="/blog/">← All writing</a>

        <header class="article-header">
          <h1 class="article-header__title" style="view-transition-name:p-${esc(post.slug)}">${esc(post.title)}</h1>
          <div class="article-header__meta">
            <time datetime="${esc(post.isoDate)}">${esc(post.longDate)}</time>
            <span>·</span>
            <span>${post.minutes} min read</span>
            ${tagsHtml ? `<span>·</span>${tagsHtml}` : ""}
          </div>
        </header>

        <div class="prose">
          ${post.html}
        </div>

        ${
          older || newer
            ? `<nav class="post-nav" aria-label="Adjacent posts">${prevLink}${nextLink}</nav>`
            : ""
        }
      </div>
    </article>`;
}
