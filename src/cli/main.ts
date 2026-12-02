#!/usr/bin/env node

/* ============================================================================================= */

import optimize from "@cli/optimize";
import installSkills, { listSkills } from "@cli/skills";
import { cac } from "cac";

import packageJson from "../../package.json";

/* ============================================================================================= */

const cli = cac("shilpcss");

cli
  .command(
    "optimize",
    "Optimizes the CSS files in the project based on the provided configuration."
  )
  .option("--config <path>", "Shilp CSS config file (`./shilp.config.{ts,js}`)")
  .action(async ({ config }) => {
    await optimize({ path: config });
  });

cli
  .command("skills <action>", "Manage skills (list, install)")
  .option("--config <path>", "Shilp CSS config file (`./shilp.config.{ts,js}`)")
  .action(async (action, { config }) => {
    switch (action) {
      case "install":
        await installSkills({ path: config });
        break;
      case "list":
        await listSkills();
        break;
      default:
        console.log(`Unknown action: ${action}`);
        break;
    }
  });

cli.help();
cli.version(packageJson.version);
cli.parse();
