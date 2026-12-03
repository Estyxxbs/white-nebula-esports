import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.PUBLIC_BASE ?? "/",
  vite: {
    plugins: [tailwindcss()],
  },
});
