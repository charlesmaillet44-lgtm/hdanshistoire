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
- Gemini refuse les scènes violentes (exemple : avions qui attaquent des soldats). Il faut alors scinder la scène en plans moins explicites. Les pièces jointes ont été refusées une fois (« can't edit images »), mais elles fonctionnent de nouveau (test Auerstaedt, décembre 2026) : garder « Joindre » pour la cohérence des visages, et répéter la description du personnage mot pour mot dans le prompt en secours.
- **Aucun symbole nazi** à l'image (risque de démonétisation). Les aigles et les croix gammées sont à effacer ou à cadrer hors champ.
- Musique : aucun crédit à ajouter dans la description.
- Ne pas commiter ni pousser sans accord.
- Avant de relancer un rendu complet pour un changement visuel, proposer un court test dédié.

## Méthode de montage (Remotion 4, 24 i/s, 1920×1080)
- Chaque plan est calé sur une phrase de la voix : `creerReperes(mots)` dans `src/charte/reperes.ts` fournit `repere("phrase")`, `fin()` et `extrait()`. Les appels doivent suivre l'ordre du texte.
- Transcription : `./transcrire.sh voix.wav dossier` (whisperX large-v3-turbo, français, environ 10 min pour 7 min de voix). Pour de courts enregistrements : `outils/transcrire_fw.py` (faster-whisper). Ensuite `outils/mots.py voix.json src/<projet>/mots.ts`. whisperX écrit les nombres en chiffres (« 3700 », « 91 »).
- Remplacer un passage de voix : repérer les silences avec `silencedetect`, couper dans un silence, régler le volume à −14,7 LUFS avec un limiteur, recoller avec des fondus de 20 ms, puis recaler les mots (voir `bir-hakeim/voix-v3/`).
- Musique (`src/charte/Musique.tsx`) : −31 LUFS sous la voix, −18 LUFS sans voix, avec ducking automatique.
- Rendu : `npx remotion render <Comp> sortie.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell --concurrency=4` (environ 25 min pour 7 min de vidéo). Ensuite loudnorm en deux passes à −14 LUFS (I=-14, TP=-1.5, LRA=11), puis une version 720p pour l'aperçu.
- Détourage des personnages : `outils/detourer.py`.
- Clips Veo : `PlanClip` (`src/charte/Plans.tsx`) accepte `vitesseFixe` (ralentir pour masquer une déformation) et `debut` (ne garder que la partie utile du clip). Toujours regarder un clip en entier avant de l'intégrer : Veo produit souvent des déformations après 3 ou 4 s.
- Baisser la musique sur un passage précis : `creux: [{ de, a, facteur }]` sur une piste de `Musique.tsx` (temps vidéo, rampes de 0,5 s).
- Supprimer un clic dans la voix : le localiser au RMS par tranches de 20 ms, puis mettre le passage à zéro avec des fondus de 10 ms (numpy + module `wave` ; `soundfile` n'est pas installé). Garder une copie de la voix d'origine.

## Livrables après le rendu
- Miniatures : composées dans Remotion (`src/cocherel/Miniature.tsx`, Stills `Cocherel-M*` en 1280×720) sur une image Gemini sans texte. Proposer 2 variantes pour un test A/B.
- Description et tags : `cocherel/description.*`, avec chapitres horodatés.
- Sous-titres : `outils/soustitres.py` produit le .srt français à partir de `mots.ts` et d'un fichier de réglages (exemple : `cocherel/soustitres-reglages.json`, avec corrections des noms propres). Traductions : traduire le texte phrase par phrase (`traduction-xx.txt`), puis `outils/traduire_srt.py` les cale sur les temps du .srt français. Langues habituelles : anglais, espagnol, allemand, portugais.
- Titre et description traduits dans ces 4 langues (`cocherel/traductions-titre-description.*`).
- Shorts YouTube (1080×1920) : `src/cocherel/Shorts.tsx`. Un Short est une liste d'extraits de la voix (temps voix), de plans (image, clip ou personnage détouré sur fond flou), un titre, des sous-titres mot à mot, une musique et un écran de fin. Couper chaque extrait dans un silence mesuré au RMS, jamais sur la fin d'un mot donnée par whisperX : sinon on entend le début du mot suivant. Le premier plan commence à 0 (pas de noir au début).
- Autre méthode de Shorts (Auerstaedt) : extraits de la vidéo finale + phrases nouvelles enregistrées par l'utilisateur, pour que chaque Short raconte une histoire complète (`src/auerstaedt/shorts/`, `outils/auerstaedt/shorts/`).

## Organisation des fichiers
- `bir-hakeim/` : script, kit d'images, voix enregistrées, notes. Ce dossier sert de modèle pour une nouvelle vidéo.
- `public/bir-hakeim/` : images, clips, voix, musique.
- `src/bir-hakeim/` : composition principale `BirHakeim.tsx`, scènes, miniature.
- `src/charte/` : composants réutilisables (carte, plans, marionnettes, musique, repères).
- Même organisation pour chaque vidéo : `cocherel/`, `public/cocherel/`, `src/cocherel/` ; `auerstaedt/`, `public/auerstaedt/`, `src/auerstaedt/` (outils propres au projet dans `outils/auerstaedt/`). Chaque projet terminé a une fiche `NOTES.md` (bilan, pièges, réglages) à lire avant de commencer le suivant.
- `rendus/` : vidéos et livrables. Ce dossier n'est pas versionné : l'utilisateur garde ses propres copies des vidéos finales.

## Vidéos publiées
1. **Bir Hakeim** (1942, Koenig) : v6 finale, 6 min 55. Titre retenu : « Ils ont tenu 16 jours face à Rommel : l'histoire de Bir Hakeim ».
2. **Cocherel** (1364, Du Guesclin) : v4 finale, 7 min 18. Titre retenu : « Le chevalier le plus laid de France qui a sauvé le sacre du roi ». Composition `Cocherel`, 3 Shorts, sous-titres en 5 langues. Bilan : `cocherel/NOTES.md`.
3. **Auerstaedt** (1806, Davout) : v3 finale, 8 min 04. Titre retenu : « La bataille que Napoléon a refusé de croire : le chef-d'œuvre de Davout ». Composition `Auerstaedt`, 5 Shorts, sous-titres en 6 langues (avec l'italien). Bilan : `auerstaedt/NOTES.md`.
