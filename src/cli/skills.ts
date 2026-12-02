import { cp, readFile, readdir } from "node:fs/promises";
import { join, resolve } from "node:path";

import { getConfigFile } from "@cli/lib/config";
import { resolveSkillsConfig } from "@cli/resolvers/skills";
import { SkillsOptions } from "@cli/types/commands";
import frontMatter from "front-matter";

/* ============================================================================================= */

/**
 * Installs the selected skills from the packaged skills directory to the specified destination.
 * @param options The options for installing skills.
 * @param options.path The path to the configuration file.
 */
const installSkills = async ({ path }: SkillsOptions): Promise<void> => {
  //

  // NOTE: path as per "dist" folder structure after build
  const availableSkillsPath = join(import.meta.dirname, "skills");

  /* 1. Get the config */
  const configPath = resolve(path);
  const configFile = await getConfigFile({ path: configPath });

  /* 2. Resolve the skills configuration */
  const skills = await resolveSkillsConfig({ config: configFile, availableSkillsPath });

  if (!skills) {
    console.log("\n[Shilp CSS] No skills selected.\n");
    return;
  }

  /* 3. Install the selected skills */
  for (const skill of skills.picked) {
    await cp(skill.source, skill.destination, {
      recursive: true,
      force: true
    });
  }

  const picked = Object.values(skills.picked).map((skill) => {
    return skill.name;
  });

  console.log(
    `\n[Shilp CSS] Installed ${picked.length} skill${picked.length > 1 ? "s" : ""} to "${skills.destination}".\n${picked.join(", ")}`
  );

  // add empty line
  console.log("");
};

/* ============================================================================================= */

/**
 * Lists the skills included in the package.
 */
export const listSkills = async (): Promise<void> => {
  //

  // NOTE: path as per "dist" folder structure after build
  const availableSkillsPath = join(import.meta.dirname, "skills");

  const entries = await readdir(availableSkillsPath, { withFileTypes: true });
  const skills: {
    name: string;
    description: string;
    metadata: {
      version: string | number;
      author: string;
    };
  }[] = [];

  for (const entry of entries) {
    //
    if (!entry.isDirectory()) continue;

    const skillDirectory = join(availableSkillsPath, entry.name);

    const files = await readdir(skillDirectory);
    if (!files.includes("SKILL.md")) continue;

    const skillFile = await readFile(join(skillDirectory, "SKILL.md"), "utf8");

    if (!skillFile) continue;

    const fm = frontMatter(skillFile);

    if (!fm || typeof fm !== "object" || Array.isArray(fm)) continue;

    const { name, description, metadata } = fm.attributes as (typeof skills)[0];

    skills.push({
      name,
      description: description.replace(/\s+/g, " ").trim(),
      metadata
    });
  }

  console.log("\n[Shilp CSS] Available skills:");
  console.log("-".repeat(64));

  for (const skill of skills.sort((a, b) => a.name.localeCompare(b.name))) {
    console.log("");
    console.log(`${skill.name} (${skill.metadata.version})\n- ${skill.description}`);
  }

  // add empty line
  console.log("");
};

/* ============================================================================================= */

export default installSkills;
