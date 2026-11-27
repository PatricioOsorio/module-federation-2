import('./bootstrap').catch((err: unknown) => {
  console.error('Failed to bootstrap remote-catalog', err);
});
