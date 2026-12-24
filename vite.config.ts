import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync, writeFileSync } from 'node:fs'

// /auditoria se comparte con su propio título e imagen: es la misma aplicación,
// pero LinkedIn, WhatsApp y Facebook leen estas etiquetas sin ejecutar JavaScript.
const paginaAuditoria = {
  name: 'pagina-auditoria',
  apply: 'build' as const,
  closeBundle() {
    const titulo = 'Diagnóstico gratis de tu web en 20 minutos | Almanac'
    const texto = 'Te decimos por qué tu negocio pierde clientes en internet y qué arreglar primero. Gratis, por videollamada.'
    const html = readFileSync('dist/index.html', 'utf8')
      .replace(/<title>[^<]*<\/title>/, `<title>${titulo}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${texto}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${titulo}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${texto}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, '$1https://almanac-solutions.tech/auditoria')
      .replace('/compartir.jpg', '/compartir-auditoria.jpg')
    writeFileSync('dist/auditoria.html', html)
  },
}

// Change base to match your GitHub repo name, e.g. '/my-portfolio/'
// Set VITE_BASE_PATH env var at build time to override.
export default defineConfig({
  plugins: [react(), tailwindcss(), paginaAuditoria],
  base: process.env.VITE_BASE_PATH ?? '/',
})
