import { defineConfig } from "astro/config";

export default defineConfig({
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
