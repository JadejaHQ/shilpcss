/** @type {import('next').NextConfig} */
const nextConfig = {
  //
  reactCompiler: true,
  distDir: "dist",

  sassOptions: {
    implementation: "sass-embedded",
    logger: {
      // log `@debug` messages
      debug: (msg) => {
        console.log("[SCSS DEBUG]", msg);
      }
    }
  },

  experimental: {
    /* https://nextjs.org/docs/app/api-reference/config/next-config-js/useLightningcss */
    useLightningcss: true
  }
};

export default nextConfig;
