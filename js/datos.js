/* Contenido: vocabulario, mundos y actividades. Para agregar contenido, edita este archivo. */
const D = Dibujos;
const mezclar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const tomar = (a, n) => mezclar(a).slice(0, n);
const azar = a => a[Math.random() * a.length | 0];
const emo = e => `<span class="emo">${e}</span>`;
const mayus = s => s[0].toUpperCase() + s.slice(1);

const ANIMAL = {
  vaca: ['la vaca', 'Muuu'], perro: ['el perro', 'Guau, guau'], gato: ['el gato', 'Miau'], pato: ['el pato', 'Cuac, cuac'],
  pollito: ['el pollito', 'Pío, pío'], oveja: ['la oveja', 'Beee'], cerdo: ['el chanchito', 'Oinc, oinc'], caballo: ['el caballo', 'Iiijii'],
  leon: ['el león', 'Grrr'], rana: ['la rana', 'Croac, croac'], abeja: ['la abeja', 'Bzzz'], elefante: ['el elefante', 'Fuuuu'],
  mono: ['el mono', 'U, u, a, a'], buho: ['el búho', 'Uuu, uuu'], conejo: ['el conejo', ''], jirafa: ['la jirafa', '']
};
const COLOR = { rojo: '#e5352b', amarillo: '#ffcb1f', azul: '#2272e3', verde: '#2fa84f', naranja: '#ff8a1f', morado: '#8a4fd0', rosado: '#ff86b6', café: '#8a5530' };
const FIGURA = { circulo: 'el círculo', cuadrado: 'el cuadrado', triangulo: 'el triángulo', estrella: 'la estrella', corazon: 'el corazón', rectangulo: 'el rectángulo', ovalo: 'el óvalo', rombo: 'el rombo' };
const EMOCION = { feliz: 'feliz', triste: 'triste', enojado: 'con enojo', sorprendido: 'con sorpresa', dormido: 'con sueño', asustado: 'con miedo' };
const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];

// emoji: [artículo + nombre, sílabas]
const PALABRA = Object.fromEntries(`🍎 la manzana man-za-na|🍌 el plátano plá-ta-no|🚗 el auto au-to|⚽ la pelota pe-lo-ta|👟 el zapato za-pa-to|🏠 la casa ca-sa|🌙 la luna lu-na|☀️ el sol sol|🌳 el árbol ár-bol|🌸 la flor flor|🐟 el pez pez|🍞 el pan pan|🥛 la leche le-che|🛏️ la cama ca-ma|📖 el libro li-bro|🔑 la llave lla-ve|✈️ el avión a-vión|🚂 el tren tren|🍓 la frutilla fru-ti-lla|🍇 la uva u-va|🍐 la pera pe-ra|🍅 el tomate to-ma-te|🥕 la zanahoria za-na-ho-ria|🐘 el elefante e-le-fan-te|⭐ la estrella es-tre-lla|🏝️ la isla is-la|🧲 el imán i-mán|👁️ el ojo o-jo|🐻 el oso o-so|🦄 el unicornio u-ni-cor-nio|🐝 la abeja a-be-ja|🪜 la escalera es-ca-le-ra|🦋 la mariposa ma-ri-po-sa|✋ la mano ma-no|🍑 el durazno du-raz-no|🧦 el calcetín cal-ce-tín|🐸 la rana ra-na|🪑 la silla si-lla|🍉 la sandía san-dí-a|🐍 la serpiente ser-pien-te|🌮 el taco ta-co|🐢 la tortuga tor-tu-ga|🦁 el león le-ón|🍋 el limón li-món|🐭 el ratón ra-tón|❤️ el corazón co-ra-zón|🚚 el camión ca-mión|🐱 el gato ga-to|🦆 el pato pa-to|👑 la corona co-ro-na|🔔 la campana cam-pa-na|🎂 la torta tor-ta|🧸 el peluche pe-lu-che|🥚 el huevo hue-vo|🎩 el sombrero som-bre-ro|🚲 la bicicleta bi-ci-cle-ta|🐬 el delfín del-fín|🦷 el diente dien-te|🎲 el dado da-do|☂️ el paraguas pa-ra-guas|🐰 el conejo co-ne-jo|🍪 la galleta ga-lle-ta|🥄 la cuchara cu-cha-ra|🐶 el perro pe-rro`
  .split('|').map(l => { const [e, a, t, s] = l.split(' '); return [e, { e, a, t, s: s.split('-') }]; }));
const pal = e => PALABRA[e];
const nom = e => pal(e).a + ' ' + pal(e).t;
const sinTilde = s => s.normalize('NFD').replace(/[\u0300\u0301]/g, '');
const inicial = e => sinTilde(pal(e).t)[0].toUpperCase();
const LETRA = { M: 'eme', P: 'pe', S: 'ese', L: 'ele', T: 'te', C: 'ce', G: 'ge', R: 'erre', D: 'de' };
const nLetra = l => LETRA[l] || l;

/* ---------- generadores de rondas para el juego "elegir" ---------- */
const opAnimal = k => ({ h: D.animal(k), n: ANIMAL[k][0], son: k });
const opEmo = e => ({ h: emo(e), n: nom(e) });
const opTexto = (t, n) => ({ h: `<span class="letra">${t}</span>`, n: n || String(t) });
const ronda = (di, bien, otras, extra = {}) => ({ di, ops: mezclar([{ ...bien, ok: true }, ...otras]), ...extra });
const sin = (a, x) => a.filter(y => y !== x);

const R = {
  colores: (lista, n) => tomar(lista, 5).concat(tomar(lista, 5)).slice(0, 5).map(c =>
    ronda(`Toca el globo ${c}.`, { h: D.globo(COLOR[c]), n: `¡${mayus(c)}!` }, tomar(sin(lista, c), n - 1).map(o => ({ h: D.globo(COLOR[o]), n: `ese es ${o}` })))),
  suenan: (lista, n) => tomar(lista, 5).map(k => ronda('¿Quién hace este sonido?', opAnimal(k), tomar(sin(lista, k), n - 1).map(opAnimal), { sonido: k })),
  palabras: (lista, n) => tomar(lista, 5).map(e => ronda(`¿Dónde está ${nom(e)}?`, opEmo(e), tomar(sin(lista, e), n - 1).map(opEmo))),
  tamano: (n, chico = .42) => tomar(sin(Object.keys(ANIMAL), 'jirafa'), 5).map((k, i) => {
    const grande = i % 2 === 0, t = n === 3 ? [1, .68, .4] : [1, chico], q = grande ? 0 : t.length - 1;
    const de = grande ? 'más grande' : 'más pequeño', el = ANIMAL[k][0].startsWith('la') ? de.replace('pequeño', 'pequeña') : de;
    return { di: `Toca ${ANIMAL[k][0]} ${el}.`, ops: mezclar(t.map((s, j) => ({ h: `<span class="esc" style="--s:${s}">${D.animal(k)}</span>`, n: j === q ? `¡${mayus(el)}!` : 'ese es de otro tamaño', ok: j === q }))) };
  }),
  sombras: n => tomar(Object.keys(ANIMAL), 5).map(k => ronda('¿De quién es esta sombra?', opAnimal(k), tomar(sin(Object.keys(ANIMAL), k), n - 1).map(opAnimal), { vista: `<span class="sombra">${D.animal(k)}</span>` })),
  emociones: (lista, n) => tomar(lista, 5).map(k => ronda(`¿Quién está ${EMOCION[k]}?`, { h: D.cara(k), n: `Está ${EMOCION[k]}` }, tomar(sin(lista, k), n - 1).map(o => ({ h: D.cara(o), n: `está ${EMOCION[o]}` })))),
  vocalOir: n => mezclar([...'AEIOU']).map(v => ronda(`Busca la letra ${v}.`, opTexto(v, `¡La ${v}!`), tomar(sin([...'AEIOU'], v), n - 1).map(o => opTexto(o, `esa es la ${o}`)))),
  iniciales: (letras, lista, n, L) => tomar(lista.filter(e => letras.includes(inicial(e))), 5).map(e => {
    const l = inicial(e); return ronda(`¿Con qué letra empieza ${pal(e).t}?`, opTexto(l, `¡${mayus(pal(e).t)} empieza con ${nLetra(l)}!`), tomar(sin(L || letras, l), n - 1).map(o => opTexto(o, `esa es la ${nLetra(o)}`)), { vista: emo(e) });
  }),
  patrones: moldes => mezclar(moldes).slice(0, 5).map(m => {
    const s = tomar(['🍎', '🍌', '⭐', '🌸', '🐟', '⚽', '🌙', '🍓'], 3), sec = [...m].map(c => s[+c]), falta = sec.pop(), dist = [...new Set(sec)];
    return ronda('¿Qué sigue?', opEmo(falta), sin(dist, falta).map(opEmo), { vista: `<span class="fila" style="--k:${sec.length + 1}">${sec.map(emo).join('')}<b class="falta">?</b></span>` });
  }),
  masmenos: (max, dif) => Array.from({ length: 5 }, (_, i) => {
    const b = 1 + (Math.random() * (max - dif) | 0), a = b + dif + (Math.random() * (max - b - dif + 1) | 0), e = azar(['🍎', '🍪', '🌸', '⚽', '🍓']), mas = i % 2 === 0;
    const g = (q) => ({ h: monton(e, q), n: mas === (q === a) ? `¡${mayus(NUM[q])}!` : `ahí hay ${NUM[q]}` });
    return ronda(mas ? '¿Dónde hay más?' : '¿Dónde hay menos?', g(mas ? a : b), [g(mas ? b : a)]);
  }),
  sumas: max => Array.from({ length: 5 }, () => {
    const t = 2 + (Math.random() * (max - 1) | 0), a = 1 + (Math.random() * (t - 1) | 0), b = t - a, e = azar(['🍎', '🐟', '⭐', '🍓', '🐝']);
    const otras = tomar(Array.from({ length: max }, (_, i) => i + 1).filter(x => x !== t && Math.abs(x - t) < 4), 2);
    return ronda(`${mayus(NUM[a])} más ${NUM[b]}. ¿Cuántos son?`, opTexto(t, `¡${mayus(NUM[a])} más ${NUM[b]} son ${NUM[t]}!`), otras.map(o => opTexto(o, `ese es el ${NUM[o]}`)), { vista: `<span class="suma">${monton(e, a)}<b>+</b>${monton(e, b)}</span>` });
  }),
  rimas: n => tomar([['🐱', '🦆'], ['🍋', '🐭'], ['🦁', '🚚'], ['❤️', '✈️'], ['🧦', '🐬'], ['🍓', '🪑']], 5).map(([a, b]) =>
    ronda(`¿Qué rima con ${pal(a).t}?`, { ...opEmo(b), n: `¡${mayus(pal(a).t)}, ${pal(b).t}!` }, tomar(['🏠', '🌳', '🥕', '🌙', '⚽', '🥛', '🚲', '🐟'], n - 1).map(opEmo), { vista: emo(a), decirOps: true })),
  cuantasSilabas: () => tomar(Object.keys(PALABRA).filter(e => pal(e).s.length < 5), 5).map(e => {
    const s = pal(e).s; return ronda(`¿Cuántas sílabas tiene ${pal(e).t}?`, opTexto(s.length, `¡${s.join(', ')}! ${mayus(NUM[s.length])}.`), tomar(sin([1, 2, 3, 4], s.length), 2).map(o => opTexto(o, `ese es el ${NUM[o]}`)), { vista: emo(e) });
  }),
  sigueNumero: (max, n) => Array.from({ length: 5 }, () => {
    const a = 1 + (Math.random() * (max - 3) | 0), r = a + 3, h = [a, a + 1, a + 2];
    return ronda(`${mayus(h.map(x => NUM[x]).join(', '))}… ¿Qué número sigue?`, opTexto(r, `¡${mayus(NUM[r])}!`), tomar(Array.from({ length: max }, (_, i) => i + 1).filter(x => x !== r && !h.includes(x)), n - 1).map(o => opTexto(o, `ese es el ${NUM[o]}`)), { vista: `<span class="fila">${h.map(x => `<b class="letra">${x}</b>`).join('')}<b class="falta">?</b></span>` });
  })
};
// Cantidades ordenadas de a filas para que se puedan contar de un vistazo
function monton(e, q) { const c = q < 4 ? Math.min(q, 2) : q < 7 ? 3 : 4; return `<span class="monton" style="--c:${c};--q:${Math.max(c, Math.ceil(q / c))}">${Array(q).fill(`<i>${e}</i>`).join('')}</span>`; }

const it = {
  animal: k => ({ h: D.animal(k), di: ANIMAL[k][1] ? `¡${ANIMAL[k][1]}! ${mayus(ANIMAL[k][0])}` : mayus(ANIMAL[k][0]), t: ANIMAL[k][0], son: () => Audio2.animal(k), pausa: 900 }),
  palabra: e => ({ h: emo(e), di: mayus(nom(e)), t: nom(e) }),
  instr: (k, e, t) => ({ h: e, di: mayus(t), t, son: () => Audio2.instrumento(k), pausa: 900 }),
  vocal: (v, e) => ({ h: `<span class="letra">${v}</span>${emo(e)}`, di: `${v}. ${v}, de ${pal(e).t}`, t: pal(e).t, clase: 'doble' })
};
const animales = s => s.split(' ').map(it.animal);
const forma = (id, c) => ({ id, h: D.figura(id, COLOR[c]), n: FIGURA[id] });
const enc = s => { const cs = Object.keys(COLOR); return s.split(' ').map((id, i) => ({ ...forma(id, cs[i % cs.length]), hueco: D.hueco(id) })); };
const clasif = cs => ({ destinos: cs.map(c => ({ id: c, h: D.canasto(COLOR[c]), n: `el canasto ${c}` })), piezas: mezclar(cs.flatMap(c => Array.from({ length: cs.length > 2 ? 2 : 3 }, () => ({ id: c, h: D.globo(COLOR[c]), n: c })))) });

/* Trazos: viewBox 100x120. Cada elemento es un trazo, en el orden en que se escribe. */
const TRAZO = {
  '—': ['M14 60H86'], '|': ['M50 14V106'], '/\\/\\': ['M10 88L30 34L50 88L70 34L90 88'], '~': ['M8 60C22 14 36 14 50 60S78 106 92 60'],
  circulo: ['M50 20A40 40 0 1 0 50.1 20'], cuadrado: ['M16 26V94H84V26H16'], triangulo: ['M50 18L12 98H88L50 18'], cruz: ['M50 16V104', 'M10 60H90'],
  A: ['M50 12L14 108', 'M50 12L86 108', 'M28 74H72'], E: ['M22 12V108', 'M22 12H80', 'M22 60H70', 'M22 108H80'], I: ['M50 12V108'],
  O: ['M50 12C6 12 6 108 50 108S94 12 50.100 12'], U: ['M18 12V72C18 120 82 120 82 72V12'],
  M: ['M14 108V12L50 74L86 12V108'], P: ['M24 12V108', 'M24 12C96 4 96 72 24 62'], S: ['M80 28C66 4 20 8 22 36C24 64 80 54 80 84C80 114 30 114 18 90'], L: ['M26 12V108H80'], T: ['M50 12V108', 'M12 12H88'],
  1: ['M28 36L54 12V108'], 2: ['M20 38C20 4 82 4 78 42C76 64 40 84 18 108H84'], 3: ['M22 24C44 0 84 14 76 40C72 56 58 58 46 58C70 58 86 68 80 90C72 116 32 112 18 92'], 4: ['M60 12L14 76H88', 'M66 48V108'], 5: ['M76 12H30L24 54C44 42 82 48 80 78C78 112 34 114 18 94']
};
const TRAZO_N = { '—': 'la línea acostada', '|': 'la línea parada', '/\\/\\': 'las montañas', '~': 'las olas', circulo: 'el círculo', cuadrado: 'el cuadrado', triangulo: 'el triángulo', cruz: 'la cruz' };
const traz = l => l.map(k => ({ t: TRAZO[k], n: TRAZO_N[k] || (/\d/.test(k) ? 'el número ' + NUM[k] : 'la letra ' + nLetra(k)) }));

const juguetes = ['🧸', '⚽', '🚗', '🎲', '🪀', '🚂'];
const guardar = n => ({ directo: true, destinos: [{ id: 'x', h: D.canasto('#8a5530'), n: 'el canasto' }], piezas: tomar(juguetes, n).map(e => ({ id: 'x', h: emo(e), n: '¡Adentro!' })) });
const LISTA = ['🍎', '🍌', '🚗', '⚽', '👟', '🏠', '🌙', '🌸', '🐟', '🍞', '📖', '🛏️', '🔑', '🥄'];

/* Cada actividad: j = motor de juego, n = 3 niveles (funciones que entregan el contenido) */
const MUNDOS = [
  { edad: 1, animal: 'pollito', nombre: 'El nido', color: '#ffc61a', oscuro: '#8a5a00', acts: [
    { id: 'burbujas', t: 'Burbujas', j: 'burbujas', pic: () => '<span class="bub"></span>', obj: 'Causa y efecto, seguir con la mirada y apuntar con el dedo.', di: '¡Revienta las burbujas!', n: [() => ({}), () => ({ que: 'colores' }), () => ({ que: 'animales' })] },
    { id: 'animales', t: 'Animales', j: 'tocar', pic: () => D.animal('vaca'), obj: 'Relacionar cada animal con su nombre y su sonido.', di: '¡Toca a los animales!', n: [() => animales('vaca perro gato pato'), () => animales('pollito oveja cerdo caballo'), () => animales('leon rana elefante mono abeja buho')] },
    { id: 'esconde', t: '¿Dónde está?', j: 'esconde', pic: D.arbusto, obj: 'Permanencia del objeto: saber que algo sigue ahí aunque no se vea.', n: [() => 1, () => 2, () => 3] },
    { id: 'musica', t: 'Música', j: 'piano', pic: D.tambor, obj: 'Explorar sonidos agudos y graves, ritmo e instrumentos.', di: '¡A tocar música!', n: [() => 5, () => 8, () => [it.instr('tambor', D.tambor(), 'el tambor'), it.instr('campana', emo('🔔'), 'la campana'), it.instr('guitarra', emo('🎸'), 'la guitarra'), it.instr('trompeta', emo('🎺'), 'la trompeta')]] },
    { id: 'guardar', t: 'A guardar', j: 'arrastrar', pic: () => D.canasto('#c9813f'), obj: 'Poner objetos dentro de un recipiente y coordinar ojo y mano.', di: 'Toca los juguetes para guardarlos.', n: [() => guardar(3), () => guardar(4), () => guardar(6)] },
    { id: 'palabras', t: 'Mis cosas', j: 'tocar', pic: () => emo('🍌'), obj: 'Escuchar y repetir las primeras palabras de todos los días.', di: '¿Qué es esto? ¡Toca!', n: [() => ['🍌', '🥛', '🍞', '🍎'].map(it.palabra), () => ['👟', '🛏️', '⚽', '🧸'].map(it.palabra), () => ['🌙', '☀️', '🌸', '🌳', '🚗', '🐟'].map(it.palabra)] }
  ] },
  { edad: 2, animal: 'conejo', nombre: 'La huerta', color: '#ff8fa0', oscuro: '#8e2743', acts: [
    { id: 'colores', t: 'Colores', j: 'elegir', pic: () => D.globo(COLOR.rojo), obj: 'Reconocer y nombrar los primeros colores.', n: [() => R.colores(['rojo', 'azul', 'amarillo'], 2), () => R.colores(['rojo', 'azul', 'amarillo', 'verde', 'naranja'], 3), () => R.colores(Object.keys(COLOR), 4)] },
    { id: 'suena', t: '¿Quién suena?', j: 'elegir', pic: () => D.animal('perro'), obj: 'Escuchar con atención y asociar el sonido al animal.', n: [() => R.suenan(['vaca', 'perro', 'gato', 'pato', 'oveja'], 2), () => R.suenan(['vaca', 'perro', 'gato', 'pollito', 'cerdo', 'leon'], 3), () => R.suenan(['vaca', 'caballo', 'rana', 'abeja', 'mono', 'elefante', 'buho', 'leon'], 4)] },
    { id: 'cuerpo', t: 'Mi cuerpo', j: 'cuerpo', pic: D.cuerpo, obj: 'Señalar y nombrar las partes del cuerpo.', n: [() => null, () => ['nariz', 'boca', 'pelo', 'panza', 'pies'], () => ['ojos', 'orejas', 'manos', 'pies', 'nariz', 'boca']] },
    { id: 'tamano', t: 'Grande y chico', j: 'elegir', pic: () => D.animal('elefante'), obj: 'Comparar tamaños: grande y pequeño.', n: [() => R.tamano(2), () => R.tamano(2, .62), () => R.tamano(3)] },
    { id: 'encajar', t: 'Encajar', j: 'arrastrar', pic: () => D.figura('estrella', COLOR.amarillo), obj: 'Emparejar figuras iguales y practicar el arrastre.', di: 'Lleva cada figura a su lugar.', n: [() => enc('circulo cuadrado'), () => enc('estrella circulo corazon'), () => enc('triangulo cuadrado circulo estrella')] },
    { id: 'encuentra', t: 'Encuentra', j: 'elegir', pic: () => emo('🍎'), obj: 'Señalar la imagen que se nombra, como al leer un cuento.', n: [() => R.palabras(LISTA.slice(0, 8), 2), () => R.palabras(LISTA, 3), () => R.palabras(LISTA, 4)] }
  ] },
  { edad: 3, animal: 'rana', nombre: 'La laguna', color: '#4cc66d', oscuro: '#0f5227', acts: [
    { id: 'contar', t: 'Contar', j: 'contar', pic: () => '<span class="letra">3</span>', obj: 'Contar tocando cada objeto una sola vez, hasta 5.', n: [() => [[1, 2, 3, 2, 3]], () => [[3, 4, 5, 4, 5]], () => [[2, 4, 3, 5, 4], true]] },
    { id: 'figuras', t: 'Figuras', j: 'arrastrar', pic: () => D.figura('triangulo', COLOR.azul), obj: 'Conocer las figuras y sus nombres.', di: 'Lleva cada figura a su lugar.', n: [() => enc('triangulo circulo cuadrado'), () => enc('rectangulo estrella corazon ovalo'), () => enc('rombo rectangulo triangulo cuadrado ovalo estrella')] },
    { id: 'sombras', t: 'Sombras', j: 'elegir', pic: () => `<span class="sombra">${D.animal('conejo')}</span>`, obj: 'Observar siluetas y discriminar formas.', n: [() => R.sombras(2), () => R.sombras(3), () => R.sombras(4)] },
    { id: 'emociones', t: 'Emociones', j: 'elegir', pic: () => D.cara('feliz'), obj: 'Reconocer y poner nombre a las emociones.', n: [() => R.emociones(['feliz', 'triste', 'dormido'], 2), () => R.emociones(['feliz', 'triste', 'dormido', 'enojado', 'sorprendido'], 3), () => R.emociones(Object.keys(EMOCION), 4)] },
    { id: 'ordenar', t: 'Ordenar', j: 'arrastrar', pic: () => D.canasto(COLOR.morado), obj: 'Clasificar objetos según una característica.', di: 'Pon cada globo en el canasto de su color.', n: [() => clasif(['rojo', 'azul']), () => clasif(['amarillo', 'verde']), () => clasif(['morado', 'naranja', 'azul'])] },
    { id: 'memoria', t: 'Memoria', j: 'memoria', pic: () => D.animal('mono'), obj: 'Recordar dónde están las cosas.', di: 'Busca los animales iguales.', n: [() => 2, () => 3, () => 4] }
  ] },
  { edad: 4, animal: 'elefante', nombre: 'La selva', color: '#5b9bf0', oscuro: '#143a78', acts: [
    { id: 'vocales', t: 'Vocales', j: k => k ? 'elegir' : 'tocar', pic: () => '<span class="letra">A</span>', obj: 'Reconocer las vocales y su sonido al inicio de las palabras.', di: 'Toca cada vocal.', n: [() => [['A', '✈️'], ['E', '⭐'], ['I', '🏝️'], ['O', '🐻'], ['U', '🍇']].map(x => it.vocal(...x)), () => R.vocalOir(3), () => R.iniciales([...'AEIOU'], ['✈️', '🐝', '🌳', '⭐', '🐘', '🏝️', '🧲', '🐻', '👁️', '🍇', '🦄'], 3)] },
    { id: 'numeros', t: 'Hasta diez', j: 'contar', pic: () => '<span class="letra">10</span>', obj: 'Contar hasta 10 y unir la cantidad con su número.', n: [() => [[3, 5, 4, 6, 5], true], () => [[5, 7, 6, 8, 7], true], () => [[8, 10, 7, 9, 10], true]] },
    { id: 'patrones', t: '¿Qué sigue?', j: 'elegir', pic: () => `<span class="fila mini">${emo('⭐')}${emo('🌙')}${emo('⭐')}</span>`, obj: 'Descubrir la regla de un patrón y continuarlo.', n: [() => R.patrones(['01010', '01010', '01010', '010101', '010101']), () => R.patrones(['001001', '011011', '01101', '00100', '0110110']), () => R.patrones(['012012', '01201', '0120120', '01201', '012012'])] },
    { id: 'trazos', t: 'Trazos', j: 'trazar', pic: () => svgTrazo(TRAZO['~']), obj: 'Controlar la mano para prepararse a escribir.', n: [() => traz(['—', '|', '/\\/\\', '~']), () => traz(['circulo', 'cruz', 'cuadrado', 'triangulo']), () => traz(['I', 'O', 'U', 'A', 'E'])] },
    { id: 'masmenos', t: 'Más y menos', j: 'elegir', pic: () => monton('🍎', 5), obj: 'Comparar cantidades: dónde hay más y dónde hay menos.', n: [() => R.masmenos(5, 3), () => R.masmenos(8, 3), () => R.masmenos(10, 2)] },
    { id: 'memoria', t: 'Memoria', j: 'memoria', pic: () => D.animal('leon'), obj: 'Ejercitar la memoria y la concentración.', di: 'Busca los animales iguales.', n: [() => 4, () => 6, () => 8] }
  ] },
  { edad: 5, animal: 'jirafa', nombre: 'La sabana', color: '#ffb23e', oscuro: '#6b3208', acts: [
    { id: 'letras', t: 'Primera letra', j: 'elegir', pic: () => '<span class="letra">M</span>', obj: 'Escuchar el sonido inicial y unirlo con su letra.', n: [() => R.iniciales(['M', 'P', 'S', 'L'], ['🍎', '🦋', '✋', '⚽', '🍐', '🦆', '☀️', '🪑', '🍉', '🌙', '📖', '🍋'], 2), () => R.iniciales(['M', 'P', 'S', 'L', 'T'], ['🍎', '✋', '🍐', '🍞', '🐍', '🪑', '🌙', '🦁', '🍅', '🚂', '🐢'], 3), () => R.iniciales(['C', 'G', 'R', 'D', 'T'], ['🏠', '🛏️', '👑', '🐱', '🍪', '🐸', '🐭', '🦷', '🎲', '🌮', '🎂'], 4)] },
    { id: 'silabas', t: 'Sílabas', j: k => k === 2 ? 'elegir' : 'silabas', pic: D.tambor, obj: 'Separar las palabras en sílabas con ritmo.', n: [() => tomar(Object.keys(PALABRA).filter(e => pal(e).s.length === 2), 4), () => tomar(Object.keys(PALABRA).filter(e => pal(e).s.length > 2), 4), () => R.cuantasSilabas()] },
    { id: 'rimas', t: 'Rimas', j: 'elegir', pic: () => D.animal('gato'), obj: 'Descubrir palabras que terminan igual.', n: [() => R.rimas(2), () => R.rimas(3), () => R.rimas(4)] },
    { id: 'escribir', t: 'Escribir', j: 'trazar', pic: () => svgTrazo(TRAZO[2]), obj: 'Trazar números y letras siguiendo la dirección correcta.', n: [() => traz(['1', '2', '3', '4', '5']), () => traz(['A', 'E', 'I', 'O', 'U']), () => traz(['M', 'P', 'S', 'L', 'T'])] },
    { id: 'sumas', t: 'Sumar', j: 'elegir', pic: () => '<span class="letra">1+1</span>', obj: 'Juntar cantidades y contar el total.', n: [() => R.sumas(4), () => R.sumas(6), () => R.sumas(10)] },
    { id: 'orden', t: 'En orden', j: 'elegir', pic: () => '<span class="letra">123</span>', obj: 'Conocer el orden de los números hasta 10.', n: [() => R.sigueNumero(6, 2), () => R.sigueNumero(8, 3), () => R.sigueNumero(10, 4)] }
  ] }
];
function svgTrazo(t) { return D.svg(t.map(d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#17324a" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/>`).join(''), '0 0 100 120'); }

const PEGATINAS = '🦋 🚀 🌈 🐳 🍦 🎈 🦖 🐙 🍩 🪁 🐞 🚁 🌻 🐧 🍿 🎨 🦜 🚜 🐨 🛸 🍒 🎁 🐠 🏆 🦊 ⛵ 🌵 🐼 🧁 🥁 🦓 🚒 🍄 🐿️ 🎡 🦚'.split(' ');
