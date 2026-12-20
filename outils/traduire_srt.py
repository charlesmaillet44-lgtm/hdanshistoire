#!/usr/bin/env python3
"""Sous-titres traduits calés sur un .srt français.

Le .srt français est regroupé en phrases (un groupe se ferme sur . ? ! »).
Le fichier de traduction contient une phrase traduite par ligne, dans le même ordre.
Chaque phrase traduite est répartie sur les sous-titres de son groupe, au prorata
de la longueur du texte français, en coupant de préférence après une ponctuation.
Usage : python3 outils/traduire_srt.py fr.srt traduction.txt sortie.srt
"""
import re, sys

fr, trad, sortie = sys.argv[1:4]
blocs = []
for x in open(fr, encoding='utf-8').read().strip().split('\n\n'):
    l = x.split('\n'); blocs.append((l[1], ' '.join(l[2:])))
groupes, cur = [], []
for i, (_, t) in enumerate(blocs):
    cur.append(i)
    if re.search(r'[.!?»]$', t): groupes.append(cur); cur = []
if cur: groupes.append(cur)
phrases = [l.strip() for l in open(trad, encoding='utf-8') if l.strip()]
assert len(phrases) == len(groupes), f'{len(phrases)} phrases traduites pour {len(groupes)} phrases françaises'

def repartir(phrase, poids):
    mots = phrase.split()
    if len(poids) == 1: return [phrase]
    total = sum(poids); coupes = []; acc = 0
    cumul = [len(' '.join(mots[:k + 1])) for k in range(len(mots))]
    long = cumul[-1]
    for p in poids[:-1]:
        acc += p; cible = long * acc / total
        mini = coupes[-1] + 1 if coupes else 1
        maxi = len(mots) - (len(poids) - len(coupes) - 1)
        cands = range(mini, maxi)
        # coût : écart à la cible, réduit si le mot précédent finit par une ponctuation
        def cout(k):
            c = abs(cumul[k - 1] - cible)
            return c * (0.5 if re.search(r'[,;:.!?»]$', mots[k - 1]) else 1)
        coupes.append(min(cands, key=cout))
    bornes = [0] + coupes + [len(mots)]
    return [' '.join(mots[bornes[i]:bornes[i + 1]]) for i in range(len(poids))]

def lignes(t, maxl=42):
    """Deux lignes équilibrées, trois si le texte dépasse deux lignes de 46 caractères."""
    if len(t) <= maxl: return t
    m = t.split()
    n = 2 if len(t) <= 92 else 3
    cible = len(t) / n; res, cour = [], []
    for w in m:
        if cour and len(res) < n - 1 and len(' '.join(cour + [w])) > cible + 6: res.append(' '.join(cour)); cour = []
        cour.append(w)
    return '\n'.join(res + [' '.join(cour)])

textes = [None] * len(blocs)
for g, ph in zip(groupes, phrases):
    for i, t in zip(g, repartir(ph, [len(blocs[i][1]) for i in g])): textes[i] = t
out = [f'{n + 1}\n{blocs[n][0]}\n{lignes(textes[n])}\n' for n in range(len(blocs))]
open(sortie, 'w', encoding='utf-8').write('\n'.join(out))
print(sortie, len(blocs), 'sous-titres, ligne la plus longue :', max(len(l) for t in textes for l in lignes(t).split('\n')))
