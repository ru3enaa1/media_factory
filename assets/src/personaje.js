// El personaje de Media Factory, en el estilo del afiche plano: sin cara, solo lo
// que lo hace reconocible. Un gorro, unas gafas y el pelo corto que baja en patillas
// hasta la barba. Un color por elemento, sin bordes. El gorro y las gafas se cambian
// para probar combinaciones; el gorro del letrero (gorroLetra) es el mismo, en la
// tinta de la letra.

const NS = 'http://www.w3.org/2000/svg';

// ---------------------------------------------------------------- los gorros
const GORROS = {
  // la boina de director, ladeada, con su cola arriba
  boina: (c, banda) => `
    <g transform="rotate(-7 200 150)">
      <path fill="${c}" d="M84 172 C58 154 76 112 132 98 C176 86 250 86 292 102 C340 120 350 160 318 176 C300 184 252 180 200 180 C148 180 104 186 84 172 Z"/>
      <path fill="${banda}" d="M92 168 C112 180 150 176 200 176 C252 176 296 180 314 172 C312 182 300 188 282 188 L118 188 C102 188 92 180 92 168 Z"/>
      <path fill="${c}" d="M206 92 C204 80 210 70 220 68 C224 76 222 86 214 92 Z"/>
    </g>`,
  // la gorra de rodaje, de frente: copa, botón y visera
  gorra: (c, banda) => `
    <path fill="${c}" d="M102 182 C100 118 144 84 200 84 C256 84 300 118 298 182 Z"/>
    <path fill="none" stroke="${banda}" stroke-width="5" stroke-linecap="round" d="M200 88 L200 176 M200 88 C168 100 150 132 146 176 M200 88 C232 100 250 132 254 176"/>
    <circle cx="200" cy="86" r="9" fill="${banda}"/>
    <path fill="${banda}" d="M88 178 C120 168 280 168 312 178 C322 184 318 200 298 204 C256 212 144 212 102 204 C82 200 78 184 88 178 Z"/>`,
  // la gorra plana de director clásico (newsboy): copa ancha, botón y visera corta
  plana: (c, banda) => `
    <path fill="${c}" d="M90 170 C82 130 122 100 200 98 C278 100 318 130 310 170 C298 182 102 182 90 170 Z"/>
    <path fill="none" stroke="${banda}" stroke-width="5" stroke-linecap="round" d="M200 104 C186 124 182 150 184 174 M200 104 C214 124 218 150 216 174 M200 104 C160 112 128 136 118 172 M200 104 C240 112 272 136 282 172"/>
    <circle cx="200" cy="103" r="9" fill="${banda}"/>
    <path fill="${banda}" d="M118 172 C152 164 248 164 282 172 C290 188 264 200 200 200 C136 200 110 188 118 172 Z"/>`,
  // el fedora de cine: copa con hendidura, cinta y ala ancha
  fedora: (c, banda) => `
    <path fill="${c}" d="M120 176 L128 108 C131 90 156 84 176 96 C186 102 194 106 200 106 C206 106 214 102 224 96 C244 84 269 90 272 108 L280 176 Z"/>
    <path fill="${banda}" d="M124 146 L276 146 L280 176 L120 176 Z"/>
    <path fill="${c}" d="M64 186 C64 172 120 166 200 166 C280 166 336 172 336 186 C336 198 292 204 200 204 C108 204 64 198 64 186 Z"/>`,
  // el sombrero de pescador (bucket) de creador
  pescador: (c, banda) => `
    <path fill="${c}" d="M126 170 C124 118 146 92 200 92 C254 92 276 118 274 170 Z"/>
    <path fill="${c}" d="M126 160 L274 160 L310 200 C280 212 120 212 90 200 Z"/>
    <path fill="none" stroke="${banda}" stroke-width="5" stroke-linecap="round" d="M126 160 L274 160 M112 180 C160 188 240 188 288 180"/>`,
  // el gorro de lana, con su doblez acanalado
  lana: (c, banda) => `
    <path fill="${c}" d="M104 184 C98 110 144 70 200 70 C256 70 302 110 296 184 Z"/>
    <path fill="${banda}" d="M96 146 C140 136 260 136 304 146 L304 192 C260 184 140 184 96 192 Z"/>
    <g stroke="${c}" stroke-width="4" opacity=".55">${[120, 146, 172, 200, 228, 254, 280].map((x) => `<path d="M${x} 144 L${x} 186"/>`).join('')}</g>`
};

// ---------------------------------------------------------------- las gafas
const GAFAS = {
  // gafas 3D de cine: un lente rojo y otro cian
  '3d': (marco) => `
    <path fill="${marco}" d="M96 206 Q96 198 104 198 L296 198 Q304 198 304 206 L304 258 Q304 266 296 266 L222 266 Q214 266 211 258 Q206 246 200 246 Q194 246 189 258 Q186 266 178 266 L104 266 Q96 266 96 258 Z"/>
    <rect x="112" y="210" width="72" height="42" rx="6" fill="#fe2c55"/>
    <rect x="216" y="210" width="72" height="42" rx="6" fill="#25f4ee"/>
    <path d="M124 248 L148 212 L160 212 L136 248 Z M228 248 L252 212 L264 212 L240 248 Z" fill="#fff" opacity=".3"/>`,
  // redondas de marco grueso: el director de autor
  redondas: (marco, lente) => `
    <path d="M118 226 L100 220 M282 226 L300 220" stroke="${marco}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="156" cy="232" r="34" fill="${lente}" stroke="${marco}" stroke-width="11"/>
    <circle cx="244" cy="232" r="34" fill="${lente}" stroke="${marco}" stroke-width="11"/>
    <path d="M188 228 Q200 214 212 228" fill="none" stroke="${marco}" stroke-width="9" stroke-linecap="round"/>
    <path d="M138 246 L160 210 M226 246 L248 210" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/>`,
  // cuadradas de pasta gruesa: la de redes y marketing
  cuadradas: (marco, lente) => `
    <path d="M110 222 L98 216 M290 222 L302 216" stroke="${marco}" stroke-width="10" stroke-linecap="round"/>
    <rect x="110" y="204" width="80" height="56" rx="12" fill="${lente}" stroke="${marco}" stroke-width="13"/>
    <rect x="210" y="204" width="80" height="56" rx="12" fill="${lente}" stroke="${marco}" stroke-width="13"/>
    <path d="M190 222 L210 222" stroke="${marco}" stroke-width="11"/>
    <path d="M128 252 L152 210 M228 252 L252 210" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/>`
};

/**
 * gorro: 'fedora' | 'boina' | 'plana' | 'pescador' | 'gorra' | 'lana'.
 * gafas: 'cuadradas' | 'redondas' | '3d'.
 * colores: { sombrero, banda, marco, lente, pelo, contorno }. El contorno (opcional)
 * dibuja el borde del pelo, para el tema oscuro. Devuelve un <svg> de 400 × 420.
 */
export function personaje({
  gorro = 'fedora', gafas = 'cuadradas',
  sombrero = '#e8a72e', banda = '#b97c0e', marco = '#111111', lente = '#3b2a3c', pelo = '#4a2216', contorno = ''
} = {}) {
  const borde = contorno && contorno !== 'none' ? `stroke="${contorno}" stroke-width="5" stroke-linejoin="round"` : '';
  return `
  <svg viewBox="0 0 400 420" xmlns="${NS}" style="overflow:visible">
    <path fill="${pelo}" ${borde} d="
      M108 170 C104 210 106 250 112 286 C124 352 160 392 200 396 C240 392 276 352 288 286
      C294 250 296 210 292 170 L272 172 C274 212 274 246 270 268
      C264 296 248 316 228 322 C214 327 186 327 172 322 C152 316 136 296 130 268
      C126 246 126 212 128 172 Z"/>
    <path fill="${pelo}" ${borde} d="M200 290 C184 278 158 280 146 298 C164 294 182 302 200 300 C218 302 236 294 254 298 C242 280 216 278 200 290 Z"/>
    ${GAFAS[gafas](marco, lente)}
    ${GORROS[gorro](sombrero, banda)}
  </svg>`;
}

/**
 * El gorro del letrero: la misma forma del personaje, de un solo color, para la M.
 * La línea de la banda es un corte (máscara), no una raya de otro color, para que
 * sirva sobre cualquier fondo. Los primeros van en un viewBox de 160 × 80; los
 * demás reusan las formas del personaje y traen su propio recuadro (vista).
 */
let cortes = 0;
export function gorroLetra(gorro, c) {
  const id = `corte-${gorro}-${++cortes}`;
  const { forma, corte, vista = '0 0 160 80', trazo = 3.5 } = {
    boina: {
      forma: `M10 58 C4 38 40 22 90 22 C134 22 160 36 152 52 C146 62 118 62 84 62 C52 62 16 68 10 58 Z M86 23 C84 12 90 5 100 4 C101 13 96 20 90 24 Z`,
      corte: `M22 55 C48 53 70 54 90 54 C116 54 134 54 146 50`
    },
    gorra: {
      forma: `M30 56 C30 24 54 8 82 8 C110 8 134 24 134 56 Z M82 2 a6 6 0 1 0 0.01 0 Z
              M18 56 C40 50 124 50 146 56 C152 60 150 70 138 72 C112 76 52 76 26 72 C14 70 12 60 18 56 Z`,
      corte: `M28 57 C60 53 104 53 136 57 M82 14 L82 50`
    },
    lana: {
      forma: `M30 58 C26 22 52 4 82 4 C112 4 138 22 134 58 Z M24 40 C56 34 108 34 140 40 L140 64 C108 60 56 60 24 64 Z`,
      corte: `M26 40 C58 34 106 34 138 40`
    },
    // Estos tres usan las coordenadas del personaje (vista: el recuadro del gorro).
    plana: {
      vista: '80 92 240 114', trazo: 6,
      forma: `M90 170 C82 130 122 100 200 98 C278 100 318 130 310 170 C298 182 102 182 90 170 Z
              M118 172 C152 164 248 164 282 172 C290 188 264 200 200 200 C136 200 110 188 118 172 Z`,
      corte: `M120 171 C154 163 246 163 280 171 M200 110 C188 128 184 150 186 166`
    },
    fedora: {
      vista: '58 84 284 126', trazo: 6.5,
      forma: `M120 176 L128 108 C131 90 156 84 176 96 C186 102 194 106 200 106 C206 106 214 102 224 96 C244 84 269 90 272 108 L280 176 Z
              M64 186 C64 172 120 166 200 166 C280 166 336 172 336 186 C336 198 292 204 200 204 C108 204 64 198 64 186 Z`,
      corte: `M124 146 L276 146 M118 170 C150 168 250 168 282 170`
    },
    pescador: {
      vista: '84 86 232 128', trazo: 6,
      forma: `M126 170 C124 118 146 92 200 92 C254 92 276 118 274 170 Z M126 160 L274 160 L310 200 C280 212 120 212 90 200 Z`,
      corte: `M126 160 L274 160 M112 180 C160 188 240 188 288 180`
    }
  }[gorro];
  return `<svg viewBox="${vista}" xmlns="${NS}" style="display:block;width:100%;overflow:visible">
    <mask id="${id}" maskUnits="userSpaceOnUse" x="-1000" y="-1000" width="3000" height="3000">
      <rect x="-1000" y="-1000" width="3000" height="3000" fill="#fff"/>
      <path d="${corte}" fill="none" stroke="#000" stroke-width="${trazo}" stroke-linecap="round"/>
    </mask>
    <path fill="${c}" d="${forma}" mask="url(#${id})"/>
  </svg>`;
}

/** Los gestos de las redes, planos y de un color. */
export const ICONOS = {
  corazon: (c = '#fe2c55') => `<svg viewBox="0 0 100 100" xmlns="${NS}"><path fill="${c}" d="M50 88 C20 66 6 50 8 32 C10 16 24 8 36 10 C44 11 48 16 50 22 C52 16 56 11 64 10 C76 8 90 16 92 32 C94 50 80 66 50 88 Z"/></svg>`,
  globo: (c, puntos) => `<svg viewBox="0 0 100 100" xmlns="${NS}"><path fill="${c}" d="M50 10 C76 10 94 27 94 48 C94 69 76 85 50 85 C43 85 37 84 31 81 L10 90 L17 71 C10 64 6 56 6 48 C6 27 24 10 50 10 Z"/><circle cx="31" cy="48" r="6" fill="${puntos}"/><circle cx="50" cy="48" r="6" fill="${puntos}"/><circle cx="69" cy="48" r="6" fill="${puntos}"/></svg>`,
  // enviar: el avión de papel
  avion: (c, pliegue) => `<svg viewBox="0 0 100 100" xmlns="${NS}"><path fill="${c}" d="M6 46 L94 8 L64 92 L46 60 Z"/><path fill="${pliegue}" d="M46 60 L94 8 L40 54 L42 78 Z"/></svg>`
};
