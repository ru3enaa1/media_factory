// El lienzo entero (.claude/skills/art/movimiento.md, secciones 2 y 4): la grabación real
// del producto llena el video de borde a borde y una cámara viaja sobre ella. Lo usan
// lienzo.html y accion.html. Script clásico: depende de base.js (window.Base).
//
// Las capas, de atrás hacia adelante:
//   campo     el fondo de la app, de borde a borde
//   puntos    la figura de la piel, grande y cortada por los bordes, que se desplaza
//             despacio. Se ve por donde la app tiene su fondo, si la grabación lleva «llave»
//   planos    la grabación; encima de cada una, una franja del color de su borde de
//             arriba (la app sigue hacia afuera) con su propia figura
//   toques    el círculo suave de cada toque, sin dedo
//   textos    en la letra de títulos, alineados al margen del contenido
//   cierre    cierre.js: la frase que remata y el logotipo que se arma
//
// Ningún panel con esquinas ni sombra: la pantalla es el lienzo.
(function () {
  const { h, lineas } = Base;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const prog = (t, a, b) => (b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a)));
  const llega = (p) => 1 - Math.pow(1 - p, 3);                 // lo que llega frena
  const sale = (p) => p * p * p;                                // lo que sale acelera
  const viaja = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2); // cámara

  function cargar(src) {
    return new Promise((ok, mal) => {
      const i = new Image();
      i.onload = () => i.decode().then(() => ok(i), () => ok(i));
      i.onerror = () => mal(new Error('No cargó ' + src));
      i.src = src;
    });
  }

  function colorEn(img, x, y) {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    const k = c.getContext('2d');
    k.drawImage(img, Math.round(x), Math.round(y), 1, 1, 0, 0, 1, 1);
    return [...k.getImageData(0, 0, 1, 1).data.slice(0, 3)];
  }
  const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  const rgb = (s) => (Array.isArray(s) ? s : [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)));

  /** La grabación con su fondo vuelto transparente: así la figura pasa por detrás. */
  function llavear(img, color, tol = 7) {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const k = c.getContext('2d');
    k.drawImage(img, 0, 0);
    const d = k.getImageData(0, 0, c.width, c.height);
    const p = d.data;
    const [r0, g0, b0] = color;
    const t1 = tol * 3;
    for (let i = 0; i < p.length; i += 4) {
      const dr = p[i] - r0, dg = p[i + 1] - g0, db = p[i + 2] - b0;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist < tol) p[i + 3] = 0;
      else if (dist < t1) p[i + 3] = Math.round(255 * (dist - tol) / (t1 - tol));
    }
    k.putImageData(d, 0, 0);
    return c;
  }

  /** Cámara: lista de llaves { en, x, y, z, ax, ay }. (x, y) es el punto de la foto que cae
   *  en (ax, ay) del lienzo; z = 1 es la foto al ancho del lienzo. Entre llaves, acelera y
   *  frena; la cámara llega y se queda. */
  function camara(llaves, t) {
    const L = llaves;
    if (t <= L[0].en) return L[0];
    for (let i = 1; i < L.length; i++) {
      if (t <= L[i].en) {
        const a = L[i - 1], b = L[i];
        const p = viaja(prog(t, a.en, b.en));
        const m = (k, d) => (a[k] ?? d) + ((b[k] ?? d) - (a[k] ?? d)) * p;
        return { x: m('x', 0), y: m('y', 0), ax: m('ax', 540), ay: m('ay', 960), z: Math.exp(Math.log(a.z || 1) + (Math.log(b.z || 1) - Math.log(a.z || 1)) * p) };
      }
    }
    return L[L.length - 1];
  }

  async function crear(D, raiz, W, H) {
    const cache = new Map();
    const foto = (src) => {
      if (!cache.has(src)) cache.set(src, cargar(src));
      return cache.get(src);
    };
    const planosD = D.planos || [];
    const primeras = await Promise.all(planosD.map((p) => foto(p.fotos[0].foto)));
    const FA = D.foto_ancho || primeras[0].naturalWidth;
    const base = W / FA;

    // El fondo de la app: se toma de la grabación si el caso no lo da.
    const muestra = D.muestra_fondo || { x: 8, y: Math.round(primeras[0].naturalHeight * 0.6) };
    const fondo = D.fondo ? rgb(D.fondo) : colorEn(primeras[0], muestra.x, muestra.y);
    const campo = raiz.appendChild(h('div', { class: 'lz-campo' }));
    campo.style.background = hex(fondo);

    let puntos = null;
    if (D.puntos) {
      const P = D.puntos;
      puntos = campo.appendChild(h('img', { class: 'lz-puntos', src: P.src }));
      Object.assign(puntos.style, { width: P.ancho + 'px', opacity: P.opacidad ?? 0.5 });
    }

    const planos = [];
    for (const p of planosD) {
      const fuera = raiz.appendChild(h('div', { class: 'lz-plano' }));
      const dentro = fuera.appendChild(h('div', { class: 'lz-camara' }));
      const capas = [];
      let alto = 0;
      for (const f of p.fotos) {
        const img = await foto(f.foto);
        alto = img.naturalHeight;
        const el = D.llave ? llavear(img, D.llave.color ? rgb(D.llave.color) : fondo, D.llave.tol) : img.cloneNode();
        el.classList.add('lz-foto');
        dentro.append(el);
        capas.push({ ...f, el });
      }
      // La app sigue hacia afuera: arriba, el color de su borde de arriba; abajo, el de abajo.
      const img0 = await foto(p.fotos[0].foto);
      Object.assign(dentro.style, { width: img0.naturalWidth + 'px', height: alto + 'px' });
      const arriba = p.color_arriba ? rgb(p.color_arriba) : colorEn(img0, 8, 6);
      const abajo = p.color_abajo ? rgb(p.color_abajo) : colorEn(img0, 8, img0.naturalHeight - 4);
      const sobre = dentro.appendChild(h('div', { class: 'lz-sobre' }));
      sobre.style.background = hex(arriba);
      const bajo = dentro.appendChild(h('div', { class: 'lz-bajo' }));
      bajo.style.background = hex(abajo);
      bajo.style.top = alto + 'px';
      let figura = null;
      const F = p.figura === undefined ? D.figura : p.figura;
      if (F) {
        figura = sobre.appendChild(h('img', { class: 'lz-figura', src: F.src }));
        Object.assign(figura.style, { width: F.ancho + 'px', left: (F.x || 0) + 'px', bottom: (F.y || 0) + 'px', opacity: F.opacidad ?? 1 });
      }
      // La raya doble que separa el mensaje de la app, en el borde de arriba de la
      // grabación: una gruesa y una fina, de borde a borde, como el filete de un periódico
      // o las pestañas de un buscador.
      let raya = null;
      if (D.raya) {
        const R = D.raya;
        raya = fuera.appendChild(h('div', { class: 'lz-raya' }, h('i', { class: 'fina' }), h('i', { class: 'gruesa' })));
        const css = { '--raya-color': R.color, '--raya-fina': R.fina && R.fina + 'px', '--raya-grosor': R.grosor && R.grosor + 'px', '--raya-hueco': R.hueco !== undefined && R.hueco + 'px', '--raya-x': R.x !== undefined && R.x + 'px', '--raya-ancho': R.ancho && R.ancho + 'px', '--raya-opacidad': R.opacidad_fina };
        for (const [k, v] of Object.entries(css)) if (v !== undefined && v !== false) raya.style.setProperty(k, v);
      }
      const toques = (p.toques || []).map((tq) => ({ ...tq, el: raiz.appendChild(h('div', { class: 'lz-toque' })) }));
      planos.push({ ...p, fuera, dentro, capas, alto, figura, F, toques, arriba, raya });
    }

    // El color de lo que se toca: el que diga el plano, o el de lo tocado en la foto
    // anterior. Se mide en su extremo izquierdo y no en el centro: en un botón, el centro
    // suele caer sobre la letra.
    for (let i = 1; i < planos.length; i++) {
      const e = planos[i].entra;
      if (e?.tipo !== 'toque') continue;
      const antes = planos[i - 1].capas.at(-1);
      const img = await foto(antes.foto);
      const r = e.rect;
      planos[i].colorToque = e.color || hex(colorEn(img, r.x + Math.min(r.w, r.h) / 2, r.y + r.h / 2));
    }

    const velo = raiz.appendChild(h('div', { class: 'lz-velo' }));

    /** Dónde cae en el lienzo un punto de la foto, con la cámara del plano en t. */
    // El margen del contenido de la app (px de la foto): el acercamiento nunca lo pasa, así
    // ninguna letra queda cortada contra el borde.
    const m = D.margen || 0;
    const zMax = m ? FA / (FA - 2 * m) : Infinity;
    function transformar(p, t) {
      const c = camara(p.camara, t);
      const s = base * Math.min(c.z || 1, zMax);
      let tx = (c.ax ?? 540) - c.x * s;
      const ty = (c.ay ?? 960) - c.y * s;
      // La grabación siempre cubre el ancho: nunca se ve un borde a los lados. Y con margen,
      // el contenido entra completo.
      let lo = W - FA * s, hi = 0;
      if (m) { lo = Math.max(lo, -m * s); hi = Math.min(hi, W - (FA - m) * s); }
      tx = Math.min(hi, Math.max(lo, tx));
      return { s, tx, ty };
    }

    function pintar(t) {
      if (puntos) {
        const P = D.puntos;
        const d = P.deriva || [0, 0];
        puntos.style.transform = `translate(${(P.x || 0) + d[0] * t}px, ${(P.y || 0) + d[1] * t}px)`;
      }
      velo.style.opacity = 0;
      for (let i = 0; i < planos.length; i++) {
        const p = planos[i];
        const ant = planos[i - 1];
        const e = p.entra || { tipo: 'corte' };
        const durE = e.dur ?? (e.tipo === 'barrido' ? 0.28 : e.tipo === 'toque' ? 0.5 : 0);
        // ¿Se ve? Desde su entrada (los toques entran antes de su «desde») hasta que el
        // siguiente terminó de entrar.
        const sig = planos[i + 1];
        const eS = sig?.entra || { tipo: 'corte' };
        const finVisible = sig ? (eS.tipo === 'barrido' ? sig.desde + (eS.dur ?? 0.28) : sig.desde) : p.hasta;
        const visible = t >= (e.tipo === 'barrido' ? p.desde : p.desde) && t < finVisible;
        p.fuera.style.display = visible ? 'block' : 'none';
        for (const tq of p.toques) tq.el.style.opacity = 0;
        if (!visible) continue;

        const { s, tx, ty } = transformar(p, t);
        p.dentro.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
        if (p.raya) p.raya.style.transform = `translateY(${ty}px)`;
        if (p.figura) {
          const d = p.F.deriva || 0;
          p.figura.style.transform = `translateX(${d * t}px)`;
        }
        // La app se actualiza en su lugar: un fundido muy corto entre fotos.
        // Con la llave, cada foto deja ver la de abajo: la anterior se apaga cuando la
        // siguiente terminó de entrar.
        const entra = (k) => (k === 0 ? 1 : prog(t, p.capas[k].en, p.capas[k].en + 0.12));
        for (let k = 0; k < p.capas.length; k++) {
          const tapa = k + 1 < p.capas.length ? entra(k + 1) : 0;
          p.capas[k].el.style.opacity = entra(k) * (1 - tapa);
        }
        // Los toques: crecen y se apagan, donde se tocó.
        for (const tq of p.toques) {
          const q = prog(t, tq.en, tq.en + 0.45);
          if (q <= 0 || q >= 1) continue;
          tq.el.style.opacity = 0.95 * (1 - sale(q));
          tq.el.style.left = tx + tq.x * s + 'px';
          tq.el.style.top = ty + tq.y * s + 'px';
          tq.el.style.transform = `scale(${0.45 + 0.65 * llega(q)})`;
        }

        // Entradas.
        let dy = 0, blur = 0, escala = 1;
        if (e.tipo === 'barrido') {
          const q = prog(t, p.desde, p.desde + durE);
          dy = (1 - llega(q)) * H * 0.55 * (e.dir === 'abajo' ? -1 : 1);
          blur = (1 - llega(q)) * 26;
        } else if (e.tipo === 'toque') {
          const q = prog(t, p.desde, p.desde + 0.3);
          escala = 1.035 - 0.035 * llega(q);
        }
        // Salidas: el barrido del siguiente se lleva a este, más rápido de lo que llega.
        if (sig && eS.tipo === 'barrido' && t >= sig.desde) {
          const q = prog(t, sig.desde, sig.desde + (eS.dur ?? 0.28) * 0.6);
          dy = -sale(q) * H * 0.55 * (eS.dir === 'abajo' ? -1 : 1);
          blur = sale(q) * 26;
        }
        p.fuera.style.transform = `translateY(${dy}px) scale(${escala})`;
        p.fuera.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';

        // A través de lo que se toca: el elemento tocado crece hasta llenar el lienzo y de
        // ahí sale el plano siguiente.
        if (sig && eS.tipo === 'toque' && t >= sig.desde - (eS.dur ?? 0.5) && t < sig.desde + 0.3) {
          const r = eS.rect;
          const crece = viaja(prog(t, sig.desde - (eS.dur ?? 0.5), sig.desde));
          const x0 = tx + r.x * s, y0 = ty + r.y * s, w0 = r.w * s, h0 = r.h * s;
          const L = x0 * (1 - crece), T = y0 * (1 - crece);
          const R = (x0 + w0) + (W - x0 - w0) * crece, B = (y0 + h0) + (H - y0 - h0) * crece;
          Object.assign(velo.style, {
            left: L + 'px', top: T + 'px', width: R - L + 'px', height: B - T + 'px',
            borderRadius: (eS.radio ?? 40) * s * (1 - crece) + 'px',
            background: sig.colorToque,
            opacity: t < sig.desde ? 1 : 1 - sale(prog(t, sig.desde, sig.desde + 0.3))
          });
        }
      }
    }

    return { pintar, planos, fondo: hex(fondo), transformar };
  }

  /** Los textos: { texto, desde, hasta, y, x, tam, color, entra: sube | palabras | barre,
   *  icono }. Cada uno entra distinto; un título que llegó se queda quieto. */
  const ICONOS = {
    'sin-red': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M2 8.8a15 15 0 0 1 20 0"/><path d="M5 12.6a10 10 0 0 1 14 0"/><path d="M8.5 16.4a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1.1" fill="currentColor" stroke="none"/><path d="M3 3l18 18"/></svg>'
  };
  function textos(lista, raiz) {
    const items = (lista || []).map((l) => {
      const el = raiz.appendChild(h('div', { class: 'lz-texto' }));
      if (l.serie) el.append(h('div', { class: 'lz-serie' }, l.serie));
      const cuerpo = el.appendChild(h('div', { class: 'lz-cuerpo' }));
      if (l.icono) cuerpo.append(h('div', { class: 'lz-icono', html: ICONOS[l.icono] || '' }));
      const frase = cuerpo.appendChild(h('div', { class: 'lz-frase' }));
      // Palabra por palabra, para poder escalonarlas.
      const palabras = [];
      String(l.texto).split('\n').forEach((renglon, ri) => {
        if (ri) frase.append(h('br'));
        renglon.split(/(\*[^*]+\*)/).filter(Boolean).forEach((trozo) => {
          const ac = trozo.startsWith('*');
          const limpio = ac ? trozo.slice(1, -1) : trozo;
          limpio.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frase.append(document.createTextNode(' ')); return; }
            const sp = h('span', { class: 'lz-p' + (ac ? ' acento' : '') }, w);
            frase.append(sp);
            palabras.push(sp);
          });
        });
      });
      Object.assign(el.style, { left: (l.x ?? 72) + 'px', top: l.y + 'px', right: (l.derecha ?? 150) + 'px' });
      if (l.tam) frase.style.fontSize = l.tam + 'px';
      if (l.color) el.style.color = l.color;
      if (l.acento) el.style.setProperty('--lz-acento', l.acento);
      return { ...l, el, palabras };
    });
    return function (t) {
      for (const l of items) {
        const fin = l.hasta ?? Infinity;
        const sal = 1 - sale(prog(t, fin - 0.22, fin));
        const visible = t >= l.desde && t < fin;
        l.el.style.opacity = visible ? sal : 0;
        if (!visible) continue;
        const tipo = l.entra || 'sube';
        if (tipo === 'palabras') {
          l.palabras.forEach((w, i) => {
            const q = llega(prog(t, l.desde + i * 0.09, l.desde + i * 0.09 + 0.32));
            w.style.opacity = q;
            w.style.transform = `translateY(${(1 - q) * 22}px)`;
          });
          l.el.style.clipPath = 'none';
        } else if (tipo === 'barre') {
          const q = llega(prog(t, l.desde, l.desde + 0.5));
          l.el.style.clipPath = `inset(-20px ${(1 - q) * 100}% -20px -20px)`;
          l.palabras.forEach((w) => { w.style.opacity = 1; w.style.transform = 'none'; });
        } else if (tipo === 'corte') {
          l.palabras.forEach((w) => { w.style.opacity = 1; w.style.transform = 'none'; });
        } else {
          const q = llega(prog(t, l.desde, l.desde + 0.45));
          l.el.style.transform = `translateY(${(1 - q) * 30}px)`;
          l.el.style.opacity = Math.min(q, sal);
          l.palabras.forEach((w) => { w.style.opacity = 1; w.style.transform = 'none'; });
        }
      }
    };
  }

  /** El cierre vive en cierre.js (la frase que remata y el logotipo que se arma). */
  const cierre = (c, raiz, W, H) => window.Cierre.crear(c, raiz, W, H);

  window.Lienzo = { crear, textos, cierre, camara, cargar, llavear, colorEn, hex, rgb, prog, clamp, llega, sale, viaja };
})();
