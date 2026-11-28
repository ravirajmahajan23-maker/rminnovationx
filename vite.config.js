import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative paths keep this project portable to a GitHub Pages repository.
  base: "./"
});
