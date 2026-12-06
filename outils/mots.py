"""Convertit une transcription whisperX (JSON) en module TypeScript pour Remotion.

Usage : python mots.py public/<projet>/voix.json src/<projet>/mots.ts

Le fichier produit exporte `mots` : [{ mot, debut, fin }] en secondes.
Les mots sans horodatage (chiffres écrits en toutes lettres, par exemple)
reçoivent le temps de fin du mot précédent.
"""

import json
import sys

donnees = json.load(open(sys.argv[1], encoding="utf-8"))
mots = []
dernier = 0.0
for m in donnees["word_segments"]:
    debut = m.get("start", dernier)
    fin = m.get("end", debut + 0.2)
    mots.append({"mot": m["word"], "debut": round(debut, 3), "fin": round(fin, 3)})
    dernier = fin

with open(sys.argv[2], "w", encoding="utf-8") as f:
    f.write("// Généré par outils/mots.py à partir de la transcription whisperX. Ne pas modifier à la main.\n")
    f.write('import type { Mot } from "../charte/Textes";\n\n')
    f.write("export const mots: Mot[] = ")
    f.write(json.dumps(mots, ensure_ascii=False, indent=2))
    f.write(";\n")

for i, m in enumerate(mots):
    print(f"{i:3d} {m['debut']:7.2f} {m['fin']:7.2f}  {m['mot']}")
