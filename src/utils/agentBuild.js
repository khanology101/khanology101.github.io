// ─────────────────────────────────────────────────────────────
// "AI agents building the page"
//
// Each section gets ONE GSAP timeline, generated from the elements
// inside it marked with data-build="label" (+ optional
// data-build-type = headline | count | text | image | chips).
// Adding an element to a build = adding that attribute. Nothing else.
//
// Sequence per section: blueprint overlay fades in → 4-6 agent
// cursors fly in on curved paths → each drags a selection box over
// its targets → the target reveals as its box completes → box
// flashes and fades → overlay fades, cursors leave or go idle.
//
// Only transform / opacity / clip-path are animated. Content is hidden
// purely via the .js-build class on <html> (see style.css), so if any
// of this fails, removing that class shows everything.
// ─────────────────────────────────────────────────────────────
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AgentCursor, SelectionBox, view } from "./agentCursor.js";

/** Set true to rebuild a section every time it scrolls back into view. */
export const REPLAY_ON_REENTER = false;

const SETTINGS = {
  triggerStart: "top 70%",
  mobileQuery: "(max-width: 767px)",
  desktop: { minCursors: 4, maxCursors: 6, budget: 3.2, idle: 2 },
  mobile: { minCursors: 2, maxCursors: 3, budget: 2.0, idle: 0 },
  // Base durations (seconds) before scaling to the budget
  base: { fly: 0.55, move: 0.34, drag: 0.42, outro: 0.35 },
  // Content column (matches .wrap) used to keep idle cursors in the gutters
  contentMax: 1200,
  contentPad: 32,
};

// Which agent "owns" which kind of element (purely flavour; load-balanced)
const ROLE_FOR_TYPE = {
  headline: "Type",
  text: "Copy",
  image: "Images",
  count: "Motion",
  chips: "Layout",
};

// x / y ease pairs: different eases per axis bend each flight path differently
const CURVES = [
  ["power2.inOut", "power3.out"],
  ["power3.out", "power2.inOut"],
  ["sine.inOut", "power2.out"],
  ["power2.out", "sine.inOut"],
  ["power1.inOut", "power3.inOut"],
  ["power3.inOut", "power1.out"],
];

const rand = gsap.utils.random;
const clamp = (min, max, v) => Math.min(max, Math.max(min, v));
const isMobile = () => window.matchMedia(SETTINGS.mobileQuery).matches;
const typeOf = (el) => el.dataset.buildType || "text";

// ── Geometry ────────────────────────────────────────────────────
// Stored in document coords (or viewport coords for fixed elements),
// converted to viewport coords every frame, so scroll is free.
function isFixed(el) {
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (getComputedStyle(n).position === "fixed") return true;
  }
  return false;
}

function measure(el) {
  const r = el.getBoundingClientRect();
  const fixed = isFixed(el);
  const ty = Number(gsap.getProperty(el, "y")) || 0; // ignore our own reveal offset
  return {
    x: r.left,
    y: (fixed ? r.top : r.top + window.scrollY) - ty,
    w: Math.round(r.width),
    h: Math.round(r.height),
    fixed,
  };
}

const toView = (g) => ({ x: g.x, y: g.fixed ? g.y : g.y - view.scrollY, w: g.w, h: g.h });

function offscreenPoint(near, i) {
  const side = ["left", "right", "top", "right", "left", "bottom"][i % 6];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const y = clamp(-40, vh + 40, near.y + rand(-160, 160));
  const x = clamp(-40, vw + 40, near.x + rand(-220, 220));
  if (side === "left") return { x: -50, y };
  if (side === "right") return { x: vw + 30, y };
  if (side === "top") return { x, y: -50 };
  return { x, y: vh + 30 };
}

/** Gutter zones beside the content column where idle cursors may wander
 *  without covering text. Null when the viewport has no usable gutter. */
function idleZone() {
  if (isMobile()) return null;
  const vw = window.innerWidth;
  const contentLeft = (vw - Math.min(vw, SETTINGS.contentMax)) / 2 + SETTINGS.contentPad;
  if (contentLeft < 120) return null;
  return {
    left: [14, contentLeft - 100],
    right: [vw - contentLeft + 14, vw - 100],
    y: [window.innerHeight * 0.24, window.innerHeight * 0.7],
  };
}

// ── Count-up parsing ("307K", "0.769", "98%", "'26", "120.") ────
function parseCount(str) {
  const m = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s.exec(str || "");
  if (!m) return null;
  const [, pre, num, post] = m;
  const clean = num.replace(/,/g, "");
  const [intPart, decPart = ""] = clean.split(".");
  const value = parseFloat(clean);
  const padTo = intPart.length > 1 && intPart.startsWith("0") ? intPart.length : 0;
  const comma = num.includes(",");
  return {
    value,
    format(v) {
      let [i, d] = v.toFixed(decPart.length).split(".");
      if (padTo) i = i.padStart(padTo, "0");
      if (comma) i = Number(i).toLocaleString("en-US");
      return `${pre}${i}${d !== undefined ? `.${d}` : ""}${post}`;
    },
  };
}

function countNodes(el) {
  return el.matches("[data-count]") ? [el] : [...el.querySelectorAll("[data-count]")];
}

// ── Reveal tweens, one per build type ───────────────────────────
function revealTween(el) {
  switch (typeOf(el)) {
    case "headline": {
      const lines = el.querySelectorAll(".line");
      return gsap.fromTo(
        lines.length ? lines : el,
        { clipPath: "inset(-0.25em 100% -0.25em 0%)" },
        { clipPath: "inset(-0.25em 0% -0.25em 0%)", duration: 0.55, stagger: 0.13, ease: "power3.inOut" }
      );
    }
    case "count": {
      const tl = gsap.timeline();
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      countNodes(el).forEach((n) => {
        const parsed = parseCount(n.dataset.final);
        if (!parsed) return;
        const o = { v: 0 };
        tl.to(
          o,
          {
            v: parsed.value,
            duration: 0.8,
            ease: "power2.out",
            onUpdate: () => (n.textContent = parsed.format(o.v)),
          },
          0
        );
      });
      return tl;
    }
    case "image":
      return gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.out" }
      );
    case "chips": {
      const tl = gsap.timeline();
      const chips = el.querySelectorAll("[data-chip]");
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.12 });
      tl.fromTo(
        chips.length ? chips : el.children,
        { opacity: 0, scale: 0.6, transformOrigin: "0% 50%" },
        { opacity: 1, scale: 1, duration: 0.32, stagger: 0.035, ease: "back.out(2.2)" },
        0
      );
      // Optional level bars inside chips ([data-fill]="0-100") load up
      const fills = el.querySelectorAll("[data-fill]");
      if (fills.length) {
        tl.fromTo(
          fills,
          { scaleX: 0 },
          {
            scaleX: (i, t) => (Number(t.dataset.fill) || 0) / 100,
            duration: 0.9,
            stagger: 0.05,
            ease: "power3.out",
          },
          0.15
        );
      }
      return tl;
    }
    default:
      return gsap.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
  }
}

/** Put a target into its final, built state and drop every inline style
 *  the build added. Idempotent. */
function finalizeTarget(el) {
  const inner = [...el.querySelectorAll(".line, [data-chip], [data-fill]"), ...countNodes(el)];
  gsap.killTweensOf([el, ...inner]);
  el.classList.add("is-built");
  countNodes(el).forEach((n) => {
    if (n.dataset.final) n.textContent = n.dataset.final;
    n.style.minWidth = "";
  });
  gsap.set([el, ...inner], { clearProps: "opacity,transform,clipPath" });
}

function unbuildTarget(el) {
  el.classList.remove("is-built");
}

// ── Blueprint overlay ───────────────────────────────────────────
function layoutBlueprint(overlay, section, els) {
  const sr = section.getBoundingClientRect();
  overlay.innerHTML = els
    .map((el) => {
      const r = el.getBoundingClientRect();
      const ty = Number(gsap.getProperty(el, "y")) || 0;
      return `<div class="blueprint-wire" style="left:${r.left - sr.left}px;top:${
        r.top - sr.top - ty
      }px;width:${r.width}px;height:${r.height}px"><span>${el.dataset.build}</span></div>`;
    })
    .join("");
}

// ─────────────────────────────────────────────────────────────
// One section build
// ─────────────────────────────────────────────────────────────
class Build {
  constructor(engine, def) {
    this.engine = engine;
    this.def = def;
    this.done = false;
    this.boxes = [];
    this.cursors = [];
    this.geo = new Map();
    this.all = [...(def.extra || []), ...def.el.querySelectorAll("[data-build]")];
  }

  start() {
    const S = isMobile() ? SETTINGS.mobile : SETTINGS.desktop;
    // Targets that are actually rendered (display:none ones just get finalized)
    const targets = this.all.filter((el) => !el.classList.contains("is-built") && el.getClientRects().length);
    if (!targets.length) return this.finish(false);

    // Reserve count widths + remember final text before anything moves
    targets.forEach((el) =>
      countNodes(el).forEach((n) => {
        if (n.dataset.final === undefined) n.dataset.final = n.textContent.trim();
        n.style.minWidth = `${n.offsetWidth}px`;
      })
    );

    // 1. Measure (before any reveal tween applies an offset)
    targets.forEach((el) => this.geo.set(el, measure(el)));
    this.own = targets.filter((el) => this.def.el.contains(el));
    this.overlay = document.createElement("div");
    this.overlay.className = "blueprint";
    this.overlay.setAttribute("aria-hidden", "true");
    this.def.el.appendChild(this.overlay);
    layoutBlueprint(this.overlay, this.def.el, this.own);

    // 2. Crew: 4–6 agents desktop, ≤3 mobile
    const k = Math.min(targets.length, clamp(S.minCursors, S.maxCursors, Math.ceil(targets.length / 2)));
    this.cursors = this.engine.acquire(k, targets);
    const queues = this.assign(targets, this.cursors);

    // 3. Timing: scale so the whole build lands inside the budget
    const B = SETTINGS.base;
    const q = Math.max(...queues.map((x) => x.length));
    const est = 0.3 + B.fly + B.drag + (q - 1) * (B.move + B.drag + 0.06) + 0.2;
    const scale = clamp(0.45, 1, (S.budget - B.outro - 0.2) / est);

    const tl = gsap.timeline({ onComplete: () => this.finish(true) });
    this.tl = tl;
    tl.to(this.overlay, { opacity: 1, duration: 0.25 }, 0);

    let end = 0.4;
    this.cursors.forEach((c, ci) => {
      const queue = queues[ci];
      if (!queue.length) return;
      const speed = rand(0.85, 1.15) * scale;
      const [easeX, easeY] = CURVES[(ci + Math.floor(rand(0, 6))) % CURVES.length];
      let t = 0.06 + ci * 0.07 + rand(0, 0.06);

      // Fly in from off-screen (or from where an idle cursor already is)
      if (!c.visible) {
        const first = toView(this.geo.get(queue[0]));
        tl.call(() => c.placeAt(offscreenPoint(first, ci)), null, t);
      }
      tl.call(() => c.show(0.18), null, t);

      queue.forEach((el, qi) => {
        const rectFn = () => toView(this.geo.get(el));
        const box = new SelectionBox(el.dataset.build, rectFn);
        this.boxes.push(box);

        const moveDur = (qi === 0 ? B.fly : B.move) * speed;
        tl.add(c.moveTo(() => rectFn(), { duration: moveDur, easeX, easeY }), t);
        t += moveDur;

        const drag = B.drag * speed;
        tl.set(box.el, { opacity: 1 }, t);
        tl.to(box.tab, { opacity: 1, duration: 0.1 }, t);
        tl.to(
          box,
          {
            p: 1,
            duration: drag,
            ease: "power2.inOut",
            onStart: () => (c.posFn = () => box.corner()),
          },
          t
        );
        tl.add(revealTween(el), t + drag * 0.55);
        t += drag;

        // Flash once, then fade
        tl.to(box.el, { opacity: 0.2, duration: 0.07, yoyo: true, repeat: 1, ease: "none" }, t);
        tl.to(box.el, { opacity: 0, duration: 0.28 }, t + 0.16);
        t += 0.06;
      });
      end = Math.max(end, t + 0.2);
    });

    tl.to(this.overlay, { opacity: 0, duration: B.outro }, end);
  }

  /** Spread targets over cursors: prefer the agent whose role fits the
   *  element type, but never exceed an even share. Each queue then runs
   *  top-to-bottom so the paths read naturally. */
  assign(targets, cursors) {
    const cap = Math.ceil(targets.length / cursors.length);
    const queues = cursors.map(() => []);
    targets.forEach((el) => {
      const role = el.dataset.buildAgent || ROLE_FOR_TYPE[typeOf(el)];
      let idx = cursors.findIndex((c, i) => c.agent.name === role && queues[i].length < cap);
      if (idx < 0) {
        idx = queues.reduce((best, qq, i) => (qq.length < queues[best].length ? i : best), 0);
      }
      queues[idx].push(el);
    });
    queues.forEach((qq) => qq.sort((a, b) => this.geo.get(a).y - this.geo.get(b).y));
    return queues;
  }

  remeasure() {
    if (this.done) return;
    this.geo.forEach((_, el) => this.geo.set(el, measure(el)));
    if (this.overlay) layoutBlueprint(this.overlay, this.def.el, this.own);
  }

  /** natural = played to the end; false = fast-forwarded / skipped. */
  finish(natural) {
    if (this.done) return;
    this.done = true;
    if (this.tl) this.tl.kill();
    this.all.forEach(finalizeTarget);
    this.boxes.forEach((b) => b.destroy());
    this.boxes = [];
    if (this.overlay) {
      const ov = this.overlay;
      gsap.to(ov, { opacity: 0, duration: natural ? 0.01 : 0.2, onComplete: () => ov.remove() });
    }
    this.engine.release(this.cursors, natural);
    this.engine.finished(this);
  }
}

// ─────────────────────────────────────────────────────────────
// Engine: owns the 6 cursors, the triggers and the active build
// ─────────────────────────────────────────────────────────────
class Engine {
  constructor({ agents, onStart, onDone }) {
    this.cursors = agents.map((a) => new AgentCursor(a));
    this.onStart = onStart;
    this.onDone = onDone;
    this.active = null;
    this.built = new Set();

    // Click / key during a build → jump to the final state
    const ff = () => this.active && this.active.finish(false);
    window.addEventListener("pointerdown", ff, { capture: true, passive: true });
    window.addEventListener("keydown", ff, { capture: true });

    let t;
    window.addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(() => this.active && this.active.remeasure(), 120);
    });
  }

  isBuilt(id) {
    return this.built.has(id) && !(this.active && this.active.def.id === id);
  }

  build(def) {
    if (this.built.has(def.id)) return;
    if (this.active) this.active.finish(false); // one build at a time
    this.built.add(def.id);

    const b = new Build(this, def);
    const r = def.el.getBoundingClientRect();
    // Scrolled past it (or jumped): no show, just the final state.
    if (r.bottom < 0 || r.top > window.innerHeight) {
      b.finish(false);
      return;
    }
    this.active = b;
    if (this.onStart) this.onStart(def.id);
    b.start();
  }

  finished(b) {
    if (this.active === b) this.active = null;
    if (this.onDone) this.onDone(b.def.id);
  }

  /** Section scrolled fully out of view. */
  leave(def) {
    if (this.active && this.active.def === def) this.active.finish(false);
    if (REPLAY_ON_REENTER && this.built.has(def.id)) {
      this.built.delete(def.id);
      [...(def.extra || []), ...def.el.querySelectorAll("[data-build]")].forEach(unbuildTarget);
    }
  }

  acquire(k, targets) {
    // Role demand of this section, so the most relevant agents show up
    const demand = {};
    targets.forEach((el) => {
      const role = el.dataset.buildAgent || ROLE_FOR_TYPE[typeOf(el)];
      demand[role] = (demand[role] || 0) + 1;
    });
    const score = (c) => (c.state === "idle" ? 100 : 0) + (demand[c.agent.name] || 0);
    const picked = [...this.cursors].sort((a, b) => score(b) - score(a)).slice(0, k);
    picked.forEach((c) => {
      c.stop();
      c.state = "busy";
    });
    return picked;
  }

  release(cursors, natural) {
    const S = isMobile() ? SETTINGS.mobile : SETTINGS.desktop;
    const zone = natural ? idleZone() : null;
    let kept = 0;
    cursors.forEach((c, i) => {
      if (c.state !== "busy") return;
      if (zone && kept < S.idle) {
        this.wander(c, kept++ % 2 === 0 ? "left" : "right");
        return;
      }
      if (natural && i % 2 === 0) {
        // fly off
        c.state = "leaving";
        const out = offscreenPoint(c.pos, i + 1);
        c._motion = c.moveTo(() => out, {
          duration: rand(0.45, 0.6),
          easeX: "power2.in",
          easeY: "power1.in",
          then: () => c.hide(0.1),
        });
      } else {
        c.hide(natural ? 0.35 : 0.18); // dissolve
      }
    });
  }

  /** Idle "presence": drift slowly around a gutter, never over the content. */
  wander(c, side) {
    c.state = "idle";
    const step = () => {
      if (c.state !== "idle") return;
      const z = idleZone();
      if (!z) return c.hide(0.3);
      const xr = z[side];
      const target = { x: rand(xr[0], xr[1]), y: rand(z.y[0], z.y[1]) };
      c._motion = c.moveTo(() => target, {
        duration: rand(1.8, 3.2),
        easeX: "sine.inOut",
        easeY: "sine.inOut",
        then: () => {
          c._motion = gsap.delayedCall(rand(0.6, 2), step);
        },
      });
    };
    step();
  }

  /** Wire ScrollTriggers. Sections with auto:true are built by the caller. */
  observe(defs) {
    defs.forEach((def) => {
      if (!def.auto) {
        ScrollTrigger.create({
          trigger: def.el,
          start: SETTINGS.triggerStart,
          once: !REPLAY_ON_REENTER,
          onEnter: () => this.build(def),
        });
      }
      ScrollTrigger.create({
        trigger: def.el,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => this.leave(def),
        onLeaveBack: () => this.leave(def),
        onEnterBack: () => REPLAY_ON_REENTER && this.build(def),
      });
    });
  }
}

/**
 * @param {object} opts
 * @param {{name:string,color:string}[]} opts.agents
 * @param {(id:string)=>void} [opts.onStart]
 * @param {(id:string)=>void} [opts.onDone]
 */
export function createAgentBuild(opts) {
  return new Engine(opts);
}
