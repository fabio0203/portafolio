import { useEffect } from 'react'
import { useLang } from '../i18n/LangContext'
import { useContactModal } from '../context/ContactModalContext'
import { CLIENTES, type Cliente } from '../data/clientes'
import { PROYECTO_MINIMO_USD, miles } from '../data/precios'
import { SectionReveal } from '../components/ui/SectionReveal'
import { Carrusel } from '../components/ui/Carrusel'
import { CountUp } from '../components/ui/CountUp'
import { alPulsarEnlace } from '../lib/rutas'
import { registrarEvento } from '../lib/track'

const display = { fontFamily: 'var(--font-display)' } as const
const etiqueta = 'text-xs font-semibold tracking-[0.2em] uppercase'

function Bloque({ c, n }: { c: Cliente; n: number }) {
  const { lang } = useLang()
  const t = CLIENTES[lang].textos
  return (
    <article id={c.id} className="py-16 md:py-24 border-t" style={{ borderColor: 'var(--color-border)' }}>
      {/* Cabecera: número, empresa y titular */}
      <SectionReveal>
        <div className="flex items-baseline gap-4">
          <span className="tabular-nums text-sm" style={{ ...display, color: 'var(--color-accent)' }}>{String(n).padStart(2, '0')}</span>
          <span className={etiqueta} style={{ color: 'var(--color-muted)' }}>{c.sector}</span>
        </div>
        <h2 className="mt-3 leading-[1.05] tracking-tight" style={{ ...display, fontWeight: 700, fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', color: 'var(--color-text)' }}>
          {c.empresa}
        </h2>
        <p className="mt-3 max-w-2xl" style={{ ...display, fontSize: 'clamp(1.15rem, 2.2vw, 1.5rem)', color: 'var(--color-muted)' }}>{c.titular}</p>
      </SectionReveal>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-14 items-start">
        {/* Quién y de dónde partimos */}
        <div className="md:col-span-5 flex flex-col gap-8">
          <SectionReveal delay={0.05}>
            <div className="rounded-2xl p-6" style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.45)' }}>
              <p className={etiqueta} style={{ color: 'var(--color-accent)' }}>{t.contacto}</p>
              <p className="mt-3 leading-tight" style={{ ...display, fontWeight: 700, fontSize: '1.6rem', color: 'var(--color-text)' }}>{c.persona}</p>
              <p className="mt-1 text-sm" style={{ color: 'var(--color-muted)' }}>{c.cargo}</p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className={etiqueta} style={{ color: 'var(--color-accent)' }}>{t.partida}</p>
            <p className="mt-3 leading-relaxed" style={{ color: 'var(--color-muted)' }}>{c.partida}</p>
          </SectionReveal>
        </div>

        {/* Capturas */}
        <div className="md:col-span-7">
          <SectionReveal delay={0.1}>
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
              <Carrusel fotos={c.fotos.map((src, k) => ({ src, alt: `${c.empresa} — ${k + 1}` }))} proporcion="19/10" />
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Fases, en orden */}
      <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-7">
          <SectionReveal>
            <p className={etiqueta} style={{ color: 'var(--color-accent)' }}>{t.fases}</p>
          </SectionReveal>
          <ol className="mt-6 flex flex-col">
            {c.fases.map((f, k) => (
              <li key={f.nombre} className="relative flex gap-5 pb-8 last:pb-0">
                {k < c.fases.length - 1 && (
                  <span aria-hidden className="absolute left-[17px] top-9 bottom-0 w-px" style={{ background: 'rgba(212,175,55,0.35)' }} />
                )}
                <span
                  className="relative shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm tabular-nums"
                  style={{ ...display, fontWeight: 700, color: 'var(--color-accent)', border: '1px solid rgba(212,175,55,0.6)', background: 'var(--color-bg, #080808)' }}
                >
                  {k + 1}
                </span>
                <SectionReveal delay={0.04 * k}>
                  <h3 className="leading-snug pt-1" style={{ ...display, fontWeight: 700, fontSize: '1.15rem', color: 'var(--color-text)' }}>{f.nombre}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed max-w-xl" style={{ color: 'var(--color-muted)' }}>{f.texto}</p>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-5">
          <SectionReveal>
            <p className={etiqueta} style={{ color: 'var(--color-accent)' }}>{t.entregado}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {c.entregado.map((e) => (
                <li key={e} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                  <span className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }}>→</span>
                  {e}
                </li>
              ))}
            </ul>
            {c.enlace && (
              <a
                href={c.enlace}
                target="_blank"
                rel="noopener"
                className="inline-block mt-6 text-sm font-semibold underline underline-offset-4"
                style={{ color: 'var(--color-text)' }}
              >
                {c.enlaceTexto} →
              </a>
            )}
          </SectionReveal>
        </div>
      </div>

      {/* Cifras */}
      <SectionReveal>
        <p className={`${etiqueta} mt-14`} style={{ color: 'var(--color-accent)' }}>{t.cifras}</p>
        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 py-7 border-t border-b" style={{ borderColor: 'var(--color-border)' }}>
          {c.cifras.map((m) => (
            <div key={m.label} className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-bold tabular-nums leading-none" style={{ ...display, color: 'var(--color-text)' }}>
                <CountUp end={m.value} suffix={m.suffix} prefix={m.prefix} staticDisplay={m.display} />
              </span>
              <span className="text-xs leading-snug" style={{ color: 'var(--color-muted)' }}>{m.label}</span>
            </div>
          ))}
        </div>
      </SectionReveal>

      {c.testimonio && (
        <SectionReveal>
          <figure className="mt-10 max-w-3xl">
            <blockquote className="leading-snug" style={{ ...display, fontSize: 'clamp(1.2rem, 2.4vw, 1.7rem)', color: 'var(--color-text)' }}>
              «{c.testimonio}»
            </blockquote>
            <figcaption className="mt-3 text-sm" style={{ color: 'var(--color-muted)' }}>— {c.testimonioDe}</figcaption>
          </figure>
        </SectionReveal>
      )}
    </article>
  )
}

/** Página de clientes: los dos trabajos más significativos, fase por fase. */
export function Clientes() {
  const { lang } = useLang()
  const { textos: t, clientes } = CLIENTES[lang]
  const { openModal } = useContactModal()
  useEffect(() => { document.title = t.titulo }, [t.titulo])

  return (
    <div className="pt-32 md:pt-40 pb-8 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionReveal>
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase" style={{ color: 'var(--color-accent)' }}>
          <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
          {t.kicker}
        </span>
        <h1 className="mt-4 leading-[1.02] tracking-tight max-w-4xl" style={{ ...display, fontWeight: 700, fontSize: 'clamp(2.6rem, 7vw, 5rem)', color: 'var(--color-text)' }}>
          {t.h1} <span style={{ color: 'var(--color-muted)' }}>{t.h1b}</span>
        </h1>
        <p className="mt-6 mb-12 max-w-2xl leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.intro}</p>
      </SectionReveal>

      {clientes.map((c, i) => <Bloque key={c.id} c={c} n={i + 1} />)}

      <section className="py-16 md:py-24 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <SectionReveal>
          <h2 className="leading-tight tracking-tight max-w-3xl" style={{ ...display, fontWeight: 700, fontSize: 'clamp(1.9rem, 4.5vw, 3rem)', color: 'var(--color-text)' }}>{t.cierreTitulo}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.cierreTexto(miles(PROYECTO_MINIMO_USD, lang))}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="/#packages"
              onClick={(e) => { registrarEvento('clientes_cta', 'presupuesto'); alPulsarEnlace(e, '/#packages') }}
              className="inline-flex items-center justify-center px-7 rounded-full text-sm font-semibold"
              style={{ ...display, minHeight: 48, background: 'var(--color-accent)', color: '#000' }}
            >
              {t.cierreBoton}
            </a>
            <button
              type="button"
              onClick={() => { registrarEvento('clientes_cta', 'hablemos'); openModal() }}
              className="inline-flex items-center justify-center px-7 rounded-full text-sm font-semibold cursor-pointer"
              style={{ ...display, minHeight: 48, background: 'transparent', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
            >
              {t.cierreBoton2}
            </button>
          </div>
        </SectionReveal>
      </section>
    </div>
  )
}
