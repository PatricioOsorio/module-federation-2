import { createModuleFederationConfig } from '@module-federation/vite';

export default createModuleFederationConfig({
  name: 'remote_catalog',
  filename: 'remoteEntry.js',
  manifest: true,
  exposes: {
    './FeaturedWidget': './src/components/FeaturedWidget.tsx',
  },
});
