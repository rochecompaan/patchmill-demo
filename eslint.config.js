import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  // Flat config does not read .gitignore. Keep build output, Patchmill
  // tooling, and nested issue worktrees out of `eslint .`.
  globalIgnores(["dist/", ".patchmill/", ".worktrees/"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: {
      globals: globals.browser,
    },
  },
]);
