import type { CustomAtRules, TransformOptions } from "lightningcss";
import type { ComplexSafelist, UserDefinedOptions } from "purgecss";

/* ============================================================================================= */

export interface ShilpCSSConfig {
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

/* ============================================================================================= */

export interface SkillsConfig {
  /**
   * The absolute path to the directory where the selected skills will be copied.
   */
  destination: string;
  pick?: string[];
}

export type PurgeConfig = Omit<UserDefinedOptions, "safelist"> & {
  safelist?: ComplexSafelist;
};

export type TransformConfig = TransformOptions<CustomAtRules> & {
  /**
   * The target browsers for the transform operation.
   * This can be a string or an array of strings representing browserslist queries.
   * If not specified, the default target will be used.
   */
  target?: string | string[];
};

export interface CompressionConfig {
  report?: boolean;
  saveFiles?: boolean;
}

/* ============================================================================================= */

export interface GetConfigFileOptions {
  path: string;
}
