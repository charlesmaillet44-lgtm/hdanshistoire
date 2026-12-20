# Auerstaedt (1806) : bilan du projet

Vidéo publiée : « La bataille que Napoléon a refusé de croire : le chef-d'œuvre de Davout », v3, 8 min 04.
Héros : le maréchal Davout. Phrase : « La victoire est aux plus obstinés. »
Ressort de la bataille : 26 000 Français seuls contre plus de 60 000 Prussiens, Bernadotte qui ne vient pas, puis Napoléon qui refuse de croire le rapport.

## Fichiers
- Script : `script.md`, `script-auerstaedt-v3.docx` (version enregistrée).
- Images : `KIT-images.*` (D1–D31, clips V1–V14), `KIT-cartes-et-clips.*`, corrections dans `corrections-D11-D13.*`, `correction-D18.*`, `prompts-D28-D31.*`. Générateur des .docx de prompts : `outils/auerstaedt/kit.py`.
- Montage : `src/auerstaedt/Auerstaedt.tsx` (plans et musique), `scenes.tsx` (Rapport 26 000 VS 60 000, bustes, phrase, bilan), `reperes.ts`, `mots.ts`.
- Voix : enregistrements bruts dans `voix/brut/` (E1…E23, plus S21, S24, S25 pour les Shorts), assemblés par `outils/auerstaedt/assembler.py` en `public/auerstaedt/voix.wav` (transcription `voix.json`).
- Bustes détourés : `public/auerstaedt/bustes/` (`outils/auerstaedt/bustes.py`). Effacement des aigles sur les drapeaux : `outils/auerstaedt/aigles.py`.
- Miniatures : `src/auerstaedt/Miniatures.tsx` (Stills `MiniatureAuerstaedtM1`, `M2`, `M3`, `M3b`), rendus dans `miniatures/`. Test A/B : M1, M2, M3b. Prompts et titres : `miniatures-et-titres.*`.
- Description, tags, chapitres : `description-youtube.*`. Traductions : `titres-descriptions-traduits.*` (en, es, de, pt, it).
- Sous-titres : `sous-titres/auerstaedt-{fr,en,es,de,pt,it}.srt` (167 répliques, mêmes temps).

## Réglages utiles
- Temps vidéo = 0,6 + temps voix, +4,5 s après la fin de « qui a tout changé » (+0,25 s).
- Musiques (`public/auerstaedt/musique/`, toutes de Pixabay) : War Epic → War Documentary → Emotional Inspiring → Heroic Military Trailer → Heroic Glory (climax à 60 s calé sur « Toute la ligne attaque ») → Dreams from St Helena.
- V13 (la déroute) : ne garder le clip qu'à partir de 5,1 s, après la volte-face du cheval ; le composant `Clip` ralentit automatiquement (vitesse minimale 0,6).
- Version d'envoi YouTube : x264 deux passes à 5 800 kb/s (≈ 345 Mo, sous la limite d'envoi de 400 Mo).

## Shorts
Méthode différente de Cocherel : chaque Short est fait d'extraits de la vidéo finale (`rendus/auerstaedt-v3.mp4`, non versionné) et de phrases nouvelles enregistrées pour l'occasion, afin que le Short raconte une histoire complète.
- Composant : `src/auerstaedt/shorts/Short.tsx` (vidéo 16:9 agrandie au centre sur fond flou, sous-titres mot à mot avec le mot prononcé en or, écran de fin de 2,6 s « LA SUITE ? »). Compositions `ShortAuerstaedt1` à `5`.
- Fabrication : `outils/auerstaedt/shorts/short2.py spec.json` (exemples `s1.json`, `s4.json`, `s5.json`) découpe les extraits, mixe les nouvelles phrases avec la musique et écrit `src/auerstaedt/shorts/sN.ts`. Rendu + loudnorm : `rendre-short.sh <Composition> <sortie.mp4>`. Les chemins pointent vers l'ancien dossier temporaire : à adapter.

| Short | Durée | Contenu | Musique de fin |
|---|---|---|---|
| 1. La phrase qui a retourné une bataille | 84 s | S21 (26 000 VS 60 000) + 199,55–232,3 + 348,55–388,2 | Emotional Inspiring |
| 2. Napoléon ne l'a pas cru | 58 s | 0,6–23,55 + 389,3–417,5 + 431,2–434,1 | Dreams from St Helena |
| 3. Comment arrêter des milliers de cavaliers ? | 58 s | 101,85–107,55 + 123,75–172,3 | Emotional Inspiring |
| 4. Le maréchal qui n'est pas venu | 56 s | 166,07–198,45 + 420,0–434,15 + S24 (Bernadotte en Suède) | Dreams from St Helena |
| 5. Le seul maréchal jamais vaincu | 51 s | 35,6–55,8 + S25 (V6-assaut) + 431,28–452,05 | Dreams from St Helena |

(temps en secondes de la vidéo v3)

Retours de l'utilisateur à retenir : un Short doit raconter quelque chose par lui-même, pas être un simple extrait ; démarrer pile sur la première phrase et sur le tempo de la musique ; après une coupe, reprendre exactement sur la phrase voulue, quand l'image précédente n'est plus visible.

## Pièges rencontrés
- **Revendication Content ID** : le Short 1 a été bloqué dans le monde entier pour « Heroic Glory » (« Grand glory » de Dvir Zilverstone, demandeur HAAWK), un morceau de Pixabay. Refait avec Emotional Inspiring. La vidéo complète utilise ce même morceau (≈ 4:52–6:32) : à surveiller.
- Gemini : les pièces jointes (« Joindre ») fonctionnent de nouveau ; répéter quand même la description du personnage dans le prompt.
- Aigles sur les drapeaux prussiens et français : à effacer (`aigles.py`) ou à interdire dans le prompt (« flags plain without any emblem »).
- Police : `"Source Sans 3"` doit être entre guillemets en CSS, sinon repli sur une police à empattements (le rendu de la vidéo garde ce repli, validé par l'utilisateur). Charger les polices avec `delayRender` pour les miniatures.
- Sous-titres des Shorts : whisperX sépare « 26 » et « 000 » ; `grouper` les fusionne pour ne jamais couper un nombre. Un extrait qui commence en plein mot perd ce mot : commencer dans le silence qui précède.
- Une musique trop courte (War Documentary, 68 s) laisse l'écran de fin muet : vérifier la longueur du morceau.
- Les tâches en arrière-plan s'arrêtent au bout de 30 min par défaut : donner un `timeout` long aux rendus enchaînés.
