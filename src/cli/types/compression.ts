import type { ShilpCSSConfig } from "@cli/types/config";
import type { CSSFiles } from "@cli/types/files";
import type { ResolveStagesResult } from "@cli/types/stages";
import type { Stats } from "@cli/types/stats";

/* ============================================================================================= */

export interface CompressionOptions {
  cssFiles: CSSFiles;
  finalStats: ResolveStagesResult["finalStats"];
  options?: ShilpCSSConfig["compression"];
}

export type CompressedFiles = Record<string, Buffer>;

export interface CompressionOutput {
  compressedFiles: {
    gzip: CompressedFiles;
    brotli: CompressedFiles;
  };
  stats: {
    gzip: Stats;
    brotli: Stats;
  };
}
