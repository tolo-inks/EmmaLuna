window.reunir=async(url)=>{
const F=new Set(),P=t=>(t.match(/[^.?!…]+[.?!…]*/g)||[]).map(s=>s.trim()).filter(Boolean).forEach(s=>F.add(s));window._F=F;window._P=P;
const M=mayus;FELICITA.forEach(P);
for(const m of MUNDOS)for(const a of m.acts){P(a.di||a.t);for(let n=0;n<3;n++){const j=typeof a.j==='function'?a.j(n):a.j;
 for(let k=0;k<(j==='elegir'?400:j==='silabas'?200:20);k++){const d=a.n[n]();
 if(j==='elegir')d.forEach(r=>{P(r.di);r.ops.forEach(o=>{P(o.n);P(M(o.n)+'.');P(`¡${M(o.n)}!`)});if(r.decirOps)r.ops.forEach(o=>P(o.n.replace(/^¡.*, (.*)!$/,'$1').replace(/^(el|la) /,'')+'.'))});
 if((j==='tocar'||j==='piano')&&Array.isArray(d))d.forEach(i=>P(i.di));
 if(j==='trazar')d.forEach(t=>{P(`Sigue el camino con tu dedo: ${t.n}.`);P(`¡${M(t.n)}!`)});
 if(j==='silabas')d.forEach(e=>{const{s,t}=pal(e);P(`${M(t)}. Toca el tambor una vez por cada sílaba.`);s.forEach(P);P(`¡${M(t)}! ${M(NUM[s.length])} ${s.length>1?'sílabas':'sílaba'}.`)});
 if(j==='arrastrar'){const u=Array.isArray(d);(u?d:d.piezas).forEach(p=>{P(M(p.n));P(`¡${M(p.n)}!`)});(u?d:d.destinos).forEach(x=>{P(M(x.n));P(u?`Ahí va ${x.n}. Prueba en otro lugar.`:`Ese es ${x.n}. Prueba en otro.`)})}
 }}}
Object.keys(COLOR).forEach(c=>P(`¡${M(c)}!`));
Object.values(ANIMAL).forEach(([n])=>{P(M(n));P(`¿Dónde está ${n}?`);P(`¡Aquí está ${n}!`)});P('¡Una mariposa! Sigue buscando.');P('¡Dos iguales!');
NUM.slice(1).forEach(n=>{P(n);P(n+'.');P(`¡Hay ${n}!`);P(`Ese es el ${n}.`);P(`¡${M(n)}!`)});P('Toca y cuenta.');P('¿Cuántos hay?');P('¡Toca el cuerpo!');
['el pelo','los ojos','la nariz','la boca','las orejas','la guatita','las manos','los pies'].forEach(n=>{const e=/^(los|las)/.test(n)?'están':'está';P(M(n));P(`¡${M(n)}!`);P(`¿Dónde ${e} ${n}?`);P(`Ahí ${e} ${n}.`);P(`Busca ${n}.`)});
P('¿A qué quieres jugar?');for(let t=1;t<19;t++)P(`¡Tienes ${t} ${t===1?'pegatina':'pegatinas'}!`);P('Juega y gana tu primera pegatina.');
P('¡Lo lograste! ¡Ganaste una pegatina!');P('¡Lo lograste otra vez!');P('¡Hora de descansar! Los animales van a dormir una siesta. ¿Vamos a saltar, bailar o tomar agua?');P('¡Hola! Vamos a jugar.');
const L=[...F];if(url)await fetch(url,{method:'POST',mode:'no-cors',body:JSON.stringify(L)});return L.length};
