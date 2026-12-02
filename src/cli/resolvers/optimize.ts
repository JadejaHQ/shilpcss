import { isAbsolute } from "node:path";

import { folderExists } from "@cli/lib/utils";
import type {
  ResolveOptimizeConfigResult,
  ResolveOptimizeConfigOptions
} from "@cli/types/commands";

/* ============================================================================================= */

/**
 * Resolves the optimize configuration.
 * @param config The optimize configuration to resolve.
 * @returns A promise resolving to the resolved optimize configuration.
 */
export const resolveOptimizeConfig = async ({
  config
}: ResolveOptimizeConfigOptions): Promise<ResolveOptimizeConfigResult> => {
  //
  if (typeof config.dist !== "string" || !isAbsolute(config.dist)) {
    throw new TypeError("[Shilp CSS] `shilpConfig.dist` must be an absolute path.");
  }

  if (!(await folderExists(config.dist))) {
    throw new Error(`[Shilp CSS] Distribution directory "${config.dist}" does not exist.`);
  }

  const hasPurge = Boolean(config.purge);
  const hasTransform = Boolean(config.transform);
  let hasCompression = Boolean(config.compression);

  const compressionOptions =
    config.compression && typeof config.compression === "object" ? config.compression : {};

  const compressionReport =
    hasCompression && ("report" in compressionOptions ? Boolean(compressionOptions.report) : true);

  const saveCompressedFiles = Boolean(compressionOptions.saveFiles);

  hasCompression = hasCompression && (compressionReport || saveCompressedFiles);

  return {
    config,
    hasPurge,
    hasTransform,
    hasCompression,
    compressionReport,
    saveCompressedFiles,
    shouldRun: hasPurge || hasTransform || hasCompression
  };
};
