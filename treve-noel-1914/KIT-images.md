# La trêve de Noël 1914 : images et clips à générer

**Total : 38 images Gemini, 4 fonds de carte et 7 clips Veo.**

**Je fabrique moi-même dans Remotion** (rien à générer) :
- tout ce qui se dessine sur les cartes : la ligne de front, les flèches de la course à la mer, les points, les noms de lieux, l'échelle ;
- les compteurs : 27 000, 300 000, 10 millions ;
- les dates (24 décembre 1914, 10 au 13 décembre 1915, 17 décembre 2015) ;
- les citations de Barthas écrites à la plume sur la page du cahier ;
- la phrase en or ;
- les cartouches de noms ;
- les trois « Joyeux Noël » en trois langues.

## Règles communes

- Dans Gemini, collez chaque prompt **tel quel**. Il commence déjà par « Crée une image : ». Téléchargez l'image en taille originale.
- **« Joindre »** : ajoutez l'image indiquée (trombone ou ➕) **avant** d'envoyer le prompt, pour garder le même visage. La description de Barthas reste aussi dans le prompt, au cas où Gemini refuserait la pièce jointe : dans ce cas, renvoyez le prompt sans la pièce jointe.
- **Aucun aigle et aucun symbole** : les casques à pointe allemands sont toujours décrits avec leur couvre-casque en toile unie, sans plaque. Si Gemini dessine un aigle quand même, régénérez l'image.
- **Les morts :** Gemini refuse souvent les cadavres. Les prompts montrent donc des croix de bois, des fusils plantés dans la boue et des hommes de dos, jamais de corps.
- Si une image est ratée, demandez une correction en une phrase (« même image, mais sans texte ») plutôt que de tout refaire.
- Nommez chaque fichier avec le code indiqué, par exemple `P1-barthas-fiche.png`.

**Les uniformes, pour vérifier les images :**
- **Français en 1914 :** capote gris-bleu foncé, pantalon rouge garance, képi.
- **Français en 1915 :** capote bleu horizon et casque Adrian. C'est le cas de Barthas.
- **Britanniques :** kaki, casquette souple, bandes molletières. Pas de casque d'acier en 1914.
- **Allemands :** feldgrau (gris-vert), casque à pointe sous un couvre-casque en toile, ou calot rond.

## Répartition

| Compte | Contenu | Images |
|---|---|---|
| **Compte 1** | Barthas sur fond gris (à détourer) | P1, P2 |
| **Compte 2** | Décors et scènes, 1914 | D1 à D17 |
| **Compte 3** (ou le compte 1 le lendemain) | Décors et scènes, 1915 à aujourd'hui, et la miniature | D18 à D31, M1 |

Ordre conseillé : générez **P1 en premier**, car P2, D19, D20, D23, D29 et M1 en ont besoin comme pièce jointe. Téléchargez P1, puis joignez-le sur le compte 3.
| **Compte 2** (à la suite) | Fonds de carte sans texte | C1 à C4 |
| **Flow (Veo)** | Clips animés à partir des images | V1 à V7 |

## Liste par partie de la vidéo

| Partie | Images |
|---|---|
| Accroche | D1, V1, D2, D16, D26 |
| Une guerre qui devait être courte | D3, D4, C1 (Marne, course à la mer, ligne de front), D5 |
| La vie dans les tranchées | C3 (schéma du no man's land), D6, V2, D7, D8, D9, D10, D11, D12 |
| La nuit où les armes se sont tues | C2 (Flandre, Ploegsteert), C1 (Somme, Artois, Reims), D1, D13, V3, D14, D15, D16, D17, V4, D18 |
| Louis Barthas, tonnelier | C4 (Peyriac-Minervois), D19, P1/P2, D20, C2 (Neuville-Saint-Vaast), D21, V5, D22, D23, D24, V6, D25 |
| La phrase | D26 et la citation en or |
| La réponse des états-majors | D27, D28, V7, D29 |
| Cent ans plus tard | D30 |
| Sortie | D31, D1 |
| Miniature | M1 |


## Bloc de style commun (déjà inclus dans chaque prompt)

```
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
```


## Compte 1 : Louis Barthas

### P1 : Barthas, fiche personnage → `P1-barthas-fiche.png`

```
Crée une image : Character model sheet of a French infantry corporal in December 1915, a craftsman from the south of France in his mid-thirties: lean, medium height, weathered tanned face, thick dark drooping moustache, short dark hair, gentle tired dark eyes. He wears a long horizon-blue greatcoat with the front flaps buttoned back, a plain steel Adrian helmet with a small crest and no badge, brown leather belt and pouches, puttees, muddy hobnailed boots, two short red corporal stripes on the lower sleeve. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, arms slightly away from the body.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P2 : Barthas, quatre expressions → `P2-barthas-expressions.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same moustache, same drawing style). Expression sheet of a French infantry corporal in December 1915, a craftsman from the south of France in his mid-thirties: weathered tanned face, thick dark drooping moustache, gentle tired dark eyes, plain steel Adrian helmet with no badge, horizon-blue greatcoat collar. A 2x2 grid of 4 head-and-shoulders portraits in three-quarter view facing right, all the same size and the exact same head position: 1 exhausted and soaked by rain, 2 astonished, looking at something in front of him, 3 gentle smile, 4 thoughtful and sad, eyes lowered. Keep the head angle identical in all 4 so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```


## Compte 2 : 1914

### D1 : Les sapins allumés sur la tranchée allemande → `D1-sapins-tranchee.png`

```
Crée une image : Western Front, Christmas Eve 1914, night. A long muddy trench parapet made of sandbags, with several small Christmas trees placed on top, each lit with little candles glowing warm orange. Behind them, the dark silhouettes of German soldiers in long field-grey coats and spiked helmets with plain cloth covers, singing quietly. A light frost covers the ground, a few snowflakes fall, deep blue night sky with stars. Peaceful and moving.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D2 : En face, les soldats écoutent → `D2-ecoute.png`

```
Crée une image : Christmas Eve 1914, night. Inside a British trench, three soldiers in khaki greatcoats and soft peaked caps lean against the muddy wall and look over the parapet toward small warm candle lights far away across the dark field. Their faces are lit softly by the distant glow, surprised and moved. Frost on the sandbags, deep blue night.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D3 : Le départ, août 1914 → `D3-depart-aout-1914.png`

```
Crée une image : A French railway station in August 1914, bright summer sun. Young French soldiers in dark blue-grey greatcoats, madder red trousers and red kepis climb into wooden railway wagons, smiling and waving, flowers stuck in their rifle barrels. Women, children and old men wave goodbye from the platform. Joyful but slightly naive atmosphere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D4 : Les pantalons rouges dans les champs → `D4-charge-1914.png`

```
Crée une image : August 1914, a wide golden wheat field under a hot summer sky. A line of French infantrymen in dark blue-grey greatcoats and bright madder red trousers advance through the wheat with bayonets fixed, seen from behind and from far away, small figures. On the horizon, a line of dark smoke. Tense and ominous, no wounded, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D5 : On creuse → `D5-on-creuse.png`

```
Crée une image : Autumn 1914, grey sky, bare trees. French soldiers in dark blue-grey greatcoats and red trousers, kepis covered with blue cloth, dig a long trench with shovels and pickaxes in muddy brown earth, filling sandbags. A long zigzag line of fresh trenches stretches far to the horizon. Tired faces, heavy atmosphere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D6 : La tranchée inondée → `D6-tranchee-boue.png`

```
Crée une image : December 1914, cold rain. A narrow French trench flooded with brown muddy water up to the soldiers' knees, wooden duckboards half sunk, collapsing earth walls held by planks and wicker. Two French soldiers in soaked dark blue-grey greatcoats and red trousers covered in mud stand guard, hunched, water dripping from their kepis. Grey sky, puddles reflecting it.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D7 : Les rats → `D7-rats.png`

```
Crée une image : Close-up inside a dark trench dugout, winter 1914. Two big fat rats sniff around tin mess cans, a half-eaten loaf of bread and a candle stub on a wooden plank. In the background, out of focus, a sleeping soldier wrapped in a blanket. Gloomy candlelight.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D8 : La soupe et le pinard → `D8-soupe-pinard.png`

```
Crée une image : Winter 1914, inside a French trench. A soldier arrives carrying a long pole hung with metal food cans and two canvas-covered wine canteens. Muddy French soldiers in dark blue-grey greatcoats and red trousers hold out their tin cups, one scratches his neck because of lice, another pours red wine from a canteen. Cold breath visible, grey light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D9 : Le no man's land → `D9-no-mans-land.png`

```
Crée une image : No man's land on the Western Front, winter 1914, seen from above a trench parapet. A bare grey-brown field churned by shell craters filled with water, tangled barbed wire on wooden stakes, a few broken tree stumps, several rifles stuck upright in the mud with caps hanging on them, marking where fallen soldiers lie. Far away, the enemy trench line. Low grey sky, silent and desolate. No bodies visible.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D10 : La boîte de la princesse Mary → `D10-boite-princess-mary.png`

```
Crée une image : Still life close-up on a rough wooden plank in a British trench, Christmas 1914: an open small rectangular embossed brass tin box, containing a pipe, a packet of tobacco, a few cigarettes and a small Christmas card, next to a khaki soft cap and a candle. Warm candlelight glints on the brass. The lid decoration is a simple embossed floral pattern with a woman's profile in a medallion, with no readable letters.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D11 : Les sapins arrivent chez les Allemands → `D11-sapins-allemands.png`

```
Crée une image : December 1914, behind the German lines. German soldiers in field-grey coats and round field caps unload small Christmas fir trees from a horse-drawn cart in a muddy village street, carrying them on their shoulders toward the trenches, smiling. Snow on the roofs, grey winter light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D12 : Le colis des Français → `D12-colis-francais.png`

```
Crée une image : December 1914, in a French trench dugout lit by a candle. A muddy French soldier in a dark blue-grey greatcoat opens a brown paper parcel from home on his knees: a dry sausage, a packet of tobacco, a pair of hand-knitted wool socks, a small bottle of wine and a handwritten letter. He smiles with emotion. Two comrades lean over his shoulder.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D13 : On s'interpelle d'une tranchée à l'autre → `D13-on-s-interpelle.png`

```
Crée une image : Christmas Eve 1914, night, wide view across a frosty no man's land with barbed wire. On the left, a German trench with small lit Christmas trees and a soldier in field grey cupping his hands to shout. On the right, a British trench where a soldier in khaki and soft cap stands up on the firestep and waves his cap. Deep blue night, warm candle lights, a few stars.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D14 : Ils sortent, les mains levées → `D14-ils-sortent.png`

```
Crée une image : Christmas morning 1914, white frost on the ground, pale sunrise mist. Soldiers climb carefully out of their trench over the sandbags, unarmed, hands raised and open, looking nervous. In the distance across the frosty field, figures in field-grey coats also climb out with their hands raised. Barbed wire in the foreground. Quiet, hopeful, fragile.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D15 : Les échanges → `D15-echanges.png`

```
Crée une image : Christmas Day 1914, in the middle of a frosty no man's land between shell holes. British soldiers in khaki and German soldiers in field grey stand together in small groups, smiling: one lights another's cigarette, one shows a family photograph, one offers a bar of chocolate, two exchange uniform buttons. Pale winter sun, breath visible in the cold air.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D16 : On enterre les morts côte à côte → `D16-enterrer-les-morts.png`

```
Crée une image : Christmas Day 1914, frosty field. British and German soldiers, seen mostly from behind, stand bareheaded side by side, caps in their hands, in front of a row of simple fresh wooden crosses planted in the earth. A chaplain reads from a small book. Grey sky, a thin winter sun. Solemn and peaceful. No bodies visible.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D17 : Le ténor dans la tranchée → `D17-tenor.png`

```
Crée une image : Christmas Eve 1914, night, inside a German trench. A tall German officer in a long field-grey greatcoat and a peaked officer cap with no emblem stands on the firestep and sings with his head raised and his mouth open, one hand on his chest, like an opera tenor. Around him, soldiers listen silently, lit by the candles of a small Christmas tree. Deep blue night, warm candlelight.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```


## Compte 3 : du match de 1914 à aujourd'hui

### D18 : Le match de football → `D18-football.png`

```
Crée une image : Christmas Day 1914, a frosty field in Flanders between shell craters and barbed wire. British soldiers in khaki tunics, some Scottish soldiers in kilts, and German soldiers in field grey play an improvised football match with a leather ball, caps and coats piled on the ground as goalposts. Laughter, running, breath steaming in the cold. Pale winter sun.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D19 : Peyriac-Minervois, l'atelier du tonnelier → `D19-atelier-tonnelier.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same moustache, same drawing style). A small village of the south of France before the war, around 1913, under a bright sky: vineyards on gentle hills, a stone bell tower, tiled roofs. In the foreground, the open door of a cooperage workshop: a lean man in his early thirties with a thick dark drooping moustache, white shirt with rolled sleeves and a leather apron, hammers the iron hoop of a large wooden wine barrel. Wood shavings, stacked barrels, warm afternoon light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D20 : Barthas écrit dans son cahier → `D20-barthas-ecrit.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same moustache, same drawing style). Inside a dark trench dugout, winter 1915, lit by a single candle. A French infantry corporal in his mid-thirties, weathered tanned face, thick dark drooping moustache, gentle tired dark eyes, horizon-blue greatcoat, plain steel Adrian helmet with no badge put down beside him, sits on an ammunition crate and writes with a pencil in a small school notebook on his knee. Sleeping comrades around him, mud on the walls.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D21 : Les tranchées s'effondrent sous la pluie → `D21-tranchees-effondrees.png`

```
Crée une image : Artois, December 1915, heavy rain. A French trench collapsing: the muddy walls slide down, brown water rises to the waist, planks and sandbags float. French soldiers in soaked horizon-blue greatcoats and steel Adrian helmets with no badge struggle in the mud, helping each other, some starting to climb up onto the parapet. Dark grey sky, slanting rain.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D22 : Face à face sur les parapets → `D22-face-a-face.png`

```
Crée une image : Artois, December 1915, grey rainy day, wide view. On the left, French soldiers in muddy horizon-blue greatcoats and steel Adrian helmets stand in the open on top of their flooded trench. On the right, about fifty metres away, German soldiers in field-grey coats and round field caps also stand on their parapet, soaked. Both groups look at each other, rifles slung or lowered, nobody aims. A drowned landscape of mud and water between them.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D23 : Le pain contre le tabac → `D23-pain-tabac.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same moustache, same drawing style). Artois, December 1915, in the mud between the lines. A French infantry corporal in his mid-thirties, weathered tanned face, thick dark drooping moustache, horizon-blue greatcoat and plain steel Adrian helmet with no badge, hands a round loaf of bread to a young German soldier in a field-grey coat and round field cap, who gives him a pouch of tobacco in return. Both smile shyly. Other soldiers of both sides shake hands behind them. Light rain, grey sky.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D24 : Le grand Allemand fait un discours → `D24-discours.png`

```
Crée une image : Artois, December 1915, grey sky. A very tall German soldier in a muddy field-grey coat and round field cap stands on a small mound of earth and speaks with passion, one arm raised. Around and below him, French soldiers in horizon-blue greatcoats and Adrian helmets and German soldiers in field grey listen, mixed together in the mud. Low angle view, dramatic but peaceful.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D25 : Il brise son fusil contre un arbre → `D25-fusil-brise.png`

```
Crée une image : Artois, December 1915. Close, powerful shot: a very tall German soldier in a muddy field-grey coat and round field cap smashes his rifle against a dead tree trunk with an angry gesture. The rifle is drawn correctly: one single long rifle with a wooden butt stock at one end and a long thin steel barrel at the other end. He grips it with both hands by the barrel, like a club, and swings the wooden butt against the trunk: the butt snaps off at its narrow neck behind the trigger, splinters flying. Behind him, blurred French soldiers in horizon blue and German soldiers in field grey watch, some starting to applaud. Grey rainy sky.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D26 : Le cahier de Barthas → `D26-cahier.png`

```
Crée une image : Close-up from above on a small open school notebook with a simple marbled cover, resting on a wooden crate in a trench dugout, lit by a candle. A rough hand with dirty fingernails holds a pencil above the page. The page is covered with handwriting drawn as soft illegible pencil lines, no readable letters. A muddy Adrian helmet with no badge lies next to it. Warm, intimate.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D27 : L'état-major interdit les fraternisations → `D27-etat-major.png`

```
Crée une image : 1915, the warm, dry room of a requisitioned château used as a military headquarters, far behind the front. Elderly generals in clean uniforms with képis and moustaches stand around a large table covered with maps, one signs an order with a fountain pen, another looks severe. Chandeliers, a fireplace, tall windows. Strong contrast with the mud of the trenches.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D28 : Les canons tirent la nuit de Noël 1915 → `D28-canons-noel-1915.png`

```
Crée une image : Christmas night 1915, a field artillery battery hidden behind a snowy hedge. Several field guns fire at the same time, bright orange muzzle flashes lighting up the snow and the gunners, who cover their ears. Deep blue night sky, smoke drifting. No victims shown.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D29 : Barthas rentre au village → `D29-barthas-retour.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same moustache, same drawing style). A village of the south of France after the war, around 1920, autumn vineyards turning red and gold. An older lean man with a greying drooping moustache, white shirt and leather apron, works again on a wooden wine barrel in front of his cooperage workshop, a peaceful but marked face, a school notebook resting on a barrel beside him. Soft golden evening light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D30 : Le monument des fraternisations, 2015 → `D30-monument-2015.png`

**Joindre (facultatif) :** la photo du monument (la rampe en béton vue d'en bas). Si Gemini refuse la pièce jointe, renvoyez le prompt sans elle et sans la première phrase.

```
Crée une image : Using the attached photo only as the reference for the layout of the memorial, redraw it as a comic illustration. December 2015, a cold pale winter morning in the countryside of Artois, northern France. Seen from below, a wide straight concrete ramp rises gently between two low walls of grey board-formed concrete, like a trench opening toward the sky, with two dark round bollards at its foot and grassy earth banks on each side. At the top of the ramp, on a flat grassy rise planted with young bare trees held by wooden stakes, stand life-size flat cut-out silhouettes of First World War soldiers, each painted in one single bright solid colour: one green, one magenta pink, one blue, small in the distance against the pale sky. A few visitors in winter coats walk up the ramp. Soft low sunlight, long shadows, quiet and hopeful.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters on the walls, no insignia, no eagle emblem, no political symbols, no flags, no watermark. 16:9, wide cinematic framing.
```

> D'après la photo et les sources : une rampe en béton creusée comme une tranchée, des silhouettes de soldats en aplats de couleurs vives (vert, rose, bleu) au sommet, de jeunes arbres. Le vœu de Barthas est gravé au sol en trois langues : je l'afficherai dans Remotion. Le nom du monument sur le mur est volontairement retiré, car Gemini déforme les lettres.

### D30b : Les silhouettes de près (facultatif) → `D30b-silhouettes.png`

```
Crée une image : Close view of a modern First World War memorial in the countryside of Artois, northern France, on a pale winter morning: on a grassy rise with young bare trees, six life-size flat cut-out silhouettes of soldiers, each in one single bright solid colour (green, magenta pink, blue, orange, red, turquoise). On the left, three silhouettes — a French soldier in a round helmet, a British soldier in a soft cap, a German soldier in a round cap — kick a football together. On the right, three silhouettes of the same three armies sit side by side on a bench and talk. Simple flat shapes, no faces, long soft shadows on the grass.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no flags, no watermark. 16:9, wide cinematic framing.
```

> Les couleurs exactes et la pose des six silhouettes sont à comparer avec une photo prise de plus près. Sur ta photo, on n'en voit que trois, de loin.

### D31 : La dernière bougie → `D31-derniere-bougie.png`

```
Crée une image : Dawn after a snowy night on the Western Front. On a frozen sandbag parapet, a single small Christmas fir tree with one last candle still burning. Beyond it, a silent white no man's land covered in fresh snow, barbed wire softened by snow, a pale pink sunrise on the horizon. Total peace and silence.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### M1 : Image de la miniature → `M1-miniature-poignee-de-main.png`

Je pose le titre dans Remotion. L'image laisse donc de la place à droite.

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same moustache, same drawing style). Dramatic close-up, Christmas 1915, rain and mud. On the left, a French infantry corporal in his mid-thirties, weathered tanned face, thick dark drooping moustache, horizon-blue greatcoat and plain steel Adrian helmet with no badge, firmly shakes hands with a German soldier in a field-grey coat and round field cap, above a strand of barbed wire, both looking each other in the eyes with emotion. A small lit Christmas candle glows between them. Strong contrast, the right third of the image is an empty dark grey rainy sky for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9.
```


### M2 : Miniature, la fraternisation en gros plan → `M2-miniature-fraternisation.png`

Même scène que D23, mais serrée sur deux soldats seulement. Le haut de l'image, entre les deux têtes, et le bas restent simples : j'y pose « NOËL 1914 » et le bandeau rouge dans Remotion.

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the French soldier (same face, same moustache, same drawing style). Tight waist-up close-up, eye level, of only two soldiers facing each other in the no man's land, Artois, December 1915. On the left, a French infantry corporal in his mid-thirties, weathered tanned face, thick dark drooping moustache, horizon-blue greatcoat and plain steel Adrian helmet with no badge, holds out a round loaf of bread. On the right, a young German soldier with a clean-shaven open face, field-grey coat and round field cap with no badge, holds out a small pouch of tobacco. Their hands meet in the exact center of the image, both men smile warmly and look each other in the eyes. The two faces fill the upper half of the frame, with a gap of grey rainy sky between their heads. Behind them, out of focus: a few broken barbed-wire posts, shell craters filled with water, no other people. Light rain, soft grey daylight, strong readable silhouettes. The bottom fifth of the image is plain dark muddy coats and mud, without important detail.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no weapons in hand, no watermark. 16:9.
```

**Corrections possibles en une phrase :**
- Trop de soldats : « Même image, mais avec seulement les deux soldats, personne d'autre au fond. »
- Pas assez serré : « Même image, cadrée plus près, les deux visages plus grands. »
- Un aigle ou un insigne apparaît : « Même image, sans aucun insigne sur le calot ni sur le casque. »


### M3 : Miniature, la fraternisation la nuit de Noël → `M3-miniature-nuit-de-noel.png`

Même cadrage que M2, mais de nuit, avec les sapins illuminés derrière. Le haut de l'image, entre les deux têtes, et le bas restent simples : j'y pose « NOËL 1914 » et le bandeau rouge dans Remotion.

**Joindre :** P1 et M2 (l'image M2 que tu as générée), dans cet ordre.

```
Crée une image : Use the first attached image as the exact reference for the French soldier's face (same face, same moustache), and the second attached image as the exact reference for the composition, the framing and both characters. Same tight waist-up close-up, eye level, of only two soldiers facing each other in the no man's land, but now on Christmas Eve, at night. On the left, the French infantry corporal in his mid-thirties, weathered tanned face, thick dark drooping moustache, horizon-blue greatcoat and plain steel Adrian helmet with no badge, holds out a round loaf of bread. On the right, the young German soldier with a clean-shaven open face, field-grey coat and round field cap with no badge, holds out a small pouch of tobacco. Their hands meet in the exact center of the image, both men smile warmly and look each other in the eyes. Behind them, along the dark trench parapets, a row of small Christmas fir trees decorated with lit candles glows warm gold, slightly out of focus, between broken barbed-wire posts. Deep blue night sky, a few falling snowflakes, a thin layer of frost on the mud. Their faces and hands are clearly lit by the warm golden candlelight, contrasting with the cold blue night. The two faces fill the upper half of the frame, with a gap of dark blue night sky between their heads. No other people. The bottom fifth of the image is plain dark coats and frozen mud, without important detail.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no weapons in hand, no watermark. 16:9.
```

**Corrections possibles en une phrase :**
- Trop sombre : « Même image, mais les visages plus éclairés par la lumière dorée des bougies. »
- Les sapins sont trop petits ou absents : « Même image, avec des sapins illuminés plus visibles derrière eux, de chaque côté. »
- Trop de soldats : « Même image, mais avec seulement les deux soldats, personne d'autre au fond. »
- Un aigle ou un insigne apparaît : « Même image, sans aucun insigne sur le calot ni sur le casque. »


### M4 : Miniature, le poilu qui avait prédit son monument → `M4-miniature-vision.png`

Pour le titre « Le poilu qui avait prédit son propre monument ». La nuit de Noël dans la tranchée : Barthas écrit son vœu à la lueur des bougies et lève les yeux vers une vision, le monument de 2015 qui apparaît dans le ciel. Le bas de l'image reste simple : j'y pose le texte dans Remotion.

**Joindre :** P1, puis D30 (l'image du monument), dans cet ordre.

```
Crée une image : Use the first attached image as the exact reference for the French soldier's face (same face, same moustache), and the second attached image only as the reference for the coloured silhouettes of the memorial. Christmas Eve 1915, at night, in a French trench in Artois. On the left half of the image, a tight chest-up close-up of a French infantry corporal in his mid-thirties, weathered tanned face, thick dark drooping moustache, gentle tired dark eyes, horizon-blue greatcoat, plain steel Adrian helmet with no badge. He holds a small open school notebook and a pencil against his chest, and he looks up and to the right with a quiet, hopeful, almost smiling expression, his face lit by warm golden candlelight. Behind him, along the dark trench parapet, small Christmas fir trees decorated with lit candles glow warm gold. On the right half of the image, high in the deep blue night sky above the barbed wire, like a soft glowing dream, appears the future memorial: on a small grassy hilltop with a few young bare trees, three life-size flat cut-out silhouettes of soldiers, each in one single bright solid colour (green, magenta pink, blue), surrounded by a faint golden halo of light. A few falling snowflakes. Strong contrast between the warm candlelight on the soldier and the cold blue night. The bottom fifth of the image is plain dark coat and trench mud, without important detail.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no writing visible in the notebook, no insignia, no eagle emblem, no political symbols, no flags, no watermark. 16:9.
```

**Corrections possibles en une phrase :**
- La vision est trop petite : « Même image, avec le monument et ses trois silhouettes colorées plus grands dans le ciel à droite. »
- La vision ressemble à une vraie scène et non à un rêve : « Même image, mais le monument apparaît comme une vision lumineuse et transparente dans le ciel. »
- Le visage est trop sombre : « Même image, mais le visage plus éclairé par la lumière dorée des bougies. »
- Du texte apparaît dans le cahier : « Même image, sans aucune écriture lisible dans le cahier. »

**Textes ajoutés dans Remotion :** « 1915 » près de Barthas, « 2015 » près du monument, et le bandeau rouge « LA TRÊVE DE NOËL ».


## Fonds de carte : 4 images

**Pourquoi des fonds sans texte :** Gemini déforme les noms de lieux. Les fonds de carte arrivent donc **vides**, et j'ajoute dans Remotion tout ce qui doit être exact : les villes, la ligne de front, les flèches, les dates. Si la géographie d'une image est trop fausse (côtes, frontières), je dessine la carte moi-même, comme pour Bir Hakeim.

**Vérifiez simplement** que la forme de la France, de la Belgique et des côtes est reconnaissable, et qu'il n'y a aucune lettre sur l'image.

### C1 : L'Europe de l'Ouest en 1914 → `C1-carte-europe-1914.png`

Pour : la Marne, la course à la mer, la ligne de front de 700 km, les fraternisations françaises (Somme, Artois, Reims) et le village de Barthas dans l'Aude.

```
Crée une image : An antique hand-drawn map on aged parchment paper, seen from directly above, of Western Europe: the whole of France, Belgium, the Netherlands, Luxembourg, Switzerland, the western part of Germany, the south of England, the English Channel and the North Sea, and the Mediterranean coast of southern France. Accurate coastlines drawn as thin dark sepia ink lines, national borders as fine dotted lines, the main rivers (Seine, Marne, Somme, Meuse, Moselle, Rhine) as thin slate-blue lines, the sea in a slightly darker sand-grey tone with fine engraved wave hatching along the coasts, the land in warm parchment beige, discreet hatching for the relief of the Vosges, the Jura and the Alps. A simple compass rose in the lower left corner. Nothing else: no cities, no front line, no arrows, no decorations.
STYLE: Franco-Belgian "ligne claire" illustration, clean dark sepia ink outlines, flat muted colors (warm parchment beige, dark sepia ink, sand-grey sea, slate-blue rivers), no gradients except a subtle aged-paper vignette at the edges, no texture noise.
No text, no letters, no labels, no numbers, no watermark. 16:9, the map fills the whole frame.
```

### C2 : La Flandre et l'Artois → `C2-carte-flandre-artois.png`

Pour : Ploegsteert et le match de football, puis Neuville-Saint-Vaast, près d'Arras, où se trouve Barthas en 1915.

```
Crée une image : An antique hand-drawn map on aged parchment paper, seen from directly above, of the region between the Belgian North Sea coast and the Somme river: Belgian Flanders and the north of France (Flanders plain, the Lys river, the Artois hills, the Scarpe river, the Somme river at the bottom). Accurate coastline at the top left drawn as a thin dark sepia ink line, the French-Belgian border as a fine dotted line, rivers as thin slate-blue lines, the sea in a slightly darker sand-grey tone with fine wave hatching, the land in warm parchment beige with small tree clusters for woods and discreet hatching for the low hills of Artois. A simple compass rose in a corner. Nothing else: no towns, no front line, no arrows.
STYLE: Franco-Belgian "ligne claire" illustration, clean dark sepia ink outlines, flat muted colors (warm parchment beige, dark sepia ink, sand-grey sea, slate-blue rivers), no gradients except a subtle aged-paper vignette at the edges, no texture noise.
No text, no letters, no labels, no numbers, no watermark. 16:9, the map fills the whole frame.
```

### C3 : Le schéma d'un secteur de tranchées → `C3-schema-tranchees.png`

Pour : expliquer le no man's land. J'y ajoute les étiquettes « tranchée française », « tranchée allemande », « no man's land » et les distances (de 30 à 100 m).

```
Crée une image : A bird's-eye view illustrated map, like an old military sketch on parchment, of a small sector of the Western Front in winter 1914. On the left, a French trench line drawn as a zigzag ditch with sandbags; on the right, a German trench line drawn the same way, about one hundred metres away. Between them, a strip of churned earth full of water-filled shell craters, belts of barbed wire on stakes in front of each line, a few broken tree stumps. Behind each line, narrow communication trenches leading to the rear, a ruined farm and a muddy road. Muted mud browns and greys, no soldiers.
STYLE: Franco-Belgian "ligne claire" illustration, clean dark sepia ink outlines, flat muted colors (warm parchment beige, mud brown, slate grey, dark sepia ink), no gradients, no texture noise.
No text, no letters, no labels, no numbers, no flags, no insignia, no watermark. 16:9, the drawing fills the whole frame.
```

### C4 : Le Minervois, entre Carcassonne et la mer → `C4-carte-minervois.png`

Pour : situer Peyriac-Minervois quand Barthas apparaît. Je place le point du village et les noms de Carcassonne et Narbonne.

```
Crée une image : An antique hand-drawn map on aged parchment paper, seen from directly above, of the Languedoc region in the south of France, between the Montagne Noire hills in the north, the Aude river valley and the Mediterranean coast with its lagoons in the east. Rows of tiny vineyards drawn as fine lines on the gentle hills, the Aude river and its tributaries as thin slate-blue lines, the coastline and lagoons drawn as thin dark sepia ink lines, the sea in a slightly darker sand-grey tone with fine wave hatching, a few tiny hand-drawn church towers for villages. A simple compass rose in a corner. Warm, sunny southern feeling. No towns names, no roads labels.
STYLE: Franco-Belgian "ligne claire" illustration, clean dark sepia ink outlines, flat muted colors (warm parchment beige, vine green, dark sepia ink, sand-grey sea, slate-blue rivers), no gradients except a subtle aged-paper vignette at the edges, no texture noise.
No text, no letters, no labels, no numbers, no watermark. 16:9, the map fills the whole frame.
```


## Flow (Veo) : 7 clips

Dans Flow, choisissez **« Frames to video »**, mettez l'image indiquée comme image de départ, puis collez le prompt.

### V1 → `V1-sapins.mp4` (image de départ : D1)

```
The candle flames on the small Christmas trees flicker gently, light snowflakes fall slowly, the soldiers sway slightly as they sing, very slow push-in, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V2 → `V2-pluie-tranchee.mp4` (image de départ : D6)

```
Heavy rain falls into the flooded trench, raindrops ripple the muddy water, water drips from the soldiers' kepis, the soldiers shiver slightly, slow lateral camera movement, keep the exact flat-color comic illustration style and outlines, no text.
```

### V3 → `V3-ils-sortent.mp4` (image de départ : D14)

```
The soldiers slowly climb over the sandbags with their hands raised, morning mist drifts across the frosty field, the distant figures also rise from their trench, slow push-in, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V4 → `V4-football.mp4` (image de départ : D18)

```
The soldiers run after the ball and kick it across the frosty field, laughing, breath steaming in the cold air, the camera follows the ball slowly, keep the exact flat-color comic illustration style and outlines, no text.
```

### V5 → `V5-effondrement.mp4` (image de départ : D21)

```
The muddy trench wall slowly slides down into the water, the rain keeps falling, the soldiers climb up onto the parapet helping each other, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```

### V6 → `V6-discours.mp4` (image de départ : D24)

```
The tall soldier on the mound speaks with passion and raises his arm, the soldiers around him listen and nod, light rain falls, slow push-in toward the speaker, keep the exact flat-color comic illustration style and outlines, no text.
```

### V7 → `V7-canons.mp4` (image de départ : D28)

```
The field guns fire one after another, bright muzzle flashes light up the snow, the guns recoil, smoke drifts across the night sky, keep the exact flat-color comic illustration style and outlines, no camera shake, no text.
```


## Images complémentaires : 4 images (après la v3 du montage)

### D32 : Le pape Benoît XV appelle à la trêve → `D32-pape-benoit-xv.png`

Pour 2:11 : « Le 7 décembre, le pape Benoît XV demande une trêve pour Noël ».

```
Crée une image : Rome, the Vatican, December 1914, a winter evening. Pope Benedict XV, a slight thin man of sixty with a narrow pale face, a long straight nose, small round wire-rimmed glasses and thin lips, dressed in a plain white cassock, a white zucchetto skullcap and a short white shoulder cape, stands by a tall window of a dim study. He holds a handwritten letter in one hand and raises the other hand in a gentle, pleading gesture, looking sadly out of the window towards the north. On the large wooden desk beside him: papers, an inkwell with a quill, a candle. Heavy red velvet curtains, dark wood panelling, cold blue light outside, warm candlelight inside.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D33 : Les Français dans la tranchée, au sec → `D33-francais-tranchee.png`

Pour 3:17 : « Côté français, c'est plus rare ». Elle remplace la tranchée inondée (D6), déjà vue deux fois.

```
Crée une image : A French front-line trench in December 1914, on a dry, frosty morning, frost on the sandbags and on the wooden planks. Four French infantrymen in dark blue-grey greatcoats, red madder trousers and kepis rest on the firing step: one writes a letter on his knee, one cleans his rifle, one smokes a pipe staring into space, one rubs his frozen hands over a small brazier. Their faces are tired, unshaven and serious. Barbed wire and a grey sky above the parapet.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D34 : La veille de nuit → `D34-francais-veille-nuit.png`

Seconde image de Français dans la tranchée, pour alterner avec D6 et D33 (par exemple à 1:38, « La Grande Guerre fait vivre un enfer aux hommes »).

```
Crée une image : Night in a French trench, December 1914. A French sentry in a dark blue-grey greatcoat, red trousers and kepi stands on the firing step and watches no man's land through a gap between the sandbags, his rifle resting on the parapet. Below him, in the narrow trench, other French soldiers sleep sitting against the earth wall, wrapped in blankets and capes, huddled together for warmth. A small lantern gives a weak orange glow; the rest is deep blue night with a few stars and a distant flare lighting the clouds.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D35 : Français et Allemands côte à côte → `D35-cote-a-cote.png`

Pour 4:42 : « Pendant quelques jours, au milieu de la boue d'Artois, la guerre s'arrête. »

```
Crée une image : Artois, December 1915, late afternoon, the rain has stopped and a pale light breaks through the clouds. On top of the flooded trenches, French soldiers in muddy horizon-blue greatcoats and plain steel Adrian helmets and German soldiers in field-grey coats and round field caps stand side by side, mixed together in one relaxed group: one German lights a French soldier's cigarette, two others share a canteen, others talk with their hands and smile. Rifles are slung on backs or left leaning against a broken fence. A wide landscape of mud, water and broken trees around them.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, muted and slightly desaturated winter palette (mud brown, slate grey, French horizon blue, British khaki, German field grey, faded madder red, warm parchment), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no eagle emblem, no political symbols, no watermark. 16:9, wide cinematic framing.
```

## M'envoyer les fichiers

Envoyez-les au fur et à mesure, par lots, sans attendre d'avoir tout. Je commence le détourage de P1 et P2 et le montage dès les premiers fichiers. Et l'enregistrement de la voix, quand il est prêt : c'est lui qui cale tout le montage.
