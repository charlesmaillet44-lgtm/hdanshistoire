"""Assemble les enregistrements d'une vidéo en une seule voix.
Usage : python3 assembler_voix.py dossier sortie.wav "E1:0.9,E2:0.7,..."
Chaque entrée « nom:pause » : la pause (s) qui suit l'enregistrement.
Bornes forcées possibles : « nom:pause:debut-fin » (s, l'une ou l'autre peut être vide),
pour couper une phrase reprise dans l'enregistrement suivant.
Pour chaque fichier : coupe des silences de début et de fin (silencedetect),
normalisation à −14,7 LUFS avec limiteur, fondus de 20 ms.
Écrit aussi sortie.json : décalage de chaque enregistrement dans la voix,
et les mots décalés (format whisperX) à partir des dossier/<nom>.json.
"""
import json, os, re, subprocess, sys

dossier, sortie, plan = sys.argv[1], sys.argv[2], sys.argv[3]
tmp = os.path.join(dossier, "norm")
os.makedirs(tmp, exist_ok=True)

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True).stderr

def duree(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)

morceaux, mots, decalages = [], [], {}
t = 0.0
for i, entree in enumerate(plan.split(",")):
    champs = entree.split(":")
    nom, pause = champs[0], champs[1]
    force_a, force_b = (champs[2].split("-") + [""])[:2] if len(champs) > 2 else ("", "")
    src = os.path.join(dossier, nom + ".m4a")
    d = duree(src)
    # Silences repérés sur le WAV mono 16 kHz de la transcription (mêmes temps).
    sil = run(["ffmpeg", "-hide_banner", "-i", os.path.join(dossier, nom + ".wav"), "-af", "silencedetect=n=-45dB:d=0.25", "-f", "null", "-"])
    debuts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", sil)]
    fins = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", sil)]
    a = max(0.0, fins[0] - 0.06) if debuts and debuts[0] < 0.05 else 0.0
    b = min(d, debuts[-1] + 0.18) if debuts and len(fins) == len(debuts) and fins[-1] > d - 0.05 else d
    if force_a:
        a = float(force_a)
    if force_b:
        b = float(force_b)
    # Mesure du niveau sur la partie gardée, puis gain + limiteur.
    m = run(["ffmpeg", "-hide_banner", "-ss", str(a), "-to", str(b), "-i", src, "-af", "ebur128", "-f", "null", "-"])
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
    gain = -14.7 - lufs
    out = os.path.join(tmp, nom + ".wav")
    lg = b - a
    # Le limiteur fait perdre du volume : on corrige le gain en deux passes.
    for _ in range(3):
        af = f"highpass=f=70,volume={gain:.2f}dB,alimiter=limit=0.84:attack=5:release=50:level=false,afade=t=in:d=0.02,afade=t=out:st={lg-0.02:.3f}:d=0.02"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(a), "-to", str(b), "-i", src, "-af", af, "-ar", "48000", "-ac", "1", out], check=True)
        mesure = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", run(["ffmpeg", "-hide_banner", "-i", out, "-af", "ebur128", "-f", "null", "-"]))[-1])
        if abs(mesure + 14.7) < 0.2:
            break
        gain += -14.7 - mesure
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", out, "-af", f"apad=pad_dur={pause}", out + ".pad.wav"], check=True)
    os.replace(out + ".pad.wav", out)
    morceaux.append(out)
    decalages[nom] = round(t - a, 3)
    js = os.path.join(dossier, nom + ".json")
    for w in json.load(open(js, encoding="utf-8"))["word_segments"]:
        # Whisper place parfois le premier mot à 0 s : on le ramène au début du morceau.
        if w["end"] > a + 0.05 and w["start"] < b - 0.05:
            debut = max(w["start"], a)
            mots.append({**w, "start": round(debut - a + t, 3), "end": round(min(w["end"], b) - a + t, 3)})
    print(f"{nom}: {a:.2f}–{b:.2f} s, {lufs:.1f} LUFS → gain {gain:+.1f} dB → {mesure:.1f} LUFS, début dans la voix {t:.2f} s")
    t += lg + float(pause)

liste = os.path.join(tmp, "liste.txt")
open(liste, "w").write("".join(f"file '{os.path.abspath(m)}'\n" for m in morceaux))
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", liste, "-c:a", "pcm_s16le", sortie], check=True)
json.dump({"decalages": decalages, "word_segments": mots}, open(os.path.splitext(sortie)[0] + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("Voix :", sortie, f"{duree(sortie):.2f} s")
