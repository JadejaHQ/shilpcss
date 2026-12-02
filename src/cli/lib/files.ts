import { readFile, writeFile } from "node:fs/promises";

import type { CompressedFiles } from "@cli/types/compression";
import type { CSSFiles, GetFilesOptions, GetFilesResult } from "@cli/types/files";
import fg from "fast-glob";

/* ============================================================================================= */

/**
 * Gets the list of content and CSS files based on the configuration.
 * @param option Options to get config file.
 * @param options.config The ShilpCSS config file.
 * @returns The object of file path and content.
 */
export const getFiles = async ({ config }: GetFilesOptions): Promise<GetFilesResult> => {
  //
  const contentFiles = config.purge
    ? await fg(config.content ?? "**/*.{js,html,txt}", {
        cwd: config.dist,
        absolute: true
      })
    : [];

  const cssFiles: CSSFiles = {};

  const cssFilesList = await fg(config.css ?? "**/*.css", {
    cwd: config.dist,
    absolute: true
  });

  for await (const file of cssFilesList) {
    //
    let fileContent = await readFile(file, "utf8");

    // replace `Oklch` with `oklch` in CSS files
    // Using capitalized 'Oklch' bypasses the built-in Sass native validation parser
    // see: shilpcss\src\scss\lib\methods\values.scss
    if ((config.purge || config.transform) && fileContent.includes("Oklch")) {
      fileContent = fileContent.replaceAll("Oklch", "oklch");
    }

    cssFiles[file] = fileContent;
  }

  return { contentFiles, cssFiles };
};

/* ============================================================================================= */

/**
 * Saves the CSS files to disk.
 * @param cssFiles The object of file path and content.
 */
export const saveFiles = async (cssFiles: CSSFiles | CompressedFiles): Promise<void> => {
  //
  for await (const [file, content] of Object.entries(cssFiles)) {
    await writeFile(file, content, "utf8");
  }
};
