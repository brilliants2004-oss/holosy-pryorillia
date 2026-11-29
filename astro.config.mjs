// @ts-check
import { defineConfig } from "astro/config";

const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site: process.env.SITE_URL || "https://golosi-prioryllia.pages.dev",
  base,
  trailingSlash: "always",
  i18n: {
    defaultLocale: "uk",
    locales: ["uk", "en", "nl"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
