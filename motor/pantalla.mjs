// Recorre una app web como lo haría una persona y guarda una foto por paso, con el punto
// exacto de cada toque. Con eso, video.mjs dibuja un círculo donde se tocó: se ve la
// navegación sin mostrar un dedo.
//
//   node motor/pantalla.mjs <recorrido.json> <carpeta-salida> [--ver]
//
// El recorrido (JSON):
//   {
//     "sirve": "ruta/a/la/carpeta/de/la/app",     (opcional: se sirve en 127.0.0.1)
//     "url": "/app/?modo=ensayo",                  (o una dirección completa)
//     "ancho": 390, "alto": 844, "escala": 3,      (píxeles CSS y densidad)
//     "css": "…",                                  (opcional: lo que se esconde al grabar)
//     "pasos": [
//       { "espera": 5000 },
//       { "toca": "Clientes", "dice": "Abre quién te debe" },
//       { "toca": { "selector": "button.mas" } },
//       { "toca": { "x": 195, "y": 700 } },
//       { "escribe": "Doña Marta", "dice": "…" },
//       { "red": false },                            (apaga la red del navegador: lo que
//                                                     sigue se graba sin señal de verdad;
//                                                     { "red": true } la vuelve a prender)
//       { "foto": "nombre" }
//     ]
//   }
//
// Salida: 00.png, 01.png… (una por paso, tomada después del paso) y pasos.json, que dice
// de cada foto qué paso la produjo, dónde fue el toque (en píxeles de la foto) y el texto.
// Con --ver, al final imprime los botones y textos que se pueden tocar.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname, isAbsolute, join } from 'node:path';
import { abrirChrome } from './cdp.mjs';
import { servir } from './servir.mjs';

const BUSCAR = `(objetivo) => {
  const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim().toLowerCase();
  const visible = (e) => {
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const s = getComputedStyle(e);
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05;
  };
  const centro = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const enPantalla = (e) => { const c = centro(e); return c.y > 0 && c.y < innerHeight && c.x > 0 && c.x < innerWidth; };
  // Que nada lo tape (una hoja abierta encima, por ejemplo).
  const alAlcance = (e) => { const c = centro(e); const arriba = document.elementFromPoint(c.x, c.y); return !!arriba && (arriba === e || e.contains(arriba)); };
  // Si está fuera de la pantalla, se desplaza hasta él, como haría la persona.
  const traer = (e) => {
    let movio = false;
    // Fuera de la pantalla, o tapado por una barra fija: se lleva al centro.
    if (!enPantalla(e) || !alAlcance(e)) {
      const y0 = e.getBoundingClientRect().top;
      e.scrollIntoView({ block: 'center', behavior: 'instant' });
      movio = Math.abs(e.getBoundingClientRect().top - y0) > 1;
    }
    return alAlcance(e) ? { ...centro(e), movio } : null;
  };
  if (objetivo.selector) {
    const e = [...document.querySelectorAll(objetivo.selector)].filter(visible)[objetivo.n || 0];
    return e ? traer(e) : null;
  }
  const t = norm(objetivo.texto);
  const SEL = 'button,a,[role=button],[role=tab],[role=option],[role=link],[role=menuitem],input,textarea,select,label,summary,[tabindex]';
  const todos = [...document.querySelectorAll(SEL)].filter(visible);
  const texto = (e) => norm(e.innerText || e.value || e.getAttribute('aria-label') || e.getAttribute('placeholder') || e.getAttribute('title'));
  const area = (e) => { const r = e.getBoundingClientRect(); return r.width * r.height; };
  const por = [
    (e) => texto(e) === t,
    (e) => texto(e).startsWith(t),
    (e) => texto(e).includes(t)
  ];
  for (const cumple of por) {
    const hallados = todos.filter(cumple);
    if (!hallados.length) continue;
    // Primero lo que ya se ve y nadie tapa; dentro de eso, el más pequeño (el botón, no la
    // tarjeta que lo contiene).
    const orden = (e) => (enPantalla(e) && alAlcance(e) ? 0 : enPantalla(e) ? 2 : 1);
    hallados.sort((a, b) => orden(a) - orden(b) || area(a) - area(b));
    const c = traer(hallados[objetivo.n || 0] || hallados[0]);
    if (c) return c;
  }
  return null;
}`;

const LISTAR = `(() => {
  const SEL = 'button,a,[role=button],[role=tab],input,textarea,select,label,h1,h2,h3';
  return [...document.querySelectorAll(SEL)].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight;
  }).map((e) => {
    const r = e.getBoundingClientRect();
    const t = (e.innerText || e.value || e.getAttribute('aria-label') || e.getAttribute('placeholder') || '').replace(/\\s+/g, ' ').trim().slice(0, 70);
    return e.tagName.toLowerCase() + ' @' + Math.round(r.left + r.width / 2) + ',' + Math.round(r.top + r.height / 2) + ' | ' + t;
  }).join('\\n');
})()`;

export async function recorrer(recorrido, salida, { ver = false, base = process.cwd() } = {}) {
  const { ancho = 390, alto = 844, escala = 3 } = recorrido;
  await mkdir(salida, { recursive: true });
  let srv = null;
  let url = recorrido.url;
  if (recorrido.sirve) {
    const carpeta = isAbsolute(recorrido.sirve) ? recorrido.sirve : resolve(base, recorrido.sirve);
    const puerto = recorrido.puerto || 8790;
    srv = await servir(carpeta, puerto);
    url = new URL(recorrido.url, `http://127.0.0.1:${puerto}/`).href;
  }
  const c = await abrirChrome({ ancho, alto, escala, movil: true });
  const registro = [];
  const redes = []; // cuándo se apagó o se prendió la red, por número de foto
  try {
    if (recorrido.css) {
      await c.enviar('Page.addScriptToEvaluateOnNewDocument', {
        source: `addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(recorrido.css)}; document.head.appendChild(s); });`
      });
    }
    await c.ir(url, { esperaMs: 500 });
    let n = 0;
    const guardar = async (paso, toque) => {
      const archivo = `${String(n).padStart(2, '0')}.png`;
      await writeFile(join(salida, archivo), await c.foto());
      registro.push({
        archivo,
        paso: paso ? Object.keys(paso).find((k) => k !== 'dice' && k !== 'espera_despues') : 'inicio',
        // El toque que llevó a esta foto, dibujado sobre la foto anterior.
        toque: toque ? { x: Math.round(toque.x * escala), y: Math.round(toque.y * escala) } : null,
        dice: paso?.dice || null,
        nombre: paso?.foto || null
      });
      n++;
    };
    let inicial = false;
    for (const paso of recorrido.pasos) {
      let toque = null;
      if (paso.espera) { await c.esperar(paso.espera); continue; }
      // Sin red: el navegador queda desconectado, como un celular en modo avión. La app
      // recibe el evento «offline» y navigator.onLine pasa a false.
      if (paso.red !== undefined) {
        await c.enviar('Network.enable');
        await c.enviar('Network.emulateNetworkConditions', { offline: !paso.red, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
        const enLinea = await c.evaluar('navigator.onLine');
        redes.push({ desde_foto: n, red: !!paso.red, en_linea: enLinea });
        console.log(`Red ${paso.red ? 'prendida' : 'apagada'} (navigator.onLine = ${enLinea})`);
        continue;
      }
      // Para revisar un recorrido: corre código en la página e imprime lo que devuelve.
      if (paso.evalua) { console.log(await c.evaluar(paso.evalua)); continue; }
      // La primera foto es la pantalla antes de cualquier toque.
      if (!inicial) { inicial = true; if (!paso.foto) await guardar(null, null); }
      if (paso.toca) {
        const objetivo = typeof paso.toca === 'string' ? { texto: paso.toca } : paso.toca;
        toque = objetivo.x !== undefined ? { x: objetivo.x, y: objetivo.y } : await c.evaluar(`(${BUSCAR})(${JSON.stringify(objetivo)})`);
        if (!toque) {
          console.error(`No encontré «${JSON.stringify(paso.toca)}». Lo que hay:\n${await c.evaluar(LISTAR)}`);
          throw new Error('Paso sin objetivo');
        }
        // Si hubo que desplazarse para verlo, esa pantalla también va: el círculo se
        // dibuja sobre lo que se veía justo antes del toque.
        if (toque.movio) { await c.esperar(400); await guardar({ desplaza: true }, null); }
        await c.tocar(toque.x, toque.y);
      }
      if (paso.escribe !== undefined) await c.escribir(String(paso.escribe));
      await c.esperar(paso.espera_despues ?? 900);
      if (paso.toca || paso.escribe !== undefined || paso.foto) await guardar(paso, toque);
    }
    if (ver) console.log(await c.evaluar(LISTAR));
  } finally {
    await writeFile(join(salida, 'pasos.json'), JSON.stringify({ ancho: ancho * escala, alto: alto * escala, red: redes, fotos: registro }, null, 2));
    await c.cerrar();
    if (srv) srv.close();
  }
  return registro;
}

if (process.argv[1]?.endsWith('pantalla.mjs')) {
  const args = process.argv.slice(2);
  const ver = args.includes('--ver');
  const [archivo, salida] = args.filter((a) => !a.startsWith('--'));
  if (!archivo || !salida) { console.error('Uso: node motor/pantalla.mjs <recorrido.json> <carpeta-salida> [--ver]'); process.exit(1); }
  const recorrido = JSON.parse(await readFile(archivo, 'utf8'));
  const fotos = await recorrer(recorrido, resolve(salida), { ver, base: dirname(resolve(archivo)) });
  console.log(`${fotos.length} fotos en ${salida}`);
}
