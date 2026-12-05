/* Página de después del pago. Lee ?ref= y ?entrega= que pone /api/checkout al volver de TropiPay,
   pregunta el estado del pedido a /api/pedido y, si es de descarga y ya está pagado, enseña el instalador.
   Sin ?ref= funciona como guía de primeros pasos (por ejemplo, para un cliente al que se le instaló en persona). */
(function () {
  var yo = document.currentScript;
  var PRODUCTO = yo.getAttribute('data-producto'), NOMBRE = yo.getAttribute('data-nombre') || PRODUCTO;
  var API = 'https://script.google.com/macros/s/AKfycbxU1TfGjob_7YWdADHcXWi0UWn-Mr4h4NYSBE8QPW9oInfJn11AS0OvWwl-B6www20/exec';
  var WA = '50769469760';
  var q = new URLSearchParams(location.search);
  var ref = (q.get('ref') || '').trim();
  var entrega = q.get('entrega') === 'descarga' ? 'descarga' : 'nube';
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:';
  var estado = document.querySelector('.e-estado'), txt = estado && estado.querySelector('span');
  var bajar = document.querySelector('[data-descarga]'), sinBajar = document.querySelector('[data-sin-descarga]');

  function modo(m) {
    document.body.setAttribute('data-entrega', m);
    [].forEach.call(document.querySelectorAll('.e-modos button'), function (b) { b.setAttribute('aria-pressed', b.value === m ? 'true' : 'false'); });
  }
  [].forEach.call(document.querySelectorAll('.e-modos button'), function (b) { b.addEventListener('click', function () { modo(b.value); }); });
  modo(entrega);

  var ayuda = 'Hola, ya tengo ' + NOMBRE + ' y necesito ayuda para empezar.' + (ref ? ' (Pedido ' + ref + ')' : '');
  [].forEach.call(document.querySelectorAll('[data-ayuda]'), function (a) {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(ayuda); a.target = '_blank'; a.rel = 'noopener';
  });

  function poner(e, t) { if (!estado) return; estado.setAttribute('data-estado', e); if (txt) txt.textContent = t; }
  if (!ref) { poner('sin', ''); return; }
  var r = document.querySelector('.e-ref');
  if (r) { r.hidden = false; r.querySelector('b').textContent = ref; }

  if (!local) {
    try {
      fetch(API, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: true,
        body: JSON.stringify({ accion: 'web_evento', datos: { visitante: 'compra', pagina: location.pathname, origen: 'tropipay', evento: 'producto_gracias', detalle: PRODUCTO + '-' + ref, idioma: 'es', dispositivo: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Móvil' : 'Ordenador' } }) }).catch(function () {});
    } catch (e) {}
  }

  var intentos = 0;
  function mirar() {
    intentos++;
    fetch('/api/pedido?ref=' + encodeURIComponent(ref), { cache: 'no-store' })
      .then(function (x) { return x.ok ? x.json() : null; })
      .then(function (j) {
        if (j && j.estado === 'pagado') {
          poner('pagado', 'Pago confirmado');
          if (j.entrega) modo(j.entrega);
          if (j.descarga && bajar) { bajar.href = j.descarga; bajar.hidden = false; if (sinBajar) sinBajar.hidden = true; }
          return;
        }
        seguir();
      })
      .catch(seguir);
  }
  function seguir() {
    if (intentos < 18) { setTimeout(mirar, 5000); return; }
    poner('tarde', 'Aún no nos llega la confirmación. No pagues otra vez: escríbenos con tu número de pedido.');
  }
  poner('esperando', 'Confirmando tu pago con TropiPay…');
  mirar();
})();
