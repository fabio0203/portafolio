import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { productos, ORDEN, textosTienda, LANDING, esExterna, type Producto } from '../data/productos'
import { PRECIOS, ENTREGAS, MONEDA, NOMBRES, type PlanId, type EntregaId, type ProductoId } from '../data/precios'
import { whatsappHref } from '../data/content'
import { alPulsarEnlace } from '../lib/rutas'
import { registrarEvento } from '../lib/track'

const display: React.CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-text)' }
const tarjeta: React.CSSProperties = { background: 'var(--color-surface)', border: '1px solid var(--color-border)' }
const campo: React.CSSProperties = {
  width: '100%',
  background: 'var(--color-surface-2)',
  border: '1px solid var(--color-border)',
  borderRadius: '0.75rem',
  padding: '0.8rem 1rem',
  color: 'var(--color-text)',
  fontSize: '16px',
  outline: 'none',
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase" style={{ color: 'var(--color-accent)' }}>
      <span className="w-6 h-px" style={{ background: 'var(--color-accent)' }} />
      {children}
    </span>
  )
}

function BotonOro({ children, onClick, href, grande }: { children: React.ReactNode; onClick?: () => void; href?: string; grande?: boolean }) {
  const estilo: React.CSSProperties = {
    background: 'var(--color-accent)',
    color: '#000',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    borderRadius: '999px',
    padding: grande ? '1rem 2rem' : '0.8rem 1.6rem',
    fontSize: grande ? '1.05rem' : '0.95rem',
    display: 'inline-block',
  }
  if (href) return <a href={href} onClick={(e) => alPulsarEnlace(e, href)} style={estilo}>{children}</a>
  return <button type="button" onClick={onClick} style={estilo} className="cursor-pointer">{children}</button>
}

const precioTexto = (n: number) => `$${n.toLocaleString('en-US')}`

// ── Listado: /productos ─────────────────────────────────────────────
export function Productos() {
  const { lang } = useLang()
  const t = textosTienda[lang]
  useEffect(() => {
    document.title = `${t.nav} · Almanac`
  }, [t.nav])
  return (
    <section className="pt-32 md:pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <Kicker>{t.kicker}</Kicker>
      <h1 className="mt-4 leading-tight tracking-tight max-w-3xl" style={{ ...display, fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}>
        {t.titulo}
      </h1>
      <p className="mt-5 max-w-2xl text-lg" style={{ color: 'var(--color-muted)' }}>{t.subtitulo}</p>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        {ORDEN.map((id) => {
          const p = productos[lang][id]
          const desde = PRECIOS[id].mensual
          return (
            <a
              key={id}
              href={LANDING[id]}
              {...(esExterna(LANDING[id]) ? { target: '_blank', rel: 'noopener' } : {})}
              onClick={() => registrarEvento('tienda_producto', id)}
              className="group block rounded-3xl overflow-hidden transition-transform hover:-translate-y-1"
              style={tarjeta}
            >
              <div className="aspect-[19/10] overflow-hidden" style={{ background: '#fff' }}>
                <img src={p.capturas[0].src} alt={p.capturas[0].alt} loading="lazy" className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.acento }} />
                  <h2 style={{ ...display, fontSize: '1.6rem' }}>{p.nombre}</h2>
                </div>
                <p className="mt-3" style={{ color: 'var(--color-text)', opacity: 0.85 }}>{p.tagline}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--color-muted)' }}>
                    {desde ? `${precioTexto(desde)} ${t.porMes}` : t.aConsultar}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: 'var(--color-accent)' }}>{t.verProducto} →</span>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}

// ── Página de cada producto: /productos/<id> ────────────────────────
export function PaginaProducto({ id }: { id: ProductoId }) {
  const { lang } = useLang()
  const t = textosTienda[lang]
  const p: Producto = productos[lang][id]
  const [abierto, setAbierto] = useState(false)
  const [plan, setPlan] = useState<PlanId>('mensual')
  const [grande, setGrande] = useState<number | null>(null)
  const fallido = new URLSearchParams(window.location.search).get('pago') === 'fallido'

  useEffect(() => {
    document.title = `${p.nombre} · ${p.tagline}`
    registrarEvento('producto_visto', id)
  }, [id, p.nombre, p.tagline])

  const abrir = (pl?: PlanId) => {
    if (pl) setPlan(pl)
    registrarEvento('producto_quiero', id)
    setAbierto(true)
  }

  return (
    <>
      {/* Portada */}
      <section className="pt-32 md:pt-40 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <a href="/productos" onClick={(e) => alPulsarEnlace(e, '/productos')} className="text-sm" style={{ color: 'var(--color-muted)' }}>
          ← {t.todos}
        </a>
        {fallido && (
          <p className="mt-6 p-4 rounded-xl text-sm" style={{ background: 'rgba(229,50,45,0.1)', border: '1px solid rgba(229,50,45,0.4)', color: 'var(--color-text)' }}>
            {t.pagoFallido}
          </p>
        )}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full" style={{ background: p.acento }} />
              <span className="text-sm tracking-widest uppercase" style={{ color: 'var(--color-muted)' }}>{t.kicker}</span>
            </div>
            <h1 className="mt-4 leading-none tracking-tight" style={{ ...display, fontSize: 'clamp(2.6rem, 6vw, 4.4rem)' }}>{p.nombre}</h1>
            <p className="mt-5 leading-snug" style={{ ...display, fontWeight: 600, fontSize: 'clamp(1.3rem, 2.4vw, 1.8rem)' }}>{p.tagline}</p>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--color-muted)' }}>{p.descripcion}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <BotonOro grande onClick={() => abrir()}>{t.quiero}</BotonOro>
              <span className="text-sm" style={{ color: 'var(--color-muted)' }}>{t.seguro}</span>
            </div>
          </div>
          <button type="button" onClick={() => setGrande(0)} className="block rounded-2xl overflow-hidden cursor-zoom-in" style={{ border: '1px solid var(--color-border)', boxShadow: '0 30px 80px -20px rgba(212,175,55,0.25)' }}>
            <img src={p.capturas[0].src} alt={p.capturas[0].alt} className="w-full block" />
          </button>
        </div>
      </section>

      {/* Para quién */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm mr-2" style={{ color: 'var(--color-muted)' }}>{t.paraQuien}:</span>
          {p.paraQuien.map((q) => (
            <span key={q} className="text-sm px-4 py-2 rounded-full" style={tarjeta}>{q}</span>
          ))}
        </div>
      </section>

      {/* Funciones */}
      <section className="py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <Kicker>{t.queHace}</Kicker>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {p.funciones.map((f) => (
            <div key={f.titulo} className="p-6 rounded-2xl" style={tarjeta}>
              <span className="block w-8 h-1 rounded-full" style={{ background: 'var(--color-accent)' }} />
              <h3 className="mt-4" style={{ ...display, fontSize: '1.15rem' }}>{f.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: 'var(--color-muted)' }}>{f.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capturas */}
      <section className="py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <Kicker>{t.capturas}</Kicker>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {p.capturas.map((c, i) => (
            <button key={c.src} type="button" onClick={() => setGrande(i)} className="text-left rounded-2xl overflow-hidden cursor-zoom-in" style={tarjeta}>
              <img src={c.src} alt={c.alt} loading="lazy" className="w-full block" />
              <p className="px-5 py-4 text-sm" style={{ color: 'var(--color-muted)' }}>{c.alt}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Planes */}
      <section className="py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <Kicker>{t.planes}</Kicker>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl">
          {(['mensual', 'anual'] as PlanId[]).map((pl) => {
            const precio = PRECIOS[id][pl]
            return (
              <div key={pl} className="p-7 rounded-2xl flex flex-col gap-5" style={{ ...tarjeta, borderColor: pl === 'anual' ? 'var(--color-accent)' : 'var(--color-border)' }}>
                <h3 style={{ ...display, fontSize: '1.3rem' }}>{pl === 'mensual' ? t.mensual : t.anual}</h3>
                <p style={{ ...display, fontSize: '2.2rem' }}>
                  {precio ? (
                    <>
                      {precioTexto(precio)} <span className="text-base font-normal" style={{ color: 'var(--color-muted)' }}>{MONEDA} {pl === 'mensual' ? t.porMes : t.porAno}</span>
                    </>
                  ) : (
                    <span className="text-xl" style={{ color: 'var(--color-muted)' }}>{t.aConsultar}</span>
                  )}
                </p>
                <ul className="text-sm space-y-2" style={{ color: 'var(--color-muted)' }}>
                  {ENTREGAS[id].map((en) => (
                    <li key={en}>✓ {en === 'nube' ? `${t.nube}: ${t.nubeTxt}` : `${t.descarga}: ${t.descargaTxt}`}</li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <BotonOro onClick={() => abrir(pl)}>{t.quiero}</BotonOro>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Reseñas (solo reales) */}
      {p.resenas.length > 0 && (
        <section className="py-14 px-6 md:px-12 max-w-7xl mx-auto">
          <Kicker>{t.resenas}</Kicker>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {p.resenas.map((r) => (
              <figure key={r.nombre} className="p-6 rounded-2xl" style={tarjeta}>
                <blockquote className="leading-relaxed">“{r.texto}”</blockquote>
                <figcaption className="mt-4 text-sm" style={{ color: 'var(--color-muted)' }}>{r.nombre} · {r.negocio}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Preguntas */}
      <section className="py-14 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <Kicker>{t.faq}</Kicker>
          <div className="mt-8 space-y-3">
            {p.faq.map((f) => (
              <details key={f.p} className="p-5 rounded-2xl" style={tarjeta}>
                <summary className="cursor-pointer" style={{ ...display, fontSize: '1.05rem' }}>{f.p}</summary>
                <p className="mt-3 leading-relaxed" style={{ color: 'var(--color-muted)' }}>{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <h2 style={{ ...display, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>{t.cierre}</h2>
        <div className="mt-8"><BotonOro grande onClick={() => abrir()}>{t.quiero} · {p.nombre}</BotonOro></div>
      </section>

      {abierto && <Pedido id={id} planInicial={plan} onCerrar={() => setAbierto(false)} />}
      {grande !== null && (
        <button type="button" onClick={() => setGrande(null)} className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-10 cursor-zoom-out" style={{ background: 'rgba(0,0,0,0.88)' }} aria-label={t.cerrar}>
          <img src={p.capturas[grande].src} alt={p.capturas[grande].alt} className="max-w-full max-h-full rounded-xl" />
        </button>
      )}
    </>
  )
}

// ── Formulario de pedido → TropiPay ────────────────────────────────
function Pedido({ id, planInicial, onCerrar }: { id: ProductoId; planInicial: PlanId; onCerrar: () => void }) {
  const { lang, site } = useLang()
  const t = textosTienda[lang]
  const [plan, setPlan] = useState<PlanId>(planInicial)
  const [entrega, setEntrega] = useState<EntregaId>(ENTREGAS[id][0])
  const [d, setD] = useState({ nombre: '', correo: '', telefono: '', empresa2: '' })
  const [estado, setEstado] = useState<'listo' | 'pagando' | 'error'>('listo')
  const precio = PRECIOS[id][plan]

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onCerrar])

  const textoWhatsApp = () =>
    `${site.whatsappTexto}. ${lang === 'es' ? 'Quiero' : 'I want'} ${NOMBRES[id]} · ${plan === 'mensual' ? t.mensual : t.anual} · ${entrega === 'nube' ? t.nube : t.descarga}${d.nombre ? ` · ${d.nombre}` : ''}${d.correo ? ` · ${d.correo}` : ''}`

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (d.empresa2) return
    if (!precio) {
      registrarEvento('producto_consulta', `${id}-${plan}`)
      window.open(whatsappHref(textoWhatsApp()), '_blank')
      return
    }
    setEstado('pagando')
    registrarEvento('producto_pagar', `${id}-${plan}-${entrega}`)
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ producto: id, plan, entrega, nombre: d.nombre, correo: d.correo, telefono: d.telefono, idioma: lang }),
      })
      const j = (await r.json().catch(() => ({}))) as { url?: string }
      if (r.ok && j.url) {
        window.location.href = j.url
        return
      }
      throw new Error('sin url')
    } catch {
      setEstado('error')
      window.setTimeout(() => window.open(whatsappHref(textoWhatsApp()), '_blank'), 1200)
    }
  }

  const opcion = (activo: boolean): React.CSSProperties => ({
    ...campo,
    textAlign: 'left',
    cursor: 'pointer',
    borderColor: activo ? 'var(--color-accent)' : 'var(--color-border)',
    background: activo ? 'rgba(212,175,55,0.08)' : 'var(--color-surface-2)',
  })

  return (
    <div className="fixed inset-0 z-[80] flex items-end md:items-center justify-center p-0 md:p-6" style={{ background: 'rgba(0,0,0,0.75)' }} onClick={onCerrar}>
      <form
        onSubmit={enviar}
        onClick={(e) => e.stopPropagation()}
        className="w-full md:max-w-lg max-h-[92vh] overflow-y-auto p-7 rounded-t-3xl md:rounded-3xl flex flex-col gap-5"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{t.formTitulo}</p>
            <h2 style={{ ...display, fontSize: '1.6rem' }}>{NOMBRES[id]}</h2>
          </div>
          <button type="button" onClick={onCerrar} aria-label={t.cerrar} className="text-2xl leading-none cursor-pointer" style={{ color: 'var(--color-muted)' }}>×</button>
        </div>

        <fieldset className="grid grid-cols-2 gap-3">
          <legend className="text-sm mb-2" style={{ color: 'var(--color-muted)' }}>{t.plan}</legend>
          {(['mensual', 'anual'] as PlanId[]).map((pl) => {
            const pr = PRECIOS[id][pl]
            return (
              <button key={pl} type="button" onClick={() => setPlan(pl)} style={opcion(plan === pl)}>
                <span className="block font-semibold">{pl === 'mensual' ? t.mensual : t.anual}</span>
                <span className="block text-sm" style={{ color: 'var(--color-muted)' }}>{pr ? `${precioTexto(pr)} ${MONEDA}` : t.aConsultar}</span>
              </button>
            )
          })}
        </fieldset>

        <fieldset className="grid grid-cols-1 gap-3">
          <legend className="text-sm mb-2" style={{ color: 'var(--color-muted)' }}>{t.entrega}</legend>
          {ENTREGAS[id].map((en) => (
            <button key={en} type="button" onClick={() => setEntrega(en)} style={opcion(entrega === en)}>
              <span className="block font-semibold">{en === 'nube' ? t.nube : t.descarga}</span>
              <span className="block text-sm" style={{ color: 'var(--color-muted)' }}>{en === 'nube' ? t.nubeTxt : t.descargaTxt}</span>
            </button>
          ))}
        </fieldset>

        <input required placeholder={t.nombre} value={d.nombre} onChange={(e) => setD({ ...d, nombre: e.target.value })} style={campo} autoComplete="name" />
        <input required type="email" placeholder={t.correo} value={d.correo} onChange={(e) => setD({ ...d, correo: e.target.value })} style={campo} autoComplete="email" />
        <input placeholder={t.whatsapp} value={d.telefono} onChange={(e) => setD({ ...d, telefono: e.target.value })} style={campo} autoComplete="tel" inputMode="tel" />
        <input tabIndex={-1} aria-hidden="true" autoComplete="off" value={d.empresa2} onChange={(e) => setD({ ...d, empresa2: e.target.value })} className="hidden" />

        {estado === 'error' && <p className="text-sm" style={{ color: '#f87171' }}>{t.errorPago}</p>}

        <button
          type="submit"
          disabled={estado === 'pagando'}
          className="w-full cursor-pointer disabled:opacity-60"
          style={{ background: 'var(--color-accent)', color: '#000', fontFamily: 'var(--font-display)', fontWeight: 700, borderRadius: '999px', padding: '1rem' }}
        >
          {estado === 'pagando' ? t.pagando : precio ? `${t.pagar} · ${precioTexto(precio)} ${MONEDA}` : t.consultar}
        </button>
        <p className="text-xs text-center" style={{ color: 'var(--color-muted)' }}>{t.seguro}</p>
      </form>
    </div>
  )
}

// ── Gracias: /gracias ───────────────────────────────────────────────
export function Gracias() {
  const { lang, site } = useLang()
  const t = textosTienda[lang]
  const q = new URLSearchParams(window.location.search)
  const entrega = q.get('entrega')
  const producto = q.get('producto') as ProductoId | null
  useEffect(() => {
    document.title = `${t.graciasTitulo} · Almanac`
    registrarEvento('producto_gracias', `${producto || ''}-${q.get('ref') || ''}`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <section className="pt-36 md:pt-44 pb-24 px-6 md:px-12 max-w-3xl mx-auto text-center">
      <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center text-3xl" style={{ background: 'rgba(212,175,55,0.12)', color: 'var(--color-accent)' }}>✓</div>
      <h1 className="mt-6" style={{ ...display, fontSize: 'clamp(2rem, 5vw, 3rem)' }}>{t.graciasTitulo}</h1>
      {producto && NOMBRES[producto] && <p className="mt-3 text-lg" style={{ color: 'var(--color-accent)' }}>{NOMBRES[producto]}</p>}
      <p className="mt-6 text-lg leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.graciasTexto}</p>
      <p className="mt-3 leading-relaxed" style={{ color: 'var(--color-text)' }}>{entrega === 'descarga' ? t.graciasDescarga : t.graciasNube}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a href={whatsappHref(`${site.whatsappTexto}. ${t.graciasTitulo} ${producto ? NOMBRES[producto] : ''} · ${q.get('ref') || ''}`)} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full" style={{ border: '1px solid var(--color-border)' }}>
          {t.graciasDudas}
        </a>
        <BotonOro href="/">{t.volver}</BotonOro>
      </div>
    </section>
  )
}
