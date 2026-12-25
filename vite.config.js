import { cpSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/space-tourism/",
  plugins: [
    tailwindcss(),
    {
      name: "copy-space-tourism-assets",
      writeBundle() {
        cpSync(resolve("assets"), resolve("dist/assets"), { recursive: true });
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        home: resolve("index.html"),
        destination: resolve("index.destination.html"),
        crew: resolve("index.crew.html"),
        technology: resolve("index.technology.html"),
      },
    },
  },
});
