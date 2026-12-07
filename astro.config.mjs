import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.neo-clean.fr",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    sitemap({
      filter: (page) => !["/merci/", "/recrutement/"].some((p) => page.includes(p)),
    }),
  ],
});
