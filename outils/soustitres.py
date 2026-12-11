#!/usr/bin/env python3
"""Sous-titres SRT à partir des mots horodatés (mots.ts) et d'un fichier de réglages JSON.

Réglages : debut (s), coupure (temps voix) et generique (s) pour passer en temps vidéo,
ajouts (mots manquants [mot, debut, fin]), corrections ([[suite de mots], [remplacement]]).
Usage : python3 outils/soustitres.py src/<projet>/mots.ts reglages.json sortie.srt
"""
import json, re, sys

mots_ts, reglages, sortie = sys.argv[1:4]
s = open(mots_ts).read(); s = s[s.index('= [') + 2:]
mots = [[m['mot'], m['debut'], m['fin']] for m in json.loads(s[:s.rindex(']') + 1])]
R = json.load(open(reglages))
mots = sorted(mots + R.get('ajouts', []), key=lambda m: m[1])

# Corrections : une suite de mots (comparés tels quels) remplacée par une autre, même nombre de mots.
for avant, apres in R.get('corrections', []):
    n = len(avant)
    for i in range(len(mots) - n + 1):
        if [m[0] for m in mots[i:i + n]] == avant:
            for k in range(n): mots[i + k][0] = apres[k]

video = lambda t: R['debut'] + t + (R['generique'] if t >= R['coupure'] else 0)

# Découpage : une ligne de 42 caractères au plus, deux lignes par sous-titre, coupure de préférence
# après une ponctuation, jamais plus de 6 s, et toujours à la fin d'une phrase.
MAXL, MAXT = 42, 6.0
blocs, cour = [], []
def longueur(ws): return len(' '.join(w[0] for w in ws))
for i, m in enumerate(mots):
    cour.append(m)
    fin_phrase = re.search(r'[.!?…»]$', m[0])
    pause = i + 1 < len(mots) and mots[i + 1][1] - m[2] > 0.6
    trop = longueur(cour) > 2 * MAXL - 10 or cour[-1][2] - cour[0][1] > MAXT
    virgule = re.search(r'[,;:]$', m[0]) and longueur(cour) > MAXL
    if fin_phrase or pause or trop or virgule:
        blocs.append(cour); cour = []
if cour: blocs.append(cour)

def deux_lignes(ws):
    t = ' '.join(w[0] for w in ws)
    if len(t) <= MAXL: return t
    best = min(range(1, len(ws)), key=lambda k: abs(longueur(ws[:k]) - longueur(ws[k:])))
    return ' '.join(w[0] for w in ws[:best]) + '\n' + ' '.join(w[0] for w in ws[best:])

def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); mi, ms = divmod(ms, 60000); se, ms = divmod(ms, 1000)
    return f'{h:02d}:{mi:02d}:{se:02d},{ms:03d}'

out = []
for k, b in enumerate(blocs):
    a = video(b[0][1]); z = video(b[-1][2]) + 0.3
    if k + 1 < len(blocs): z = min(z, video(blocs[k + 1][0][1]) - 0.05)
    out.append(f'{k + 1}\n{ts(a)} --> {ts(z)}\n{deux_lignes(b)}\n')
open(sortie, 'w').write('\n'.join(out))
print(len(blocs), 'sous-titres')
