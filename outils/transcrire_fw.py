"""Transcrit des fichiers audio en français avec faster-whisper (sans PyTorch).

Usage : python transcrire_fw.py dossier_sortie fichier1.wav (WAV mono 16 kHz) [fichier2.wav ...]
Écrit pour chaque fichier un JSON au format de whisperX : { "segments": [...], "word_segments": [...] }.
"""
import json, os, sys, wave
import numpy as np
from faster_whisper import WhisperModel

sortie = sys.argv[1]
os.makedirs(sortie, exist_ok=True)
modele = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
for chemin in sys.argv[2:]:
    w0 = wave.open(chemin)
    assert w0.getframerate() == 16000 and w0.getnchannels() == 1, "WAV mono 16 kHz attendu"
    audio = np.frombuffer(w0.readframes(w0.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    segments, _ = modele.transcribe(audio, language="fr", word_timestamps=True, vad_filter=False, beam_size=5)
    segs, mots = [], []
    for s in segments:
        w = [{"word": m.word.strip(), "start": round(m.start, 3), "end": round(m.end, 3), "score": round(m.probability, 3)} for m in s.words]
        segs.append({"start": s.start, "end": s.end, "text": s.text.strip(), "words": w})
        mots += w
    nom = os.path.splitext(os.path.basename(chemin))[0]
    json.dump({"segments": segs, "word_segments": mots}, open(os.path.join(sortie, nom + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(nom, "|", " ".join(s["text"] for s in segs), flush=True)
