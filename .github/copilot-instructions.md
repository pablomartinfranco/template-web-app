# Copilot Instructions for AI Agents

## Project Overview

- **Monorepo**: Contains `client/` (React + Vite), `server/` (Node.js/TypeScript), `shared/` (TypeScript utilities/types), and `tools/` (scripts, deployment).
- **Frontend**: React 18+, Vite, TypeScript. Entry: `client/src/main.tsx`. Components in `client/src/components/ui/`, pages in `client/src/pages/`, hooks in `client/src/hooks/`.
- **Backend**: Node.js 18+, TypeScript, tsup build. Entry: `server/src/index.ts`.
- **Shared**: TypeScript code for types/utilities, imported via `@app/shared`. Files: `shared/src/types.ts`, `shared/src/utils.ts`, `shared/src/index.ts`.
- **Tools**: Scripts for build, dev, lint, format, and deployment in `tools/scripts/`. Deploy workflows in `tools/deploy/`.
- **Config**: Linting/formatting configs (`eslint.config.js`, `prettier.config.js`), monorepo `package.json`, README.md at root.

## Key Workflows

- **Install dependencies**: `npm install` at root (npm workspaces).
- **Build frontend**: `npm run build --workspace client` (Vite)
- **Build backend**: `npm run build --workspace server` (tsup)
- **Dev frontend**: `npm run dev --workspace client` (Vite HMR)
- **Dev backend**: `npm run dev --workspace server`
- **Lint**: `pnpm lint:client` (ESLint, see `eslint.config.js`)
- **Format**: `npm run prettier` (Prettier, see `prettier.config.js`)
- **Deployment**: Each app deploys independently; see `tools/deploy/` for workflows
- **Test**: No test runner detected; add Jest/Vitest as needed

## Project Conventions & Patterns

- **TypeScript config**: Each app has its own `tsconfig.json`. Use for tsup builds and Vite.
- **Component structure**: UI in `client/src/components/ui/`, pages in `client/src/pages/`, hooks in `client/src/hooks/`.
- **Shared types/utils**: Use `shared/src/types.ts` and `shared/src/utils.ts` for cross-app code.
- **Imports**: Shared code imported via `@app/shared`.
- **Declaration files**: Only `shared/` generates TypeScript declarations (`declaration: true`).

## Integration & Communication

- **Shared code**: Import via path package name (e.g., `@app/shared`).
- **No explicit API or RPC layer found**; check `shared/src/trpc/` and `shared/src/grpc/` for future expansion.

## Configuration

- **Prettier**: See `prettier.config.js` for semi-colons, single quotes, tab width 2, trailing commas, print width 80, arrow parens always.
- **ESLint**: Type-aware linting recommended (`eslint.config.js`).
- **Vite**: Main entry is `client/src/main.tsx`.
- **Tsup**: Used for backend and shared builds.

## Extensibility

- Add tests (Jest, Vitest, etc.) as needed
- Extend shared code for cross-app logic
- Update build/lint/format scripts in `tools/scripts/`
- Add CI/CD workflows for your platform

## Examples

- Importing a shared util: `import { foo } from '@app/shared'`
- Adding a new UI component: place in `client/src/components/ui/`, export as needed

## Template Usage

1. Click "Use this template" on GitHub
2. Clone your new repo
3. Update project name, author, and configs as needed
4. Start building your app!

---

If you update build/test/lint workflows or add new conventions, update this file.
