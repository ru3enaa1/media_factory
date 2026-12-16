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
// Dos cosas paran la pieza en vez de entregarla mal:
//   - una letra de la marca que no cargó (una ruta mala en su @font-face): el video
//     saldría con una letra del sistema;
//   - un video que acaba antes de que termine su cierre. La plantilla dice en window.FIN
//     cuándo termina su último movimiento (cierre.js lo pone). Sin «duracion», el video
//     dura eso y medio segundo más; sin FIN, 10 segundos.
//
// Necesita Chrome y ffmpeg. Si ffmpeg no está en el PATH, pon su ruta en FFMPEG.

import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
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
// clip): se espera antes de tomar la foto. Una letra que aparece por primera vez en este
// instante también se espera; si no cargó, se devuelve su nombre y la pieza se detiene.
const PONER_TIEMPO = `async (t) => {
  for (const a of document.getAnimations()) { a.pause(); a.currentTime = t * 1000; }
  if (window.pintar) await window.pintar(t);
  void document.body.offsetWidth;
  await document.fonts.ready;
  const rotas = [...new Set([...document.fonts].filter((f) => f.status === 'error').map((f) => f.family.replace(/["']/g, '') + ' ' + f.weight))];
  if (rotas.length) return rotas;
  return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null))));
}`;

function letraRota(rotas) {
  return new Error(`No cargó la letra ${rotas.join(', ')}: revisa la ruta de su @font-face en la marca del caso. La pieza no se entrega con otra letra.`);
}

export function cierreCortado(fin, duracion) {
  return new Error(`El cierre termina en ${fin.toFixed(2)} s y el video dura ${duracion} s: saldría cortado. Sube «duracion» a ${(Math.ceil(fin * 10) / 10).toFixed(1)} o más.`);
}

/**
 * Lee la pieza y la abre en Chrome, cargada y lista para poner instantes. La usan
 * armar.mjs y revisar.mjs, así que los dos ven lo mismo. poner(t) deja la página en el
 * instante t y lanza el error si una letra de la marca no cargó. Quien la abre la cierra
 * con c.cerrar().
 */
export async function abrirPieza(archivoPieza) {
  const base = dirname(resolve(archivoPieza));
  const crudo = JSON.parse(await readFile(archivoPieza, 'utf8'));
  const pieza = resolverRutas(crudo, base);
  const { ancho = 1080, alto = 1920 } = pieza;
  const salida = isAbsolute(crudo.salida) ? crudo.salida : resolve(base, crudo.salida);
  const esVideo = extname(salida).toLowerCase() === '.mp4';
  const plantilla = rutaPlantilla(crudo.plantilla, base);
  if (!existsSync(plantilla)) throw new Error(`No existe la plantilla ${plantilla}`);
  const audio = crudo.audio ? (isAbsolute(crudo.audio) ? crudo.audio : resolve(base, crudo.audio)) : null;

  const c = await abrirChrome({ ancho, alto, escala: 1 });
  try {
    await c.inyectar('DATOS', pieza);
    await c.ir(pathToFileURL(plantilla).href, { esperaMs: 200 });
    // La plantilla puede avisar cuándo terminó de cargar (letras, imágenes, cálculos).
    await c.evaluar('window.LISTO ? Promise.resolve(window.LISTO).then(() => true) : true');
    await c.evaluar('document.fonts.ready.then(() => true)');
    const fps = pieza.fps || 30;
    const fin = Number(await c.evaluar('window.FIN || 0'));
    const duracion = pieza.duracion || (fin ? Math.ceil((fin + 0.5) * fps) / fps : 10);
    const poner = async (t) => {
      const rotas = await c.evaluar(`(${PONER_TIEMPO})(${Number(t).toFixed(4)})`);
      if (rotas) throw letraRota(rotas);
    };
    return { c, crudo, pieza, plantilla, ancho, alto, salida, esVideo, audio, fps, fin, duracion, poner };
  } catch (e) {
    await c.cerrar();
    throw e;
  }
}

export async function armar(archivoPieza) {
  const { c, pieza, salida, esVideo, audio, fps, fin, duracion, poner } = await abrirPieza(archivoPieza);
  try {
    await mkdir(dirname(salida), { recursive: true });

    if (!esVideo) {
      await poner(Number(pieza.tiempo ?? 0));
      await writeFile(salida, await c.foto({ formato: 'png' }));
      console.log(`Lámina: ${salida}`);
      return salida;
    }

    if (fin && duracion < fin - 1e-6) throw cierreCortado(fin, duracion);
    const cuadros = Math.round(fps * duracion);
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
      try {
        await poner(i / fps);
      } catch (e) {
        ff.kill(); await termino.catch(() => 0); await rm(salida, { force: true });
        throw e;
      }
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
