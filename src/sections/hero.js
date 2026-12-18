import { stat } from "./ui.js";

export function renderHero(container, profile, hero) {
  container.className = "relative min-h-[100svh] overflow-hidden flex flex-col";
  container.innerHTML = `
    <div class="hero-glow" aria-hidden="true"></div>

    <!-- Copy (left) + stats (right edge) -->
    <div class="wrap relative z-20 flex flex-col lg:flex-row lg:justify-between gap-10 pt-28 sm:pt-32 lg:pt-28">
      <div class="max-w-[560px]">
        <p class="font-mono text-sm text-muted mb-3" data-build="hero.hello">${hero.greeting}</p>
        <h1 class="headline hero-name !text-text" data-build="hero.title" data-build-type="headline" aria-label="${profile.name}">
          ${hero.nameLines.map((l) => `<span class="line !text-text">${l}</span>`).join("")}
        </h1>
        <p class="display text-accent text-2xl sm:text-3xl mt-5" data-build="hero.role">${profile.shortTitle}</p>
        <p class="text-muted text-base sm:text-lg leading-relaxed mt-5 max-w-md" data-build="hero.tagline">${profile.tagline}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" data-build="hero.cta">
          <a href="${profile.links.resume}" target="_blank" rel="noopener noreferrer" class="btn-accent">${hero.resumeCta}</a>
          <p class="label text-muted">${hero.meta}</p>
        </div>
      </div>

      <aside class="grid grid-cols-3 gap-6 lg:flex lg:flex-col lg:gap-9 lg:pt-4 lg:text-right lg:w-40" aria-label="Quick stats">
        ${hero.stats
          .map((s, i) => stat(s, `stat.${i + 1}`, { size: "text-4xl sm:text-5xl lg:text-6xl" }))
          .join("")}
      </aside>
    </div>

    <!-- Portrait: in front of the giant word, behind the copy -->
    <div class="hero-portrait-slot relative z-10 w-fit mx-auto mt-4 h-[92vw] max-h-[520px] -mb-[13vw]
                lg:absolute lg:mt-0 lg:mb-0 lg:bottom-0 lg:left-[67%] lg:-translate-x-1/2 lg:h-[62%] xl:left-[61%] xl:h-[76%] lg:max-h-none
                pointer-events-none" aria-hidden="true">
      <div class="h-full" data-build="hero.portrait" data-build-type="image">
        <img src="${profile.heroPhoto}" alt="" class="hero-portrait"
          onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${profile.photo}'}" />
      </div>
    </div>

    <!-- Giant word, in flow at the bottom so it never collides with the copy -->
    <div class="relative z-0 mt-auto pointer-events-none select-none" aria-hidden="true">
      <div data-build="hero.word" data-build-type="image">
        <div class="hero-word">${hero.bigWord}</div>
      </div>
    </div>
  `;
}
