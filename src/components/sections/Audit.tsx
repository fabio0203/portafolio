import { useState } from 'react'
import { SectionReveal } from '../ui/SectionReveal'
import { useLang } from '../../i18n/LangContext'
import { config, whatsappHref } from '../../data/content'
import { enviarSolicitud, registrarEvento } from '../../lib/track'

type Estado = 'listo' | 'enviando' | 'ok' | 'error'

const campo: React.CSSProperties = {
  width: '100%',
  background: 'var(--color-surface-2)',
  border: '1px solid var(--color-border)',
  borderRadius: '0.75rem',
  padding: '0.85rem 1rem',
  color: 'var(--color-text)',
  fontSize: '16px',
  outline: 'none',
}

export function Audit() {
  const { lang, site } = useLang()
  const ui = site.ui
  const f = ui.form
  const [estado, setEstado] = useState<Estado>('listo')
  const [aviso, setAviso] = useState('')
  const [d, setD] = useState({ nombre: '', negocio: '', web: '', correo: '', telefono: '', necesidad: '', empresa2: '' })
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setD((v) => ({ ...v, [k]: e.target.value }))

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (d.empresa2) return // trampa para robots
    if (!d.nombre.trim() || !(d.correo.trim() || d.telefono.trim())) {
      setAviso(f.required)
      return
    }
    setAviso('')
    setEstado('enviando')
    const datos = {
      nombre: d.nombre.trim(),
      negocio: d.negocio.trim(),
      web: d.web.trim(),
      correo: d.correo.trim(),
      telefono: d.telefono.trim(),
      necesidad: d.necesidad.trim(),
      idiomaForm: lang,
    }
    const ok = await enviarSolicitud(datos)
    if (ok || !config.apiWeb) {
      // Sin conexión configurada, se abre WhatsApp con los datos para no perder el contacto.
      if (!config.apiWeb) window.open(whatsappHref(`${site.whatsappTexto}.\n${datos.nombre} · ${datos.negocio} · ${datos.web}\n${datos.necesidad}`), '_blank')
      setEstado('ok')
    } else setEstado('error')
  }

  return (
    <section id="audit" className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 p-7 md:p-12 rounded-3xl"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div className="flex flex-col gap-6">
          <SectionReveal>
            <span
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase"
              style={{ color: 'var(--color-accent)' }}
            >
              <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
              {ui.auditKicker}
            </span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2
              className="leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-text)' }}
            >
              {ui.auditTitle}
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted)' }}>
              {ui.auditText}
            </p>
          </SectionReveal>
          <ul className="flex flex-col gap-3">
            {ui.auditPoints.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm" style={{ color: 'var(--color-text)' }}>
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0"
                  style={{ background: 'rgba(201,240,77,0.12)', color: 'var(--color-accent)' }}
                >
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {estado === 'ok' ? (
          <div className="flex flex-col items-center justify-center text-center gap-4 p-8 rounded-2xl" style={{ background: 'var(--color-surface-2)' }}>
            <span className="text-4xl" aria-hidden>✓</span>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--color-text)' }}>{f.ok}</p>
          </div>
        ) : (
          <form onSubmit={enviar} onFocus={() => registrarEvento('auditoria_abierta')} className="flex flex-col gap-3" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input style={campo} placeholder={f.name} value={d.nombre} onChange={set('nombre')} autoComplete="name" aria-label={f.name} />
              <input style={campo} placeholder={f.business} value={d.negocio} onChange={set('negocio')} autoComplete="organization" aria-label={f.business} />
            </div>
            <input style={campo} placeholder={f.website} value={d.web} onChange={set('web')} inputMode="url" autoComplete="url" aria-label={f.website} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input style={campo} type="email" placeholder={f.email} value={d.correo} onChange={set('correo')} autoComplete="email" aria-label={f.email} />
              <input style={campo} type="tel" placeholder={f.phone} value={d.telefono} onChange={set('telefono')} autoComplete="tel" aria-label={f.phone} />
            </div>
            <textarea style={{ ...campo, minHeight: 96, resize: 'vertical' }} placeholder={f.need} value={d.necesidad} onChange={set('necesidad')} aria-label={f.need} />
            {/* trampa para robots: invisible para personas */}
            <input value={d.empresa2} onChange={set('empresa2')} tabIndex={-1} autoComplete="off" aria-hidden style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            {aviso && <p className="text-sm" style={{ color: '#ffb4a8' }}>{aviso}</p>}
            {estado === 'error' && <p className="text-sm" style={{ color: '#ffb4a8' }}>{f.error}</p>}
            <button
              type="submit"
              disabled={estado === 'enviando'}
              className="mt-1 py-4 rounded-full text-sm font-semibold transition-all duration-300"
              style={{ background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)', border: 'none', cursor: 'pointer', minHeight: 48, opacity: estado === 'enviando' ? 0.7 : 1 }}
            >
              {estado === 'enviando' ? f.sending : f.send}
            </button>
            <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{f.privacy}</p>
          </form>
        )}
      </div>
    </section>
  )
}
