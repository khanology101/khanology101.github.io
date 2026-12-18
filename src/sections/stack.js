import { eyebrow } from "./ui.js";

// Infinite CSS marquee of every skill name in skills.groups.
// The list is rendered twice; the track slides by -50% and loops.
export function renderStack(container, skills, stack) {
  const names = skills.groups.flatMap((g) => g.items.map((i) => i.name));
  const group = (hidden) => `
    <ul class="marquee-group" ${hidden ? 'aria-hidden="true"' : ""}>
      ${names
        .map(
          (n) =>
            `<li class="flex items-center"><span class="marquee-item">${n}</span><span class="marquee-sep" aria-hidden="true">·</span></li>`
        )
        .join("")}
    </ul>`;

  container.innerHTML = `
    <div class="py-16 sm:py-20 border-y border-line">
      <div class="wrap mb-8">${eyebrow(stack.eyebrow, "stack.eyebrow")}</div>
      <div class="marquee" data-build="stack.marquee">
        <div class="marquee-track">${group(false)}${group(true)}</div>
      </div>
    </div>
  `;
}
