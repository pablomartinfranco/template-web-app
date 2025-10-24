const fs = require('fs');
const path = require('path');

function removeDistDirs(dir) {
  // Skip node_modules for speed
  if (dir.includes('node_modules')) return;

  const files = fs.readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(dir, file.name);

    if (file.isDirectory()) {
      if (file.name === 'dist') {
        fs.rmSync(fullPath, { recursive: true, force: true });
        console.log(`✅ Removed: ${fullPath}`);
      } else {
        removeDistDirs(fullPath);
      }
    }
  }
}

removeDistDirs(path.join(__dirname, '.'));

console.log('✨ All dist folders cleaned up');
