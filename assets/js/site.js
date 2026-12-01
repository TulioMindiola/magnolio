/* Magnolio · page behaviour: the hero box scene, the configurator (→ WhatsApp), kits, deliveries,
   the many-into-one diagram, the FAQ cards and the reveals. */
(function () {
  'use strict';
  var WA = '573114636822';
  var MB = window.MagnolioBox;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = window.matchMedia('(max-width: 767px)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------------------------------------------------------- data (from their posts) */
  var KITS = [
    { id: 'botanicos', name: 'Kit botánicos', ph: 'Hendrick’s, Tanqueray, Gordon’s…', has: ['La ginebra que elijas', 'Seis frascos de cítricos y frutos deshidratados', 'Cuchara de bar y jigger', 'Taza con la inicial de quien recibe', 'Tarjeta con tu mensaje'] },
    { id: 'bar', name: 'Kit bar', ph: 'Bombay, Absolut, La Hechicera…', has: ['La botella que quieras (en la foto, Bombay Sapphire)', 'Coctelera', 'Jigger y cuchara de bar', 'Frutos secos', 'Tarjeta con tu mensaje'] },
    { id: 'moscow', name: 'Moscow Mule', ph: 'Absolut, Smirnoff, Grey Goose…', has: ['Vodka', 'Taza de cobre', 'Coctelera, mortero y jigger', 'Limones y cerveza de jengibre', 'Seis frascos de botánicos'] },
    { id: 'ginger-rum', name: 'Ginger Rum', ph: 'Zacapa, Diplomático, Medellín…', has: ['El ron que quieras (en la foto, Zacapa 23)', 'Coctelera, jigger y cuchara', 'Tónica', 'Cítricos deshidratados'] },
    { id: 'macallan', name: 'Kit Macallan', ph: 'The Macallan 12…', has: ['The Macallan 12', 'Vaso de cristal', 'Frutos secos y queso camembert', 'Chocolate oscuro con sal marina'] },
    { id: 'master', name: 'Máster con toppings', ph: 'Buchanan’s Master, 18…', has: ['Buchanan’s Master', 'Seis frascos de toppings', 'Taza con inicial', 'Jigger y cuchara de bar', 'Frutos secos'] },
    { id: 'whisky-tonic', name: 'Whisky & tonic', ph: 'Glenlivet, Chivas, Jack Daniel’s…', has: ['El whisky que quieras (en la foto, The Glenlivet)', 'Tónicas', 'Frascos de botánicos', 'Jigger y cuchara de bar'] },
    { id: 'aperol', name: 'Aperol Spritz', ph: 'Aperol y espumante', has: ['Aperol', 'Espumante para el spritz', 'Copa', 'Naranja deshidratada'] },
    { id: 'quesos', name: 'Tabla de quesos', ph: 'Malbec, Cabernet, rosé…', has: ['El vino que quieras (en la foto, Finca Las Moras)', 'Tabla de quesos y carnes frías', 'Frutas y frutos secos', 'Copa'] },
    { id: 'vino', name: 'Kit bar vino', ph: 'Malbec, Cabernet…', has: ['El vino que quieras', 'Sacacorchos, tapón y vertedor', 'Café Juan Valdez', 'Frutos secos y taza'] },
    { id: 'brunch', name: 'Brunch', ph: 'Jugo, café o espumante', has: ['Jugo de naranja', 'Pastelería de la mañana', 'Postres', 'Tarjeta con tu mensaje'] }
  ];
  var SLIPS = ['botanicos', 'bar', 'moscow', 'master', 'quesos', 'brunch'];
  var TILES = [
    ['verde', 'Verde', 'Oliva', 'Gin', 'Frase', 'Abr 2026', 'Una gran noticia', 'Kit botánicos'],
    ['naranja', 'Naranja', 'Azul naval', 'Ron', 'Nombre', 'Mar 2026', '¡Del color que quieras!', 'Kit bar'],
    ['vinotinto', 'Vinotinto', 'Tartán', 'Whisky', 'Nombre', 'Nov 2026', 'Navidad', 'Kit premium Macallan'],
    ['rojo', 'Roja', 'Azul rey', 'Café', 'Pintada', 'Sep 2026', 'Superhéroes sin capa', 'Kit superhéroe'],
    ['amarillo', 'Amarilla', 'Azul rey', 'Vino', 'Nombre', 'Sep 2026', 'El cuidado en los detalles', 'Detalle para dos'],
    ['turquesa', 'Turquesa', 'Azul rey', 'Jugo', 'Logo', 'Sep 2026', 'Corporativo', 'Brunch'],
    ['naval-dorada', 'Azul naval', 'Dorada', 'Gin', 'Nombre', 'Ago 2026', 'Tú decides qué lleva', 'Kit botánicos'],
    ['trio', 'Tres colores', 'Azul naval', 'Gin', 'Nombre', 'Ene 2026', 'Que tus regalos hablen', 'Kit botánicos'],
    ['madera', 'Madera', 'Marfil', 'Licor nacional', 'Sello', 'Dic 2025', 'Sabe a tradición', 'COLOMBIA'],
    ['naval-marfil', 'Azul naval', 'Marfil', 'Vino', 'Dos nombres', 'Jun 2025', 'Parte de su felicidad', 'Kit vino'],
    ['verde-j', 'Verde', 'Champaña', 'Tequila', 'Inicial', 'Jun 2026', 'Día del padre', 'Tequila y café'],
    ['naranja-aperol', 'Naranja', 'Azul naval', 'Aperol', 'Nombre', 'Sep 2025', 'Simplemente fabuloso', 'Aperol Spritz']
  ];
  var TILE_ALT = {
    'verde': 'Dos cajas verdes con cinta verde oliva y una frase en letras doradas',
    'naranja': 'Caja naranja con cinta azul naval y un nombre en letras doradas',
    'vinotinto': 'Caja vinotinto con moño de tartán navideño',
    'rojo': 'Caja roja pintada con Spider-Man y cinta azul rey',
    'amarillo': 'Caja amarilla y caja azul naval con cintas azul rey y turquesa',
    'turquesa': 'Cajas turquesa de Brunch abiertas, con jugo de naranja y pastelería',
    'naval-dorada': 'Caja azul naval con cinta dorada y el nombre Andrés Ruiz',
    'trio': 'Tres cajas abiertas, gris, azul naval y naranja, con ginebra y botánicos',
    'madera': 'Caja de madera oscura con cinta marfil y tarjeta de Navidad',
    'naval-marfil': 'Caja azul naval con cinta marfil y dos nombres en dorado',
    'verde-j': 'Caja verde abierta con tequila Don Julio, café y taza con la inicial J',
    'naranja-aperol': 'Cajas naranja con cinta azul naval para un kit Aperol Spritz'
  };

  var params = new URLSearchParams(location.search);
  var para = (params.get('para') || '').trim().slice(0, 28);

  /* ---------------------------------------------------------------- boxes */
  var heroBox = null, confBox = null;
  if (MB) {
    heroBox = new MB.Box($('#hero-box'), { name: para || 'Para ti' });
    confBox = new MB.Box($('#conf-box'), { name: para || 'Para ti' });
  }
  function paintName(id) { return (MB.PAINTS.filter(function (p) { return p.id === id; })[0] || {}).name || ''; }
  function ribbonName(id) { return (MB.RIBBONS.filter(function (p) { return p.id === id; })[0] || {}).name || ''; }

  /* ---------------------------------------------------------------- swatches */
  function buildSwatches() {
    $$('[data-swatches]').forEach(function (wrap) {
      var kind = wrap.getAttribute('data-swatches');
      var list = kind === 'paint' ? MB.PAINTS : MB.RIBBONS;
      list.forEach(function (p, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'sw';
        b.style.setProperty('--c', p.sw);
        b.setAttribute('aria-label', (kind === 'paint' ? 'Caja ' : 'Cinta ') + p.name);
        b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
        b.dataset.id = p.id;
        b.addEventListener('click', function () { choose(kind, p.id); });
        wrap.appendChild(b);
      });
    });
  }
  var state = { paint: 'naval', ribbon: 'champana', kit: 'botanicos' };
  function choose(kind, id) {
    state[kind] = id;
    $$('[data-swatches="' + kind + '"] .sw').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'); });
    if (kind === 'paint') {
      heroBox && heroBox.paint(id);
      confBox && confBox.paint(id);
      $('#paint-name').textContent = paintName(id);
      $('#conf-paint-name').textContent = paintName(id);
    } else {
      heroBox && heroBox.ribbon(id);
      confBox && confBox.ribbon(id);
      $('#conf-ribbon-name').textContent = ribbonName(id);
    }
    code();
  }

  /* ---------------------------------------------------------------- configurator */
  function kitById(id) { return KITS.filter(function (k) { return k.id === id; })[0] || KITS[0]; }
  function buildKits() {
    var box = $('#kit-list');
    box.setAttribute('role', 'radiogroup');
    box.setAttribute('aria-label', 'El kit');
    box.innerHTML = KITS.map(function (k, i) {
      return '<label class="kit"><input type="radio" name="kit" value="' + k.id + '"' + (i === 0 ? ' checked' : '') + '>' +
        '<img src="assets/img/kit-' + k.id + '.webp" alt="" width="320" height="240" loading="lazy"><span>' + esc(k.name) + '</span></label>';
    }).join('');
    box.addEventListener('change', function (e) { if (e.target.name === 'kit') setKit(e.target.value); });
    setKit('botanicos');
  }
  function setKit(id) {
    var k = kitById(id);
    state.kit = k.id;
    var r = $('#kit-list input[value="' + k.id + '"]');
    if (r) r.checked = true;
    $('#kit-has').innerHTML = '<strong>Lleva:</strong> ' + k.has.map(esc).join(' · ');
    $('#f-bottle').placeholder = k.ph;
    code();
    inside();
  }
  // «Ver por dentro»: the 3D box opens on the kit its textures come from (Kit botánicos);
  // every other kit shows its own photograph
  var isOpen = false;
  function inside() {
    var fig = $('#conf-photo'), k = kitById(state.kit), own = k.id === 'botanicos';
    if (!fig) return;
    $('#conf-box').classList.toggle('is-open', isOpen && own);
    if (isOpen && !own) {
      var img = $('img', fig);
      img.src = 'assets/img/kit-' + k.id + '.webp';
      img.alt = k.name + ' by MAGNOLIO, abierto: ' + k.has.join(', ');
      $('figcaption', fig).textContent = k.name + ' by MAGNOLIO';
      fig.hidden = false;
    } else fig.hidden = true;
  }
  function code() {
    var c = (state.paint.slice(0, 3) + ' · ' + state.ribbon.slice(0, 3) + ' · ' + state.kit.slice(0, 3)).toUpperCase().replace(/Ñ/g, 'N');
    var o = $('#conf-code');
    if (o) o.textContent = c;
  }
  function message() {
    var k = kitById(state.kit);
    var name = $('#f-name').value.trim();
    var corp = $('#f-corp').checked;
    var lines = [
      'Hola Magnolio, quiero esta caja:',
      '• Kit: ' + k.name,
      '• Botella: ' + ($('#f-bottle').value.trim() || 'quiero recomendación'),
      '• Caja: ' + paintName(state.paint) + ' · Cinta: ' + ribbonName(state.ribbon),
      '• En la tapa: ' + (name ? '"' + name + '" en letras doradas' : (corp ? 'el logo de la empresa' : 'sin nombre')),
      '• Ocasión: ' + $('#f-occ').value,
      '• Ciudad: ' + ($('#f-city').value.trim() || 'Bogotá')
    ];
    var d = $('#f-date').value;
    if (d) { var p = d.split('-'); lines.push('• Para el: ' + p[2] + '/' + p[1] + '/' + p[0]); }
    if (corp) lines.push('• Es para empresa: ' + ($('#f-qty').value || '?') + ' cajas, con el logo en la tapa');
    var msg = $('#f-msg').value.trim();
    if (msg) lines.push('• Tarjeta: "' + msg + '"');
    lines.push('Código de mi caja: ' + $('#conf-code').textContent);
    return lines.join('\n');
  }
  function initConf() {
    buildKits();
    var f = $('#conf');
    var nameIn = $('#f-name');
    if (para) nameIn.value = para;
    nameIn.addEventListener('input', function () { confBox && confBox.name(nameIn.value.trim() || 'Para ti'); });
    $('#f-corp').addEventListener('change', function (e) {
      $('#f-qty-wrap').hidden = !e.target.checked;
      if (e.target.checked && !nameIn.value.trim()) confBox && confBox.name('Tu logo aquí');
      else confBox && confBox.name(nameIn.value.trim() || 'Para ti');
    });
    var openBtn = $('#conf-open');
    openBtn.addEventListener('click', function () {
      isOpen = openBtn.getAttribute('aria-pressed') !== 'true';
      openBtn.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
      openBtn.textContent = isOpen ? 'Cerrar la caja' : 'Ver por dentro';
      inside();
    });
    // touching the paint, the ribbon or the name closes it again, so the change is seen
    $$('[data-target="conf"] .sw').forEach(function (b) { b.addEventListener('click', function () { if (isOpen) openBtn.click(); }); });
    nameIn.addEventListener('focus', function () { if (isOpen) openBtn.click(); });
    var today = new Date();
    $('#f-date').min = today.toISOString().slice(0, 10);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
    });
  }

  /* ---------------------------------------------------------------- slips + tiles */
  function buildSlips() {
    var H = [36, 29, 40, 31, 37, 27], R = [0, -1.4, 0, 1.2, 0, -1.8];
    $('#slips').innerHTML = SLIPS.map(function (id, i) {
      var k = kitById(id);
      return '<article class="slip" style="--h:' + H[i] + 'svh;--rot:' + R[i] + 'deg;--dl:' + (i * 70) + 'ms">' +
        '<h3>' + esc(k.name) + ' by MAGNOLIO</h3><p class="dots" aria-hidden="true">· · · · · · · · · · · · · · · · · ·</p>' +
        '<ul>' + k.has.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" data-kit="' + k.id + '">Armar este kit</button></article>';
    }).join('');
    $('#slips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-kit]');
      if (!b) return;
      setKit(b.dataset.kit);
      $('#arma').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  }
  function buildTiles() {
    $('#tiles').innerHTML = TILES.map(function (t, i) {
      return '<figure class="tile rv" style="--dl:' + ((i % 4) * 70) + 'ms"><div class="tile-img"><img src="assets/img/tile-' + t[0] + '.webp" alt="' + esc(TILE_ALT[t[0]]) + '" width="720" height="900" loading="lazy"></div>' +
        '<figcaption class="strip"><span class="r1"><span>' + esc(t[1]) + '</span><span>' + esc(t[2]) + '</span><span>' + esc(t[3]) + '</span><span>' + esc(t[4]) + '</span></span>' +
        '<span class="r2"><span>' + esc(t[5]) + '</span><span>' + esc(t[6]) + '</span></span><span class="r3">' + esc(t[7]) + ' by MAGNOLIO</span></figcaption></figure>';
    }).join('');
  }

  /* ---------------------------------------------------------------- many into one (squares) */
  function buildMany() {
    var svg = $('#many'), NS = 'http://www.w3.org/2000/svg';
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var S = 13, out = [];
    // left third: scattered, two pale tones
    for (var i = 0; i < 48; i++) out.push({ x: 10 + rnd() * 360, y: 14 + rnd() * 236, c: i % 2 ? '#c9c5bd' : '#b7b2a8', r: (rnd() - .5) * 50 });
    // middle third: a ribbon three squares high
    for (var j = 0; j < 48; j++) out.push({ x: 420 + (j % 16) * 22, y: 108 + Math.floor(j / 16) * 20, c: '#1f3a5c', r: 0 });
    // right third: neat rows in the accent
    for (var k = 0; k < 48; k++) out.push({ x: 830 + (k % 8) * 44, y: 30 + Math.floor(k / 8) * 38, c: '#9b1f61', r: 0 });
    out.forEach(function (q) {
      var r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', q.x.toFixed(1)); r.setAttribute('y', q.y.toFixed(1));
      r.setAttribute('width', S); r.setAttribute('height', S);
      r.setAttribute('fill', q.c);
      if (q.r) r.setAttribute('transform', 'rotate(' + q.r.toFixed(1) + ' ' + (q.x + S / 2).toFixed(1) + ' ' + (q.y + S / 2).toFixed(1) + ')');
      svg.appendChild(r);
    });
  }

  /* ---------------------------------------------------------------- FAQ cards */
  function initCards() {
    var cards = $$('#cards .card');
    cards.forEach(function (c) {
      var b = $('button', c);
      b.addEventListener('click', function () {
        cards.forEach(function (o) {
          var on = o === c;
          o.classList.toggle('is-open', on);
          $('button', o).setAttribute('aria-expanded', on ? 'true' : 'false');
          $('.card-a', o).hidden = !on;
        });
      });
    });
  }

  /* ---------------------------------------------------------------- reveals + video */
  function initReveals() {
    $$('.h2, .arma-lead, .elige li, .lead, .como-head p, .corp-head p, .steps li, .corp-pics img, .conf-stage, .fichas-text, .card').forEach(function (e, i) {
      if (!e.classList.contains('rv')) e.classList.add('rv');
    });
    $$('.steps li').forEach(function (e, i) { e.style.setProperty('--dl', i * 90 + 'ms'); });
    $$('.elige li').forEach(function (e, i) { e.style.setProperty('--dl', i * 80 + 'ms'); });
    $$('.corp-pics img').forEach(function (e, i) { e.style.setProperty('--dl', i * 80 + 'ms'); });
    $$('.card').forEach(function (e, i) { e.style.setProperty('--dl', i * 60 + 'ms'); });
    if (reduce || !('IntersectionObserver' in window)) { $$('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (e) { io.observe(e); });
    var v = $('.corp-film video');
    if (v) {
      var vo = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { v.play().catch(function () {}); } else v.pause(); });
      }, { threshold: .2 });
      vo.observe(v);
    }
  }

  /* ---------------------------------------------------------------- the hero scene */
  function initHero() {
    var G = window.gsap, ST = window.ScrollTrigger;
    var title = $$('.hero-title .ln > span');
    if (!G || reduce) {
      $('.inside').style.opacity = 1;
      $('.inside').style.visibility = 'visible';
      return;
    }
    G.registerPlugin(ST);
    // masked headline: each line rises from behind its baseline
    G.fromTo(title, { yPercent: 105 }, { yPercent: 0, duration: .95, ease: 'expo.out', stagger: .11, delay: .15 });
    G.fromTo(['.hero-sub', '.hero-foot'], { opacity: .35, y: 18 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', delay: .45, stagger: .08 });
    G.fromTo('#hero-box', { '--lift': phone ? '14svh' : '18svh' }, { '--lift': '0svh', duration: 1.4, ease: 'expo.out', delay: .2 });

    var hb = $('#hero-box');
    var vars = { untie: 0, open: 0, tilt: -56, spin: phone ? 4 : 12, zoom: 1, lift: 0, shift: 0 };
    function apply() {
      hb.style.setProperty('--untie', vars.untie.toFixed(3));
      hb.style.setProperty('--open', vars.open.toFixed(3));
      hb.style.setProperty('--tilt', vars.tilt.toFixed(2) + 'deg');
      hb.style.setProperty('--spin', vars.spin.toFixed(2) + 'deg');
      hb.style.setProperty('--zoom', vars.zoom.toFixed(3));
      hb.style.setProperty('--lift', vars.lift.toFixed(2) + 'svh');
      hb.style.setProperty('--shift', vars.shift.toFixed(2) + 'vw');
    }
    var tl = G.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.hero', start: 'top+=1 top', end: phone ? '+=140%' : '+=170%', pin: '.hero-pin', scrub: .6, anticipatePin: 1 }
    });
    tl.fromTo('.hero-head', { yPercent: 0, autoAlpha: 1 }, { yPercent: -60, autoAlpha: 0, duration: .16, immediateRender: false }, 0)
      .fromTo('.hero-foot', { opacity: 1, y: 0 }, { opacity: 0, y: 30, duration: .12, immediateRender: false }, 0)
      .to(vars, { lift: phone ? 2 : 10, zoom: phone ? 1.0 : .98, duration: .3, onUpdate: apply }, 0)
      .to(vars, { untie: 1, duration: .24, onUpdate: apply }, .1)
      .to(vars, { open: 1, duration: .3, ease: 'power1.inOut', onUpdate: apply }, .32)
      .to(vars, { tilt: -78, spin: 0, zoom: phone ? .92 : .92, shift: phone ? 0 : -15, lift: phone ? -6 : 15, duration: .3, ease: 'power1.inOut', onUpdate: apply }, .56)
      .fromTo('.inside', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .16 }, .76)
      .to({}, { duration: .1 });
  }

  /* ---------------------------------------------------------------- many-into-one motion */
  function initMany() {
    var G = window.gsap;
    if (!G || reduce) return;
    var rects = $$('#many rect');
    G.from(rects, {
      x: function () { return (Math.random() - .5) * 260; },
      y: function () { return (Math.random() - .5) * 160; },
      opacity: .25, duration: 1.4, ease: 'expo.out', stagger: { each: .006, from: 'start' },
      scrollTrigger: { trigger: '#many', start: 'top 82%', once: true }
    });
    if (window.matchMedia('(min-width: 1101px)').matches) G.to('.slip', { y: function (i) { return (i % 2 ? -1 : 1) * 18; }, ease: 'none', scrollTrigger: { trigger: '.fichas', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* the hero box takes the height the stage really has (the projected box is ~0.9 of its width) */
  function fitHero() {
    var st = $('.hero-stage'), hb = $('#hero-box');
    if (!st || !hb) return;
    var w = Math.min(innerWidth * (phone ? 0.66 : innerWidth < 1100 ? 0.56 : 0.36), st.clientHeight * (phone ? 0.8 : 0.9), 560);
    hb.style.setProperty('--w', Math.max(180, Math.round(w)) + 'px');
  }
  fitHero();
  window.addEventListener('resize', fitHero);

  /* ---------------------------------------------------------------- boot */
  if (MB) buildSwatches();
  initConf();
  buildSlips();
  buildTiles();
  buildMany();
  initCards();
  initReveals();
  initHero();
  initMany();
  code();
})();
