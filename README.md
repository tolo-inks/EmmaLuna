# EmmaLuna

<img src="img/logo.webp" alt="EmmaLuna, Aprende jugando. By ToloInks" width="320">

Plataforma web de juegos de aprendizaje para niños y niñas de 1 a 5 años, en español. Funciona en computador, tablet y celular. No necesita instalación, cuentas ni internet después de la primera visita, y no tiene publicidad.

## Qué incluye

Cinco mundos, uno por edad, con 6 actividades cada uno y 3 niveles por actividad (90 niveles).

| Edad | Mundo | Actividades |
| --- | --- | --- |
| 1 año | El nido | Burbujas, Animales, ¿Dónde está?, Música, A guardar, Mis cosas |
| 2 años | La huerta | Colores, ¿Quién suena?, Mi cuerpo, Grande y chico, Encajar, Encuentra |
| 3 años | La laguna | Contar hasta 5, Figuras, Sombras, Emociones, Ordenar, Memoria |
| 4 años | La selva | Vocales, Hasta diez, ¿Qué sigue?, Trazos, Más y menos, Memoria |
| 5 años | La sabana | Primera letra, Sílabas, Rimas, Escribir, Sumar, En orden |

- Instrucciones habladas con voz grabada (carpeta `voz/`), igual en todos los dispositivos. En la zona para adultos se puede cambiar por la voz del dispositivo.
- El error no castiga: se nombra lo que se tocó y, si hace falta, se muestra una pista.
- Cada nivel terminado entrega una pegatina para el álbum.
- Zona para adultos (protegida con una multiplicación): objetivos, avance, sonido y aviso de descanso.

## Probarlo en tu computador

Abre `index.html` con doble clic, o levanta un servidor local:

```bash
python3 -m http.server 8765
```

y entra a <http://localhost:8765>.

## Publicarlo gratis con GitHub Pages

1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta, incluido `.nojekyll`.
   No subas `FUENTES/`: el juego no la usa. GitHub acepta menos de 100 archivos por subida en la web, así que sube las carpetas de `voz/` de a una (o usa GitHub Desktop, que sube todo junto).
2. En el repositorio, entra a **Settings → Pages**.
3. En **Source** elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`, y guarda.
4. En unos minutos GitHub mostrará la dirección del sitio.

En celular o tablet, abre esa dirección y usa «Agregar a pantalla de inicio» para que quede como una app.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `js/datos.js` | Palabras, mundos, actividades y niveles. Es el archivo que se edita para agregar contenido. |
| `js/juegos.js` | Los motores de juego (elegir, contar, arrastrar, memoria, trazar…). |
| `js/dibujos.js` | Ilustraciones SVG propias. |
| `voz/`, `js/voz.js` | Las 1.068 frases grabadas (en subcarpetas de hasta 90) y su índice. |
| `js/audio.js` | Reproduce la voz y crea los sonidos. |
| `herramientas/` | Para volver a grabar las frases si cambias textos. No es parte del juego. |
| `js/app.js` | Navegación, progreso, premios y zona de adultos. |
| `css/estilos.css` | Diseño y adaptación a pantallas. |
| `sw.js` | Uso sin internet. |

## En qué se basa

- Hitos del desarrollo de los CDC: [1 año](https://www.cdc.gov/act-early/milestones/1-year.html), [2 años](https://www.cdc.gov/act-early/milestones/2-years.html), [3 años](https://www.cdc.gov/act-early/milestones/3-years.html), [4 años](https://www.cdc.gov/act-early/milestones/4-years.html), [5 años](https://www.cdc.gov/act-early/milestones/5-years.html).
- [Bases Curriculares de la Educación Parvularia, Mineduc Chile](https://www.curriculumnacional.cl/614/articles-69957_bases.pdf): conciencia fonológica, patrones y cuantificadores.
- [Tamaño de botones para niños pequeños, Nielsen Norman Group](https://www.nngroup.com/articles/children-ux-physical-development/).
- [Recomendaciones de tiempo de pantalla, OPS/OMS](https://www.paho.org/es/noticias/24-4-2019-para-crecer-sanos-ninos-tienen-que-pasar-menos-tiempo-sentados-jugar-mas): no se recomienda a 1 año; máximo una hora diaria de 2 a 4 años.

La distribución de actividades por edad es una propuesta propia a partir de esas fuentes. No es una herramienta de evaluación del desarrollo.

## Voz

Las frases se grabaron con [Piper](https://github.com/OHF-Voice/piper1-gpl) y la voz `es_MX-claude-high` (Apache 2.0, según su ficha en [piper-voices](https://huggingface.co/rhasspy/piper-voices)). Una frase nueva que no esté grabada se dice con la voz del dispositivo.

Para grabar de nuevo: reúne las frases con `herramientas/reunir_frases.js` en la consola del navegador, guárdalas en `herramientas/frases.json`, ejecuta `python herramientas/grabar_voz.py herramientas/frases.json modelo.onnx` desde la carpeta del proyecto y sube el número de `VOCES` en `sw.js`.
