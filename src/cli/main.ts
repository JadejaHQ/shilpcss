#!/usr/bin/env node

/* ============================================================================================= */

import optimize from "@cli/optimize";
import { cac } from "cac";

import packageJson from "../../package.json";

/* ============================================================================================= */

const cli = cac("shilpcss");

const fail = (error: unknown): void => {
  const message = error instanceof Error ? error.message : String(error);

  console.error(message.startsWith("[Shilp CSS]") ? message : `[Shilp CSS] ${message}`);
  process.exitCode = 1;
};

const run = async (action: () => Promise<void>): Promise<void> => {
  try {
    await action();
  } catch (error) {
    fail(error);
  }
};

cli
  .command(
    "optimize",
    "Optimizes the CSS files in the project based on the provided configuration."
  )
  .option("--config <path>", "Shilp CSS config file (`./shilp.config.{ts,js}`)")
  .action(async ({ config }) => {
    await run(async () => {
      if (typeof config !== "string" || config.trim() === "") {
        throw new Error("Missing required option `--config <path>`.");
      }

      await optimize({ path: config });
    });
  });

cli.help();
cli.version(packageJson.version);
cli.parse();
