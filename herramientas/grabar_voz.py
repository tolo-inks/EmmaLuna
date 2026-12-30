"""Graba las frases del juego con Piper (voz es_MX-claude-high) y crea voz/01…/*.m4a y js/voz.js.
Uso: python grabar_voz.py frases.json modelo.onnx ["frase" ...]   (con frases al final, regraba solo esas)
   (macOS: usa afconvert)"""
import json,re,sys,os,subprocess,tempfile,wave,shutil,warnings
from concurrent.futures import ThreadPoolExecutor
warnings.simplefilter('ignore')
import numpy as np
from piper import PiperVoice,SynthesisConfig
def clave(s):  # igual a `clave` en js/audio.js
    return re.sub(r'!+','!',re.sub(r'[\s.…]+$','',re.sub(r'^[¡¿\s]+','',s.lower())))
# Cómo pronunciar lo que la voz deletrearía o diría raro
DECIR={'tienes 1 pegatina!':'¡Tienes una pegatina!','rro':'Ro.','pe, rro!':'¡Pe, ro!','grrr!':'¡Groar!','bzzz!':'¡Bis, bis!','iiijii!':'¡Ji, ji, ji!','fuuuu!':'¡Fuu, fuu!','beee!':'¡Bee, bee!'}
frases={}
for f in json.load(open(sys.argv[1])):
    if re.search(r'¡¡|!!|\.!|\.\.',f): continue
    k=clave(f)
    if k and k not in frases: frases[k]=DECIR.get(k,f[0].upper()+f[1:] if f[0].isalpha() else f)
v=PiperVoice.load(sys.argv[2]); sr=v.config.sample_rate
solo={clave(x) for x in sys.argv[3:]}
if not solo: shutil.rmtree('voz',ignore_errors=True)
os.makedirs('voz',exist_ok=True); T=tempfile.mkdtemp(); mapa={}; dur={}
def grabar(t,lento):
    if t[-1] not in '.!?…': t+='.'
    a=np.concatenate([c.audio_float_array for c in v.synthesize(t,syn_config=SynthesisConfig(length_scale=lento,noise_scale=.6,noise_w_scale=.7))])
    e=np.convolve(np.abs(a),np.ones(220)/220,'same'); on=np.where(e>max(.012,e.max()*.04))[0]
    a=a[max(0,on[0]-600):on[-1]+1800]; n=min(500,len(a)//4); a[:n]*=np.linspace(0,1,n); a[-1500:]*=np.linspace(1,0,min(1500,len(a)))
    rms=np.sqrt(np.mean(a[np.abs(a)>.02]**2)); a=a*(.16/rms); return np.tanh(a*1.1)/1.1
for i,(k,t) in enumerate(sorted(frases.items())):
    mapa[k]=i
    if solo and k not in solo: continue
    corto=len(k)<8; tope=.35+.13*max(len(k),3)
    # las palabras muy cortas a veces salen alargadas: se repite y queda la toma más normal
    tomas=[grabar(t,1.18 if corto else 1.1) for _ in range(4 if corto else 1)]
    a=sorted(tomas,key=len)[len(tomas)//2] if corto else tomas[0]
    dur[k]=len(a)/sr
    with wave.open(f'{T}/{i}.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(a,-1,1)*32000).astype('<i2').tobytes())
def ruta(i):  # igual a `ruta` en js/audio.js: 90 audios por carpeta
    d=f'voz/{i//90+1:02d}'; os.makedirs(d,exist_ok=True); return f'{d}/{i}.m4a'
def conv(i): subprocess.run(['afconvert','-f','m4af','-d','aac','-b','40000',f'{T}/{i}.wav',ruta(i)],check=True)
with ThreadPoolExecutor(8) as ex: list(ex.map(conv,[mapa[k] for k in dur]))
shutil.rmtree(T)
open('js/voz.js','w').write('/* Generado por herramientas/grabar_voz.py: frase → número de audio en voz/ */\nconst VOZ = '+json.dumps(mapa,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(mapa),'frases',round(sum(dur.values())/60,1),'min')
r=sorted(((d/(.35+.075*len(k)),round(d,2),k) for k,d in dur.items()),reverse=True); print('más largas:',r[:12]); print('más cortas:',r[-12:])
