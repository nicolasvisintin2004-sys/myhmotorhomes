/* MYH Motorhome — interacción. Sin dependencias, sin módulos. */
(function () {
  'use strict';

  var WA = 'https://wa.me/5493518550457?text=';

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn('[MYH] ' + name, e); }
  }

  var scrollJobs = [];
  function onScroll(fn) { scrollJobs.push(fn); }

  /* ---------- Equipamiento por modelo (publicado por MYH) ---------- */
  var DATA = {
    esencial: {
      label: 'el Esencial',
      cats: [
        ['Mobiliario', [
          'Revestimiento acústico con Telgopor',
          'Revestimiento térmico con Isolant doble aluminio',
          'Paredes de MDF crudo de 5,5 mm y color de 3 mm',
          'Mobiliario de MDF de 18 mm',
          'Piso flotante de PVC símil madera',
          'Techo forrado de ecocuero',
          'Portones forrados de ecocuero',
          '5 ventanas corredizas con mosquitero'
        ]],
        ['Cocina', [
          'Bajo mesada símil mármol',
          'Monocomando y bacha de acero',
          'Anafe blanco de 2 hornallas',
          'Cajoneras y puertas con trabas tijera y manija tirador',
          'Calefón de 6 L',
          'Alacena de guardado con pistón',
          'Iluminación LED, tomacorriente y llave de luces',
          'Extractor / ventilador de 12 V',
          'Heladera de 50 L · 220 V'
        ]],
        ['Comedor', [
          'Alacena de guardado con pistón',
          'Tablero de control de nivel de tanque',
          'Tablero de control general e iluminación LED en techo',
          'Tomacorriente y llave de luces',
          'Mesa comedor de MDF con pata roscada',
          'Banco con colchoneta',
          'Butacas de conductor y acompañante giratorias'
        ]],
        ['Dormitorio', [
          'Cama principal con baulera debajo',
          'Alacenas de guardado enfrentadas, con pistón',
          'Iluminación LED en techo, tomacorriente y llave de luces'
        ]],
        ['Baño', [
          'Inodoro químico con lugar de guardado',
          'Bacha de acero con monocomando, ducha y bidet de mano',
          'Bandeja de desagote',
          'Iluminación LED',
          'Revestimiento de PVC color blanco',
          'Extractor de 12 V',
          'Espejo y cortina de ducha'
        ]],
        ['Baulera', [
          'Tanque de aguas blancas',
          'Bomba de agua de 11,3 L',
          'Iluminación LED',
          'Llaves de corte general de agua fría y caliente',
          'Garrafero'
        ]],
        ['Electricidad', [
          'Batería de 150 A',
          'Inversor 2000',
          '1 panel solar de 240 W + regulador',
          'Conexión externa de 220 V',
          'Carga de alternador',
          'Llave de corte general',
          'Conexión de niveles de tanque, bomba e iluminación'
        ]],
        ['Plomería', [
          'Instalación de agua fría y caliente',
          'Instalación de tanques de aguas blancas y grises',
          'Instalación de bomba, calefón y llave de tanques',
          'Carga de aguas blancas'
        ]]
      ]
    },
    confort: {
      label: 'el Confort',
      cats: [
        ['Mobiliario', [
          'Revestimiento acústico con Telgopor de 3 mm',
          'Revestimiento térmico con Isolant doble aluminio',
          'Paredes de MDF crudo de 5,5 mm y color de 3 mm',
          'Piso de fenólico de 18 mm',
          'Mobiliario de MDF de 18 mm',
          'Piso flotante de PVC símil madera',
          'Techo forrado de ecocuero',
          'Portones forrados de ecocuero',
          'Terminaciones con perfilería de aluminio anodizado',
          '5 ventanas símil Dometic con black out y mosquitero'
        ]],
        ['Cocina', [
          'Bajo mesada de granito o madera de eucalipto listonada',
          'Monocomando flexible, bacha de acero y dispenser de agua potable',
          'Anafe de 2 hornallas con encendido',
          'Cajoneras y puertas con trabas push, bisagras y guías telescópicas',
          'Calefón de 6 L',
          'Alacena de guardado con pistón y trabas push',
          'Tablero de control general',
          'Iluminación LED, USB, tomacorriente y llave de luces',
          'Extractor / ventilador de 12 V',
          'Heladera de 81 L · 220 V'
        ]],
        ['Comedor', [
          'Alacena de guardado con pistón, traba push y luz LED',
          'Tablero de control de nivel de tanque',
          'Tablero de control general e iluminación LED en techo',
          'Tomacorriente, llave de luces y USB',
          'Mesa comedor de MDF con terminaciones en aluminio anodizado',
          'Pata roscada',
          'TV de 24″',
          'Mesa que se convierte en cama',
          'Butaca para dos con cinturón',
          'Butacas de conductor y acompañante giratorias'
        ]],
        ['Dormitorio', [
          'Cama principal con baulera debajo',
          'Alacena de guardado con pistón y trabas push',
          'Climatizador de 12 V',
          'Iluminación LED en techo, tomacorriente y llave de luces'
        ]],
        ['Baño', [
          'Inodoro por gravedad',
          'Bacha sobre mesada con monocomando, ducha y bidet de mano',
          'Bandeja de desagote',
          'Iluminación LED',
          'Revestimiento de PVC símil mármol',
          'Extractor de 12 V o ventana símil Dometic',
          'Espejo y cortina de ducha'
        ]],
        ['Baulera', [
          'Tanque de aguas blancas',
          'Bomba de agua de 11,3 L',
          'Cajón eléctrico con iluminación LED',
          'Llaves de corte general de agua fría y caliente',
          'Garrafero'
        ]],
        ['Electricidad', [
          '1 batería de 200 A',
          'Inversor 3000',
          '2 paneles solares de 240 W + regulador',
          'Conexión externa de 220 V',
          'Llaves térmicas y disyuntor',
          'Fusileras',
          'Carga de alternador',
          'Llave de corte general',
          'Conexión de niveles de tanque, bomba e iluminación'
        ]],
        ['Plomería', [
          'Agua fría y caliente con mangueras de alta presión',
          'Instalación de tanques de aguas blancas, grises y negras',
          'Instalación de bomba, calefón y llave de tanques',
          'Carga de aguas blancas',
          'Duchador externo',
          'Caldera a gasoil',
          'Mangueras de gas homologadas'
        ]]
      ]
    },
    premium: {
      label: 'el Premium',
      cats: [
        ['Mobiliario', [
          'Revestimiento acústico y térmico con goma elastomérica de 19 mm',
          'Paredes de MDF crudo de 5,5 mm y color de 3 mm',
          'Piso de fenólico de 18 mm',
          'Mobiliario de MDF de 18 mm',
          'Piso flotante de PVC símil madera',
          'Techo forrado de PVC símil madera',
          'Portones forrados de ecocuero',
          'Terminaciones con perfilería de aluminio anodizado',
          '5 ventanas símil Dometic con black out y mosquitero'
        ]],
        ['Cocina', [
          'Bajo mesada de madera o piedra',
          'Monocomando flexible y bacha de acero',
          'Dispenser de agua potable',
          'Anafe de 2 hornallas con encendido, o anafe con horno',
          'Cajoneras y puertas con trabas push, bisagras y guías telescópicas',
          'Calefón de 6 L',
          'Alacena de guardado con pistón y trabas push',
          'Iluminación LED, USB, tomacorriente y encendido touch',
          'Extractor / ventilador de 12 V',
          'Heladera con freezer de 81 L · 220 V'
        ]],
        ['Comedor', [
          'Alacena de guardado con pistón, traba push y luz LED con encendido touch',
          'Tablero de control de nivel de tanque táctil',
          'Tablero de control general táctil e iluminación LED en techo',
          'Tomacorriente, llave de luces y USB',
          'Mesa comedor de MDF con terminaciones en aluminio anodizado',
          'Pie de mesa telescópico',
          'TV de 24″',
          'Mesa que se convierte en cama',
          'Butaca para dos con cinturón',
          'Butacas de conductor y acompañante giratorias',
          'Caldera a gasoil'
        ]],
        ['Dormitorio', [
          'Cama principal con baulera debajo',
          'Alacena de guardado con pistón y trabas push',
          'Aire acondicionado de 12 V',
          'Iluminación LED en techo, tomacorriente y encendido touch'
        ]],
        ['Baño', [
          'Inodoro triturador',
          'Bacha sobre mesada con monocomando, ducha y bidet de mano',
          'Bandeja de desagote con deck de madera',
          'Iluminación LED',
          'Revestimiento de PVC símil mármol',
          'Extractor de 12 V o ventana símil Dometic',
          'Espejo y accesorios'
        ]],
        ['Baulera', [
          'Tanque de aguas blancas',
          'Bomba de agua de 11,3 L',
          'Cajón eléctrico con iluminación LED',
          'Llaves de corte general de agua fría y caliente',
          'Garrafero'
        ]],
        ['Electricidad', [
          '2 baterías de 200 A',
          'Inversor 3000',
          'Cargador de batería',
          '2 paneles solares de 240 W + regulador',
          'Conexión externa embutida de 220 V',
          'Llaves térmicas y disyuntor',
          'Fusileras',
          'Toldo eléctrico',
          'Escalón eléctrico de ingreso',
          'Carga de alternador',
          'Llave de corte general',
          'Conexión de niveles de tanque, bomba e iluminación'
        ]],
        ['Plomería', [
          'Agua fría y caliente con mangueras de alta presión',
          'Instalación de tanques de aguas blancas, grises y negras',
          'Instalación de bomba, calefón y llave de tanques guillotina',
          'Carga de aguas blancas con llave',
          'Duchador externo',
          'Caldera a gasoil',
          'Mangueras de gas homologadas'
        ]],
        ['Herrería', [
          'Portaequipaje',
          'Escalera',
          'Instalación de paneles y porta rueda con tuerca antirrobo y funda de cuero',
          'Base de cama',
          'Base de bajo mesada',
          'Instalación de toldo eléctrico',
          'Instalación de aire acondicionado',
          'Escalón de ingreso eléctrico'
        ]]
      ]
    }
  };

  /* Foto que acompaña cada área de la ficha (trabajos reales de MYH). */
  var FOTOS = {
    'Mobiliario': 'alacenas',
    'Cocina': 'cocina',
    'Comedor': 'comedor',
    'Dormitorio': 'dormitorio',
    'Baño': 'casilla-ducha',
    'Baulera': 'portones',
    'Electricidad': 'tablero',
    'Plomería': 'casilla-bano',
    'Herrería': 'escalon'
  };

  /* ---------- Nav ---------- */
  function initNav() {
    var nav = $('#nav'), burger = $('#burger'), fab = $('.fab');
    if (!nav) return;
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      if (burger) {
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      }
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (burger) burger.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    $$('#navLinks a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    onScroll(function (y) {
      if (fab) fab.classList.toggle('is-on', y > 260);
    });
  }

  /* ---------- Reveal ---------- */
  function initReveal() {
    var els = $$('.rv, .rv-stretch');
    if (!els.length) return;
    function show(el) { el.classList.add('is-in'); }
    if (!('IntersectionObserver' in window)) { els.forEach(show); return; }
    var fired = false;
    var io = new IntersectionObserver(function (entries) {
      fired = true;
      entries.forEach(function (en) {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -4% 0px' });
    els.forEach(function (el) { io.observe(el); });
    // Red de seguridad: nada queda oculto si el observer falla o tarda.
    setTimeout(function () {
      if (!fired) { els.forEach(show); return; }
      els.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      });
    }, 6000);
  }

  /* ---------- Modelos + ficha ---------- */
  function initModelos() {
    var mod = $('#mod');
    if (!mod) return;
    var tabs = $$('.mtab', mod), panels = $$('.mpanel', mod);
    var cats = $('#fichaCats'), list = $('#fichaList'), label = $('#fichaModel'), img = $('#fichaImg');
    var key = 'premium', cat = 'Mobiliario', shown = '';

    function setPhoto() {
      var name = FOTOS[cat];
      if (!img || !name || name === shown) return;
      shown = name;
      var src = 'assets/fotos/' + name + '.webp';
      var next = new Image();
      img.classList.add('is-out');
      next.onload = next.onerror = function () {
        if (shown !== name) return;
        img.src = src;
        img.classList.remove('is-out');
      };
      next.src = src;
    }
    function renderList() {
      var data = DATA[key], items = null;
      data.cats.forEach(function (c) { if (c[0] === cat) items = c[1]; });
      if (!items) { cat = data.cats[0][0]; items = data.cats[0][1]; }
      $$('.fcat', cats).forEach(function (b) {
        var on = b.getAttribute('data-cat') === cat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      list.innerHTML = '';
      items.forEach(function (t, i) {
        var li = document.createElement('li');
        li.textContent = t;
        li.style.setProperty('--n', i);
        list.appendChild(li);
      });
      setPhoto();
    }
    function renderCats() {
      cats.innerHTML = '';
      DATA[key].cats.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'fcat';
        b.setAttribute('role', 'tab');
        b.setAttribute('data-cat', c[0]);
        b.appendChild(document.createTextNode(c[0]));
        var n = document.createElement('small');
        n.textContent = c[1].length;
        b.appendChild(n);
        b.addEventListener('click', function () { cat = c[0]; renderList(); });
        cats.appendChild(b);
      });
      if (label) label.textContent = DATA[key].label;
      renderList();
    }
    function select(tab, focus) {
      key = tab.getAttribute('data-key');
      mod.setAttribute('data-level', tab.getAttribute('data-level'));
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-key') === key); });
      if (focus) tab.focus();
      renderCats();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(next, true);
      });
    });
    renderCats();
    tabs.forEach(function (t) { t.tabIndex = t.classList.contains('is-active') ? 0 : -1; });
  }

  /* ---------- Elevación de techo ---------- */
  function initTecho() {
    var range = $('#lift'), svg = $('#hiace');
    if (!range || !svg) return;
    var roof = $('#roof'), ceil = $('#ceil'), line = $('#cotaLine'), top = $('#cotaTop'), txt = $('#cotaTxt');
    var torso = $('#torso'), orig = $('#roofOrig'), origTxt = $('#origTxt');
    var out = $('#liftOut'), state = $('#liftState');
    var touched = false;

    function fmt(cm) { return (cm / 100).toFixed(2).replace('.', ',') + ' m'; }
    function draw(cm) {
      var h = (cm - 165) / 25 * 40;         // px que sube el techo
      var c = 134 - h;                       // cielorraso interior
      roof.setAttribute('d', 'M150 138 Q160 124 186 124 L262 ' + (124 - h) + ' L806 ' + (124 - h) + ' Q836 ' + (124 - h) + ' 838 160');
      ceil.setAttribute('d', 'M272 ' + c + ' H822');
      line.setAttribute('d', 'M540 400 V' + c);
      top.setAttribute('d', 'M532 ' + (c + 10) + ' L540 ' + c + ' L548 ' + (c + 10));
      txt.setAttribute('y', (400 + c) / 2 + 8);
      txt.textContent = fmt(cm);
      // La persona de 1,75 m se agacha lo necesario para entrar.
      var cos = clamp((228 - c) / 112, 0, 1);
      var ang = Math.acos(cos) * 180 / Math.PI;
      torso.setAttribute('transform', 'rotate(' + (-ang).toFixed(1) + ' 440 250)');
      var low = ang > 0.5;
      orig.style.opacity = h > 3 ? 0.55 : 0;
      origTxt.style.opacity = h > 14 ? 1 : 0;
      out.textContent = fmt(cm);
      state.textContent = low ? 'Vas agachado' : 'Vas de pie';
      state.classList.toggle('is-low', low);
    }
    range.addEventListener('input', function () { touched = true; draw(+range.value); });
    range.addEventListener('pointerdown', function () { touched = true; });

    // Al entrar en pantalla, el techo sube solo una vez.
    range.value = 165; draw(165);
    function demo() {
      var t0 = null, dur = 1900;
      function tick(t) {
        if (touched) return;
        if (t0 === null) t0 = t;
        var p = clamp((t - t0) / dur, 0, 1);
        var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        var cm = 165 + 25 * e;
        range.value = Math.round(cm);
        draw(cm);
        if (p < 1) requestAnimationFrame(tick); else draw(190);
      }
      setTimeout(function () { requestAnimationFrame(tick); }, 450);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { io.disconnect(); demo(); }
      }, { threshold: 0.35 });
      io.observe(svg);
    } else { range.value = 190; draw(190); }
  }

  /* ---------- Trabajos: foto ampliada ---------- */
  function initGal() {
    var lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap'), items = $$('.gal__it');
    if (!lb || !img || !items.length || typeof lb.showModal !== 'function') return;
    items.forEach(function (b) {
      b.addEventListener('click', function () {
        var th = b.querySelector('img');
        img.src = b.getAttribute('data-full') || (th ? th.src : '');
        img.alt = th ? th.alt : '';
        if (cap) cap.textContent = th ? th.alt : '';
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || (e.target.classList && e.target.classList.contains('lb__x'))) lb.close();
    });
  }

  /* ---------- Cotizador → WhatsApp ---------- */
  function initCot() {
    var form = $('#cotForm');
    if (!form) return;
    var oServ = $('#oServ'), oVeh = $('#oVeh'), oMod = $('#oMod'), oMsg = $('#oMsg'), send = $('#oSend');
    var fVeh = $('[data-f="vehiculo"]', form), fMod = $('[data-f="modelo"]', form);
    function picked(n) {
      var i = $('input[name="' + n + '"]:checked', form);
      return i ? { value: i.value, text: i.nextElementSibling.textContent, needs: i.getAttribute('data-needs') || 'vm' } : null;
    }
    function update() {
      var s = picked('servicio'), v = picked('vehiculo'), m = picked('modelo');
      if (!s || !v || !m) return;
      var useV = s.needs.indexOf('v') > -1, useM = s.needs.indexOf('m') > -1;
      var msg = 'Hola MYH, quiero ' + (s.needs === 'v' ? 'consultar por ' : '') + s.value + '.';
      if (useV) msg += ' Vehículo: ' + v.value + '.';
      if (useM) msg += ' Modelo que me interesa: ' + m.value + '.';
      oServ.textContent = s.text;
      oVeh.textContent = useV ? v.text : 'No aplica';
      oMod.textContent = useM ? m.text : 'No aplica';
      oVeh.parentNode.classList.toggle('is-off', !useV);
      oMod.parentNode.classList.toggle('is-off', !useM);
      if (fVeh) fVeh.classList.toggle('is-off', !useV);
      if (fMod) fMod.classList.toggle('is-off', !useM);
      oMsg.textContent = msg;
      send.href = WA + encodeURIComponent(msg);
    }
    form.addEventListener('change', update);
    update();
  }

  /* ---------- Links de consulta ---------- */
  function initWaLinks() {
    $$('[data-wa]').forEach(function (a) { a.href = WA + encodeURIComponent(a.getAttribute('data-wa')); });
    var y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Arranque ---------- */
  function boot() {
    safe(initNav, 'nav');
    safe(initReveal, 'reveal');
    safe(initModelos, 'modelos');
    safe(initTecho, 'techo');
    safe(initGal, 'galeria');
    safe(initCot, 'cot');
    safe(initWaLinks, 'wa');

    var ticking = false;
    function run() {
      ticking = false;
      var y = window.pageYOffset || 0, vh = window.innerHeight;
      scrollJobs.forEach(function (fn) { safe(function () { fn(y, vh); }, 'scroll'); });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    run();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
