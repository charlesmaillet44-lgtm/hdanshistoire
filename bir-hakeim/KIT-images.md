# Bir Hakeim — images et clips à générer

**Total : 29 images Gemini + 5 clips Veo.** Les images déjà faites pour le test sont réutilisées : fiche et expressions de Koenig (A, B), décor du fort (C), soldats (D), clip du fort (E).

**Je fabrique moi-même dans Remotion** (rien à générer) : toutes les cartes sur parchemin (Afrique du Nord, ligne de Gazala, contournement de Rommel, encerclement, couloir dans les mines, Égypte et El Alamein), les compteurs (3 700, 16 jours, 30 chars, 2 500), le télégramme, la phrase en or, les cartouches de noms et le panneau « Bir-Hakeim » de la station.

## Règles communes

- Dans Gemini, collez chaque prompt **tel quel** (il commence déjà par « Crée une image : »). Téléchargez en taille originale.
- **« Joindre »** : ajoutez l'image indiquée (trombone ou ➕) **avant** d'envoyer le prompt, pour garder le même visage.
- Les personnages réels sont décrits sans leur nom : Gemini refuse parfois les noms de personnes réelles, et le dessin reste plus cohérent.
- **Aucune croix gammée ni emblème nazi** : c'est demandé dans les prompts. Si Gemini en dessine quand même, régénérez (risque de démonétisation YouTube).
- Si une image est ratée, demandez une correction en une phrase (« même image, mais sans texte ») plutôt que de tout refaire.
- Nommez chaque fichier avec le code indiqué, par exemple `P1-rommel-fiche.png`.

## Répartition

| Compte | Contenu | Images |
|---|---|---|
| **Compte 1** | Personnages sur fond gris (à détourer) | P1 à P8 (8 images) |
| **Compte 2** | Décors et scènes | D1 à D20 (21 images) |
| **Flow (Veo)** | Clips animés à partir d'images du compte 2 | V1 à V5 (5 clips, environ 2 jours de crédits gratuits sur un compte, ou 1 jour par compte) |

Ordre conseillé : P1, P3, P5 d'abord (les fiches), car P2, P4, P6, D4 et D18 en ont besoin comme référence. P3 et P5 sont à générer sur le compte 1 puis à **télécharger et joindre** sur le compte 2 pour D4 et D18.

## Liste par partie de la vidéo

| Partie | Images |
|---|---|
| Accroche | D1, V1, C, E (fort), P1/P2 (Rommel), D |
| Koenig | B (Koenig), D2, D3, D4, P3/P4, D5 |
| Le piège du désert | D6, P7, P8, D7, V2, D8, D9, D10a, D10b, V3, D11, D12, D13, D14 |
| La phrase | D15, puis la séquence du test (Koenig, fort) |
| La sortie | D16, V4, D17, P5/P6, D18, V5, D19, D20, P2 (Rommel pensif) |
| Ce que ça a changé | cartes, B (Koenig), D1 |


## Compte 1 — personnages

### P1 — Rommel — fiche personnage → `P1-rommel-fiche.png`

```
Crée une image : Character model sheet of a German desert general in Libya, 1942: a man about fifty, square jaw, clean-shaven, sharp and intelligent eyes, sun-tanned. He wears a peaked officer cap with dust goggles pushed up on it, a checkered scarf around the neck, an open khaki tunic, khaki breeches and lace-up boots, a medal at the collar. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, arms slightly away from the body. Absolutely no swastika, no eagle emblem, no political symbol anywhere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P2 — Rommel — 4 expressions → `P2-rommel-expressions.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Create an expression sheet: a 2x2 grid of 4 head-and-shoulders portraits in three-quarter view facing right, all the same size and the exact same head position: 1 confident and calm, 2 irritated and frowning, 3 surprised with grudging respect, 4 thoughtful, eyes lowered. Keep the head angle identical in all 4 so they can be swapped in animation. No swastika, no political symbol.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P3 — Le chef de la France libre (de Gaulle) — fiche → `P3-degaulle-fiche.png`

```
Crée une image : Character model sheet of a very tall, thin French general in London, 1940, about fifty: long face, prominent nose, small moustache, solemn gaze. He wears a French kepi with two stars, a dark khaki officer tunic with a belt, khaki trousers. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P4 — De Gaulle — 2 expressions → `P4-degaulle-expressions.png`

**Joindre :** P3

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Create an expression sheet: 2 head-and-shoulders portraits side by side in three-quarter view facing left, same size and exact same head position: 1 grave and solemn, mouth closed; 2 speaking firmly, mouth slightly open. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P5 — Susan Travers — fiche → `P5-travers-fiche.png`

```
Crée une image : Character model sheet of a British woman volunteer driver of the Free French forces, Libya 1942, early thirties: short wavy hair tied back, determined face, slim. She wears a khaki desert shirt with rolled sleeves, khaki trousers, a small Cross of Lorraine badge on the chest, dust goggles around the neck. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P6 — Susan Travers — 2 expressions → `P6-travers-expressions.png`

**Joindre :** P5

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Create an expression sheet: 2 head-and-shoulders portraits side by side in three-quarter view facing right, same size and exact same head position: 1 focused, jaw set, eyes narrowed on the road; 2 exhausted relief, slight smile. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P7 — Visages de la brigade (1/2) → `P7-brigade-portraits-1.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view, of soldiers of the Free French brigade, Libya 1942: 1 a Spanish legionnaire of the Foreign Legion, weathered face, white kepi cover with neck flap; 2 a French navy rifleman (fusilier marin), young, round sailor cap with red pompom, khaki desert shirt. Both grave and dignified, a small Cross of Lorraine badge on each chest.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P8 — Visages de la brigade (2/2) → `P8-brigade-portraits-2.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view, of soldiers of the Free French brigade, Libya 1942: 1 a Tahitian soldier of the Pacific battalion, broad calm face, British-style steel helmet; 2 a soldier from French Equatorial Africa, proud and serious expression, khaki shirt and steel helmet. Both grave and dignified, drawn with respect and realistic features, no caricature, a small Cross of Lorraine badge on each chest.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```


## Compte 2 — décors et scènes

### D1 — Station Bir-Hakeim aujourd'hui (accroche + fin) → `D1-metro-bir-hakeim.png`

```
Crée une image : An elevated metro platform in Paris today, on a steel viaduct over the Seine, with the Eiffel Tower close behind in soft morning light. A few commuters walk and wait, seen from behind and in silhouette, a modern green-and-white metro train at the platform. Calm everyday atmosphere. Leave the station sign blank.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D2 — Narvik 1940 — fjord enneigé → `D2-narvik.png`

**Joindre :** A (fiche Koenig)

```
Crée une image : Using the attached character as the exact reference for the officer: Norway, spring 1940. Snowy mountains plunging into a dark fjord, a few French Foreign Legion soldiers in snow camouflage advancing in a line, the officer from the reference in the foreground watching through binoculars, wearing a greatcoat over his uniform. Cold grey-blue light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D3 — France, juin 1940 — l'effondrement → `D3-exode-1940.png`

```
Crée une image : A French country road in June 1940: a long column of civilian refugees with carts, bicycles and old cars, abandoned French army helmets on the roadside, a burning village far behind, heavy grey sky. Faces small and distant, sad and dignified, no violence shown.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D4 — Le micro de la BBC à Londres → `D4-micro-bbc.png`

**Joindre :** P3

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). London, 1940: the very tall French general from the reference standing in a small dim radio studio in front of an old ribbon microphone on a stand, papers in his hand, a clock and a red "on air" lamp on the wall (no letters on it), a narrow window with London rooftops at dusk.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D5 — La brigade française libre dans le désert → `D5-colonne-brigade.png`

```
Crée une image : A small column of Free French army vehicles in the Libyan desert, 1942: a few old trucks, light armoured carriers and towed field guns, soldiers riding on them, small Free French flags with a red Cross of Lorraine on a white field (simple shape, no letters). Long dust trail, bright hard light, vast empty horizon.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbols than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D6 — Ils creusent — préparation de la position → `D6-creusement.png`

```
Crée une image : Free French soldiers digging deep trenches and gun pits in hard stony desert ground, 1942: some swing pickaxes, some fill sandbags, two men lower a field gun into a pit, others carefully bury round anti-tank mines in a line marked with small stakes. Heat haze, rubble of a small ruined fort behind.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D7 — 27 mai — la charge des chars italiens → `D7-chars-italiens.png`

```
Crée une image : A wave of 1942 Italian medium tanks with riveted hulls charging across flat desert toward the viewer through clouds of dust, early morning light, small shell bursts kicking up sand in front of them. Dramatic low angle. No flags, no symbols.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D8 — Après l'attaque — les chars immobilisés → `D8-chars-detruits.png`

```
Crée une image : Aftermath on the flat desert: several wrecked 1942 Italian tanks immobilized and smoking in a minefield, one with a broken track, black smoke columns rising, a small group of Italian prisoners walking with raised hands, escorted by two Free French soldiers. No bodies, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D9 — L'ultimatum — l'envoyé au drapeau blanc → `D9-parlementaire.png`

```
Crée une image : Desert, 1942: a single German staff car stopped in front of barbed wire and sandbags, an enemy officer standing beside it holding a small white flag, facing two Free French soldiers who wait calmly behind the wire. Tense silence, long shadows. No swastika, no political symbol.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D10 — Le siège — les avions en piqué (ciel seul) → `D10a-avions-ciel.png`

```
Crée une image : Three vintage 1940s propeller aircraft with bent gull wings and fixed landing gear, diving steeply in formation across a pale hazy desert sky, seen from below. Plain sky only, nothing on the ground. Plain grey-green aircraft with no markings.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D10b — Le siège — la position sous les explosions (sans personne) → `D10b-explosions-position.png`

```
Crée une image : A dug-in desert position of sandbags and trenches near a small ruined fort, 1942, shaken by huge columns of sand and dust rising from the ground, debris in the air, hazy sky. No people visible.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D11 — Le siège — tempête de sable → `D11-tempete-sable.png`

```
Crée une image : A violent sandstorm sweeping over a dug-in desert position, 1942: soldiers hunched in trenches with scarves over their faces and goggles, a machine gun covered with a cloth, visibility low, everything tinted ochre, sun as a pale disc.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D12 — Gros plan — la dernière gourde → `D12-gourde.png`

```
Crée une image : Close-up of two dusty, sun-cracked hands of a soldier holding an old metal army water canteen and pouring the last few drops into a small tin cup, sandbags and sand behind, harsh sunlight. Simple, strong composition.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D13 — Le siège — les hommes dans leurs trous → `D13-abri-nuit.png`

```
Crée une image : Inside a cramped dugout in the desert, 1942, at night: exhausted Free French soldiers asleep sitting against sandbag walls, helmets on their knees, a small oil lamp casting warm light, dust falling from the ceiling after an explosion. Quiet and grave.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D14 — Le siège — l'infirmerie de fortune → `D14-infirmerie.png`

```
Crée une image : An underground first-aid post in a desert dugout, 1942: a doctor and a medic leaning over a wounded soldier lying on a stretcher, under a hanging lamp, bandages and medical boxes around, other wounded resting in the shadows. Restrained and respectful, no blood, no visible wounds.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D15 — Le message arrive — le poste radio → `D15-radio.png`

```
Crée une image : A radio operator in a sandbagged dugout, 1942, wearing headphones, writing a message on a pad by the light of a lamp, an old military radio set with dials beside him, an officer's hand reaching for the paper. Intimate, tense atmosphere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D16 — La sortie — la colonne dans la nuit → `D16-colonne-nuit.png`

```
Crée une image : Night in the desert, 1942: a long column of trucks and light vehicles moving slowly through a narrow lane in a minefield marked by small white tapes, soldiers walking beside them, a flare high in the sky casting harsh light and long shadows. Tense silence.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from flares, fire and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D17 — La sortie — le chaos → `D17-chaos-nuit.png`

```
Crée une image : Night in the desert, 1942: streaks of orange light crossing the dark sky, a truck on fire in the distance, small silhouettes of soldiers running forward, flares lighting the sand in orange. Dynamic composition, seen from far away.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from flares, fire and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D18 — La sortie — la voiture de Koenig → `D18-voiture-nuit.png`

**Joindre :** A + P5

```
Crée une image : Using the two attached characters as exact references: night in the desert, 1942. An open 1940s staff car racing through gunfire, the woman driver from the reference gripping the wheel, the general from the reference beside her, tracers flying past, a flare overhead, sand thrown by the wheels.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from flares, fire and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D19 — Au matin — la voiture criblée de balles → `D19-voiture-aube.png`

```
Crée une image : Dawn in the desert: an open 1940s staff car stopped on the sand, its body riddled with bullet holes, a cracked windscreen, first pink and gold light on the horizon, silence. No people.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D20 — Au lever du jour — les survivants → `D20-aube-camions.png`

```
Crée une image : Sunrise in the desert, 1942: exhausted Free French soldiers arriving at British army trucks, some sitting on the ground, some helped by comrades, British soldiers handing them water. Warm low light, long shadows, quiet relief.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (dusty khaki, sand, slate blue, brick red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```


## Flow (Veo) — 5 clips

Dans Flow, choisissez **« Frames to video »**, mettez l'image indiquée comme image de départ, puis collez le prompt.

### V1 → `V1-metro.mp4` (image de départ : D1)

```
Slow cinematic push-in. A metro train slowly pulls out of the platform, commuters walk past, gentle morning light, keep the exact flat-color comic illustration style, no new text, no camera shake.
```

### V2 → `V2-chars.mp4` (image de départ : D7)

```
The tanks advance slowly toward the camera through dust, sand bursts kicked up in front of them, heat haze, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V3 → `V3-explosions.mp4` (image de départ : D10b)

```
Columns of sand and dust rise and fall slowly, debris drifts, light flickers, keep the exact flat-color comic illustration style and outlines, no text.
```

### V4 → `V4-colonne-nuit.mp4` (image de départ : D16)

```
The column moves slowly forward through the minefield lane, the flare drifts down and flickers, shadows swing, keep the exact flat-color comic illustration style and outlines, no text.
```

### V5 → `V5-voiture-nuit.mp4` (image de départ : D18)

```
The car races forward through the night, tracers streak past, sand sprays from the wheels, the camera tracks alongside, keep the exact flat-color comic illustration style and outlines, no text.
```


## M'envoyer les fichiers

Envoyez-les au fur et à mesure, par lots, sans attendre d'avoir tout. Je commence le détourage et le montage dès les premiers. Et la voix off v2 enregistrée sur ElevenLabs, quand elle est prête : c'est elle qui cale tout le montage.
