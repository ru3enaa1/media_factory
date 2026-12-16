// Chrome sin cabeza, manejado por su protocolo de depuración (CDP). Sin dependencias:
// Node 22 o más trae WebSocket. Lo usan lamina.mjs, video.mjs y pantalla.mjs.
//
//   const c = await abrirChrome({ ancho: 1080, alto: 1920 });
//   await c.ir('file:///…/pagina.html');
//   const png = await c.foto();
//   await c.cerrar();

import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const RUTAS_CHROME = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);

export function rutaChrome() {
  const r = RUTAS_CHROME.find((p) => existsSync(p));
  if (!r) throw new Error('No encontré Chrome. Pon su ruta en la variable CHROME.');
  return r;
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Abre Chrome sin cabeza con un perfil temporal (no toca el perfil de nadie).
 * ancho y alto son píxeles CSS; escala es la densidad (3 = pantalla de celular).
 */
export async function abrirChrome({ ancho = 1080, alto = 1920, escala = 1, movil = false } = {}) {
  const perfil = await mkdtemp(join(tmpdir(), 'motor-chrome-'));
  const proc = spawn(rutaChrome(), [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${perfil}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--mute-audio',
    '--allow-file-access-from-files',
    '--force-color-profile=srgb',
    '--font-render-hinting=none',
    `--window-size=${ancho},${alto}`,
    'about:blank'
  ], { stdio: ['ignore', 'ignore', 'pipe'] });

  // Chrome escribe en stderr la dirección del WebSocket.
  const wsNavegador = await new Promise((ok, mal) => {
    let buf = '';
    const t = setTimeout(() => mal(new Error('Chrome no respondió en 20 s')), 20000);
    proc.stderr.on('data', (d) => {
      buf += d.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) { clearTimeout(t); ok(m[1]); }
    });
    proc.on('exit', (code) => mal(new Error(`Chrome salió con ${code}`)));
  });

  const puerto = new URL(wsNavegador).port;
  const pestanas = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
  const pagina = pestanas.find((p) => p.type === 'page');
  const ws = new WebSocket(pagina.webSocketDebuggerUrl);
  await new Promise((ok, mal) => { ws.onopen = ok; ws.onerror = mal; });

  let id = 0;
  const pendientes = new Map();
  const oyentes = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pendientes.has(msg.id)) {
      const { ok, mal } = pendientes.get(msg.id);
      pendientes.delete(msg.id);
      if (msg.error) mal(new Error(`${msg.error.message} ${msg.error.data || ''}`));
      else ok(msg.result);
    } else if (msg.method && oyentes.has(msg.method)) {
      for (const f of oyentes.get(msg.method)) f(msg.params);
    }
  };

  const enviar = (method, params = {}) => new Promise((ok, mal) => {
    const n = ++id;
    pendientes.set(n, { ok, mal });
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const una = (method) => new Promise((ok) => {
    const f = (p) => { oyentes.get(method).delete(f); ok(p); };
    if (!oyentes.has(method)) oyentes.set(method, new Set());
    oyentes.get(method).add(f);
  });

  await enviar('Page.enable');
  await enviar('Runtime.enable');
  await enviar('Emulation.setDeviceMetricsOverride', {
    width: ancho, height: alto, deviceScaleFactor: escala, mobile: movil
  });
  if (movil) await enviar('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

  async function evaluar(expr) {
    const r = await enviar('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }

  return {
    enviar,
    evaluar,
    /** Antes de cargar: deja un objeto en window (los datos de la pieza). */
    async inyectar(nombre, valor) {
      await enviar('Page.addScriptToEvaluateOnNewDocument', {
        source: `window[${JSON.stringify(nombre)}] = ${JSON.stringify(valor)};`
      });
    },
    async ir(url, { esperaMs = 300 } = {}) {
      const cargada = una('Page.loadEventFired');
      await enviar('Page.navigate', { url });
      await cargada;
      await evaluar('document.fonts ? document.fonts.ready.then(() => true) : true');
      // Las imágenes con loading o decodificación tardía.
      await evaluar(`Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))`);
      if (esperaMs) await esperar(esperaMs);
    },
    /** Foto de la ventana. formato: 'png' o 'jpeg'. */
    async foto({ formato = 'png', calidad = 92 } = {}) {
      const r = await enviar('Page.captureScreenshot', {
        format: formato,
        ...(formato === 'jpeg' ? { quality: calidad } : {}),
        captureBeyondViewport: false,
        fromSurface: true
      });
      return Buffer.from(r.data, 'base64');
    },
    /** Un toque en (x, y), en píxeles CSS. */
    async tocar(x, y) {
      for (const type of ['mousePressed', 'mouseReleased']) {
        await enviar('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
      }
    },
    async escribir(texto) {
      await enviar('Input.insertText', { text: texto });
    },
    esperar,
    async cerrar() {
      try { await enviar('Browser.close'); } catch { /* ya cerró */ }
      ws.close();
      await new Promise((r) => { if (proc.exitCode !== null) r(); else proc.on('exit', r); setTimeout(r, 3000); });
      await rm(perfil, { recursive: true, force: true }).catch(() => {});
    }
  };
}
