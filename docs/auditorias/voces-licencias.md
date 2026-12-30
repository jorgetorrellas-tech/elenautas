# Licencias de las voces españolas de Piper (rhasspy/piper-voices)

Fecha de la revisión: 2026-12-13. Fuentes: `voices.json` (https://huggingface.co/rhasspy/piper-voices/raw/main/voices.json) y el MODEL_CARD de cada voz (URL raw en cada fila). Esto no es asesoramiento legal.

## 1. Inventario completo (9 voces `es_*` en voices.json)

| Voz (id / ruta HF) | 1. Dataset y licencia | 2. Base del entrenamiento | 3. Sexo / acento | 4. Calidad / tamaño .onnx | 5. Veredicto |
|---|---|---|---|---|---|
| **es_AR-daniela-high** `es/es_AR/daniela/high/` | OpenSLR 61 (https://www.openslr.org/61/), CC BY-SA 4.0, (c) Google | **Ajuste fino desde en_US lessac (high)**: "Finetuned from U.S. English lessac voice (high quality)" | Femenino según el nombre; el card no lo declara. Argentina (OpenSLR 61: voluntarios de Buenos Aires) | high, 114.199.011 B (~114 MB) | **Contaminada**: la base lessac usa datos Blizzard 2013, solo para investigación |
| es_ES-carlfm-x_low `es/es_ES/carlfm/x_low/` | carlfm01/my-speech-datasets (https://github.com/carlfm01/my-speech-datasets), "Public domain" | **Desde cero** ("Trained from scratch") | Sin verificar (la fuente no lo indica). España según el código | x_low (16 kHz), 28.130.791 B (~28 MB) | Limpia en papel. El origen del audio no está documentado (dice que se alineó con el reconocimiento de voz de Windows) |
| **es_ES-davefx-medium** `es/es_ES/davefx/medium/` | OHF-Voice/voice-datasets (https://github.com/OHF-Voice/voice-datasets), CC0 | Ajuste fino desde **nl_BE rdh medium** (CC0), que se entrenó desde cero (card de rdh: https://huggingface.co/rhasspy/piper-voices/raw/main/nl/nl_BE/rdh/medium/MODEL_CARD, CC0 1.0, dataset https://github.com/r-dh/dutch-vl-tts) | Probablemente masculino (dataset "dave"); no se declara. España | medium, 63.221.984 B (~63 MB) | **Limpia** (CC0 → CC0) |
| es_ES-mls_10246-low `es/es_ES/mls_10246/low/` | OpenSLR 94 (MLS, http://www.openslr.org/94/), CC BY 4.0 | Ajuste fino desde **en_US ryan low**. El card de ryan (https://huggingface.co/rhasspy/piper-voices/raw/main/en/en_US/ryan/low/MODEL_CARD) da **CC BY-NC-SA 4.0** (RyanSpeech) | Sin verificar. España según el código | low (16 kHz), 63.104.526 B (~63 MB) | **Contaminada** por una base no comercial (NC) |
| es_ES-mls_9972-low `es/es_ES/mls_9972/low/` | OpenSLR 94, CC BY 4.0 | Ajuste fino desde **en_US ryan low** (CC BY-NC-SA 4.0) | Sin verificar. España según el código | low (16 kHz), 63.104.526 B (~63 MB) | **Contaminada** por una base no comercial (NC) |
| **es_ES-sharvard-medium** `es/es_ES/sharvard/medium/` (2 hablantes: M=0, F=1) | Sharvard corpus, Edinburgh DataShare (https://datashare.ed.ac.uk/handle/10283/574). Licencia CC BY 3.0 según el card y DataCite (https://api.datacite.org/dois/10.7488/ds/133: "Creative Commons Attribution 3.0 Unported-CC-BY") | Ajuste fino desde **en_US hifi_tts_92 medium** (Cori Samuel). Esa base se entrenó **desde cero** con Hi-Fi TTS, OpenSLR 109, CC BY 4.0 (card: https://huggingface.co/datasets/rhasspy/piper-checkpoints/raw/main/en/en_US/hifi_tts_92/medium/MODEL_CARD; dataset: https://www.openslr.org/109/) | Un hombre y una mujer, "native Spanish talkers". El país no está declarado (lo publica la Univ. del País Vasco, España) | medium, 76.753.841 B (~77 MB) | **Limpia**. Hay que atribuir (CC BY 3.0 y CC BY 4.0) |
| **es_MX-ald-medium** `es/es_MX/ald/medium/` | https://huggingface.co/datasets/rmcpantoja/Ald_Mexican_Spanish_speech_dataset, Unlicense (http://unlicense.org) | Ajuste fino desde **nl_BE rdh medium** (CC0, desde cero) | Hablante "Aldo": masculino por el nombre, no declarado. México | medium, 63.221.984 B (~63 MB) | **Limpia** (Unlicense → CC0). El dataset no documenta de dónde sale el audio |
| es_MX-ald-x_low `es/es_MX/ald/x_low/` | Audio sintético generado con es_MX-ald-medium; frases de Tatoeba (https://tatoeba.org/en/downloads). El card **no tiene línea de licencia** | Desde cero, con audio sintético de ald-medium | Igual que ald. México | x_low, 20.986.952 B (~21 MB) | Limpia por herencia (cadena ald), pero la licencia no está declarada |
| **es_MX-claude-high** `es/es_MX/claude/high/` | "Dataset": https://huggingface.co/spaces/HirCoir/Piper-TTS-Spanish, apache-2.0. **No se documentan el corpus ni el hablante** | **Desconocida**. El card dice solo "See URL above" y el Space no documenta el entrenamiento | **Sin verificar**. México (espeak es-419) | high, 63.122.309 B (~63 MB) | **Dudosa** |

Tamaños: `size_bytes` del archivo .onnx en voices.json. No hay otras variantes `es_*` (es_CO, es_CL, etc.) en voices.json.

## 2. Notas por voz

- daniela: el card (https://huggingface.co/rhasspy/piper-voices/raw/main/es/es_AR/daniela/high/MODEL_CARD) la atribuye a larcanio (https://huggingface.co/larcanio/piper-voices) y dice que está afinada desde lessac high. El dataset OpenSLR 61 (CC BY-SA 4.0) sí permite uso comercial. El problema es solo la base.
- La licencia de lessac (https://www.cstr.ed.ac.uk/projects/blizzard/2013/lessac_blizzard2013/license.html) se limita a "Research Purposes" y excluye expresamente el uso comercial, incluido el desarrollo y la comercialización de síntesis de voz. El card de lessac high (https://huggingface.co/rhasspy/piper-voices/raw/main/en/en_US/lessac/high/MODEL_CARD) remite a esa licencia.
- mls_10246 y mls_9972: el conjunto de datos es CC BY 4.0, pero la base ryan es CC BY-NC-SA 4.0. El proyecto PYTHAI/voaice (https://huggingface.co/PYTHAI/voaice) las clasifica como "abiertas" porque solo mira la licencia del dataset. No hay que fiarse de esa clasificación.
- claude: en el PR de alta (https://huggingface.co/rhasspy/piper-voices/discussions/10) el mantenedor preguntó "Based on what I could find, the license is apache-2.0, correct?" y no consta confirmación de HirCoir. El README del Space (https://huggingface.co/spaces/HirCoir/Piper-TTS-Spanish/raw/main/README.md) solo trae `license: apache-2.0` en los metadatos. No hay datos sobre el corpus, el hablante (ni su consentimiento) ni la base. El .onnx.json (https://huggingface.co/rhasspy/piper-voices/raw/main/es/es_MX/claude/high/es_MX-claude-high.onnx.json) tampoco los incluye. Intenté leer el MODEL_CARD del repo HirCoir/piper-voices y devolvió HTTP 401, así que no lo verifiqué. Además, su tamaño (~63 MB) corresponde al de una red "medium", aunque esté etiquetada "high". Por eso no se puede descartar ni confirmar que venga de lessac medium, la base que usa el ejemplo de TRAINING.md de Piper.

## 3. Lo que dice el proyecto Piper

- Licencia del repo piper-voices: los metadatos YAML del README dicen `license: mit` (https://huggingface.co/rhasspy/piper-voices/raw/main/README.md). No hay ninguna otra declaración. Esa etiqueta no reemplaza las licencias de los datasets que recoge cada MODEL_CARD.
- VOICES.md (https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) dice que "The `MODEL_CARD` file for each voice contains important licensing information", que "Piper is intended for personal use and text to speech research only" y que Piper no impone restricciones adicionales a las voces. También avisa: "Some voices may have restrictive licenses, however, so please review them carefully!"
- TRAINING.md (https://raw.githubusercontent.com/rhasspy/piper/master/TRAINING.md) recomienda "fine-tune from an existing model", usa lessac medium en el ejemplo y no dice nada sobre licencias.
- El mantenedor (synesthesiam) respondió en "Lessac Checkpoint License" (https://huggingface.co/datasets/rhasspy/piper-checkpoints/discussions/2) que no es abogado, que Piper "does not impose any additional licenses on the checkpoints" y que la decisión es responsabilidad del usuario final. No se pronunció sobre si las voces afinadas desde lessac heredan la licencia.
- En la discusión #271 (https://github.com/rhasspy/piper/discussions/271), la respuesta aceptada (de un usuario, no del mantenedor) interpreta que Blizzard/lessac impide el uso comercial. El mantenedor añadió que espeak-ng (el fonemizador) es GPL: "I don't know if that somehow infects WAV files, but just beware." Este aviso afecta a todas las voces por igual.
- El repo rhasspy/piper está archivado y el desarrollo sigue en OHF-Voice/piper1-gpl (https://raw.githubusercontent.com/rhasspy/piper/master/README.md).

## 4. Alternativas fuera de rhasspy/piper-voices (solo lo que pude verificar)

- **Dancenteno/piper-es-angelina** (https://huggingface.co/Dancenteno/piper-es-angelina). Archivo `es_ES-angelina-e1199-medium.onnx` (63,5 MB) más su .onnx.json, en formato Piper. Licencia CC0 1.0. Datos: grabación de LibriVox de *Angelina* (Rafael Delgado, novela mexicana) leída por Karen Savage, de dominio público (https://librivox.org/angelina-por-rafael-delgado, https://archive.org/details/angelina_1109_librivox). Está afinada desde es_ES-davefx-medium, así que la cadena es limpia: CC0 → CC0 → CC0.
  - Es voz femenina por la lectora, aunque el card no lo declara.
  - Está etiquetada es_ES. No sé el acento de la lectora.
  - Son solo unos 45 minutos de audio con transcripción automática (Whisper) y no hay evaluación de calidad. Hay que escucharla antes de adoptarla.
- **mathigatti/piper-es_AR-daniela-medium** (https://huggingface.co/mathigatti/piper-es_AR-daniela-medium). Es una destilación de daniela-high (audio sintético generado por esa voz) afinada desde es_MX-ald-medium. Licencia declarada CC BY-SA 4.0. **Dudosa**: el "maestro" es el modelo derivado de lessac. No la recomiendo.
- **HirCoir/piper-voice-es_mx-capybara** (https://huggingface.co/HirCoir/piper-voice-es_mx-capybara). Apache-2.0, pero no documenta dataset ni base y el acceso está restringido. Dudosa.
- **HirCoir/Piper-TTS-Laura** (https://huggingface.co/HirCoir/Piper-TTS-Laura). Licencia propia que prohíbe usarla en servicios de TTS de pago. No la recomiendo. Lo saqué de un resumen de búsqueda y no abrí su página.
- Opción para tener voz rioplatense limpia: entrenar una voz propia. Se afina el checkpoint limpio `es/es_MX/ald/medium` o `es/es_ES/davefx/medium` del dataset rhasspy/piper-checkpoints (https://huggingface.co/datasets/rhasspy/piper-checkpoints/tree/main/es) con el subconjunto femenino de OpenSLR 61. Resultado: CC BY-SA 4.0, con obligación de atribuir y "compartir igual" para el modelo.
- No encontré ninguna voz Piper femenina latinoamericana, y menos rioplatense, con licencia limpia y procedencia documentada.

## 5. Recomendación

**(a) Sustituta de es_AR-daniela-high**

- En rhasspy/piper-voices **no hay ninguna voz femenina latinoamericana con licencia limpia**.
- La única voz femenina limpia del repo oficial es **es_ES-sharvard-medium, hablante F** (`es/es_ES/sharvard/medium/`). Ya está en uso y tiene acento peninsular.
- Opciones, en orden:
  1. Inmediata y limpia: retirar daniela y cubrir su papel con `es_ES-sharvard-medium` (F), con atribución CC BY 3.0 y CC BY 4.0. Si el acento latinoamericano importa más que el sexo, usar `es_MX-ald-medium` (`es/es_MX/ald/medium/`).
  2. Voz femenina distinta y limpia (externa): `Dancenteno/piper-es-angelina` (`es_ES-angelina-e1199-medium.onnx`, CC0). Hay que escucharla para validar la calidad y el acento, que no están verificados.
  3. Voz rioplatense femenina limpia: entrenarla con OpenSLR 61 (femenino) afinando desde `es/es_MX/ald/medium` o `es/es_ES/davefx/medium` de piper-checkpoints. Licencia resultante: CC BY-SA 4.0.
- No usar es_MX-claude-high como sustituta: procedencia sin documentar y sexo sin verificar.

**(b) Las otras cuatro voces actuales**

- `es_ES-sharvard-medium`: **limpia**. Datos CC BY 3.0 y base hifi_tts_92 entrenada desde cero con datos CC BY 4.0. Hay que atribuir a Sharvard (Univ. of Edinburgh / LISTA) y a Hi-Fi TTS (NVIDIA).
- `es_ES-davefx-medium`: **limpia** (CC0, base rdh CC0).
- `es_MX-ald-medium`: **limpia** (Unlicense, base rdh CC0).
- `es_MX-claude-high`: **dudosa**. No hay pruebas de que venga de lessac, pero tampoco de lo contrario. No se documentan el corpus, el hablante ni el modelo base, y la licencia apache-2.0 la planteó el mantenedor como pregunta sin confirmación. Para un criterio estricto de licencia limpia, conviene retirarla. No hay ninguna voz es_MX alternativa limpia en el repo salvo ald (medium o x_low). Si se necesita una segunda voz latinoamericana limpia, habría que entrenarla con las mismas bases (ald o davefx).
- No adoptar `es_ES-mls_10246-low` ni `es_ES-mls_9972-low`: su base ryan es CC BY-NC-SA 4.0.
- Aviso general: espeak-ng es GPL. El mantenedor no sabe si eso afecta a los WAV generados (discusión #271). No es un problema de ninguna voz concreta.
