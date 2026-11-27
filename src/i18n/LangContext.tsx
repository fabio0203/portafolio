import { createContext, useContext, useEffect, useState } from 'react'
import { contenido, type Lang, type SiteData } from '../data/content'

const CLAVE = 'almanac_lang'

function idiomaInicial(): Lang {
  try {
    const guardado = localStorage.getItem(CLAVE)
    if (guardado === 'es' || guardado === 'en') return guardado
  } catch {
    /* sin almacenamiento */
  }
  const p = new URLSearchParams(window.location.search).get('lang')
  if (p === 'es' || p === 'en') return p
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en'
}

interface LangCtx {
  lang: Lang
  setLang: (l: Lang) => void
  site: SiteData
}

const Ctx = createContext<LangCtx>({ lang: 'es', setLang: () => {}, site: contenido.es })

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(idiomaInicial)
  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(CLAVE, l)
    } catch {
      /* sin almacenamiento */
    }
  }
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return <Ctx.Provider value={{ lang, setLang, site: contenido[lang] }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
export const useSite = () => useContext(Ctx).site
