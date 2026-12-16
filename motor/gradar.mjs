// Pasa una imagen, un video o un clip por la gradación del caso, y de paso lo lleva al
// tamaño de la pieza. Los números de cada toque no viven aquí: los pone el caso en un
// JSON (por ejemplo caso/marca/gradacion.json), uno por toque:
//
//   { "suave": { "saturacion": 0.82, "gamma": 0.97, "contraste": 1.04,
//                "curvas": { "r": [negro, medio, blanco], "g": […], "b": […] },
//                "vineta": "PI/5",
//                "realce": { "colores": "r", "saturacion": 0.4 } } }   (opcional)
//
//   node motor/gradar.mjs <entrada> <salida> --toques <gradacion.json> [--toque suave]
//                         [--ancho 1080 --alto 1920] [--fps 30] [--desde 0 --hasta 5]
//
// La salida decide qué sale:
//   algo.png / algo.jpg   una imagen (de un video, el primer cuadro de --desde)
//   algo.mp4              un video, sin audio
//   carpeta/              un cuadro por archivo (0001.jpg…), para plantillas que pintan
//                         clip por clip (accion.html)
//
// Con --ancho y --alto, la imagen se escala hasta cubrir ese tamaño y se recorta al centro
// (--foco 0.5 0.5 mueve el recorte: x e y de 0 a 1).

import { readFile, mkdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { extname, resolve } from 'node:path';
import { rutaFfmpeg } from './armar.mjs';

export function filtroGradacion(t) {
  const c = (v) => `0/${v[0]} 0.5/${v[1]} 1/${v[2]}`;
  return [
    'format=yuv444p',
    `eq=saturation=${t.saturacion}:gamma=${t.gamma}:contrast=${t.contraste}`,
    'format=rgb24',
    `curves=r='${c(t.curvas.r)}':g='${c(t.curvas.g)}':b='${c(t.curvas.b)}'`,
    // El realce devuelve la saturación a los tonos de la marca (por ejemplo, los rojos):
    // en una escena apagada, lo único con color es lo de la marca.
    t.realce ? `huesaturation=colors=${t.realce.colores}:saturation=${t.realce.saturacion}:strength=${t.realce.fuerza ?? 1}` : null,
    t.vineta ? `vignette=angle=${t.vineta}` : null
  ].filter(Boolean).join(',');
}

export async function gradar(entrada, salida, { toques, toque = 'suave', ancho, alto, fps, desde, hasta, foco = [0.5, 0.5] } = {}) {
  const tabla = JSON.parse(await readFile(toques, 'utf8'));
  const t = tabla[toque];
  if (!t) throw new Error(`El caso no tiene el toque «${toque}» en ${toques}`);
  const filtros = [];
  if (ancho && alto) {
    filtros.push(`scale=${ancho}:${alto}:force_original_aspect_ratio=increase:flags=lanczos`);
    filtros.push(`crop=${ancho}:${alto}:(iw-${ancho})*${foco[0]}:(ih-${alto})*${foco[1]}`);
  }
  if (fps) filtros.push(`fps=${fps}`);
  filtros.push(filtroGradacion(t));

  const ext = extname(salida).toLowerCase();
  const carpeta = !ext || salida.endsWith('/') || salida.endsWith('\\');
  const args = ['-v', 'error', '-y'];
  if (desde !== undefined) args.push('-ss', String(desde));
  if (hasta !== undefined) args.push('-to', String(hasta));
  args.push('-i', entrada, '-vf', filtros.join(','));
  if (carpeta) {
    await mkdir(salida, { recursive: true });
    args.push('-q:v', '2', resolve(salida, '%04d.jpg'));
  } else if (ext === '.mp4') {
    args.push('-an', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', salida);
  } else {
    args.push('-frames:v', '1', salida);
  }
  const r = spawnSync(rutaFfmpeg(), args, { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg salió con ${r.status}`);
  return salida;
}

if (process.argv[1]?.endsWith('gradar.mjs')) {
  const a = process.argv.slice(2);
  const opc = (n, def) => { const i = a.indexOf(`--${n}`); return i >= 0 ? a[i + 1] : def; };
  const libres = a.filter((x, i) => !x.startsWith('--') && !(i > 0 && a[i - 1].startsWith('--')));
  const [entrada, salida] = libres;
  const toques = opc('toques');
  if (!entrada || !salida || !toques) {
    console.error('Uso: node motor/gradar.mjs <entrada> <salida> --toques <gradacion.json> [--toque suave] [--ancho 1080 --alto 1920] [--fps 30] [--desde s --hasta s] [--foco x y]');
    process.exit(1);
  }
  const i = a.indexOf('--foco');
  await gradar(entrada, salida, {
    toques, toque: opc('toque', 'suave'),
    ancho: opc('ancho') && Number(opc('ancho')), alto: opc('alto') && Number(opc('alto')),
    fps: opc('fps') && Number(opc('fps')),
    desde: opc('desde'), hasta: opc('hasta'),
    foco: i >= 0 ? [Number(a[i + 1]), Number(a[i + 2])] : undefined
  });
  console.log(`Gradado (${opc('toque', 'suave')}): ${salida}`);
}
