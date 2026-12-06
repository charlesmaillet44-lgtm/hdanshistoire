# Kit de test : Bir Hakeim (scène de 30 secondes)

**But :** valider le style « dessin animé sérieux » avant la première vidéo.
**Vous fabriquez :** 4 images dans Gemini, 1 clip dans Flow (Veo) et la voix off dans ElevenLabs.
**Je fais :** le découpage en marionnettes, l'animation, la synchronisation et le montage dans Remotion.

---

## Étape 0 : réglages à faire une fois

1. **Gemini** (gemini.google.com) : dans les paramètres, **désactivez le filigrane visible** si l'option existe dans votre pays. Le filigrane invisible SynthID reste toujours, c'est normal.
2. Téléchargez toujours les images **en taille originale**, en PNG si possible.
3. Si une image ne convient pas, régénérez-la ou demandez une correction en une phrase, par exemple : « même image, mais la moustache plus fine ». Gardez la meilleure version.

---

## Étape 1 : la voix off (ElevenLabs)

Enregistrez ce texte avec votre voix (environ 30 secondes), sur un ton posé et grave. Marquez une vraie pause avant la citation.

> Juin 1942. Désert de Libye. Au milieu de nulle part, un vieux fort en ruine : Bir Hakeim.
> Trois mille sept cents Français libres y sont encerclés par l'armée de Rommel.
> Depuis deux semaines, ils n'ont presque plus d'eau, presque plus de munitions… et plus aucune raison de tenir.
> Alors, depuis Londres, un message arrive pour leur général, Pierre Koenig :
> « Sachez et dites à vos troupes que toute la France vous regarde… et que vous êtes son orgueil. »

Exportez en **MP3 ou WAV** et nommez le fichier `voix.mp3`.

---

## Étape 2 : les 4 images (Gemini)

Collez chaque prompt **tel quel** dans Gemini, en le précédant de « Crée une image : ». Les prompts sont en anglais, car c'est la langue où les générateurs d'images respectent le mieux les détails techniques. Le **bloc de style** est le même dans les 4 prompts : c'est lui qui garantit la cohérence.

### Image A : fiche du personnage Koenig → `A-koenig-fiche.png`

```
Character model sheet of a French Free French brigadier general in the Libyan desert, 1942: a tall, lean man in his forties, thin dark moustache, tired but determined eyes, sun-tanned face. He wears a khaki French kepi with two small stars, a light khaki desert shirt with rolled sleeves, khaki shorts, long socks and boots, a small Cross of Lorraine badge on the chest. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, arms relaxed and slightly away from the body.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions about 4.5 heads tall, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no watermark. 16:9.
```

### Image B : expressions et bouches de Koenig → `B-koenig-expressions.png`

**Important :** joignez l'image A à ce prompt (bouton ➕ ou trombone dans Gemini), pour que Gemini dessine exactement le même personnage.

```
Using the attached character as the exact reference (same face, same kepi, same moustache, same colors, same drawing style), create an expression sheet: a grid of 8 head-and-shoulders portraits in three-quarter view, all the same size and same head position:
1 calm neutral, 2 grave and focused, 3 exhausted, 4 quiet determination, 5 eyes closed, 6 mouth slightly open (speaking "a"), 7 mouth rounded (speaking "o"), 8 lips pressed together (speaking "m").
Keep the head angle identical in all 8 so the parts can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette, serious and dignified mood, no gradients.
Plain flat light grey background, no text, no numbers, no labels, no watermark. 16:9.
```

### Image C : décor du fort de Bir Hakeim → `C-decor-fort.png`

```
Wide establishing shot of a small ruined old desert fort and a defensive position in the flat stony Libyan desert, June 1942: low crumbling stone walls, a few sandbag positions, dug-in trenches, distant burnt-out vehicles, heat haze on the horizon, a few thin columns of dark smoke far away, a small Free French flag with the Cross of Lorraine on a pole. Late afternoon light, long shadows. NO people in the scene.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (sand, dusty ochre, slate blue sky fading to warm parchment), serious and dignified mood, no gradients except a very subtle sky.
No text, no watermark. 16:9, wide cinematic framing with empty space in the lower-left third.
```

### Image D : les soldats épuisés → `D-soldats.png`

```
A group of five exhausted Free French soldiers in 1942 desert uniforms (khaki shirts, shorts, Adrian or British-style helmets, some with keffiyeh-like neck scarves) sitting and leaning against sandbags in a trench, sharing a last water canteen. Faces partly in shadow under their helmets, quiet and grave mood, no blood, no wounds.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, warm parchment), serious and dignified mood, semi-realistic proportions about 4.5 heads tall, no gradients.
Plain flat light grey background behind the group, no scenery, no text, no watermark. 16:9.
```

---

## Étape 3 : le clip vidéo (Flow, Veo)

Dans **Flow** (labs.google/flow), choisissez **« Frames to video »** (image vers vidéo). Mettez l'**image C** comme image de départ, puis collez ce prompt. Un clip coûte environ 10 de vos 50 crédits gratuits du jour.

```
Very slow cinematic push-in on this desert fort. Heat haze shimmers on the horizon, thin columns of smoke drift slowly in the distance, a light wind moves the small flag and lifts a little sand. Keep the exact same flat-color comic illustration style and outlines, no camera shake, no new objects, no people appearing, no text.
```

Téléchargez le résultat et nommez-le `E-clip-fort.mp4`. Si un filigrane visible « Veo » apparaît, gardez quand même le clip : on verra au montage.

---

## Étape 4 : m'envoyer les fichiers

Joignez-les dans le chat :
- `voix.mp3`
- `A-koenig-fiche.png`
- `B-koenig-expressions.png`
- `C-decor-fort.png`
- `D-soldats.png`
- `E-clip-fort.mp4`

**Si les images arrivent compressées** dans le chat (format .webp, image floue), dites-le-moi : on passera par un autre moyen d'envoi.

---

## Ce que je ferai ensuite

1. **Transcription** de la voix avec whisperX, pour obtenir le moment exact de chaque mot.
2. **Détourage :** les personnages sont séparés du fond gris.
3. **Découpage de Koenig en marionnette :** tête, expressions et bouches interchangeables.
4. **Montage dans Remotion :** clip du fort, cartouche `BIR HAKEIM — JUIN 1942`, soldats, Koenig, puis la phrase dans une bulle qui apparaît mot par mot sur votre voix.
5. **Rendu en MP4 :** je vous envoie la vidéo, et on ajuste la charte d'après le résultat.

## Plan de la scène (30 secondes)

| Temps (environ) | Texte de la voix | Image |
|---|---|---|
| 0 à 6 s | « Juin 1942… Bir Hakeim. » | Clip Veo du fort, puis le cartouche lieu et date |
| 6 à 11 s | « Trois mille sept cents Français libres… Rommel. » | Décor du fort avec une carte en surimpression : `3 700` contre l'armée de Rommel |
| 11 à 18 s | « Depuis deux semaines… aucune raison de tenir. » | Les soldats épuisés, zoom lent |
| 18 à 23 s | « Alors, depuis Londres… Pierre Koenig : » | Koenig grave, nom et grade à l'écran |
| 23 à 30 s | **La phrase** | Le fond s'assombrit, Koenig seul dans la lumière, la bulle apparaît mot par mot |
