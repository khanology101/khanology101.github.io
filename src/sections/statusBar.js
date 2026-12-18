// Fixed bottom status pill:  ● 6 AGENTS LIVE | BUILDING: WORK | HIRE ME
export function renderStatusBar(container, site) {
  container.innerHTML = `
    <div class="status-pill" data-build="status bar" role="status" aria-live="polite">
      <span class="flex items-center shrink-0">
        <span class="status-live-dot" aria-hidden="true"></span>${site.agents.length}<span class="status-live-label">&nbsp;${site.status.agentsLive}</span>
      </span>
      <span class="status-sep" aria-hidden="true">|</span>
      <span class="status-current" data-status-current></span>
      <span class="status-sep" aria-hidden="true">|</span>
      <a href="#contact" class="status-hire">${site.status.hireMe}</a>
    </div>
  `;
}

export function setStatus(container, site, { name, done }) {
  const el = container.querySelector("[data-status-current]");
  if (!el) return;
  el.innerHTML = done
    ? `${site.status.built}: ${name} <span class="is-done">✓</span>`
    : `${site.status.building}: ${name}`;
}
