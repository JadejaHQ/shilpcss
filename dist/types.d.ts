import { CustomAtRules, TransformOptions as TransformOptions$1 } from "lightningcss";
import { ComplexSafelist, UserDefinedOptions } from "purgecss";
interface ShilpCSSConfig {
  /**
   * The path to the build folder where the optimized CSS files are saved.
   */
  dist: string;
  /**
   * Selects agent skills.
   */
  skills?: SkillsConfig;
  /**
   * The path(s) to the content files to analyze for unused CSS.
   * Path must be relative to your build folder.
   */
  content?: string | string[];
  /**
   * The path(s) to the CSS files to optimize.
   * Path must be relative to your build folder.
   */
  css?: string | string[];
  /**
   * The purge options for removing unused CSS.
   * If set to `true`, default purge options will be used.
   * If set to `false` or `null`, purging will be disabled.
   */
  purge?: Partial<PurgeConfig> | boolean | null;
  /**
   * The transform options for CSS using LightningCSS.
   * If set to `true`, default transform options will be used.
   * If set to `false` or `null`, transforming will be disabled.
   */
  transform?: Partial<TransformConfig> | boolean | null;
  /**
   * The compression options for CSS files, using gzip and brotli.
   * If set to `true`, only reporting will be enabled.
   * If set to `false` or `null`, compression will be disabled.
   */
  compression?: CompressionConfig | boolean | null;
}
interface SkillsConfig {
  /**
   * The absolute path to the directory where the selected skills will be copied.
   */
  destination: string;
  pick?: string[];
}
type PurgeConfig = Omit<UserDefinedOptions, "safelist"> & {
  safelist?: ComplexSafelist;
};
type TransformConfig = TransformOptions$1<CustomAtRules> & {
  /**
   * The target browsers for the transform operation.
   * This can be a string or an array of strings representing browserslist queries.
   * If not specified, the default target will be used.
   */
  target?: string | string[];
};
interface CompressionConfig {
  report?: boolean;
  saveFiles?: boolean;
}
interface GetConfigFileOptions {
  path: string;
}
interface OptimizeOptions {
  path: string;
}
interface ResolveOptimizeConfigOptions {
  config: ShilpCSSConfig;
}
interface ResolveOptimizeConfigResult {
  config: ShilpCSSConfig;
  hasPurge: boolean;
  hasTransform: boolean;
  hasCompression: boolean;
  compressionReport: boolean;
  saveCompressedFiles: boolean;
  shouldRun: boolean;
}
interface SkillsOptions {
  path: string;
}
interface ResolveSkillsConfigOptions {
  config: ShilpCSSConfig;
  availableSkillsPath: string;
}
interface ResolveSkillsConfigResult {
  destination: string;
  picked: {
    source: string;
    destination: string;
    name: string;
  }[];
}
interface GetFilesOptions {
  config: ShilpCSSConfig;
}
type ContentFiles = string[];
type CSSFiles = Record<string, string>;
interface GetFilesResult {
  contentFiles: ContentFiles;
  cssFiles: CSSFiles;
}
interface Stats {
  before: string;
  after: string;
  diff: string;
  diffPercent: string;
  raw: {
    before: number;
    after: number;
  };
}
interface StageStats {
  Stage: string;
  Tool: string;
  Before: string;
  After: string;
  Difference: string;
  raw: {
    before: number;
    after: number;
  };
}
interface ResolveStagesOptions {
  config: ShilpCSSConfig;
  hasPurge: boolean;
  hasTransform: boolean;
  contentFiles: ContentFiles;
  cssFiles: CSSFiles;
}
interface ResolveStagesResult {
  finalStats: Stats;
  stageStats: StageStats[];
  cssFiles: CSSFiles;
}
interface PurgeOptions {
  contentFiles: ContentFiles;
  cssFiles: CSSFiles;
  options?: ShilpCSSConfig["purge"];
}
interface PurgeResult {
  after: number;
  before: number;
  cssFiles: CSSFiles;
}
interface TransformOptions {
  cssFiles: CSSFiles;
  options?: ShilpCSSConfig["transform"];
}
interface TransformResult {
  before: number;
  after: number;
  cssFiles: CSSFiles;
}
interface CompressionOptions {
  cssFiles: CSSFiles;
  finalStats: ResolveStagesResult["finalStats"];
  options?: ShilpCSSConfig["compression"];
}
type CompressedFiles = Record<string, Buffer>;
interface CompressionOutput {
  compressedFiles: {
    gzip: CompressedFiles;
    brotli: CompressedFiles;
  };
  stats: {
    gzip: Stats;
    brotli: Stats;
  };
}
interface EndLogOptions {
  startTime: number;
  finalStats: Stats;
  stageStats: StageStats[];
}
interface EndCompressionLogOptions {
  startTime: number;
  report: boolean;
  stats: CompressionOutput["stats"];
  saveFiles: boolean;
}
export type { CSSFiles, CompressedFiles, CompressionConfig, CompressionOptions, CompressionOutput, ContentFiles, EndCompressionLogOptions, EndLogOptions, GetConfigFileOptions, GetFilesOptions, GetFilesResult, OptimizeOptions, PurgeConfig, PurgeOptions, PurgeResult, ResolveOptimizeConfigOptions, ResolveOptimizeConfigResult, ResolveSkillsConfigOptions, ResolveSkillsConfigResult, ResolveStagesOptions, ResolveStagesResult, ShilpCSSConfig, SkillsConfig, SkillsOptions, StageStats, Stats, TransformConfig, TransformOptions, TransformResult };