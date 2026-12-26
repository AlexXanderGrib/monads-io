import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    target: "node16",
    minify: false,
    // Keep Maybe and Either tree-shakable across their shared conversions.
    rolldownOptions: {
      output: { preserveModules: true, preserveModulesRoot: "src" }
    },
    lib: {
      entry: {
        index: "src/index.ts",
        "either.exports": "src/either.exports.ts",
        "maybe.exports": "src/maybe.exports.ts",
        "identity.exports": "src/identity.exports.ts"
      },
      formats: ["es", "cjs"],
      fileName: (format, name) => name + (format === "es" ? ".mjs" : ".js")
    }
  },
  test: {
    coverage: {
      include: ["src/**/*.ts"],
      exclude: ["src/__tests__/**"],
      reporter: ["text", "lcov"]
    }
  }
});
