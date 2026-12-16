// Arma una pieza desde sus datos: una lámina (PNG) o un video (MP4).
//
//   node motor/armar.mjs <pieza.json> [más.json…]
//
// La pieza (JSON) dice qué plantilla usa y con qué:
//   {
//     "plantilla": "consejo",            nombre en motor/plantillas/ (sin .html) o una ruta
//     "marca": "../../marca/marca.css",   la marca del caso (colores, letras, logotipo)
//     "ancho": 1080, "alto": 1920,
//     "salida": "video-tiktok.mp4",      .png = lámina, .mp4 = video
//     "duracion": 13, "fps": 30,          solo video
//     "audio": "sonido.m4a",             opcional; sin audio va una pista muda
//     ...lo que pida la plantilla
//   }
//
// Las rutas relativas (imágenes, marca, audio, salida) se leen desde la carpeta del JSON.
// Un video se arma cuadro por cuadro: la plantilla anima con CSS o con window.pintar(t);
// aquí se detiene el reloj, se pone cada instante y se toma la foto. Así sale igual cada
// vez, sin saltos.
//
// Necesita Chrome y ffmpeg. Si ffmpeg no está en el PATH, pon su ruta en FFMPEG.

import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { dirname, resolve, isAbsolute, extname, join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { abrirChrome } from './cdp.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url));

export function rutaFfmpeg() {
  const candidatos = [
    process.env.FFMPEG,
    'ffmpeg',
    process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Microsoft/WinGet/Packages/Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-essentials_build/bin/ffmpeg.exe')
  ].filter(Boolean);
  for (const c of candidatos) {
    const r = spawnSync(c, ['-version'], { stdio: 'ignore' });
    if (r.status === 0) return c;
  }
  throw new Error('No encontré ffmpeg. Instálalo o pon su ruta en la variable FFMPEG.');
}

const ES_ARCHIVO = /\.(png|jpe?g|webp|gif|svg|css|ttf|woff2?|mp4|m4a|mp3|wav|json)$/i;

/** Las rutas relativas de la pieza pasan a direcciones file:// absolutas. */
function resolverRutas(valor, base) {
  if (Array.isArray(valor)) return valor.map((v) => resolverRutas(v, base));
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, k === 'salida' || k === 'audio' ? v : resolverRutas(v, base)]));
  }
  if (typeof valor === 'string' && ES_ARCHIVO.test(valor) && !/^(https?:|file:|data:)/.test(valor)) {
    const abs = isAbsolute(valor) ? valor : resolve(base, valor);
    return pathToFileURL(abs).href;
  }
  return valor;
}

function rutaPlantilla(nombre, base) {
  if (nombre.endsWith('.html')) return isAbsolute(nombre) ? nombre : resolve(base, nombre);
  return join(AQUI, 'plantillas', `${nombre}.html`);
}

// pintar(t) puede devolver una promesa (por ejemplo, mientras decodifica el cuadro de un
// clip): se espera antes de tomar la foto.
const PONER_TIEMPO = `async (t) => {
  for (const a of document.getAnimations()) { a.pause(); a.currentTime = t * 1000; }
  if (window.pintar) await window.pintar(t);
  return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))));
}`;

export async function armar(archivoPieza) {
  const base = dirname(resolve(archivoPieza));
  const crudo = JSON.parse(await readFile(archivoPieza, 'utf8'));
  const pieza = resolverRutas(crudo, base);
  const { ancho = 1080, alto = 1920 } = pieza;
  const salida = isAbsolute(crudo.salida) ? crudo.salida : resolve(base, crudo.salida);
  await mkdir(dirname(salida), { recursive: true });
  const esVideo = extname(salida).toLowerCase() === '.mp4';
  const plantilla = rutaPlantilla(crudo.plantilla, base);
  if (!existsSync(plantilla)) throw new Error(`No existe la plantilla ${plantilla}`);

  const c = await abrirChrome({ ancho, alto, escala: 1 });
  try {
    await c.inyectar('DATOS', pieza);
    await c.ir(pathToFileURL(plantilla).href, { esperaMs: 200 });
    // La plantilla puede avisar cuándo terminó de cargar (letras, imágenes, cálculos).
    await c.evaluar('window.LISTO ? Promise.resolve(window.LISTO).then(() => true) : true');
    await c.evaluar('document.fonts.ready.then(() => true)');

    if (!esVideo) {
      await c.evaluar(`(${PONER_TIEMPO})(${Number(pieza.tiempo ?? 0)})`);
      const { writeFile } = await import('node:fs/promises');
      await writeFile(salida, await c.foto({ formato: 'png' }));
      console.log(`Lámina: ${salida}`);
      return salida;
    }

    const fps = pieza.fps || 30;
    const duracion = pieza.duracion || 10;
    const cuadros = Math.round(fps * duracion);
    const audio = crudo.audio ? (isAbsolute(crudo.audio) ? crudo.audio : resolve(base, crudo.audio)) : null;
    const args = [
      '-v', 'error', '-y',
      '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      ...(audio ? ['-i', audio] : ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000']),
      '-map', '0:v', '-map', '1:a',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps),
      '-c:a', 'aac', '-b:a', '160k',
      '-t', String(duracion), '-movflags', '+faststart',
      salida
    ];
    const ff = spawn(rutaFfmpeg(), args, { stdio: ['pipe', 'inherit', 'inherit'] });
    const termino = new Promise((ok, mal) => ff.on('exit', (code) => (code === 0 ? ok() : mal(new Error(`ffmpeg salió con ${code}`)))));
    for (let i = 0; i < cuadros; i++) {
      await c.evaluar(`(${PONER_TIEMPO})(${(i / fps).toFixed(4)})`);
      const jpg = await c.foto({ formato: 'jpeg', calidad: 94 });
      if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % fps === 0) process.stdout.write(`\r${Math.round((i / cuadros) * 100)} %`);
    }
    ff.stdin.end();
    await termino;
    console.log(`\rVideo: ${salida} (${duracion} s, ${fps} cuadros por segundo)`);
    return salida;
  } finally {
    await c.cerrar();
  }
}

if (process.argv[1]?.endsWith('armar.mjs')) {
  const archivos = process.argv.slice(2);
  if (!archivos.length) { console.error('Uso: node motor/armar.mjs <pieza.json> [más.json…]'); process.exit(1); }
  for (const a of archivos) await armar(a);
}
