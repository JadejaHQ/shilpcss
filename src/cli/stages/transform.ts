import type { CSSFiles } from "@cli/types/files";
import type { TransformOptions, TransformResult } from "@cli/types/stages";
import browserslist from "browserslist";
import { transform as lightningTransform, browserslistToTargets } from "lightningcss";

/* ============================================================================================= */

/**
 * Transforms CSS files using the LightningCSS library based on the provided options.
 * @param options The options for transforming CSS.
 * @param options.cssFiles The object of file path and content.
 * @param options.options The transform options from the ShilpCSS config.
 * @returns The result of the transform operation, including before and after sizes and the transformed CSS files.
 */
export const transform = async ({
  cssFiles,
  options
}: TransformOptions): Promise<TransformResult> => {
  //
  const { target, ...rest } = options && typeof options === "object" ? options : {};

  let before = 0;
  let after = 0;

  const transformedCssFiles: CSSFiles = {};

  for await (const [file, original] of Object.entries(cssFiles)) {
    //
    const { code } = lightningTransform({
      code: Buffer.from(original),
      minify: true,
      targets: browserslistToTargets(
        browserslist(target ?? "baseline widely available on 2027-01-01")
      ),
      nonStandard: {
        // vue, angular
        deepSelectorCombinator: true
      },
      filename: file,
      ...rest
    });

    before += Buffer.byteLength(original, "utf8");
    after += Buffer.byteLength(code.toString(), "utf8");

    transformedCssFiles[file] = code.toString();
  }

  return { before, after, cssFiles: transformedCssFiles };
};
