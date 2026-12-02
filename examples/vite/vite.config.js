import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
/** @type {import('vite').UserConfig} */
export default defineConfig({
  //
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],

  build: {
    minify: "oxc",
    cssMinify: false, // this will be handled by Shilp CSS CLI
    target: "baseline-widely-available",
    emptyOutDir: true,
    outDir: "dist"
  },

  css: {
    transformer: "lightningcss",
    preprocessorOptions: {
      // Uses `sass-embedded` if installed, otherwise uses `sass`.
      scss: {
        // log `@debug` messages
        logger: {
          debug: (msg) => {
            console.log("[SCSS DEBUG]", msg);
          }
        }
      }
    }
  }
});
