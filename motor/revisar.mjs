// Revisa una pieza antes de entregarla: lo que se puede medir sin ojos de la revisión del
// acabado y de la prueba del video (.claude/skills/art/movimiento.md, secciones 7 y 8).
//
//   node motor/revisar.mjs <pieza.json> [carpeta]
//
// Abre la pieza igual que armar.mjs (no la arma ni la cambia) y pone cada instante: los
// textos se miden cada 0,1 s y la imagen cada 0,5 s. Deja en la carpeta (por defecto, la
// de la salida de la pieza; en un turno, `proceso/<propuesta>/03-cuadros/`):
//   <nombre>-hoja.jpg       un cuadro cada medio segundo a 360 px de ancho, como se ve en
//                           un celular, con su segundo. Con borde naranja, los que tienen
//                           alguna alerta
//   <nombre>-revision.md    las alertas, de la que rompe la pieza al detalle
//
// Lo que mira:
//   rompe la pieza   una letra de la marca que no cargó; texto fuera del lienzo o cortado
//                    por su caja; un cuadro vacío (el primero, o medio segundo o más en
//                    medio); un video que acaba antes que su cierre
//   se nota          texto por debajo de 28 px (a 1080 de ancho); texto fuera de la zona
//                    segura (vertical); un texto sin tiempo para leerlo (medio segundo más
//                    0,3 por palabra); ningún texto antes de 0,3 s; más de tres segundos
//                    sin cambio; poco contraste; 15 segundos o más sin sonido, si el
//                    audio va en el archivo
//   detalle          contraste justo en texto pequeño
//
// Lo que dura menos de 0,7 s fuera de lugar es una transición (un texto que entra desde
// el borde, unas letras que se destapan) y no se cuenta, salvo que siga así hasta el
// final. El texto dibujado en un canvas no se ve aquí. Lo que pide ojos (si el primer cuadro es el gancho, cajas dentro de
// cajas, si algo flota sin razón, si las entradas son iguales) lo mira una persona o un
// agente aparte con la hoja. Tampoco ve el texto que viene dentro de una imagen o un clip.
//
// Sale con código 1 si algo rompe la pieza.

import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, resolve, basename, extname, join } from 'node:path';
import { abrirPieza, rutaFfmpeg } from './armar.mjs';

const PASO_TEXTO = 0.1;
const PASO_IMAGEN = 0.5;
const TRANSICION = 0.7;      // lo que dura menos fuera de lugar no se cuenta
const SIN_CAMBIO = 3;        // segundos
const LETRA_MINIMA = 28;     // px a 1080 de ancho
const LETRA_GRANDE = 54;     // px a 1080: desde aquí, el contraste mínimo baja a 3

// En la página: cada frase visible, dónde cae y de qué tamaño se ve. Una frase es el texto
// de un bloque (el primer elemento que no va en línea): una frase partida en una caja por
// palabra para animarla se mide entera. Se mide el cuadro de 1 em de cada letra, no la caja
// de ascendente a descendente, que sobresale de la letra y de una máscara sin cortarla.
// Las palabras de un color forman una parte; el contraste se mide por parte.
const MEDIR = `(() => {
  const W = innerWidth, H = innerHeight;
  const raiz = getComputedStyle(document.documentElement);
  const px = (v, d) => parseFloat(raiz.getPropertyValue(v)) || d;
  const seg = { arriba: px('--seg-arriba', 220), abajo: px('--seg-abajo', 450), izq: px('--seg-izq', 60), der: px('--seg-der', 150) };
  const vertical = H / W > 1.7;
  window.__rv = window.__rv || { ids: new WeakMap(), n: 0, lienzo: new OffscreenCanvas(1, 1) };
  const g = window.__rv.lienzo.getContext('2d', { willReadFrequently: true });
  const rgb = (color) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = color; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return d[3] < 128 ? null : [d[0], d[1], d[2]]; };
  const vis = new Map();
  const visible = (el) => {
    if (vis.has(el)) return vis.get(el);
    let op = 1, si = getComputedStyle(el).visibility === 'visible';
    for (let e = el; si && e && e !== document.documentElement; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.display === 'none') si = false;
      op *= parseFloat(s.opacity);
    }
    si = si && op >= 0.5;
    vis.set(el, si);
    return si;
  };
  const alfa = (color) => { g.clearRect(0, 0, 1, 1); g.fillStyle = 'rgba(0,0,0,0)'; g.fillStyle = color; g.fillRect(0, 0, 1, 1); return g.getImageData(0, 0, 1, 1).data[3] / 255; };
  const opacidad = new Map();
  const opaco = (el) => {
    if (opacidad.has(el)) return opacidad.get(el);
    let op = 1;
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
    opacidad.set(el, op);
    return op;
  };
  // Algo que pinta (un fondo, una imagen, un video) encima del texto lo tapa. Las capas de
  // encima suelen no recibir toques (pointer-events: none): mientras se mide, todas los reciben.
  const pinta = (e) => ['IMG', 'VIDEO', 'CANVAS', 'IFRAME'].includes(e.tagName) || e instanceof SVGSVGElement
    || alfa(getComputedStyle(e).backgroundColor) > 0.5 || getComputedStyle(e).backgroundImage !== 'none';
  const tapadoEncima = (el, x0, y0, x1, y1) => {
    const ym = (y0 + y1) / 2;
    let vistos = 0, tapados = 0;
    for (const f of [0.25, 0.5, 0.75]) {
      const x = x0 + (x1 - x0) * f;
      if (x < 0 || x >= W || ym < 0 || ym >= H) continue;
      vistos++;
      for (const e of document.elementsFromPoint(x, ym)) {
        if (e === el || el.contains(e) || e.contains(el)) break;
        if (getComputedStyle(e).visibility === 'visible' && opaco(e) >= 0.5 && pinta(e)) { tapados++; break; }
      }
    }
    return vistos > 0 && tapados === vistos;
  };
  const forzar = document.head.appendChild(document.createElement('style'));
  forzar.textContent = '*, *::before, *::after { pointer-events: auto !important; }';
  const bloqueDe = (el) => { let e = el; while (e.parentElement && e.parentElement !== document.body && /^(inline|contents)/.test(getComputedStyle(e).display)) e = e.parentElement; return e; };
  const bloques = new Map();
  // Un salto de renglón (<br>) cuenta como espacio entre las palabras.
  const cam = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let t = cam.nextNode(); t; t = cam.nextNode()) {
    if (t.nodeType === 1) {
      if (t.tagName === 'BR' && t.parentElement) { const b = bloqueDe(t.parentElement); if (bloques.has(b)) bloques.get(b).push(' '); }
      continue;
    }
    const el = t.parentElement;
    if (!el || ['SCRIPT', 'STYLE', 'TITLE', 'NOSCRIPT'].includes(el.tagName)) continue;
    const b = bloqueDe(el);
    if (!bloques.has(b)) bloques.set(b, []);
    bloques.get(b).push(t);
  }
  const out = [];
  for (const [b, nodos] of bloques) {
    let texto = '', partes = [], cortado = false;
    for (const t of nodos) {
      if (typeof t === 'string' || !t.textContent.trim()) { texto += ' '; continue; }
      const el = t.parentElement;
      if (!visible(el)) continue;
      const cs = getComputedStyle(el);
      const color = rgb(cs.getPropertyValue('-webkit-text-fill-color') || cs.color);
      if (!color && cs.getPropertyValue('-webkit-background-clip') !== 'text' && cs.backgroundClip !== 'text') continue;
      const caja = el.getBoundingClientRect();
      const letra = parseFloat(cs.fontSize) * (el.offsetHeight ? caja.height / el.offsetHeight : 1);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      const r = document.createRange();
      r.selectNodeContents(t);
      for (const q of r.getClientRects()) {
        if (!q.width || !q.height) continue;
        const enc = Math.max(0, (q.height - letra) / 2);
        x0 = Math.min(x0, q.left); y0 = Math.min(y0, q.top + enc); x1 = Math.max(x1, q.right); y1 = Math.max(y1, q.bottom - enc);
      }
      if (!(x1 > x0) || Math.min(x1, W) <= Math.max(x0, 0) || Math.min(y1, H) <= Math.max(y0, 0)) continue;
      // Una caja con overflow que lo tapa entero lo esconde; si lo tapa en parte, lo corta.
      let tapado = false;
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const s = getComputedStyle(e);
        if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
        const k = e.getBoundingClientRect();
        if (Math.min(x1, k.right) <= Math.max(x0, k.left) || Math.min(y1, k.bottom) <= Math.max(y0, k.top)) { tapado = true; break; }
        if (x0 < k.left - 2 || x1 > k.right + 2 || y0 < k.top - 2 || y1 > k.bottom + 2) cortado = true;
      }
      if (tapado || tapadoEncima(el, x0, y0, x1, y1)) continue;
      texto += t.textContent;
      partes.push({ x0, y0, x1, y1, letra, rgb: color, texto: t.textContent.trim() });
    }
    if (!partes.length) continue;
    if (!window.__rv.ids.has(b)) window.__rv.ids.set(b, ++window.__rv.n);
    const id = window.__rv.ids.get(b);
    texto = texto.replace(/\\s+/g, ' ').trim();
    const x0 = Math.min(...partes.map((p) => p.x0)), y0 = Math.min(...partes.map((p) => p.y0));
    const x1 = Math.max(...partes.map((p) => p.x1)), y1 = Math.max(...partes.map((p) => p.y1));
    out.push({
      id, texto, palabras: (texto.match(/\\S+/g) || []).length, x0, y0, x1, y1,
      letra: Math.min(...partes.map((p) => p.letra)),
      partes: partes.map((p) => ({ ...p, clave: id + '|' + (p.rgb ? p.rgb.join(',') : 'degradado') })),
      fueraLienzo: x0 < -2 || y0 < -2 || x1 > W + 2 || y1 > H + 2,
      fueraSegura: vertical && (x0 < seg.izq - 2 || x1 > W - seg.der + 2 || y0 < seg.arriba - 2 || y1 > H - seg.abajo + 2),
      cortado,
    });
  }
  forzar.remove();
  return out;
})()`;

// En la página, con la foto del instante: el contraste detrás de cada texto, la imagen en
// gris y pequeña (para comparar cuadros y ver si está vacío) y la miniatura de 360 px.
const ANALIZAR = `async (src, cajas, anchoMini) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  const W = img.width, H = img.height;
  const cv = new OffscreenCanvas(W, H);
  const g = cv.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const L = (r, gg, b) => 0.2126 * lin(r) + 0.7152 * lin(gg) + 0.0722 * lin(b);
  const mediana = (a) => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
  const contrastes = cajas.map((k) => {
    if (!k.rgb) return null;
    const x = Math.max(0, Math.floor(k.x0)), y = Math.max(0, Math.floor(k.y0));
    const w = Math.min(W, Math.ceil(k.x1)) - x, h = Math.min(H, Math.ceil(k.y1)) - y;
    if (w < 2 || h < 2) return null;
    const d = g.getImageData(x, y, w, h).data;
    const [tr, tg, tb] = k.rgb;
    const lt = L(tr, tg, tb);
    const lejos = [], todos = [];
    const paso = Math.max(1, Math.floor(Math.sqrt((w * h) / 4000)));
    for (let yy = 0; yy < h; yy += paso) for (let xx = 0; xx < w; xx += paso) {
      const i = (yy * w + xx) * 4;
      const l = L(d[i], d[i + 1], d[i + 2]);
      todos.push(l);
      if (Math.hypot(d[i] - tr, d[i + 1] - tg, d[i + 2] - tb) > 60) lejos.push(l);
    }
    // El fondo: lo que no es del color del texto. Si casi todo se le parece, el fondo
    // también se le parece, y eso es poco contraste.
    const lf = lejos.length >= todos.length * 0.3 ? mediana(lejos) : mediana(todos);
    return { id: k.id, razon: (Math.max(lt, lf) + 0.05) / (Math.min(lt, lf) + 0.05) };
  });
  const sw = 64, sh = Math.round((64 * H) / W);
  const cs = new OffscreenCanvas(sw, sh);
  const gs = cs.getContext('2d', { willReadFrequently: true });
  gs.drawImage(img, 0, 0, sw, sh);
  const p = gs.getImageData(0, 0, sw, sh).data;
  const gris = [];
  for (let i = 0; i < p.length; i += 4) gris.push(0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]);
  const media = gris.reduce((a, b) => a + b, 0) / gris.length;
  const desv = Math.sqrt(gris.reduce((a, b) => a + (b - media) ** 2, 0) / gris.length);
  const mh = Math.round((anchoMini * H) / W);
  const cm = new OffscreenCanvas(anchoMini, mh);
  cm.getContext('2d').drawImage(img, 0, 0, anchoMini, mh);
  const blob = await cm.convertToBlob({ type: 'image/jpeg', quality: 0.82 });
  const mini = await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
  return { contrastes, gris: gris.map(Math.round), desv, mini };
}`;

// En una página en blanco: la hoja con las miniaturas, su segundo y el borde de alerta.
const HOJA = `async (minis, columnas) => {
  const imgs = await Promise.all(minis.map(async (m) => { const i = new Image(); i.src = m.src; await i.decode(); return i; }));
  const w = imgs[0].width, h = imgs[0].height, hueco = 12, pie = 34;
  const filas = Math.ceil(imgs.length / columnas);
  const cv = new OffscreenCanvas(columnas * (w + hueco) + hueco, filas * (h + pie + hueco) + hueco);
  const g = cv.getContext('2d');
  g.fillStyle = '#1d1f24';
  g.fillRect(0, 0, cv.width, cv.height);
  imgs.forEach((img, i) => {
    const x = hueco + (i % columnas) * (w + hueco), y = hueco + Math.floor(i / columnas) * (h + pie + hueco);
    g.drawImage(img, x, y);
    if (minis[i].alerta) { g.strokeStyle = '#ff8a3d'; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, w - 6, h - 6); }
    g.fillStyle = '#e8e6e1';
    g.font = '600 22px system-ui, sans-serif';
    g.fillText(minis[i].etiqueta, x + 4, y + h + 25);
  });
  const blob = await cv.convertToBlob({ type: 'image/jpeg', quality: 0.86 });
  return await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
}`;

const num = (x) => x.toFixed(1).replace('.', ',');
const seg = (t) => `${num(t)} s`;
const corto = (s) => (s.length > 48 ? s.slice(0, 47) + '…' : s);
const mediana = (a) => [...a].sort((p, q) => p - q)[a.length >> 1];

/**
 * Muchas alertas del mismo tipo (los rótulos de una pantalla de la app, por ejemplo) van en
 * una línea con su cuenta y tres ejemplos. La hoja las sigue marcando una por una.
 */
function resumir(alertas) {
  const out = [], porTipo = new Map();
  for (const a of alertas) {
    if (!a.tipo) { out.push(a); continue; }
    if (!porTipo.has(a.tipo)) porTipo.set(a.tipo, []);
    porTipo.get(a.tipo).push(a);
  }
  const DICE = { chico: `textos por debajo de ${LETRA_MINIMA} px`, segura: 'textos fuera de la zona segura', contraste: 'textos con poco contraste', justo: 'textos con el contraste justo' };
  for (const [tipo, xs] of porTipo) {
    if (xs.length <= 4) { out.push(...xs); continue; }
    const ej = xs.slice(0, 3).map((a) => a.texto.match(/«[^»]*»/)[0]).join(', ');
    out.push({ grado: xs[0].grado, desde: Math.min(...xs.map((a) => a.desde)), hasta: Math.max(...xs.map((a) => a.hasta)), texto: `${xs.length} ${DICE[tipo]}, como ${ej} y ${xs.length - 3} más` });
  }
  return out;
}

/** Junta los instantes seguidos en tramos [desde, hasta]. */
function tramos(instantes, paso) {
  const out = [];
  for (const t of instantes.sort((a, b) => a - b)) {
    const u = out[out.length - 1];
    if (u && t - u.hasta <= paso * 1.5) u.hasta = t;
    else out.push({ desde: t, hasta: t });
  }
  return out.map((r) => ({ ...r, dura: r.hasta - r.desde + paso }));
}

function silencios(audio, duracion) {
  const r = spawnSync(rutaFfmpeg(), ['-hide_banner', '-nostats', '-i', audio, '-af', 'silencedetect=noise=-45dB:d=15', '-f', 'null', '-'], { encoding: 'utf8' });
  const log = r.stderr || '';
  const out = [];
  const m = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const largo = m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
  for (const x of log.matchAll(/silence_start: (-?[\d.]+)[\s\S]*?silence_duration: ([\d.]+)/g)) out.push({ desde: Number(x[1]), dura: Number(x[2]) });
  if (largo !== null && duracion - largo >= 15) out.push({ desde: largo, dura: duracion - largo });
  return out;
}

export async function revisar(archivoPieza, carpeta) {
  const p = await abrirPieza(archivoPieza);
  const { c, crudo, ancho, alto, salida, esVideo, audio, fin, duracion, poner } = p;
  const nombre = basename(salida, extname(salida));
  const destino = resolve(carpeta || dirname(salida));
  await mkdir(destino, { recursive: true });
  const escalaLetra = ancho / 1080;
  const alertas = [];   // { grado: 'rompe' | 'nota' | 'detalle', desde, hasta, texto }
  const minis = [];
  try {
    const instantes = [];
    if (esVideo) for (let k = 0; k * PASO_TEXTO <= duracion - 1 / p.fps + 1e-9; k++) instantes.push(Math.round(k * PASO_TEXTO * 1000) / 1000);
    else instantes.push(Number(crudo.tiempo ?? 0));

    const visto = new Map();     // id → [{ t, texto, palabras }]
    const marcas = { fueraLienzo: new Map(), cortado: new Map(), chico: new Map(), fueraSegura: new Map() };
    const contraste = new Map(); // parte → [razón por cuadro]
    const parteDe = new Map();   // parte → { texto, letra, ts }
    const letraDe = new Map(), textoDe = new Map(), chicoDe = new Map();
    const conTexto = [];
    const cuadros = [];          // { t, gris, desv, hayTexto }
    let letraRota = false;       // con otra letra, lo demás no se mide

    for (const [i, t] of instantes.entries()) {
      try {
        await poner(t);
      } catch (e) {
        // Con una letra rota, todo lo demás se ve con otra letra: se para aquí.
        if (!/^No cargó la letra/.test(e.message)) throw e;
        alertas.push({ grado: 'rompe', desde: t, hasta: t, texto: e.message.replace(/\.$/, '') });
        letraRota = true;
        break;
      }
      const textos = await c.evaluar(MEDIR);
      if (textos.length) conTexto.push(t);
      for (const x of textos) {
        if (!visto.has(x.id)) visto.set(x.id, []);
        visto.get(x.id).push({ t, texto: x.texto, palabras: x.palabras });
        textoDe.set(x.id, x.texto);
        const chicas = x.partes.filter((q) => q.letra < LETRA_MINIMA * escalaLetra - 0.5);
        const chico = chicas.length > 0;
        if (chico) {
          letraDe.set(x.id, Math.min(letraDe.get(x.id) ?? Infinity, ...chicas.map((q) => q.letra)));
          const tx = chicas.map((q) => q.texto).join(' ');
          if (tx.length > (chicoDe.get(x.id) || '').length) chicoDe.set(x.id, tx);
        }
        for (const q of x.partes) {
          const u = parteDe.get(q.clave) || { texto: '', letra: Infinity, ts: new Set() };
          u.letra = Math.min(u.letra, q.letra);
          u.ts.add(t);
          parteDe.set(q.clave, u);
        }
        const delColor = new Map();
        for (const q of x.partes) delColor.set(q.clave, (delColor.get(q.clave) ? delColor.get(q.clave) + ' ' : '') + q.texto);
        for (const [k, tx] of delColor) if (tx.length > parteDe.get(k).texto.length) parteDe.get(k).texto = tx;
        for (const [k, si] of [['fueraLienzo', x.fueraLienzo], ['cortado', x.cortado], ['chico', chico], ['fueraSegura', x.fueraSegura]]) {
          if (!si) continue;
          if (!marcas[k].has(x.id)) marcas[k].set(x.id, []);
          marcas[k].get(x.id).push(t);
        }
      }
      const esCuadro = !esVideo || i % Math.round(PASO_IMAGEN / PASO_TEXTO) === 0;
      if (!esCuadro) continue;
      const foto = await c.foto({ formato: 'jpeg', calidad: 90 });
      const r = await c.evaluar(`(${ANALIZAR})(${JSON.stringify('data:image/jpeg;base64,' + foto.toString('base64'))}, ${JSON.stringify(textos.flatMap((x) => x.partes.map(({ clave, x0, y0, x1, y1, rgb }) => ({ id: clave, x0, y0, x1, y1, rgb }))))}, 360)`);
      // Cada parte (las palabras de un color en una frase) da la mediana de sus palabras.
      const porParte = new Map();
      for (const k of r.contrastes) if (k) { if (!porParte.has(k.id)) porParte.set(k.id, []); porParte.get(k.id).push(k.razon); }
      for (const [k, rs] of porParte) { if (!contraste.has(k)) contraste.set(k, []); contraste.get(k).push(mediana(rs)); }
      cuadros.push({ t, gris: r.gris, desv: r.desv, hayTexto: textos.length > 0 });
      minis.push({ t, src: r.mini });
      if (i % 20 === 0) process.stdout.write(`\r${Math.round((i / instantes.length) * 100)} %`);
    }
    process.stdout.write('\r');

    const paso = esVideo ? PASO_TEXTO : 1;
    // Lo que sigue así hasta el último cuadro no es una transición: es como queda.
    const ultimo = instantes[instantes.length - 1];
    const durTramo = (r) => (!esVideo || r.hasta >= ultimo - 1e-6 ? Infinity : r.dura);

    // Rompe la pieza.
    if (letraRota) { for (const k of Object.keys(marcas)) marcas[k].clear(); visto.clear(); contraste.clear(); cuadros.length = 0; }
    if (esVideo && fin && duracion < fin - 1e-6) alertas.push({ grado: 'rompe', desde: duracion, hasta: duracion, texto: `el video acaba en ${seg(duracion)} y su cierre termina en ${seg(fin)}: sale cortado` });
    for (const [k, frase] of [['fueraLienzo', 'se sale del lienzo'], ['cortado', 'queda cortado por su caja']]) {
      for (const [id, ts] of marcas[k]) for (const r of tramos(ts, paso)) {
        if (durTramo(r) >= TRANSICION) alertas.push({ grado: 'rompe', desde: r.desde, hasta: r.hasta, texto: `«${corto(textoDe.get(id))}» ${frase}` });
      }
    }
    const vacios = cuadros.filter((q) => q.desv < 3 && !q.hayTexto).map((q) => q.t);
    for (const r of tramos(vacios, esVideo ? PASO_IMAGEN : 1)) {
      if (!esVideo) alertas.push({ grado: 'rompe', desde: r.desde, hasta: r.hasta, texto: 'la lámina está vacía: sin texto y casi de un solo color' });
      else if (r.desde === 0) alertas.push({ grado: 'rompe', desde: 0, hasta: r.hasta, texto: 'el primer cuadro está vacío: sin texto y casi de un solo color' });
      else if (r.hasta > r.desde) alertas.push({ grado: 'rompe', desde: r.desde, hasta: r.hasta, texto: 'medio segundo o más de un cuadro vacío' });
    }

    // Se nota.
    for (const [id, ts] of marcas.chico) for (const r of tramos(ts, paso)) {
      if (durTramo(r) >= TRANSICION) alertas.push({ grado: 'nota', desde: r.desde, hasta: r.hasta, tipo: 'chico', texto: `«${corto(chicoDe.get(id))}» está por debajo de ${LETRA_MINIMA} px (${Math.round(letraDe.get(id) / escalaLetra)} px a 1080)` });
    }
    for (const [id, ts] of marcas.fueraSegura) for (const r of tramos(ts, paso)) {
      if (durTramo(r) >= TRANSICION) alertas.push({ grado: 'nota', desde: r.desde, hasta: r.hasta, tipo: 'segura', texto: `«${corto(textoDe.get(id))}» queda fuera de la zona segura: lo tapan los botones o el texto de la red` });
    }
    if (esVideo) {
      const grupos = [];
      for (const [id, vistas] of visto) {
        // El mismo bloque con otro texto es otra frase. Un texto que se escribe crece; uno
        // que se va palabra por palabra se encoge.
        for (const v of vistas) {
          const u = grupos.findLast((x) => x.id === id);
          const sigue = u && v.t - u.hasta <= PASO_TEXTO * 1.5 && (v.texto.includes(u.texto) || u.texto.includes(v.texto));
          if (sigue) { u.hasta = v.t; u.texto = v.texto.length > u.texto.length ? v.texto : u.texto; u.palabras = Math.max(u.palabras, v.palabras); }
          else grupos.push({ id, desde: v.t, hasta: v.t, texto: v.texto, palabras: v.palabras });
        }
      }
      for (const gq of grupos) {
        const dura = gq.hasta - gq.desde + PASO_TEXTO;
        const pide = 0.5 + 0.3 * gq.palabras;
        const alFinal = gq.hasta >= ultimo - 1e-6;
        // Si el mismo texto aparece en otro sitio cuando este se va (de la caja de escribir a
        // la burbuja, de una escena a la siguiente), se sigue leyendo allá.
        const sigueEnOtro = grupos.some((o) => o !== gq && Math.abs(o.desde - (gq.hasta + PASO_TEXTO)) <= PASO_TEXTO * 2.5 && o.texto.includes(gq.texto));
        if (!alFinal && !sigueEnOtro && dura < pide - 0.05) alertas.push({ grado: 'nota', desde: gq.desde, hasta: gq.hasta, texto: `«${corto(gq.texto)}» está ${seg(dura)} y pide ${seg(pide)} para leerse` });
      }
      if (!letraRota && !conTexto.some((t) => t <= 0.3 + 1e-6)) alertas.push({ grado: 'nota', desde: 0, hasta: 0.3, texto: 'no hay texto antes de 0,3 s: el gancho tiene que estar en el primer cuadro' });
      let quieto = [];
      const cerrarQuieto = () => {
        if (quieto.length && quieto[quieto.length - 1] - quieto[0] + PASO_IMAGEN > SIN_CAMBIO) alertas.push({ grado: 'nota', desde: quieto[0], hasta: quieto[quieto.length - 1], texto: `${seg(quieto[quieto.length - 1] - quieto[0] + PASO_IMAGEN)} sin cambio en la imagen` });
        quieto = [];
      };
      for (let i = 1; i < cuadros.length; i++) {
        const a = cuadros[i - 1].gris, b = cuadros[i].gris;
        // Sin cambio: ni la imagen entera ni un trozo de ella (algo que se escribe, unos puntos).
        let suma = 0, mayor = 0;
        for (let j = 0; j < a.length; j++) { const d = Math.abs(a[j] - b[j]); suma += d; if (d > mayor) mayor = d; }
        if (suma / a.length < 1.5 && mayor < 8) { if (!quieto.length) quieto.push(cuadros[i - 1].t); quieto.push(cuadros[i].t); }
        else cerrarQuieto();
      }
      cerrarQuieto();
      if (letraRota) { /* nada más */ }
      else if (audio && !existsSync(audio)) alertas.push({ grado: 'rompe', desde: 0, hasta: 0, texto: `no está el audio ${audio}` });
      else if (audio) for (const s of silencios(audio, duracion)) alertas.push({ grado: 'nota', desde: s.desde, hasta: s.desde + s.dura, texto: `${seg(s.dura)} sin sonido` });
    }
    for (const [k, razones] of contraste) {
      const med = mediana(razones);
      const { texto, letra, ts } = parteDe.get(k);
      const grande = letra >= LETRA_GRANDE * escalaLetra;
      const desde = Math.min(...ts), hasta = Math.max(...ts);
      if (med < 3) alertas.push({ grado: 'nota', tipo: 'contraste', desde, hasta, texto: `«${corto(texto)}» tiene poco contraste con lo que tiene detrás (${num(med)} a 1)` });
      else if (!grande && med < 4.5) alertas.push({ grado: 'detalle', tipo: 'justo', desde, hasta, texto: `«${corto(texto)}» tiene el contraste justo para su tamaño (${num(med)} a 1; pide 4,5)` });
    }

    // La hoja, con borde en los cuadros que caen dentro de una alerta.
    for (const m of minis) {
      m.etiqueta = esVideo ? seg(m.t) : 'lámina';
      m.alerta = alertas.some((a) => a.grado !== 'detalle' && m.t >= a.desde - 1e-6 && m.t <= a.hasta + 1e-6);
    }
    const hoja = !minis.length ? null : await c.evaluar(`(${HOJA})(${JSON.stringify(minis.map(({ src, etiqueta, alerta }) => ({ src, etiqueta, alerta })))}, ${esVideo ? 5 : 1})`);
    const archivoHoja = join(destino, `${nombre}-hoja.jpg`);
    if (hoja) await writeFile(archivoHoja, Buffer.from(hoja.split(',')[1], 'base64'));

    // El informe.
    const orden = { rompe: 0, nota: 1, detalle: 2 };
    const lista = resumir(alertas);
    lista.sort((a, b) => orden[a.grado] - orden[b.grado] || a.desde - b.desde);
    const linea = (a) => `- ${esVideo ? (a.hasta > a.desde ? `${seg(a.desde)} a ${seg(a.hasta)}` : seg(a.desde)) + ': ' : ''}${a.texto}.`;
    const bloque = (grado, titulo) => {
      const xs = lista.filter((a) => a.grado === grado);
      return `## ${titulo}\n\n${xs.length ? xs.map(linea).join('\n') : 'Nada.'}\n`;
    };
    const plantilla = basename(String(crudo.plantilla || ''), '.html');
    const informe = [
      `# Revisión: ${nombre}`,
      '',
      [
        `${plantilla}, ${ancho} × ${alto}, ${esVideo ? seg(duracion) : `lámina en el instante ${seg(Number(crudo.tiempo ?? 0))}`}.`,
        esVideo ? `Los textos, cada ${seg(PASO_TEXTO)}; la imagen, cada ${seg(PASO_IMAGEN)}.` : '',
        hoja ? `La hoja: \`${basename(archivoHoja)}\`.` : '',
      ].filter(Boolean).join(' '),
      '',
      bloque('rompe', 'Rompe la pieza'),
      bloque('nota', 'Se nota'),
      bloque('detalle', 'Detalle'),
      '## Lo que esta revisión no ve',
      '',
      'Lo mira una persona o un agente aparte, con la hoja y la ficha de la pieza',
      '(`.claude/skills/art/movimiento.md`, secciones 7 y 8): si el primer cuadro es el',
      'gancho, si hay una caja dentro de otra, si el texto parece del producto o pegado',
      'encima, si algo flota sin razón, si las entradas son iguales, si cada transición la',
      'causa algo, cómo cierra, y el texto que viene dentro de una imagen, un clip o un canvas:',
      'su tamaño, su contraste y si cae en la zona segura.',
      '',
    ].join('\n');
    const archivoInforme = join(destino, `${nombre}-revision.md`);
    await writeFile(archivoInforme, informe);

    const cuenta = (g) => lista.filter((a) => a.grado === g).length;
    console.log(`Revisión: ${archivoInforme}\nHoja: ${archivoHoja}\nRompe la pieza: ${cuenta('rompe')} · se nota: ${cuenta('nota')} · detalle: ${cuenta('detalle')}`);
    return { alertas, archivoInforme, archivoHoja };
  } finally {
    await c.cerrar();
  }
}

if (process.argv[1]?.endsWith('revisar.mjs')) {
  const [archivo, carpeta] = process.argv.slice(2);
  if (!archivo) { console.error('Uso: node motor/revisar.mjs <pieza.json> [carpeta]'); process.exit(1); }
  const { alertas } = await revisar(archivo, carpeta);
  if (alertas.some((a) => a.grado === 'rompe')) process.exitCode = 1;
}
