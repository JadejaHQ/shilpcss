import { isAbsolute, join } from "node:path";

import { folderExists } from "@cli/lib/utils";
import type { ResolveSkillsConfigOptions, ResolveSkillsConfigResult } from "@cli/types/commands";

/* ============================================================================================= */

export const resolveSkillsConfig = async ({
  config,
  availableSkillsPath
}: ResolveSkillsConfigOptions): Promise<ResolveSkillsConfigResult | undefined> => {
  //
  const skills = config.skills;

  if (!skills) return;

  if (typeof skills !== "object" || Array.isArray(skills)) {
    throw new TypeError("[Shilp CSS] `shilpConfig.skills` must be an object.");
  }

  if (typeof skills.destination !== "string" || !isAbsolute(skills.destination)) {
    throw new TypeError("[Shilp CSS] `shilpConfig.skills.destination` must be an absolute path.");
  }

  if (!(await folderExists(skills.destination))) {
    throw new Error(
      `[Shilp CSS] Skills destination folder "${skills.destination}" does not exist.`
    );
  }

  if (!Array.isArray(skills.pick)) {
    throw new TypeError("[Shilp CSS] `shilpConfig.skills.pick` must be an array.");
  }

  if (skills.pick.length === 0) return;

  const skippedSkills: string[] = [];
  const pickedSkills: ResolveSkillsConfigResult["picked"] = [];

  for (const skill of skills.pick) {
    //
    if (!(await folderExists(join(availableSkillsPath, skill)))) {
      skippedSkills.push(skill);
      continue;
    }

    pickedSkills.push({
      source: join(availableSkillsPath, skill),
      destination: join(skills.destination, skill),
      name: skill
    });
  }

  if (skippedSkills.length > 0) {
    console.warn(
      `\n[Shilp CSS] The following skills were skipped because they do not exist in the available skills directory:\n${skippedSkills.join(
        ", "
      )}`
    );
  }

  if (pickedSkills.length === 0) return;

  return {
    destination: skills.destination,
    picked: pickedSkills
  };
};
