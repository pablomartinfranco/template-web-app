import { defineConfig } from 'tsup';

const packagesToExclude = ['@electric-sql/pglite'];

const noExternalRegex = new RegExp(`^(?!${packagesToExclude.join('|')}$).*`);

export default defineConfig({
  /*** Output ***/
  entry: ['src/index.ts'], // root entry
  outDir: 'dist', // equivalent to tsconfig "outDir"
  clean: true, // clean dist before build
  dts: false, // "declaration": false
  sourcemap: true, // "sourceMap": false
  bundle: true, // bundle all dependencies
  metafile: true, // generate metafile for analyzing bundle
  splitting: false, // single bundle (like no splitting in tsconfig)
  treeshake: true, // remove unused code
  minify: false, // Minify for production
  watch: false, // set true in dev for incremental rebuilds

  /*** Language & Modules ***/
  format: ['esm'], // "module": "ESNext"
  target: 'esnext', // "target": "ESNext"
  platform: 'node', // for Vite/React broser, for server node
  esbuildOptions(options) {
    options.legalComments = 'none'; // remove comments in output
    // Uncomment to remove debug logs for production
    // options.pure = ['console.log'];
    options.drop = ['console', 'debugger'];
  },

  /*** Dependencies ***/
  noExternal: [noExternalRegex], // bundle all dependencies except those in packagesToExclude
  // noExternal: [/./], // bundle all dependencies (like tsconfig moduleResolution: bundler)

  // tsconfig: 'tsconfig.tsup.json',
  // List every dependency/peerDependency here
  // 'path' is a Node.js built-in and should be external.
  // 'dotenv' is bundled for simpler, self-contained deployments.
  // external: ['path'],    // No need to mark built-in modules as external with platform: 'node'
});
