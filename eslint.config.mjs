import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  {
    files: ["**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx}"],
    ...vitest.configs.recommended,
  },
  {
    files: ["**/*.{spec,test}.{js,jsx,mjs,cjs,ts,tsx}"],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: "Mocks não são permitidos. Os testes devem usar o servidor HTTP e o Postgres reais.",
          doMock:
            "Mocks não são permitidos. Os testes devem usar o servidor HTTP e o Postgres reais.",
          unmock:
            "Mocks não são permitidos. Os testes devem usar o servidor HTTP e o Postgres reais.",
          spyOn:
            "Mocks não são permitidos. Os testes devem usar o servidor HTTP e o Postgres reais.",
          fn: "Mocks não são permitidos. Os testes devem usar o servidor HTTP e o Postgres reais.",
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
