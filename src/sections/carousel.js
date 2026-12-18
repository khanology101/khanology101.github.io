// Minimal accessible carousel on top of native CSS scroll-snap.
// Swipe / trackpad / shift-wheel all work natively; the buttons and
// arrow keys just scroll the track by one slide.
//
// Markup: [data-carousel] > [data-carousel-track] > .carousel-slide*,
//         plus optional [data-carousel-prev] / [data-carousel-next] /
//         [data-carousel-count] anywhere inside [data-carousel].

const pad2 = (n) => String(n).padStart(2, "0");

export function initCarousel(root) {
  const track = root.querySelector("[data-carousel-track]");
  if (!track) return;
  const slides = [...track.children];
  const prev = root.querySelector("[data-carousel-prev]");
  const next = root.querySelector("[data-carousel-next]");
  const count = root.querySelector("[data-carousel-count]");

  // Scroll position at which a slide is aligned to the track's start
  const pos = (s) => {
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    return s.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - pad;
  };

  const current = () => {
    const left = track.scrollLeft;
    let best = 0;
    slides.forEach((s, i) => {
      if (Math.abs(pos(s) - left) < Math.abs(pos(slides[best]) - left)) best = i;
    });
    return best;
  };

  const goTo = (i) => {
    const target = slides[Math.max(0, Math.min(slides.length - 1, i))];
    if (target) track.scrollTo({ left: pos(target), behavior: "smooth" });
  };

  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    const i = track.scrollLeft >= max ? slides.length - 1 : current();
    if (count) count.textContent = `${pad2(i + 1)} / ${pad2(slides.length)}`;
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max;
  };

  let raf = 0;
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    },
    { passive: true }
  );
  window.addEventListener("resize", update);

  prev?.addEventListener("click", () => goTo(current() - 1));
  next?.addEventListener("click", () => goTo(current() + 1));
  track.addEventListener("keydown", (e) => {
    if (e.target !== track) return; // don't hijack keys inside links
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(current() + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(current() - 1);
    }
  });

  update();
}
