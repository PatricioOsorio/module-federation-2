import { createModuleFederationConfig } from '@module-federation/vite';

export default (remoteCatalogEntry: string) =>
  createModuleFederationConfig({
    name: 'host_shell',
    remotes: {
      remote_catalog: {
        type: 'module',
        name: 'remote_catalog',
        entry: remoteCatalogEntry,
      },
    },
  });
