import { SectionReveal } from '../ui/SectionReveal'
import { Carrusel } from '../ui/Carrusel'
import { useLang, useSite } from '../../i18n/LangContext'
import { productos } from '../../data/productos'
import type { ProductoId } from '../../data/precios'
import { alPulsarEnlace } from '../../lib/rutas'
import { registrarEvento } from '../../lib/track'

const EN_PORTADA: ProductoId[] = ['fitmanager', 'astrogestion']

/** Sección de la portada que enseña los sistemas propios y lleva a su página de producto. */
export function NuestrosProductos() {
  const { lang } = useLang()
  const ui = useSite().ui
  return (
    <section id="nuestros-productos" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <h2
            className="leading-tight tracking-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-text)' }}
          >
            {ui.productosTitulo}
          </h2>
          <p className="mt-4 text-lg max-w-2xl" style={{ color: 'var(--color-muted)' }}>{ui.productosSub}</p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {EN_PORTADA.map((id, k) => {
            const p = productos[lang][id]
            const ruta = `/productos/${id}`
            return (
              <SectionReveal key={id} delay={k * 0.1}>
                <article className="h-full flex flex-col rounded-2xl overflow-hidden" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  <Carrusel fotos={p.capturas} proporcion="16/10" />
                  <div className="flex flex-col gap-3 p-7 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.acento }} />
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.5rem', color: 'var(--color-text)' }}>{p.nombre}</h3>
                    </div>
                    <p className="leading-relaxed" style={{ color: 'var(--color-muted)' }}>{p.tagline}</p>
                    <div className="mt-auto pt-3">
                      <a
                        href={ruta}
                        onClick={(e) => {
                          registrarEvento('portada_producto', id)
                          alPulsarEnlace(e, ruta)
                        }}
                        className="inline-block"
                        style={{ background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)', fontWeight: 700, borderRadius: '999px', padding: '0.8rem 1.5rem' }}
                      >
                        {ui.productosBoton}
                      </a>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
