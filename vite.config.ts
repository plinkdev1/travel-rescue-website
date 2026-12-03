import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Static site. The script and styles are inlined into index.html so a build opens
// straight from a folder (double-click index.html) as well as from any static host;
// images stay as files next to it in img/.
export default defineConfig({
  plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })],
  base: "./",
});
