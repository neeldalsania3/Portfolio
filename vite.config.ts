import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { pageHead } from './src/seo.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const origin = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : ''
  return {
    plugins: [react(), {
      name: 'portfolio-dev-metadata',
      apply: 'serve',
      transformIndexHtml(html, context) {
        const path = new URL(context.originalUrl || context.path, origin || 'http://localhost').pathname.replace(/\/$/, '')
        return html.replace('<!--page-head-->', () => pageHead(path, origin))
      },
    }],
    define: { 'import.meta.env.SITE_ORIGIN': JSON.stringify(origin) },
  }
})
