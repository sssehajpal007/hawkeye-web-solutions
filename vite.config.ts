import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { handleContactRequest } from './api/contact.ts'

function localContactApiPlugin(mode: string): Plugin {
  const localEnv = loadEnv(mode, process.cwd(), '')

  return {
    name: 'hawkeye-local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        void handleContactRequest(req, res, {
          env: { ...process.env, ...localEnv },
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localContactApiPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}))
