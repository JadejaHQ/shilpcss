import { ShilpCSSConfig } from "./config";

/* ============================================================================================= */

export interface GetFilesOptions {
  config: ShilpCSSConfig;
}

export type ContentFiles = string[];
export type CSSFiles = Record<string, string>;

export interface GetFilesResult {
  contentFiles: ContentFiles;
  cssFiles: CSSFiles;
}
