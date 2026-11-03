// CommonJS on purpose: an ESM (.mjs) config makes Vite write a temp copy into
// node_modules/.vite-temp, which Preview.js sees as a dependency change and
// restarts in an endless loop.
/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require("@previewjs/config");
const { resolve } = require("path");

module.exports = defineConfig({
  wrapper: { path: "__previewjs__/Wrapper.tsx", componentName: "Wrapper" },
  vite: {
    resolve: {
      alias: {
        "@": resolve(__dirname, "src"),
        "next/image": resolve(__dirname, "__previewjs__/mocks/next-image.tsx"),
        "next/link": resolve(__dirname, "__previewjs__/mocks/next-link.tsx"),
        "next/navigation": resolve(__dirname, "__previewjs__/mocks/next-navigation.ts"),
      },
    },
  },
});
