#!/usr/bin/env python3
"""Finds freely licensed photos on Wikimedia Commons for each place and saves them with their credits.

For each query: search Commons files, keep the first photo with a free licence (CC BY, CC BY-SA, CC0, public domain),
at least 1600 px wide and landscape, download a 1280 px copy to public/media/<place>-<n>.jpg and record its credit
in public/media/credits.json (the source of truth; photos.js is regenerated from it by this script too).

Usage: python3 tools/fetch_photos.py <place> "<query 1>" "<query 2>" "<query 3>"   (one place per run; replaces its photos)
       python3 tools/fetch_photos.py --js    (only rebuild photos.js from credits.json)
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, 'public', 'media')
API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'UnbucketlistSiteBuilder/1.0 (static travel site photo credits)'}
PACE = float(os.environ.get('PACE', 20))   # seconds between API calls
FREE = re.compile(r'^(CC BY(-SA)? [0-9.]+( [a-z]{2})?|CC0|Public domain|PD.*)$', re.I)


def get(params):
    url = API + '?' + urllib.parse.urlencode({**params, 'format': 'json'})
    for i in range(8):   # Commons rate-limits shared connections (429 + Retry-After): one request every ~20 s, and wait when told to
        time.sleep(PACE)
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))
        except urllib.error.HTTPError as e:
            err = e; time.sleep(int(e.headers.get('Retry-After') or 20) + 5 * (i + 1))
        except Exception as e:
            err = e; time.sleep(10)
    raise err


def clean(s):
    s = re.sub(r'<[^>]+>', '', html.unescape(s or '')).strip()
    return re.sub(r'\s+', ' ', s)[:120]


def find(query, skip=()):
    r = get({'action': 'query', 'generator': 'search', 'gsrsearch': f'{query} filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 20,
             'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 1280})
    pages = sorted((r.get('query') or {}).get('pages', {}).values(), key=lambda p: p.get('index', 99))
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]; md = ii.get('extmetadata', {})
        lic = clean(md.get('LicenseShortName', {}).get('value'))
        if p['title'] in skip or ii.get('mime') != 'image/jpeg' or not FREE.match(lic): continue
        if ii.get('width', 0) < 1600 or ii['width'] < ii['height'] * 1.2: continue
        if re.search(r'map|logo|flag|diagram|stamp|poster|coin|banknote', p['title'], re.I): continue
        return {'title': p['title'], 'thumb': ii['thumburl'], 'author': clean(md.get('Artist', {}).get('value')) or 'Unknown',
                'license': lic, 'source': ii['descriptionurl']}
    return None


def build_js():
    c = json.load(open(os.path.join(MEDIA, 'credits.json')))
    open(os.path.join(MEDIA, 'photos.js'), 'w').write(
        '/* Generated from credits.json: freely licensed photos from Wikimedia Commons. Keep the credits when reusing. */\nwindow.CREDITS = '
        + json.dumps(c, ensure_ascii=False, indent=1) + ';\n')


def main(place, queries):
    """Replaces the place's photos (ADD=1 keeps the ones it has and adds to them). Saves after every photo, skips a query that keeps failing."""
    path = os.path.join(MEDIA, 'credits.json'); credits = json.load(open(path))
    rep = int(os.environ.get('REPLACE') or 0)   # REPLACE=2: swap only <place>-2.jpg for the first query's photo
    out = list(credits.get(place, [])) if os.environ.get('ADD') or rep else []
    used = {x['title'] for x in out}
    for q in queries:
        caption = q.split('|')[1] if '|' in q else None; q = q.split('|')[0]
        try:
            hit = find(q, used)
            if not hit: print(f'  {place}: nothing free and landscape for "{q}"', flush=True); continue
            used.add(hit['title']); f = f'{place}-{rep or len(out) + 1}.jpg'
            for i in range(6):
                try: data = urllib.request.urlopen(urllib.request.Request(hit['thumb'], headers=UA), timeout=60).read(); break
                except Exception:
                    if i == 5: raise
                    time.sleep(20 * (i + 1))
        except Exception as e:
            print(f'  {place}: gave up on "{q}" ({e})', flush=True); continue
        open(os.path.join(MEDIA, f), 'wb').write(data)
        item = {'file': f, 'title': hit['title'], 'author': hit['author'], 'license': hit['license'], 'source': hit['source'], 'caption': caption or q}
        if rep: out[rep - 1] = item
        else: out.append(item)
        credits = json.load(open(path)); credits[place] = out
        json.dump(credits, open(path, 'w'), ensure_ascii=False, indent=1); build_js()
        print(f'  {f}: {hit["title"]} · {hit["license"]} · {len(data) // 1024} KB', flush=True)
        if rep: break   # one swap: the later queries are only fallbacks


if __name__ == '__main__':
    if sys.argv[1:] == ['--js']: build_js()
    else: main(sys.argv[1], sys.argv[2:])
