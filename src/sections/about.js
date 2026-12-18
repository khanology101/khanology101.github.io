import { eyebrow, headline } from "./ui.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-18" → "18 Dec 2026" (parsed by hand so time zones can't shift the day)
function formatDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "").trim());
  if (!m) return iso || "";
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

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

        <div class="flex flex-col items-center lg:items-end pt-2 lg:pt-10">
          <div data-build="about.note" class="w-full max-w-[380px]">
            <div class="sticky-note">
              <div class="flex items-center justify-between gap-4 mb-5">
                <span class="note-pin" aria-hidden="true"></span>
                ${about.noteDate ? `<time class="label text-text/80" datetime="${about.noteDate}">${formatDate(about.noteDate)}</time>` : ""}
              </div>
              <p class="display">
                ${about.note.map((l) => `<span class="block">${l}</span>`).join("")}
              </p>
              <p class="mt-6 text-right"><span class="signature">${about.signature}</span></p>
            </div>
          </div>

          ${
            about.devlog?.length
              ? `<div class="w-full max-w-[380px] mt-14" data-build="about.devlog" data-build-type="chips">
                  <p data-chip class="label text-accent mb-5 flex items-center justify-between">
                    <span>${about.devlogLabel}</span><span class="text-muted">${about.devlog.length} ${about.devlog.length === 1 ? "entry" : "entries"}</span>
                  </p>
                  <ol class="devlog">
                    ${[...about.devlog]
                      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
                      .map(
                        (d, i) => `<li data-chip>
                          <article class="devlog-note ${i % 2 ? "devlog-note--r" : "devlog-note--l"}">
                            <header class="flex items-center justify-between gap-3 mb-2">
                              <time class="devlog-date" datetime="${d.date}">${formatDate(d.date)}</time>
                              ${d.tag ? `<span class="devlog-tag">${d.tag}</span>` : ""}
                            </header>
                            <p class="devlog-text">${d.text}</p>
                          </article>
                        </li>`
                      )
                      .join("")}
                  </ol>
                </div>`
              : ""
          }
        </div>
      </div>
    </div>
  `;
}
