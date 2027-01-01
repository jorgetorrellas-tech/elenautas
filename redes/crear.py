"""Crea los carruseles, stories y reels de una semana.  python redes/crear.py redes/semana-01.json salida/"""
import base64, html, json, os, subprocess, sys, wave
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from playwright.sync_api import sync_playwright

AQUI = os.path.dirname(os.path.abspath(__file__)); AS = os.path.join(AQUI, '..', 'client', 'assets')
e = html.escape
def fuente(f): return 'data:font/woff2;base64,' + base64.b64encode(open(f'{AS}/fonts/{f}.woff2', 'rb').read()).decode()
CARAS = ''.join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url({fuente(f)})}}" for n, w, f in [
    ('Al', 800, 'alegreya-latin-800-normal'), ('As', 500, 'alegreya-sans-latin-500-normal'), ('As', 700, 'alegreya-sans-latin-700-normal')])
BUSTO = open(f'{AS}/img/logo-elenautas.svg').read()
TILDE = '<svg class="tl" viewBox="0 0 220 70"><path d="M14 54C34 8 74 4 110 30s66 22 92-18" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round"/></svg>'
TEMA = {'amarillo': ('#ffd200', '#151a33', '#e4002b', '#fff'), 'marino': ('#151a33', '#fff', '#ffd200', '#1c2654'),
        'rojo': ('#e4002b', '#fff', '#ffd200', '#b80023'), 'crema': ('#fff3dc', '#151a33', '#e4002b', '#fff')}
CSS = CARAS + """*{box-sizing:border-box;margin:0}body{width:1080px;overflow:hidden;background:var(--b);color:var(--f);font:500 46px/1.25 As,'Noto Color Emoji',sans-serif}
.p{position:relative;width:1080px;height:var(--h);overflow:hidden;padding:84px 80px}.al{font-family:Al,'Noto Color Emoji';font-weight:800;line-height:.98;letter-spacing:-.015em}
.tl{position:absolute;color:var(--a);overflow:visible}.m{position:absolute}.m svg{width:100%;height:auto;display:block}
.tema-marino .m svg{filter:drop-shadow(5px 0 0 #fff3dc) drop-shadow(-5px 0 0 #fff3dc) drop-shadow(0 5px 0 #fff3dc) drop-shadow(0 -5px 0 #fff3dc)}
.pie{position:absolute;left:80px;right:80px;bottom:60px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:36px}
.en{opacity:.85;font-size:46px}.fit{white-space:nowrap;display:inline-block;transform-origin:left top}
.caja{background:var(--c);border-radius:28px;padding:44px 48px}.tema-amarillo .caja,.tema-crema .caja{border:5px solid var(--f)}
.tacha{position:relative;display:inline-block}.tacha:after{content:'';position:absolute;left:-14px;right:-14px;top:56%;height:14px;background:var(--a);border-radius:9px;transform:rotate(-2deg)}"""
FIT = "document.querySelectorAll('.fit').forEach(x=>{const m=+x.dataset.m||920;let s=parseFloat(getComputedStyle(x).fontSize);while(x.scrollWidth>m&&s>30){s-=3;x.style.fontSize=s+'px'}})"

def pagina(tema, alto, dentro):
    b, f, a, c = TEMA[tema]
    return f'<!DOCTYPE html><meta charset="utf-8"><style>:root{{--b:{b};--f:{f};--a:{a};--c:{c};--h:{alto}px}}{CSS}</style><body class="tema-{tema}"><div class="p">{dentro}</div>'
def marca(t, i=None, n=None):
    return f'<div class="pie"><span>@elenautas</span><span>{t or (str(i) + " / " + str(n))}</span></div>'

def carrusel(d, tema):
    S, n = [], len(d['slides']) + 2
    a, b = d['portada']
    S.append(f'<div class="al" style="margin-top:36px;font-size:212px"><div class="fit">{e(a)}</div><br><div class="fit">{e(b)}</div></div>'
             f'<div style="margin-top:44px;max-width:900px;font-weight:700;font-size:72px;line-height:1.12">{e(d["gancho"])}</div><div class="en" style="margin-top:18px;max-width:640px">{e(d["en"])}</div>'
             f'<div class="m" style="width:470px;right:16px;bottom:-26px">{BUSTO}</div><div class="pie" style="justify-content:flex-start"><span>Desliza →</span></div>')
    for i, s in enumerate(d['slides'], 2):
        if 'mal' in s:
            h = (f'<div class="al" style="font-size:140px;margin-top:130px"><span class="tacha"><span class="fit" data-m="890">{e(s["mal"])}</span></span></div><div style="font-size:74px;margin-top:60px;line-height:1.15">{e(s["es"])}</div>'
                 f'<div class="caja" style="position:absolute;left:80px;right:80px;bottom:170px"><div style="font-weight:700;font-size:50px;color:var(--a)">Di mejor</div><div class="al" style="font-size:118px;margin:14px 0 20px"><span class="fit" data-m="815">{e(s["bien"])}</span></div><div class="en">{e(s["en"])}</div></div>')
        elif 'a' in s:
            lado = lambda t, x, k: f'<div class="caja" style="{"background:var(--a);color:" + ("#151a33" if tema in ("marino", "rojo") else "#fff") if k else ""};height:470px;display:flex;flex-direction:column;justify-content:center"><div class="al" style="font-size:{132 if len(t) < 16 else 104 if len(t) < 24 else 72}px;line-height:1.05">{e(t)}</div><div style="font-size:58px;margin-top:22px">{e(x)}</div></div>'
            h = lado(s['a'], s['ax'], 0) + '<div style="height:36px"></div>' + lado(s['b'], s['bx'], 1) + f'<div class="en" style="margin-top:34px">{e(s["en"])}</div>'
        else:
            num = f'<div class="al" style="font-size:210px;margin-top:60px;color:var(--a)">{e(s["n"])}</div>'
            largo = len(s['t']) > 20
            h = num + f'<div class="al" style="font-size:{126 if largo else 200}px;margin-top:56px;line-height:1.04">' + (e(s['t']) if largo else f'<span class="fit">{e(s["t"])}</span>') + f'</div><div style="font-size:76px;margin-top:44px;line-height:1.16">{e(s["x"]).replace(" —", "<br>—")}</div><div class="en" style="margin-top:34px;font-size:50px">{e(s["en"])}</div>'
        S.append(h + marca('', i, n))
    S.append(f'<div class="al" style="font-size:134px;margin-top:40px;line-height:1.02">{e(d["cta"])}</div><div style="margin-top:44px;font-size:58px;font-weight:700">Guárdalo y compártelo con alguien que estudie español.</div>'
             f'<div class="caja" style="position:absolute;left:80px;bottom:160px;width:500px;padding:34px 40px"><b style="font-size:56px">elenautas.com</b><br>Gratis, de A1 a C2</div><div class="m" style="width:440px;right:10px;bottom:-26px">{BUSTO}</div><div class="pie"><span>@elenautas</span></div>')
    return [pagina(tema, 1350, x) for x in S]

def story(d, tema):
    return pagina(tema, 1920, f'<div style="margin-top:230px;font-weight:700;font-size:56px;color:var(--a)">Palabra del día</div><div class="al" style="font-size:230px;margin-top:20px"><span class="fit">{e(d["palabra"])}</span></div>'
        f'<div style="font-size:70px;margin-top:50px;line-height:1.18">{e(d["def"])}</div><div class="en" style="margin-top:20px;font-size:48px">{e(d["en"])}</div><div class="caja" style="margin-top:70px;font-size:60px;line-height:1.2">{e(d["ej"])}</div>'
        f'<div class="m" style="width:430px;right:30px;bottom:190px">{BUSTO}</div><div style="position:absolute;left:80px;bottom:330px;width:500px;font-weight:700;font-size:54px;line-height:1.15">Respóndeme con una frase tuya</div><div class="pie" style="bottom:240px"><span>@elenautas</span></div>')

# ---------- reels ----------
FPS, INTRO, PREG, REV, FIN = 30, 2.0, 3.0, 2.0, 2.4
def reel_html(d, tema):
    Q = d.get('q') or []
    esc = ''.join(f'''<section data-i="{i}"><div class="al n">{i + 1}</div><div class="al q">{e(q["q"])}</div><div class="ops">{"".join(f'<div class="op" data-ok="{int(q["r"] in (k, 2))}">{e(o)}</div>' for k, o in enumerate(q["o"]))}</div><div class="ex">{e(q["e"])}</div></section>''' for i, q in enumerate(Q))
    trab = '<section class="tr">' + ''.join(f'<div class="al w">{e(w)}</div>' for w in d.get('texto', [])) + '<div class="vel"></div></section>' if d.get('texto') else ''
    css = '''<style>section{position:absolute;left:80px;right:110px;top:250px;opacity:0}.n{font-size:150px;color:var(--a)}.q{font-size:118px;margin-top:20px;min-height:360px;line-height:1.05}.ops{display:flex;flex-direction:column;gap:30px;margin-top:30px}
    .op{background:var(--c);border:6px solid var(--f);border-radius:30px;padding:30px 44px;font-weight:700;font-size:78px;line-height:1.1}.tema-marino .op,.tema-rojo .op{border-color:transparent}.op.si{background:#14b86a;color:#06281a;border-color:#06281a}.op.no{opacity:.28}.ex{margin-top:44px;font-size:62px;font-weight:700;line-height:1.15;opacity:0}
    #bar{position:absolute;left:80px;right:110px;top:190px;height:22px;border-radius:12px;background:color-mix(in srgb,var(--f) 20%,transparent)}#bar i{display:block;height:100%;border-radius:12px;background:var(--a)}
    #in,#fi{position:absolute;left:80px;right:110px;top:300px}.w{font-size:138px;opacity:.25;line-height:1.02}.w.on{opacity:1;color:var(--a)}.vel{font-weight:700;font-size:64px;margin-top:40px}</style>'''
    cuerpo = f'''{css}<div id="bar"><i></i></div><div id="in"><div class="al" style="font-size:{200 if len(d["titulo"]) < 18 else 150}px;line-height:1">{e(d["titulo"])}</div><div style="font-weight:700;font-size:72px;margin-top:50px;line-height:1.12">{e(d["sub"])}</div><div class="en" style="font-size:50px;margin-top:22px">{e(d["en"])}</div></div>
    {esc}{trab}<div id="fi"><div class="al" style="font-size:190px;line-height:1">{"¿Cuántas has acertado?" if Q else "¿Te ha salido?"}</div><div style="font-weight:700;font-size:66px;margin-top:50px">Dímelo en los comentarios</div><div style="font-size:60px;margin-top:20px">Más en elenautas.com, gratis</div></div>
    <div class="m" id="mas" style="width:420px;right:60px;bottom:250px">{BUSTO}</div><div class="pie" style="bottom:330px"><span>@elenautas</span></div>'''
    js = '''<script>const $=s=>document.querySelector(s),I=%s,P=%s,R=%s,N=%d,W=%d,VE=[.62,.42,.27],ez=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
    let dur=N?I+N*(P+R):I+VE.reduce((a,v)=>a+v*W+.5,0);
    window.pinta=t=>{const ini=t<I,fin=t>=dur;$('#in').style.opacity=ini?1:0;$('#in').style.transform='translateY('+(1-ez(t/.35+.35))*80+'px)';$('#fi').style.opacity=fin?1:0;$('#fi').style.transform='translateY('+(1-ez((t-dur)/.35))*80+'px)';
    $('#bar').style.opacity=ini||fin?0:1;$('#mas').style.opacity=ini||fin?1:0;$('#mas').style.transform='translateY('+Math.sin(t*3)*12+'px) rotate('+Math.sin(t*2)*2+'deg)';document.querySelector('.pie').style.opacity=1;
    document.querySelectorAll('section').forEach(x=>x.style.opacity=0);if(ini||fin)return;
    if(N){const u=t-I,i=Math.floor(u/(P+R)),v=u-i*(P+R),s=document.querySelector('section[data-i="'+i+'"]');s.style.opacity=1;s.style.transform='translateX('+(1-ez(v/.3))*140+'px)';$('#bar i').style.width=Math.max(0,1-v/P)*100+'%%';const r=v>=P;
      s.querySelectorAll('.op').forEach(o=>{o.classList.toggle('si',r&&o.dataset.ok==='1');o.classList.toggle('no',r&&o.dataset.ok==='0');o.style.transform=r&&o.dataset.ok==='1'?'scale('+(1+.06*Math.exp(-(v-P)*6)*Math.cos((v-P)*18))+')':''});const x=s.querySelector('.ex');x.style.opacity=ez((v-P)/.25);if(!r)x.style.opacity=0}
    else{let u=t-I,k=0;while(k<2&&u>=VE[k]*W+.5){u-=VE[k]*W+.5;k++}const s=$('.tr');s.style.opacity=1;const j=Math.floor(u/VE[k]);s.querySelectorAll('.w').forEach((w,i)=>w.classList.toggle('on',i===j));$('.vel').textContent=['Despacio','Más rápido','¡A tope!'][k];$('#bar i').style.width=Math.min(1,u/(VE[k]*W))*100+'%%'}};
    window.total=dur+%s;document.querySelectorAll('.q').forEach(x=>{let s=118;while(x.scrollHeight>380&&s>60){s-=4;x.style.fontSize=s+'px'}});document.querySelectorAll('.op').forEach(x=>{let s=78;while(x.scrollWidth>x.clientWidth&&s>40){s-=3;x.style.fontSize=s+'px'}})</script>''' % (INTRO, PREG, REV, len(Q), len(d.get('texto', [])), FIN)
    return pagina(tema, 1920, cuerpo) + js

def sonido(d, total, f):
    sr = 44100; x = np.zeros(int(sr * total) + sr)
    def nota(t, fr, dur, v, arm=(1,)):
        n = np.arange(int(sr * dur)) / sr; y = sum(np.sin(2 * np.pi * fr * a * n) / (k + 1) for k, a in enumerate(arm)) * np.exp(-n * 5 / dur) * v; i = int(t * sr); x[i:i + len(y)] += y[:len(x) - i]
    nota(0.05, 523, .25, .25, (1, 2)); nota(.2, 784, .4, .25, (1, 2))
    if d.get('q'):
        for i in range(len(d['q'])):
            t = INTRO + i * (PREG + REV)
            for k in range(6): nota(t + k * .5, 1100 if k % 2 else 880, .07, .22)
            nota(t + PREG, 659, .22, .28, (1, 2)); nota(t + PREG + .12, 988, .5, .28, (1, 2))
    else:
        t = INTRO
        for v in (.62, .42, .27):
            for k in range(len(d['texto'])): nota(t + k * v, 440 + 60 * (k % 4), .12, .25, (1, 2))
            t += v * len(d['texto']) + .5
    nota(total - FIN, 523, .3, .25, (1, 2)); nota(total - FIN + .15, 659, .3, .25, (1, 2)); nota(total - FIN + .3, 784, .6, .25, (1, 2))
    with wave.open(f, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x[:int(sr * total)], -1, 1) * 30000).astype('<i2').tobytes())

def reel(arg):
    d, tema, f, solo = arg
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(viewport={'width': 1080, 'height': 1920}); g.set_content(reel_html(d, tema)); g.evaluate('document.fonts.ready'); g.wait_for_timeout(200)
        total = g.evaluate('total')
        if solo:
            r = []
            for t in solo: g.evaluate('t=>pinta(t)', t); o = f.replace('.mp4', f'-{t}.jpg'); g.screenshot(path=o, type='jpeg', quality=85); r.append(o)
            return r
        sonido(d, total, f + '.wav')
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', f + '.wav', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', f + '.tmp.mp4'], stdin=subprocess.PIPE)
        for k in range(int(total * FPS)):
            g.evaluate('t=>pinta(t)', k / FPS); ff.stdin.write(g.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); assert ff.wait() == 0
        os.replace(f + '.tmp.mp4', f); os.remove(f + '.wav'); return f

def fijas(D, sal):
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(viewport={'width': 1080, 'height': 1350})
        def foto(h, f, alto):
            g.set_viewport_size({'width': 1080, 'height': alto}); g.set_content(h); g.evaluate('document.fonts.ready'); g.evaluate(FIT); g.wait_for_timeout(60); g.screenshot(path=f, type='jpeg', quality=92)
        for d in D['dias']:
            for i, h in enumerate(carrusel(d['carrusel'], d['color']), 1): foto(h, f'{sal}/carrusel-{d["carrusel"]["id"]}-{i}.jpg', 1350)
            foto(story(d['story'], d['color']), f'{sal}/story-{d["story"]["id"]}.jpg', 1920)

if __name__ == '__main__':
    D = json.load(open(sys.argv[1])); sal = sys.argv[2]; os.makedirs(sal, exist_ok=True)
    prueba = len(sys.argv) > 3
    fijas(D, sal)
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(reel, [(d['reel'], d['color'], f'{sal}/reel-{d["reel"]["id"]}.mp4', [1.2, 4, 6, 14, 16, 18.4] if prueba else None) for d in D['dias']]): print(r)
