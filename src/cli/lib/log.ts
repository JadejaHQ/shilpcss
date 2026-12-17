import type { EndCompressionLogOptions, EndLogOptions } from "@cli/types/log";

/* ============================================================================================= */

/**
 * Logs the start of the optimization process.
 * @returns The start time in milliseconds.
 */
export const startLog = (): number => {
  //
  console.log("[Shilp CSS] Optimization started...");

  return Date.now();
};

/* ============================================================================================= */

/**
 * Logs the end of the optimization process.
 * @param options The options for logging the end of the optimization.
 * @param options.startTime The start time in milliseconds.
 * @param options.finalStats The final statistics.
 * @param options.stageStats The stage statistics.
 */
export const endLog = ({ startTime, finalStats, stageStats }: EndLogOptions): void => {
  //
  const endTime = Date.now();

  console.log("");
  console.table(
    stageStats.map((stage) => ({
      Stage: stage.Stage,
      Tool: stage.Tool,
      Before: stage.Before,
      After: stage.After,
      Difference: stage.Difference
    }))
  );

  console.log(
    `\n[Shilp CSS] ${finalStats.before} → ${finalStats.after} (${finalStats.diff}, ${finalStats.diffPercent})`
  );

  console.log(`[Shilp CSS] Optimization completed in ${endTime - startTime}ms.`);
};

/* ============================================================================================= */

/**
 * Logs the start of the compression process.
 * @returns The start time in milliseconds.
 */
export const startCompressionLog = (): number => {
  //
  console.log(`\n${"-".repeat(64)}\n`);
  console.log("[Shilp CSS] Compression started...");

  return Date.now();
};

/* ============================================================================================= */

/**
 * Logs the end of the compression process.
 * @param options The options for logging the end of the compression.
 * @param options.startTime The start time in milliseconds.
 * @param options.stats The compression statistics.
 * @param options.report Whether to report the compression statistics.
 * @param options.saveFiles Whether to save the compressed files.
 */
export const endCompressionLog = ({
  startTime,
  stats,
  report,
  saveFiles
}: EndCompressionLogOptions): void => {
  //
  const endTime = Date.now();

  if (saveFiles) {
    console.log(
      "[Shilp CSS] Compressed files (`.gz` and `.br`) are saved in the same folder as bundled css files."
    );
  }

  console.log(`[Shilp CSS] Compression completed in ${endTime - startTime}ms.`);

  if (report) {
    console.log("\n[Shilp CSS] COMPRESSION REPORT");
    console.log("[Shilp CSS] Optimized CSS can be even smaller during network delivery.");

    console.log("");
    console.table(
      Object.entries(stats).map(([key, value]) => ({
        Compression: key[0].toLocaleUpperCase() + key.slice(1),
        Before: value.before,
        After: value.after,
        Difference: `(${value.diff}, ${value.diffPercent})`
      }))
    );

    console.log(
      "\n[Shilp CSS] NOTE:\n- Optimized CSS remains unchanged on disk.\n- Gzip and Brotli are compression formats that your hosting server or CDN can use to reduce the amount of data transferred (bandwidth usage) to browsers.\n- These are estimated compression sizes.\n- Actual bandwidth savings depend on your hosting, server and CDN configuration.\n- Generating compressed files alone does not enable HTTP compression."
    );

    console.log(
      "\n[Shilp CSS] Deployment Tip:\n- Check whether your hosting provider or server supports automatic Gzip/Brotli compression.\n  - Platforms such as Vercel, Netlify, Render and Cloudflare may handle compression for you, depending on their configuration and delivery setup.\n  - For custom deployments, ensure your server or CDN is configured to serve compressed resources.\n- Alternatively, you can generate pre-compressed `.gz` and `.br` files and configure your server to serve them.\n  - set `shilpConfig.compression.saveFiles` to `true`."
    );
  }
};
