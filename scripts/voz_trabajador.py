#!/usr/bin/env python3
"""Trabajador de voz de ELEnautas: convierte texto en audio con Piper (voces neuronales libres).

Lo arranca el servidor de Node. Lee peticiones JSON por la entrada estándar, una por línea:
  {"id": "...", "voz": "es_ES-sharvard-medium", "hablante": 1, "texto": "...", "salida": "/ruta/a.wav", "velocidad": 1.0}
y responde por la salida estándar con {"id": "...", "ok": true} o {"id": "...", "ok": false, "error": "..."}.
Cada voz se carga una sola vez y se queda en memoria.
"""
import json, sys, os, wave, warnings
warnings.filterwarnings('ignore')
try:
    from piper_tts import PiperVoice, SynthesisConfig
except Exception:
    from piper import PiperVoice, SynthesisConfig

CARPETA = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'voz')
VOCES = {}

def voz(nombre):
    if nombre not in VOCES:
        modelo = os.path.join(CARPETA, nombre + '.onnx')
        if not os.path.isfile(modelo):
            raise FileNotFoundError('No está la voz ' + nombre)
        VOCES[nombre] = PiperVoice.load(modelo)
    return VOCES[nombre]

def config(hablante, escala, ruido, ruido_dur, pausa):
    # Algunas versiones de Piper no aceptan todos los parámetros: se prueba de más a menos
    for extra in ({'noise_scale': ruido, 'noise_w_scale': ruido_dur}, {'noise_scale': ruido}, {}):
        try:
            return SynthesisConfig(speaker_id=hablante, length_scale=escala, sentence_silence=pausa, **extra)
        except TypeError:
            continue
    return SynthesisConfig(speaker_id=hablante, length_scale=escala)

print(json.dumps({'listo': True}), flush=True)
for linea in sys.stdin:
    linea = linea.strip()
    if not linea:
        continue
    pid = None
    try:
        p = json.loads(linea)
        pid = p.get('id')
        v = voz(str(p['voz']))
        pr = p.get('prosodia') or {}
        vel = max(0.6, min(1.5, float(p.get('velocidad') or 1.0)))
        cfg = config(p.get('hablante'), float(pr.get('lento') or 1.0) / vel, float(pr.get('ruido') or 0.667), float(pr.get('ruidoDuracion') or 0.8), float(pr.get('pausa') or 0.25))
        tmp = p['salida'] + '.parcial'
        with wave.open(tmp, 'wb') as wf:
            v.synthesize_wav(str(p['texto'])[:1200], wf, syn_config=cfg)
        os.replace(tmp, p['salida'])
        print(json.dumps({'id': pid, 'ok': True}), flush=True)
    except Exception as e:
        print(json.dumps({'id': pid, 'ok': False, 'error': str(e)[:200]}), flush=True)
