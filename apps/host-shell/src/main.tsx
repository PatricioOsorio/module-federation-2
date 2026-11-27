import('./bootstrap').catch((err: unknown) => {
  console.error('Failed to bootstrap host-shell', err);
});
