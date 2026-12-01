import { useCallback, useEffect, useRef, useState } from 'react'
import { assetUrl } from '../../lib/assetUrl'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export interface Foto {
  src: string
  alt: string
  /** Vídeo corto (mp4, sin sonido). `src` se usa como imagen de portada. */
  video?: string
}

interface Props {
  fotos: Foto[]
  /** Proporción del recuadro, p. ej. "16/10" */
  proporcion?: string
  /** contain = la captura se ve entera, sin recortes (por defecto); cover = llena el recuadro */
  ajuste?: 'contain' | 'cover'
  /** Recorta desde arriba (capturas de pantalla) */
  arriba?: boolean
  intervalo?: number
  className?: string
  style?: React.CSSProperties
  etiquetas?: { anterior: string; siguiente: string; ir: string }
}

const ETIQUETAS = { anterior: 'Foto anterior', siguiente: 'Foto siguiente', ir: 'Ir a la foto' }

/** Carrusel ligero y accesible: flechas, puntos, deslizar, teclado y pausa al pasar el ratón. */
export function Carrusel({ fotos, proporcion = '19/10', ajuste = 'contain', arriba = true, intervalo = 5000, className = '', style, etiquetas = ETIQUETAS }: Props) {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const [cargadas, setCargadas] = useState<Set<number>>(() => new Set([0]))
  const reduced = useReducedMotion()
  const toque = useRef<number | null>(null)
  const videos = useRef<Record<number, HTMLVideoElement | null>>({})
  const n = fotos.length

  const ir = useCallback(
    (k: number) => {
      const j = ((k % n) + n) % n
      setCargadas((s) => (s.has(j) ? s : new Set(s).add(j)))
      setI(j)
    },
    [n],
  )

  useEffect(() => {
    if (n < 2 || pausa || reduced) return
    const t = window.setTimeout(() => ir(i + 1), intervalo)
    return () => window.clearTimeout(t)
  }, [i, n, pausa, reduced, intervalo, ir])

  // Precarga la siguiente para que el cambio no parpadee
  useEffect(() => {
    if (n < 2) return
    const j = (i + 1) % n
    const t = window.setTimeout(() => setCargadas((s) => (s.has(j) ? s : new Set(s).add(j))), 1500)
    return () => window.clearTimeout(t)
  }, [i, n])

  // El vídeo de la diapositiva activa empieza desde el principio; los demás se pausan
  useEffect(() => {
    Object.entries(videos.current).forEach(([k, v]) => {
      if (!v) return
      if (Number(k) === i && !reduced) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else v.pause()
    })
  }, [i, reduced])

  if (!n) return null

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: proporcion, background: 'var(--color-surface-2)', ...style }}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onBlur={() => setPausa(false)}
      onKeyDown={(e) => {
        if (n < 2) return
        if (e.key === 'ArrowLeft') { e.preventDefault(); ir(i - 1) }
        if (e.key === 'ArrowRight') { e.preventDefault(); ir(i + 1) }
      }}
      onTouchStart={(e) => { toque.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (toque.current === null || n < 2) return
        const dx = e.changedTouches[0].clientX - toque.current
        if (Math.abs(dx) > 40) ir(dx < 0 ? i + 1 : i - 1)
        toque.current = null
      }}
      tabIndex={n > 1 ? 0 : undefined}
      role={n > 1 ? 'region' : undefined}
      aria-roledescription={n > 1 ? 'carrusel' : undefined}
    >
      {fotos.map((f, k) => f.video ? (
        <video
          key={f.video}
          ref={(el) => { videos.current[k] = el }}
          src={cargadas.has(k) && !reduced ? assetUrl(f.video) : undefined}
          poster={assetUrl(f.src)}
          muted
          playsInline
          loop={n === 1}
          autoPlay={n === 1 && !reduced}
          preload={k === 0 ? 'auto' : 'none'}
          aria-label={f.alt}
          aria-hidden={k !== i}
          className={`absolute inset-0 w-full h-full ${ajuste === 'cover' ? 'object-cover' : 'object-contain'}`}
          style={{ opacity: k === i ? 1 : 0, transition: reduced ? 'none' : 'opacity 600ms ease' }}
        />
      ) : (
        <img
          key={f.src}
          src={cargadas.has(k) ? assetUrl(f.src) : undefined}
          alt={f.alt}
          aria-hidden={k !== i}
          loading={k === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 w-full h-full ${ajuste === 'cover' ? 'object-cover' : 'object-contain'}`}
          style={{
            objectPosition: arriba ? 'top' : 'center',
            opacity: k === i ? 1 : 0,
            transition: reduced ? 'none' : 'opacity 600ms ease',
          }}
        />
      ))}

      {n > 1 && (
        <>
          <button
            type="button"
            aria-label={etiquetas.anterior}
            onClick={() => ir(i - 1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{ background: 'rgba(0,0,0,0.55)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={etiquetas.siguiente}
            onClick={() => ir(i + 1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{ background: 'rgba(0,0,0,0.55)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            ›
          </button>
          <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
            {fotos.map((f, k) => (
              <button
                key={f.src}
                type="button"
                aria-label={`${etiquetas.ir} ${k + 1}`}
                aria-current={k === i}
                onClick={() => ir(k)}
                className="h-2 rounded-full cursor-pointer transition-all"
                style={{ width: k === i ? 20 : 8, background: k === i ? 'var(--color-accent)' : 'rgba(255,255,255,0.55)' }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
