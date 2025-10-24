import { defineConfig } from 'tsup';

export default defineConfig({
  /*** Output ***/
  entry: ['src/main.tsx'], // root entry (adjust if different)
  outDir: 'dist', // matches tsconfig "outDir"
  clean: true, // clean dist before build
  dts: false, // "declaration": false
  sourcemap: true, // "sourceMap": false (set true for dev)
  bundle: true, // bundle all dependencies
  metafile: true, // generate metafile for analyzing bundle
  splitting: false, // single bundle for simplicity
  treeshake: true, // remove unused code
  minify: false, // set true for production builds
  watch: false, // set true in dev for incremental rebuilds

  /*** Language & Modules ***/
  format: ['esm'], // "module": "ESNext"
  target: 'esnext', // "target": "ESNext"
  platform: 'browser', // browser output for Vite/React
  esbuildOptions(options) {
    options.legalComments = 'none'; // remove comments in output
    // Uncomment to remove console/debugger for production
    // options.pure = ['console.log'];
    options.drop = ['console', 'debugger'];
  },

  /*** Dependencies ***/
  noExternal: [/./], // bundle all dependencies (like tsconfig moduleResolution: bundler)

  // tsconfig: 'tsconfig.tsup.json',
  // List every dependency/peerDependency here
  // 'path' is a Node.js built-in and should be external.
  // 'dotenv' is bundled for simpler, self-contained deployments.
  // external: ['path'],    // No need to mark built-in modules as external with platform: 'node'

  /*** React ***/
  jsxFactory: undefined, // React JSX handled by tsconfig "jsx": "react-jsx"
  jsxFragment: undefined, // React JSX handled by tsconfig "jsx": "react-jsx"
});
