import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default defineConfig(
  // ============================================================
  // IGNORE PATTERNS
  // ============================================================
  {
    ignores: [
      '**/dist',
      '**/node_modules',
      '**/build',
      '**/coverage',
      '**/.turbo',
      '**/.tmp',
      '**/*.config.{js,ts}',
    ],
  },

  // ============================================================
  // JAVASCRIPT CONFIGURATION (All .js files)
  // ============================================================
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: { 'no-console': 'off' },
  },

  // ============================================================
  // CLIENT WORKSPACE (React 19 + tRPC)
  // ============================================================
  {
    files: ['client/**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.strictTypeChecked,
      eslintReact.configs.recommended, // React and JSX rules
      reactHooks.configs.recommended, // React Hooks rules
      reactRefresh.configs.recommended, // React Refresh rules
    ],
    languageOptions: {
      globals: { ...globals.browser },
      parser: tseslint.parser,
      parserOptions: {
        projectService: true, // Finds client/tsconfig.json automatically
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: { 'no-console': 'error' },
  },

  // ============================================================
  // SERVER WORKSPACE (Node.js + tRPC + Hono)
  // ============================================================
  {
    files: ['server/**/*.ts'],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      globals: { ...globals.node },
      parser: tseslint.parser,
      parserOptions: {
        projectService: true, // Finds server/tsconfig.json automatically
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: { 'no-console': 'off' },
  },

  // ============================================================
  // SHARED Library Configuration (`shared/`)
  // =================================================================
  // Stricter rules for the shared library to ensure high-quality, reusable code.
  {
    files: ['shared/**/*.ts'],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true, // Finds shared/tsconfig.json automatically
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: { 'no-console': 'error' },
  },

  // ============================================================
  // OVERRIDE SOME RULES
  // ============================================================
  {
    files: ['**/*.ts'],
    plugins: { '@typescript-eslint': tseslint.plugin },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true, // Finds shared/tsconfig.json automatically
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [2, { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-confusing-void-expression': 'off',
      '@typescript-eslint/restrict-template-expressions': [
        'error', // off = 1, warn = 1, error = 2
        { allowNumber: true },
      ],
    },
  },

  // ============================================================
  // PRETTIER (Must be last)
  // ============================================================
  // This turns off any ESLint rules that might conflict with Prettier's formatting.
  eslintConfigPrettier
);
