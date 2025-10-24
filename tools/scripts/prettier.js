// tools/scripts/format-diff.js
import { exec, spawn } from 'child_process';
import { promisify } from 'util';

// Promisify 'exec' to use it with async/await for cleaner code
const execAsync = promisify(exec);

/**
 * Runs the prettier check and extracts the filenames with warnings.
 * @returns {Promise<string[]>} A promise that resolves to an array of filenames.
 */
async function getFilesWithIssues() {
  console.log('🔍 Finding files with formatting issues...');
  try {
    // We run the check command. If it's successful, there are no issues.
    await execAsync('prettier --check .');
    console.log('✅ No formatting issues found.');
    return []; // Return an empty array if no errors
  } catch (error) {
    // Prettier's check command exits with an error code when it finds issues.
    // The list of files is in the error's stdout, so this is the "success" case for us.
    const output = error.stdout || '';

    return output
      .split('\n') // Split the output into individual lines
      .filter((line) => line.startsWith('[warn]')) // Keep only the lines that are warnings
      .map((line) => line.split(' ')[1]) // Get the second word (the file path)
      .filter((file) => file && !file.toLowerCase().includes('code style')); // Filter out empty lines and the final summary line
  }
}

/**
 * Spawns two processes and pipes the output of Prettier into a diff command.
 * @param {string} filePath The path to the file to diff.
 * @returns {Promise<void>} A promise that resolves when the diff is complete.
 */
function showDiffForFile(filePath) {
  return new Promise((resolve, reject) => {
    console.log(`\n\n--- Diff for ${filePath} ---`);

    // Start the 'prettier <file>' process
    const prettierProcess = spawn('prettier', [filePath], { shell: true });
    // Start the 'diff <file> -' process
    const diffProcess = spawn('diff', [filePath, '-'], { shell: true });

    // Pipe the formatted output of Prettier into the diff command's input
    prettierProcess.stdout.pipe(diffProcess.stdin);
    // Pipe the output of the diff command to our main terminal
    diffProcess.stdout.pipe(process.stdout);
    diffProcess.stderr.pipe(process.stderr);

    prettierProcess.on('error', (err) =>
      reject(`Prettier process failed: ${err.message}`)
    );
    diffProcess.on('error', (err) => reject(`Diff process failed: ${err.message}`));

    // When the diff process is finished, we can resolve the promise
    diffProcess.on('close', () => {
      resolve();
    });
  });
}

/**
 * Main function to orchestrate the script.
 */
async function main() {
  try {
    const filesToDiff = await getFilesWithIssues();

    if (filesToDiff.length === 0) {
      return; // Exit gracefully if there's nothing to do
    }

    for (const file of filesToDiff) {
      await showDiffForFile(file);
    }
  } catch (error) {
    console.error('\n❌ An unexpected error occurred:');
    console.error(error);
    process.exit(1);
  }
}

main();
