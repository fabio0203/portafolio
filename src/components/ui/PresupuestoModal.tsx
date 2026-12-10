import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../../i18n/LangContext'
import { PAQUETES, type Paquete } from '../../data/paquetes'
import { config, whatsappHref } from '../../data/content'
import { enviarSolicitud, refContacto, registrarContacto, registrarEvento } from '../../lib/track'
import { PROYECTO_MINIMO_USD, TRAMOS_PRESUPUESTO_USD, PRODUCTO_DESDE_USD, miles } from '../../data/precios'

type Paso = 'preguntas' | 'datos' | 'ok' | 'rescate'
type Respuestas = Record<string, boolean | undefined>

const campo = 'w-full rounded-xl px-4 text-base outline-none focus:ring-2'
const estiloCampo = { background: 'var(--color-surface-2)', border: '1px solid var(--color-border)', color: 'var(--color-text)', minHeight: 48 } as const

/** Formulario de presupuesto en dos pasos (preguntas de sí o no y datos de contacto),
 *  con rescate por WhatsApp o correo si la persona lo cierra sin terminar. */
export function PresupuestoModal({ paquete, onClose, tramoInicial = -1 }: { paquete: Paquete | null; onClose: () => void; tramoInicial?: number }) {
  const { lang } = useLang()
  const t = PAQUETES[lang].textos
  const [paso, setPaso] = useState<Paso>('preguntas')
  const [resp, setResp] = useState<Respuestas>({})
  const [d, setD] = useState({ negocio: '', web: '', nombre: '', telefono: '', correo: '', trampa: '' })
  const [aviso, setAviso] = useState('')
  // Tramo de presupuesto elegido: -1 = sin elegir, 0 = menos del mínimo, 1… = tramos siguientes
  const [tramo, setTramo] = useState(-1)
  // Lo que la persona necesita, con sus palabras. Obligatorio si su presupuesto es menor que el mínimo.
  const [necesita, setNecesita] = useState('')
  const [enviando, setEnviando] = useState(false)
  const ref = refContacto()
  // Entró por "Contar lo que necesito": no hay paquete elegido, solo su idea y su presupuesto
  const modoIdea = tramoInicial === 0

  // Cada vez que se abre un paquete, se empieza de cero
  useEffect(() => {
    if (!paquete) return
    setPaso('preguntas'); setResp({}); setAviso(''); setEnviando(false); setTramo(tramoInicial); setNecesita('')
    setD({ negocio: '', web: '', nombre: '', telefono: '', correo: '', trampa: '' })
  }, [paquete, tramoInicial])

  const pedirCierre = () => {
    if (paso === 'ok' || paso === 'rescate') return onClose()
    registrarEvento('presupuesto_abandono', paquete?.id ?? '')
    setPaso('rescate')
  }

  useEffect(() => {
    if (!paquete) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') pedirCierre() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  })

  if (!paquete) return <AnimatePresence />

  // Tramos: menos del mínimo, entre cada par de cortes y más del último corte
  const cortes = TRAMOS_PRESUPUESTO_USD.map((n) => miles(n, lang))
  const tramos = [
    t.menosDe(cortes[0]),
    ...cortes.slice(0, -1).map((c, k) => t.entre(c, cortes[k + 1])),
    t.masDe(cortes[cortes.length - 1]),
  ]
  const textoTramo = tramo >= 0 ? `${t.etiquetaPresupuesto}: ${tramos[tramo]} USD` : ''

  const resumen = [
    ...(modoIdea ? [] : paquete.preguntas)
      .filter((q) => resp[q.id] !== undefined)
      .map((q) => `${q.texto} ${resp[q.id] ? t.si : t.no}`),
    ...(textoTramo ? [textoTramo] : []),
    ...(necesita.trim() ? [`${t.etiquetaNecesidad}: ${necesita.trim()}`] : []),
  ]
  const tieneWeb = resp.tieneWeb === true

  const saludo = modoIdea ? t.ideaWhatsApp : t.mensajeWhatsApp(paquete.nombre)
  const textoWhatsApp = `${saludo} (ref ${ref}).` +
    (resumen.length ? `\n${resumen.join('\n')}` : '') +
    (d.negocio ? `\n${t.negocio}: ${d.negocio}` : '')
  const correoHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${config.email}&su=${encodeURIComponent(`${saludo} · ref ${ref}`)}&body=${encodeURIComponent(resumen.join('\n'))}`

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (d.trampa) return
    if (!d.nombre.trim() || !(d.negocio.trim() || d.web.trim())) { setAviso(t.faltan); return }
    if (!(d.telefono.trim() || d.correo.trim())) { setAviso(t.unaVia); return }
    setAviso(''); setEnviando(true)
    const ok = await enviarSolicitud({
      nombre: d.nombre.trim(),
      negocio: d.negocio.trim(),
      web: d.web.trim(),
      correo: d.correo.trim(),
      telefono: d.telefono.trim(),
      necesidad: `${modoIdea ? t.ideaEtiqueta : `Presupuesto «${paquete.nombre}»`}. ${resumen.join(' · ')}`,
      idiomaForm: lang,
      tipo: 'presupuesto',
      paquete: modoIdea ? t.ideaEtiqueta : paquete.nombre,
    })
    setEnviando(false)
    if (ok || !config.apiWeb) {
      if (!config.apiWeb) window.open(whatsappHref(textoWhatsApp), '_blank')
      registrarEvento('presupuesto_enviado', paquete.id)
      setPaso('ok')
    } else setAviso(t.error)
  }

  const botonVia = (canal: 'WhatsApp' | 'Correo') => (
    <a
      href={canal === 'WhatsApp' ? whatsappHref(textoWhatsApp) : correoHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => { registrarContacto(canal, ref, `presupuesto-${paquete.id}`); setTimeout(onClose, 300) }}
      className="flex-1 flex items-center justify-center gap-2 rounded-full text-sm font-semibold"
      style={{
        minHeight: 48,
        background: canal === 'WhatsApp' ? 'var(--color-accent)' : 'transparent',
        color: canal === 'WhatsApp' ? '#000' : 'var(--color-text)',
        border: canal === 'WhatsApp' ? 'none' : '1px solid var(--color-border)',
        fontFamily: 'var(--font-display)',
        textDecoration: 'none',
      }}
    >
      {canal === 'WhatsApp' ? '💬 WhatsApp' : `✉ ${t.correo}`}
    </a>
  )

  return (
    <AnimatePresence>
      <motion.div
        key="fondo"
        className="fixed inset-0 z-[90]"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={pedirCierre}
      />
      <motion.div
        key="tarjeta"
        className="fixed inset-0 z-[91] flex items-end sm:items-center justify-center sm:p-6 pointer-events-none"
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="presupuesto-titulo"
          className="pointer-events-auto relative w-full sm:max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        >
          <button
            onClick={pedirCierre}
            aria-label="Cerrar"
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-xs cursor-pointer"
            style={{ color: 'var(--color-muted)', border: '1px solid var(--color-border)' }}
          >
            ✕
          </button>

          <div className="pr-10">
            {!modoIdea && <span className="text-xs font-medium tracking-[0.2em] uppercase" style={{ color: 'var(--color-accent)' }}>{paquete.nivel}</span>}
            <h3 id="presupuesto-titulo" className="mt-1 leading-tight" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--color-text)' }}>
              {paso === 'rescate' ? t.rescateTitulo : paso === 'ok' ? t.okTitulo : modoIdea ? t.ideaTitulo : paquete.nombre}
            </h3>
          </div>

          {(paso === 'preguntas' || paso === 'datos') && (
            <div className="flex gap-1.5" aria-hidden>
              {[0, 1].map((k) => (
                <span key={k} className="h-1 flex-1 rounded-full" style={{ background: (paso === 'datos' || k === 0) ? 'var(--color-accent)' : 'var(--color-border)' }} />
              ))}
            </div>
          )}

          {paso === 'preguntas' && (
            <>
              <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{modoIdea ? t.ideaPaso1 : t.paso1}</p>
              <div className="flex flex-col gap-3">
                {(modoIdea ? [] : paquete.preguntas).map((q) => (
                  <div key={q.id} className="flex items-center justify-between gap-3">
                    <span className="text-sm leading-snug" style={{ color: 'var(--color-text)' }}>{q.texto}</span>
                    <div className="flex shrink-0 rounded-full p-1" style={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)' }} role="group" aria-label={q.texto}>
                      {[true, false].map((v) => (
                        <button
                          key={String(v)}
                          type="button"
                          aria-pressed={resp[q.id] === v}
                          onClick={() => setResp((r) => ({ ...r, [q.id]: v }))}
                          className="px-4 rounded-full text-sm font-semibold cursor-pointer"
                          style={{ minHeight: 36, background: resp[q.id] === v ? 'var(--color-accent)' : 'transparent', color: resp[q.id] === v ? '#000' : 'var(--color-muted)' }}
                        >
                          {v ? t.si : t.no}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
                <span className="text-sm leading-snug" style={{ color: 'var(--color-text)' }}>{t.invertir}</span>
                <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{t.invertirAyuda}</span>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={t.invertir}>
                  {tramos.map((txt, k) => (
                    <button
                      key={txt}
                      type="button"
                      role="radio"
                      aria-checked={tramo === k}
                      onClick={() => { setTramo(k); setAviso(''); registrarEvento('presupuesto_tramo', String(k)) }}
                      className="rounded-xl px-3 text-sm font-semibold cursor-pointer"
                      style={{
                        minHeight: 44,
                        background: tramo === k ? 'var(--color-accent)' : 'var(--color-surface-2)',
                        color: tramo === k ? '#000' : 'var(--color-text)',
                        border: `1px solid ${tramo === k ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      }}
                    >
                      {txt}
                    </button>
                  ))}
                </div>
                {tramo === 0 && (
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                    {t.notaMenos(miles(PROYECTO_MINIMO_USD, lang), PRODUCTO_DESDE_USD)}{' '}
                    <a href="#nuestros-productos" onClick={onClose} className="underline underline-offset-4" style={{ color: 'var(--color-accent)' }}>{t.verSistemas}</a>
                  </p>
                )}
                <label className="flex flex-col gap-1.5 pt-2">
                  <span className="text-sm leading-snug" style={{ color: 'var(--color-text)' }}>{t.queNecesitas}</span>
                  <textarea
                    className={campo}
                    style={{ ...estiloCampo, minHeight: 84, paddingTop: 12, paddingBottom: 12, resize: 'vertical' }}
                    value={necesita}
                    onChange={(e) => { setNecesita(e.target.value.slice(0, 500)); setAviso('') }}
                    placeholder={t.queNecesitasEj}
                    rows={3}
                    maxLength={500}
                  />
                </label>
                {aviso && <p className="text-xs" style={{ color: '#e8a33d' }} role="status">{aviso}</p>}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (tramo < 0) { setAviso(t.faltaInvertir); return }
                  if ((tramo === 0 || modoIdea) && necesita.trim().length < 5) { setAviso(t.faltaNecesidad); return }
                  setAviso(''); registrarEvento('presupuesto_paso2', paquete.id); setPaso('datos')
                }}
                className="w-full rounded-full text-sm font-semibold cursor-pointer"
                style={{ minHeight: 48, background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)' }}
              >
                {t.siguiente}
              </button>
            </>
          )}

          {paso === 'datos' && (
            <form onSubmit={enviar} className="flex flex-col gap-3" noValidate>
              <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{t.paso2}</p>
              <label className="flex flex-col gap-1 text-sm" style={{ color: 'var(--color-text)' }}>
                {t.negocio}
                <input className={campo} style={estiloCampo} value={d.negocio} onChange={(e) => setD({ ...d, negocio: e.target.value })} autoComplete="organization" />
                <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{t.negocioAyuda}</span>
              </label>
              {tieneWeb && (
                <label className="flex flex-col gap-1 text-sm" style={{ color: 'var(--color-text)' }}>
                  {t.web}
                  <input className={campo} style={estiloCampo} value={d.web} onChange={(e) => setD({ ...d, web: e.target.value })} inputMode="url" autoComplete="url" placeholder="tunegocio.com" />
                </label>
              )}
              <label className="flex flex-col gap-1 text-sm" style={{ color: 'var(--color-text)' }}>
                {t.nombre}
                <input className={campo} style={estiloCampo} value={d.nombre} onChange={(e) => setD({ ...d, nombre: e.target.value })} autoComplete="name" />
              </label>
              <label className="flex flex-col gap-1 text-sm" style={{ color: 'var(--color-text)' }}>
                {t.whatsapp}
                <input className={campo} style={estiloCampo} value={d.telefono} onChange={(e) => setD({ ...d, telefono: e.target.value })} type="tel" inputMode="tel" autoComplete="tel" placeholder="+1 305 …" />
              </label>
              <label className="flex flex-col gap-1 text-sm" style={{ color: 'var(--color-text)' }}>
                {t.correo}
                <input className={campo} style={estiloCampo} value={d.correo} onChange={(e) => setD({ ...d, correo: e.target.value })} type="email" inputMode="email" autoComplete="email" />
              </label>
              <input tabIndex={-1} aria-hidden className="hidden" value={d.trampa} onChange={(e) => setD({ ...d, trampa: e.target.value })} />
              <p className="text-xs" style={{ color: aviso ? '#e8a33d' : 'var(--color-muted)' }} role="status">{aviso || t.unaVia}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => setPaso('preguntas')} className="rounded-full px-5 text-sm cursor-pointer" style={{ minHeight: 48, border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>{t.atras}</button>
                <button type="submit" disabled={enviando} className="flex-1 rounded-full text-sm font-semibold cursor-pointer" style={{ minHeight: 48, background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)', opacity: enviando ? 0.6 : 1 }}>
                  {enviando ? t.enviando : t.enviar}
                </button>
              </div>
            </form>
          )}

          {(paso === 'preguntas' || paso === 'datos') && (
            <div className="pt-4 flex flex-col gap-3" style={{ borderTop: '1px solid var(--color-border)' }}>
              <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{t.prefieres}</span>
              <div className="flex gap-2">{botonVia('WhatsApp')}{botonVia('Correo')}</div>
            </div>
          )}

          {paso === 'rescate' && (
            <>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.rescateTexto}</p>
              <div className="flex gap-2">{botonVia('WhatsApp')}{botonVia('Correo')}</div>
              <div className="flex justify-between text-sm">
                <button type="button" onClick={() => setPaso('preguntas')} className="cursor-pointer underline underline-offset-4" style={{ color: 'var(--color-accent)', minHeight: 44 }}>{t.volver}</button>
                <button type="button" onClick={onClose} className="cursor-pointer" style={{ color: 'var(--color-muted)', minHeight: 44 }}>{t.noGracias}</button>
              </div>
            </>
          )}

          {paso === 'ok' && (
            <>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.okTexto}</p>
              <button type="button" onClick={onClose} className="w-full rounded-full text-sm font-semibold cursor-pointer" style={{ minHeight: 48, background: 'var(--color-accent)', color: '#000' }}>OK</button>
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
