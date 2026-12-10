import { useState } from 'react'
import { SectionReveal } from '../ui/SectionReveal'
import { useLang } from '../../i18n/LangContext'
import { PAQUETES, type Paquete } from '../../data/paquetes'
import { registrarEvento } from '../../lib/track'
import { PresupuestoModal } from '../ui/PresupuestoModal'
import { PROYECTO_MINIMO_USD, PRODUCTO_DESDE_USD, miles } from '../../data/precios'

/* Tres niveles al estilo Johnnie Walker (rojo · negro · azul):
   el del medio es el que más conviene y se destaca; el tercero es el exclusivo y sirve de ancla. */
export function Packages() {
  const { lang } = useLang()
  const { textos: t, paquetes } = PAQUETES[lang]
  const [abierto, setAbierto] = useState<Paquete | null>(null)
  // Quien entra por "Contar lo que necesito" llega con el tramo "menos del mínimo" ya marcado
  const [tramoInicial, setTramoInicial] = useState(-1)

  const elegir = (p: Paquete) => {
    registrarEvento('paquete', p.id)
    setTramoInicial(-1)
    setAbierto(p)
  }

  return (
    <section id="packages" className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionReveal>
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase" style={{ color: 'var(--color-accent)' }}>
          <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
          {t.kicker}
        </span>
      </SectionReveal>
      <SectionReveal delay={0.1}>
        <h2
          className="mt-4 leading-tight tracking-tight max-w-3xl"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-text)' }}
        >
          {t.titulo} <span style={{ color: 'var(--color-muted)' }}>{t.titulo2}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.nota}</p>
        <p className="mt-4 mb-12 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
          <strong style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>{t.minimo(miles(PROYECTO_MINIMO_USD, lang))}</strong>{' '}
          {t.minimoMenos(PRODUCTO_DESDE_USD)}{' '}
          <button
            type="button"
            onClick={() => { registrarEvento('paquete', 'idea'); setTramoInicial(0); setAbierto(paquetes[0]) }}
            className="underline underline-offset-4 cursor-pointer"
            style={{ color: 'var(--color-accent)' }}
          >
            {t.contarIdea}
          </button>
          {' · '}
          <a href="#nuestros-productos" className="underline underline-offset-4" style={{ color: 'var(--color-text)' }}>{t.verSistemas}</a>
        </p>
      </SectionReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:items-stretch">
        {paquetes.map((p, i) => {
          const anterior = i > 0 ? paquetes[i - 1].nombre : null
          const fondo = p.exclusivo
            ? 'linear-gradient(160deg, #1a1508 0%, #0b0b0b 55%, #14110a 100%)'
            : p.destacado ? 'rgba(212,175,55,0.06)' : 'var(--color-surface)'
          return (
            <SectionReveal key={p.id} delay={0.1 + i * 0.08}>
              <div
                className={`relative h-full flex flex-col gap-5 p-7 rounded-2xl ${p.destacado ? 'md:-translate-y-3' : ''}`}
                style={{
                  background: fondo,
                  border: `1px solid ${p.destacado ? 'var(--color-accent)' : p.exclusivo ? 'rgba(212,175,55,0.45)' : 'var(--color-border)'}`,
                  boxShadow: p.destacado ? '0 20px 60px -30px rgba(212,175,55,0.55)' : p.exclusivo ? 'inset 0 1px 0 rgba(247,240,115,0.15)' : 'none',
                }}
              >
                {(p.destacado || p.exclusivo) && (
                  <span
                    className="absolute -top-3 left-7 text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={p.destacado
                      ? { background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)' }
                      : { background: '#0b0b0b', color: 'var(--color-accent)', border: '1px solid rgba(212,175,55,0.6)', fontFamily: 'var(--font-display)' }}
                  >
                    {p.destacado ? t.destacado : t.exclusivo}
                  </span>
                )}
                <div>
                  <span className="text-xs font-medium tracking-[0.18em] uppercase" style={{ color: p.exclusivo || p.destacado ? 'var(--color-accent)' : 'var(--color-muted)' }}>{p.nivel}</span>
                  <h3 className="mt-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--color-text)' }}>
                    {p.nombre}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{p.frase}</p>
                </div>
                <ul className="flex flex-col gap-2.5 flex-1">
                  {anterior && (
                    <li className="flex items-start gap-3 text-sm leading-relaxed font-medium" style={{ color: 'var(--color-text)' }}>
                      <span className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }}>✓</span>
                      {t.todoLoDe(anterior)}
                    </li>
                  )}
                  {p.incluye.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                      <span className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }}>{anterior ? '+' : '→'}</span>
                      {it}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => elegir(p)}
                  className="w-full py-3.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer"
                  style={{
                    background: p.destacado ? 'var(--color-accent)' : 'transparent',
                    color: p.destacado ? '#000' : p.exclusivo ? 'var(--color-accent)' : 'var(--color-text)',
                    border: p.destacado ? 'none' : `1px solid ${p.exclusivo ? 'rgba(212,175,55,0.6)' : 'var(--color-border)'}`,
                    fontFamily: 'var(--font-display)',
                    minHeight: 44,
                  }}
                >
                  {t.boton}
                </button>
              </div>
            </SectionReveal>
          )
        })}
      </div>

      <PresupuestoModal paquete={abierto} tramoInicial={tramoInicial} onClose={() => setAbierto(null)} />
    </section>
  )
}
