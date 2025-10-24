// tools/scripts/dev.js
import { spawn } from 'child_process';

console.log('🚀 Starting development environment via Turborepo...');

// The command to run is 'turbo'
// The arguments are ['dev']
const turboProcess = spawn('turbo', ['dev'], {
  // stdio: 'inherit' is the crucial part. It tells the child process
  // to use the parent's stdin, stdout, and stderr. This makes the output
  // appear in your terminal just as if you had run 'turbo dev' directly,
  // including all colors and interactive prompts.
  stdio: 'inherit',

  // We run it in the shell to ensure that 'turbo' can be found
  // from the node_modules/.bin path.
  shell: true,
});

// Handle what happens when the process closes
turboProcess.on('close', (code) => {
  if (code !== 0) {
    console.error(`❌ Turborepo process exited with code ${code}`);
    process.exit(1);
  } else {
    console.log('✅ Turborepo process finished successfully.');
  }
});

// Handle errors, e.g., if the 'turbo' command itself can't be found
turboProcess.on('error', (err) => {
  console.error('❌ Failed to start Turborepo process:', err);
  process.exit(1);
});
