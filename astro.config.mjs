import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

const base = process.env.BASE_PATH ?? "/portfolio";
const site = process.env.SITE_URL ?? "https://moiendev.github.io";

export default defineConfig({
  site,
  base,
  integrations: [react(), tailwind()],
  output: "static",
});
