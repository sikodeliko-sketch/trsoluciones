// TR Soluciones Inteligentes — menú en celular y formulario que arma el mensaje de WhatsApp.
(function () {
  var WHATSAPP = '543512007724';

  var boton = document.querySelector('.boton-menu');
  var menu = document.querySelector('.menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
  }

  // El sitio es estático: la consulta se manda por WhatsApp (o por correo con el botón alternativo).
  var form = document.querySelector('form.consulta');
  if (form) {
    function armar() {
      var d = new FormData(form);
      return 'Hola TR Soluciones! Soy ' + (d.get('nombre') || '').trim() +
        (d.get('empresa') ? ' (' + d.get('empresa').trim() + ')' : '') + '.\n' +
        'Consulto por: ' + d.get('tema') + '.\n' +
        (d.get('mensaje') ? d.get('mensaje').trim() + '\n' : '') +
        'Celular: ' + (d.get('celular') || '').trim() +
        (d.get('email') ? ' · Email: ' + d.get('email').trim() : '');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(armar()), '_blank', 'noopener');
    });
    var correo = document.querySelector('[data-enviar-correo]');
    if (correo) {
      correo.addEventListener('click', function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        location.href = 'mailto:trsolucionesint@gmail.com?subject=' + encodeURIComponent('Consulta desde la web') +
          '&body=' + encodeURIComponent(armar());
      });
    }
    // Si se llega desde un producto (contacto.html?tema=...), se elige ese tema.
    var tema = new URLSearchParams(location.search).get('tema');
    if (tema) {
      var sel = form.querySelector('select[name=tema]');
      var op = Array.prototype.find.call(sel.options, function (o) { return o.value === tema; });
      if (!op) { op = new Option(tema, tema); sel.add(op, 0); }
      sel.value = tema;
    }
  }

  var anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = new Date().getFullYear();
})();
