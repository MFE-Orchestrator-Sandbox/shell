// vite.config.js
import { defineConfig } from 'vite'
import federation from '@originjs/vite-plugin-federation'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      // A host is consumable as a remote too: the orchestrator serves this file at
      // assets/remoteEntry.js, which is what the catalogue entry declares.
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/App'
      },
      remotes: {
        // One entry per microfrontend this host consumes. The key is the name you import
        // from ("checkout/Button"), the string passed to remoteUrl() is the slug in
        // the orchestrator. Never write a url here: the backend resolves the version.
        checkout: {
          external: `import('@mfe-orchestrator-hub/client').then(m => m.remoteUrl('checkout'))`,
          externalType: 'promise'
        },
        orders: {
          external: `import('@mfe-orchestrator-hub/client').then(m => m.remoteUrl('orders'))`,
          externalType: 'promise'
        }
      },
      shared: ['react', 'react-dom']
    })
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  }
})