import type { ShilpCSSConfig } from "@cli/types/config";

/* ============================================================================================= */

export interface OptimizeOptions {
  path: string;
}

export interface ResolveOptimizeConfigOptions {
  config: ShilpCSSConfig;
}

export interface ResolveOptimizeConfigResult {
  config: ShilpCSSConfig;
  hasPurge: boolean;
  hasTransform: boolean;
  hasCompression: boolean;
  compressionReport: boolean;
  saveCompressedFiles: boolean;
  shouldRun: boolean;
}

/* ============================================================================================= */

export interface SkillsOptions {
  path: string;
}

export interface ResolveSkillsConfigOptions {
  config: ShilpCSSConfig;
  availableSkillsPath: string;
}

export interface ResolveSkillsConfigResult {
  destination: string;
  picked: { source: string; destination: string; name: string }[];
}
