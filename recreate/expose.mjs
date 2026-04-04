import localtunnel from 'localtunnel';

const PORT = 3000;

console.log(`Starting LocalTunnel to expose port ${PORT}...`);

(async () => {
  try {
    const tunnel = await localtunnel({ port: PORT });
    
    console.log('\n======================================================');
    console.log(`🔥 YOUR SITE IS LIVE ON THE INTERNET!`);
    console.log(`🌍 Public URL: ${tunnel.url}`);
    console.log('======================================================\n');
    
    tunnel.on('close', () => {
      console.log('Tunnel closed.');
      process.exit();
    });

    tunnel.on('error', (err) => {
      console.error('Tunnel error:', err);
    });

  } catch (err) {
    console.error('Failed to start LocalTunnel via code:', err);
  }
})();
