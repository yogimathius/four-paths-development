// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import { remarkSiteTokens } from "./src/lib/site-tokens.ts";

export default defineConfig({
  site: "https://fourpaths.ca",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  // Hidden apps keep their store-facing legal pages, but their app page stays out of search.
  integrations: [
    sitemap({ filter: (page) => !["/apps/forge-5x5", "/apps/tiny-potion-shop"].some((path) => page.endsWith(path)) }),
  ],
  markdown: { processor: unified({ remarkPlugins: [remarkSiteTokens] }) },
});
