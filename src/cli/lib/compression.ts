import { promisify } from "node:util";
import { gzip, brotliCompress } from "node:zlib";

import { getStats } from "@cli/lib/utils";
import type {
  CompressedFiles,
  CompressionOptions,
  CompressionOutput
} from "@cli/types/compression";

/* ============================================================================================= */

// Promisify the gzip and brotliCompress functions for async/await usage

const gzipAsync = promisify(gzip);
const brotliAsync = promisify(brotliCompress);

/* ============================================================================================= */

/**
 * Compresses CSS files using gzip and brotli algorithms
 * @param options The options for compression.
 * @param options.cssFiles The object of file path and content.
 * @param options.finalStats The final statistics after processing stages.
 * @returns The compressed files and their statistics.
 */
export const compression = async ({
  cssFiles,
  finalStats
}: CompressionOptions): Promise<CompressionOutput> => {
  //
  let gzipBytes = 0;
  let brotliBytes = 0;

  const gzipCssFiles: CompressedFiles = {};
  const brotliCssFiles: CompressedFiles = {};

  for await (const [file, original] of Object.entries(cssFiles)) {
    //
    const [gzipBuffer, brotliBuffer] = await Promise.all([
      gzipAsync(original),
      brotliAsync(original)
    ]);

    gzipBytes += Buffer.byteLength(gzipBuffer, "utf8");
    brotliBytes += Buffer.byteLength(brotliBuffer, "utf8");

    gzipCssFiles[`${file}.gz`] = gzipBuffer;
    brotliCssFiles[`${file}.br`] = brotliBuffer;
  }

  return {
    compressedFiles: {
      gzip: gzipCssFiles,
      brotli: brotliCssFiles
    },
    stats: {
      gzip: getStats(finalStats.raw.after, gzipBytes),
      brotli: getStats(finalStats.raw.after, brotliBytes)
    }
  };
};
