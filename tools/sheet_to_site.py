#!/usr/bin/env python3
"""Turns the client's "Unbucketlist Itinerary Builder FY28" sheet into the site's trip data.

Input: a folder with three JSON dumps of the sheet's tabs (each a list of rows, the first row the headers):
  trips.json (Trips tab), website.json (Website tab), itin.json (Itinerary tab).
Output:
  public/offers.js            window.OFFERS = {place: [departure, ...]} (read by the site AND the payment server)
  tools/sheet/fy28-public.json  the same data, for diffs

Only public columns are used: dates, days, price, batch size, headline, highlights, difficulty, the day plan.
Costs, margins, competitor notes, visa notes and people's names stay in the sheet.
Trips whose Run status is "Dropped" are left out; "Pick one" trips are marked provisional (dates to be confirmed).

Usage: python3 tools/sheet_to_site.py <dump folder>
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# which place on the map each trip belongs to (a place can have several departures)
PLACE = {'T01': 'apricot', 'T02': 'nepal', 'T03': 'kyrgyzstan', 'T04': 'ladakh', 'T05': 'bali', 'T06': 'zanskar', 'T07': 'gurez',
         'T08': 'gurez', 'T09': 'spiti', 'T10': 'ziro', 'T11': 'mongolia', 'T12': 'kazakhstan', 'T13': 'kyrgyzstan', 'T14': 'taiwan',
         'T15': 'hongkong', 'T16': 'odisha', 'T17': 'nagaland', 'T18': 'mizoram', 'T19': 'andaman', 'T20': 'kutch', 'T21': 'russia',
         'T22': 'srilanka', 'T23': 'meghalaya', 'T24': 'bhutan'}

# overnight bases for trips whose Itinerary rows have none yet (day 1, 2, ...)
BASES = {
    'T04': ['Leh', 'Leh', 'Leh', 'Hunder (Nubra)', 'Turtuk', 'Pangong Tso', 'Hanle', 'Tso Moriri', 'Leh', 'Fly out'],
    'T08': ['Srinagar', 'Dawar (Gurez)', 'Gurez', 'Gurez', 'Lolab', 'Lolab', 'Srinagar', 'Fly out'],
    'T10': ['Naharlagun', 'Ziro', 'Ziro', 'Ziro', 'Ziro', 'Ziro', 'Fly out'],
    'T12': ['Almaty', 'Almaty', 'Saty village', 'Saty village', 'Almaty', 'Fly out'],
    'T19': ['Port Blair', 'Havelock', 'Havelock', 'Havelock', 'Neil', 'Port Blair', 'Fly out'],
    'T23': ['Shillong', 'Sohra', 'Nongriat', 'Shnongpdeng', 'Shnongpdeng', 'Shillong', 'Fly out'],
    'T24': ['Phuentsholing', 'Thimphu', 'Thimphu', 'Punakha', 'Phobjikha', 'Paro', 'Paro', 'Fly out'],
}
# planning notes that are not for travellers: removed from the day text
INTERNAL = [r'\s*\(Kargil leg dropped to fit 9D\)', r'\s*\(or KTM→PKR same day\)', r'\s*\(ski in Jan\)', r'\s*\(Jan: add 1–2 ski days\)',
            r'\s*\(Song-Kol only if camps open\)', r'\s*\(Song-Kol closed mid-Oct\)', r'\s*\(or cross from Almaty via Korday\)', r'\s*\(ILP check\)']
# public names (the sheet's trip names carry internal tags like "(CE)" or the month)
NAMES = {'T01': 'Ladakh in bloom', 'T02': 'Annapurna Base Camp', 'T03': 'Kyrgyzstan in spring', 'T04': 'Ladakh, slowly', 'T05': 'Bali on two wheels',
         'T06': 'Zanskar via Shinku La', 'T07': 'Gurez and Keran in summer', 'T08': 'Gurez and Keran in autumn', 'T09': 'Spiti, slowly',
         'T10': 'Ziro Festival and Apatani homestays', 'T11': 'Mongolia', 'T12': 'Kazakhstan', 'T13': 'Kyrgyzstan in autumn', 'T14': 'Taiwan',
         'T15': 'Hong Kong and Macau', 'T16': 'Konark Dance Festival and Chilika', 'T17': 'Hornbill and the Naga villages',
         'T18': 'Christmas and New Year in Mizoram', 'T19': 'Andaman', 'T20': 'Kutch under the full moon', 'T21': 'Winter Russia',
         'T22': 'Sri Lanka', 'T23': 'Meghalaya', 'T24': 'Bhutan, unhurried'}


def rows(folder, name):
    data = json.load(open(os.path.join(folder, name)))
    head = data[0]
    return [dict(zip(head, r)) for r in data[1:] if r and r[0]]


def num(v):
    if v in (None, ''): return None
    if isinstance(v, (int, float)): return int(v)
    d = re.sub(r'[^\d.]', '', str(v))
    return int(float(d)) if d else None


def clean(text):
    t = str(text or '').strip()
    for p in INTERNAL: t = re.sub(p, '', t)
    return t.replace(' – ', ' · ').strip(' ;')


def main(folder):
    trips = {r['ID']: r for r in rows(folder, 'trips.json') if str(r['ID']).startswith('T')}
    web = {r['ID']: r for r in rows(folder, 'website.json')}
    days = {}
    for r in rows(folder, 'itin.json'): days.setdefault(r['ID'], []).append(r)
    offers, skipped = {}, []
    for tid, t in trips.items():
        status = str(t.get('Run status') or '').strip().lower()
        if status == 'dropped' or tid not in PLACE:
            skipped.append(tid + ('' if tid in PLACE else ' (no place on the map yet: add it to PLACE)')); continue
        w = web.get(tid, {})
        plan = []
        for i, d in enumerate(sorted(days.get(tid, []), key=lambda r: r['Day'] or 0)):
            base = d.get('Overnight / base')
            if base in (None, '', '—'): base = (BASES.get(tid) or [None] * 99)[i] if i < len(BASES.get(tid, [])) else None
            if base in (None, '', '—'): base = 'Fly out'
            plan.append([str(base).strip(), clean(d.get('Plan & experiences'))])
        hl = [re.sub(r'^[•\-\s]+', '', x).strip() for x in str(w.get('Highlights') or '').split('\n') if x.strip()]
        dep = {'id': tid, 'name': NAMES.get(tid, t['Trip']), 'headline': w.get('Headline') or '', 'days': num(t['Days']),
               'price': num(t.get('Price / pax')), 'start': str(t['Start'])[:10], 'end': str(t['End'])[:10], 'batch': num(t.get('Target pax')),
               'difficulty': w.get('Difficulty') or '', 'highlights': hl, 'provisional': status == 'pick one', 'plan': plan}
        dep['blurb'] = ' · '.join(hl)
        offers.setdefault(PLACE[tid], []).append(dep)
    for v in offers.values(): v.sort(key=lambda d: d['start'])
    os.makedirs(os.path.join(ROOT, 'tools', 'sheet'), exist_ok=True)
    json.dump(offers, open(os.path.join(ROOT, 'tools', 'sheet', 'fy28-public.json'), 'w'), ensure_ascii=False, indent=1)
    js = ('/* GENERATED by tools/sheet_to_site.py from the client\'s "Unbucketlist Itinerary Builder FY28" sheet: do not edit by hand.\n'
          '   Each place\'s fixed departures: dates, days, price per person (INR), batch size, highlights and the day plan.\n'
          '   Read by the site AND by the payment server (functions/), so prices live only here. provisional: dates to be confirmed. */\n'
          'window.OFFERS = ' + json.dumps(offers, ensure_ascii=False, separators=(',', ':')).replace('],"', '],\n"') + ';\n')
    open(os.path.join(ROOT, 'public', 'offers.js'), 'w').write(js)
    n = sum(len(v) for v in offers.values())
    print(f'{n} departures in {len(offers)} places', '· skipped:', ', '.join(skipped) or 'none')
    for p, v in offers.items():
        print(f'  {p:11}', ' | '.join(f"{d['id']} {d['start']} {d['days']}d {d['price']} {'(provisional)' if d['provisional'] else ''}" for d in v))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '.')
