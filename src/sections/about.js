import { eyebrow, headline } from "./ui.js";

export function renderAbout(container, about, skills) {
  container.innerHTML = `
    <div class="wrap py-24 sm:py-32">
      ${eyebrow(about.eyebrow, "about.eyebrow")}
      <div class="mt-5 mb-14 sm:mb-20">${headline(about.headline, "about.title")}</div>

      <div class="grid lg:grid-cols-[7fr_5fr] gap-14 lg:gap-20">
        <div>
          <div class="space-y-6">
            ${about.paragraphs
              .map(
                (p, i) =>
                  `<p class="text-lg sm:text-xl leading-relaxed text-text/85" data-build="about.p${i + 1}">${p}</p>`
              )
              .join("")}
          </div>

          <div class="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row gap-2 sm:gap-6" data-build="about.education">
            <p class="label text-accent shrink-0">${about.educationLabel}</p>
            <p class="font-mono text-xs sm:text-sm text-text/85 uppercase tracking-wider leading-relaxed">${about.education.replace(
              /(\d{4}\s*[–-]\s*\d{4})/,
              '<span class="whitespace-nowrap">$1</span>'
            )}</p>
          </div>

          <p class="label text-accent mt-12 mb-6">${about.skillsLabel}</p>
          <div class="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            ${skills.groups
              .map(
                (g, i) => `
              <div data-build="skills.${i + 1}" data-build-type="chips">
                <p data-chip class="label text-muted pb-2 mb-3 border-b border-line">${g.label}</p>
                <ul class="space-y-3.5">
                  ${g.items
                    .map((it) => {
                      const lvl = Math.max(0, Math.min(100, Number(it.level) || 0));
                      return `<li data-chip class="flex items-center gap-3">
                        ${
                          it.icon
                            ? `<span class="tool-icon" aria-hidden="true"><img src="${it.icon}" alt="" width="20" height="20" loading="lazy" decoding="async"
                                onload="this.parentElement.classList.add('is-loaded')"
                                onerror="this.parentElement.classList.add('is-failed')" /></span>`
                            : ""
                        }
                        <div class="flex-1 min-w-0">
                          <div class="flex items-baseline justify-between gap-3">
                            <span class="text-sm text-text/85 truncate">${it.name}</span>
                            ${it.level != null ? `<span class="font-mono text-[10px] text-muted tabular-nums shrink-0">${lvl}%</span>` : ""}
                          </div>
                          ${
                            it.level != null
                              ? `<div class="tool-bar" aria-hidden="true"><span class="tool-bar-fill" data-fill="${lvl}" style="--lvl:${lvl / 100}"></span></div>`
                              : ""
                          }
                        </div>
                      </li>`;
                    })
                    .join("")}
                </ul>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="flex lg:justify-end items-start pt-2 lg:pt-10">
          <div data-build="about.note" class="w-full max-w-[380px] mx-auto lg:mx-0">
            <div class="sticky-note">
              <p class="display">
                ${about.note.map((l) => `<span class="block">${l}</span>`).join("")}
              </p>
              <p class="mt-6 text-right"><span class="signature">${about.signature}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
