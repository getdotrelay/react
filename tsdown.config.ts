import { defineConfig } from "tsdown";

export default defineConfig({
  entry: { index: "./src/index.tsx" },
  format: ["esm", "cjs"],
  outDir: "./dist",
  clean: true,
  dts: true,
  sourcemap: true,
  target: "es2020",
  platform: "neutral",
  deps: {
    neverBundle: ["react", "@getdotrelay/tracker"],
  },
});
