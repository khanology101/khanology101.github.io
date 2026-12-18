import { profile } from "../content.js";
import emailjs from "@emailjs/browser";
import { eyebrow, headline } from "./ui.js";

const ICONS = {
  email: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21H9.5V9.75Z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
};

function linkRow(href, icon, label, value, external) {
  return `<a href="${href}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}
    class="group flex items-center gap-4 py-4 border-b border-line font-mono text-xs sm:text-sm uppercase tracking-wider text-text/85 hover:text-accent transition-colors">
    <span class="text-accent">${icon}</span>
    <span class="text-muted w-20 shrink-0">${label}</span>
    <span class="truncate min-w-0">${value}</span>
    <span class="ml-auto text-muted group-hover:text-accent">↗</span>
  </a>`;
}

export function renderContact(container, contact) {
  const L = contact.formLabels;
  container.innerHTML = `
    <div class="wrap py-24 sm:py-32">
      ${eyebrow(contact.eyebrow, "contact.eyebrow")}
      <div class="mt-5 mb-6">${headline(contact.headline, "contact.title")}</div>
      <p class="text-muted text-base sm:text-lg max-w-md mb-14 sm:mb-16" data-build="contact.intro">${contact.intro}</p>

      <div class="grid lg:grid-cols-[1.25fr_1fr_auto] gap-12 lg:gap-14 items-start">
        <form id="contact-form" class="space-y-5" data-build="contact.form">
          <div class="grid sm:grid-cols-2 gap-5">
            <div>
              <label class="label text-muted block mb-2" for="name">${L.name}</label>
              <input id="name" name="name" type="text" required autocomplete="name" class="field" />
            </div>
            <div>
              <label class="label text-muted block mb-2" for="email">${L.email}</label>
              <input id="email" name="email" type="email" required autocomplete="email" class="field" />
            </div>
          </div>
          <div>
            <label class="label text-muted block mb-2" for="message">${L.message}</label>
            <textarea id="message" name="Message" rows="5" required class="field resize-y"></textarea>
          </div>
          <button type="submit" class="btn-accent w-full justify-center disabled:opacity-60 disabled:cursor-wait">
            ${L.submit}
          </button>
          <p id="contact-status" class="font-mono text-xs text-muted text-center min-h-[1.25rem]" aria-live="polite"></p>
        </form>

        <div data-build="contact.links">
          <p class="label text-accent mb-2">${contact.linksLabel}</p>
          <div class="border-t border-line">
            ${profile.links.email ? linkRow(`mailto:${profile.links.email}`, ICONS.email, contact.linkLabels.email, profile.links.email, false) : ""}
            ${profile.links.linkedin ? linkRow(profile.links.linkedin, ICONS.linkedin, contact.linkLabels.linkedin, profile.links.linkedin.match(/\/in\/([^/?]+)/)?.[1] ?? "linkedin", true) : ""}
            ${profile.links.github ? linkRow(profile.links.github, ICONS.github, contact.linkLabels.github, profile.links.github.replace(/^https?:\/\/(www\.)?/, ""), true) : ""}
          </div>
          <p class="label text-muted mt-5">${contact.location}</p>
        </div>

        <div class="hidden lg:block pt-1">
          <p class="display text-text text-4xl xl:text-5xl text-right" data-build="contact.shipit" data-build-type="headline">
            ${contact.sideNote.map((l, i) => `<span class="line block ${i ? "text-accent" : ""}">${l}</span>`).join("")}
          </p>
        </div>
      </div>
    </div>
  `;

  // Placeholder submit handler — wire this up to EmailJS or Formspree.
  // See README.md for setup instructions.
 const EMAILJS_SERVICE_ID = "service_wid6thn";
  const EMAILJS_TEMPLATE_ID = "template_nash0hu";
  const EMAILJS_PUBLIC_KEY = "_Bnr-MS8EAlI_aMS0";

  const form = container.querySelector("#contact-form");
  const status = container.querySelector("#contact-status");
  const submitBtn = form.querySelector("button[type='submit']");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const templateParams = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    submitBtn.disabled = true;
    status.textContent = "sending...";

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(() => {
        status.textContent = "Message sent! Thanks!";
        form.reset();
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        status.textContent = "Something went wrong — Please try again, or email me directly.";
      })
      .finally(() => {
        submitBtn.disabled = false;
      });
  });
}
