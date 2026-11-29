import { useEffect } from 'react'
import { config } from '../data/content'

/** Política de privacidad (la pide Meta para la app de Instagram y sirve para los formularios). */
export function Privacidad() {
  useEffect(() => {
    document.title = 'Política de privacidad · Almanac'
  }, [])
  const p = 'mt-4 leading-relaxed'
  return (
    <section className="pt-36 pb-24 px-6 md:px-12 max-w-3xl mx-auto" style={{ color: 'var(--color-muted)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-text)', fontSize: '2.2rem' }}>Política de privacidad</h1>
      <p className={p}>Última actualización: 29 de noviembre de 2026.</p>
      <h2 className="mt-8 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>Qué datos recogemos</h2>
      <p className={p}>Los que nos das en los formularios de esta web (nombre, negocio, web, correo, WhatsApp y lo que quieres mejorar), los datos de tu compra si adquieres un producto (el pago lo procesa TropiPay; no vemos ni guardamos tu tarjeta) y, si escribes una palabra clave en nuestras publicaciones o mensajes de Instagram, tu nombre de usuario y tu identificador de Instagram para poder responderte.</p>
      <p className={p}>También medimos de forma anónima las visitas (página, origen y tipo de dispositivo) para mejorar la web.</p>
      <h2 className="mt-8 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>Para qué los usamos</h2>
      <p className={p}>Para preparar la auditoría que pediste, enviarte lo que solicitaste, darte acceso al producto que compraste y hacer un seguimiento breve por correo o mensaje. No vendemos ni cedemos tus datos a terceros.</p>
      <h2 className="mt-8 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>Tus derechos</h2>
      <p className={p}>Puedes pedirnos en cualquier momento que te enviemos, corrijamos o borremos tus datos, o dejar de recibir correos respondiendo BAJA. Escríbenos a <a href={`mailto:${config.email}`} style={{ color: 'var(--color-accent)' }}>{config.email}</a>.</p>
      <h2 className="mt-8 text-lg font-semibold" style={{ color: 'var(--color-text)' }}>Borrar tus datos de Instagram</h2>
      <p className={p}>Si interactuaste con nuestra cuenta de Instagram y quieres que borremos tus datos, envíanos un mensaje directo o un correo con tu usuario y los eliminamos en un máximo de 30 días.</p>
    </section>
  )
}
