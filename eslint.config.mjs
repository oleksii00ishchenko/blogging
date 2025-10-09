import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
    },
    rules: {
      // Formatting rules
      indent: ["error", 2],
      quotes: ["error", "double"],
      semi: ["error", "always"],
      "comma-dangle": ["error", "always-multiline"],
      "comma-spacing": ["error", { before: false, after: true }],
      "object-curly-spacing": ["error", "always"],
      "array-bracket-spacing": ["error", "never"],
      "space-before-blocks": ["error", "always"],
      "space-infix-ops": ["error"],
      "space-unary-ops": ["error", { words: true, nonwords: false }],
      "keyword-spacing": ["error", { before: true, after: true }],
      "brace-style": ["error", "1tbs", { allowSingleLine: true }],
      "no-trailing-spaces": ["error"],
      "no-multiple-empty-lines": ["error", { max: 2, maxEOF: 1 }],
      "eol-last": ["error", "always"],
      "max-len": ["error", { code: 100, ignoreUrls: true, ignoreStrings: true }],

      // Code quality rules
      "no-console": ["warn"],
      "no-debugger": ["error"],
      "no-unused-vars": "off", // Turn off base rule as it can report incorrect errors
      "prefer-const": ["error"],
      "no-var": ["error"],
      "arrow-spacing": ["error", { before: true, after: true }],
      "template-curly-spacing": ["error", "never"],

      // TypeScript specific rules
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/explicit-function-return-type": ["off"],
      "@typescript-eslint/explicit-module-boundary-types": ["off"],
      "@typescript-eslint/no-explicit-any": ["warn"],
    },
  },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    rules: {
      // Formatting rules for JS files
      indent: ["error", 2],
      quotes: ["error", "double"],
      semi: ["error", "always"],
      "comma-dangle": ["error", "always-multiline"],
      "comma-spacing": ["error", { before: false, after: true }],
      "object-curly-spacing": ["error", "always"],
      "array-bracket-spacing": ["error", "never"],
      "space-before-blocks": ["error", "always"],
      "space-infix-ops": ["error"],
      "space-unary-ops": ["error", { words: true, nonwords: false }],
      "keyword-spacing": ["error", { before: true, after: true }],
      "brace-style": ["error", "1tbs", { allowSingleLine: true }],
      "no-trailing-spaces": ["error"],
      "no-multiple-empty-lines": ["error", { max: 2, maxEOF: 1 }],
      "eol-last": ["error", "always"],
      "max-len": ["error", { code: 100, ignoreUrls: true, ignoreStrings: true }],

      // Code quality rules
      "no-console": ["warn"],
      "no-debugger": ["error"],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "prefer-const": ["error"],
      "no-var": ["error"],
      "arrow-spacing": ["error", { before: true, after: true }],
      "template-curly-spacing": ["error", "never"],

      // React specific formatting
      "react/jsx-indent": ["error", 2],
      "react/jsx-indent-props": ["error", 2],
      "react/jsx-closing-bracket-location": ["error", "line-aligned"],
      "react/jsx-closing-tag-location": ["error"],
      "react/jsx-curly-spacing": ["error", { when: "never" }],
      "react/jsx-equals-spacing": ["error", "never"],
      "react/jsx-first-prop-new-line": ["error", "multiline-multiprop"],
      "react/jsx-max-props-per-line": ["error", { maximum: 1, when: "multiline" }],
      "react/jsx-tag-spacing": [
        "error",
        {
          closingSlash: "never",
          beforeSelfClosing: "always",
          afterOpening: "never",
          beforeClosing: "never",
        },
      ],
      "react/jsx-wrap-multilines": [
        "error",
        {
          declaration: "parens-new-line",
          assignment: "parens-new-line",
          return: "parens-new-line",
          arrow: "parens-new-line",
        },
      ],
    },
  },
  {
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
