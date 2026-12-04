#!/usr/bin/env python3
"""Contrôle avant mise en ligne : chaque page en téléphone (375 px) et ordinateur (1280 px).
Échoue (code 1) si : erreur JavaScript, fichier local introuvable (404), élément qui dépasse de l'écran, lien interne cassé.
Usage : python3 outils/verif.py [page.html ...]   (sans argument : toutes les pages)"""
import sys, os, re, glob, random, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def handle(self):
        try: super().handle()
        except (ConnectionResetError, BrokenPipeError): pass
P = 9000 + random.randint(0, 900); socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.ThreadingTCPServer(('127.0.0.1', P), functools.partial(Q, directory=RACINE)); threading.Thread(target=srv.serve_forever, daemon=True).start()
pages = sys.argv[1:] or sorted(os.path.basename(f) for f in glob.glob(RACINE + '/*.html') if not os.path.basename(f).startswith('google'))
TARIF = '{"ok":true}'
f = os.path.join(RACINE, 'outils', 'tarif.json')
if os.path.exists(f): TARIF = open(f).read()
def faux(r):
    h = {'access-control-allow-origin': '*'}
    if '/paiement/tarif' in r.request.url: return r.fulfill(status=200, content_type='application/json', headers=h, body=TARIF)
    r.fulfill(status=200, content_type='application/json', headers=h, body='{}')
DEBORDE = """()=>{const W=innerWidth;return [...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);
 if(!r.width||r.right<=W+1||s.position==='fixed'||s.visibility==='hidden')return false;
 for(let p=e.parentElement;p;p=p.parentElement){const o=getComputedStyle(p);if(o.position==='fixed')return false;if(/(auto|scroll|hidden|clip)/.test(o.overflowX)&&p!==document.body&&p!==document.documentElement)return false}return true}).slice(0,4).map(e=>e.tagName+'.'+e.className)}"""
NAV = """()=>{const l=document.querySelector('header .marque a, header .nav a');if(!l)return '';const r=l.getBoundingClientRect();if(!r.width||!r.height)return 'logo sans taille';const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return (e&&(l===e||l.contains(e)))?'':'logo recouvert par '+(e?e.tagName+'.'+e.className:'rien')}"""
problemes = []
# liens internes cassés (href/src vers un fichier local absent)
for pg in pages:
    s = open(os.path.join(RACINE, pg), encoding='utf-8').read()
    for u in re.findall(r'(?:href|src)="([^"#?:]+\.(?:html|css|js|webp|png|jpg|svg|mp3|mp4|pdf|woff2))', s):
        if u.startswith('//'): continue
        if not os.path.exists(os.path.join(RACINE, u.lstrip('/')) if u.startswith('/') else os.path.normpath(os.path.join(RACINE, os.path.dirname(pg), u))): problemes.append(f'{pg} : lien cassé vers {u}')
with sync_playwright() as p:
    br = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for nom, kw in (('téléphone', dict(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True)), ('tablette', dict(viewport={'width': 1024, 'height': 768})), ('ordinateur', dict(viewport={'width': 1280, 'height': 860}))):
        ctx = br.new_context(**kw)
        for pg in pages:
            t = ctx.new_page(); errs = []; manq = []
            t.on('pageerror', lambda e: errs.append(str(e)[:140]))
            t.on('response', lambda r: manq.append(r.url) if r.status == 404 and f'127.0.0.1:{P}' in r.url else None)
            t.route('**/gc.zgo.at/**', lambda r: r.abort()); t.route('**/courbe-classement**', faux)
            try: t.goto(f'http://127.0.0.1:{P}/{pg}?utm=verif', timeout=20000); t.wait_for_timeout(1800)
            except Exception as e: problemes.append(f'{pg} ({nom}) : ne charge pas · {e}'); t.close(); continue
            d = t.evaluate(DEBORDE)
            t.evaluate("document.documentElement.style.scrollBehavior='auto';scrollTo(0,0)"); t.wait_for_timeout(150); nv = t.evaluate(NAV)
            if nv: problemes.append(f'{pg} ({nom}) : menu du haut invisible · {nv}')
            for e in errs: problemes.append(f'{pg} ({nom}) : erreur JS · {e}')
            for u in manq: problemes.append(f'{pg} ({nom}) : fichier introuvable · {u.split(str(P))[-1]}')
            if d: problemes.append(f'{pg} ({nom}) : dépasse de l\'écran · {d}')
            os.makedirs('/tmp/verif', exist_ok=True); suf = {"téléphone": "m", "tablette": "t"}.get(nom, "d"); t.screenshot(path=f'/tmp/verif/{pg[:-5]}_{suf}.png')
            t.close()
        ctx.close()
    br.close()
print(f'{len(pages)} pages × 3 formats contrôlées')
for x in sorted(set(problemes)): print(' ✗', x)
print('OK : rien à signaler' if not problemes else f'{len(set(problemes))} problème(s)')
sys.exit(1 if problemes else 0)
