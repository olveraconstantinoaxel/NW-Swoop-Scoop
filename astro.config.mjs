import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { loadEnv } from "vite";

import cloudflare from "@astrojs/cloudflare";

// Define PUBLIC_SITE_URL in .env (e.g. https://tudominio.com) so Astro can emit
// import.meta.env.SITE, canonical URLs, and Open Graph links correctly.
//
// Must be a plain object: Astro merges the config with `{ ...exported }`. If you
// export a function (like Vite’s callback style), integrations are dropped and
// React components fail with NoMatchingRenderer.
const mode =
  process.env.NODE_ENV === "production" ? "production" : "development";
const env = loadEnv(mode, process.cwd(), "");

export default defineConfig({
  site: env.PUBLIC_SITE_URL || undefined,
  integrations: [react()],
  adapter: cloudflare()
});