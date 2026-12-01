import { SectionReveal } from '../ui/SectionReveal'
import { useSite } from '../../i18n/LangContext'
import { Carrusel } from '../ui/Carrusel'

export function About() {
  const siteData = useSite()
  const ui = siteData.ui
  return (
    <section id="about" className="py-32 md:py-48 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* Image / founder column */}
        <SectionReveal direction="left">
          <div className="relative rounded-2xl overflow-hidden" style={{ border: '1px solid var(--color-border)' }}>
            <Carrusel fotos={siteData.aboutPhotos} proporcion="4/5" ajuste="cover" arriba={false} intervalo={6000} />
            {/* Accent corner decoration */}
            <div
              className="absolute bottom-0 left-0 w-24 h-24 rounded-tr-2xl pointer-events-none"
              style={{ background: 'var(--color-accent)', opacity: 0.15 }}
            />
          </div>
        </SectionReveal>

        {/* Text column */}
        <div className="flex flex-col gap-8">
          <SectionReveal delay={0.1}>
            <span
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase"
              style={{ color: 'var(--color-accent)' }}
            >
              <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
              {ui.aboutKicker}
            </span>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <h2
              className="leading-tight tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: 'var(--color-text)',
              }}
            >
              {ui.aboutTitle}{' '}
              <span style={{ color: 'var(--color-muted)' }}>
                {ui.aboutTitle2}
              </span>
            </h2>
          </SectionReveal>

          <div className="flex flex-col gap-4">
            {siteData.aboutText.map((para, i) => (
              <SectionReveal key={i} delay={0.3 + i * 0.1}>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: 'var(--color-muted)' }}
                >
                  {para}
                </p>
              </SectionReveal>
            ))}
          </div>

          {/* Stack / áreas de especialidad */}
          <SectionReveal delay={0.6}>
            <div className="flex flex-wrap gap-2 pt-2">
              {['React', 'Django', 'TypeScript', 'PostgreSQL', 'Next.js', 'SEO', 'n8n'].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-xs rounded-full border"
                  style={{
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-muted)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
