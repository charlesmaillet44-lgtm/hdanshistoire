# Cocherel (1364) : bilan du projet

Vidéo publiée : « Le chevalier le plus laid de France qui a sauvé le sacre du roi », v4, 7 min 18.
Héros : Bertrand Du Guesclin. Phrase : « Je suis fort laid et mal fait, jamais je ne serai aimé des dames ; mais je saurai me faire craindre des ennemis du roi. » (tradition, présentée avec « on lui prête »). Ruse de la bataille : la fausse retraite qui fait descendre les Anglais de leur colline.

## Fichiers
- Script : `script.md`, `script-cocherel-v4.docx` (version enregistrée).
- Images : `KIT-images.*` (prompts D1–D33, personnages P1–P9, clips V1–V10), corrections dans `prompts-corrections.*`, `prompt-D34.*`.
- Carte de France : `src/cocherel/CarteFrance.tsx` (calibrage dans `carte-calibrage.md`, frontières du royaume en pointillés rouges).
- Montage : `src/cocherel/Cocherel.tsx` (plans), `scenes.tsx` (scènes animées, dont Saint-Denis avec rayons de lumière), `mots.ts` (transcription).
- Voix : `public/cocherel/voix/voix-cocherel.wav` (48 kHz mono). La copie avant suppression du clic est dans `cocherel/voix/voix-cocherel-avant-clic.wav` (non versionnée).
- Miniatures : `src/cocherel/Miniature.tsx`, M1b en principale, M5 en test A/B.
- Description, tags, chapitres : `description.*`. Traductions : `traductions-titre-description.*`.
- Sous-titres : `cocherel.{fr,en,es,de,pt}.srt`, réglages `soustitres-reglages.json`.
- Shorts : `src/cocherel/Shorts.tsx` (compositions `Cocherel-Short-Laid`, `-Colline`, `-Cles`).

## Réglages utiles
- Temps vidéo = 0,6 + temps voix, +4,5 s après la coupure à 42,495 s (générique).
- Musiques : `public/cocherel/musique/`. Creux de musique à 414–419 s (facteur 0,63) pour dégager la voix.
- Clic supprimé dans la voix entre 389,55 et 391,45 s.

## Shorts
| Short | Durée | Extraits de voix | Musique |
|---|---|---|---|
| Le plus laid de France | 41 s | 30,78–36,62 ; 48,99–80,2 | the-mountain-triumph (dès 20 s) |
| La colline imprenable | 65 s | 181,06–189 ; 217,52–231,6 ; 232,78–236,38 ; 243,11–258,38 ; 264,28–279 ; 279,93–282,18 ; 287,7–289,94 | fantasy-adventure-trailer (dès 25 s) |
| Les clés sur son cercueil | 57 s | 325,9–355,62 ; 364,8–370,45 ; 372,29–389,75 | triumphant-long (dès 60 s) |

Retours de l'utilisateur à retenir : pas de noir au début ; couper avant que la voix ne reprenne (on entendait « Pendant », « Du », « John », « Aujourd'hui ») ; pas de changement de scène à la toute fin.

## Pièges rencontrés
- Veo : un cheval qui franchit une barrière part en vrille. Écrire les prompts sans obstacle (pas de barrière de lice avant 1400, de toute façon).
- Veo : V8 se déforme après 3,3 s → ralenti à 0,5 pour n'en montrer que le début. V6 : nouvelle tentative inutilisable, on a gardé l'ancienne.
- Les noms de fichiers des clips V8–V10 envoyés par l'utilisateur étaient inversés : toujours vérifier le contenu.
- Une image envoyée dans le chat n'est pas toujours enregistrée sur le disque : demander de la renvoyer si le fichier manque.
- Les images Gemini ont parfois un cadre blanc : le rogner avant intégration.
- whisperX écrit « Duguay-Clin », « capital », « Butch » : corrections dans les sous-titres et les Shorts. Une correction peut dépendre du contexte (« Il » → « Ils ») : la clé peut être `mot@temps`.
- Sous-titres des Shorts : mettre des espaces entre les mots (sinon pas de retour à la ligne) et les placer bas (`paddingTop: 1430`) pour ne pas cacher les visages.
- `SendUserFile` refuse au-delà d'environ 400 Mo : réencoder la version YouTube à 6,5 Mb/s (355 Mo).
