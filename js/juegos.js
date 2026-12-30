/* Motores de juego. Cada uno recibe j (zona, tras, decir, ronda, fin…) y el contenido del nivel. */
const crear = (html, clase = '', tag = 'button') => { const e = document.createElement(tag); if (tag === 'button') e.type = 'button'; e.className = clase; e.innerHTML = html; return e; };
const FELICITA = ['¡Muy bien!', '¡Eso es!', '¡Lo encontraste!', '¡Qué bien miraste!', '¡Genial!', '¡Lo lograste!'];
const anima = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };

// Calcula el mayor tamaño de ficha que cabe en la caja
function ajustar(j, caja, n, prop = 1, max = 300) {
  const f = () => {
    const W = caja.clientWidth, H = caja.clientHeight, g = Math.min(24, W * .035);
    let m = 0, col = 1;
    for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), t = Math.min((W - g * (c + 1)) / c, (H - g * (r + 1)) / r / prop, max); if (t > m + .5) { m = t; col = c; } }
    caja.style.setProperty('--t', Math.floor(m) + 'px'); caja.style.setProperty('--g', g + 'px'); caja.style.setProperty('--col', col);
  };
  const o = new ResizeObserver(f); o.observe(caja); j.alSalir(() => o.disconnect()); f();
}
const caja = (j, clase = 'grilla') => { const c = crear('', clase, 'div'); j.zona.append(c); return c; };

const JUEGOS = {
  /* Exploración libre: todo toque tiene premio, no existe el error */
  tocar(j, items) {
    const c = caja(j), vistos = new Set(); ajustar(j, c, items.length);
    j.instruir(j.act.di);
    items.forEach(i => {
      const b = crear(i.h, 'ficha ' + (i.clase || '')); b.setAttribute('aria-label', i.t);
      b.onclick = () => {
        if (j.listo) return;
        anima(b, 'salta'); j.chispas(b); Audio2.callar();
        const hablar = () => j.decir(i.di, revisar);
        if (i.son) { i.son(); j.turno = {}; const t = j.turno; j.tras(i.pausa, () => t === j.turno && hablar()); } else { j.turno = {}; Audio2.fx.toque(); hablar(); }
        const antes = vistos.size; vistos.add(i); b.classList.add('visto'); j.avance(vistos.size, items.length);
        // si sigue tocando sin parar, la voz nunca termina: el nivel se cierra igual
        if (vistos.size === items.length && antes < vistos.size) j.tras(3800, revisar);
      };
      c.append(b);
    });
    const revisar = () => { if (vistos.size === items.length && !j.listo) { j.listo = true; j.tras(500, j.fin); } };
  },

  burbujas(j, { que }) {
    const c = caja(j, 'cielo'), META = 12; let n = 0, serie = 0;
    j.instruir(j.act.di);
    const lanzar = () => {
      if (j.listo) return;
      if (c.childElementCount < 7) {
        const col = azar(Object.keys(COLOR)), an = azar(Object.keys(ANIMAL)), b = crear(que === 'animales' ? D.animal(an) : '', 'burbuja');
        const t = Math.max(88, Math.min(150, c.clientWidth * .2)) * (.9 + Math.random() * .35), carril = serie++ % 4;
        b.style.cssText = `padding:${t * .17}px;width:${t}px;height:${t}px;left:${(carril + .15 + Math.random() * .3) / 4 * Math.max(0, c.clientWidth - t) * 1.12}px;--c:${COLOR[que === 'colores' ? col : azar(['azul', 'rosado', 'verde', 'morado'])]};animation-duration:${7 + Math.random() * 3}s`;
        b.setAttribute('aria-label', 'burbuja');
        const pop = ev => {
          ev.preventDefault(); if (b.pop || j.listo) return; b.pop = 1;
          Audio2.fx.pop(); j.chispas(b); b.classList.add('reventada'); j.tras(250, () => b.remove());
          if (que === 'colores') j.decir(`¡${mayus(col)}!`); if (que === 'animales') { Audio2.animal(an); j.decir(mayus(ANIMAL[an][0])); }
          j.avance(++n, META); if (n >= META) { j.listo = true; j.tras(1100, j.fin); }
        };
        b.onpointerdown = pop; b.onclick = pop; b.onanimationend = e => e.animationName === 'sube' && b.remove();
        c.append(b);
      }
      j.tras(850, lanzar);
    };
    lanzar();
  },

  esconde(j, n) {
    const seq = tomar(Object.keys(ANIMAL), 4);
    j.rondas(seq, (k, sigue) => {
      const c = caja(j), bueno = Math.random() * n | 0; ajustar(j, c, n, 1.05, 380);
      j.instruir(`¿Dónde está ${ANIMAL[k][0]}?`);
      for (let i = 0; i < n; i++) {
        const b = crear(`<span class="oculto">${i === bueno ? D.animal(k) : emo('🦋')}</span><span class="mata">${D.arbusto()}</span>`, 'escondite' + (i === bueno ? ' aqui' : ''));
        b.setAttribute('aria-label', 'arbusto');
        b.onclick = () => {
          if (j.cerrado || b.classList.contains('abierto')) return; b.classList.add('abierto');
          if (i === bueno) { j.cerrado = true; Audio2.fx.bien(); Audio2.animal(k); j.chispas(b); j.decir(`¡Aquí está ${ANIMAL[k][0]}!`, () => j.tras(500, sigue)); }
          else { Audio2.fx.toque(); j.decir('¡Una mariposa! Sigue buscando.'); }
        };
        c.append(b);
      }
    });
  },

  piano(j, n) {
    if (Array.isArray(n)) return JUEGOS.tocar(j, n);
    const c = caja(j, 'xilofono'), F = [262, 294, 330, 349, 392, 440, 494, 523], cs = ['rojo', 'naranja', 'amarillo', 'verde', 'azul', 'morado', 'rosado', 'café'], META = 20; let q = 0;
    j.instruir(j.act.di);
    for (let i = 0; i < n; i++) {
      const b = crear('<i></i><i></i>', 'barra'), f = n === 5 ? [262, 294, 330, 392, 440][i] : F[i];
      b.style.cssText = `--c:${COLOR[cs[i]]};--h:${100 - i * (40 / n)}%`; b.setAttribute('aria-label', 'nota ' + (i + 1));
      const son = () => { Audio2.nota(f, 0, 1.1, 'triangle', .45); Audio2.nota(f * 4, 0, .25, 'sine', .08); anima(b, 'suena'); j.chispas(b, 4); if (j.listo) return; j.avance(++q, META); if (q >= META) { j.listo = true; j.tras(1500, j.fin); } };
      b.onpointerdown = son; b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); son(); } };
      c.append(b);
    }
  },

  elegir(j, rondas) {
    j.rondas(rondas, (r, sigue) => {
      let fallos = 0;
      if (r.vista) j.zona.append(crear(r.vista, 'vista', 'div'));
      const c = caja(j); ajustar(j, c, r.ops.length, 1, r.vista ? 230 : 320);
      const suena = () => r.sonido && Audio2.animal(r.sonido);
      j.instruir(r.di, () => { suena(); if (r.decirOps) j.tras(200, () => j.decir(r.ops.map(o => o.n.replace(/^¡.*, (.*)!$/, '$1').replace(/^(el|la) /, '')).join('. '))); });
      r.ops.forEach(o => {
        const b = crear(o.h, 'ficha'); b.setAttribute('aria-label', o.n.replace(/[¡!]/g, '')); o.b = b;
        b.onclick = () => {
          if (j.cerrado) return;
          if (o.ok) {
            j.cerrado = true; Audio2.fx.bien(); j.chispas(b, 14); b.classList.add('acierto'); c.classList.add('resuelto');
            j.decir((r.sonido ? mayus(o.n) + '. ' : /^¡/.test(o.n) ? o.n + ' ' : `¡${mayus(o.n)}! `) + azar(FELICITA), () => j.tras(350, sigue));
          } else {
            fallos++; Audio2.fx.casi(); anima(b, 'tiembla'); b.classList.add('gastada');
            j.decir(`${mayus(o.n)}. ${r.di}`, suena);
            if (fallos > 1 || r.ops.length < 3) r.ops.find(x => x.ok).b.classList.add('pista');
          }
        };
        c.append(b);
      });
    });
  },

  contar(j, [cants, elige]) {
    const cosas = ['🍎', '🐟', '🦆', '⭐', '🍓', '🐞', '🌸', '🍪'];
    j.rondas(cants.map((q, i) => ({ q, e: cosas[(i + j.nivel * 3) % cosas.length] })), ({ q, e }, sigue) => {
      let n = 0; const c = caja(j); ajustar(j, c, q, 1, 200);
      j.instruir('Toca y cuenta.');
      for (let i = 0; i < q; i++) {
        const b = crear(emo(e), 'cosa'); b.setAttribute('aria-label', 'contar');
        b.onclick = () => {
          if (b.n || j.cerrado) return; b.n = ++n; b.classList.add('contada'); b.append(crear(n, 'num', 'span')); Audio2.nota(330 + n * 55, 0, .3, 'triangle', .35); j.chispas(b, 5);
          if (n < q) return j.decir(NUM[n]);
          j.cerrado = true;
          j.decir(NUM[n] + '.', () => {
            if (!elige) return j.tras(200, () => { Audio2.fx.bien(); j.texto(`¡${mayus(NUM[q])}!`); j.decir(`¡Hay ${NUM[q]}! ${azar(FELICITA)}`, sigue); });
            const ops = mezclar([q, ...tomar([q - 2, q - 1, q + 1, q + 2].filter(x => x > 0 && x < 11), 2)]), f = crear('', 'numeros', 'div');
            j.zona.append(f); j.instruir('¿Cuántos hay?');
            ops.forEach(o => {
              const x = crear(`<span class="letra">${o}</span>`, 'ficha'); x.setAttribute('aria-label', o);
              x.onclick = () => {
                if (f.fin) return;
                if (o === q) { f.fin = 1; x.classList.add('acierto'); Audio2.fx.bien(); j.chispas(x, 14); j.decir(`¡${mayus(NUM[q])}! ${azar(FELICITA)}`, () => j.tras(300, sigue)); }
                else { Audio2.fx.casi(); anima(x, 'tiembla'); x.classList.add('gastada'); j.decir(`Ese es el ${NUM[o]}. ¿Cuántos hay?`); }
              };
              f.append(x);
            });
          });
        };
        c.append(b);
      }
    });
  },

  /* Arrastrar, o tocar la pieza y luego su lugar (más fácil para manos pequeñas) */
  arrastrar(j, cfg) {
    if (Array.isArray(cfg)) cfg = { destinos: mezclar(cfg).map(x => ({ id: x.id, h: x.hueco, n: x.n, unico: true })), piezas: mezclar(cfg) };
    const arriba = caja(j, 'grilla destinos'), abajo = caja(j, 'grilla piezas'); let elegida = null, puestas = 0;
    ajustar(j, arriba, cfg.destinos.length, 1, 230); ajustar(j, abajo, cfg.piezas.length, 1, 170);
    j.instruir(j.act.di);
    const marcar = b => { elegida && elegida.classList.remove('elegida'); elegida = b; b && b.classList.add('elegida'); arriba.classList.toggle('espera', !!b); };
    const poner = (b, d) => {
      if (b.puesta) return;
      if (b.p.id !== d.d.id) {
        Audio2.fx.casi(); anima(d, 'tiembla'); b.style.transform = ''; b.fallos = (b.fallos || 0) + 1;
        j.decir(d.d.unico ? `Ahí va ${d.d.n}. Prueba en otro lugar.` : `Ese es ${d.d.n}. Prueba en otro.`);
        if (b.fallos > 1) [...arriba.children].find(x => x.d.id === b.p.id).classList.add('pista');
        return;
      }
      b.puesta = true; marcar(null); b.style.transform = ''; [...arriba.children].forEach(x => x.classList.remove('pista'));
      const copia = crear(b.innerHTML, d.d.unico ? 'encajada' : 'dentro', 'span');
      if (!d.d.unico) { const k = d.querySelectorAll('.dentro').length; copia.style.left = 14 + k % 3 * 24 + '%'; copia.style.top = (k > 2 ? -14 : 2) + '%'; }
      d.append(copia); b.classList.add('puesta'); b.disabled = true;
      Audio2.fx.bien(); j.chispas(d, 10); j.avance(++puestas, cfg.piezas.length);
      const ult = puestas === cfg.piezas.length; if (ult) j.listo = true;
      j.decir(d.d.unico ? `¡${mayus(b.p.n)}!` : mayus(b.p.n), ult ? () => j.tras(500, j.fin) : null);
    };
    cfg.destinos.forEach(d => { const e = crear(d.h, 'destino'); e.d = d; e.setAttribute('aria-label', 'lugar para ' + d.n); e.onclick = () => elegida ? poner(elegida, e) : (Audio2.fx.toque(), j.decir(mayus(d.n))); arriba.append(e); });
    cfg.piezas.forEach(p => {
      const b = crear(p.h, 'pieza'); b.p = p; b.setAttribute('aria-label', p.n.replace(/[¡!]/g, '')); let x0, y0, movio, id = null;
      b.onpointerdown = e => { if (b.puesta || id !== null) return; id = e.pointerId; b.setPointerCapture(id); x0 = e.clientX; y0 = e.clientY; movio = false; };
      b.onpointermove = e => {
        if (e.pointerId !== id) return; const dx = e.clientX - x0, dy = e.clientY - y0;
        if (!movio && Math.hypot(dx, dy) > 10) { movio = true; marcar(b); b.classList.add('volando'); }
        if (movio) b.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`;
      };
      const soltar = e => {
        if (e.pointerId !== id) return; id = null; if (!movio) return; b.classList.remove('volando'); b.saltaClick = true; setTimeout(() => b.saltaClick = false, 60);
        const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const cerca = [...arriba.children].map(d => { const q = d.getBoundingClientRect(); return [Math.hypot(q.left + q.width / 2 - cx, q.top + q.height / 2 - cy) / q.width, d]; }).sort((a, z) => a[0] - z[0])[0];
        if (e.type === 'pointerup' && cerca[0] < .85) poner(b, cerca[1]); else b.style.transform = '';
      };
      b.onpointerup = soltar; b.onpointercancel = soltar;
      b.onclick = () => { if (b.puesta || b.saltaClick) return; if (cfg.directo) return poner(b, arriba.firstChild); Audio2.fx.toque(); marcar(b); j.decir(mayus(p.n)); };
      abajo.append(b);
    });
  },

  memoria(j, pares) {
    const c = caja(j), ks = tomar(Object.keys(ANIMAL), pares), cartas = mezclar([...ks, ...ks]); let abierta = null, ok = 0;
    ajustar(j, c, cartas.length, 1, 220); j.instruir(j.act.di);
    cartas.forEach(k => {
      const b = crear(`<span class="dorso">${D.figura('estrella', '#ffcb1f')}</span><span class="frente">${D.animal(k)}</span>`, 'carta'); b.setAttribute('aria-label', 'carta tapada');
      b.onclick = () => {
        if (j.cerrado || b.classList.contains('vuelta')) return;
        b.classList.add('vuelta'); b.setAttribute('aria-label', ANIMAL[k][0]); Audio2.fx.voltea();
        if (!abierta) { abierta = b; b.k = k; return j.decir(mayus(ANIMAL[k][0])); }
        const a = abierta; abierta = null;
        if (a.k === k) {
          [a, b].forEach(x => { x.classList.add('par'); j.chispas(x, 8); }); Audio2.fx.bien(); Audio2.animal(k); j.avance(++ok, pares);
          if (ok === pares) j.listo = j.cerrado = true;
          j.decir(`¡Dos iguales! ${mayus(ANIMAL[k][0])}`, ok === pares ? () => j.tras(400, j.fin) : null);
        } else { j.cerrado = true; j.decir(mayus(ANIMAL[k][0])); j.tras(1500, () => { [a, b].forEach(x => { x.classList.remove('vuelta'); x.setAttribute('aria-label', 'carta tapada'); }); j.cerrado = false; }); }
      };
      c.append(b);
    });
  },

  trazar(j, lista) {
    j.rondas(lista, (t, sigue) => {
      const P = (d, k) => `<path class="${k}" d="${d}"/>`;
      const c = crear(`<svg viewBox="-10 -8 120 136" tabindex="0" role="img" aria-label="Trazar ${t.n}">${t.t.map(d => P(d, 'via')).join('')}${t.t.map(d => P(d, 'eje')).join('')}${t.t.map(d => P(d, 'tinta')).join('')}<circle class="meta" r="6"/><g class="guia"><circle r="11"/><path d="M-3 -5L4 0L-3 5"/></g></svg>`, 'pizarra', 'div');
      j.zona.append(c);
      const s = c.firstChild, tintas = [...s.querySelectorAll('.tinta')], guia = s.querySelector('.guia'), meta = s.querySelector('.meta'); let k = 0, pos = 0, baja = false, L, pts;
      const dibuja = () => {
        const p = pts[pos], q = pts[Math.min(pos + 1, pts.length - 1)], r = pts[Math.max(0, pos - 1)], a = q === p ? [r, p] : [p, q];
        guia.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) * 180 / Math.PI})`);
        tintas[k].style.strokeDashoffset = L * (1 - pos / (pts.length - 1));
      };
      const cargar = () => {
        L = tintas[k].getTotalLength(); const n = Math.ceil(L / 3); pts = Array.from({ length: n + 1 }, (_, i) => tintas[k].getPointAtLength(L * i / n)); pos = 0;
        tintas[k].style.cssText = `stroke-dasharray:${L} ${L + 20};visibility:visible`; const u = pts[n]; meta.setAttribute('cx', u.x); meta.setAttribute('cy', u.y); dibuja();
      };
      const avanza = m => {
        pos = m; dibuja();
        if (pos < pts.length - 2) return;
        pos = pts.length - 1; dibuja(); Audio2.nota(523 + k * 130, 0, .3, 'triangle', .35);
        if (++k < t.t.length) return cargar();
        k--; j.cerrado = true; guia.style.display = meta.style.display = 'none'; c.classList.add('hecho'); j.chispas(c, 18); Audio2.fx.bien();
        j.decir(`¡${mayus(t.n)}! ${azar(FELICITA)}`, () => j.tras(300, sigue));
      };
      const mover = e => {
        if (!baja || j.cerrado) return; e.preventDefault();
        const m = s.getScreenCTM(), x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d; let mejor = -1, dm = 19;
        // solo mira un poco adelante: obliga a seguir la dirección, pero perdona el pulso
        for (let i = pos; i <= Math.min(pos + 9, pts.length - 1); i++) { const d = Math.hypot(pts[i].x - x, pts[i].y - y); if (d <= dm) { dm = d; mejor = i; } }
        if (mejor > pos) avanza(mejor);
      };
      s.onpointerdown = e => { baja = true; s.setPointerCapture(e.pointerId); mover(e); }; s.onpointermove = mover; s.onpointerup = s.onpointercancel = () => baja = false;
      s.onkeydown = e => { if ((e.key === ' ' || e.key.startsWith('Arrow')) && !j.cerrado) { e.preventDefault(); avanza(Math.min(pos + 3, pts.length - 1)); } };
      cargar(); j.instruir(`Sigue el camino con tu dedo: ${t.n}.`);
    });
  },

  silabas(j, lista) {
    j.rondas(lista, (e, sigue) => {
      const { s, t } = pal(e); let n = 0;
      j.zona.append(crear(emo(e), 'vista', 'div'));
      const f = crear(s.map(x => `<b>${x}</b>`).join(''), 'silabas', 'div'); j.zona.append(f);
      const c = caja(j); ajustar(j, c, 1, 1, 280); const b = crear(D.tambor(), 'tambor'); b.setAttribute('aria-label', 'tambor'); c.append(b);
      j.instruir(`${mayus(t)}. Toca el tambor una vez por cada sílaba.`);
      b.onclick = () => {
        if (j.cerrado) return; Audio2.instrumento('tambor'); anima(b, 'salta'); f.children[n].classList.add('dicha'); j.decir(s[n]); n++;
        if (n < s.length) return;
        j.cerrado = true; j.tras(1100, () => { Audio2.fx.bien(); j.chispas(f, 14); j.decir(`¡${mayus(t)}! ${mayus(NUM[n])} ${n > 1 ? 'sílabas' : 'sílaba'}.`, () => j.tras(300, sigue)); });
      };
    });
  },

  cuerpo(j, pide) {
    const Z = { pelo: ['el pelo', [[22, 2, 56, 15]]], ojos: ['los ojos', [[27, 27, 46, 13]]], nariz: ['la nariz', [[41, 38, 18, 7]]], boca: ['la boca', [[34, 45, 32, 11]]], orejas: ['las orejas', [[4, 26, 17, 16], [79, 26, 17, 16]]], panza: ['la guatita', [[32, 59, 36, 20]]], manos: ['las manos', [[2, 70, 24, 16], [74, 70, 24, 16]]], pies: ['los pies', [[14, 86, 72, 13]]] };
    const c = crear(`<div class="nino">${D.cuerpo()}</div>`, 'cuerpo', 'div'), nino = c.firstChild, toques = {}; j.zona.append(c);
    let actual = null, alTocar;
    Object.entries(Z).forEach(([k, [n, zs]]) => zs.forEach(z => {
      const b = crear('', 'parte'); b.style.cssText = `left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%`; b.setAttribute('aria-label', n); b.k = k;
      b.onclick = () => alTocar(k, n, b); nino.append(b);
    }));
    const luz = k => nino.querySelectorAll('.parte').forEach(b => b.classList.toggle('luz', b.k === k));
    if (!pide) {
      const total = Object.keys(Z).length; j.instruir('¡Toca el cuerpo!');
      alTocar = (k, n, b) => { if (j.listo) return; Audio2.fx.toque(); luz(k); j.chispas(b); toques[k] = 1; const q = Object.keys(toques).length; j.avance(q, total); if (q === total) j.listo = true; j.decir(mayus(n), j.listo ? () => j.tras(400, j.fin) : null); };
      return;
    }
    let i = 0; const orden = mezclar(pide), pedir = () => { actual = orden[i]; j.cerrado = false; luz(null); j.instruir(`¿Dónde ${/^los|^las/.test(Z[actual][0]) ? 'están' : 'está'} ${Z[actual][0]}?`); };
    let fallos = 0;
    alTocar = (k, n, b) => {
      if (j.cerrado) return;
      if (k !== actual) { Audio2.fx.casi(); j.decir(`Ahí ${/^los|^las/.test(n) ? 'están' : 'está'} ${n}. Busca ${Z[actual][0]}.`); if (++fallos > 1) luz(actual); return; }
      j.cerrado = true; fallos = 0; luz(k); Audio2.fx.bien(); j.chispas(b, 12); j.avance(++i, orden.length);
      j.decir(`¡${mayus(n)}! ${azar(FELICITA)}`, () => i === orden.length ? j.fin() : j.tras(300, pedir));
    };
    pedir();
  }
};
