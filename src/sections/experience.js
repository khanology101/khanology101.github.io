import { eyebrow, headline, pad2 } from "./ui.js";

export function renderExperience(container, experience, section) {
  container.innerHTML = `
    <div class="wrap py-24 sm:py-32">
      ${eyebrow(section.eyebrow, "exp.eyebrow")}
      <div class="mt-5 mb-14 sm:mb-20">${headline(section.headline, "exp.title")}</div>

      <div class="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16">
        <div data-build="exp.120" data-build-type="count" class="lg:sticky lg:top-28 self-start">
          <p class="display text-accent leading-[0.95] text-[clamp(3.25rem,9vw,7rem)] tabular-nums" data-count>${section.bigStat}</p>
          <p class="text-muted text-base leading-relaxed mt-5 max-w-xs">${section.bigStatCaption}</p>
        </div>

        <ol class="border-t border-line">
          ${experience
            .map(
              (job, i) => `
            <li class="border-b border-line py-7 sm:py-8" data-build="role ${pad2(i + 1)}">
              <div class="flex flex-col-reverse sm:flex-row sm:items-baseline sm:justify-between gap-x-6 gap-y-2">
                <h3 class="display text-3xl sm:text-4xl text-text">${job.company}</h3>
                <p class="label text-accent sm:text-right shrink-0">${job.date}</p>
              </div>
              <p class="label text-muted mt-2">${job.role}</p>
              <ul class="mt-5 space-y-2.5">
                ${job.bullets
                  .map(
                    (b) =>
                      `<li class="relative pl-5 text-sm sm:text-[15px] text-text/75 leading-relaxed"><span class="absolute left-0 top-[0.6em] w-2 h-px bg-accent"></span>${b}</li>`
                  )
                  .join("")}
              </ul>
            </li>`
            )
            .join("")}
        </ol>
      </div>
    </div>
  `;
}
