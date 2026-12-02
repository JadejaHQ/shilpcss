import { access, stat } from "node:fs/promises";

import type { Stats } from "@cli/types/stats";

/* ============================================================================================= */

/**
 * Formats a size in bytes to a human-readable string.
 * @param bytes The size in bytes.
 * @returns A human-readable string representing the size.
 */
export const formatSize = (bytes: number): string => {
  //
  const units = ["B", "KB", "MB"];

  if (bytes === 0) return "0 B";

  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);

  return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
};

/* ============================================================================================= */

/**
 * Calculates statistics for size differences.
 * @param before The initial size.
 * @param after The final size.
 * @returns An object containing the statistics.
 */
export const getStats = (before: number, after: number): Stats => {
  //
  const diff = after - before;
  const percent = before ? ((diff / before) * 100).toFixed(2) : 0;

  const sign = diff > 0 ? "+" : diff < 0 ? "-" : "";

  return {
    before: formatSize(before),
    after: formatSize(after),
    diff: `${sign}${formatSize(Math.abs(diff))}`,
    diffPercent: `${sign}${Math.abs(+percent)}%`,
    raw: {
      before,
      after
    }
  };
};

/* ============================================================================================= */

/**
 * Checks if a file exists at the given path asynchronously.
 * @param path The absolute path to the file.
 * @returns A promise that resolves to true if the file exists, false otherwise.
 */
export const fileExists = async (path: string): Promise<boolean> => {
  //
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

/* ============================================================================================= */

/**
 * Checks if a folder exists at the given path asynchronously.
 * @param path The absolute path to the folder.
 * @returns A promise that resolves to true if the folder exists, false otherwise.
 */
export const folderExists = async (path: string): Promise<boolean> => {
  //
  try {
    const stats = await stat(path);
    return stats.isDirectory();
  } catch {
    return false;
  }
};
