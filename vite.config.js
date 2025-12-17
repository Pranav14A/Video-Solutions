import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['react-bits'],
  },
  resolve: {
    alias: {
      'react-native-web/dist/apis/StyleSheet/registry': resolve(__dirname, './src/shims/rnw-style-registry.js'),
    },
  },
})
