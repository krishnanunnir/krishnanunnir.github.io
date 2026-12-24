(() => {
  const root = document.documentElement;

  /* ---------- Theme Toggle ---------- */
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");
  const getResolvedTheme = () => {
    const explicit = root.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const syncThemeButtons = () => {
    const current = getResolvedTheme();
    const next = current === "dark" ? "light" : "dark";
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-label", `Switch to ${next} theme`);
      btn.setAttribute("title", `Switch to ${next} theme`);
      btn.dataset.mode = current;
    });
  };

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = getResolvedTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {}
      syncThemeButtons();
    });
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    try {
      if (!localStorage.getItem("theme")) syncThemeButtons();
    } catch {}
  });
  syncThemeButtons();

  /* ---------- Copy Buttons (Email, etc.) ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.querySelector("[data-copy-label]");
    const original = label ? label.textContent : btn.textContent;
    let timer;
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.classList.add("is-copied");
        if (label) label.textContent = "Copied";
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove("is-copied");
          if (label) label.textContent = original;
        }, 1800);
      } catch {
        window.location.href = `mailto:${text}`;
      }
    });
  });

  /* ---------- Print Resume Button ---------- */
  document.querySelectorAll("[data-print-resume]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  /* ---------- Project Category Filter ---------- */
  const filterWrap = document.querySelector("[data-project-filters]");
  if (filterWrap) {
    const buttons = filterWrap.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-project-card]");
    const countEl = document.querySelector("[data-project-count]");

    const applyFilter = (cat) => {
      let visible = 0;
      cards.forEach((card) => {
        const match = cat === "all" || card.getAttribute("data-category") === cat;
        card.hidden = !match;
        if (match) visible += 1;
      });
      buttons.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === cat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (countEl) {
        countEl.textContent = `${visible} ${visible === 1 ? "project" : "projects"}`;
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.getAttribute("data-filter") || "all"));
    });
  }

  /* ---------- Blog Live Filter ---------- */
  const blogSearch = document.querySelector("[data-blog-search]");
  const blogItems = document.querySelectorAll("[data-post-item]");
  const blogGroups = document.querySelectorAll("[data-year-group]");
  const blogEmpty = document.querySelector("[data-blog-empty]");
  if (blogSearch && blogItems.length) {
    const updateBlog = () => {
      const q = blogSearch.value.trim().toLowerCase();
      let shown = 0;
      blogItems.forEach((item) => {
        const hay = (item.getAttribute("data-search") || "").toLowerCase();
        const match = !q || hay.includes(q);
        item.hidden = !match;
        if (match) shown += 1;
      });
      blogGroups.forEach((group) => {
        const anyVisible = Array.from(group.querySelectorAll("[data-post-item]")).some((el) => !el.hidden);
        group.hidden = !anyVisible;
      });
      if (blogEmpty) blogEmpty.hidden = shown > 0;
    };
    blogSearch.addEventListener("input", updateBlog);
  }

  /* ---------- Reading Progress Bar ---------- */
  const progress = document.querySelector("[data-reading-progress]");
  if (progress) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progress.style.transform = `scaleX(${pct / 100})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------- Copy Code Buttons in Blog Posts ---------- */
  document.querySelectorAll(".prose pre").forEach((pre) => {
    const code = pre.querySelector("code");
    if (!code) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy code block");
    let timer;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = "Copied";
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.textContent = "Copy";
        }, 1600);
      } catch {}
    });
    pre.appendChild(btn);
  });
})();
