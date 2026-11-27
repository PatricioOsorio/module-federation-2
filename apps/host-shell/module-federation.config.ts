import { createModuleFederationConfig } from '@module-federation/vite';

export default createModuleFederationConfig({
  name: 'host_shell',
  remotes: {
    remote_catalog: {
      type: 'module',
      name: 'remote_catalog',
      entry: 'http://localhost:4174/mf-manifest.json',
    },
  },
});
