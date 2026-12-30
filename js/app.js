/* Navegación, progreso, celebraciones y zona de adultos */
const $app = document.getElementById('app'), $capa = document.getElementById('capa');
const CLAVE = 'emmaluna';
let datos = { logros: {}, voz: true, efectos: true, descanso: 15, timbre: '' };
try { datos = { ...datos, ...JSON.parse(localStorage.getItem(CLAVE)) }; } catch (e) { /* sin almacenamiento: se juega igual */ }
const guardarDatos = () => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { } };
const llave = (m, a, n) => `${m.edad}/${a.id}/${n}`;
const logro = (m, a, n) => !!datos.logros[llave(m, a, n)];
const cuantos = (m, a) => [0, 1, 2].filter(n => logro(m, a, n)).length;
const aplicar = () => { Audio2.conf.voz = datos.voz; Audio2.conf.efectos = datos.efectos; Audio2.usarVoz(datos.timbre); };
aplicar();

const quieto = matchMedia('(prefers-reduced-motion: reduce)');
function chispas(el, n = 8) {
  if (quieto.matches || !el.isConnected) return;
  const r = el.getBoundingClientRect(), cs = Object.values(COLOR);
  for (let i = 0; i < n; i++) {
    const s = crear('', 'chispa', 'i'), a = Math.PI * 2 * i / n + Math.random(), d = r.width * .45 + 30 + Math.random() * 50;
    s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;background:${cs[i % cs.length]}`;
    document.body.append(s); setTimeout(() => s.remove(), 750);
  }
}
function confeti(caja) {
  if (quieto.matches) return;
  const cs = Object.values(COLOR);
  caja.append(...Array.from({ length: 50 }, () => { const s = crear('', 'papel', 'i'); s.style.cssText = `left:${Math.random() * 100}%;background:${azar(cs)};animation-delay:${Math.random() * .8}s;animation-duration:${2 + Math.random() * 1.8}s;--g:${Math.random() * 900 - 450}deg`; return s; }));
}

let limpiar = [];
const salir = () => { limpiar.forEach(f => f()); limpiar = []; Audio2.callar(); };
const ir = h => { if (location.hash === h) pintar(); else location.hash = h; };
const boton = (ic, txt, fn, clase = 'redondo') => { const b = crear(D.icono(ic), clase); b.setAttribute('aria-label', txt); b.title = txt; b.onclick = () => { Audio2.fx.toque(); fn(); }; return b; };

/* ---------- Portada ---------- */
function portada() {
  document.title = 'EmmaLuna, Aprende jugando';
  $app.className = 'portada';
  $app.innerHTML = `<svg class="cielo-fondo" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="700" cy="270" r="70" fill="#ffe66b"/><g fill="#fff" opacity=".8"><path d="M250 330a30 30 0 0 1 32-30 44 44 0 0 1 82-6 34 34 0 0 1 46 36zM700 130a24 24 0 0 1 26-24 36 36 0 0 1 66-4 28 28 0 0 1 38 28z"/></g><path d="M0 610Q320 480 700 600t500-70v270H0z" fill="#a8e06a"/><path d="M0 700q360-90 760-10t440-40v150H0z" fill="#79c843"/></svg>
  <header><h1><img src="img/logo.webp" width="873" height="875" alt="EmmaLuna, Aprende jugando. By ToloInks"></h1><p>¿Cuántos años tienes?</p></header><nav class="edades"></nav>`;
  const nav = $app.querySelector('nav');
  MUNDOS.forEach((m, i) => {
    const b = crear(`<span class="cabeza">${D.animal(m.animal)}</span><span class="torso"><b>${m.edad}</b><small>${m.edad === 1 ? 'año' : 'años'}</small></span>`, 'edad e' + m.edad);
    b.style.cssText = `--c:${m.color};--o:${m.oscuro};--i:${i}`; b.setAttribute('aria-label', `${m.edad} ${m.edad === 1 ? 'año' : 'años'}`);
    b.onclick = () => { Audio2.activar(); Audio2.fx.bien(); chispas(b.firstChild, 12); ir('#/' + m.edad); };
    nav.append(b);
  });
  $app.append(boton('adulto', 'Zona para adultos', puertaAdultos, 'redondo adultos'));
}

/* ---------- Mundo (actividades de una edad) ---------- */
function mundo(m) {
  document.title = `${m.nombre} · EmmaLuna`;
  $app.className = 'mundo'; $app.style.setProperty('--c', m.color); $app.style.setProperty('--o', m.oscuro);
  $app.innerHTML = D.paisaje(m.edad) + `<header class="barra-sup"></header><nav class="actividades"></nav>`;
  const h = $app.querySelector('header');
  h.append(boton('casa', 'Volver al inicio', () => ir('#/')), crear(`<span class="guia-cara">${D.animal(m.animal)}</span>${m.nombre}`, '', 'h1'), boton('album', 'Mi álbum', () => ir(`#/${m.edad}/album`)));
  const nav = $app.querySelector('nav'), prox = m.acts.find(a => cuantos(m, a) === 0);
  m.acts.forEach((a, i) => {
    const q = cuantos(m, a), b = crear(`<span class="dibujo d${i}"><span class="pic">${a.pic()}</span></span><span class="rotulo">${a.t}</span><span class="estrellas">${[0, 1, 2].map(n => `<i class="${logro(m, a, n) ? 'si' : ''}">${D.figura('estrella', logro(m, a, n) ? '#ffcb1f' : '#d5dbe0')}</i>`).join('')}</span>`, 'actividad' + (a === prox ? ' proxima' : ''));
    b.setAttribute('aria-label', `${a.t}, ${q} de 3 niveles completos`);
    b.onclick = () => { Audio2.activar(); Audio2.fx.toque(); const n = [0, 1, 2].find(n => !logro(m, a, n)); ir(`#/${m.edad}/${a.id}/${(n === undefined ? 0 : n) + 1}`); };
    nav.append(b);
  });
  Audio2.decir(`¿A qué quieres jugar?`);
}

/* ---------- Álbum ---------- */
const pegatina = (m, ia, n) => PEGATINAS[((m.edad - 1) * 7 + ia * 3 + n) % PEGATINAS.length];
function album(m) {
  document.title = 'Mi álbum · EmmaLuna';
  $app.className = 'album'; $app.style.setProperty('--c', m.color); $app.style.setProperty('--o', m.oscuro);
  let t = 0; const hojas = m.acts.flatMap((a, i) => [0, 1, 2].map(n => { const s = logro(m, a, n); t += s; return s ? `<button type="button" class="pega" style="--r:${(i * 7 + n * 5) % 13 - 6}deg" aria-label="Pegatina">${emo(pegatina(m, i, n))}</button>` : '<span class="pega vacia"></span>'; })).join('');
  $app.innerHTML = `<header class="barra-sup"></header><p class="nota">${t ? `Tienes ${t} de 18 pegatinas` : 'Juega y gana tu primera pegatina'}</p><div class="hojas">${hojas}</div>`;
  $app.querySelector('header').append(boton('atras', 'Volver', () => ir('#/' + m.edad)), crear('Mi álbum', '', 'h1'), crear('', 'hueco', 'span'));
  $app.querySelectorAll('button.pega').forEach(b => b.onclick = () => { anima(b, 'salta'); Audio2.fx.pop(); chispas(b); });
  Audio2.decir(t ? `¡Tienes ${t} ${t === 1 ? 'pegatina' : 'pegatinas'}!` : 'Juega y gana tu primera pegatina.');
}

/* ---------- Juego ---------- */
let inicioSesion = Date.now();
function juego(m, a, n) {
  document.title = `${a.t} · EmmaLuna`;
  const ia = m.acts.indexOf(a);
  $app.className = 'juego'; $app.style.setProperty('--c', m.color); $app.style.setProperty('--o', m.oscuro);
  $app.innerHTML = D.paisaje(m.edad) + `<header class="barra-sup"><div class="cuentas" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="100"><i></i></div></header><button type="button" class="consigna" aria-label="Repetir la instrucción"><span class="guia-cara">${D.animal(m.animal)}</span><span class="txt" aria-live="polite"></span>${D.icono('voz')}</button><section class="zona"></section>`;
  const h = $app.querySelector('header'), txt = $app.querySelector('.txt'), barra = $app.querySelector('.cuentas i');
  h.prepend(boton('atras', 'Volver a las actividades', () => ir('#/' + m.edad)));
  const niv = crear('', 'niveles', 'div');
  [0, 1, 2].forEach(k => { const b = crear(k + 1, 'nivel' + (k === n ? ' actual' : '') + (logro(m, a, k) ? ' hecho' : '')); b.setAttribute('aria-label', `Nivel ${k + 1}`); if (k === n) b.setAttribute('aria-current', 'true'); b.onclick = () => ir(`#/${m.edad}/${a.id}/${k + 1}`); niv.append(b); });
  h.append(niv);

  const relojes = new Set(); let vivo = true, repetir = () => { };
  limpiar.push(() => { vivo = false; relojes.forEach(clearTimeout); });
  const j = {
    zona: $app.querySelector('.zona'), nivel: n, act: a, chispas,
    alSalir: f => limpiar.push(f),
    tras(ms, f) { const t = setTimeout(() => { relojes.delete(t); if (vivo) f(); }, ms); relojes.add(t); },
    decir(t, f) { if (vivo) Audio2.decir(t, () => vivo && f && f()); },
    texto(t) { txt.textContent = t; },
    instruir(t, despues) { t = t || a.t; txt.textContent = t; repetir = () => j.decir(t, despues); repetir(); },
    avance(i, tot) { barra.style.width = i / tot * 100 + '%'; barra.parentNode.setAttribute('aria-valuenow', Math.round(i / tot * 100)); },
    rondas(lista, f) {
      let i = 0;
      const sig = () => {
        if (i >= lista.length) return j.fin();
        j.zona.innerHTML = ''; j.cerrado = false;
        f(lista[i], () => { j.avance(++i, lista.length); sig(); });
      };
      sig();
    },
    fin() { if (!vivo) return; vivo = false; celebrar(m, a, ia, n); }
  };
  $app.querySelector('.consigna').onclick = () => { if (!j.cerrado && !j.listo) repetir(); };
  const motor = typeof a.j === 'function' ? a.j(n) : a.j;
  JUEGOS[motor](j, a.n[n]());
}

function celebrar(m, a, ia, n) {
  salir();
  const nueva = !logro(m, a, n); datos.logros[llave(m, a, n)] = 1; guardarDatos();
  const cansado = datos.descanso && Date.now() - inicioSesion > datos.descanso * 60000;
  const c = crear(`<div class="premio"><span class="guia-cara">${D.animal(m.animal)}</span><span class="pega gran">${emo(pegatina(m, ia, n))}</span></div><h2>${nueva ? '¡Ganaste una pegatina!' : '¡Lo lograste otra vez!'}</h2><div class="acciones"></div>`, 'fiesta', 'div');
  c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Nivel completo'); c.style.setProperty('--c', m.color); c.style.setProperty('--o', m.oscuro);
  const ac = c.querySelector('.acciones'), sigA = n < 2 ? [a, n + 1] : [m.acts[(ia + 1) % m.acts.length], 0];
  const sigue = boton('sigue', 'Seguir jugando', () => { if (cansado) return descanso(m); ir(`#/${m.edad}/${sigA[0].id}/${sigA[1] + 1}`); }, 'redondo grande');
  ac.append(boton('repetir', 'Jugar otra vez', () => { if (cansado) return descanso(m); pintar(); }), sigue, boton('album', 'Ver mi álbum', () => ir(`#/${m.edad}/album`)));
  abrir(c); confeti(c); Audio2.fx.fiesta(); sigue.focus({ preventScroll: true });
  const t = setTimeout(() => Audio2.decir(nueva ? '¡Lo lograste! ¡Ganaste una pegatina!' : '¡Lo lograste otra vez!'), 900); limpiar.push(() => clearTimeout(t));
}
function descanso(m) {
  salir();
  const c = crear(`<span class="durmiendo">${D.cara('dormido')}</span><h2>¡Hora de descansar!</h2><p>Los animales van a dormir una siesta.<br>¿Vamos a saltar, bailar o tomar agua?</p><div class="acciones"></div>`, 'fiesta siesta', 'div');
  const listo = crear('Listo, adiós', 'pildora'), mas = crear('Seguir (persona adulta)', 'pildora suave');
  listo.onclick = () => { inicioSesion = Date.now(); ir('#/'); }; mas.onclick = () => pregunta(() => { inicioSesion = Date.now(); ir('#/' + m.edad); }, () => descanso(m));
  c.querySelector('.acciones').append(listo, mas); abrir(c);
  Audio2.decir('¡Hora de descansar! Los animales van a dormir una siesta. ¿Vamos a saltar, bailar o tomar agua?');
}

/* ---------- Adultos ---------- */
function abrir(c) { $capa.replaceChildren(c); $capa.className = 'abierta'; $app.inert = true; }
function cerrar() { $capa.replaceChildren(); $capa.className = ''; $app.inert = false; }
function pregunta(bien, mal) {
  const x = 3 + Math.random() * 6 | 0, y = 4 + Math.random() * 5 | 0, r = x * y;
  const c = crear(`<h2>Solo para personas adultas</h2><p>¿Cuánto es ${x} × ${y}?</p><div class="acciones"></div>`, 'hoja chica', 'div'); c.setAttribute('role', 'dialog');
  mezclar([r, r + x, r - y, r + 1]).forEach(v => { const b = crear(v, 'pildora'); b.onclick = () => v === r ? bien() : mal(); c.querySelector('.acciones').append(b); });
  c.prepend(boton('cerrar', 'Cerrar', mal, 'redondo cerrar')); abrir(c);
}
const puertaAdultos = () => pregunta(adultos, cerrar);
function adultos() {
  const op = (id, t, on) => `<label class="opcion" for="${id}"><span>${t}</span><input type="checkbox" id="${id}" ${on ? 'checked' : ''}></label>`;
  const c = crear(`<h2>Para mamás, papás y educadores</h2>
  <p>Jueguen en conjunto: nombra lo que aparece, imita los sonidos y busca lo mismo en la casa. Lo aprendido con la pantalla se afirma jugando fuera de ella.</p>
  <p><strong>Tiempo de pantalla.</strong> La Organización Mundial de la Salud no lo recomienda para niños y niñas de 1 año, y sugiere un máximo de una hora diaria entre los 2 y los 4 años; menos es mejor. A 1 año usa EmmaLuna solo a ratos muy breves y siempre en compañía.</p>
  ${Audio2.hayVoz() || Audio2.hayGrabada() ? '' : '<p class="aviso">Este dispositivo no tiene una voz en español. Las instrucciones se verán escritas; puedes instalar una voz en los ajustes de idioma del sistema.</p>'}
  <h3>Ajustes</h3>${op('o-voz', 'Voz que da las instrucciones', datos.voz)}${Audio2.voces().length || Audio2.hayGrabada() ? `<div class="opcion"><label for="o-timbre">Voz del juego</label><span class="par"><select id="o-timbre">${Audio2.hayGrabada() ? `<option value="-1" ${datos.timbre ? '' : 'selected'}>EmmaLuna (grabada)</option>` : ''}${Audio2.voces().map((v, i) => `<option value="${i}" ${(datos.timbre || !Audio2.hayGrabada()) && v === Audio2.voz() ? 'selected' : ''}></option>`).join('')}</select><button type="button" class="pildora suave" id="o-oir">Oír</button></span></div>` : ''}${op('o-efectos', 'Efectos de sonido', datos.efectos)}
  <label class="opcion" for="o-descanso"><span>Avisar que es hora de descansar</span><select id="o-descanso">${[[0, 'Nunca'], [10, 'A los 10 minutos'], [15, 'A los 15 minutos'], [20, 'A los 20 minutos'], [30, 'A los 30 minutos']].map(([v, t]) => `<option value="${v}" ${v === datos.descanso ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
  <h3>Qué se aprende y cuánto va</h3>${MUNDOS.map(m => `<details><summary>${m.edad} ${m.edad === 1 ? 'año' : 'años'}, ${m.nombre}<b>${m.acts.reduce((s, a) => s + cuantos(m, a), 0)} de 18</b></summary><ul>${m.acts.map(a => `<li><strong>${a.t}</strong> <em>${cuantos(m, a)} de 3</em><br>${a.obj}</li>`).join('')}</ul></details>`).join('')}
  <p>Las edades son una guía: cada niño y niña avanza a su ritmo, y puede jugar en cualquier mundo. Este juego no evalúa el desarrollo. Si algo te preocupa, consulta con su pediatra.</p>
  <p>El avance se guarda solo en este dispositivo. No hay publicidad, cuentas ni recolección de datos.</p>
  <button type="button" class="pildora suave" id="o-borrar">Borrar el avance</button>`, 'hoja', 'div');
  c.setAttribute('role', 'dialog'); c.prepend(boton('cerrar', 'Cerrar', () => { cerrar(); pintar(); }, 'redondo cerrar')); abrir(c);
  const tim = c.querySelector('#o-timbre'), oir = () => Audio2.decir('¡Hola! Vamos a jugar. ¿Dónde está el pato?');
  if (tim) {
    [...tim.options].forEach(o => { const v = Audio2.voces()[o.value]; if (!v) return; o.textContent = `${v.name.replace(/\s*\(.*$/, '')} (${v.lang})`; });
    tim.onchange = () => { datos.timbre = tim.value < 0 ? '' : Audio2.voces()[tim.value].voiceURI; aplicar(); guardarDatos(); oir(); };
    c.querySelector('#o-oir').onclick = oir;
  }
  c.onchange = () => { datos.voz = c.querySelector('#o-voz').checked; datos.efectos = c.querySelector('#o-efectos').checked; datos.descanso = +c.querySelector('#o-descanso').value; aplicar(); guardarDatos(); };
  const b = c.querySelector('#o-borrar'); b.onclick = () => { if (!b.seguro) { b.seguro = 1; b.textContent = 'Toca otra vez para borrar todo'; return; } datos.logros = {}; guardarDatos(); adultos(); };
}

/* ---------- Rutas ---------- */
function pintar() {
  salir(); cerrar(); scrollTo(0, 0);
  const [, e, id, n] = location.hash.split('/'), m = MUNDOS.find(x => x.edad === +e);
  if (!m) return portada();
  if (id === 'album') return album(m);
  const a = m.acts.find(x => x.id === id); if (!a) return mundo(m);
  juego(m, a, Math.min(2, Math.max(0, (+n || 1) - 1)));
}
addEventListener('hashchange', pintar);
addEventListener('pointerdown', () => { Audio2.activar(); Audio2.adelantar(); }, { passive: true });
addEventListener('contextmenu', e => { if (!e.target.closest('.hoja')) e.preventDefault(); });
addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) Audio2.callar(); });
pintar();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
