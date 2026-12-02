import type { CompressionOutput } from "@cli/types/compression";
import type { StageStats, Stats } from "@cli/types/stats";

/* ============================================================================================= */

export interface EndLogOptions {
  startTime: number;
  finalStats: Stats;
  stageStats: StageStats[];
}

export interface EndCompressionLogOptions {
  startTime: number;
  report: boolean;
  stats: CompressionOutput["stats"];
  saveFiles: boolean;
}
