import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const adapterImports = {
  patterns: [
    {
      group: ["@/lib/db", "@prisma/client", "**/lib/db"],
      message:
        "UI components don't touch the database. Call a server action in modules/<feature>/actions instead.",
    },
    {
      group: ["@/lib/judge0", "@/lib/compiler", "**/lib/judge0", "**/lib/compiler"],
      message:
        "UI components don't call the code-execution API. Go through executeCode in modules/problems/actions.",
    },
  ],
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["components/**", "modules/*/components/**"],
    rules: {
      "no-restricted-imports": ["error", adapterImports],
    },
  },
  {
    files: ["app/**", "components/**", "modules/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "CallExpression[callee.name='setTimeout'][arguments.1.value>0]",
          message:
            "No timing hacks. If you're waiting for something, await the event/promise that signals it. Polling an external API belongs in lib/.",
        },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": "error",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "lib/generated/**",
  ]),
]);

export default eslintConfig;
