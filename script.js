// Thème clair / sombre et menu mobile.
(function () {
  const root = document.documentElement;
  const KEY = "ln-theme";

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* stockage indisponible */ }
  }
  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.textContent = theme === "dark" ? "☀" : "☾";
      b.setAttribute("aria-label", theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
    });
  }

  apply(read() || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  document.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-theme-toggle]");
    if (toggle) {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      save(next);
    }
  });

  const menu = document.getElementById("mobile-menu");
  const opener = document.querySelector("[data-menu-open]");
  if (menu && opener) {
    const open = () => {
      menu.classList.add("is-open");
      opener.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      menu.querySelector("[data-menu-close]").focus();
    };
    const close = () => {
      menu.classList.remove("is-open");
      opener.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      opener.focus();
    };
    opener.addEventListener("click", open);
    menu.querySelector("[data-menu-close]").addEventListener("click", close);
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) close();
    });
  }

  // Lien actif selon la section visible (one page).
  const links = document.querySelectorAll(".menu a[href^='#']");
  if (links.length) {
    const pairs = [...links]
      .map((a) => [document.querySelector(a.getAttribute("href")), a])
      .filter(([s]) => s);
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.scrollY + window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      let current = pairs[0][1];
      pairs.forEach(([s, a]) => { if (s.getBoundingClientRect().top + window.scrollY <= line) current = a; });
      if (atEnd) current = pairs[pairs.length - 1][1];
      links.forEach((l) => l.classList.toggle("is-active", l === current));
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();
