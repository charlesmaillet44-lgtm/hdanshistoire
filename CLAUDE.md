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
- Gemini refuse les scènes violentes (exemple : avions qui attaquent des soldats). Il faut alors scinder la scène en plans moins explicites.
- Gemini accepte les pièces jointes : joindre la fiche d'un personnage (indiquer « **Joindre :** P1 » au-dessus du prompt) pour garder le même visage d'une image à l'autre.
- Personnages historiques : écrire leur nom dans le prompt Gemini (par exemple « General Charles de Gaulle »), en plus de la description physique, pour un visage plus ressemblant.
- Cartes : fournir à l'utilisateur un prompt Gemini pour le **fond de carte** (parchemin, sans texte ni flèches), pour une carte plus personnalisée. Claude ajoute ensuite dans Remotion les zones, flèches, noms et chiffres.
- **Aucun symbole nazi** à l'image (risque de démonétisation). Les aigles et les croix gammées sont à effacer ou à cadrer hors champ. Ne jamais écrire « swastika » ni nommer un symbole nazi dans un prompt Gemini : il refuse le prompt. Écrire seulement « no insignia, no political symbols ».
- Musique : aucun crédit à ajouter dans la description.
- Ne pas commiter ni pousser sans accord.
- Avant de relancer un rendu complet pour un changement visuel, proposer un court test dédié.

## Méthode de montage (Remotion 4, 24 i/s, 1920×1080)
- Chaque plan est calé sur une phrase de la voix : `creerReperes(mots)` dans `src/charte/reperes.ts` fournit `repere("phrase")`, `fin()` et `extrait()`. Les appels doivent suivre l'ordre du texte.
- Transcription : `./transcrire.sh voix.wav dossier` (whisperX large-v3-turbo, français, environ 10 min pour 7 min de voix). Ensuite `outils/mots.py voix.json src/<projet>/mots.ts`. whisperX écrit les nombres en chiffres (« 3700 », « 91 »).
- Remplacer un passage de voix : repérer les silences avec `silencedetect`, couper dans un silence, régler le volume à −14,7 LUFS avec un limiteur, recoller avec des fondus de 20 ms, puis recaler les mots (voir `bir-hakeim/voix-v3/`).
- Musique (`src/charte/Musique.tsx`) : −31 LUFS sous la voix, −18 LUFS sans voix, avec ducking automatique.
- Rendu : `npx remotion render <Comp> sortie.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell --concurrency=4` (environ 25 min pour 7 min de vidéo). Ensuite loudnorm en deux passes à −14 LUFS (I=-14, TP=-1.5, LRA=11), puis une version 720p pour l'aperçu.
- Détourage des personnages : `outils/detourer.py`.

## Organisation des fichiers
- `bir-hakeim/` : script, kit d'images, voix enregistrées, notes. Ce dossier sert de modèle pour une nouvelle vidéo.
- `public/bir-hakeim/` : images, clips, voix, musique.
- `src/bir-hakeim/` : composition principale `BirHakeim.tsx`, scènes, miniature.
- `src/charte/` : composants réutilisables (carte, plans, marionnettes, musique, repères).
- `rendus/` : vidéos et livrables. Ce dossier n'est pas versionné.

## Vidéos publiées
1. **Bir Hakeim** (1942, Koenig) : v6 finale, 6 min 55. Titre retenu : « Ils ont tenu 16 jours face à Rommel : l'histoire de Bir Hakeim ».
