import { eyebrow, headline, stat, pad2 } from "./ui.js";
import { initCarousel } from "./carousel.js";

const ARROW_L = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`;
const ARROW_R = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;

function projectCard(p, n, work, site) {
  return `
    <article class="work-card work-card--split h-full">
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
        <div class="mt-auto pt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          ${
            p.github
              ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"
                   class="label text-accent hover:text-accent-hover">${work.repoLabel}</a>`
              : ""
          }
          ${
            p.live
              ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="live-pill">
                   <span class="live-dot" aria-hidden="true"></span>${work.liveLabel}</a>`
              : `<span class="label text-muted/70">${work.liveSoonLabel}</span>`
          }
        </div>
      </div>
    </article>`;
}

function comingSoonCard(cat, work) {
  return `
    <article class="coming-soon h-full">
      <p class="label text-accent">${cat.label}</p>
      <p class="display text-5xl sm:text-7xl mt-4">
        ${work.comingSoon.title.map((l, i) => `<span class="block ${i ? "text-accent" : "text-text"}">${l}</span>`).join("")}
      </p>
      <p class="text-muted text-sm sm:text-base mt-6 max-w-sm">${work.comingSoon.text}</p>
    </article>`;
}

export function renderProjects(container, projects, work, site) {
  let counter = 0;

  const carousels = work.categories
    .map((cat, ci) => {
      const items = projects.filter((p) => p.category === cat.id);
      const slides = items.length
        ? items.map((p) => projectCard(p, pad2(++counter), work, site))
        : [comingSoonCard(cat, work)];
      const total = slides.length;

      return `
      <div class="${ci ? "mt-16 sm:mt-20" : ""}" data-carousel>
        <div class="flex items-end justify-between gap-6 mb-6 pb-4 border-b border-line" data-build="${cat.id}.label">
          <div>
            <p class="label text-muted">${work.categoryLabel} ${pad2(ci + 1)}</p>
            <h3 class="display text-4xl sm:text-5xl text-text mt-2">${cat.label}<span class="text-accent">.</span></h3>
          </div>
          <div class="flex items-center gap-3 shrink-0 ${total < 2 ? "invisible" : ""}">
            <span class="label text-muted tabular-nums hidden xs:inline" data-carousel-count>01 / ${pad2(total)}</span>
            <button type="button" class="carousel-btn" data-carousel-prev aria-label="${work.carousel.prev}">${ARROW_L}</button>
            <button type="button" class="carousel-btn" data-carousel-next aria-label="${work.carousel.next}">${ARROW_R}</button>
          </div>
        </div>
        <div class="carousel" data-carousel-track data-build="${cat.id}.carousel"
             role="region" aria-roledescription="carousel" aria-label="${cat.label}" tabindex="0">
          ${slides
            .map(
              (s, i) =>
                `<div class="carousel-slide ${total === 1 ? "carousel-slide--solo" : ""}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${total}">${s}</div>`
            )
            .join("")}
        </div>
      </div>`;
    })
    .join("");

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

      ${carousels}
    </div>
  `;

  container.querySelectorAll("[data-carousel]").forEach(initCarousel);
}
