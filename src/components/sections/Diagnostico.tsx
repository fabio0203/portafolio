import { useEffect, useMemo, useRef, useState } from 'react'
import { SectionReveal } from '../ui/SectionReveal'
import { useLang } from '../../i18n/LangContext'
import { config } from '../../data/content'
import { registrarEvento } from '../../lib/track'

/* Diagnóstico gratis de 20 minutos (sección #audit).
 * Paso 1: formulario segmentado → Apps Script (web_diagnostico).
 * Paso 2: horas libres de la Agenda (?accion=huecos&tipo=diagnostico) → cita (web_diagnostico_cita).
 * Paso 3: confirmación con Meet, Google Calendar, .ics y WhatsApp prellenado.
 * Sin URL de script (config.diagnosticoScript vacía) funciona en modo simulación y no guarda nada.
 * Nunca se manda un WhatsApp automático: solo se abren enlaces que pulsa la persona. */

const CUBA = 'America/Havana'
const VEINTE = 20 * 60000
const RE_SCRIPT = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/

function scriptUrl(): string {
  const q = new URLSearchParams(window.location.search)
  const o = q.get('script')
  if (o && RE_SCRIPT.test(o)) return o
  return config.diagnosticoScript || ''
}

const PREFIJOS: Record<string, string> = {
  'America/Havana': '+53', 'America/Panama': '+507', 'America/Mexico_City': '+52', 'America/Monterrey': '+52', 'America/Cancun': '+52',
  'America/Tijuana': '+52', 'America/Bogota': '+57', 'America/Lima': '+51', 'America/Santiago': '+56', 'America/Argentina/Buenos_Aires': '+54',
  'America/Caracas': '+58', 'America/Santo_Domingo': '+1', 'America/Puerto_Rico': '+1', 'America/Guatemala': '+502', 'America/Costa_Rica': '+506',
  'America/El_Salvador': '+503', 'America/Tegucigalpa': '+504', 'America/Managua': '+505', 'America/Guayaquil': '+593', 'America/Montevideo': '+598',
  'America/Asuncion': '+595', 'America/La_Paz': '+591', 'Europe/Madrid': '+34',
}

function visitante(): string {
  try {
    let v = localStorage.getItem('almanac_vid')
    if (!v) { v = Math.random().toString(36).slice(2, 14); localStorage.setItem('almanac_vid', v) }
    return v
  } catch { return 'anon' }
}

function offsetCuba(d: Date) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: CUBA, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(d)
  const g: Record<string, string> = {}
  p.forEach((x) => { g[x.type] = x.value })
  return (Date.UTC(+g.year, +g.month - 1, +g.day, +g.hour, +g.minute) - d.getTime()) / 60000
}

/** Horas de ejemplo para la vista previa: lunes a viernes, 9:00–17:00 de Cuba, cada 20 min. */
function simHuecos(): string[] {
  const out: string[] = []
  const ahora = Date.now(), min = ahora + 12 * 3600000
  for (let i = 0; i <= 14; i++) {
    const dia = new Date(ahora + i * 86400000).toLocaleDateString('en-CA', { timeZone: CUBA })
    const wd = new Date(dia + 'T12:00:00Z').getUTCDay()
    if (wd === 0 || wd === 6) continue
    const off = offsetCuba(new Date(dia + 'T12:00:00Z'))
    const ini = Date.parse(dia + 'T09:00:00Z') - off * 60000, fin = Date.parse(dia + 'T17:00:00Z') - off * 60000
    for (let t = ini; t + VEINTE <= fin; t += VEINTE) if (t >= min && (t / VEINTE) % 4 !== 1) out.push(new Date(t).toISOString())
  }
  return out
}

const rellenar = (s: string, v: Record<string, string>) => s.replace(/\{(\w)\}/g, (_, k) => v[k] ?? '')

type Respuesta = { ok: boolean; error?: string; codigo?: string; resultado?: Record<string, unknown> }
type Cita = { inicio: string; fin: string; meet: string }

/** directo: página /auditoria. En el móvil deja el titular y el formulario arriba, sin el resto. */
export function Diagnostico({ directo = false }: { directo?: boolean }) {
  const { lang, site } = useLang()
  const t = site.ui.diag
  const SCRIPT = useMemo(() => scriptUrl(), [])
  const SIM = !SCRIPT || new URLSearchParams(window.location.search).get('sim') === '1'
  const WA = config.whatsappNumero
  const TZ = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone || CUBA, [])

  const [paso, setPaso] = useState<1 | 2 | 3>(1)
  const [d, setD] = useState({
    nombre: '', prefijo: PREFIJOS[TZ] || (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit)/.test(TZ) ? '+1' : '+53'),
    telefono: '', correo: '', negocio: '', ciudad: '', tieneWeb: '', web: '', instagram: '', gestion: '', sistemaCual: '', prioridad: '', preocupa: '', apodo: '',
  })
  const [malos, setMalos] = useState<string[]>([])
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [pase, setPase] = useState({ pase: '', id: '' })
  const [huecos, setHuecos] = useState<string[] | null>(null)
  const [sinHoras, setSinHoras] = useState('')
  const [dia, setDia] = useState('')
  const [hora, setHora] = useState('')
  const [cita, setCita] = useState<Cita | null>(null)
  const [refDia, setRefDia] = useState({ hoy: '', manana: '' })
  const caja = useRef<HTMLDivElement>(null)
  const abierto = useRef(false)

  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value
    setD((v) => ({ ...v, [k]: valor }))
    setMalos((m) => (m.includes(k) ? m.filter((x) => x !== k) : m))
  }

  // ── Formatos de fecha ──
  const fmt = (iso: string, zona: string, op: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString(t.locale, { timeZone: zona, ...op })
  const diaDe = (iso: string, zona: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: zona })
  const horaDe = (iso: string, zona: string) => fmt(iso, zona, { hour: '2-digit', minute: '2-digit', hour12: lang === 'en' })
  const diaLargo = (iso: string, zona: string) => fmt(iso, zona, { weekday: 'long', day: 'numeric', month: 'long' })
  const zonaTxt = TZ.replace(/_/g, ' ')

  // ── Llamadas al script ──
  const post = (accion: string, datos: Record<string, unknown>): Promise<Respuesta> =>
    fetch(SCRIPT, { method: 'POST', body: JSON.stringify({ accion, datos: { ...datos, visitante: visitante() } }) }).then((r) => r.json())

  const irPaso = (n: 1 | 2 | 3) => {
    setPaso(n)
    requestAnimationFrame(() => {
      const el = caja.current
      if (!el) return
      const top = el.getBoundingClientRect().top
      if (top < 0 || top > window.innerHeight * 0.5) el.scrollIntoView({ block: 'start', behavior: 'smooth' })
      const h = el.querySelector('h3') as HTMLElement | null
      h?.focus({ preventScroll: true })
    })
  }

  const cargarHuecos = () => {
    setHuecos(null); setSinHoras(''); setHora(''); setDia('')
    const pintar = (r: Respuesta | null) => {
      const res = r && r.ok && r.resultado && r.resultado.activa !== false ? ((r.resultado.huecos as string[]) || []) : []
      const ahora = Date.now()
      setRefDia({ hoy: new Date(ahora).toLocaleDateString('en-CA', { timeZone: TZ }), manana: new Date(ahora + 86400000).toLocaleDateString('en-CA', { timeZone: TZ }) })
      setHuecos(res)
      if (!res.length) { setSinHoras(t.sinHoras); return }
      setDia(diaDe(res[0], TZ))
    }
    if (SIM) { window.setTimeout(() => pintar({ ok: true, resultado: { activa: true, huecos: simHuecos() } }), 350); return }
    fetch(SCRIPT + '?accion=huecos&tipo=diagnostico').then((r) => r.json()).then(pintar, () => { setHuecos([]); setSinHoras(t.red) })
  }

  // ── Paso 1 ──
  const [enviando, setEnviando] = useState(false)
  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const v = (k: keyof typeof d) => d[k].trim()
    const m: string[] = []
    if (!v('nombre')) m.push('nombre')
    const num = v('telefono').replace(/\D/g, ''), pre = v('prefijo').replace(/\D/g, '')
    if (num.length < 6 || !pre) m.push('telefono')
    if (v('correo') && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('correo'))) m.push('correo')
    if (!v('negocio')) m.push('negocio')
    if (!v('ciudad')) m.push('ciudad')
    setMalos(m)
    if (!v('tieneWeb') || !v('gestion') || !v('prioridad')) { setError(t.elige); return }
    if (m.length) {
      setError(m.includes('telefono') ? t.tel : m.includes('correo') ? t.correoMal : t.falta)
      ;(document.getElementById('dg-' + m[0]) as HTMLInputElement | null)?.focus()
      return
    }
    const q = new URLSearchParams(window.location.search)
    const datos = {
      nombre: v('nombre'), whatsapp: '+' + pre + ' ' + num, correo: v('correo'), negocio: v('negocio'), ciudad: v('ciudad'),
      tieneWeb: v('tieneWeb'), enlace: v('tieneWeb') === 'si' ? v('web') : v('tieneWeb') === 'no_redes' ? v('instagram') : '',
      gestion: v('gestion'), sistemaCual: v('sistemaCual'), prioridad: v('prioridad'), preocupa: v('preocupa'), apodo: d.apodo,
      idioma: lang, origen: (document.referrer ? new URL(document.referrer).hostname : 'directo').slice(0, 80),
      utmFuente: q.get('utm_source') || '', utmCampana: q.get('utm_campaign') || '', pagina: window.location.pathname + '#audit',
    }
    setEnviando(true)
    const listo = (r: Respuesta | null) => {
      setEnviando(false)
      if (!r || !r.ok || !r.resultado) { setError((r && r.error) || t.red); return }
      setPase({ pase: String(r.resultado.pase || ''), id: String(r.resultado.id || '') })
      if (!SIM) registrarEvento('diagnostico_formulario', String(r.resultado.segmento || ''))
      irPaso(2); cargarHuecos()
    }
    if (SIM) { window.setTimeout(() => listo({ ok: true, resultado: { pase: 'sim', id: 'W-SIM', segmento: 'simulación' } }), 400); return }
    post('web_diagnostico', datos).then(listo, () => listo(null))
  }

  // ── Paso 2 ──
  const [agendando, setAgendando] = useState(false)
  const reservar = () => {
    if (!hora) return
    setError(''); setOcupado(false); setAgendando(true)
    const listo = (r: Respuesta | null) => {
      setAgendando(false)
      if (!r || !r.ok || !r.resultado) {
        if (r && r.codigo === 'ocupado') { setOcupado(true); cargarHuecos(); return }
        if (r && r.codigo === 'pase') { setError(r.error || t.red); window.setTimeout(() => irPaso(1), 1800); return }
        setError((r && r.error) || t.red); return
      }
      const ini = String(r.resultado.inicio)
      setCita({ inicio: ini, fin: String(r.resultado.fin || new Date(Date.parse(ini) + VEINTE).toISOString()), meet: String(r.resultado.meet || '') })
      if (!SIM) registrarEvento('diagnostico_cita', pase.id)
      irPaso(3)
    }
    if (SIM) { window.setTimeout(() => listo({ ok: true, resultado: { inicio: hora, fin: new Date(Date.parse(hora) + VEINTE).toISOString(), meet: '' } }), 500); return }
    post('web_diagnostico_cita', { pase: pase.pase, inicio: hora, apodo: d.apodo }).then(listo, () => listo(null))
  }

  const dias = useMemo(() => {
    const out: string[] = []
    ;(huecos || []).forEach((h) => { const x = new Date(h).toLocaleDateString('en-CA', { timeZone: TZ }); if (!out.includes(x)) out.push(x) })
    return out
  }, [huecos, TZ])
  const { hoy, manana } = refDia

  // ── Paso 3: enlaces ──
  const enlaces = useMemo(() => {
    if (!cita) return null
    const z = (iso: string) => iso.replace(/[-:]/g, '').replace(/\.\d{3}/, '')
    const detalles = t.calDesc + (cita.meet ? '\n' + cita.meet : '')
    const google = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t.calTitulo) +
      '&dates=' + z(cita.inicio) + '/' + z(cita.fin) + '&details=' + encodeURIComponent(detalles) + (cita.meet ? '&location=' + encodeURIComponent(cita.meet) : '')
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Almanac//Diagnostico//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:' + (pase.id || 'diag') + '-' + z(cita.inicio) + '@almanac', 'DTSTAMP:' + z(new Date().toISOString()), 'DTSTART:' + z(cita.inicio), 'DTEND:' + z(cita.fin),
      'SUMMARY:' + t.calTitulo, 'DESCRIPTION:' + detalles.replace(/\n/g, '\\n').replace(/,/g, '\\,'), cita.meet ? 'LOCATION:' + cita.meet : '', cita.meet ? 'URL:' + cita.meet : '',
      'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:' + t.calTitulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n')
    const icsUrl = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
    const dCuba = fmt(cita.inicio, CUBA, { weekday: 'long', day: 'numeric', month: 'long' })
    const hCuba = horaDe(cita.inicio, CUBA) + ' (' + t.horaCuba + ')'
    const wa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(rellenar(t.waTexto, { d: dCuba, h: hCuba }))
    return { google, icsUrl, wa }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cita, t])
  useEffect(() => () => { if (enlaces) URL.revokeObjectURL(enlaces.icsUrl) }, [enlaces])

  const inv = (k: string) => (malos.includes(k) ? { 'aria-invalid': true as const } : {})
  const primerNombre = d.nombre.trim().split(' ')[0]

  const chips = (name: 'tieneWeb' | 'gestion' | 'prioridad', ops: string[][]) => (
    <div className="dg-chips">
      {ops.map(([val, txt]) => (
        <span key={val}>
          <input type="radio" id={`dg-${name}-${val}`} name={`dg-${name}`} value={val} checked={d[name] === val}
            onChange={() => setD((x) => ({ ...x, [name]: val }))} />
          <label htmlFor={`dg-${name}-${val}`}>{txt}</label>
        </span>
      ))}
    </div>
  )

  return (
    <section id="audit" className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto" aria-labelledby="dg-titulo">
      <div className="dg grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 p-6 md:p-12 rounded-3xl"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
        {/* Columna izquierda: la oferta */}
        <div className="flex flex-col gap-6">
          <SectionReveal>
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase" style={{ color: 'var(--color-accent)' }}>
              <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
              {t.kicker}
            </span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 id="dg-titulo" className="leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', color: 'var(--color-text)' }}>
              {t.title} <span style={{ color: 'var(--color-accent)' }}>{t.title2}</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <p className={`text-base leading-relaxed ${directo ? 'hidden lg:block' : ''}`} style={{ color: 'var(--color-muted)' }}>{t.text}</p>
          </SectionReveal>
          <ul className={`${directo ? 'hidden lg:flex' : 'flex'} flex-col gap-3`}>
            {t.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--color-text)' }}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-px"
                  style={{ background: 'rgba(212,175,55,0.12)', color: 'var(--color-accent)' }}>✓</span>
                {p}
              </li>
            ))}
          </ul>
          <div className={`${directo ? 'hidden lg:flex' : 'flex'} items-center gap-4 pt-2`}>
            <div className="dg-foto" aria-hidden>
              <span>F</span>
              <img src="/sobre/fabio.jpg" alt="" width={56} height={56} style={{ opacity: 0 }} onLoad={(e) => { e.currentTarget.style.opacity = '1' }} onError={(e) => e.currentTarget.remove()} />
            </div>
            <div className="flex flex-col">
              <b style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>{t.fabio}</b>
              <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{t.fabioRol}</span>
            </div>
          </div>
          <div className={`${directo ? 'hidden lg:flex' : 'flex'} flex-col gap-3 pt-2`}>
            <span className="text-xs font-medium tracking-[0.2em] uppercase" style={{ color: 'var(--color-muted)' }}>{t.demosTitulo}</span>
            <div className="grid grid-cols-2 gap-3">
              {t.demos.map((x) => (
                <a key={x.href} href={x.href} target="_blank" rel="noopener" className="dg-demo"
                  onClick={() => registrarEvento('diagnostico_demo', x.nombre)}>
                  <img src={x.img} alt={x.texto} width={640} height={400} loading="lazy" decoding="async" />
                  <span className="block p-3 text-xs leading-snug">
                    <b className="block text-sm mb-0.5" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>{x.nombre}</b>
                    <span style={{ color: 'var(--color-muted)' }}>{x.texto} · {t.demoEjemplo}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Columna derecha: reserva en 3 pasos */}
        <div ref={caja} className="dg-caja scroll-mt-28 p-5 md:p-7 rounded-2xl" style={{ background: 'var(--color-surface-2)', border: '1px solid var(--color-border)' }}
          onFocus={() => { if (!abierto.current) { abierto.current = true; if (!SIM) registrarEvento('diagnostico_abierto') } }}>
          {SIM && <p className="dg-sim" role="status">{t.sim}</p>}
          <ol className="dg-pasos" aria-label="1-2-3">
            {t.pasos.map((p, i) => (
              <li key={p} className={paso === i + 1 ? 'activo' : paso > i + 1 ? 'hecho' : ''} aria-current={paso === i + 1 ? 'step' : undefined}>
                <span>{paso > i + 1 ? '✓' : i + 1}</span>{p}
              </li>
            ))}
          </ol>

          {paso === 1 && (
            <form onSubmit={enviar} noValidate className="flex flex-col gap-4">
              <div>
                <h3 tabIndex={-1} className="dg-h3">{t.t1}</h3>
                <p className="dg-nota">{t.n1}</p>
              </div>
              <label className="dg-campo">{t.nombre}
                <input id="dg-nombre" value={d.nombre} onChange={set('nombre')} autoComplete="name" maxLength={80} {...inv('nombre')} />
              </label>
              <label className="dg-campo">{t.whatsapp}
                <span className="dg-tel">
                  <input value={d.prefijo} onChange={set('prefijo')} aria-label={t.prefijo} autoComplete="tel-country-code" maxLength={5} inputMode="tel" />
                  <input id="dg-telefono" type="tel" value={d.telefono} onChange={set('telefono')} autoComplete="tel-national" maxLength={20} inputMode="tel" {...inv('telefono')} />
                </span>
              </label>
              <label className="dg-campo">{t.correo} <small>{t.correoNota}</small>
                <input id="dg-correo" type="email" value={d.correo} onChange={set('correo')} autoComplete="email" maxLength={120} {...inv('correo')} />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="dg-campo">{t.negocio}
                  <input id="dg-negocio" value={d.negocio} onChange={set('negocio')} autoComplete="organization" maxLength={100} {...inv('negocio')} />
                </label>
                <label className="dg-campo">{t.ciudad}
                  <input id="dg-ciudad" value={d.ciudad} onChange={set('ciudad')} autoComplete="address-level2" maxLength={80} {...inv('ciudad')} />
                </label>
              </div>
              <fieldset>
                <legend>{t.qWeb}</legend>
                {chips('tieneWeb', t.oWeb)}
                {d.tieneWeb === 'si' && (
                  <label className="dg-campo mt-3">{t.enlaceWeb}
                    <input type="url" value={d.web} onChange={set('web')} placeholder="https://tunegocio.com" maxLength={160} inputMode="url" />
                  </label>
                )}
                {d.tieneWeb === 'no_redes' && (
                  <label className="dg-campo mt-3">{t.instagram}
                    <input value={d.instagram} onChange={set('instagram')} placeholder="@tunegocio" maxLength={80} />
                  </label>
                )}
              </fieldset>
              <fieldset>
                <legend>{t.qGestion}</legend>
                {chips('gestion', t.oGestion)}
                {d.gestion === 'sistema' && (
                  <label className="dg-campo mt-3">{t.sistemaCual}
                    <input value={d.sistemaCual} onChange={set('sistemaCual')} maxLength={60} />
                  </label>
                )}
              </fieldset>
              <fieldset>
                <legend>{t.qPrioridad}</legend>
                {chips('prioridad', t.oPrioridad)}
              </fieldset>
              <label className="dg-campo">{t.preocupa} <small>{t.opcional}</small>
                <input value={d.preocupa} onChange={set('preocupa')} maxLength={300} />
              </label>
              {/* trampa para robots: invisible para personas */}
              <input value={d.apodo} onChange={set('apodo')} tabIndex={-1} autoComplete="off" aria-hidden
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <button type="submit" className="dg-btn" disabled={enviando}>{enviando ? t.enviando : t.verHoras}</button>
              <p className="dg-error" role="alert">{error}</p>
              <p className="dg-legal">{t.legal}</p>
            </form>
          )}

          {paso === 2 && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 tabIndex={-1} className="dg-h3">{t.t2}</h3>
                <p className="dg-nota">{t.n2}</p>
                <p className="dg-legal mt-2">{rellenar(t.zona, { z: zonaTxt })}</p>
              </div>
              {ocupado && <p className="dg-error" role="alert">{t.ocupado}</p>}
              {huecos === null && <p className="dg-nota">{t.cargando}</p>}
              {huecos !== null && !!huecos.length && (
                <>
                  <div className="dg-dias" role="group" aria-label={t.t2}>
                    {dias.map((x) => {
                      const ej = new Date(x + 'T12:00:00Z')
                      const sem = x === hoy ? t.hoy : x === manana ? t.manana : ej.toLocaleDateString(t.locale, { weekday: 'short', timeZone: 'UTC' })
                      return (
                        <button key={x} type="button" aria-pressed={dia === x} onClick={() => { setDia(x); setHora('') }}>
                          <span>{sem}</span><b>{ej.getUTCDate()}</b><span>{ej.toLocaleDateString(t.locale, { month: 'short', timeZone: 'UTC' })}</span>
                        </button>
                      )
                    })}
                  </div>
                  <div className="dg-horas" role="group">
                    {huecos.filter((h) => diaDe(h, TZ) === dia).map((h) => {
                      const misma = horaDe(h, TZ) === horaDe(h, CUBA) && diaDe(h, TZ) === diaDe(h, CUBA)
                      return (
                        <button key={h} type="button" aria-pressed={hora === h} onClick={() => setHora(h)}>
                          {horaDe(h, TZ)}
                          {!misma && <small>({horaDe(h, CUBA)} Cuba)</small>}
                        </button>
                      )
                    })}
                  </div>
                  <button type="button" className="dg-btn" disabled={!hora || agendando} onClick={reservar}>
                    {agendando ? t.agendando : hora ? rellenar(t.confirmar, { d: diaLargo(hora, TZ), h: horaDe(hora, TZ) }) : t.elegirHora}
                  </button>
                </>
              )}
              {sinHoras && (
                <>
                  <p className="dg-nota">{sinHoras}</p>
                  <a className="dg-btn dg-sec" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">{t.escribeWa}</a>
                </>
              )}
              <p className="dg-error" role="alert">{error}</p>
              <button type="button" className="dg-link" onClick={() => { setError(''); setPaso(1) }}>← {t.volver}</button>
            </div>
          )}

          {paso === 3 && cita && enlaces && (
            <div className="flex flex-col gap-4">
              <div className="dg-ok" aria-hidden>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
              </div>
              <div>
                <h3 tabIndex={-1} className="dg-h3">{t.t3}{primerNombre ? `, ${primerNombre}` : ''}!</h3>
                <p className="dg-nota">{t.n3}</p>
              </div>
              <div className="dg-cuando">
                <b>{rellenar(t.cuando, { d: diaLargo(cita.inicio, TZ), h: horaDe(cita.inicio, TZ) })} ({zonaTxt})</b>
                <span>{rellenar(t.enCuba, { d: diaLargo(cita.inicio, CUBA), h: horaDe(cita.inicio, CUBA) })}</span>
              </div>
              {(cita.meet || SIM) && (
                <div>
                  <span className="dg-legal block">{t.enlaceMeet}</span>
                  {cita.meet
                    ? <a className="dg-meet" href={cita.meet} target="_blank" rel="noopener">{cita.meet.replace(/^https:\/\//, '')}</a>
                    : <span className="dg-meet">{t.ejemploMeet}</span>}
                </div>
              )}
              <span className="dg-legal">{t.anadir}</span>
              <div className="grid grid-cols-2 gap-3">
                <a className="dg-btn dg-sec" href={enlaces.google} target="_blank" rel="noopener">Google Calendar</a>
                <a className="dg-btn dg-sec" href={enlaces.icsUrl} download="diagnostico-almanac.ics">{t.ics}</a>
              </div>
              <a className="dg-btn dg-wa" href={enlaces.wa} target="_blank" rel="noopener" onClick={() => { if (!SIM) registrarEvento('diagnostico_whatsapp', pase.id) }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.86 9.86 0 0 0 12.04 2Z" /></svg>
                {t.avisarWa}
              </a>
              <p className="dg-legal">{t.legal3}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
