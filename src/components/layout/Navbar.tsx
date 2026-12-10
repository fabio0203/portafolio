import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../../i18n/LangContext'
import { useContactModal } from '../../context/ContactModalContext'
import { navegar } from '../../lib/rutas'
import { textosTienda } from '../../data/productos'
import { CLIENTES } from '../../data/clientes'


export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const prevY = useRef(0)
  const { openModal } = useContactModal()
  const { lang, setLang, site: siteData } = useLang()
  const ui = siteData.ui
  const links = [
    { label: ui.nav.services, href: '#services' },
    { label: textosTienda[lang].nav, href: '/productos' },
    { label: CLIENTES[lang].textos.kicker, href: '/clientes' },
    { label: ui.nav.packages, href: '#packages' },
    { label: ui.nav.audit, href: '#audit' },
    { label: ui.nav.contact, href: '#contact' },
  ]
  const langBtn = (
    <button
      onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
      style={{ border: '1px solid var(--color-border)', color: 'var(--color-muted)', background: 'transparent', cursor: 'pointer' }}
      aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
    >
      {lang === 'es' ? 'EN' : 'ES'}
    </button>
  )

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 60)
      prevY.current = window.scrollY
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    if (href.startsWith('/')) return navegar(href)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    else navegar('/' + href)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); navegar('/') }}
            className="flex items-center gap-2.5 font-semibold text-sm tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            <img src="/logo-almanac.webp" alt="" width={39} height={32} style={{ height: 32, width: 'auto' }} />
            {siteData.name}
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => handleLink(e, l.href)}
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'var(--color-muted)' }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--color-text)')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--color-muted)')}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">{langBtn}</div>

          {/* Desktop CTA */}
          <button
            onClick={openModal}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300"
            style={{
              background: 'var(--color-accent)',
              color: '#000',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.05em',
              border: 'none',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-accent-dim)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-accent)')}
          >
            {ui.talk}
          </button>

          <div className="md:hidden ml-auto mr-3">{langBtn}</div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
            onClick={() => setOpen((v) => !v)}
            aria-label={ui.menu}
          >
            <span
              className="block w-5 h-px transition-all duration-300 origin-center"
              style={{
                background: 'var(--color-text)',
                transform: open ? 'rotate(45deg) translate(2px, 2px)' : 'none',
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: 'var(--color-text)',
                opacity: open ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-300 origin-center"
              style={{
                background: 'var(--color-text)',
                transform: open ? 'rotate(-45deg) translate(2px, -2px)' : 'none',
              }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-10"
            style={{ background: 'var(--color-bg)' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLink(e, l.href)}
                className="text-4xl font-bold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.button
              onClick={() => { setOpen(false); openModal() }}
              className="mt-4 px-8 py-3 text-sm font-semibold rounded-full"
              style={{
                background: 'var(--color-accent)',
                color: '#000',
                fontFamily: 'var(--font-display)',
                border: 'none',
                cursor: 'pointer',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {ui.talk}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
