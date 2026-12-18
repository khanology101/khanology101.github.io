// Small shared HTML helpers so every section uses the same
// eyebrow + two-line headline pattern and the same build hooks.
//
// Build hooks: any element with data-build="label" becomes a target
// for the agent build animation (see utils/agentBuild.js). Optional
// data-build-type = headline | count | text | image | chips.

export function eyebrow(text, buildLabel) {
  return `<p class="eyebrow" data-build="${buildLabel}">${text}</p>`;
}

export function headline(lines, buildLabel, { tag = "h2", className = "" } = {}) {
  return `<${tag} class="headline ${className}" data-build="${buildLabel}" data-build-type="headline">${lines
    .map((l) => `<span class="line">${l}</span>`)
    .join("")}</${tag}>`;
}

export function stat({ value, label }, buildLabel, { size = "text-5xl sm:text-6xl", tone = "text-text" } = {}) {
  return `
    <div data-build="${buildLabel}" data-build-type="count">
      <p class="display ${size} ${tone} tabular-nums" data-count>${value}</p>
      <p class="label text-muted mt-2 leading-relaxed">${label}</p>
    </div>`;
}

export const pad2 = (n) => String(n).padStart(2, "0");
