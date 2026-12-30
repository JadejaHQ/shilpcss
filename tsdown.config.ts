import { defineConfig } from "tsdown";
import type { UserConfig } from "tsdown";

/* ============================================================================================= */

const tsDownConfig: UserConfig = defineConfig({
  entry: {
    cli: "src/cli/main.ts",
    types: "src/cli/types/index.ts"
  },
  clean: true,
  copy: [
    { from: "src/scss", to: "dist" },
    { from: "src/skills", to: "dist" }
  ],
  deps: {
    neverBundle: true,
    alwaysBundle: [/^@cli\//]
  },
  dts: {
    sourcemap: false,
    resolver: "oxc"
  },
  exports: false,
  failOnWarn: true,
  format: "esm",
  fixedExtension: false,
  logLevel: "warn",
  minify: true,
  outDir: "./dist",
  platform: "node",
  shims: false,
  sourcemap: false,
  target: "baseline-widely-available",
  treeshake: true
});

/* ============================================================================================= */

export default tsDownConfig;
