// Fotografía las láminas del README con el Chrome sin ventana del propio motor.
//   node assets/build.mjs                   → todas
//   node assets/build.mjs portada-claro     → solo esa
// Las fuentes de cada lámina están en assets/src/ (HTML, CSS y JS, sin dependencias).
// Fondo transparente, como las portadas de GitHub: el README las pone en un <picture>
// y GitHub muestra la clara o la oscura según el tema de quien lee.

import { abrirChrome } from '../motor/cdp.mjs';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const LAMINAS = {
  'portada-claro': { fuente: 'portada.html', parametros: 'tema=claro', ancho: 1280, alto: 420 },
  'portada-oscuro': { fuente: 'portada.html', parametros: 'tema=oscuro', ancho: 1280, alto: 420 },
  boleto: { fuente: 'boleto.html', parametros: '', ancho: 1280, alto: 560 }
};
// Una tarjeta por estación de la fábrica, en los dos temas: tarjeta-1-claro.png …
for (let n = 1; n <= 6; n++) for (const tema of ['claro', 'oscuro']) {
  LAMINAS[`tarjeta-${n}-${tema}`] = { fuente: 'tarjeta.html', parametros: `n=${n}&tema=${tema}`, ancho: 1200, alto: 390 };
}

const pedidas = process.argv.slice(2);
for (const [nombre, l] of Object.entries(LAMINAS)) {
  if (pedidas.length && !pedidas.includes(nombre)) continue;
  const c = await abrirChrome({ ancho: l.ancho, alto: l.alto, escala: 2 });
  try {
    await c.enviar('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await c.ir(`${pathToFileURL(join(aqui, 'src', l.fuente)).href}?${l.parametros}`, { esperaMs: 400 });
    await c.evaluar(`new Promise((ok) => { const v = () => document.body.dataset.listo ? ok(true) : setTimeout(v, 50); v(); })`);
    await writeFile(join(aqui, `${nombre}.png`), await c.foto());
    console.log('ok', `assets/${nombre}.png`);
  } finally {
    await c.cerrar();
  }
}
