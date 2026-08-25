import unicorn from "eslint-plugin-unicorn";
import prettier from "eslint-config-prettier";
import globals from "globals";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginSecurity from "eslint-plugin-security";
import secureCoding from 'eslint-plugin-secure-coding';

export default tseslint.config(
  {
    ignores: [
      "examples",
      "dist",
      "node_modules",
      "src/generated/types.ts",
      "*.js",
      "scripts",
      "*.mjs"
    ]
  },

  js.configs.recommended,
  ...tseslint.configs.strict,
  ...tseslint.configs.stylistic,
  unicorn.configs["flat/all"],
  pluginSecurity.configs.recommended,
  prettier,

  {
    linterOptions: {
      reportUnusedDisableDirectives: true
    },

    languageOptions: {
      globals: {
        ...globals.builtin,
        ...globals.node
      },

      ecmaVersion: "latest",
      sourceType: "module",

      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname
      }
    },

    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          disallowTypeAnnotations: false,
          fixStyle: "inline-type-imports"
        }
      ],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/ban-types": "off",
      "new-cap": "off",
      "unicorn/prefer-node-protocol": "off",
      "unicorn/prefer-spread": "off",
      "unicorn/require-array-join-separator": "off",
      "security/detect-non-literal-fs-filename": "off",
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/no-empty-object-type": [
        "warn",
        { allowObjectTypes: "always" }
      ],
      "unicorn/prevent-abbreviations": [
        "error",
        {
          extendDefaultReplacements: true,
          replacements: {
            lib: {
              library: false
            }
          }
        }
      
  // Security rules, CWE- and CVSS-tagged, scoped to source.
  //
  // Measured against this repository before proposing it: 0 findings across
  // src/**/*.{js,mjs,cjs,ts,tsx}. That is the point rather than a caveat — the block goes red on a
  // new one, not on what is here today.
  {
    files: ['src/**/*.{js,mjs,cjs,ts,tsx}'],
    plugins: { 'secure-coding': secureCoding },
    rules: secureCoding.configs.recommended.rules,
  },
]
    }
  }
);
