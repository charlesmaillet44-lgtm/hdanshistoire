#!/usr/bin/env python3
"""Sous-titres .srt : le texte exact du script, calé sur les temps des mots transcrits.

Usage :
  python3 sous_titres.py texte.txt voix.json sortie.srt [--debut 0.6] [--coupure 29.17 --generique 4.5]

- texte.txt : le texte dit, en clair (paragraphes séparés par des lignes vides).
- voix.json : la transcription (word_segments) de la voix.
- Le temps vidéo est : debut + t (+ generique si t >= coupure).
Les mots du script sont alignés sur les mots transcrits (difflib) ; ceux qui n'ont pas
d'équivalent (nombres écrits en lettres, erreurs de transcription) sont interpolés.
"""
import argparse
import difflib
import json
import re
import unicodedata

LIGNE = 42  # caractères par ligne
MAX = 2 * LIGNE


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)


def morceaux(mot: str) -> list[str]:
    """Découpe un mot du script comme whisper le fait (élisions, traits d'union)."""
    return [x for x in (norm(p) for p in re.split(r"[’'\-]", mot)) if x]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("texte")
    ap.add_argument("json")
    ap.add_argument("sortie")
    ap.add_argument("--debut", type=float, default=0.0)
    ap.add_argument("--coupure", type=float, default=1e9)
    ap.add_argument("--generique", type=float, default=0.0)
    ap.add_argument("--mots-ts", help="écrit aussi les mots du script avec leurs temps de voix (module TypeScript)")
    a = ap.parse_args()

    texte = open(a.texte, encoding="utf-8").read()
    # Ponctuation française détachée : « s'accroche au mot suivant, » ! ? : ; au mot précédent.
    mots = []
    ouvrant = False
    for m in texte.split():
        if ouvrant:
            mots[-1] += "\u00a0" + m  # espace insécable : jamais de retour à la ligne ici
            ouvrant = False
        elif m == "«":
            mots.append(m)
            ouvrant = True
        elif mots and re.fullmatch(r"[»!?:;…]+[.,]?|»[.,!?]?", m):
            mots[-1] += "\u00a0" + m
        else:
            mots.append(m)
    ws = [w for w in json.load(open(a.json))["word_segments"] if "start" in w and "merci" not in w["word"].lower()]

    # Jetons fins des deux côtés.
    jet_s, proprio = [], []
    for i, m in enumerate(mots):
        for p in morceaux(m):
            jet_s.append(p)
            proprio.append(i)
    jet_w, temps_w = [], []
    for w in ws:
        for p in morceaux(w["word"]):
            jet_w.append(p)
            temps_w.append((w["start"], w["end"]))

    debut_j = [None] * len(jet_s)
    fin_j = [None] * len(jet_s)
    for bloc in difflib.SequenceMatcher(None, jet_s, jet_w, autojunk=False).get_matching_blocks():
        for k in range(bloc.size):
            debut_j[bloc.a + k], fin_j[bloc.a + k] = temps_w[bloc.b + k]

    # Interpolation des jetons sans équivalent.
    connus = [i for i, x in enumerate(debut_j) if x is not None]
    for i in range(len(jet_s)):
        if debut_j[i] is not None:
            continue
        avant = max((k for k in connus if k < i), default=None)
        apres = min((k for k in connus if k > i), default=None)
        t0 = fin_j[avant] if avant is not None else 0.0
        t1 = debut_j[apres] if apres is not None else t0 + 0.4
        a0 = avant if avant is not None else i - 1
        a1 = apres if apres is not None else i + 1
        f = (i - a0) / (a1 - a0)
        g = (i + 1 - a0) / (a1 - a0)
        debut_j[i] = t0 + (t1 - t0) * f
        fin_j[i] = t0 + (t1 - t0) * min(1, g)

    deb = [None] * len(mots)
    fin = [None] * len(mots)
    for j, i in enumerate(proprio):
        deb[i] = debut_j[j] if deb[i] is None else deb[i]
        fin[i] = fin_j[j]

    if a.mots_ts:
        with open(a.mots_ts, "w", encoding="utf-8") as f:
            f.write("// Généré par outils/sous_titres.py : mots du script, temps de la voix (s).\n")
            f.write("export const motsScript: { t: string; d: number; f: number }[] = [\n")
            for i, m in enumerate(mots):
                if deb[i] is not None:
                    f.write(f"  {{ t: {json.dumps(m, ensure_ascii=False)}, d: {deb[i]:.3f}, f: {fin[i]:.3f} }},\n")
            f.write("];\n")

    video = lambda t: a.debut + t + (a.generique if t >= a.coupure else 0)

    # Découpage en répliques : d'abord en phrases, puis les phrases trop longues sont
    # coupées au point le plus équilibré, de préférence après une virgule et jamais
    # après un petit mot (article, préposition…).
    petits = {"de", "du", "des", "le", "la", "les", "un", "une", "à", "au", "aux", "et", "qui", "que", "en", "sur", "dans", "par", "pour", "leurs", "leur", "son", "sa", "ses", "ce", "cet", "cette", "d’", "l’", "qu’", "ne", "se", "on", "il", "elle", "ils"}
    phrases, cour = [], []
    for i, m in enumerate(mots):
        cour.append(i)
        suivant = mots[i + 1] if i + 1 < len(mots) else "X"
        if re.search(r"[.!?…](\s?»)?[.,]?$", m) and re.match(r"[«A-ZÀ-Ý0-9]", suivant):
            phrases.append(cour)
            cour = []
    if cour:
        phrases.append(cour)
    # Une ponctuation seule en tête de phrase (« ». », « », ») revient à la phrase précédente.
    for n in range(1, len(phrases)):
        while phrases[n] and deb[phrases[n][0]] is None:
            phrases[n - 1].append(phrases[n].pop(0))
    phrases = [ph for ph in phrases if ph]

    longueur = lambda r: len(" ".join(mots[k] for k in r))

    def couper(r):
        if longueur(r) <= MAX or len(r) < 4:
            return [r]
        meilleur, score = None, 1e9
        for k in range(1, len(r)):
            g, d = r[:k], r[k:]
            if deb[d[0]] is None:  # ne pas commencer par une ponctuation seule
                continue
            dernier = mots[g[-1]]
            sc = abs(longueur(g) - longueur(d))
            if re.search(r"[,:;](\s?»)?$", dernier):
                sc -= 25
            if norm(dernier) in {norm(x) for x in petits} or dernier.endswith("’"):
                sc += 60
            if sc < score:
                meilleur, score = k, sc
        return couper(r[:meilleur]) + couper(r[meilleur:])

    repliques = [x for ph in phrases for x in couper(ph)]

    def lignes(txt: str) -> str:
        if len(txt) <= LIGNE:
            return txt
        # Coupure la plus équilibrée.
        meilleur, ecart = txt, 1e9
        for m in re.finditer(" ", txt):
            g, d = txt[: m.start()], txt[m.end() :]
            if max(len(g), len(d)) <= LIGNE + 6 and abs(len(g) - len(d)) < ecart:
                meilleur, ecart = g + "\n" + d, abs(len(g) - len(d))
        return meilleur

    def hms(t: float) -> str:
        ms = int(round(t * 1000))
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"

    cues = []
    for r in repliques:
        idx = [k for k in r if deb[k] is not None]
        t0, t1 = video(deb[idx[0]]), video(fin[idx[-1]])
        cues.append([t0, t1, " ".join(mots[k] for k in r)])
    for n, c in enumerate(cues):
        nxt = cues[n + 1][0] if n + 1 < len(cues) else c[1] + 2
        c[1] = min(max(c[1] + 0.3, c[0] + 1.0), nxt - 0.04)
    with open(a.sortie, "w", encoding="utf-8") as f:
        for n, (t0, t1, txt) in enumerate(cues, 1):
            f.write(f"{n}\n{hms(t0)} --> {hms(t1)}\n{lignes(txt)}\n\n")
    print(f"{len(cues)} répliques écrites dans {a.sortie}")


if __name__ == "__main__":
    main()
