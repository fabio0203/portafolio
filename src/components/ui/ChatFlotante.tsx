import { useEffect, useRef, useState } from 'react'
import { useSite } from '../../i18n/LangContext'
import { config } from '../../data/content'
import { registrarEvento } from '../../lib/track'

/** Botón flotante: lleva al diagnóstico gratis (#audit) o abre WhatsApp. No envía nada por sí solo. */
export function ChatFlotante() {
  const t = useSite().ui.chat
  const [abierto, setAbierto] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)
  const primero = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!abierto) return
    primero.current?.focus()
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAbierto(false); boton.current?.focus() } }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [abierto])

  const irDiagnostico = (e: React.MouseEvent) => {
    const el = document.getElementById('audit')
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
    setAbierto(false)
    registrarEvento('chat_diagnostico')
  }

  return (
    <div className="dg-chat">
      <div className="dg-chat-p" id="dg-chat-p" role="dialog" aria-label={t.abrir} hidden={!abierto}>
        <div className="flex justify-between items-start gap-2 mb-2">
          <p className="dg-chat-hola">{t.hola}</p>
          <button type="button" className="dg-chat-x" aria-label={t.cerrar} onClick={() => { setAbierto(false); boton.current?.focus() }}>×</button>
        </div>
        <a ref={primero} className="dg-chat-o dg-chat-d" href="/#audit" onClick={irDiagnostico}>
          <b>{t.d}</b><span>{t.dSub}</span>
        </a>
        <a className="dg-chat-o" target="_blank" rel="noopener" href={`https://wa.me/${config.whatsappNumero}?text=${encodeURIComponent(t.waTexto)}`}
          onClick={() => { setAbierto(false); registrarEvento('chat_whatsapp') }}>
          <b>{t.w}</b><span>{t.wSub}</span>
        </a>
      </div>
      <button ref={boton} type="button" className="dg-chat-b" aria-expanded={abierto} aria-controls="dg-chat-p" aria-label={t.abrir} onClick={() => setAbierto((v) => !v)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
      </button>
    </div>
  )
}
