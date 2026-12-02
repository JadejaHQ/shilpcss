import type { ShilpCSSConfig } from "@cli/types/config";
import type { ContentFiles, CSSFiles } from "@cli/types/files";
import type { StageStats, Stats } from "@cli/types/stats";

/* ============================================================================================= */

export interface ResolveStagesOptions {
  config: ShilpCSSConfig;
  hasPurge: boolean;
  hasTransform: boolean;
  contentFiles: ContentFiles;
  cssFiles: CSSFiles;
}

export interface ResolveStagesResult {
  finalStats: Stats;
  stageStats: StageStats[];
  cssFiles: CSSFiles;
}

/* ============================================================================================= */

export interface PurgeOptions {
  contentFiles: ContentFiles;
  cssFiles: CSSFiles;
  options?: ShilpCSSConfig["purge"];
}

export interface PurgeResult {
  after: number;
  before: number;
  cssFiles: CSSFiles;
}

/* ============================================================================================= */

export interface TransformOptions {
  cssFiles: CSSFiles;
  options?: ShilpCSSConfig["transform"];
}

export interface TransformResult {
  before: number;
  after: number;
  cssFiles: CSSFiles;
}
