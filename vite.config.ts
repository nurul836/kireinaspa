import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { deploymentForMode } from './scripts/deployment.mjs'
import tailwind from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const { base, router } = deploymentForMode(mode, command)
  return {
    base,
    build: { outDir: 'dist' },
    define: { 'import.meta.env.VITE_ROUTER_MODE': JSON.stringify(router) },
    plugins: [react(), tailwind()],
  }
})
