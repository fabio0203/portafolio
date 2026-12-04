/* FitManager · landing. Movimiento con transform y opacity; el scroll es la línea de tiempo del recorrido. */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbxU1TfGjob_7YWdADHcXWi0UWn-Mr4h4NYSBE8QPW9oInfJn11AS0OvWwl-B6www20/exec';
  var WA = '50769469760';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Medición propia de Almanac (misma que la web principal) ── */
  function visitante() {
    try {
      var v = localStorage.getItem('almanac_vid');
      if (!v) { v = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); localStorage.setItem('almanac_vid', v); }
      return v;
    } catch (e) { return 'anon'; }
  }
  function base() {
    var q = new URLSearchParams(location.search), origen = 'directo';
    try { if (document.referrer) origen = new URL(document.referrer).hostname; } catch (e) {}
    return {
      visitante: visitante(), pagina: location.pathname + location.hash, origen: origen,
      utmFuente: q.get('utm_source') || q.get('ref') || '', utmCampana: q.get('utm_campaign') || '',
      idioma: document.documentElement.lang || navigator.language,
      dispositivo: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Móvil' : 'Ordenador'
    };
  }
  function enviar(cuerpo) {
    try {
      fetch(API, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(cuerpo), keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  function evento(nombre, detalle) { var d = base(); d.evento = nombre; d.detalle = detalle || ''; enviar({ accion: 'web_evento', datos: d }); }
  function ref() {
    try { var r0 = sessionStorage.getItem('almanac_ref'); if (r0) return r0; } catch (e) {}
    var abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = 'AL-';
    for (var i = 0; i < 4; i++) r += abc[Math.floor(Math.random() * abc.length)];
    try { sessionStorage.setItem('almanac_ref', r); } catch (e) {}
    return r;
  }
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:';
  if (local) enviar = function () {};
  enviar({ accion: 'web_visita', datos: base() });

  /* ── Botones de demo: WhatsApp con mensaje escrito y código de referencia ── */
  var codigo = ref();
  var texto = 'Hola, quiero una demo de FitManager para mi gimnasio. (Ref. ' + codigo + ')';
  [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(texto);
    a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function () {
      var d = base(); d.canal = 'WhatsApp'; d.ref = codigo; d.desde = 'FitManager · ' + a.getAttribute('data-wa');
      enviar({ accion: 'web_contacto', datos: d });
    });
  });
  [].forEach.call(document.querySelectorAll('[data-ev]'), function (a) {
    a.addEventListener('click', function () { evento('fitmanager_' + a.getAttribute('data-ev')); });
  });
  var demo = document.getElementById('demo');
  if (demo) demo.addEventListener('play', function () { evento('fitmanager_video_play'); }, { once: true });

  /* ── Héroe: entra una vez; las capas responden al puntero ── */
  var hero = document.querySelector('.hero'), stage = document.getElementById('stage');
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('go'); }); });
  if (!calm && stage && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function paso() {
      cx += (tx - cx) * .12; cy += (ty - cy) * .12;
      stage.style.setProperty('--px', cx.toFixed(3)); stage.style.setProperty('--py', cy.toFixed(3));
      raf = (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) ? requestAnimationFrame(paso) : 0;
    }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1;
      if (!raf) raf = requestAnimationFrame(paso);
    });
    hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(paso); });
  }

  /* ── Barra fija del móvil: aparece cuando el botón del héroe ya no se ve ── */
  var barra = document.querySelector('.mbar'), cta = document.querySelector('.hero-cta');
  if (barra && cta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { barra.classList.toggle('show', !e[0].isIntersecting); }).observe(cta);
  } else if (barra) barra.classList.add('show');

  /* ── Recorrido: el scroll mueve la aplicación ── */
  var tour = document.getElementById('recorrido'), app = document.getElementById('tourApp');
  if (tour && app && !calm) {
    var pasos = document.querySelectorAll('#steps li'), tot = document.getElementById('totVentas'), nv = document.getElementById('nVentas');
    var donut = app.querySelector('.donut'), ultimo = -1, pend = false;
    function miles(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function rango(p, a, b) { return Math.min(1, Math.max(0, (p - a) / (b - a))); }
    function pintar() {
      pend = false;
      var r = tour.getBoundingClientRect(), recorrido = r.height - innerHeight;
      var p = recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 0;
      if (Math.abs(p - ultimo) < .001) return; ultimo = p;
      var vista = p < .42 ? 'clientes' : p < .72 ? 'ventas' : 'gastos';
      if (app.getAttribute('data-view') !== vista) app.setAttribute('data-view', vista);
      app.classList.toggle('renewed', p >= .2);
      app.classList.toggle('sold', p >= .46);
      var s = rango(p, .5, .62);
      tot.textContent = miles(98500 + 5000 * s); nv.textContent = s > 0 ? '23' : '22';
      donut.style.setProperty('--draw', rango(p, .74, .93).toFixed(3));
      var i = p < .42 ? 0 : p < .72 ? 1 : 2;
      for (var k = 0; k < pasos.length; k++) pasos[k].classList.toggle('on', k === i);
    }
    function pedir() { if (!pend) { pend = true; requestAnimationFrame(pintar); } }
    addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir);
    pintar();
  }
})();
