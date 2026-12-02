import { resolve } from "node:path";

import { compression } from "@cli/lib/compression";
import { getConfigFile } from "@cli/lib/config";
import { getFiles, saveFiles } from "@cli/lib/files";
import { endCompressionLog, endLog, startCompressionLog, startLog } from "@cli/lib/log";
import { resolveOptimizeConfig } from "@cli/resolvers/optimize";
import { resolveStages } from "@cli/stages";
import { OptimizeOptions } from "@cli/types/commands";

/* ============================================================================================= */

/**
 * Optimizes the CSS files based on the provided configuration.
 * @param options The options for optimization.
 * @param options.path The path to the configuration file.
 */
const optimize = async ({ path }: OptimizeOptions): Promise<void> => {
  //

  /* 1. Start logging */
  const startTime = startLog();

  /* 2. Get the config */
  const configPath = resolve(path);
  const configFile = await getConfigFile({ path: configPath });

  /* 3. Resolve the config */
  const {
    config,
    hasPurge,
    hasTransform,
    hasCompression,
    compressionReport,
    saveCompressedFiles,
    shouldRun
  } = await resolveOptimizeConfig({ config: configFile });

  if (!shouldRun) {
    console.log(`[Shilp CSS] No optimization options found in config file "${configPath}".`);
    return;
  }

  /* 4. Optimize CSS */
  const { contentFiles, cssFiles } = await getFiles({ config });

  const {
    cssFiles: resolvedCssFiles,
    finalStats,
    stageStats
  } = await resolveStages({
    config,
    hasPurge,
    hasTransform,
    contentFiles,
    cssFiles
  });

  /* 5. Save Files and Log the optimization results */
  if (stageStats.length > 0) {
    //
    await saveFiles(resolvedCssFiles);

    endLog({ startTime, finalStats, stageStats });
  }

  /* 6. Compression */
  if (hasCompression) {
    //
    const compressionStartTime = startCompressionLog();

    const { compressedFiles, stats } = await compression({
      cssFiles: resolvedCssFiles,
      finalStats
    });

    if (saveCompressedFiles) {
      await saveFiles(compressedFiles.gzip);
      await saveFiles(compressedFiles.brotli);
    }

    endCompressionLog({
      startTime: compressionStartTime,
      report: compressionReport,
      saveFiles: saveCompressedFiles,
      stats
    });

    console.log(`\n${"-".repeat(64)}\n`);
    console.log(`[Shilp CSS] Completed in ${Date.now() - startTime}ms.`);
  }
};

/* ============================================================================================= */

export default optimize;
