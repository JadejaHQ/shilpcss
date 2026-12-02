import { join } from "node:path";

/* ========================================================== */

/** @type {import('shilpcss/types').ShilpCSSConfig} */
const shilpConfig = {
  // build folder path
  dist: join(import.meta.dirname, "dist"),

  // customize as per your framework
  // path must be relative to your build folder
  content: "{static,server}/**/*.{html,js,txt}",
  css: "static/**/*.css",

  // https://purgecss.com/configuration.html#options
  purge: true,

  // https://lightningcss.dev/docs.html
  transform: {
    // this will handle the vendor prefixing, some transforms, and minification.
    // DO NOT CONSIDER THIS AS A MAGIC TO SUPPORT EVERYTHING
    target: "baseline widely available on 2027-02-01"
  },

  // https://web.dev/articles/optimizing-content-efficiency-optimize-encoding-and-transfer#text_compression_with_compression_algorithms
  compression: {
    report: true,
    saveFiles: false
  }
};

/* ========================================================== */

export default shilpConfig;
