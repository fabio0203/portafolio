/* Compra de un producto de Almanac desde su landing.
   Uso: <script src="/tienda/comprar.js" data-producto="fitmanager" data-nombre="FitManager" defer></script>
   y cualquier <button data-comprar> abre el pedido. Los elementos [data-precio] muestran el precio vigente.
   El precio lo decide el servidor (/api/checkout). Si el cobro con tarjeta no está activo o falla,
   el pedido sigue por WhatsApp y queda apuntado en el panel: nunca se pierde. */
(function () {
  var yo = document.currentScript;
  var PRODUCTO = yo.getAttribute('data-producto');
  var NOMBRE = yo.getAttribute('data-nombre') || PRODUCTO;
  var API = 'https://script.google.com/macros/s/AKfycbxU1TfGjob_7YWdADHcXWi0UWn-Mr4h4NYSBE8QPW9oInfJn11AS0OvWwl-B6www20/exec';
  var WA = '50769469760';
  var precio = Number(yo.getAttribute('data-precio')) || 0;
  var pagos = false;
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:';

  function ref() {
    try { var r0 = sessionStorage.getItem('almanac_ref'); if (r0) return r0; } catch (e) {}
    var abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = 'AL-';
    for (var i = 0; i < 4; i++) r += abc[Math.floor(Math.random() * abc.length)];
    try { sessionStorage.setItem('almanac_ref', r); } catch (e) {}
    return r;
  }
  function visitante() {
    try { return localStorage.getItem('almanac_vid') || 'anon'; } catch (e) { return 'anon'; }
  }
  function base() {
    var q = new URLSearchParams(location.search), origen = 'directo';
    try { if (document.referrer) origen = new URL(document.referrer).hostname; } catch (e) {}
    return {
      visitante: visitante(), pagina: location.pathname + '#pedido', origen: origen,
      utmFuente: q.get('utm_source') || '', utmCampana: q.get('utm_campaign') || '',
      idioma: document.documentElement.lang || navigator.language,
      dispositivo: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Móvil' : 'Ordenador'
    };
  }
  function avisar(cuerpo) {
    if (local) return;
    try { fetch(API, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(cuerpo), keepalive: true }).catch(function () {}); } catch (e) {}
  }
  function evento(nombre, detalle) { var d = base(); d.evento = PRODUCTO + '_' + nombre; d.detalle = detalle || ''; avisar({ accion: 'web_evento', datos: d }); }
  function pintarPrecio() {
    if (!precio) return;
    [].forEach.call(document.querySelectorAll('[data-precio]'), function (e) { e.textContent = String(precio); });
  }

  /* ── Estilos: heredan la identidad de la landing por variables (--tc-acento, --tc-titulo, --tc-texto) ── */
  var css = document.createElement('style');
  css.textContent =
    '.tc{border:0;padding:0;margin:auto;position:fixed;inset:0;height:fit-content;box-sizing:border-box;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);border-radius:18px;background:#fff;color:#16130f;font:400 16px/1.5 var(--tc-texto,system-ui,sans-serif);box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:auto}' +
    '.tc::backdrop{background:rgba(12,10,8,.62)}' +
    '.tc *{box-sizing:border-box}.tc form{padding:26px clamp(18px,5vw,34px) 28px;display:grid;grid-template-columns:minmax(0,1fr);gap:18px}.tc form>*{min-width:0}' +
    '.tc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}' +
    '.tc h2{margin:0;font:var(--tc-titulo,800 1.9rem/1.05 system-ui,sans-serif);letter-spacing:var(--tc-tracking,0)}' +
    '.tc-precio{margin:6px 0 0;color:#5d574f}.tc-precio b{color:#16130f;font-size:1.15rem}' +
    '.tc-x{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid #e3ded6;background:#fff;font-size:22px;line-height:1;cursor:pointer;color:#16130f}' +
    '.tc-x:hover{background:#f4f1ec}' +
    '.tc fieldset{border:0;margin:0;padding:0;display:grid;gap:10px}.tc legend,.tc label>span{font-weight:600;font-size:.95rem;padding:0;margin-bottom:6px;display:block}' +
    '.tc-op{position:relative;display:block;border:2px solid #e3ded6;border-radius:12px;padding:14px 16px 14px 46px;cursor:pointer;transition:border-color .15s,background-color .15s}' +
    '.tc-op input{position:absolute;left:16px;top:18px;width:18px;height:18px;accent-color:var(--tc-acento,#111)}' +
    '.tc-op b{display:block}.tc-op small{color:#5d574f;font-size:.92rem}' +
    '.tc-op:has(input:checked){border-color:var(--tc-acento,#111);background:color-mix(in srgb,var(--tc-acento,#111) 6%,#fff)}' +
    '.tc-campos{display:grid;gap:14px}@media(min-width:520px){.tc-campos{grid-template-columns:1fr 1fr}.tc-campos label:first-child{grid-column:1/-1}}' +
    '.tc input[type=text],.tc input[type=email],.tc input[type=tel]{width:100%;min-height:48px;border:2px solid #e3ded6;border-radius:10px;padding:0 14px;font:inherit;color:inherit;background:#fff}' +
    '.tc input:focus-visible,.tc button:focus-visible,.tc-op:has(input:focus-visible){outline:3px solid color-mix(in srgb,var(--tc-acento,#111) 45%,transparent);outline-offset:2px}' +
    '.tc input[aria-invalid=true]{border-color:#c62828}' +
    '.tc-ir{min-height:54px;border:0;border-radius:999px;background:var(--tc-acento,#111);color:#fff;font:700 1.06rem/1 var(--tc-texto,system-ui,sans-serif);cursor:pointer;padding:0 24px;transition:transform .15s,filter .15s}' +
    '.tc-ir:hover{filter:brightness(1.08);transform:translateY(-1px)}.tc-ir:active{transform:translateY(1px)}.tc-ir[disabled]{opacity:.6;cursor:progress;transform:none}' +
    '.tc-wa{background:none;border:0;color:#16130f;text-decoration:underline;font:inherit;cursor:pointer;min-height:44px;padding:0 8px;justify-self:center}' +
    '.tc-nota{margin:0;color:#5d574f;font-size:.9rem;text-align:center}' +
    '.tc-aviso{margin:0;padding:12px 14px;border-radius:10px;background:#fff4e0;color:#6b4300;font-size:.95rem}' +
    '.tc-aviso[hidden]{display:none}' +
    '@media(prefers-reduced-motion:reduce){.tc-ir,.tc-op{transition:none}}';
  document.head.appendChild(css);

  var d = document.createElement('dialog');
  d.className = 'tc';
  d.setAttribute('aria-labelledby', 'tc-titulo');
  d.innerHTML =
    '<form method="dialog" novalidate>' +
      '<div class="tc-top"><div><h2 id="tc-titulo">Tu ' + NOMBRE + '</h2><p class="tc-precio"><b>$<span data-precio>' + (precio || '') + '</span> USD al mes</b> · suscripción mensual</p></div>' +
      '<button type="button" class="tc-x" aria-label="Cerrar">×</button></div>' +
      '<p class="tc-aviso" role="status" hidden></p>' +
      '<fieldset><legend>¿Cómo lo quieres usar?</legend>' +
        '<label class="tc-op"><input type="radio" name="entrega" value="nube" checked><b>En la nube</b><small>Entras desde el navegador o el móvil. Sin instalar nada.</small></label>' +
        '<label class="tc-op"><input type="radio" name="entrega" value="descarga"><b>Instalado en tu computadora</b><small>Lo descargas y lo activas con tu clave de licencia.</small></label>' +
      '</fieldset>' +
      '<div class="tc-campos">' +
        '<label><span>Tu nombre</span><input type="text" name="nombre" autocomplete="name" required maxlength="80"></label>' +
        '<label><span>Correo</span><input type="email" name="correo" autocomplete="email" required maxlength="120" inputmode="email"></label>' +
        '<label><span>WhatsApp</span><input type="tel" name="telefono" autocomplete="tel" maxlength="40" inputmode="tel" placeholder="+507…"></label>' +
      '</div>' +
      '<button type="submit" class="tc-ir"></button>' +
      '<button type="button" class="tc-wa">Prefiero coordinarlo por WhatsApp</button>' +
      '<p class="tc-nota"></p>' +
    '</form>';
  document.body.appendChild(d);

  var form = d.querySelector('form'), ir = d.querySelector('.tc-ir'), porWa = d.querySelector('.tc-wa');
  var nota = d.querySelector('.tc-nota'), aviso = d.querySelector('.tc-aviso');

  function textos() {
    ir.textContent = pagos ? 'Pagar $' + precio + ' con tarjeta' : 'Pedirlo por WhatsApp';
    porWa.hidden = !pagos;
    nota.textContent = pagos
      ? 'Pago seguro con tarjeta a través de TropiPay. Al terminar verás cómo empezar.'
      : 'Te confirmamos el pedido por WhatsApp y cuadramos el pago contigo.';
  }
  function decir(t) { aviso.textContent = t; aviso.hidden = !t; }
  function abrir(desde) {
    textos();
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    evento('abrir_pedido', desde || '');
  }
  function cerrar() { if (d.close) d.close(); else d.removeAttribute('open'); }
  d.querySelector('.tc-x').addEventListener('click', cerrar);
  d.addEventListener('click', function (e) { if (e.target === d) cerrar(); });

  function datos() {
    var f = new FormData(form);
    return {
      entrega: f.get('entrega') === 'descarga' ? 'descarga' : 'nube',
      nombre: String(f.get('nombre') || '').trim(),
      correo: String(f.get('correo') || '').trim(),
      telefono: String(f.get('telefono') || '').trim()
    };
  }
  function valido(v, exigirCorreo) {
    var n = form.elements.nombre, c = form.elements.correo;
    var okN = v.nombre.length > 1, okC = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.correo) || (!exigirCorreo && !v.correo);
    n.setAttribute('aria-invalid', okN ? 'false' : 'true');
    c.setAttribute('aria-invalid', okC ? 'false' : 'true');
    if (!okN) { decir('Escribe tu nombre para preparar tu pedido.'); n.focus(); return false; }
    if (!okC) { decir('Revisa el correo: ahí te llega tu acceso.'); c.focus(); return false; }
    decir('');
    return true;
  }
  function aWhatsApp(v, motivo) {
    var codigo = ref();
    var como = v.entrega === 'descarga' ? 'instalado en mi computadora' : 'en la nube';
    var t = 'Hola, quiero ' + NOMBRE + ' (' + precio + ' USD al mes, ' + como + ').' + (v.nombre ? ' Soy ' + v.nombre + '.' : '') + ' (Ref. ' + codigo + ')';
    var c = base(); c.canal = 'WhatsApp'; c.ref = codigo; c.desde = NOMBRE + ' · pedido · ' + motivo;
    avisar({ accion: 'web_contacto', datos: c });
    evento('pedido_whatsapp', motivo);
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
  }

  porWa.addEventListener('click', function () {
    var v = datos();
    if (!valido(v, false)) return;
    aWhatsApp(v, 'prefiere WhatsApp');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = datos();
    if (!valido(v, pagos)) return;
    if (!pagos) { aWhatsApp(v, 'sin cobro con tarjeta'); return; }
    ir.disabled = true; ir.textContent = 'Preparando el pago…';
    fetch('/api/checkout', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ producto: PRODUCTO, plan: 'mensual', entrega: v.entrega, nombre: v.nombre, correo: v.correo, telefono: v.telefono, idioma: 'es' })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (x.ok && x.j && x.j.url) { evento('ir_a_pagar', v.entrega); location.href = x.j.url; return; }
        throw new Error((x.j && x.j.error) || 'pago');
      })
      .catch(function () {
        ir.disabled = false; textos();
        decir('No pudimos abrir el pago con tarjeta. Te llevamos a WhatsApp para terminar tu pedido.');
        aWhatsApp(v, 'falló el cobro');
      });
  });

  [].forEach.call(document.querySelectorAll('[data-comprar]'), function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); abrir(b.getAttribute('data-comprar')); });
  });

  /* Precio vigente y si hay cobro con tarjeta. Si el servidor no contesta, queda lo que trae la página. */
  fetch('/api/checkout').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j) return;
    var p = j.precios && j.precios[PRODUCTO] && j.precios[PRODUCTO].mensual;
    if (p) { precio = p; pintarPrecio(); }
    pagos = j.pagos === true;
    if (d.open) textos();
  }).catch(function () {});

  /* Vuelta de un pago que no se completó */
  if (/[?&]pago=fallido/.test(location.search)) {
    window.addEventListener('load', function () {
      abrir('pago_fallido');
      decir('El pago no se completó. Puedes intentarlo otra vez o terminarlo por WhatsApp.');
    });
  }
})();
