import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import cloudflare from '@cloudflare/vite-plugin'
import path from 'path'
import { viteStaticCopy } from 'vite-plugin-static-copy'
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    cloudflare(),
    viteStaticCopy({
      targets: [
        {
          src: 'src/extension/manifest.json',
          dest: '.'
        },
        {
          src: 'src/extension/content-style.css',
          dest: '.'
        }
      ]
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        'content-script': path.resolve(__dirname, 'src/extension/content-script.ts'),
        background: path.resolve(__dirname, 'src/extension/background.ts'),
      },
      output: {
        entryFileNames: `[name].js`,
        chunkFileNames: `assets/[name].js`,
        assetFileNames: `assets/[name].[ext]`
      }
    }
  }
})