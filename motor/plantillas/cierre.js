// El cierre de los videos (.claude/skills/art/movimiento.md, sección 6). Script clásico:
// depende de base.js (window.Base). Lo usan lienzo.html, accion.html, dentro.html,
// cuentas.html, cielo.html y chat.html.
//
// Dos tiempos, unos 4 segundos (hasta 4,6 con una frase de ocho palabras):
//   1. La frase que cierra la historia entra palabra por palabra; la parte entre
//      *asteriscos* va en el acento. Es el remate del video, no una orden.
//   2. La frase se va y el logotipo se arma: su primer trazo entra girado y gira hasta su
//      lugar, y las letras salen de detrás. Debajo, el lema.
// Ninguna tarjeta de «haz esto»: la acción va en la historia o en la descripción. Si un
// caso la quiere de todos modos, «accion» la pone pequeña y al final.
//
// DATOS (cierre):
//   desde      segundo en que empieza
//   linea      la frase, con \n y *acento*
//   lema       el lema de la marca (opcional)
//   sobre      tinta (por defecto) | claro | escena | luz: el color de la marca inunda
//              el lienzo desde «origen», o la frase y el logotipo van sobre el último
//              plano con una sombra que baja desde arriba (escena, para un plano oscuro) o
//              con una claridad que baja desde arriba (luz, para un plano claro, como un
//              cielo)
//   colores    { fondo, texto, acento, logo, lema }: overrides any of the colors above, so the
//              closing can stay on the piece's own field instead of the brand's dark one
//   velo       false removes the shade over the last shot (escena, luz) when its field is
//              already plain enough to read on
//   origen     { x, y } de donde sale la inundación
//   y          el centro de la frase (px); por defecto, el centro de la zona segura
//   logotipo   el texto del logotipo; si falta, la variable --logotipo-texto de la marca
//   accion     texto pequeño al final (opcional, no recomendado)
//   giro       grados en que entra el primer trazo del logotipo (por defecto 90)
(function () {
  const { h } = Base;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const prog = (t, a, b) => (b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a)));
  const llega = (p) => 1 - Math.pow(1 - p, 3);
  const viaja = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

  /** «Uno *dos tres*\ncuatro» → renglones de palabras, cada una con su acento. */
  function palabras(texto) {
    let acento = false;
    return String(texto || '').split('\n').map((renglon) => {
      const out = [];
      for (const trozo of renglon.split(/(\*)/)) {
        if (trozo === '*') { acento = !acento; continue; }
        for (const p of trozo.split(/\s+/).filter(Boolean)) out.push({ p, acento });
      }
      return out;
    });
  }

  /** Que el texto quepa en «ancho» sin partir los renglones del guion: la letra baja hasta
   *  un 80 % de su tamaño; si ni así cabe, el renglón se parte, parejo (.parte). */
  function caber(el, ancho) {
    el.style.fontSize = '';
    el.classList.remove('parte');
    const ancho0 = el.style.width;
    el.style.width = 'max-content';
    const natural = el.getBoundingClientRect().width;
    el.style.width = ancho0;
    if (!natural || natural <= ancho) return;
    const base = parseFloat(getComputedStyle(el).fontSize);
    const f = (ancho / natural) * 0.995;
    el.style.fontSize = `${(base * Math.max(f, 0.8)).toFixed(2)}px`;
    if (f < 0.8) el.classList.add('parte');
  }

  const COLORES = {
    tinta: { fondo: 'var(--tinta)', texto: '#FAF7F0', acento: 'var(--marca-clara)', logo: 'var(--marca-clara)', lema: 'var(--lema, #FAF7F0)' },
    claro: { fondo: '#FAF7F0', texto: 'var(--tinta)', acento: 'var(--marca)', logo: 'var(--marca)', lema: 'var(--tinta-2, var(--tinta))' },
    escena: { fondo: 'transparent', texto: '#FAF7F0', acento: 'var(--marca-clara)', logo: 'var(--marca-clara)', lema: '#FAF7F0' },
    luz: { fondo: 'transparent', texto: 'var(--tinta)', acento: 'var(--marca)', logo: 'var(--marca)', lema: 'var(--tinta-2, var(--tinta))' },
  };

  function crear(c, raiz, W, H) {
    if (!c || c.desde === undefined) return () => {};
    const sobre = COLORES[c.sobre] ? c.sobre : 'tinta';
    const col = { ...COLORES[sobre], ...c.colores };
    // Las letras salen de la marca del caso; su hoja puede cargar después: se leen al pintar.
    const leer = () => c.logotipo || getComputedStyle(document.documentElement).getPropertyValue('--logotipo-texto').trim().replace(/^["']|["']$/g, '');
    const texto = leer();

    const renglones = palabras(c.linea);
    const spans = [];
    const linea = h('div', { class: 'cz-linea' });
    renglones.forEach((r, i) => {
      if (i) linea.append(h('br'));
      r.forEach((w, k) => {
        const p = h('span', { class: 'cz-p' + (w.acento ? ' acento' : '') }, w.p);
        spans.push(p);
        linea.append(p);
        if (k < r.length - 1) linea.append(' ');
      });
    });
    // Las letras salen de detrás del primer trazo: su caja se abre y el logotipo se recentra.
    const dentro = h('span', { class: 'cz-in' }, texto);
    const letras = h('span', { class: 'cz-letras' }, dentro);
    const logo = h('span', { class: 'logotipo cz-logo' }, letras);
    const lema = c.lema ? h('div', { class: 'cz-lema' }, c.lema) : null;
    const accion = c.accion ? h('div', { class: 'cz-accion' }, c.accion) : null;
    const yc = c.y ?? (220 + (H - 450)) / 2;
    const centro = h('div', { class: 'cz-centro', style: `top:${yc}px` }, linea);
    const marca = h('div', { class: 'cz-marca', style: `top:${yc - 120}px` }, logo, lema, accion);
    const fondo = h('div', { class: 'cz-fondo', style: `background:${col.fondo}` });
    const sobreLaEscena = sobre === 'escena' || sobre === 'luz';
    const velo = sobreLaEscena && c.velo !== false ? h('div', { class: 'cz-velo' + (sobre === 'luz' ? ' luz' : '') }) : null;
    const el = raiz.appendChild(h('div', {
      class: 'cz',
      style: `--cz-texto:${col.texto};--cz-acento:${col.acento};--cz-logo:${col.logo};--cz-lema:${col.lema}`,
    }, velo, sobreLaEscena ? null : fondo, centro, marca));

    const o = c.origen || { x: W / 2, y: H / 2 };
    const radio = Math.hypot(Math.max(o.x, W - o.x), Math.max(o.y, H - o.y));
    const d = c.desde;
    const giro = c.giro ?? 90;

    // La frase se queda lo que pide leerla: medio segundo y 0,3 por palabra, contados desde
    // que se ve la primera (revisar.mjs mide igual). Con cuatro palabras o menos, 2,35 s. El
    // logotipo llega cuando ella se va: con una frase larga, todo lo que sigue se corre.
    const sale = Math.max(2.35, 0.9 + 0.3 * spans.length);
    const e = d + sale - 2.35;

    // Cuándo termina el último movimiento del cierre (la acción, el lema o las letras del
    // logotipo). armar.mjs no deja que el video acabe antes: el cierre saldría cortado.
    window.FIN = Math.max(window.FIN || 0, e + (accion ? 3.9 : lema ? 3.6 : 3.35));

    // Se mide al mostrarse, con la letra de la marca ya cargada (armar.mjs la espera).
    let medido = false;

    return function (t) {
      el.style.display = t >= d ? 'block' : 'none';
      if (t < d) return;
      if (!dentro.textContent) dentro.textContent = leer();
      if (!medido) {
        caber(linea, centro.clientWidth);
        if (lema) caber(lema, marca.clientWidth);
        medido = document.fonts.status === 'loaded';
      }
      if (!sobreLaEscena) fondo.style.clipPath = `circle(${viaja(prog(t, d, d + 0.45)) * radio}px at ${o.x}px ${o.y}px)`;
      if (velo) velo.style.opacity = llega(prog(t, d, d + 0.6));

      // 1. La frase, palabra por palabra; se va cuando llega el logotipo.
      const fuera = llega(prog(t, d + sale, d + sale + 0.35));
      spans.forEach((s, i) => {
        const q = llega(prog(t, d + 0.3 + i * 0.1, d + 0.3 + i * 0.1 + 0.42));
        s.style.opacity = q * (1 - fuera);
        s.style.transform = `translateY(${(1 - q) * 26 - fuera * 30}px)`;
      });

      // 2. El logotipo: el primer trazo gira hasta su lugar y las letras salen de detrás.
      const qc = prog(t, e + 2.5, e + 3.05);
      logo.style.setProperty('--cz-op', llega(prog(t, e + 2.5, e + 2.7)));
      logo.style.setProperty('--cz-esc', 0.55 + 0.45 * llega(qc));
      logo.style.setProperty('--cz-giro', `${giro * (1 - viaja(qc))}deg`);
      const qa = viaja(prog(t, e + 2.85, e + 3.35));
      letras.style.maxWidth = qa * dentro.scrollWidth + 'px';
      dentro.style.opacity = llega(prog(t, e + 2.85, e + 3.15));
      const ql = llega(prog(t, e + 3.2, e + 3.6));
      if (lema) { lema.style.opacity = ql; lema.style.transform = `translateY(${(1 - ql) * 14}px)`; }
      if (accion) accion.style.opacity = llega(prog(t, e + 3.5, e + 3.9));
    };
  }

  window.Cierre = { crear, palabras };
})();
