export function renderFooter(container, site) {
  container.innerHTML = `
    <div class="wrap pt-10 pb-28 border-t border-line">
      <p class="label text-muted text-center">${site.footer}</p>
    </div>
  `;
}
