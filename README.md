# Heron App Monorepo Template

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18%2B-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9%2B-blue)](https://www.typescriptlang.org/)

> **A scalable monorepo template for React (Vite) frontend, Node.js backend, and shared TypeScript code.**

---

## Features

- Monorepo: Frontend, backend, shared code, and tools in one repo
- React + Vite + TypeScript frontend (`client/`)
- Node.js + TypeScript backend (`server/`)
- Shared TypeScript utilities/types (`shared/`)
- Scripts for build, dev, lint, format, and deployment (`tools/`)
- ESLint & Prettier for code style
- Example CI/CD deploy workflows

---

## Quickstart

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start development servers**
   - Frontend: `npm run dev --workspace client`
   - Backend: `npm run dev --workspace server`
3. **Build for production**
   - Frontend: `npm run build --workspace client`
   - Backend: `npm run build --workspace server`
4. **Lint & Format**
   - Lint: `pnpm lint:client`
   - Format: `npm run prettier`

---

## Folder Structure

```
client/      # React + Vite frontend
server/      # Node.js backend
shared/      # Shared TypeScript code (types, utils)
tools/       # Scripts and deployment configs
eslint.config.js, prettier.config.js, package.json, README.md
```

### Conventions

- Components: `client/src/components/ui/`
- Pages: `client/src/pages/`
- Hooks: `client/src/hooks/`
- Shared types: `shared/src/types.ts`
- Shared utils: `shared/src/utils.ts`
- Import shared code: `import { foo } from '@app/shared'`

---

## Deployment

Each project can be deployed independently:

- Server: Deploy to Node.js infrastructure
- Client: Deploy to static hosting (Vercel, Netlify, etc.)
- Shared: Used for development only

See `tools/deploy/` for example workflows.

---

## Customization & Extending

- Add tests (Jest, Vitest, etc.) as needed
- Extend shared code for cross-app logic
- Update build/lint/format scripts in `tools/scripts/`
- Add CI/CD workflows for your platform

---

## Troubleshooting

- If you encounter workspace or dependency issues, try `npm install --force` or `rm -rf node_modules && npm install`.
- For TypeScript errors, check each app's `tsconfig.json` and shared types.
- For Vite or tsup build issues, verify config files and package versions.

---

## Template Usage

1. Click "Use this template" on GitHub
2. Clone your new repo
3. Update project name, author, and configs as needed
4. Start building your app!

---

## Documentation & Resources

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Node.js Docs](https://nodejs.org/en/docs/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [ESLint Docs](https://eslint.org/docs/latest/)
- [Prettier Docs](https://prettier.io/docs/en/index.html)

---

## License

MIT
