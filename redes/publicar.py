"""Publica en Instagram las piezas que tocan.  python redes/publicar.py [--probar]
Necesita el secreto INSTAGRAM_TOKEN del repositorio. Sin él no hace nada."""
import datetime as dt, glob, json, os, sys, time, urllib.error, urllib.parse, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
WEB = os.environ.get('WEB', 'https://elenautas.com/redes')
API = os.environ.get('API', 'https://graph.instagram.com/v23.0')
ESTADO = os.environ.get('ESTADO', os.path.join(AQUI, 'publicado.json'))
# hora UTC de cada pieza: desayuno, comida y tarde en Europa; mañana y mediodía en América
HORAS = {'story': (8, 30), 'carrusel': (12, 30), 'reel': (17, 30), 'reel-story': (19, 30)}
MARGEN = dt.timedelta(hours=6)  # lo que lleve más retraso ya no se publica

def piezas():
    for f in sorted(glob.glob(os.path.join(AQUI, 'semana-*.json'))):
        base = WEB + '/' + os.path.basename(f)[:-5]
        for d in json.load(open(f, encoding='utf-8'))['dias']:
            dia = dt.date.fromisoformat(d['f'])
            c, r, s = d['carrusel'], d['reel'], d['story']
            n = len(c['slides']) + 2
            urls = {'story': [f'{base}/story-{s["id"]}.jpg'], 'reel': [f'{base}/reel-{r["id"]}.mp4'], 'reel-story': [f'{base}/reel-{r["id"]}.mp4'],
                    'carrusel': [f'{base}/carrusel-{c["id"]}-{i}.jpg' for i in range(1, n + 1)]}
            for tipo, (h, m) in HORAS.items():
                yield {'id': f'{d["f"]}-{tipo}', 'tipo': tipo, 'urls': urls[tipo], 'texto': {'carrusel': c['cap'], 'reel': r['cap']}.get(tipo, ''),
                       'hora': dt.datetime(dia.year, dia.month, dia.day, h, m, tzinfo=dt.timezone.utc)}

def api(metodo, ruta, **datos):
    q = urllib.parse.urlencode(datos)
    url = f'{API}/{ruta}' + ('?' + q if metodo == 'GET' and q else '')
    p = urllib.request.Request(url, data=q.encode() if metodo == 'POST' else None, method=metodo, headers={'Authorization': 'Bearer ' + os.environ['INSTAGRAM_TOKEN']})
    try:
        with urllib.request.urlopen(p, timeout=90) as r: return json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'Instagram respondió {e.code}: {e.read().decode()[:600]}') from None

def esperar(i):
    for _ in range(60):
        e = api('GET', i, fields='status_code,status')
        if e['status_code'] == 'FINISHED': return i
        if e['status_code'] in ('ERROR', 'EXPIRED'): raise RuntimeError(f'Instagram no aceptó el archivo: {e}')
        time.sleep(float(os.environ.get('PAUSA', 5)))
    raise RuntimeError('Instagram tarda demasiado en preparar el archivo')

def publicar(p):
    t, u = p['tipo'], p['urls']
    if t == 'carrusel':
        hijos = [esperar(api('POST', 'me/media', image_url=x, is_carousel_item='true')['id']) for x in u]
        i = api('POST', 'me/media', media_type='CAROUSEL', children=','.join(hijos), caption=p['texto'])['id']
    elif t == 'reel': i = api('POST', 'me/media', media_type='REELS', video_url=u[0], caption=p['texto'], share_to_feed='true')['id']
    else: i = api('POST', 'me/media', media_type='STORIES', **{'video_url' if u[0].endswith('.mp4') else 'image_url': u[0]})['id']
    return api('POST', 'me/media_publish', creation_id=esperar(i))['id']

def main():
    ahora = dt.datetime.fromisoformat(os.environ['AHORA']) if os.environ.get('AHORA') else dt.datetime.now(dt.timezone.utc)
    hecho = json.load(open(ESTADO)) if os.path.exists(ESTADO) else {}
    if '--probar' in sys.argv:
        for p in piezas(): print(p['hora'].isoformat(), p['id'], len(p['urls']), len(p['texto']))
        return
    if not os.environ.get('INSTAGRAM_TOKEN'): return print('Falta INSTAGRAM_TOKEN: no se publica nada.')
    fallos = 0
    for p in piezas():
        if p['id'] in hecho or not p['hora'] <= ahora <= p['hora'] + MARGEN: continue
        try:
            hecho[p['id']] = publicar(p); print('Publicado', p['id'])
            json.dump(hecho, open(ESTADO, 'w'), indent=1)
        except Exception as e: fallos += 1; print('FALLO', p['id'], e)
    sys.exit(1 if fallos else 0)

if __name__ == '__main__': main()
