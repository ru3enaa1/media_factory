// Lo común de las plantillas (script clásico: las plantillas se abren como file://).
// Lee window.DATOS (lo pone armar.mjs), carga la marca del caso y ofrece ayudas.
// La plantilla llama a Base.listo(promesa) cuando terminó de armar la página.
(function () {
  const D = window.DATOS || {};
  window.D = D;

  // La marca del caso: colores, letras y logotipo.
  let marcaCargada = Promise.resolve();
  if (D.marca) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = D.marca;
    marcaCargada = new Promise((r) => { l.onload = r; l.onerror = r; });
    document.head.appendChild(l);
  }
  document.documentElement.style.setProperty('--ancho', (D.ancho || 1080) + 'px');
  document.documentElement.style.setProperty('--alto', (D.alto || 1920) + 'px');

  /** h('div', { class: 'x', style: '…' }, hijos…) */
  function h(tag, attrs, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'html') e.innerHTML = v;
      else e.setAttribute(k, v);
    }
    for (const x of hijos.flat()) {
      if (x === null || x === undefined || x === false) continue;
      e.append(x instanceof Node ? x : document.createTextNode(String(x)));
    }
    return e;
  }

  /** Texto con *partes en acento*: «Fiar no es el problema. *No anotarlo, sí.*» */
  function acentos(texto) {
    return String(texto).split(/(\*[^*]+\*)/).filter(Boolean).map((p) =>
      p.startsWith('*') ? h('span', { class: 'acento' }, p.slice(1, -1)) : document.createTextNode(p));
  }

  /** Saltos de línea con «\n» y acentos con *…*. */
  function lineas(texto) {
    return String(texto).split('\n').flatMap((l, i) => (i ? [h('br'), ...acentos(l)] : acentos(l)));
  }

  function esperarImagenes() {
    return Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => 0) : new Promise((r) => { i.onload = () => i.decode().then(r, r); i.onerror = r; }))));
  }

  /** Las letras del logotipo, de la marca del caso (--logotipo-texto). */
  function letrasDelLogotipo() {
    return getComputedStyle(document.documentElement).getPropertyValue('--logotipo-texto').trim().replace(/^["']|["']$/g, '');
  }

  /** El logotipo de la marca: logotipo({ style: '…' }). La plantilla no escribe sus letras:
      salen de la marca del caso en cuanto carga su hoja. */
  function logotipo(attrs) {
    const e = h('span', Object.assign({}, attrs, { class: ['logotipo', attrs && attrs.class].filter(Boolean).join(' ') }));
    marcaCargada.then(() => { e.textContent = letrasDelLogotipo(); });
    return e;
  }

  // Una letra que no carga no detiene esto: armar.mjs la encuentra en error y para la pieza.
  let avisar;
  window.LISTO = new Promise((r) => { avisar = r; });
  function listo(extra) {
    Promise.resolve(extra)
      .then(() => marcaCargada)
      .then(() => document.fonts.ready)
      .then(() => Promise.all(['600 40px Titulo', '400 30px Texto', '500 30px Texto', '400 30px Datos', '500 30px Datos', '400 40px Mano']
        .map((f) => document.fonts.load(f).catch(() => 0))))
      .then(esperarImagenes)
      .then(() => avisar(true));
  }

  /** El campo de la serie: «claro», «oscuro»… (la marca del caso define .campo-<nombre>). */
  function campo(nombre, firma = true) {
    if (!nombre) return;
    document.body.classList.add('con-campo', `campo-${nombre}`);
    if (firma) document.body.classList.add('con-firma');
  }

  window.Base = { D, h, acentos, lineas, listo, campo, logotipo, letrasDelLogotipo };
})();
