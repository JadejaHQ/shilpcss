import type { CSSFiles } from "@cli/types/files";
import type { PurgeOptions, PurgeResult } from "@cli/types/stages";
import { PurgeCSS } from "purgecss";

/* ============================================================================================= */

/**
 * Purges unused CSS from the provided CSS files based on the content files and options.
 * @param options The options for purging CSS.
 * @param options.contentFiles The list of content files to analyze.
 * @param options.cssFiles The object of file path and content.
 * @param options.options The purge options from the ShilpCSS config.
 * @returns The result of the purge operation, including before and after sizes and the purged CSS files.
 */
export const purge = async ({
  contentFiles,
  cssFiles,
  options
}: PurgeOptions): Promise<PurgeResult> => {
  //
  const { content, css, safelist, ...rest } = options && typeof options === "object" ? options : {};

  if (contentFiles.length === 0) {
    throw new Error("[Shilp CSS] PurgeCSS is enabled, but no content files were found.");
  }

  if (Object.keys(cssFiles).length === 0) {
    throw new Error("[Shilp CSS] No CSS files found.");
  }

  if (Array.isArray(safelist)) {
    throw new TypeError("[Shilp CSS] `purge.safelist` must be an object.");
  }

  const purged = await new PurgeCSS().purge({
    content: contentFiles,
    css: Object.keys(cssFiles),

    safelist: {
      ...safelist,
      // preserve `data-*` and `aria-*` attributes, and pseudo-classes
      standard: safelist?.standard ?? [/^data-/, /^aria-/, /^:[\w-]+/],
      greedy: safelist?.greedy ?? [/^::[\w-]+(?:\([^)]*\))?/]
      // greedy: safelist?.greedy ?? [/(?:::?-[\w-]+|::?[\w-]+)(?:\([^)]*\))?/]
    },

    variables: true,
    keyframes: true,
    fontFace: true,
    ...rest
  });

  let before = 0;
  let after = 0;

  const purgedCssFiles: CSSFiles = {};

  for await (const result of purged) {
    if (result.file) {
      //
      const original = cssFiles[result.file];

      before += Buffer.byteLength(original, "utf8");
      after += Buffer.byteLength(result.css, "utf8");

      purgedCssFiles[result.file] = result.css;
    }
  }

  return { before, after, cssFiles: purgedCssFiles };
};
