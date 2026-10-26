import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { kardalumLocales } from 'kardalum/vite'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'com_example_hello_banner',
      filename: 'remoteEntry.js',
      // Kardalum hosts load plugins at runtime and never consume federated
      // type declarations, so skip the DTS generator: it forks a worker and
      // keeps writing @mf-types after build() resolves, which slows every
      // validate/build and races cleanup on Windows.
      dts: false,
      exposes: {
        './plugin': './src/plugin.tsx',
      },
      // Mirror of the Kardalum admin host's singletons: at runtime the
      // plugin's react/SDK imports resolve to the HOST's copies: same
      // registry, same context hooks. Never remove these.
      // import: false means the host provides these, so the bundle carries no copy.
      shared: {
        react: { singleton: true, import: false },
        'react-dom': { singleton: true, import: false },
        '@kardalum/plugin-sdk': { singleton: true, requiredVersion: '*', import: false },
      },
    }),
    // Keeps locales/ beside remoteEntry.js on every build and rebuild: the
    // admin fetches your plugin's strings from there, and kardalum dev
    // serves the built dist/ folder.
    kardalumLocales(),
  ],
  build: {
    target: 'chrome89',
  },
  server: {
    // kardalum dev's dev-mode hot reload fetches
    // remoteEntry.js cross-origin from this dev server: needs its own
    // CORS flag, same reason preview.cors exists below for the
    // build+preview path.
    cors: true,
  },
  preview: {
    port: 5175,
    // The Kardalum admin fetches remoteEntry.js cross-origin: Vite 6's
    // tightened default CORS would block it.
    cors: true,
  },
})
