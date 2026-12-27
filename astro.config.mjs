import { defineConfig } from "astro/config";

export default defineConfig({
  trailingSlash: "always",
  markdown: {
    shikiConfig: {
      themes: {
        light: "ayu-light",
        dark: "ayu-dark",
      },
      defaultColor: false,
    },
  },
});
