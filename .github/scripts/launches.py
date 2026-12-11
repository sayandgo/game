# Daily: puts the number of game launches (GoatCounter /app + /web) into the landing's trust line.
# Shown only from 1000, rounded down to hundreds (owner's choice). Changes only <span class="launch">...</span>.
# Source: SayandGo/landing/deploy/launches.py (copied here by landing/deploy/deploy.sh). Keep in step with landing/src/offline.py.
import json, re, sys, urllib.request

MIN_SHOW = 1000
T = {'en': '🎮 {} game launches · ', 'pt': '🎮 jogo aberto {} vezes · ', 'es': '🎮 juego abierto {} veces · ', 'id': '🎮 game dibuka {} kali · '}
PAGES = {'en': 'about/index.html', 'pt': 'about/pt-br/index.html', 'es': 'about/es/index.html', 'id': 'about/id/index.html'}


def count(p):
    r = urllib.request.Request(f'https://sayandgo.goatcounter.com/counter/{p}.json', headers={'User-Agent': 'sayandgo-launches'})
    with urllib.request.urlopen(r, timeout=20) as f:
        return int(re.sub(r'\D', '', str(json.load(f)['count'])) or 0)


try:
    n = count('%2Fapp') + count('%2Fweb')
except Exception as e:
    print('counter unavailable, nothing changed:', e); sys.exit(0)
print('launches', n)
changed = 0
for c, f in PAGES.items():
    if n >= MIN_SHOW:
        v = f'{n // 100 * 100:,}' + '+'
        txt = T[c].format(v if c == 'en' else v.replace(',', '.'))
    else:
        txt = ''
    s = open(f, encoding='utf8').read()
    s2 = re.sub(r'<span class="launch">[^<]*</span>', f'<span class="launch">{txt}</span>', s, count=1)
    if s2 != s:
        open(f, 'w', encoding='utf8').write(s2); changed += 1
print('pages changed', changed)
