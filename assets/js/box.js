/* Magnolio · the box in 3D.
   Every face is a texture rectified from Magnolio's own photographs (tools/box_textures.py).
   Paint and ribbon colours are applied on canvas by luminance, so the grain and the light of the
   real photograph stay. One shared colour cache serves every box on the page. */
(function () {
  'use strict';
  var BASE = 'assets/img/box/';
  var PAINTS = [
    { id: 'naval', name: 'Azul naval', hex: null, sw: '#22405f' },
    { id: 'vinotinto', name: 'Vinotinto', hex: '#5c1322', sw: '#5c1322' },
    { id: 'verde', name: 'Verde', hex: '#4a5b42', sw: '#4a5b42' },
    { id: 'naranja', name: 'Naranja', hex: '#e8672d', sw: '#e8672d' },
    { id: 'rojo', name: 'Rojo', hex: '#c2170f', sw: '#c2170f' },
    { id: 'amarillo', name: 'Amarillo', hex: '#efbd14', sw: '#efbd14' },
    { id: 'turquesa', name: 'Turquesa', hex: '#0f95ba', sw: '#0f95ba' },
    { id: 'gris', name: 'Gris perla', hex: '#c4c7c4', sw: '#b9bcb9' },
    { id: 'negro', name: 'Negro', hex: '#1f1e1f', sw: '#1f1e1f' }
  ];
  var RIBBONS = [
    { id: 'champana', name: 'Champaña', hex: null, sw: '#d3bd9f' },
    { id: 'dorada', name: 'Dorada', hex: '#d6a12c', sw: '#d6a12c' },
    { id: 'marfil', name: 'Marfil', hex: '#f1ebdf', sw: '#e5ddcc' },
    { id: 'azulrey', name: 'Azul rey', hex: '#1f4fc2', sw: '#1f4fc2' },
    { id: 'turquesa', name: 'Turquesa', hex: '#17a7c9', sw: '#17a7c9' },
    { id: 'roja', name: 'Roja', hex: '#c8151c', sw: '#c8151c' },
    { id: 'oliva', name: 'Verde oliva', hex: '#6d7347', sw: '#6d7347' },
    { id: 'naranja', name: 'Naranja', hex: '#ee6b1f', sw: '#ee6b1f' },
    { id: 'naval', name: 'Azul naval', hex: '#1d3157', sw: '#1d3157' },
    { id: 'negra', name: 'Negra', hex: '#1c1c1e', sw: '#1c1c1e' }
  ];

  // texture name -> has mask
  var TEX = { 'lid-top': 1, 'tray': 1, 'lid-inner': 1, 'front-lid': 1, 'front-base': 1, 'side-lid': 0, 'side-base': 0 };
  var MAXW = window.matchMedia('(max-width: 767px)').matches ? 760 : 1100;
  var src = {};        // name -> {w,h,data,mask}
  var cache = {};      // name|colour -> ImageData
  var ribbonSrc = null, ribbonCache = {};
  var refL = 60;       // luminance of the lit lid paint, the reference for every face
  var ready = null;

  function loadImg(url) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () { res(im); };
      im.onerror = rej;
      im.src = url;
    });
  }
  function toData(im, w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, w, h);
    return x.getImageData(0, 0, w, h);
  }
  function hexRGB(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function load() {
    if (ready) return ready;
    var names = Object.keys(TEX);
    var jobs = [];
    names.forEach(function (n) {
      jobs.push(loadImg(BASE + n + '.jpg').then(function (im) {
        var s = Math.min(1, MAXW / im.naturalWidth);
        var w = Math.round(im.naturalWidth * s), h = Math.max(2, Math.round(im.naturalHeight * s));
        src[n] = { w: w, h: h, data: toData(im, w, h) };
        if (TEX[n]) {
          return loadImg(BASE + n + '-m.png').then(function (m) { src[n].mask = toData(m, w, h); });
        }
      }));
    });
    jobs.push(loadImg(BASE + 'ribbon.png').then(function (im) {
      var s = Math.min(1, MAXW / im.naturalWidth);
      var w = Math.round(im.naturalWidth * s), h = Math.round(im.naturalHeight * s);
      ribbonSrc = { w: w, h: h, data: toData(im, w, h) };
    }));
    ready = Promise.all(jobs).then(function () {
      // reference luminance: the lid top, away from the edges
      var t = src['lid-top'], d = t.data.data, sum = 0, n = 0;
      for (var y = Math.round(t.h * 0.1); y < t.h * 0.9; y += 4) {
        for (var x = Math.round(t.w * 0.1); x < t.w * 0.9; x += 4) {
          var i = (y * t.w + x) * 4;
          sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++;
        }
      }
      refL = sum / n;
    });
    return ready;
  }

  function recolour(name, hex) {
    var key = name + '|' + (hex || 'orig');
    if (cache[key]) return cache[key];
    var s = src[name];
    var out = new ImageData(new Uint8ClampedArray(s.data.data), s.w, s.h);
    if (hex) {
      var t = hexRGB(hex), o = out.data, m = s.mask ? s.mask.data : null;
      for (var i = 0; i < o.length; i += 4) {
        var a = m ? m[i] / 255 : 1;
        if (a <= 0) continue;
        var L = 0.299 * o[i] + 0.587 * o[i + 1] + 0.114 * o[i + 2];
        var r = L / refL;
        for (var c = 0; c < 3; c++) {
          var v = r <= 1 ? t[c] * r : t[c] + (255 - t[c]) * Math.min(1, (r - 1) * 0.55);
          o[i + c] = o[i + c] * (1 - a) + v * a;
        }
      }
    }
    cache[key] = out;
    return out;
  }

  // ribbon split into three pieces: left band, bow (with the tails and the knot), right band
  var BAND = [0.385, 0.565];     // band rows as fractions of the lid depth
  function piece(x, y, w, h, which) {
    var inBand = y > h * BAND[0] && y < h * BAND[1];
    if (which === 'l') return inBand && x < w * 0.25;
    if (which === 'r') return inBand && x > w * 0.79;
    return !(inBand && (x < w * 0.25 || x > w * 0.79));
  }
  function ribbonData(hex, which) {
    var key = (hex || 'orig') + which;
    if (ribbonCache[key]) return ribbonCache[key];
    var s = ribbonSrc, out = new ImageData(new Uint8ClampedArray(s.data.data), s.w, s.h), o = out.data;
    var t = hex ? hexRGB(hex) : null, ref = 0;
    if (t) {
      // mean luminance of the satin (opaque pixels)
      var sum = 0, n = 0;
      for (var j = 0; j < o.length; j += 16) if (o[j + 3] > 200) { sum += 0.299 * o[j] + 0.587 * o[j + 1] + 0.114 * o[j + 2]; n++; }
      ref = sum / Math.max(1, n);
    }
    for (var y = 0; y < s.h; y++) {
      for (var x = 0; x < s.w; x++) {
        var i = (y * s.w + x) * 4;
        if (o[i + 3] === 0) continue;
        if (!piece(x, y, s.w, s.h, which)) { o[i + 3] = 0; continue; }
        if (t) {
          var L = 0.299 * o[i] + 0.587 * o[i + 1] + 0.114 * o[i + 2], r = L / ref;
          for (var c = 0; c < 3; c++) {
            o[i + c] = r <= 1 ? t[c] * Math.pow(r, 1.25) : t[c] + (255 - t[c]) * Math.min(1, (r - 1) * 1.6);
          }
        }
      }
    }
    ribbonCache[key] = out;
    return out;
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }

  /* Build one box inside `host`. Returns an API: paint(id), ribbon(id), name(text), set(vars) */
  function Box(host, opts) {
    opts = opts || {};
    var self = this;
    this.host = host;
    host.classList.add('mbox');
    var cam = el('div', 'mbox-cam', host);
    var obj = el('div', 'mbox-obj', cam);
    var base = el('div', 'mbox-base', obj);
    var lid = el('div', 'mbox-lid', obj);
    this.canvases = [];
    function face(group, cls, tex) {
      var f = el('div', 'mbox-f ' + cls, group);
      if (tex) {
        var c = el('canvas', '', f);
        c.setAttribute('aria-hidden', 'true');
        self.canvases.push({ c: c, tex: tex });
      }
      return f;
    }
    var shadow = el('img', 'mbox-shadow', base);   // taste-skill-ignore: a picture of the contact shadow, part of the 3D object
    shadow.src = 'assets/img/box-shadow.png';
    shadow.alt = '';
    face(base, 'f-top', 'tray');
    face(base, 'f-front', 'front-base');
    face(base, 'f-back', 'side-base');
    face(base, 'f-left', 'side-base');
    face(base, 'f-right', 'side-base');
    var top = face(lid, 'f-top', 'lid-top');
    face(lid, 'f-bottom', 'lid-inner');
    face(lid, 'f-front', 'front-lid');
    face(lid, 'f-back', 'side-lid');
    face(lid, 'f-left', 'side-lid');
    face(lid, 'f-right', 'side-lid');
    // ribbon pieces + seal + name on the lid top
    this.rib = {};
    var bow = null;
    ['l', 'r', 'b'].forEach(function (k) {
      var parent = top;
      if (k === 'b') { bow = el('div', 'mbox-bow', top); parent = bow; }
      var c = el('canvas', 'mbox-rib rib-' + k, parent);
      c.setAttribute('aria-hidden', 'true');
      self.rib[k] = c;
    });
    var seal = el('span', 'mbox-seal', bow);
    seal.setAttribute('aria-hidden', 'true');
    var simg = el('img', '', seal);
    simg.src = 'assets/img/stain-white.png';
    simg.alt = '';
    this.nameEl = el('canvas', 'mbox-name', top);
    this.nameEl.setAttribute('aria-hidden', 'true');
    this.state = { paint: 'naval', ribbon: 'champana', name: opts.name || '' };
    this.name(this.state.name);
    this.ready = load().then(function () {
      self.paint(self.state.paint, true);
      self.ribbon(self.state.ribbon, true);
      host.classList.add('is-ready');
    });
  }
  Box.prototype.paint = function (id, force) {
    var p = PAINTS.filter(function (x) { return x.id === id; })[0] || PAINTS[0];
    if (!force && p.id === this.state.paint && this._painted) return;
    this.state.paint = p.id;
    if (!src['lid-top']) return;
    this.canvases.forEach(function (o) {
      var d = recolour(o.tex, p.hex);
      if (o.c.width !== d.width) { o.c.width = d.width; o.c.height = d.height; }
      o.c.getContext('2d').putImageData(d, 0, 0);
    });
    this._painted = true;
    this.host.setAttribute('data-paint', p.id);
  };
  Box.prototype.ribbon = function (id) {
    var r = RIBBONS.filter(function (x) { return x.id === id; })[0] || RIBBONS[0];
    this.state.ribbon = r.id;
    if (!ribbonSrc) return;
    var self = this;
    ['l', 'b', 'r'].forEach(function (k) {
      var d = ribbonData(r.hex, k), c = self.rib[k];
      if (c.width !== d.width) { c.width = d.width; c.height = d.height; }
      c.getContext('2d').putImageData(d, 0, 0);
    });
    this.host.setAttribute('data-ribbon', r.id);
  };
  /* the name is painted, like the foil on their lids: Satisfy, bottom right, flat gold */
  Box.prototype.name = function (t) {
    this.state.name = t;
    var c = this.nameEl;
    function draw() {
      var W = 1100, H = 220;
      if (c.width !== W) { c.width = W; c.height = H; }
      var x = c.getContext('2d');
      x.clearRect(0, 0, W, H);
      if (!t) return;
      var px = 66;
      x.font = px + 'px Satisfy';
      var tw = x.measureText(t).width, maxW = W * 0.78;
      if (tw > maxW) { px = px * maxW / tw; x.font = px + 'px Satisfy'; }
      x.textAlign = 'right';
      x.textBaseline = 'middle';
      x.fillStyle = '#e2b453';
      x.fillText(t, W * 0.925, H * 0.5);
      // a thin lighter top edge, the way hot foil catches the light
      x.save();
      x.globalCompositeOperation = 'source-atop';
      x.fillStyle = 'rgba(255, 233, 170, .45)';
      x.fillRect(0, 0, W, H * 0.5 - px * 0.18);
      x.restore();
    }
    if (document.fonts && document.fonts.load) document.fonts.load('66px Satisfy').then(draw, draw);
    else draw();
  };
  Box.prototype.set = function (vars) {
    for (var k in vars) this.host.style.setProperty('--' + k, vars[k]);
  };

  window.MagnolioBox = { Box: Box, PAINTS: PAINTS, RIBBONS: RIBBONS, load: load };
})();
