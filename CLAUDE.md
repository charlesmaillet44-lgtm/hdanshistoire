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
- Personnages historiques : écrire leur nom dans le prompt Gemini (par exemple « General Charles de Gaulle »), en plus de la description physique, pour un visage plus ressemblant.
- Cartes : fournir à l'utilisateur un prompt Gemini pour le **fond de carte** (parchemin, sans texte ni flèches), pour une carte plus personnalisée. Claude ajoute ensuite dans Remotion les zones, flèches, noms et chiffres.
- **Aucun symbole nazi** à l'image (risque de démonétisation). Les aigles et les croix gammées sont à effacer ou à cadrer hors champ. Ne jamais écrire « swastika » ni nommer un symbole nazi dans un prompt Gemini : il refuse le prompt. Écrire seulement « no insignia, no political symbols ».
- Musique : aucun crédit à ajouter dans la description.
- Ne pas commiter ni pousser sans accord.
- Avant de relancer un rendu complet pour un changement visuel, proposer un court test dédié.

## Méthode de montage (Remotion 4, 24 i/s, 1920×1080)
- Chaque plan est calé sur une phrase de la voix : `creerReperes(mots)` dans `src/charte/reperes.ts` fournit `repere("phrase")`, `fin()` et `extrait()`. Les appels doivent suivre l'ordre du texte.
- Transcription : `./transcrire.sh voix.wav dossier` (whisperX large-v3-turbo, français, environ 10 min pour 7 min de voix). Pour de courts enregistrements, ou si `whisperx-env` manque : `fw-env/bin/python outils/transcrire_fw.py dossier fichier` (faster-whisper, tout format). Ensuite `outils/mots.py voix.json src/<projet>/mots.ts`. Whisper écrit les nombres en chiffres (« 3700 », « 91 ») et écorche les noms propres.
- Remplacer un passage de voix : repérer les silences avec `silencedetect`, couper dans un silence, régler le volume à −14,7 LUFS avec un limiteur, recoller avec des fondus de 20 ms, puis recaler les mots (voir `bir-hakeim/voix-v3/`). Chaîne utilisée par `outils/assembler_voix.py` : `highpass=f=70`, gain, `alimiter=limit=0.84:attack=5:release=50:level=false`. Comparer aussi le timbre par bandes (< 250 Hz, 250 Hz à 3 kHz, > 3 kHz) et corriger avec un `lowshelf` si besoin.
- Musique (`src/charte/Musique.tsx`) : −31 LUFS sous la voix, −18 LUFS sans voix, avec ducking automatique.
- Rendu : `npx remotion render <Comp> sortie.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell --concurrency=4` (environ 25 min pour 7 min de vidéo). Ensuite loudnorm en deux passes à −14 LUFS (I=-14, TP=-1.5, LRA=11), puis une version 720p pour l'aperçu.
- Fichier à envoyer : limite de 400 Mio. Au-delà, réencoder en x264 deux passes à 7000k (preset medium).
- Détourage des personnages : `outils/detourer.py`.
- Clips Veo : `PlanClip` (`src/charte/Plans.tsx`) accepte `vitesseFixe` (ralentir pour masquer une déformation), `debut` (ne garder que la partie utile du clip) et `depuis` (comme `debut`, mais la vitesse est calculée sur la partie gardée). Toujours regarder un clip en entier avant de l'intégrer : Veo produit souvent des déformations après 3 ou 4 s.
- Baisser la musique sur un passage précis : `creux: [{ de, a, facteur }]` sur une piste de `Musique.tsx` (temps vidéo, rampes de 0,5 s). Remonter une piste trop faible : `correction: (t) => facteur` (t depuis le début de la piste).
- Supprimer un clic dans la voix : le localiser au RMS par tranches de 20 ms, puis mettre le passage à zéro avec des fondus de 10 ms (numpy + module `wave` ; `soundfile` n'est pas installé). Garder une copie de la voix d'origine.
- Polices : `"Source Sans 3"` n'est pas un nom CSS valide sans guillemets, le navigateur garde alors la police précédente (repli en sérif). Si un même élément alterne entre deux polices, lui donner une `key` par style.

## Livrables après le rendu
- Miniatures : composées dans Remotion (`src/cocherel/Miniature.tsx`, Stills `Cocherel-M*` en 1280×720) sur une image Gemini sans texte. Proposer 2 variantes pour un test A/B.
- Description et tags : `cocherel/description.*`, avec chapitres horodatés.
- Sous-titres : `outils/soustitres.py` produit le .srt français à partir de `mots.ts` et d'un fichier de réglages (exemple : `cocherel/soustitres-reglages.json`, avec corrections des noms propres). Traductions : traduire le texte phrase par phrase (`traduction-xx.txt`), puis `outils/traduire_srt.py` les cale sur les temps du .srt français. Langues habituelles : anglais, espagnol, allemand, portugais.
- Autre outil de sous-titres (trêve de Noël) : `outils/sous_titres.py texte-dit.txt voix.json sortie.srt --debut … --coupure … --generique …` aligne le texte du script (et non la transcription) sur les temps de la voix. Avec `--mots-ts`, il écrit aussi les mots du script en TypeScript.
- Titre et description traduits dans ces 4 langues (`cocherel/traductions-titre-description.*`).
- Sous-titres de la Libération de Paris (6 langues, avec l'italien) : scripts dans `liberation-paris/sous-titres/travail/`, lancés depuis la racine du dépôt. `aligner.py` cale le texte du script sur les mots de whisperX, `decouper.py` découpe et écrit le .srt français (nombres remis en chiffres), puis on traduit `liste-fr.txt` ligne à ligne (`en.txt`, `es.txt`, `de.txt`, `pt-BR.txt`, `it.txt`) et `ecrire.py` écrit tous les .srt. Le .srt français omet le discours de De Gaulle, déjà sous-titré à l'image ; les autres langues le traduisent en italique. YouTube n'accepte qu'un titre traduit par langue.

## Shorts YouTube (1080×1920)
- Toujours commencer un Short par assez de contexte pour qu'il se comprenne seul. Pas de « le lendemain » sans la veille : faire réenregistrer la phrase si besoin.
- Méthode Cocherel (`src/cocherel/Shorts.tsx`) : un Short est une liste d'extraits de la voix (temps voix), de plans (image, clip ou personnage détouré sur fond flou), un titre, des sous-titres mot à mot, une musique et un écran de fin. Couper chaque extrait dans un silence mesuré au RMS, jamais sur la fin d'un mot donnée par whisperX : sinon on entend le début du mot suivant. Le premier plan commence à 0 (pas de noir au début).
- Méthode Auerstaedt : extraits de la vidéo finale + phrases nouvelles enregistrées par l'utilisateur, pour que chaque Short raconte une histoire complète (`src/auerstaedt/shorts/`, `outils/auerstaedt/shorts/`).
- Méthode trêve de Noël (`src/treve-noel-1914/Shorts.tsx`) : chaque Short est une liste d'extraits du script. L'image de la vidéo (muette, sans incrustations) est recadrée dans une fenêtre bordée d'or, avec la voix d'origine, une musique continue, l'accroche en haut, des sous-titres mot à mot (citations en italique), des cartouches et l'écran de fin. Par extrait : `cadrages` (zoom et centrage, par exemple un gros plan sur un visage), `images` (une image fixe ou un autre plan de la vidéo à la place d'une citation trop large), `cartouches`, et `voix` pour une phrase réenregistrée.
- Méthode Libération de Paris (`src/liberation-paris/shorts/`) : plein écran. `moteur.tsx` enchaîne des extraits de la voix finale (phrase de début, phrase de fin), chacun avec ses plans calés sur des phrases (`rel("phrase")` pour un temps dans le plan) ; `vertical.tsx` recadre les images et clips 16:9 en vertical avec un travelling (`ImageV`, `ClipV`) et fournit `PortraitV`, `CitationV`, `CompteurV`, `PhotoAgenceV`, ainsi que `Recadre` pour réutiliser un plan 16:9 (cartes, message manuscrit). Sous-titres mot à mot à partir de `motsAlignes.ts` (texte du script) ; un plan `muet` les masque quand le texte est déjà à l'image. Mise en page : titre à 190–420 px, étiquettes et noms à 440 px, sous-titres à 1290 px, rien d'important sous 1500 px.
- Rendu, puis loudnorm à −14 LUFS, x264 crf 20, AAC 256k. Fiche de publication (titres, descriptions courtes, calendrier) en .docx.

## Organisation des fichiers
- `bir-hakeim/` : script, kit d'images, voix enregistrées, notes. Ce dossier sert de modèle pour une nouvelle vidéo.
- `public/bir-hakeim/` : images, clips, voix, musique.
- `src/bir-hakeim/` : composition principale `BirHakeim.tsx`, scènes, miniature.
- `src/charte/` : composants réutilisables (carte, plans, marionnettes, musique, repères).
- Même organisation pour chaque vidéo : `cocherel/`, `public/cocherel/`, `src/cocherel/` ; `auerstaedt/`, `public/auerstaedt/`, `src/auerstaedt/` (outils propres au projet dans `outils/auerstaedt/`) ; `treve-noel-1914/`, `public/treve-noel-1914/`, `src/treve-noel-1914/` ; `liberation-paris/`, `public/liberation-paris/`, `src/liberation-paris/` (vidéos rendues dans `liberation-paris/*.mp4` et `liberation-paris/shorts/*.mp4`, non versionnées). Chaque projet terminé a une fiche `NOTES.md` (bilan, pièges, réglages) à lire avant de commencer le suivant.
- `rendus/` : vidéos et livrables. Ce dossier n'est pas versionné : l'utilisateur garde ses propres copies des vidéos finales.

## Vidéos publiées
1. **Bir Hakeim** (1942, Koenig) : v6 finale, 6 min 55. Titre retenu : « Ils ont tenu 16 jours face à Rommel : l'histoire de Bir Hakeim ».
2. **Cocherel** (1364, Du Guesclin) : v4 finale, 7 min 18. Titre retenu : « Le chevalier le plus laid de France qui a sauvé le sacre du roi ». Composition `Cocherel`, 3 Shorts, sous-titres en 5 langues. Bilan : `cocherel/NOTES.md`.
3. **Auerstaedt** (1806, Davout) : v3 finale, 8 min 04. Titre retenu : « La bataille que Napoléon a refusé de croire : le chef-d'œuvre de Davout ». Composition `Auerstaedt`, 5 Shorts, sous-titres en 6 langues (avec l'italien). Bilan : `auerstaedt/NOTES.md`.
4. **La trêve de Noël** (1914-1915, Louis Barthas) : v6 finale, 7 min 02 (`src/treve-noel-1914/TreveNoel.tsx`). Titres en test A/B : « Noël 1914 : la fraternisation que l'état-major a punie » et « 1914 : le jour où Français et Allemands ont cessé le feu pour Noël ». Miniature M3 de nuit (`Miniature.tsx`), M4 en réserve. Publication conseillée le dimanche 20 décembre à 17 h, puis 5 Shorts du 21 au 25 décembre.
5. **La libération de Paris** (24-25 août 1944, Dronne et la Nueve, Leclerc) : version finale, 9 min 05 (`src/liberation-paris/LiberationParis.tsx`). Phrase : « Tenez bon. Nous arrivons. ». Test A/B de trois titres et miniatures (`src/liberation-paris/Miniatures.tsx`) : « Dronne : le capitaine entré le premier dans Paris » (LIBÉRATEUR / LA NUEVE), « Les premiers libérateurs de Paris parlaient espagnol : l'histoire de la Nueve » (PARIS LIBÉRÉ / 146 ESPAGNOLS), « Quand Leclerc a libéré Paris des Allemands et des Américains en 1944 » (DÉSOBÉIR / AUX AMÉRICAINS). Description, tags et traductions : `liberation-paris/publication-youtube.*` ; sous-titres en 6 langues : `liberation-paris/sous-titres/`. 5 Shorts : « Ils parlaient espagnol », « Le message tombé du ciel », « La France contre ses alliés », « Mort aux cons », « La bataille des images » (`liberation-paris/shorts/publication-shorts.*`).
