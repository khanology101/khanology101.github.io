// Floating centered pill nav. The active link is set by main.js
// (scroll position) through setActiveNav().
export function renderNav(container, site) {
  const links = site.sections.filter((s) => s.nav);
  container.innerHTML = `
    <nav class="nav-pill" data-build="nav" aria-label="Primary">
      <a href="#hero" class="nav-dot" aria-label="Back to top"></a>
      ${links
        .map(
          (s) =>
            `<a href="#${s.id}" class="nav-link" data-nav="${s.id}">${s.nav}</a>`
        )
        .join("")}
    </nav>
  `;
}

export function setActiveNav(container, id) {
  container.querySelectorAll("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === id;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}
