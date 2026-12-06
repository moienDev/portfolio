import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

const base = process.env.BASE_PATH ?? "/";
const site = process.env.SITE_URL ?? "https://portfolio.go.altare.global";

export default defineConfig({
  site,
  base,
  integrations: [react(), tailwind()],
  output: "static",
});
