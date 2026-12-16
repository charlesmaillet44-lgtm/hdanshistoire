# Auerstaedt — images et clips à générer

**Total : 36 images + 2 cartes (C1, C2) dans Gemini, et 11 clips Veo.** Les cartes et les clips V7 à V11 sont à la fin du document. D'après le script v3 (environ 10 min).

**Je fabrique moi-même dans Remotion** (rien à générer) : toutes les cartes sur parchemin (l'Europe en 1806, la marche vers le nord, le piège d'Iéna et d'Auerstaedt côte à côte, le plateau avec Kösen, Hassenhausen, le Spielberg, Poppel, le Sonnenberg et Eckartsberga, l'arrivée des trois divisions, l'attaque générale, la fuite vers Weimar), le **schéma animé du carré** (vu de dessus, la charge qui se brise en deux), les compteurs (26 000 contre 60 000, « 1 contre 2 », 10 000, 3 000, plus de 100 canons, « 1 sur 4 »), le texte du bulletin sur parchemin, la phrase en or, les cartouches de noms et les dates.

## Règles communes

- Dans Gemini, collez chaque prompt **tel quel** (il commence déjà par « Crée une image : »). Téléchargez en taille originale.
- **« Joindre »** : ajoutez l'image indiquée (trombone ou ➕) **avant** d'envoyer le prompt, pour garder le même visage. La description du personnage est aussi répétée mot pour mot dans le prompt, pour plus de sûreté.
- Les personnages réels sont décrits sans leur nom : Gemini refuse parfois les noms de personnes réelles.
- **Aucun aigle** : ni l'aigle impérial français (sur les hampes des drapeaux), ni l'aigle noir prussien. C'est demandé dans chaque prompt. Si Gemini en dessine quand même, régénérez ou demandez « même image, sans aucun aigle ».
- **Si Gemini refuse une scène de combat** (D11, D12, D20, D22) : relancez en retirant les mots « charging », « firing » ou « falls », ou scindez en deux plans (les cavaliers seuls, puis le carré seul). Je ferai le lien au montage.
- Si une image est ratée, demandez une correction en une phrase (« même image, mais sans texte ») plutôt que de tout refaire.
- Nommez chaque fichier avec le code indiqué, par exemple `P1-davout-fiche.png`.

## Répartition

| Compte | Contenu | Images |
|---|---|---|
| **Compte 1** | Personnages sur fond gris (à détourer) | P1 à P9 (9 images) |
| **Compte 2** | Décors et scènes | D1 à D31 (31 images) |
| **Flow (Veo)** | Clips animés à partir d'images du compte 2 | V1 à V6 (6 clips) |

Ordre conseillé : P1, P3, P5 et P7 d'abord, car d'autres images en ont besoin comme pièce jointe : P1 pour P2, D2, D16 et D27 ; P3 pour P4, D1 et D6 ; P5 pour D14 ; P7 pour D20. Générez-les sur le compte 1, téléchargez-les, puis joignez-les sur le compte 2.

## Liste par partie de la vidéo

| Partie | Images |
|---|---|
| Accroche | D1, P3/P4 (« voit double »), D13, P1/P2 |
| L'homme : Davout | P1/P2, D2, D3 |
| Le piège | carte, D4, D5, D6 + V1, P3/P4, D7, carte du piège, D8, P7 (le roi) |
| Le brouillard | D9 + V2, carte du plateau, D10 + V3, P6 (Blücher), D11, schéma du carré, D12, D13 + V4 |
| Bernadotte ne vient pas | P5, D14, compteur « 1 contre 2 » |
| La phrase | D15, D16, D17, P2 (tête nue), la phrase en or |
| Le retournement | carte, D18, P8 (Friant), D19, P7 + D20, P8 (Morand), D12, D21 + V5, P7 (le roi), D22 + V6, D23, D24, compteurs |
| Ce que ça a changé | P3/P4, D25 + bulletin, D26, P5, P2, D27 |
| Sortie | D13, D9, P2 |
| Ajouts (v2) | D28 (les charges se succèdent), D29 (charge du prince Guillaume), D30 (soldats épuisés), D31 (Prussiens sans chefs) |


## Compte 1 — personnages

### P1 — Davout — fiche personnage → `P1-davout-fiche.png`

```
Crée une image : Character model sheet of a French marshal of 1806, about thirty-six years old: almost completely bald head with a thin fringe of short dark hair at the sides, round firm face, clean-shaven, thin tight lips, small round steel-rimmed spectacles, cold and severe gaze. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery on the collar, cuffs and front, a white sash at the waist, white breeches, tall black riding boots, and a black bicorne hat worn sideways with a white feather trim. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, arms slightly away from the body.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P2 — Davout — 4 expressions → `P2-davout-expressions.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). The character is a French marshal of 1806, about thirty-six years old: almost completely bald head with a thin fringe of short dark hair at the sides, round firm face, clean-shaven, thin tight lips, small round steel-rimmed spectacles, cold and severe gaze. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery on the collar, cuffs and front, a white sash at the waist, white breeches, tall black riding boots, and a black bicorne hat worn sideways with a white feather trim. Keep exactly the same face, spectacles, uniform, colors and drawing style. Create an expression sheet: a 2x2 grid of 4 head-and-shoulders portraits in three-quarter view facing right, all the same size and the exact same head position: 1 cold and focused, eyes narrowed behind the spectacles; 2 shouting an order to his men, mouth open, fierce; 3 bareheaded, hat lost, a few strands of hair out of place, jaw set, determined; 4 grave, quietly satisfied, the hint of a smile. Keep the head angle identical in all 4 so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P3 — Napoléon — fiche personnage → `P3-napoleon-fiche.png`

```
Crée une image : Character model sheet of a French emperor of 1806, about thirty-seven: short and stocky, clean-shaven, short dark brown hair combed forward, pale face, intense grey eyes. He wears a plain grey greatcoat open over a green colonel's uniform with a red collar, white breeches, black boots, and a small plain black bicorne hat worn sideways. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, hands clasped behind the back in the side view.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P4 — Napoléon — 2 expressions → `P4-napoleon-expressions.png`

**Joindre :** P3

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). The character is a French emperor of 1806, about thirty-seven: short and stocky, clean-shaven, short dark brown hair combed forward, pale face, intense grey eyes. He wears a plain grey greatcoat open over a green colonel's uniform with a red collar, white breeches, black boots, and a small plain black bicorne hat worn sideways. Keep exactly the same face, uniform, colors and drawing style. Create an expression sheet: 2 head-and-shoulders portraits side by side in three-quarter view facing left, same size and exact same head position: 1 confident and pleased, slight smile; 2 incredulous and dismissive, one eyebrow raised, mouth slightly open as if saying a curt remark. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P5 — Bernadotte — fiche et 2 expressions → `P5-bernadotte.png`

```
Crée une image : Character sheet of a French marshal of 1806, about forty-three: tall and slim, thick curly black hair, long sideburns, very prominent hooked nose, dark proud eyes, olive complexion. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery, a white sash, white breeches, tall black boots, and a black bicorne with a white feather trim. On the left, the character full body in three-quarter view, standing proudly. On the right, 2 head-and-shoulders portraits of the same man in three-quarter view facing right, same size and exact same head position: 1 haughty, chin raised, refusing; 2 calculating, sidelong glance.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P6 — Blücher — fiche et 2 expressions → `P6-blucher.png`

```
Crée une image : Character sheet of a Prussian cavalry general of 1806, about sixty-four: weathered tanned face, big bushy white moustache, short white hair, fierce bright eyes. He wears a dark blue Prussian general's coat with a red collar and silver embroidery, white breeches, tall black boots, a black bicorne with a white plume, and a curved cavalry sabre at his side. On the left, the character full body in three-quarter view, sabre drawn and raised. On the right, 2 head-and-shoulders portraits of the same man in three-quarter view facing left, same size and exact same head position: 1 shouting a charge, mouth wide open; 2 furious and humiliated, hat gone, white hair dishevelled. No eagle on the uniform.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P7 — Le duc de Brunswick et le roi de Prusse → `P7-brunswick-roi.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view facing left, of Prussian commanders in 1806: 1 an old field marshal about seventy, white powdered hair tied in a short queue, thin aristocratic wrinkled face, proud and tired, dark blue Prussian general's coat with red facings and a plain silver star-shaped decoration with no emblem inside; 2 a young king about thirty-six, tall and thin, light blond hair, long pale face, short side whiskers, hesitant and worried expression, dark blue Prussian uniform with red collar, plain silver decoration with no emblem. No eagle anywhere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P8 — Les trois généraux de Davout : Gudin, Friant, Morand → `P8-generaux.png`

```
Crée une image : Three head-and-shoulders portraits side by side, same size, three-quarter view, of French division generals in 1806, all in dark night-blue general's coats with gold oak-leaf embroidery on the collar and black bicornes worn sideways: 1 a man about thirty-eight, dark wavy hair, long sideburns, energetic and resolute; 2 a man about forty-eight, short grey hair, square stern face, veteran's calm; 3 a man about thirty-five, dark hair, long face, thick side whiskers, sharp determined eyes. Each one clearly different from the others.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```

### P9 — Les soldats des deux camps → `P9-soldats.png`

```
Crée une image : Two soldiers standing side by side, full body, three-quarter view, neutral pose, musket held upright: on the left a soldier of the French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack; on the right a soldier of the Prussian line infantry of 1806: dark Prussian-blue coat in the older 18th-century cut with long tails and orange-red lapels, white breeches, black gaiters, small black bicorne, white crossbelts, powdered hair tied in a short pigtail. Both grave and dignified, clearly different uniforms. No eagle, no emblem.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.
```


## Compte 1 et 2 — décors et scènes

### D1 — Le soir d'Iéna : l'officier apporte le message (accroche) → `D1-message-nuit.png`

**Joindre :** P3

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Night after a battle, October 1806, outside the emperor's tent lit by lanterns and a campfire: a young French officer splattered with mud, exhausted, holds out a folded dispatch. In the foreground, seen from behind and in silhouette, a French emperor of 1806, about thirty-seven: short and stocky, clean-shaven, short dark brown hair combed forward, pale face, intense grey eyes. He wears a plain grey greatcoat open over a green colonel's uniform with a red collar, white breeches, black boots, and a small plain black bicorne hat worn sideways, half-turned, not taking the paper. Guards and horses in the background.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep night-blue and charcoal palette, warm orange accents only from campfires, lanterns and fire, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D2 — Davout inspecte ses troupes → `D2-inspection.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). A parade ground in 1805: perfectly straight ranks of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack, every man identical and motionless. In the foreground, a French marshal of 1806, about thirty-six years old: almost completely bald head with a thin fringe of short dark hair at the sides, round firm face, clean-shaven, thin tight lips, small round steel-rimmed spectacles, cold and severe gaze. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery on the collar, cuffs and front, a white sash at the waist, white breeches, tall black riding boots, and a black bicorne hat worn sideways with a white feather trim, inspecting a soldier's musket very closely through his spectacles, severe. Soldiers stare straight ahead, tense.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D3 — Le bâton de maréchal (1804) → `D3-baton-marechal.png`

```
Crée une image : Close-up still life: a French marshal's baton lying on a dark red velvet cushion, a short cylinder of dark blue velvet covered with small embroidered golden bees and stars, with gilded end caps. Soft light from the upper left, dark background. No eagle.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D4 — L'armée de Frédéric le Grand à la parade → `D4-parade-prusse.png`

```
Crée une image : Berlin, 1806: long perfectly aligned ranks of Prussian line infantry of 1806: dark Prussian-blue coat in the older 18th-century cut with long tails and orange-red lapels, white breeches, black gaiters, small black bicorne, white crossbelts, powdered hair tied in a short pigtail on parade in front of a grand baroque palace, officers on horseback, drummers, an atmosphere of pride and old glory. Flags plain dark blue and white with no emblem.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D5 — La Grande Armée fonce vers le nord → `D5-marche-foret.png`

```
Crée une image : Autumn 1806: a long column of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack marching fast on a road through a dense hilly forest of red and golden trees, cannons pulled by horses, dust and fallen leaves, the column disappearing over the hill.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D6 — Les hauteurs d'Iéna : les feux de camp à perte de vue → `D6-feux-de-camp.png`

**Joindre :** P3

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Night, 13 October 1806: on top of a rocky height, seen from behind in silhouette, a French emperor of 1806, about thirty-seven: short and stocky, clean-shaven, short dark brown hair combed forward, pale face, intense grey eyes. He wears a plain grey greatcoat open over a green colonel's uniform with a red collar, white breeches, black boots, and a small plain black bicorne hat worn sideways, with two officers, looking down into a vast valley filled with thousands of tiny campfires stretching to the horizon. Cold starry sky.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep night-blue and charcoal palette, warm orange accents only from campfires, lanterns and fire, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D7 — La colonne de Davout part pour le grand détour → `D7-colonne-nuit.png`

```
Crée une image : Night march, 1806: a long column of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack on a country road, seen from a low angle, men walking in silence, a few lanterns, mounted officers at the head, the road curving away into dark hills.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep night-blue and charcoal palette, warm orange accents only from campfires, lanterns and fire, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D8 — Le gros de l'armée prussienne en marche vers le nord → `D8-colonne-prussienne.png`

```
Crée une image : Morning, October 1806: an enormous column of Prussian line infantry of 1806: dark Prussian-blue coat in the older 18th-century cut with long tails and orange-red lapels, white breeches, black gaiters, small black bicorne, white crossbelts, powdered hair tied in a short pigtail with cannons, supply wagons and elegant carriages, winding along a valley road to the horizon, mounted officers escorting a group of high-ranking riders in the middle. Plain flags with no emblem.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D9 — Le pont de Kösen dans le brouillard → `D9-pont-kosen.png`

```
Crée une image : Dawn, 14 October 1806: a narrow old stone bridge over a river at the bottom of a deep wooded valley with steep sides, thick fog everywhere, French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack crossing the bridge in a column, their shapes fading into the mist, a steep path climbing out of the valley.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D10 — Des cavaliers surgissent du brouillard → `D10-cavaliers-brume.png`

```
Crée une image : Thick dawn fog on an open plateau: dark silhouettes of many horsemen appear out of the mist, riding at a trot toward the viewer, only the first riders clearly visible, Prussian cavalry of 1806: cuirassiers in off-white coats with steel breastplates and large black bicornes, and dragoons in pale blue coats, sabres raised. Mysterious and threatening.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D11 — Le carré vu de l'intérieur : tous face à l'ennemi → `D11-carre-baionnettes.png`

```
Crée une image : Seen from INSIDE an infantry square, at ground level, looking over the shoulders of the soldiers. In front of the viewer, ONE straight side of the square: three ranks of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white breeches, tall black gaiters, large black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, big brown backpacks with a grey rolled greatcoat on top, ALL facing the SAME direction, away from the viewer, toward the fog. The front rank kneels, musket butts planted on the ground, bayonets slanting up and out like a hedge of steel; the two rear ranks stand behind and aim over their heads. We see only their backs, backpacks and bicornes. Behind them, in the empty middle of the square, an officer with a drawn sword and a drummer. Beyond the hedge of bayonets, in the fog, dark silhouettes of Prussian cuirassiers: OFF-WHITE coats, shiny steel breastplates, large black bicornes, heavy horses galloping in. Tense, the instant before the volley. Nobody faces the viewer, nobody aims toward the inside of the square.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D12 — Les carrés vus d'en haut : la charge se brise → `D12-charge-carres.png`

```
Crée une image : Bird's-eye view from high above, almost straight down, of a misty grassy plateau, 1806. Two French infantry squares placed diagonally like squares on a chessboard, so they cover each other. Each one is a HOLLOW square about fifty metres wide: on each of its four sides, three ranks of soldiers in dark blue coats with white crossbelts, ALL facing OUTWARD, the front rank kneeling with bayonets out. The middle of each square is EMPTY grass, with only a few mounted officers, drummers and one plain red-white-blue flag. Small cannons at two corners fire white smoke. Puffs of white musket smoke along the outer sides. Large waves of Prussian cuirassiers: OFF-WHITE coats, shiny steel breastplates, large black bicornes, heavy horses split in two in front of each square and stream past on both sides, between the squares, some horses rearing and turning away. The white cavalry stands out clearly against the dark blue squares. No blood, no fallen men.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D13 — Le brouillard se lève : deux armées face à face → `D13-brouillard-leve.png`

```
Crée une image : The fog lifts over a gently rising open plateau, 1806. FOREGROUND, seen from behind, a thin line of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white breeches, tall black gaiters, large black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, big brown backpacks with a grey rolled greatcoat on top, with one large plain red-white-blue flag held high in their middle. FAR SIDE OF THE PLATEAU, facing them, an enormous enemy army filling the whole horizon: dense dark masses of Prussian line infantry of 1806: very dark blue-black coats with bright orange lapels and cuffs, small black bicornes worn front-to-back, powdered hair, no backpacks, many cannons in a row, and on both flanks big squadrons of Prussian cuirassiers: OFF-WHITE coats, shiny steel breastplates, large black bicornes, heavy horses. Above the enemy, many plain BLACK-AND-WHITE flags. The two armies must look clearly different and clearly opposed: French in the foreground with backpacks and the tricolour, the enemy darker, in dense blocks, with black-and-white flags and white cavalry. An empty strip of grass between them. Last strips of mist in the hollows. Heavy, ominous mood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D14 — Bernadotte s'éloigne → `D14-bernadotte-part.png`

**Joindre :** P5

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Late morning, October 1806: a long French army column marching away from the viewer on a sunny country road, unhurried, toward green hills. Far behind them on the horizon, columns of grey battle smoke rise into the sky. At the roadside, on horseback, a French marshal of 1806, about forty-three: tall and slim, thick curly black hair, long sideburns, very prominent hooked nose, dark proud eyes, olive complexion. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery, a white sash, white breeches, tall black boots, and a black bicorne with a white feather trim, glancing back at the smoke, then turning away.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D15 — Hassenhausen en flammes → `D15-village-flammes.png`

```
Crée une image : A small German farming village on a plateau, 1806, burning: thatched roofs on fire, thick smoke, French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack defending from behind garden walls and hedges, muskets firing, white powder smoke. Seen from a distance, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D16 — Davout parcourt la ligne, son chapeau emporté → `D16-davout-chapeau.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). In the smoke of battle, 1806: a French marshal of 1806, about thirty-six years old: almost completely bald head with a thin fringe of short dark hair at the sides, round firm face, clean-shaven, thin tight lips, small round steel-rimmed spectacles, cold and severe gaze. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery on the collar, cuffs and front, a white sash at the waist, white breeches, tall black riding boots, and a black bicorne hat worn sideways with a white feather trim, walking along the line of his soldiers, his bicorne hat flying off his head, knocked away by a shot, while he keeps walking without looking back, one arm pointing forward. Soldiers turn to look at him. Powder smoke, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D17 — Le bicorne troué au sol → `D17-bicorne.png`

```
Crée une image : Close-up: a black marshal's bicorne hat with a white feather trim lying on trampled autumn grass, a small hole pierced through it, powder smoke drifting above. Simple, strong composition.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D18 — L'infanterie prussienne avance comme à la parade → `D18-lignes-prussiennes.png`

```
Crée une image : Open plateau, 1806, seen from the French side. In the bottom foreground, seen from behind and cut by the frame, the heads and shoulders of a few French soldiers: large black bicornes worn sideways with red-white-blue cockades, big brown backpacks with a grey rolled greatcoat on top. In the middle distance, coming toward them, long perfectly straight lines of Prussian line infantry of 1806 advancing in step like on parade: very dark blue-black coats with BRIGHT ORANGE lapels and cuffs, small black bicornes worn front-to-back with black-and-white cockades, powdered hair in short pigtails, no backpacks. Drummers beat the step, mounted officers ride in front with drawn swords. Above the Prussian lines, several large plain BLACK-AND-WHITE flags, absolutely no white flag. The front Prussian line halts and fires a volley, a long wall of white smoke. The two sides must be impossible to confuse: French in the foreground with backpacks and the tricolour cockade, Prussians in front of them in dark coats with orange facings and black-and-white flags.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D19 — La division Friant traverse le bois → `D19-friant-bois.png`

```
Crée une image : A wood on a hillside, autumn 1806: French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack running uphill between the trees, out of breath, bayonets fixed, an officer on foot waving them forward with his sword, a village with a church tower visible through the trees ahead.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D20 — Le duc de Brunswick est frappé → `D20-brunswick.png`

**Joindre :** P7

```
Crée une image : Using the left portrait of the attached image as the exact reference for the old field marshal (same face, same uniform, same colors, same drawing style). 1806, in the smoke near a village: an old Prussian field marshal with white powdered hair falls back from his horse into the arms of two of his officers, one hand covering his eyes, his hat falling. Grenadiers around him turn in shock. Dark blue Prussian coats with red facings. No blood, no visible wound, no eagle.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D21 — Les canons de Morand sur le Sonnenberg → `D21-batterie.png`

```
Crée une image : A French artillery battery of 1806 on top of a small grassy hill: six bronze cannons in a row firing in sequence, gunners in dark blue ramming and loading, white smoke rolling down the slope, the battlefield spread out below with lines of enemy troops in the plain.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D22 — Toute la ligne attaque → `D22-assaut.png`

```
Crée une image : 1806: a long line of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack charging forward at the run with bayonets lowered, drummers beating, officers raising their hats on the tips of their swords, plain red-white-blue flags with no emblem and no eagle on the poles. Powder smoke, autumn plateau. Seen from a low angle, heroic.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D23 — La déroute vers Weimar → `D23-deroute.png`

```
Crée une image : Late afternoon, 1806: a road packed with fleeing Prussian line infantry of 1806: dark Prussian-blue coat in the older 18th-century cut with long tails and orange-red lapels, white breeches, black gaiters, small black bicorne, white crossbelts, powdered hair tied in a short pigtail running away in disorder, abandoned cannons and overturned wagons on the roadside, discarded hats and muskets, cavalrymen pushing through the crowd, golden low light and dust. No bodies, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D24 — Le soir sur les hauteurs d'Eckartsberga → `D24-soir-hauteurs.png`

```
Crée une image : Evening after the battle, 1806: on a height crowned by an old ruined castle tower, exhausted French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack sit and lie in the grass, some sharing bread, muskets stacked, a sunset over the plateau with thin columns of smoke in the distance. Quiet, grave relief.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D25 — Le bulletin lu devant les troupes → `D25-bulletin.png`

```
Crée une image : Morning, 1806: an officer standing on a cart reads aloud from a printed sheet to a large crowd of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack gathered in a field, soldiers listening intently, some with bandaged heads. Grey autumn light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D26 — Le corps de Davout entre le premier dans Berlin → `D26-berlin.png`

```
Crée une image : 25 October 1806: French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack marching in perfect order through a monumental neoclassical city gate with twelve Doric columns, topped by a bronze statue of a goddess on a four-horse chariot holding a staff topped with a laurel wreath (no eagle, no cross). Townspeople watching from the sidewalks, autumn light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D27 — Juin 1815 : Davout ministre, seul à Paris → `D27-davout-1815.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Paris, June 1815: inside a large ministry office with tall windows, a French marshal of 1806, about thirty-six years old: almost completely bald head with a thin fringe of short dark hair at the sides, round firm face, clean-shaven, thin tight lips, small round steel-rimmed spectacles, cold and severe gaze. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery on the collar, cuffs and front, a white sash at the waist, white breeches, tall black riding boots, and a black bicorne hat worn sideways with a white feather trim, now older, about forty-five, a little heavier, standing alone at a desk covered with maps and letters, looking out of the window toward the north, grave. Late afternoon light. No eagle anywhere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```


### D28 — Les charges se succèdent, tout échoue → `D28-charges-successives.png`

```
Crée une image : Ground-level view on a foggy open plateau at dawn, 1806. On the right, one side of a French infantry square holds firm: three ranks of French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white breeches, tall black gaiters, large black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, big brown backpacks with a grey rolled greatcoat on top, the front rank kneeling, a solid hedge of bayonets, white musket smoke drifting along the line. On the left, wave after wave of Prussian cuirassiers: OFF-WHITE coats, shiny steel breastplates, large black bicornes, heavy horses. The first wave pulls up and swerves away in front of the bayonets, horses rearing and turning; a second wave is already coming behind it; a third wave appears as grey silhouettes deeper in the fog. A Prussian officer waves his sabre to rally his men. Feeling of repeated, useless effort against an unbreakable wall. No blood, no fallen men.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D29 — La charge du prince Guillaume se brise sur les carrés → `D29-charge-prince-guillaume.png`

```
Crée une image : Late morning, open stubble field under a pale autumn sky, 1806, the fog is gone. Eye-level view beside a French infantry square in the middle of the field: French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white breeches, tall black gaiters, large black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, big brown backpacks with a grey rolled greatcoat on top, all facing outward, front rank kneeling with bayonets out, rear ranks aiming, one plain red-white-blue flag in the centre, a small cannon at the corner of the square puffing white smoke. A great mass of Prussian cavalry hits the square like a wave on a rock and splits in two around it: dragoons in PALE BLUE coats with black bicornes and cuirassiers in OFF-WHITE coats with steel breastplates, horses rearing and wheeling away on both sides, the riders unable to break in, some already turning back toward the distance. Behind them, a second French square stands in the same field. Dust and white smoke. The French square is still and solid, the cavalry is chaos. No blood, no fallen men.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D30 — Les soldats épuisés, six heures de combat → `D30-soldats-epuises.png`

```
Crée une image : Midday, 1806, a thin French battle line on an open plateau after six hours of fighting, seen at eye level and close. French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white breeches, tall black gaiters, large black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, big brown backpacks with a grey rolled greatcoat on top. Their faces are blackened by powder smoke, eyes hollow with exhaustion, uniforms dusty and torn, some heads wrapped in simple white bandages, one bicorne missing. In the foreground a soldier bites open a cartridge to reload, another kneels to catch his breath leaning on his musket, a sergeant passes a water gourd along the line. Wide gaps in the ranks. Behind them, a village burns and grey smoke drifts over the field. They are worn out but they hold their place. Tired, grave, dignified. No blood, no dead bodies.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

### D31 — L'armée prussienne sans chefs ne sait plus quoi faire → `D31-prussiens-sans-chefs.png`

```
Crée une image : Midday, 1806, behind the Prussian lines on an open plateau, a scene of confusion. Prussian line infantry of 1806: very dark blue-black coats with bright orange lapels and cuffs, small black bicornes worn front-to-back with black-and-white cockades, powdered hair in short pigtails, no backpacks. Battalions stand idle in loose, broken ranks, muskets grounded, soldiers looking around with worried faces, waiting for orders that never come. In the centre, a group of Prussian staff officers in dark blue coats with silver embroidery argue and point in opposite directions over a map; an aide-de-camp on a sweating horse arrives with no one to report to; a riderless officer's horse with an empty saddle wanders among the men. Several large plain BLACK-AND-WHITE flags hang limp and lowered. In the background, long columns of reserve troops stand motionless, and grey smoke rises from the battle. Mood of hesitation and paralysis. No blood, no fallen men.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.
```

## Flow (Veo) — 6 clips

Dans Flow, choisissez **« Frames to video »**, mettez l'image indiquée comme image de départ, puis collez le prompt.

### V1 → `V1-feux-de-camp.mp4` (image de départ : D6)

```
The thousands of campfires in the valley flicker gently, a light wind moves the figures' coats, very slow push-in toward the valley, keep the exact flat-color comic illustration style and outlines, no new text, no camera shake.
```

### V2 → `V2-pont-brouillard.mp4` (image de départ : D9)

```
The fog drifts slowly through the valley, the column of soldiers keeps crossing the bridge and climbing the path, very slow lateral camera movement, keep the exact flat-color comic illustration style and outlines, no text.
```

### V3 → `V3-cavaliers-brume.mp4` (image de départ : D10)

```
The horsemen emerge from the fog and ride slowly toward the camera, more silhouettes appearing behind them, mist swirling around the horses' legs, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V4 → `V4-brouillard-leve.mp4` (image de départ : D13)

```
The fog slowly lifts and drifts away, gradually revealing the enemy columns across the whole horizon, the French soldiers in the foreground stay still, very slow push-in, keep the exact flat-color comic illustration style and outlines, no text.
```

### V5 → `V5-batterie.mp4` (image de départ : D21)

```
The cannons fire one after another with flashes and recoil, white smoke rolls down the hill, gunners reload, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V6 → `V6-assaut.mp4` (image de départ : D22)

```
The line of soldiers charges forward toward the camera, drummers beating, flags waving, powder smoke drifting, slow tracking backward, keep the exact flat-color comic illustration style and outlines, no text.
```


## Cartes en relief (C1, C2)

### Comment je vais utiliser les cartes

Gemini dessine **seulement le fond** : le relief, les rivières, les villages, les routes, sans aucun texte et sans troupes. Dans Remotion, je pose par-dessus les noms, les blocs bleus (Français) et rouges (Prussiens), les flèches, le brouillard et les zooms. Comme ça, les noms restent nets et on peut animer chaque mouvement.

Chaque lieu est placé à un endroit précis du cadre (en % depuis la gauche et depuis le haut), pour que je sache où poser les étiquettes. Si Gemini déplace un élément, demandez une correction en une phrase, par exemple : « Même carte, mais déplace le village central un peu plus à droite. »

Téléchargez en taille originale. Si Gemini propose une option de haute résolution, prenez-la : je vais zoomer dedans.

### C1 — Le champ de bataille d'Auerstaedt (carte principale) → `C1-carte-plateau.png`

Elle sert pour : le passage du pont et la montée sur le plateau, les carrés de Gudin, l'arrivée de Friant au nord et de Morand au sud, l'attaque générale, la poursuite vers Eckartsberga.

```
Crée une image : Top-down military map of a hilly rural battlefield in central Germany in autumn, seen from directly above, north at the top, covering an area about 10 km wide and 6 km high. The relief is drawn like an old hand-made military survey map: hills and slopes shown with fine black ink hachures and one flat cel-shaded tone on the slopes facing away from the light, light coming from the upper left. Keep this exact layout:
1. EAST EDGE: along the whole right side of the map, a large river winds from the bottom to the top at the bottom of a deep, narrow valley with very steep wooded sides.
2. BRIDGE: a small stone bridge crosses this river at the lower right (about 85% from the left, 70% from the top), with a small village of a few houses on the riverbank next to it.
3. RAVINE AND ROAD: from the bridge, a road climbs steeply westward out of the valley through a narrow wooded ravine, reaches the plateau, then runs almost straight west across the whole map to the left edge.
4. PLATEAU: the middle of the map is a wide, open, bare plateau of ploughed fields and pastures, with almost no trees, rising very gently toward the west.
5. CENTRAL VILLAGE: a compact village with a small church on the road, in the centre-right of the map (about 62% from the left, 48% from the top), surrounded by garden walls and hedges.
6. NORTH: north of the central village, a small rounded hill covered by a dense wood (about 60% from the left, 25% from the top); further north-west, a second small village (about 48% from the left, 18% from the top); a narrow brook in a shallow valley runs north to south between the central village and this second village.
7. SOUTH: along the bottom edge, a second, smaller river runs in a valley from the left to the right and joins the large river at the lower right corner. Just north of this valley, a rounded bare hill stands out clearly (about 45% from the left, 75% from the top), with a small village in a side valley beside it.
8. WEST: at the far left, the ground rises to higher wooded heights, with a small town and a ruined castle tower on the summit (about 12% from the left, 40% from the top).
Large simple shapes, easy to read once small. Lots of empty open ground on the plateau so troops can be drawn on top later.
STYLE: Franco-Belgian "ligne claire" illustration, clean black ink outlines, flat colors, muted and slightly desaturated palette: warm parchment and pale ochre for the fields, faded olive green for woods, slate blue for the rivers, brick red roofs, dark ink hachures for the slopes, a light paper texture. No gradients.
No text, no labels, no names, no numbers, no compass rose, no scale bar, no legend, no frame, no border, no troops, no arrows, no symbols, no watermark. 16:9, very high resolution.
```

### C2 — Le piège : d'Iéna à Auerstaedt (carte stratégique) → `C2-carte-region.png`

Elle sert pour : « Napoléon croit avoir toute l'armée devant lui », le grand détour de Davout par le nord, la marche des Prussiens vers le nord, Bernadotte entre les deux, la fuite vers Weimar. On voit les deux batailles en même temps, à 20 km l'une de l'autre.

```
Crée une image : Top-down regional map of hilly countryside in central Germany in autumn, seen from directly above, north at the top, covering an area about 40 km wide and 25 km high. The relief is drawn like an old hand-made military survey map: hills shown with fine black ink hachures and one flat cel-shaded tone, light coming from the upper left. Keep this exact layout:
1. MAIN RIVER: a large river enters at the bottom centre (about 50% from the left), flows north in a deep winding valley with steep sides, then bends toward the upper right and leaves the map at the top right corner.
2. SOUTH TOWN: a walled town on the west bank of this river near the bottom (about 48% from the left, 80% from the top), with steep heights and a high bare plateau just west of it.
3. NORTH-EAST: a larger walled town with a cathedral on the river at the upper right (about 85% from the left, 18% from the top), and a small bridge village just upstream from it (about 78% from the left, 30% from the top).
4. MIDDLE: a small village on the main river halfway between the two (about 55% from the left, 50% from the top), with a castle on the valley side above it.
5. WEST: a town with a palace on the left side of the map (about 15% from the left, 62% from the top).
6. BETWEEN: a smaller town in the centre-left (about 35% from the left, 45% from the top).
7. SECOND RIVER: a smaller river flows from the town on the left toward the upper right, passes north of the small central town, and joins the main river just south of the bridge village.
8. Between the second river and the north-east town, a wide open plateau with a few small villages.
9. A few country roads link all the towns. Forests in patches on the hills, mostly open fields elsewhere.
Large simple shapes, easy to read once small, plenty of open ground to draw arrows on top later.
STYLE: Franco-Belgian "ligne claire" illustration, clean black ink outlines, flat colors, muted and slightly desaturated palette: warm parchment and pale ochre for the fields, faded olive green for woods, slate blue for the rivers, brick red roofs, dark ink hachures for the slopes, a light paper texture. No gradients.
No text, no labels, no names, no numbers, no compass rose, no scale bar, no legend, no frame, no border, no troops, no arrows, no symbols, no watermark. 16:9, very high resolution.
```

## Clips Veo supplémentaires (V7 à V14) (Flow, « Frames to video »)

Par ordre d'importance. Les trois premiers servent les moments forts du script.

### V7 → `V7-davout-chapeau.mp4` (image de départ : D16)

```
The marshal keeps walking forward through the smoke while his hat flies off his head and tumbles away behind him, he does not look back, soldiers turn their heads toward him, powder smoke drifting, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V8 → `V8-charge-carres.mp4` (image de départ : D12)

```
Locked-off camera, no camera movement at all. The two infantry squares stay perfectly still, solid and intact the whole time, every soldier keeps his place. The white cavalry gallops toward the squares, then at the last moment swerves away and splits on both sides, streaming past around the outside of the squares at a distance, never touching them and never entering them. Small puffs of white musket smoke along the outer sides of the squares, a few horses rear and turn back. Keep the exact flat-color comic illustration style and outlines, no blood, no text.
```

### V9 → `V9-message-nuit.mp4` (image de départ : D1)

```
The muddy officer holds out the dispatch, the emperor in silhouette slowly turns his head away, lanterns and campfire flicker, a horse shakes its head in the background, very slow push-in, keep the exact flat-color comic illustration style and outlines, no text.
```

### V10 → `V10-village-flammes.mp4` (image de départ : D15)

```
Flames flicker on the roofs, thick smoke rises and drifts with the wind, soldiers behind the walls fire and reload, puffs of white powder smoke, keep the exact flat-color comic illustration style and outlines, no camera shake, no blood, no text.
```

### V11 → `V11-berlin.mp4` (image de départ : D26)

```
The soldiers march in step through the monumental gate toward the camera, townspeople watch from the sidewalks, slow camera tracking backward, keep the exact flat-color comic illustration style and outlines, no text.
```

### V12 → `V12-soldats-epuises.mp4` (image de départ : D30)

Pour « Il est midi passé… leurs rangs sont décimés » (5:26).

```
Very slow push-in, almost static camera. The exhausted soldiers barely move: the man in front bites the cartridge and slowly lifts his musket, the kneeling soldier breathes heavily and wipes his forehead, the sergeant passes the water gourd and the other soldier drinks, smoke from the burning village drifts slowly across the sky, the flag stirs in the wind. Heavy, tired rhythm. Keep the exact flat-color comic illustration style and outlines, no camera shake, no blood, no text.
```

### V13 → `V13-deroute.mp4` (image de départ : D23)

Pour « Le roi ordonne la retraite et la retraite tourne à la débandade » (5:57).

```
The crowd of fleeing soldiers keeps hurrying along the road away from the camera, some drop their hats and muskets, a horseman pushes through the crowd, a wagon tilts on the roadside, dust rises in the golden low light, slow camera drift sideways. Keep the exact flat-color comic illustration style and outlines, no blood, no bodies, no text.
```

### V14 → `V14-bulletin.mp4` (image de départ : D25)

Pour « Le lendemain, son bulletin, lu devant toute la Grande Armée, rend hommage au maréchal » (6:35).

```
The officer on the cart reads the sheet aloud, then lifts his eyes and raises his hand; the soldiers listen, then cheer, several raise their bicornes on the tips of their bayonets and wave them, a drummer beats his drum, slow push-in toward the officer. Keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

**Pas de Veo sur les cartes :** Veo déformerait le relief et déplacerait les villages. Les mouvements sur les cartes, je les anime moi-même.

## M'envoyer les fichiers

Envoyez-les au fur et à mesure, par lots, sans attendre d'avoir tout. Je commence le détourage et les cartes dès les premiers. Et la voix off enregistrée, quand elle est prête : c'est elle qui cale tout le montage.
