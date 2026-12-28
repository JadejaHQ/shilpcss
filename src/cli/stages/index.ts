import { getStats } from "@cli/lib/utils";
import { purge } from "@cli/stages/purge";
import { transform } from "@cli/stages/transform";
import type { ResolveStagesOptions, ResolveStagesResult } from "@cli/types/stages";
import type { StageStats } from "@cli/types/stats";

/* ============================================================================================= */

/**
 * Resolves the stages for processing CSS files.
 * @param options The options for resolving stages.
 * @param options.config The ShilpCSS config.
 * @param options.hasPurge Whether to include the purge stage.
 * @param options.hasTransform Whether to include the transform stage.
 * @param options.contentFiles The list of content files.
 * @param options.cssFiles The object of file path and content.
 * @returns The result of the stage processing.
 */
export const resolveStages = async ({
  config,
  hasPurge,
  hasTransform,
  contentFiles,
  cssFiles
}: ResolveStagesOptions): Promise<ResolveStagesResult> => {
  //
  const stageStats: StageStats[] = [];

  if (hasPurge && config.purge && contentFiles.length === 0) {
    throw new Error("[Shilp CSS] PurgeCSS is enabled, but no content files were found.");
  }

  if (Object.keys(cssFiles).length === 0) {
    throw new Error("[Shilp CSS] No CSS files found.");
  }

  const initialBytes = Object.values(cssFiles).reduce(
    (total, content) => total + Buffer.byteLength(content, "utf8"),
    0
  );

  if (hasPurge && config.purge) {
    //
    const purgeResult = await purge({
      contentFiles,
      cssFiles,
      options: typeof config.purge === "boolean" ? undefined : config.purge
    });

    Object.assign(cssFiles, purgeResult.cssFiles);

    const purgeStats = getStats(purgeResult.before, purgeResult.after);

    stageStats.push({
      Stage: "Purge",
      Tool: "Purge CSS",
      Before: purgeStats.before,
      After: purgeStats.after,
      Difference: `${purgeStats.diff} (${purgeStats.diffPercent})`,
      raw: purgeStats.raw
    });
  }

  if (hasTransform && config.transform) {
    //
    const transformResult = await transform({
      cssFiles,
      options: typeof config.transform === "boolean" ? undefined : config.transform
    });

    Object.assign(cssFiles, transformResult.cssFiles);

    const transformStats = getStats(transformResult.before, transformResult.after);

    stageStats.push({
      Stage: "Transform",
      Tool: "Lightning CSS",
      Before: transformStats.before,
      After: transformStats.after,
      Difference: `${transformStats.diff} (${transformStats.diffPercent})`,
      raw: transformStats.raw
    });
  }

  let finalStats = getStats(initialBytes, initialBytes);

  if (stageStats.length > 0) {
    finalStats = getStats(stageStats[0].raw.before, stageStats.at(-1)!.raw.after);
  }

  return {
    cssFiles,
    finalStats,
    stageStats
  };
};
