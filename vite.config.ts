import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import deployment from './deployment.json'
import tailwind from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const { PAGES_BASE } = loadEnv(mode, '.', '')
  const base = command === 'serve' ? '/' : PAGES_BASE || deployment.base
  if (!/^\/(?:[\w.-]+\/)*$/.test(base)) {
    throw new Error('PAGES_BASE must start and end with /')
  }
  return { base, plugins: [react(), tailwind()] }
})