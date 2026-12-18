import { eyebrow, headline, stat, pad2 } from "./ui.js";

export function renderProjects(container, projects, work, site) {
  const odd = projects.length % 2 === 1;

  container.innerHTML = `
    <div class="wrap py-24 sm:py-32">
      <div class="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-end mb-14 sm:mb-20">
        <div>
          ${eyebrow(work.eyebrow, "work.eyebrow")}
          <div class="mt-5">${headline(work.headline, "work.title")}</div>
        </div>
        <div>
          <p class="text-muted text-base sm:text-lg leading-relaxed max-w-md" data-build="work.intro">${work.intro}</p>
          <div class="grid grid-cols-3 gap-5 mt-8 pt-6 border-t border-line">
            ${work.stats
              .map((s, i) => stat(s, `work.stat ${i + 1}`, { size: "text-3xl sm:text-4xl", tone: "text-accent" }))
              .join("")}
          </div>
        </div>
      </div>

      <div class="hairline-grid sm:grid-cols-2">
        ${projects
          .map((p, i) => {
            const n = pad2(i + 1);
            // An odd last card spans both columns: image left, text right.
            const wide = odd && i === projects.length - 1;
            return `
          <article class="work-card ${wide ? "work-card--wide" : ""}" data-build="card ${n}">
            <div class="work-card__media-col">
              <div class="flex items-end justify-between gap-4">
                <span class="display text-accent text-6xl sm:text-7xl leading-none">${n}</span>
                <p class="label text-muted pb-1">[ ${site.tagLabels[p.tag] ?? p.tag} ]</p>
              </div>
              ${
                p.image
                  ? `<div class="work-media"><img src="${p.image}" alt="${p.title} screenshot" loading="lazy" /></div>`
                  : ""
              }
            </div>
            <div class="work-card__body">
              <h3 class="display text-3xl sm:text-4xl text-text">${p.title}</h3>
              <p class="text-sm text-text/70 leading-relaxed">${p.description}</p>
              ${
                p.metrics?.length
                  ? `<ul class="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
                      ${p.metrics
                        .map(
                          (m) =>
                            `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 bg-accent shrink-0"></span><span class="text-muted uppercase tracking-wider">${m.label}</span><span class="text-text">${m.value}</span></li>`
                        )
                        .join("")}
                    </ul>`
                  : ""
              }
              <div class="flex flex-wrap gap-1.5">
                ${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}
              </div>
              ${
                p.github
                  ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"
                       class="label text-accent hover:text-accent-hover mt-auto pt-2 self-start">${work.repoLabel}</a>`
                  : ""
              }
            </div>
          </article>`;
          })
          .join("")}
      </div>
    </div>
  `;
}
