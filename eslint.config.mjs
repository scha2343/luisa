import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "Immersive XV Birthday Invitation/vite.config.ts",
    "Immersive XV Birthday Invitation/src/main.tsx",
    "Immersive XV Birthday Invitation/src/vite-env.d.ts",
  ]),
]);

export default eslintConfig;
