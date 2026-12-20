# Chaîne YouTube Hdanshistoire : règles et méthode

Toujours répondre **en français**.

## La chaîne
- Promesse : « Je t'aide à découvrir les héros français oubliés qui ont retourné le cours d'une bataille, avec la phrase qui a tout changé. »
- Format : une bataille, un héros, une phrase. Vidéos de 7 à 8 minutes, débit soutenu.
- Style visuel : bande dessinée « ligne claire » sérieuse (franco-belge), traits noirs nets, couleurs sourdes, tons parchemin et sépia.
- Charte : `charte-graphique.md`. Couleurs et polices (Cinzel, EB Garamond, Source Sans 3) dans `src/charte/theme.ts`.
- Identité de chaîne : `rendus/chaine-*` (bannière, profil, filigrane) et `src/bir-hakeim/Chaine.tsx`.

## Répartition du travail
- **L'utilisateur** : enregistre sa propre voix (fichiers .m4a, souvent un fichier par paragraphe), génère les images avec Gemini et les clips avec Veo, choisit la musique dans la YouTube Audio Library.
- **Claude** : script, prompts d'images, montage Remotion, mixage, rendu, sous-titres, description, miniature.

## Règles à respecter
- Prompts d'images : commencer par « Crée une image : », écrire le prompt en anglais, reprendre le bloc de style commun. Fournir un .docx ou un .pdf, car l'utilisateur ne peut pas ouvrir les .md.
- Gemini refuse les scènes violentes (exemple : avions qui attaquent des soldats). Il faut alors scinder la scène en plans moins explicites. Les pièces jointes sont de nouveau acceptées : joindre la fiche d'un personnage (« Joindre : P1 ») pour garder le même visage d'une image à l'autre.
- **Aucun symbole nazi** à l'image (risque de démonétisation). Les aigles et les croix gammées sont à effacer ou à cadrer hors champ.
- Musique : aucun crédit à ajouter dans la description.
- Ne pas commiter ni pousser sans accord.
- Avant de relancer un rendu complet pour un changement visuel, proposer un court test dédié.

## Méthode de montage (Remotion 4, 24 i/s, 1920×1080)
- Chaque plan est calé sur une phrase de la voix : `creerReperes(mots)` dans `src/charte/reperes.ts` fournit `repere("phrase")`, `fin()` et `extrait()`. Les appels doivent suivre l'ordre du texte.
- Transcription : `./transcrire.sh voix.wav dossier` (whisperX large-v3-turbo, français, environ 10 min pour 7 min de voix). Si `whisperx-env` manque, utiliser faster-whisper : `fw-env/bin/python outils/transcrire_fw.py dossier fichier.wav` (WAV mono 16 kHz). Ensuite `outils/mots.py voix.json src/<projet>/mots.ts`. Whisper écrit les nombres en chiffres (« 3700 », « 91 ») et écorche les noms propres.
- Remplacer un passage de voix : repérer les silences avec `silencedetect`, couper dans un silence, régler le volume à −14,7 LUFS avec un limiteur, recoller avec des fondus de 20 ms, puis recaler les mots (voir `bir-hakeim/voix-v3/`). Chaîne utilisée par `outils/assembler_voix.py` : `highpass=f=70`, gain, `alimiter=limit=0.84:attack=5:release=50:level=false`. Comparer aussi le timbre par bandes (< 250 Hz, 250 Hz à 3 kHz, > 3 kHz) et corriger avec un `lowshelf` si besoin.
- Musique d'une piste trop faible au début : paramètre `correction` de `Piste` (enveloppe de gain en fonction du temps).
- Musique (`src/charte/Musique.tsx`) : −31 LUFS sous la voix, −18 LUFS sans voix, avec ducking automatique.
- Rendu : `npx remotion render <Comp> sortie.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell --concurrency=4` (environ 25 min pour 7 min de vidéo). Ensuite loudnorm en deux passes à −14 LUFS (I=-14, TP=-1.5, LRA=11), puis une version 720p pour l'aperçu.
- Détourage des personnages : `outils/detourer.py`.
- Sous-titres : `outils/sous_titres.py texte-dit.txt voix.json sortie.srt --debut … --coupure … --generique …` aligne le texte du script (et non la transcription) sur les temps de la voix. Avec `--mots-ts`, il écrit aussi les mots du script en TypeScript (utilisés par les Shorts).
- Fichier à envoyer : limite de 400 Mio. Au-delà, réencoder en x264 deux passes à 7000k (preset medium).
- Polices : `"Source Sans 3"` n'est pas un nom CSS valide sans guillemets, le navigateur garde alors la police précédente (repli en sérif). Si un même élément alterne entre deux polices, lui donner une `key` par style.

## Shorts (1080×1920)
- Modèle : `src/treve-noel-1914/Shorts.tsx`. Chaque Short est une liste d'extraits du script : l'image de la vidéo (muette, sans incrustations) recadrée dans une fenêtre bordée d'or, la voix d'origine, une musique continue, l'accroche en haut, des sous-titres mot à mot (citations en italique), des cartouches et l'écran de fin « LA VIDÉO COMPLÈTE SUR LA CHAÎNE ».
- Par extrait : `cadrages` (zoom et centrage, par exemple un gros plan sur un visage), `images` (une image fixe ou un autre plan de la vidéo à la place d'une citation trop large), `cartouches`, et `voix` pour une phrase réenregistrée.
- Commencer chaque Short par assez de contexte pour qu'il se comprenne seul. Pas de « le lendemain » sans la veille : faire réenregistrer la phrase si besoin.
- Rendu, puis loudnorm à −14 LUFS, x264 crf 20, AAC 256k, dans `rendus/shorts/`. Fiche de publication (titres, descriptions courtes, calendrier) en .docx.

## Organisation des fichiers
- `bir-hakeim/` : script, kit d'images, voix enregistrées, notes. Ce dossier sert de modèle pour une nouvelle vidéo.
- `public/bir-hakeim/` : images, clips, voix, musique.
- `src/bir-hakeim/` : composition principale `BirHakeim.tsx`, scènes, miniature.
- `treve-noel-1914/`, `public/treve-noel-1914/`, `src/treve-noel-1914/` : même organisation pour la trêve de Noël, avec les Shorts.
- `src/charte/` : composants réutilisables (carte, plans, marionnettes, musique, repères).
- `rendus/` : vidéos et livrables. Ce dossier n'est pas versionné.

## Vidéos publiées
1. **Bir Hakeim** (1942, Koenig) : v6 finale, 6 min 55. Titre retenu : « Ils ont tenu 16 jours face à Rommel : l'histoire de Bir Hakeim ».
2. **La trêve de Noël** (1914-1915, Louis Barthas) : v6 finale, 7 min 02 (`src/treve-noel-1914/TreveNoel.tsx`). Titres en test A/B : « Noël 1914 : la fraternisation que l'état-major a punie » et « 1914 : le jour où Français et Allemands ont cessé le feu pour Noël ». Miniature M3 de nuit (`Miniature.tsx`), M4 en réserve. Publication conseillée le dimanche 20 décembre à 17 h, puis 5 Shorts du 21 au 25 décembre.
