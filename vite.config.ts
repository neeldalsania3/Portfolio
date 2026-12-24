import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Connect } from 'vite'
import { pageHead } from './src/seo.ts'

const resumeDownload: Connect.NextHandleFunction = (req, res, next) => {
  const path = req.url?.split('?')[0]
  if ((req.method === 'GET' || req.method === 'HEAD') && (path === '/resume' || path === '/resume/')) {
    req.url = '/Neel_Dalsania_Resume.pdf'
    res.setHeader('Content-Disposition', 'attachment; filename="Neel_Dalsania_Resume.pdf"')
  }
  next()
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const origin = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : ''
  return {
    plugins: [react(), {
      name: 'resume-download',
      configureServer(server) {
        server.middlewares.use(resumeDownload)
      },
      configurePreviewServer(server) {
        server.middlewares.use(resumeDownload)
      },
    }, {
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
