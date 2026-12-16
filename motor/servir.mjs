// Sirve una carpeta por HTTP en 127.0.0.1, como una app de una sola página: lo que no es
// un archivo recibe el index.html. Sirve para abrir la demo de una app web y grabarla.
//
//   node motor/servir.mjs <carpeta> [puerto]       (por defecto 8790)

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, resolve, normalize } from 'node:path';

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon', '.txt': 'text/plain'
};

export function servir(carpeta, puerto = 8790) {
  const raiz = resolve(carpeta);
  const srv = createServer(async (req, res) => {
    const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let archivo = normalize(join(raiz, ruta));
    if (!archivo.startsWith(raiz)) { res.writeHead(403).end(); return; }
    try {
      const s = await stat(archivo);
      if (s.isDirectory()) archivo = join(archivo, 'index.html');
      await stat(archivo);
    } catch {
      archivo = join(raiz, 'index.html');
    }
    try {
      const cuerpo = await readFile(archivo);
      res.writeHead(200, { 'content-type': TIPOS[extname(archivo)] || 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(cuerpo);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((ok) => srv.listen(puerto, '127.0.0.1', () => ok(srv)));
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('servir.mjs')) {
  const [carpeta, puerto] = process.argv.slice(2);
  if (!carpeta) { console.error('Uso: node motor/servir.mjs <carpeta> [puerto]'); process.exit(1); }
  const p = Number(puerto) || 8790;
  await servir(carpeta, p);
  console.log(`Sirviendo ${carpeta} en http://127.0.0.1:${p}/`);
}
