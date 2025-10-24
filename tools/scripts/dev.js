import concurrently from 'concurrently';

async function main() {
  try {
    concurrently(
      [
        {
          command: 'npm run dev --workspace @app/shared',
          name: 'shared',
          prefixColor: 'cyan',
        },
        {
          command: 'npm run dev --workspace @app/server',
          name: 'server',
          prefixColor: 'green',
        },
        {
          command: 'npm run dev --workspace @app/client',
          name: 'client',
          prefixColor: 'blue',
        },
      ],
      {
        killOthersOn: ['failure', 'success'],
        restartTries: 0,
      }
    );
    console.log('All processes exited successfully');
  } catch (errs) {
    console.error('One of the processes failed.', errs);
    process.exit(1);
  }
}

main();
