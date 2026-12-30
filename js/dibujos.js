/* Ilustraciones propias en SVG. Luz desde arriba a la izquierda. */
const Dibujos = (() => {
  let n = 0;
  const svg = (c, vb = '0 0 200 200', x = '') => `<svg viewBox="${vb}" aria-hidden="true" ${x}>${c}</svg>`;
  // Forma con sombra: la misma silueta, desplazada y recortada, deja un borde oscuro abajo a la derecha
  const f = (el, color, sombra, dx = -9, dy = -8) => {
    const id = 'r' + (++n);
    return `<clipPath id="${id}">${el}</clipPath><g fill="${sombra}">${el}</g><g clip-path="url(#${id})"><g fill="${color}" transform="translate(${dx} ${dy})">${el}</g></g>`;
  };
  const el = (x, y, a, b, c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"${c ? ` fill="${c}"` : ''}/>`;
  const p = (d, c, x = '') => `<path d="${d}"${c ? ` fill="${c}"` : ''} ${x}/>`;
  const linea = (d, c = '#3a2430', w = 5) => p(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  const ojos = (y = 98, s = 32, r = 10) => [100 - s, 100 + s].map(x => el(x, y, r, r * 1.15, '#2b1c28') + el(x - r * .3, y - r * .4, r * .35, r * .35, '#fff')).join('');
  const rubor = (y = 122, s = 52, c = '#ff8b8b') => `<g opacity=".55">${el(100 - s, y, 12, 8, c)}${el(100 + s, y, 12, 8, c)}</g>`;
  const espejo = c => c + `<g transform="matrix(-1 0 0 1 200 0)">${c}</g>`;
  const sonrisa = (y = 128, w = 14) => linea(`M${100 - w} ${y}q${w} ${w * .9} ${w * 2} 0`);

  const A = {
    pollito: () => p('M88 40q-6-26 8-30 2 12 6 14 6-14 18-10-2 20-14 28z', '#f59a00') + f(el(100, 112, 78, 74), '#ffd23c', '#f3ad0c') + ojos(100, 34) + rubor(124, 54) + p('M80 116q20-16 40 0-20 24-40 0z', '#ff7d1a') + p('M80 116q20 6 40 0-20 24-40 0z', '#dd5c00'),
    conejo: () => espejo(f(p('M62 84C36 40 40 2 60 2s34 40 32 78z'), '#ff8fa0', '#e2667c') + p('M66 72C52 40 52 18 60 18s20 28 18 54z', '#ffd3d9')) + f(el(100, 126, 72, 62), '#ff8fa0', '#e2667c') + el(84, 144, 20, 17, '#ffe6ea') + el(116, 144, 20, 17, '#ffe6ea') + p('M92 156h16v14q-8 5-16 0z', '#fff') + ojos(114, 34) + el(100, 131, 9, 7, '#8e2743'),
    rana: () => espejo(f(el(58, 56, 30, 30), '#4cc66d', '#2f9e4f') + el(58, 54, 19, 19, '#fff') + el(61, 55, 10, 12, '#2b1c28') + el(57, 50, 4, 4, '#fff')) + f(el(100, 116, 86, 64), '#4cc66d', '#2f9e4f') + p('M34 116q66 58 132 0-14 52-66 52t-66-52z', '#c43c55') + p('M66 158q34-26 68 0-34 20-68 0z', '#ff8b9b') + rubor(108, 66, '#ffb35c') + el(92, 96, 3, 3, '#1f7a3a') + el(108, 96, 3, 3, '#1f7a3a'),
    elefante: () => espejo(f(p('M60 60C10 26-6 70 4 108s36 44 62 26z'), '#5b9bf0', '#3a75cc') + p('M52 74C22 54 14 78 20 104s22 28 36 14z', '#ffb5c4')) + f(p('M100 34c42 0 62 30 60 66-2 34-24 48-40 50v22c0 24-34 26-38 4l12-4c4 6 10 4 10-4v-18c-36 0-64-20-64-50 0-36 20-66 60-66z'), '#5b9bf0', '#3a75cc') + ojos(94, 34) + rubor(116, 44) + linea('M92 142q10 5 22 0M94 156q8 4 18 0', '#3a75cc', 4),
    jirafa: () => espejo(p('M74 50L66 12', 'none', 'stroke="#c9691c" stroke-width="9"') + el(66, 12, 11, 10, '#7a3b12') + f(p('M56 72C30 44 6 52 8 66s28 28 48 24z'), '#ffb23e', '#e58a1a')) + f(p('M100 38c34 0 50 22 48 52-2 24-10 34-10 54 0 26-14 44-38 44s-38-18-38-44c0-20-8-30-10-54-2-30 14-52 48-52z'), '#ffb23e', '#e58a1a') + p('M84 40q16-6 32 0l-6 24H90zM54 78l14 6-2 20-12-4zM146 78l-14 6 2 20 12-4z', '#c9691c') + el(100, 154, 38, 32, '#ffe2ae') + el(86, 146, 5, 7, '#a85a1c') + el(114, 146, 5, 7, '#a85a1c') + ojos(92, 28) + linea('M86 166q14 10 28 0', '#7a3b12'),
    vaca: () => espejo(p('M62 46Q36 40 38 14q22 4 40 26z', '#f4dcae') + f(p('M50 76C22 52 4 64 6 80s28 22 46 14z'), '#fff', '#d9d3dd') + p('M42 80q-18-10-24 0 10 12 26 6z', '#ffb5c4')) + f(p('M100 32c42 0 58 28 54 62l-8 50c-4 24-22 36-46 36s-42-12-46-36l-8-50c-4-34 12-62 54-62z'), '#fff', '#d9d3dd') + p('M104 33c40 0 54 26 50 58-20 16-44 4-46-20-1-14-6-28-4-38z', '#3c3140') + el(100, 150, 52, 32, '#ffb5c4') + el(82, 146, 6, 9, '#c4607a') + el(118, 146, 6, 9, '#c4607a') + ojos(96, 30).replace('#2b1c28', '#2b1c28') + el(130, 96, 14, 15, '#fff') + el(130, 97, 9, 11, '#2b1c28') + el(127, 92, 3, 3, '#fff') + linea('M84 166q16 8 32 0', '#c4607a'),
    perro: () => f(el(100, 104, 72, 72), '#d8935a', '#b06d38') + p('M100 32c34 0 34 60 10 72-16 6-26-10-26-34 0-20 4-38 16-38z', '#f7e3c8') + espejo(f(p('M58 44C22 36 8 70 14 112c4 24 30 24 38 0 6-20 20-44 6-68z'), '#8a4d24', '#6b3716')) + el(100, 136, 40, 32, '#f7e3c8') + ojos(98, 32) + p('M84 116q16-12 32 0-4 16-16 16t-16-16z', '#3a2430') + p('M90 144h20v14q-10 16-20 0z', '#ff6f86') + linea('M100 132v8M78 140q12 12 22 0 10 12 22 0'),
    gato: () => espejo(f(p('M34 92L36 22q36 10 52 36z'), '#8b8fa3', '#666a80') + p('M46 72l2-32q18 8 26 20z', '#ffb5c4')) + f(el(100, 112, 76, 66), '#8b8fa3', '#666a80') + p('M92 47h16l-4 26h-8zM70 52l12-3 4 18zM130 52l-12-3-4 18z', '#565a70') + ojos(104, 34, 12) + el(86, 138, 20, 15, '#eef0f6') + el(114, 138, 20, 15, '#eef0f6') + p('M90 122h20l-10 11z', '#ff7d93') + linea('M52 132l-32-6M52 142l-32 6M148 132l32-6M148 142l32 6', '#eef0f6', 4),
    pato: () => p('M92 40q-8-26 12-30 0 14 4 16 8-10 16-4-4 16-14 22z', '#e8e4ee') + f(el(100, 104, 72, 72), '#fff', '#d8dcea') + ojos(88, 32) + rubor(108, 54) + f(p('M46 122q24-26 54-14 30-12 54 14 4 24-54 26-58-2-54-26z'), '#ffa51f', '#e07e00') + linea('M54 128q46 14 92 0', '#b85f00', 4),
    oveja: () => espejo(f(p('M52 92C20 78 8 96 12 108s26 14 42 6z'), '#5a4656', '#42313f')) + f([[100, 46, 34], [64, 58, 30], [136, 58, 30], [44, 90, 26], [156, 90, 26], [54, 126, 24], [146, 126, 24]].map(c => el(c[0], c[1], c[2], c[2])).join('') + el(100, 90, 50, 50), '#fff', '#dcd6e4') + f(p('M100 70c30 0 44 16 42 44-2 34-16 60-42 60s-40-26-42-60c-2-28 12-44 42-44z'), '#6b5566', '#4c3a48') + [82, 118].map(x => el(x, 108, 12, 13, '#fff') + el(x, 110, 7, 9, '#2b1c28')).join('') + el(92, 142, 3, 5, '#2b1c28') + el(108, 142, 3, 5, '#2b1c28') + linea('M88 156q12 8 24 0', '#ffb5c4', 4),
    cerdo: () => espejo(f(p('M44 80C22 46 30 22 44 24s40 12 46 34z'), '#ff8fae', '#dc6587')) + f(el(100, 110, 78, 70), '#ffa9c0', '#e87b9a') + ojos(96, 38) + rubor(122, 60, '#ff5f86') + f(el(100, 126, 32, 24), '#ff86a6', '#d95c80', -4, -4) + el(88, 125, 6, 9, '#a53357') + el(112, 125, 6, 9, '#a53357') + linea('M86 160q14 10 28 0', '#a53357'),
    caballo: () => espejo(f(p('M66 58Q50 26 62 8q26 14 28 40z'), '#a9693c', '#7f4a24')) + f(p('M100 34c34 0 46 24 44 56l-8 60c-4 24-18 36-36 36s-32-12-36-36l-8-60c-2-32 10-56 44-56z'), '#b87544', '#8c5229') + p('M94 88h12l6 50H88z', '#fff') + p('M100 8c22 0 34 20 28 52-14-4-20-10-24-20-4 14-14 24-30 28-2-34 6-60 26-60z', '#4a2a1a') + el(100, 154, 36, 28, '#f0cba4') + el(86, 150, 5, 8, '#7f4a24') + el(114, 150, 5, 8, '#7f4a24') + ojos(94, 32) + linea('M86 168q14 8 28 0', '#7f4a24', 4),
    leon: () => f(Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return el(100 + 64 * Math.cos(a), 102 + 64 * Math.sin(a), 30, 30); }).join('') + el(100, 102, 68, 68), '#c8591b', '#9d3f0d') + espejo(el(54, 56, 16, 16, '#ffc04d')) + f(el(100, 108, 58, 56), '#ffc04d', '#eb9b26') + ojos(98, 25) + el(86, 132, 18, 14, '#fff0d0') + el(114, 132, 18, 14, '#fff0d0') + p('M86 114h28q-4 14-14 14t-14-14z', '#5e2a10') + linea('M84 142q16 12 32 0', '#5e2a10', 4),
    abeja: () => espejo(`<g opacity=".9">${el(40, 62, 36, 26, '#d5f1ff')}</g>` + linea('M82 48Q74 20 58 20', '#3a2430', 6) + el(56, 20, 9, 9, '#3a2430')) + f(el(100, 114, 74, 68), '#ffcf26', '#eda600') + p('M38 78q62-26 124 0l-14-20q-48-26-96 0zM34 150q66 26 132 0-12 20-28 26-38 12-76 0-18-8-28-26z', '#3a2430') + ojos(106, 32) + rubor(128, 50) + sonrisa(126),
    mono: () => espejo(f(el(30, 104, 26, 28), '#8a5230', '#66381c') + el(32, 104, 14, 17, '#f3c79b')) + f(el(100, 104, 72, 74), '#8a5230', '#66381c') + p('M100 72c18-22 54-8 48 24-2 10-6 14-6 24 0 30-18 48-42 48s-42-18-42-48c0-10-4-14-6-24-6-32 30-46 48-24z', '#f7d2a8') + ojos(98, 25) + el(94, 122, 3, 4, '#66381c') + el(106, 122, 3, 4, '#66381c') + p('M76 136q24 10 48 0-6 22-24 22t-24-22z', '#b03048'),
    buho: () => espejo(p('M34 74L30 20l48 24z', '#7355a8')) + f(p('M100 30c50 0 74 34 74 80s-30 74-74 74-74-28-74-74 24-80 74-80z'), '#8b6cc4', '#6548a0') + p('M100 120c26 0 40 18 36 40-10 18-62 18-72 0-4-22 10-40 36-40z', '#e4d6ff') + [66, 134].map(x => el(x, 92, 32, 32, '#fff') + el(x, 92, 17, 19, '#2b1c28') + el(x - 6, 84, 6, 6, '#fff')).join('') + p('M88 106h24l-12 22z', '#ff9d1f') + linea('M84 146l6 6 6-6M104 146l6 6 6-6M94 160l6 6 6-6', '#8b6cc4', 4)
  };

  const F = {
    circulo: '<circle cx="50" cy="50" r="42"/>', cuadrado: '<rect x="10" y="10" width="80" height="80" rx="6"/>',
    triangulo: '<path d="M50 9L93 88H7z" stroke-linejoin="round"/>', estrella: '<path d="M50 5l13 29 32 4-24 22 7 32-28-16-28 16 7-32L5 38l32-4z"/>',
    corazon: '<path d="M50 90C-14 46 14-2 50 27 86-2 114 46 50 90z"/>', rectangulo: '<rect x="4" y="25" width="92" height="50" rx="6"/>',
    ovalo: '<ellipse cx="50" cy="50" rx="45" ry="29"/>', rombo: '<path d="M50 4l36 46-36 46-36-46z"/>'
  };
  const oscuro = h => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.substr(i, 2), 16) * .76).toString(16).padStart(2, '0')).join('');
  const figura = (id, c) => svg(f(F[id], c, oscuro(c), -4, -4), '0 0 100 100');
  const hueco = id => svg(`<g fill="#0b2a3a" fill-opacity=".2" stroke="#fff" stroke-width="4" stroke-dasharray="7 6">${F[id]}</g>`, '0 0 100 100');
  const globo = c => svg(linea('M50 86q-8 14 2 32', '#5b6b78', 2.5) + f('<path d="M50 4c26 0 40 20 40 42 0 24-22 40-36 40l5 8H41l5-8C32 86 10 70 10 46 10 24 24 4 50 4z"/>', c, oscuro(c), -5, -4) + `<ellipse cx="32" cy="30" rx="7" ry="12" fill="#fff" opacity=".6" transform="rotate(25 32 30)"/>`, '0 0 100 120');
  const canasto = c => svg(linea('M22 44Q22 6 60 6t38 38', oscuro(c), 7) + f('<path d="M6 40h108l-14 62q-2 8-10 8H30q-8 0-10-8z"/>', c, oscuro(c), -6, -5) + linea('M18 60h84M22 80h76', oscuro(c), 4) + f('<rect x="2" y="36" width="116" height="14" rx="7"/>', c, oscuro(c), 0, -4), '0 0 120 116');
  const arbusto = () => svg(f(el(50, 100, 46, 44) + el(100, 76, 54, 54) + el(152, 102, 44, 42) + '<rect x="10" y="98" width="182" height="46" rx="22"/>', '#3fb35a', '#26853f') + [[60, 90], [108, 60], [140, 104], [90, 112]].map(c => el(c[0], c[1], 7, 7, '#ffe066') + el(c[0], c[1], 3, 3, '#f59a00')).join(''), '0 0 200 146');
  const tambor = () => svg(f('<path d="M20 50v60c0 40 160 40 160 0V50z"/>', '#e8453c', '#b32b24') + linea('M22 70l30 64 32-54 32 58 32-58 30 44', '#ffd23c', 6) + f(el(100, 50, 80, 30), '#fff6e0', '#e3d3ae', 0, -5) + linea('M150 6L112 42', '#a8683a', 9) + el(110, 44, 10, 9, '#d8935a'));

  const cara = tipo => {
    const o = { feliz: ojos(88, 30, 9), triste: ojos(92, 30, 9) + linea('M56 74l20-8M144 74l-20-8'), enojado: ojos(92, 30, 9) + linea('M54 64l24 12M146 64l-24 12', '#3a2430', 7), sorprendido: ojos(84, 30, 12) + linea('M58 58q12-10 24-2M142 58q-12-10-24-2'), dormido: linea('M58 92q12 10 24 0M118 92q12 10 24 0'), asustado: ojos(86, 30, 12) + linea('M56 66l22-12M144 66l-22-12') }[tipo];
    const b = { feliz: p('M64 114h72q-6 42-36 42t-36-42z', '#8e2743') + p('M80 146q20-16 40 0-20 18-40 0z', '#ff8b9b'), triste: linea('M76 144q24-24 48 0', '#8e2743', 7) + p('M66 104q-12 20 0 24 12-4 0-24z', '#4aa8ff'), enojado: linea('M76 138q24-14 48 0', '#8e2743', 7), sorprendido: el(100, 134, 15, 20, '#8e2743'), dormido: el(100, 132, 9, 7, '#8e2743'), asustado: linea('M70 134l10-8 10 8 10-8 10 8 10-8 10 8', '#8e2743', 6) }[tipo];
    const c = { feliz: ['#ffd23c', '#efa90f'], triste: ['#86bdf5', '#5b93d1'], enojado: ['#ff7a5c', '#d64f33'], sorprendido: ['#ffb04a', '#e08a1f'], dormido: ['#b79be8', '#8f70c9'], asustado: ['#9fd8a8', '#6fb27b'] }[tipo];
    return svg(f(el(100, 102, 86, 86), ...c) + rubor(114, 60) + o + b);
  };

  // Niña/o para "Mi cuerpo" (viewBox 200x260)
  const cuerpo = () => svg(
    espejo(f(p('M80 190h-26v50q-14 2-14 12h40z'), '#2f6fd0', '#2355a3') + p('M38 240h42v14H34q-2-10 4-14z', '#e8453c')) +
    espejo(f(p('M68 156Q30 164 22 196l16 8q12-18 34-18z'), '#ff9d1f', '#dd7a05') + el(26, 206, 14, 14, '#e9a878')) +
    f(p('M62 150h76l8 62H54z'), '#ffb23e', '#e8891b') + p('M54 200h92l2 22q-48 8-96 0z', '#2f6fd0') +
    el(100, 74, 78, 70, '#4a2a1a') + espejo(el(30, 88, 13, 16, '#e9a878') + el(31, 88, 6, 9, '#cf8456')) +
    f(el(100, 88, 66, 62), '#f6bd8e', '#df9a68', -5, -5) + p('M36 78C40 26 78 10 104 12c38 0 60 30 60 66-26-6-44-18-54-34-14 20-42 32-74 34z', '#4a2a1a') +
    ojos(90, 27, 10) + rubor(110, 44) + el(100, 104, 8, 6, '#d8865a') + p('M80 120h40q-4 20-20 20t-20-20z', '#a8283f') + p('M84 120h32v6H84z', '#fff'), '0 0 200 260');

  // Paisajes por mundo
  const nube = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><path d="M0 40a22 22 0 0 1 24-22A32 32 0 0 1 84 14a26 26 0 0 1 34 26z"/></g>`;
  const M = {
    1: ['#8fdcff', () => el(1010, 130, 74, 74, '#ffe066') + nube(140, 90, 1.5) + nube(620, 60, 1.1) + p('M0 470Q300 330 640 450t560-60v410H0z', '#b7e36b') + p('M0 590Q380 450 780 590t420-50v260H0z', '#8ccf45') + p('M0 700q300-70 640-10t560-40v150H0z', '#67b52f')],
    2: ['#ffd9c7', () => el(190, 150, 70, 70, '#fff3b8') + nube(760, 70, 1.4) + p('M0 460q260-120 560 0t640-40v380H0z', '#ffb08f') + p('M0 570q340-110 700 10t500-60v280H0z', '#f0805f') + [0, 1, 2, 3, 4].map(i => p(`M${-100 + i * 300} 800q60-150 210-170 130 40 110 170z`, i % 2 ? '#b34a38' : '#c95844')).join('') + p('M0 740q600-50 1200 0v60H0z', '#5fae3e')],
    3: ['#c9f3e4', () => el(960, 140, 66, 66, '#ffe98a') + nube(200, 80, 1.3) + p('M0 380q300-110 640-10t560-50v480H0z', '#7ed3a0') + p('M0 470h1200v330H0z', '#35b3c4') + p('M0 560q300-30 600 0t600 0v240H0z', '#1f94a9') + [[160, 640, 90], [980, 610, 110], [560, 730, 100]].map(c => el(c[0], c[1], c[2], c[2] * .26, '#4cc66d') + el(c[0] + 20, c[1] - 12, 24, 14, '#ff9fb6')).join('') + [40, 90, 1110, 1160].map((x, i) => linea(`M${x} 800V${500 + i % 2 * 50}`, '#2c7a3c', 10) + el(x, 510 + i % 2 * 50, 14, 42, '#8a5230')).join('')],
    4: ['#a7d3ff', () => el(1000, 150, 80, 80, '#fff7c2') + p('M0 420L240 170l180 190 200-250 260 280 180-160 140 130v420H0z', '#6ea6e6') + p('M0 520q300-90 620 0t580-40v320H0z', '#2f8f6a') + p('M0 640q320-80 640 0t560-30v190H0z', '#1f6f52') + espejo1200(linea('M60 800Q110 560 70 330', '#6b4226', 26) + [[-90, -40], [-60, -110], [70, -110], [120, -30], [90, 50], [-70, 40]].map(d => p(`M70 330q${d[0] * .7} ${d[1] - 40} ${d[0] * 1.7} ${d[1] + 40}q${-d[0] * .6} ${-20} ${-d[0] * 1.7} ${-d[1] - 40}z`, '#2fae62')).join(''))],
    5: ['#ffcf7a', () => el(600, 330, 170, 170, '#fff0b0') + p('M0 480q300-50 600-10t600-20v350H0z', '#f39a3d') + p('M0 590q300-60 640 0t560-20v230H0z', '#d9742a') + espejo1200(linea('M130 640Q150 480 120 380M136 500Q180 440 220 400', '#6b3716', 20) + el(130, 350, 170, 46, '#5c8a2e') + el(210, 384, 100, 30, '#476f20')) + p('M0 710q400-60 1200 0v90H0z', '#a9501a')]
  };
  function espejo1200(c) { return c + `<g transform="matrix(-1 0 0 1 1200 0)">${c}</g>`; }
  const paisaje = k => `<div class="paisaje" style="background:${M[k][0]}">${svg(M[k][1](), '0 0 1200 800', 'preserveAspectRatio="xMidYMax slice"')}</div>`;

  const I = {
    casa: 'M12 3L2 12h3v8h5v-6h4v6h5v-8h3z', atras: 'M14.5 4L6.5 12l8 8', voz: 'M4 9v6h4l5 4V5L8 9zM16 8.5q3 3.5 0 7M18.5 6q5 6 0 12',
    album: 'M5 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5z', repetir: 'M5 12a7 7 0 1 0 2.5-5.4M8 2.5v4.6h4.6', sigue: 'M9 4l8 8-8 8', adulto: 'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21q0-8 8-8t8 8z', cerrar: 'M6 6l12 12M18 6L6 18'
  };
  const icono = k => {
    const lleno = ['casa', 'adulto'].includes(k);
    return svg(`<path d="${I[k]}" fill="${lleno ? 'currentColor' : k === 'voz' ? 'none' : 'none'}" stroke="currentColor" stroke-width="${lleno ? 1 : 3}" stroke-linecap="round" stroke-linejoin="round"/>` + (k === 'album' ? '<path d="M12 8l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8L8 10.900l2.800-.3z" fill="currentColor"/>' : ''), '0 0 24 24', 'class="ico"');
  };
  return { svg, animal: k => svg(A[k]()), animales: Object.keys(A), figura, hueco, globo, canasto, arbusto, tambor, cara, cuerpo, paisaje, icono, cielo: k => M[k][0] };
})();
