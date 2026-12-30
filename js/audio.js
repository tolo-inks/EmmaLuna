/* Voz grabada (carpeta voz/), con la voz del dispositivo como respaldo, y sonidos sintetizados. */
const Audio2 = (() => {
  const conf = { voz: true, efectos: true };
  let ctx, salida, vozEs, turno = 0;

  let preferida = '', lista = [];
  const puntos = v => {
    const l = v.lang.replace('_', '-').toLowerCase();
    let p = { 'es-cl': 6, 'es-mx': 5, 'es-us': 5, 'es-419': 5, 'es-ar': 4, 'es-co': 4, 'es-es': 2 }[l] || 3;
    const id = v.name + ' ' + v.voiceURI;
    if (/natural|neural|online|premium|siri/i.test(id)) p += 20;        // voces neuronales
    else if (/enhanced|mejorada|google/i.test(id)) p += 12;
    else if (/paulina|m[oó]nica|francisca|catalina|dalia/i.test(id)) p += 4;
    if (/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|abuel/i.test(id)) p -= 9; // las más robóticas de macOS
    return p;
  };
  const elegirVoz = () => {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    lista = vs.filter(v => /^es/i.test(v.lang)).sort((a, b) => puntos(b) - puntos(a));
    vozEs = lista.find(v => v.voiceURI === preferida) || lista[0];
  };
  if (window.speechSynthesis) {
    elegirVoz();
    speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', elegirVoz);
  }

  /* ---- Voz grabada ---- */
  const partir = t => (t.match(/[^.?!…]+[.?!…]*/g) || []).map(s => s.trim()).filter(Boolean);
  const clave = s => s.toLowerCase().replace(/^[¡¿\s]+/, '').replace(/[\s.…]+$/, '').replace(/!+/g, '!');
  const ruta = n => `voz/${String(Math.floor(n / 90) + 1).padStart(2, '0')}/${n}.m4a` /* 90 por carpeta: GitHub acepta menos de 100 por subida */, memoria = new Map();
  let sonando = null, etiqueta = null;
  const cargar = n => {
    if (!memoria.has(n)) {
      if (memoria.size > 80) memoria.delete(memoria.keys().next().value);
      memoria.set(n, fetch(ruta(n)).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); })
        .then(b => new Promise((si, no) => ctx.decodeAudioData(b, si, no))).catch(e => { memoria.delete(n); throw e; }));
    }
    return memoria.get(n);
  };
  // Devuelve los números de audio si TODAS las partes están grabadas
  const grabadas = t => {
    if (preferida || typeof VOZ === 'undefined') return null;
    const ns = partir(t).map(p => VOZ[clave(p)]);
    return ns.length && ns.every(n => n !== undefined) ? ns : null;
  };
  function tocarGrabadas(ns, mio, fin, falla) {
    if (location.protocol === 'file:') { // abierto con doble clic: no se puede usar fetch
      etiqueta = etiqueta || new Audio(); let i = 0;
      const sig = () => { if (mio !== turno) return; if (i >= ns.length) return fin(); etiqueta.src = ruta(ns[i++]); etiqueta.play().catch(() => mio === turno && falla()); };
      etiqueta.onended = () => setTimeout(sig, 120); return sig();
    }
    if (!activar()) return falla();
    Promise.all(ns.map(cargar)).then(bs => {
      if (mio !== turno) return;
      let t = ctx.currentTime + .02; const fuentes = bs.map(b => { const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = 1.5; s.buffer = b; s.connect(g).connect(salida); s.start(t); t += b.duration + .12; return s; });
      sonando = fuentes; fuentes[fuentes.length - 1].onended = () => { if (sonando === fuentes) { sonando = null; fin(); } };
    }).catch(() => mio === turno && falla());
  }
  // Guarda los audios en segundo plano para que respondan al instante y funcionen sin internet
  let adelantado = false;
  function adelantar() {
    if (adelantado || typeof VOZ === 'undefined' || !location.protocol.startsWith('http')) return; adelantado = true;
    if (navigator.connection && navigator.connection.saveData) return;
    const ns = [...new Set(Object.values(VOZ))]; let i = 0;
    const uno = () => { if (i < ns.length) fetch(ruta(ns[i++])).then(r => r.arrayBuffer()).then(uno, () => { }); };
    setTimeout(() => { for (let k = 0; k < 4; k++) uno(); }, 4000);
  }

  function callar() {
    turno++;
    if (sonando) { const f = sonando; sonando = null; f.forEach(s => { try { s.stop(); } catch (e) { } }); }
    if (etiqueta) etiqueta.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
  }

  // Llama a `luego` una sola vez cuando termina de hablar (o si la voz no responde).
  function decir(texto, luego) {
    callar();
    const mio = turno;
    let hecho = false;
    const fin = () => { if (hecho) return; hecho = true; clearTimeout(reloj); if (mio === turno && luego) luego(); };
    const ns = conf.voz && grabadas(texto), hay = conf.voz && (ns || (window.speechSynthesis && vozEs));
    const reloj = setTimeout(fin, hay ? 3000 + texto.length * 125 : 700 + texto.length * 35);
    if (!hay) return;
    // Voz del dispositivo: frase por frase, con respiro y entonación un poco distinta en cada una
    const partes = partir(texto);
    const hablar = i => {
      if (mio !== turno) return;
      if (i >= partes.length) return fin();
      const s = partes[i], u = new SpeechSynthesisUtterance(s);
      u.voice = vozEs; u.lang = vozEs.lang; u.rate = .94;
      u.pitch = s.includes('!') ? 1.06 : s.includes('?') ? 1.03 : 1;
      let sono = false; u.onstart = () => { sono = true; };
      // algunos navegadores dan la frase por terminada sin decirla: se deja tiempo para leerla
      u.onend = () => !sono ? setTimeout(fin, 700 + texto.length * 35) : setTimeout(() => hablar(i + 1), i < partes.length - 1 ? 180 : 0); u.onerror = fin;
      decir.actual = u; // evita que el navegador lo recolecte antes de terminar
      speechSynthesis.speak(u);
    };
    const respaldo = () => window.speechSynthesis && vozEs ? hablar(0) : setTimeout(fin, 700 + texto.length * 35);
    if (ns) tocarGrabadas(ns, mio, fin, respaldo); else hablar(0);
  }

  function activar() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return false;
      ctx = new C();
      salida = ctx.createDynamicsCompressor();
      const g = ctx.createGain(); g.gain.value = .55;
      salida.connect(g).connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume();
    return true;
  }

  function nota(f, t = 0, d = .3, tipo = 'sine', v = .35) {
    if (!conf.efectos || !activar()) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), i = ctx.currentTime + t;
    o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0, i); g.gain.linearRampToValueAtTime(v, i + .01);
    g.gain.exponentialRampToValueAtTime(.001, i + d);
    o.connect(g).connect(salida); o.start(i); o.stop(i + d + .05);
  }
  function ruido(d) {
    const b = ctx.createBuffer(1, ctx.sampleRate * d, ctx.sampleRate), c = b.getChannelData(0);
    for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = b; return s;
  }
  function golpe(f, d = .2, v = .5, t = 0) {
    if (!conf.efectos || !activar()) return;
    const s = ruido(d), q = ctx.createBiquadFilter(), g = ctx.createGain(), i = ctx.currentTime + t;
    q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .8;
    g.gain.setValueAtTime(v, i); g.gain.exponentialRampToValueAtTime(.001, i + d);
    s.connect(q).connect(g).connect(salida); s.start(i);
  }

  /* "Garganta" sintética: f y boca son curvas repartidas en la duración d.
     am = temblor de volumen (Hz), vib = vibrato [Hz, profundidad], aire = ruido. */
  function garganta({ t = 0, d, f, boca = [900, 900], q = 2, tipo = 'sawtooth', v = .6, am, vib, aire = 0 }) {
    const i = ctx.currentTime + t + .02, g = ctx.createGain(), filtro = ctx.createBiquadFilter();
    const curva = (p, xs) => { p.setValueAtTime(xs[0], i); xs.slice(1).forEach((x, k) => p.linearRampToValueAtTime(x, i + d * (k + 1) / (xs.length - 1))); };
    filtro.type = 'bandpass'; filtro.Q.value = q; curva(filtro.frequency, boca);
    const o = ctx.createOscillator(); o.type = tipo; curva(o.frequency, f);
    const cuerpo = ctx.createBiquadFilter(), gc = ctx.createGain();
    cuerpo.type = 'lowpass'; cuerpo.frequency.value = Math.max(...f) * 2.2; gc.gain.value = .35;
    o.connect(filtro); o.connect(cuerpo).connect(gc).connect(g);
    if (aire) { const s = ruido(d), ga = ctx.createGain(); ga.gain.value = aire; s.connect(ga).connect(filtro); s.start(i); }
    if (vib) { const l = ctx.createOscillator(), gl = ctx.createGain(); l.frequency.value = vib[0]; gl.gain.value = vib[1]; l.connect(gl).connect(o.frequency); l.start(i); l.stop(i + d); }
    g.gain.setValueAtTime(0, i); g.gain.linearRampToValueAtTime(v, i + Math.min(.06, d * .2));
    g.gain.setValueAtTime(v, i + d * .7); g.gain.linearRampToValueAtTime(0, i + d);
    const fin = ctx.createGain(); fin.gain.value = am ? .5 : 1;
    if (am) { const l = ctx.createOscillator(), gl = ctx.createGain(); l.frequency.value = am; gl.gain.value = .5; l.connect(gl).connect(fin.gain); l.start(i); l.stop(i + d); }
    filtro.connect(g).connect(fin).connect(salida); o.start(i); o.stop(i + d);
  }
  const rep = (n, paso, fn) => { for (let k = 0; k < n; k++) fn(k * paso, k); };
  const ANIMALES = {
    vaca: () => garganta({ d: 1.4, f: [105, 135, 130, 100], boca: [260, 520, 600, 380], q: 2.5, v: 1 }),
    perro: () => rep(2, .32, t => garganta({ t, d: .17, f: [260, 420, 190], boca: [600, 1100, 600], v: 1, aire: .5 })),
    gato: () => garganta({ d: .85, f: [480, 720, 660, 430], boca: [900, 2100, 1500, 700], q: 3, v: .8, vib: [6, 12] }),
    pato: () => rep(3, .27, t => garganta({ t, d: .19, f: [270, 240, 190], boca: [1300, 1100, 900], q: 5, v: 1, am: 45 })),
    pollito: () => rep(4, .2, t => garganta({ t, d: .11, f: [2700, 3900, 3100], boca: [3200, 3200], tipo: 'sine', v: .6 })),
    oveja: () => garganta({ d: 1, f: [330, 350, 320], boca: [900, 1300, 1000], q: 2, v: .9, am: 8, vib: [8, 14] }),
    cerdo: () => rep(3, .3, t => garganta({ t, d: .22, f: [95, 130, 85], boca: [500, 900, 500], v: 1, am: 30, aire: .9 })),
    caballo: () => garganta({ d: 1.2, f: [700, 1050, 800, 420], boca: [1400, 2000, 1500, 800], v: .7, am: 13, vib: [13, 70], aire: .15 }),
    leon: () => garganta({ d: 1.6, f: [70, 120, 95, 55], boca: [300, 750, 600, 220], q: 1, v: 1, am: 24, aire: 1.1 }),
    rana: () => rep(2, .42, t => garganta({ t, d: .3, f: [150, 210, 260], boca: [600, 1100, 1500], q: 3, v: 1, am: 38 })),
    abeja: () => garganta({ d: 1.2, f: [210, 240, 200, 235, 205], boca: [700, 900, 700], q: 1, v: .6, vib: [18, 10] }),
    elefante: () => garganta({ d: 1.1, f: [380, 820, 900, 560], boca: [900, 1700, 1800, 900], q: 2, v: .8, vib: [22, 40], aire: .3 }),
    mono: () => rep(5, .2, (t, k) => garganta({ t, d: .15, f: k % 2 ? [620, 800] : [360, 480], boca: [900, 1000], tipo: 'triangle', v: .9 })),
    buho: () => rep(2, .55, (t, k) => garganta({ t, d: k ? .6 : .3, f: [350, 390, 340], boca: [420, 420], tipo: 'sine', v: .9 }))
  };

  const fx = {
    toque: () => nota(520, 0, .12, 'triangle', .25),
    pop: () => { nota(420 + Math.random() * 500, 0, .1, 'sine', .4); golpe(1800, .06, .3); },
    bien: () => [523, 659, 784].forEach((f, i) => nota(f, i * .08, .35, 'triangle', .3)),
    casi: () => { nota(330, 0, .16, 'sine', .22); nota(294, .12, .22, 'sine', .2); },
    fiesta: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => nota(f, i * .11, .4, 'triangle', .3)),
    voltea: () => golpe(1200, .08, .25)
  };
  const INSTR = {
    tambor: () => { nota(110, 0, .35, 'sine', .8); golpe(200, .12, .5); },
    campana: () => [880, 1320, 2217].forEach(f => nota(f, 0, 1.3, 'sine', .16)),
    guitarra: () => [196, 247, 294, 392].forEach((f, i) => nota(f, i * .05, 1, 'triangle', .22)),
    trompeta: () => { activar() && conf.efectos && [[392, 0, .18], [523, .2, .5]].forEach(([f, t, d]) => garganta({ t, d, f: [f, f], boca: [1200, 1500], q: 1, v: .6 })); },
    maracas: () => [0, .14, .28, .36].forEach(t => golpe(6000, .08, .5, t)),
    piano: () => [262, 330, 392, 523].forEach((f, i) => nota(f, i * .12, .8, 'triangle', .3))
  };
  return {
    conf, decir, adelantar, grabadas, hayGrabada: () => typeof VOZ !== 'undefined', callar, activar, nota, fx,
    animal: n => { if (conf.efectos && ANIMALES[n] && activar()) ANIMALES[n](); },
    instrumento: n => INSTR[n] && INSTR[n](),
    hayVoz: () => !!vozEs, voces: () => lista, voz: () => vozEs, usarVoz: u => { preferida = u || ''; elegirVoz(); }
  };
})();
