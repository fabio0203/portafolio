import { SectionReveal } from '../ui/SectionReveal'
import { useSite } from '../../i18n/LangContext'
import { config } from '../../data/content'
import { registrarEvento } from '../../lib/track'

export function Packages() {
  const siteData = useSite()
  const ui = siteData.ui

  const elegir = (nombre: string) => {
    registrarEvento('paquete', nombre)
    document.querySelector('#audit')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="packages" className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionReveal>
        <span
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase"
          style={{ color: 'var(--color-accent)' }}
        >
          <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
          {ui.packagesKicker}
        </span>
      </SectionReveal>
      <SectionReveal delay={0.1}>
        <h2
          className="mt-4 mb-12 leading-tight tracking-tight max-w-2xl"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-text)' }}
        >
          {ui.packagesTitle} <span style={{ color: 'var(--color-muted)' }}>{ui.packagesTitle2}</span>
        </h2>
      </SectionReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {siteData.packages.map((p, i) => (
          <SectionReveal key={p.name} delay={0.1 + i * 0.08}>
            <div
              className="relative h-full flex flex-col gap-5 p-7 rounded-2xl"
              style={{
                background: p.featured ? 'rgba(212,175,55,0.05)' : 'var(--color-surface)',
                border: `1px solid ${p.featured ? 'var(--color-accent)' : 'var(--color-border)'}`,
              }}
            >
              {p.featured && (
                <span
                  className="absolute -top-3 left-7 text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{ background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)' }}
                >
                  {ui.packagesPopular}
                </span>
              )}
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.35rem', color: 'var(--color-text)' }}>
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                  {p.description}
                </p>
              </div>
              {config.mostrarPrecios && (
                <div className="flex items-baseline gap-2">
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.9rem', color: 'var(--color-text)', whiteSpace: 'nowrap' }}>
                    {p.price}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{p.period}</span>
                </div>
              )}
              <ul className="flex flex-col gap-2.5 flex-1">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                    <span className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }}>→</span>
                    {it}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => elegir(p.name)}
                className="w-full py-3.5 rounded-full text-sm font-semibold transition-all duration-300"
                style={{
                  background: p.featured ? 'var(--color-accent)' : 'transparent',
                  color: p.featured ? '#000' : 'var(--color-text)',
                  border: p.featured ? 'none' : '1px solid var(--color-border)',
                  fontFamily: 'var(--font-display)',
                  cursor: 'pointer',
                  minHeight: 44,
                }}
              >
                {ui.packagesCta}
              </button>
            </div>
          </SectionReveal>
        ))}
      </div>
      <SectionReveal delay={0.3}>
        <p className="mt-8 text-sm text-center" style={{ color: 'var(--color-muted)' }}>
          {siteData.maintenance}
        </p>
      </SectionReveal>
    </section>
  )
}
