import { defineConfig } from "vite";
import { site } from "./src/content.js";

const escapeAttr = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Fills %SITE_TITLE% / %SITE_DESCRIPTION% in index.html from content.js,
// so the page meta has the same single source of truth as the copy.
const injectMeta = {
  name: "inject-site-meta",
  transformIndexHtml(html) {
    return html
      .replaceAll("%SITE_TITLE%", escapeAttr(site.metaTitle))
      .replaceAll("%SITE_DESCRIPTION%", escapeAttr(site.metaDescription));
  },
};

export default defineConfig({
  root: ".",
  base: "./",
  publicDir: "public",
  plugins: [injectMeta],
  server: {
    port: 5173,
    host: true,
    open: true,
  },
  build: {
    outDir: "dist",
  },
});
