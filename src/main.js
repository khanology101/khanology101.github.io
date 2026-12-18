import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  profile,
  hero,
  work,
  stack,
  experience,
  experienceSection,
  about,
  skills,
  projects,
  contact,
  site,
} from "./content.js";
import { renderNav, setActiveNav } from "./sections/nav.js";
import { renderStatusBar, setStatus } from "./sections/statusBar.js";
import { renderHero } from "./sections/hero.js";
import { renderProjects } from "./sections/projects.js";
import { renderStack } from "./sections/stack.js";
import { renderExperience } from "./sections/experience.js";
import { renderAbout } from "./sections/about.js";
import { renderContact } from "./sections/contact.js";
import { renderFooter } from "./sections/footer.js";
import { createAgentBuild } from "./utils/agentBuild.js";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Content is hidden for the build ONLY through this class. Reduced
// motion never gets it, so everything renders in its final state.
if (!reducedMotion) root.classList.add("js-build");

const $ = (id) => document.getElementById(id);
const navEl = $("nav");
const statusEl = $("status-bar");

// ── Mount everything from content.js ────────────────────────────
renderNav(navEl, site);
renderStatusBar(statusEl, site);
renderHero($("hero"), profile, hero);
renderProjects($("work"), projects, work, site);
renderStack($("stack"), skills, stack);
renderExperience($("experience"), experience, experienceSection);
renderAbout($("about"), about, skills);
renderContact($("contact"), contact);
renderFooter($("footer"), site);

// ── Status bar + nav state ──────────────────────────────────────
const sectionMeta = Object.fromEntries(site.sections.map((s) => [s.id, s]));
let engine = null;
let statusId = "hero";

function renderStatus() {
  const meta = sectionMeta[statusId];
  if (!meta) return;
  const building = engine && engine.active && engine.active.def.id === statusId;
  const done = reducedMotion || (!building && engine && engine.isBuilt(statusId));
  setStatus(statusEl, site, { name: meta.status, done });
}

site.sections.forEach((s) => {
  const el = $(s.id);
  if (!el) return;
  ScrollTrigger.create({
    trigger: el,
    start: "top center",
    end: "bottom center",
    onToggle: (self) => {
      if (!self.isActive) return;
      setActiveNav(navEl, s.nav ? s.id : s.navFor);
      statusId = s.id;
      renderStatus();
    },
  });
});
setActiveNav(navEl, "hero");
renderStatus();

// ── Agent build ─────────────────────────────────────────────────
function fontsReady(timeout = 1000) {
  if (!document.fonts || !document.fonts.ready) return Promise.resolve();
  return Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, timeout))]);
}

if (!reducedMotion) {
  try {
    engine = createAgentBuild({
      agents: site.agents,
      onStart: (id) => {
        statusId = id;
        renderStatus();
      },
      onDone: () => renderStatus(),
    });

    const defs = site.sections
      .map((s) => ({ id: s.id, el: $(s.id) }))
      .filter((d) => d.el);
    const heroDef = defs.find((d) => d.id === "hero");
    heroDef.auto = true;
    // The hero build also constructs the nav pill and the status bar.
    heroDef.extra = [navEl.querySelector("[data-build]"), statusEl.querySelector("[data-build]")];

    fontsReady().then(() => {
      try {
        ScrollTrigger.refresh();
        engine.build(heroDef);
        engine.observe(defs);
      } catch (err) {
        fail(err);
      }
    });
  } catch (err) {
    fail(err);
  }
}

// If anything in the build breaks, show the finished page instead.
function fail(err) {
  console.error("Agent build disabled:", err);
  root.classList.remove("js-build");
  gsap.killTweensOf("*");
  document.querySelectorAll("[data-build]").forEach((el) => el.classList.add("is-built"));
  gsap.set("[data-build], [data-build] .line, [data-chip]", { clearProps: "opacity,transform,clipPath" });
  const layer = document.getElementById("agent-layer");
  if (layer) layer.remove();
  document.querySelectorAll(".blueprint").forEach((b) => b.remove());
}
