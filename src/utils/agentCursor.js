// ─────────────────────────────────────────────────────────────
// Agent cursor + selection box primitives.
//
// Everything lives in ONE fixed, pointer-events:none, aria-hidden
// layer. Tweens never touch the DOM directly: they update logical
// state (a position function, a box progress), and a single GSAP
// ticker renders that state as transforms each frame. Positions are
// therefore always derived from live geometry, so scrolling or a
// resize mid-build keeps cursors and boxes glued to their targets.
// ─────────────────────────────────────────────────────────────
import { gsap } from "gsap";

let layer = null;
const live = new Set(); // things with a render() method
let ticking = false;

export const view = { scrollY: 0, w: 0, h: 0 };

function frame() {
  view.scrollY = window.scrollY;
  view.w = window.innerWidth;
  view.h = window.innerHeight;
  live.forEach((obj) => obj.render());
}

function track(obj) {
  live.add(obj);
  if (!ticking) {
    ticking = true;
    gsap.ticker.add(frame);
  }
}

function untrack(obj) {
  live.delete(obj);
  if (ticking && live.size === 0) {
    ticking = false;
    gsap.ticker.remove(frame);
  }
}

export function getLayer() {
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "agent-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    frame();
  }
  return layer;
}

// ── Cursor ──────────────────────────────────────────────────────
const ARROW = (color) => `
  <svg class="agent-cursor__arrow" viewBox="0 0 18 18" aria-hidden="true">
    <path d="M2 1.5 L2 15 L5.9 11.4 L8.6 16.8 L10.9 15.7 L8.3 10.4 L13.6 10.2 Z"
      fill="${color}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>
  </svg>`;

export class AgentCursor {
  constructor(agent) {
    this.agent = agent;
    this.state = "off"; // off | busy | idle
    this.pos = { x: -100, y: -100 };
    this.posFn = null;
    this._last = "";
    this.el = document.createElement("div");
    this.el.className = "agent-cursor";
    this.el.style.setProperty("--agent", agent.color);
    this.el.innerHTML = `<div class="agent-cursor__inner">${ARROW(agent.color)}<span class="agent-cursor__tag">${agent.name}</span></div>`;
    // Outer node: positioned by the ticker. Inner node: faded/scaled by GSAP.
    this.inner = this.el.firstElementChild;
    this.visible = false;
    getLayer().appendChild(this.el);
  }

  render() {
    if (this.posFn) {
      const p = this.posFn();
      if (p) this.pos = p;
    }
    const t = `translate3d(${this.pos.x.toFixed(1)}px,${this.pos.y.toFixed(1)}px,0)`;
    if (t !== this._last) {
      this.el.style.transform = t;
      this._last = t;
    }
  }

  /** Place instantly at a viewport point and start rendering. */
  placeAt(pt) {
    this.pos = { ...pt };
    this.posFn = null;
    track(this);
    this.render();
  }

  /** Tween from the current position to toFn() (viewport coords, re-evaluated
   *  every frame so it can follow a moving target). x and y use different
   *  eases, which bends the path into a natural curve. */
  moveTo(toFn, { duration = 0.5, easeX = "power2.inOut", easeY = "power3.out", then = null } = {}) {
    const ex = gsap.parseEase(easeX);
    const ey = gsap.parseEase(easeY);
    const seg = { p: 0 };
    let from = null;
    return gsap.to(seg, {
      p: 1,
      duration,
      ease: "none",
      onStart: () => {
        from = { ...this.pos };
        this.posFn = () => {
          const to = toFn();
          return {
            x: from.x + (to.x - from.x) * ex(seg.p),
            y: from.y + (to.y - from.y) * ey(seg.p),
          };
        };
      },
      onComplete: () => {
        this.posFn = toFn;
        if (then) then();
      },
    });
  }

  /** Kill any free-running motion (idle wander, fly-off, fades). */
  stop() {
    gsap.killTweensOf(this.inner);
    if (this._motion) this._motion.kill();
    this._motion = null;
  }

  /** Make visible (fade in) and start rendering. */
  show(duration = 0.2) {
    this.visible = true;
    track(this);
    return gsap.to(this.inner, { opacity: 1, scale: 1, duration, overwrite: "auto" });
  }

  hide(duration = 0.25) {
    this.stop();
    this.state = "off";
    gsap.to(this.inner, {
      opacity: 0,
      scale: 0.6,
      duration,
      onComplete: () => {
        if (this.state !== "off") return;
        this.visible = false;
        this.posFn = null;
        untrack(this);
      },
    });
  }
}

// ── Selection box ───────────────────────────────────────────────
// Sized once to the target (and again only on resize). Its growth from
// the cursor's start corner is drawn with transforms on 4 edges, 4
// handles and a fill, driven by `p` (0 → 1).
export class SelectionBox {
  constructor(label, rectFn) {
    this.rectFn = rectFn;
    this.p = 0;
    this.w = -1;
    this.h = -1;
    this.el = document.createElement("div");
    this.el.className = "sel-box";
    this.el.innerHTML = `
      <div class="sel-fill"></div>
      <div class="sel-edge-h" data-e="t"></div>
      <div class="sel-edge-h" data-e="b"></div>
      <div class="sel-edge-v" data-e="l"></div>
      <div class="sel-edge-v" data-e="r"></div>
      <div class="sel-handle" data-h="tl"></div>
      <div class="sel-handle" data-h="tr"></div>
      <div class="sel-handle" data-h="bl"></div>
      <div class="sel-handle" data-h="br"></div>
      <div class="sel-tab">${label}</div>`;
    const q = (s) => this.el.querySelector(s);
    this.parts = {
      fill: q(".sel-fill"),
      t: q('[data-e="t"]'),
      b: q('[data-e="b"]'),
      l: q('[data-e="l"]'),
      r: q('[data-e="r"]'),
      tr: q('[data-h="tr"]'),
      bl: q('[data-h="bl"]'),
      br: q('[data-h="br"]'),
    };
    this.tab = q(".sel-tab");
    getLayer().appendChild(this.el);
    track(this);
    this.render();
  }

  /** Viewport point of the growing corner (where the dragging cursor sits). */
  corner() {
    const r = this.rectFn();
    return { x: r.x + r.w * this.p, y: r.y + r.h * this.p };
  }

  render() {
    const r = this.rectFn();
    if (!r) return;
    const key = `${r.x.toFixed(1)}|${r.y.toFixed(1)}|${r.w}|${r.h}|${this.p}`;
    if (key === this._key) return; // nothing moved this frame
    this._key = key;
    this.el.style.transform = `translate3d(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px,0)`;
    if (r.w !== this.w || r.h !== this.h) {
      this.w = r.w;
      this.h = r.h;
      this.el.style.width = `${r.w}px`;
      this.el.style.height = `${r.h}px`;
    }
    const { p } = this;
    const W = r.w * p;
    const H = r.h * p;
    const P = this.parts;
    P.fill.style.transform = `scale(${p},${p})`;
    P.t.style.transform = `scaleX(${p})`;
    P.l.style.transform = `scaleY(${p})`;
    P.r.style.transform = `translateX(${Math.max(0, W - 1)}px) scaleY(${p})`;
    P.b.style.transform = `translateY(${Math.max(0, H - 1)}px) scaleX(${p})`;
    P.tr.style.transform = `translateX(${W}px)`;
    P.bl.style.transform = `translateY(${H}px)`;
    P.br.style.transform = `translate(${W}px,${H}px)`;
  }

  destroy() {
    gsap.killTweensOf([this, this.el, this.tab]);
    untrack(this);
    this.el.remove();
  }
}
