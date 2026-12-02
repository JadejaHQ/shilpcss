import { pathToFileURL } from "node:url";

import { fileExists } from "@cli/lib/utils";
import type { GetConfigFileOptions, ShilpCSSConfig } from "@cli/types/config";

/* ============================================================================================= */

/**
 * Loads the default export from a configuration file.
 * @param options The options for getting the configuration file.
 * @param options.path The absolute path to the configuration file.
 * @returns A promise resolving to the configuration object.
 */
export const getConfigFile = async ({ path }: GetConfigFileOptions): Promise<ShilpCSSConfig> => {
  //
  if (!(await fileExists(path))) {
    throw new Error(`[Shilp CSS] Config file "${path}" does not exist.`);
  }

  const { default: config } = await import(pathToFileURL(path).href);

  if (config === undefined) {
    throw new Error(`[Shilp CSS] Config file "${path}" does not have a default export.`);
  }

  return config;
};
