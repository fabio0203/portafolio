/* Agenda de videollamadas de Almanac, común a la web y a las landings.
   Uso: <script src="/agenda/agenda.js" defer></script> y cualquier elemento con data-agendar="tema" abre la agenda.
   Pregunta las horas libres al panel (calendario de Almanac), agenda la cita y avisa a Fabio.
   Si la agenda no contesta, está cerrada o no quedan horas, sigue por WhatsApp: el contacto no se pierde.
   Colores por variables: --tc-acento, --tc-acento-ink, --tc-texto, --tc-titulo. */
(function () {
  if (window.__almanacAgenda) return;
  window.__almanacAgenda = true;
  var API = 'https://script.google.com/macros/s/AKfycbxU1TfGjob_7YWdADHcXWi0UWn-Mr4h4NYSBE8QPW9oInfJn11AS0OvWwl-B6www20/exec';
  var WA = '50769469760';
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:';
  var pruebaApi = window.__agendaApi || '';
  var en = function () { return /^en/i.test(document.documentElement.lang || ''); };
  var T = function () {
    return en() ? {
      titulo: 'Book a video call', sub: function (m) { return m + ' minutes, no strings attached.'; }, cargando: 'Checking the calendar…',
      dia: 'Pick a day', hora: 'Pick a time', zona: 'Times shown in your time zone', nombre: 'Your name', correo: 'Email', tel: 'WhatsApp',
      tema: 'What would you like to talk about? (optional)', agendar: 'Book', para: 'Book for', nota: 'You get the invitation by email. If you can’t make it, message us on WhatsApp.',
      faltaHora: 'Pick a day and a time first.', faltaNombre: 'Tell us your name.', faltaContacto: 'Leave an email or a WhatsApp number so we can reach you.', correoMal: 'Check the email address.',
      enviando: 'Booking…', ocupado: 'That time was just taken. Pick another one.',
      listo: 'Booked', nosVemos: 'See you on', enlace: 'Video call link', sinEnlace: 'We’ll send you the link on WhatsApp before the call.', invitacion: 'The invitation is on its way to your email.',
      sinAgenda: 'We can’t show the free times right now. Let’s set it up on WhatsApp.', pedirWa: 'Ask on WhatsApp',
      avisar: 'Confirm on WhatsApp', cerrar: 'Close', waAgendada: function (n, c, r) { return 'Hi, I’m ' + n + '. I booked a video call for ' + c + '. (Ref. ' + r + ')'; },
      waPedir: function (t, r) { return 'Hi, I’d like to book a video call' + (t ? ' about ' + t : '') + '. (Ref. ' + r + ')'; }
    } : {
      titulo: 'Agenda una videollamada', sub: function (m) { return m + ' minutos, sin compromiso.'; }, cargando: 'Mirando el calendario…',
      dia: 'Elige el día', hora: 'Elige la hora', zona: 'Horas en tu zona horaria', nombre: 'Tu nombre', correo: 'Correo', tel: 'WhatsApp',
      tema: '¿De qué quieres hablar? (opcional)', agendar: 'Agendar', para: 'Agendar para el', nota: 'Te llega la invitación a tu correo. Si no puedes ese día, escríbenos por WhatsApp.',
      faltaHora: 'Elige primero un día y una hora.', faltaNombre: 'Dinos tu nombre.', faltaContacto: 'Déjanos un correo o un WhatsApp para poder avisarte.', correoMal: 'Revisa el correo.',
      enviando: 'Agendando…', ocupado: 'Esa hora acaba de ocuparse. Elige otra.',
      listo: 'Agendada', nosVemos: 'Nos vemos el', enlace: 'Enlace de la videollamada', sinEnlace: 'Te mandamos el enlace por WhatsApp antes de la llamada.', invitacion: 'La invitación va camino de tu correo.',
      sinAgenda: 'Ahora mismo no podemos mostrarte las horas libres. La cuadramos contigo por WhatsApp.', pedirWa: 'Pedirla por WhatsApp',
      avisar: 'Avisar por WhatsApp', cerrar: 'Cerrar', waAgendada: function (n, c, r) { return 'Hola, soy ' + n + '. Agendé una videollamada para el ' + c + '. (Ref. ' + r + ')'; },
      waPedir: function (t, r) { return 'Hola, quiero agendar una videollamada' + (t ? ' para hablar de ' + t : '') + '. (Ref. ' + r + ')'; }
    };
  };

  function ref() {
    try { var r0 = sessionStorage.getItem('almanac_ref'); if (r0) return r0; } catch (e) {}
    var abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = 'AL-';
    for (var i = 0; i < 4; i++) r += abc[Math.floor(Math.random() * abc.length)];
    try { sessionStorage.setItem('almanac_ref', r); } catch (e) {}
    return r;
  }
  function base() {
    var q = new URLSearchParams(location.search), origen = 'directo', vid = 'anon';
    try { if (document.referrer) origen = new URL(document.referrer).hostname; } catch (e) {}
    try { vid = localStorage.getItem('almanac_vid') || 'anon'; } catch (e) {}
    return { visitante: vid, pagina: location.pathname, origen: origen, utmFuente: q.get('utm_source') || '', utmCampana: q.get('utm_campaign') || '',
      idioma: document.documentElement.lang || navigator.language, dispositivo: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Móvil' : 'Ordenador' };
  }
  function avisar(cuerpo) {
    if (local) return;
    try { fetch(API, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(cuerpo), keepalive: true }).catch(function () {}); } catch (e) {}
  }
  function evento(n, d) { var b = base(); b.evento = n; b.detalle = d || ''; avisar({ accion: 'web_evento', datos: b }); }

  var css = document.createElement('style');
  css.textContent =
    '.cita{border:0;padding:0;margin:auto;position:fixed;inset:0;height:fit-content;box-sizing:border-box;width:min(600px,calc(100vw - 24px));max-height:calc(100dvh - 24px);border-radius:18px;background:#fff;color:#16130f;font:400 16px/1.5 var(--tc-texto,system-ui,-apple-system,"Segoe UI",sans-serif);box-shadow:0 30px 80px rgba(0,0,0,.4);overflow:auto;text-align:left}' +
    '.cita::backdrop{background:rgba(12,10,8,.66)}' +
    '.cita *{box-sizing:border-box}.cita form,.cita .cita-fin{padding:26px clamp(18px,5vw,34px) 28px;display:grid;grid-template-columns:minmax(0,1fr);gap:18px}.cita form>*,.cita .cita-fin>*,.cita-campos>*{min-width:0}' +
    '.cita-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.cita-top>div{min-width:0}' +
    '.cita h2{margin:0;color:#16130f;font:var(--tc-titulo,800 1.7rem/1.1 system-ui,sans-serif);letter-spacing:var(--tc-tracking,0)}' +
    '.cita-sub{margin:6px 0 0;color:#5d574f;font-size:.98rem}' +
    '.cita-x{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid #e3ded6;background:#fff;font-size:22px;line-height:1;cursor:pointer;color:#16130f}.cita-x:hover{background:#f4f1ec}' +
    '.cita-etq{font-weight:600;font-size:.95rem;margin:0 0 8px;display:block;color:#16130f}' +
    '.cita-dias{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}' +
    '.cita-dias button{flex:none;scroll-snap-align:start;min-width:74px;min-height:62px;border-radius:12px;border:2px solid #e3ded6;background:#fff;color:#16130f;font:inherit;cursor:pointer;display:grid;place-items:center;line-height:1.15;padding:6px 10px}' +
    '.cita-dias small{display:block;font-size:.78rem;color:#5d574f;text-transform:capitalize}.cita-dias b{font-size:1.2rem}' +
    '.cita-horas{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px}' +
    '.cita-horas button{min-height:46px;border-radius:10px;border:2px solid #e3ded6;background:#fff;color:#16130f;font:600 1rem/1 inherit;font-variant-numeric:tabular-nums;cursor:pointer}' +
    '.cita-dias button[aria-pressed=true],.cita-horas button[aria-pressed=true]{border-color:var(--tc-acento,#111);background:var(--tc-acento,#111);color:var(--tc-acento-ink,#fff)}' +
    '.cita-dias button[aria-pressed=true] small{color:inherit;opacity:.85}' +
    '.cita-zona{margin:8px 0 0;font-size:.85rem;color:#5d574f}' +
    '.cita-campos{display:grid;gap:14px}@media(min-width:540px){.cita-campos{grid-template-columns:1fr 1fr}.cita-campos .ancho{grid-column:1/-1}}' +
    '.cita input[type=text],.cita input[type=email],.cita input[type=tel]{width:100%;min-height:48px;border:2px solid #e3ded6;border-radius:10px;padding:0 14px;font:inherit;color:#16130f;background:#fff}' +
    '.cita input[aria-invalid=true]{border-color:#c62828}' +
    '.cita :focus-visible{outline:3px solid color-mix(in srgb,var(--tc-acento,#111) 50%,transparent);outline-offset:2px}' +
    '.cita-trampa{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.cita-ir{min-height:54px;border:0;border-radius:999px;background:var(--tc-acento,#111);color:var(--tc-acento-ink,#fff);font:700 1.04rem/1.1 var(--tc-texto,system-ui,sans-serif);cursor:pointer;padding:0 24px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;transition:transform .15s,filter .15s}' +
    '.cita-ir:hover{filter:brightness(1.08);transform:translateY(-1px)}.cita-ir[disabled]{opacity:.6;cursor:progress;transform:none}' +
    '.cita-otro{background:none;border:2px solid #16130f;color:#16130f;min-height:50px;border-radius:999px;font:600 1rem/1 inherit;cursor:pointer;padding:0 22px}' +
    '.cita-nota{margin:0;color:#5d574f;font-size:.9rem;text-align:center}' +
    '.cita-aviso{margin:0;padding:12px 14px;border-radius:10px;background:#fff4e0;color:#6b4300;font-size:.95rem}.cita-aviso[hidden],.cita [hidden]{display:none}' +
    '.cita-carga{min-height:180px;display:grid;place-items:center;color:#5d574f}' +
    '.cita-ok{width:56px;height:56px;border-radius:50%;background:#ddf4e5;color:#12924a;display:grid;place-items:center;font-size:28px}' +
    '.cita-cuando{font-weight:700;font-size:1.25rem;line-height:1.25;margin:0}.cita-cuando::first-letter{text-transform:uppercase}' +
    '.cita-fin p{margin:0}.cita-fin a.cita-meet{color:#16130f;font-weight:600;word-break:break-all}' +
    '.cita-botones{display:flex;flex-wrap:wrap;gap:10px}' +
    '@media(prefers-reduced-motion:reduce){.cita-ir{transition:none}}';
  document.head.appendChild(css);

  var d = document.createElement('dialog');
  d.className = 'cita';
  d.setAttribute('aria-labelledby', 'cita-titulo');
  document.body.appendChild(d);

  var datos = null, elegido = '', tema = '', t = T();
  var zona = '';
  try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  function idioma() { return en() ? 'en' : 'es'; }
  function fDia(x) { return new Intl.DateTimeFormat(idioma(), { weekday: 'short' }).format(x).replace('.', ''); }
  function fNum(x) { return new Intl.DateTimeFormat(idioma(), { day: 'numeric' }).format(x); }
  function fMes(x) { return new Intl.DateTimeFormat(idioma(), { month: 'short' }).format(x).replace('.', ''); }
  function fHora(x) { return new Intl.DateTimeFormat(idioma(), { hour: '2-digit', minute: '2-digit' }).format(x); }
  function fLargo(x) { return new Intl.DateTimeFormat(idioma(), { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(x); }
  function claveDia(x) { return x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function cerrar() { if (d.close) d.close(); else d.removeAttribute('open'); }
  d.addEventListener('click', function (e) { if (e.target === d || (e.target.closest && e.target.closest('.cita-x,.cita-cerrar'))) cerrar(); });

  /* Sin agenda: se sigue por WhatsApp con un enlace que pulsa la persona (una ventana abierta sola la bloquea el navegador). */
  function pintarWhatsApp(motivo, temaAhora) {
    var texto = t.waPedir(temaAhora || tema, ref());
    d.innerHTML = '<div class="cita-fin">' + cabecera('') + '<p>' + t.sinAgenda + '</p>' +
      '<div class="cita-botones"><a class="cita-ir cita-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(texto) + '">' + t.pedirWa + '</a>' +
      '<button type="button" class="cita-otro cita-cerrar">' + t.cerrar + '</button></div></div>';
    evento('agenda_a_whatsapp', motivo);
    var a = d.querySelector('.cita-wa');
    a.addEventListener('click', function () {
      var c = base(); c.canal = 'WhatsApp'; c.ref = ref(); c.desde = 'agenda · ' + motivo + (tema ? ' · ' + tema : '');
      avisar({ accion: 'web_contacto', datos: c });
    });
    a.focus();
  }

  function cabecera(sub) {
    return '<div class="cita-top"><div><h2 id="cita-titulo">' + t.titulo + '</h2>' + (sub ? '<p class="cita-sub">' + sub + '</p>' : '') + '</div>' +
      '<button type="button" class="cita-x" aria-label="' + t.cerrar + '">×</button></div>';
  }

  function pintarCarga() { d.innerHTML = '<div class="cita-fin">' + cabecera('') + '<div class="cita-carga" role="status">' + t.cargando + '</div></div>'; }

  function pintarElegir(aviso) {
    var dias = [], porDia = {};
    datos.huecos.forEach(function (iso) {
      var x = new Date(iso), k = claveDia(x);
      if (!porDia[k]) { porDia[k] = []; dias.push({ k: k, x: x }); }
      porDia[k].push(iso);
    });
    var activo = elegido ? claveDia(new Date(elegido)) : dias[0].k;
    if (!porDia[activo]) { activo = dias[0].k; elegido = ''; }
    d.innerHTML = '<form novalidate>' + cabecera(t.sub(datos.duracion)) +
      '<p class="cita-aviso" role="status"' + (aviso ? '' : ' hidden') + '>' + (aviso || '') + '</p>' +
      '<div><span class="cita-etq" id="cita-ld">' + t.dia + '</span><div class="cita-dias" role="group" aria-labelledby="cita-ld">' +
        dias.map(function (o) { return '<button type="button" data-dia="' + o.k + '" aria-pressed="' + (o.k === activo) + '"><small>' + fDia(o.x) + '</small><b>' + fNum(o.x) + '</b><small>' + fMes(o.x) + '</small></button>'; }).join('') +
      '</div></div>' +
      '<div><span class="cita-etq" id="cita-lh">' + t.hora + '</span><div class="cita-horas" role="group" aria-labelledby="cita-lh">' +
        porDia[activo].map(function (iso) { return '<button type="button" data-hora="' + iso + '" aria-pressed="' + (iso === elegido) + '">' + fHora(new Date(iso)) + '</button>'; }).join('') +
      '</div><p class="cita-zona">' + t.zona + (zona ? ' (' + esc(zona.replace(/_/g, ' ')) + ')' : '') + '</p></div>' +
      '<div class="cita-campos">' +
        '<label class="ancho"><span class="cita-etq">' + t.nombre + '</span><input type="text" name="nombre" autocomplete="name" maxlength="80" required></label>' +
        '<label><span class="cita-etq">' + t.correo + '</span><input type="email" name="correo" autocomplete="email" maxlength="120" inputmode="email"></label>' +
        '<label><span class="cita-etq">' + t.tel + '</span><input type="tel" name="telefono" autocomplete="tel" maxlength="40" inputmode="tel" placeholder="+507…"></label>' +
        '<label class="ancho"><span class="cita-etq">' + t.tema + '</span><input type="text" name="tema" maxlength="200" value="' + esc(tema) + '"></label>' +
        '<label class="cita-trampa" aria-hidden="true">Web<input type="text" name="web" tabindex="-1" autocomplete="off"></label>' +
      '</div>' +
      '<button type="submit" class="cita-ir">' + (elegido ? t.para + ' ' + fLargo(new Date(elegido)) : t.agendar) + '</button>' +
      '<p class="cita-nota">' + t.nota + '</p></form>';
  }

  function guardarCampos() {
    var f = d.querySelector('form'); if (!f) return {};
    return { nombre: f.elements.nombre.value, correo: f.elements.correo.value, telefono: f.elements.telefono.value, tema: f.elements.tema.value };
  }
  function ponerCampos(v) {
    var f = d.querySelector('form'); if (!f || !v) return;
    ['nombre', 'correo', 'telefono', 'tema'].forEach(function (k) { if (v[k] != null && f.elements[k]) f.elements[k].value = v[k]; });
  }
  function decir(texto) { var a = d.querySelector('.cita-aviso'); if (a) { a.textContent = texto; a.hidden = !texto; } }

  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dia],[data-hora]');
    if (!b) return;
    var v = guardarCampos();
    if (b.hasAttribute('data-hora')) elegido = b.getAttribute('data-hora');
    else {
      var k = b.getAttribute('data-dia');
      elegido = datos.huecos.filter(function (iso) { return claveDia(new Date(iso)) === k; })[0] || '';
    }
    pintarElegir(''); ponerCampos(v);
    var sel = d.querySelector('[data-hora][aria-pressed=true]') || d.querySelector('[data-dia][aria-pressed=true]');
    if (sel) sel.focus();
  });

  function pintarHecho(r, nombre) {
    var cuando = fLargo(new Date(r.inicio));
    var texto = t.waAgendada(nombre, cuando, r.ref || ref());
    d.innerHTML = '<div class="cita-fin">' + cabecera('') +
      '<div class="cita-ok" aria-hidden="true">✓</div>' +
      '<div><p><b>' + t.listo + '.</b> ' + t.nosVemos + '</p><p class="cita-cuando">' + esc(cuando) + '</p></div>' +
      (r.meet ? '<p>' + t.enlace + ':<br><a class="cita-meet" href="' + esc(r.meet) + '" target="_blank" rel="noopener">' + esc(r.meet) + '</a></p>' : '<p>' + t.sinEnlace + '</p>') +
      (r.conCorreo ? '<p>' + t.invitacion + '</p>' : '') +
      '<div class="cita-botones"><a class="cita-ir" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(texto) + '">' + t.avisar + '</a>' +
      '<button type="button" class="cita-otro cita-cerrar">' + t.cerrar + '</button></div></div>';
    var h = d.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus(); }
  }

  d.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, v = guardarCampos();
    var nombre = v.nombre.trim(), correo = v.correo.trim(), tel = v.telefono.trim();
    f.elements.nombre.setAttribute('aria-invalid', nombre.length > 1 ? 'false' : 'true');
    var correoOk = !correo || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo);
    f.elements.correo.setAttribute('aria-invalid', correoOk ? 'false' : 'true');
    if (!elegido) { decir(t.faltaHora); return; }
    if (nombre.length < 2) { decir(t.faltaNombre); f.elements.nombre.focus(); return; }
    if (!correoOk) { decir(t.correoMal); f.elements.correo.focus(); return; }
    if (!correo && !tel) { decir(t.faltaContacto); f.elements.correo.focus(); return; }
    decir('');
    var boton = f.querySelector('.cita-ir'); boton.disabled = true; boton.textContent = t.enviando;
    var cuerpo = base();
    cuerpo.inicio = elegido; cuerpo.nombre = nombre; cuerpo.correo = correo; cuerpo.telefono = tel; cuerpo.tema = v.tema.trim();
    cuerpo.ref = ref(); cuerpo.zona = zona; cuerpo.web = f.elements.web.value;
    fetch(pruebaApi || API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'web_cita', datos: cuerpo }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok && j.resultado && j.resultado.guardado === 'cita') {
          j.resultado.conCorreo = !!correo;
          evento('cita_agendada', tema);
          pintarHecho(j.resultado, nombre);
          return;
        }
        if (j && j.codigo === 'ocupado') {
          return cargar().then(function () {
            if (!datos || !datos.huecos.length) throw new Error('sin horas');
            elegido = ''; pintarElegir(t.ocupado); ponerCampos(v);
          });
        }
        throw new Error((j && j.error) || 'agenda');
      })
      .catch(function () { pintarWhatsApp('falló al agendar', v.tema.trim()); });
  });

  function cargar() {
    return fetch((pruebaApi || API) + '?accion=huecos', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { datos = j && j.ok && j.resultado && j.resultado.activa && j.resultado.huecos && j.resultado.huecos.length ? j.resultado : null; });
  }

  function abrir(deDonde) {
    t = T(); tema = deDonde || ''; elegido = '';
    pintarCarga();
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    evento('abrir_agenda', tema);
    var limite = new Promise(function (_, no) { setTimeout(function () { no(new Error('lenta')); }, 12000); });
    Promise.race([cargar(), limite]).then(function () {
      if (!d.open) return;
      if (!datos) throw new Error('sin agenda');
      pintarElegir('');
      var n = d.querySelector('[data-dia][aria-pressed=true]'); if (n) n.focus();
    }).catch(function () {
      if (!d.open) return;
      pintarWhatsApp('agenda no disponible');
    });
  }

  /* En captura: funciona también con botones que React quita al pulsarlos (el modal de contacto). */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-agendar]');
    if (!b) return;
    e.preventDefault();
    abrir(b.getAttribute('data-agendar'));
  }, true);
})();
