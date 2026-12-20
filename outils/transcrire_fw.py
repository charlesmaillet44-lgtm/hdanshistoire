"""Transcrit des fichiers audio (tout format lu par ffmpeg) en français avec faster-whisper, sans PyTorch.

Usage : python transcrire_fw.py dossier_sortie fichier1 [fichier2 ...]
Écrit pour chaque fichier un JSON au format de whisperX : { "segments": [...], "word_segments": [...] }.
"""
import sys, json, os, subprocess
import numpy as np
def charger(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,dtype=np.float32)
from faster_whisper import WhisperModel
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
for f in sys.argv[2:]:
    segs, info = m.transcribe(charger(f), language="fr", word_timestamps=True, vad_filter=False, beam_size=5)
    out = {"segments": [], "word_segments": []}
    for s in segs:
        mots = [{"word": w.word.strip(), "start": round(w.start,3), "end": round(w.end,3), "score": round(w.probability,3)} for w in s.words]
        out["segments"].append({"start": s.start, "end": s.end, "text": s.text.strip(), "words": mots})
        out["word_segments"] += mots
    base = os.path.splitext(os.path.basename(f))[0]
    json.dump(out, open(os.path.join(sys.argv[1], base + ".json"), "w"), ensure_ascii=False, indent=1)
    print(base, " ".join(s["text"] for s in out["segments"]), flush=True)
