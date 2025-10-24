import concurrently from 'concurrently';

async function main() {
  console.log('⏳ Building shared...');
  await concurrently([
    {
      command: 'npm run build --workspace @app/shared',
      name: 'shared',
      prefixColor: 'cyan',
    },
  ]);

  console.log('✅ Shared built. Building server and client in parallel...');
  await concurrently([
    {
      command: 'npm run build --workspace @app/server',
      name: 'server',
      prefixColor: 'green',
    },
    {
      command: 'npm run build --workspace @app/client',
      name: 'client',
      prefixColor: 'blue',
    },
  ]);

  console.log('🎉 All builds finished!');
}

main().catch((errs) => {
  console.error('❌ Build failed');
  (Array.isArray(errs) ? errs : [errs]).forEach((e) => console.error(e));
  process.exit(1);
});
