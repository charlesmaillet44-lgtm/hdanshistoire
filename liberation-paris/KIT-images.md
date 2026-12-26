# Libération de Paris — images et clips à générer

**Script de référence :** v5 (`script.md`, version retouchée par l'auteur).
**Total : 13 planches de personnages, 4 fonds de carte, 35 décors et scènes, 6 clips Veo.**

**Cartes :** vous générez les **fonds de carte** C1 à C4 (compte 2), et j'ajoute dans Remotion les zones libérées et occupées, les flèches, les noms et les dates.

**Je fabrique moi-même dans Remotion** (rien à générer) : les compteurs (146 sur 160, 10 000, un demi-million), les citations (Churchill, l'ordre d'Hitler, le discours de De Gaulle), le texte du message sur le papier, **la phrase en or** « Tenez bon. Nous arrivons. », les cartouches de lieu et de date et les noms des personnages.

## Règles communes

- Dans Gemini, collez chaque prompt **tel quel** : il commence déjà par « Crée une image : ». Téléchargez en taille originale.
- **« Joindre »** : ajoutez l'image indiquée (trombone ou ➕) **avant** d'envoyer le prompt, pour garder le même visage. Le prompt reprend aussi la description complète du personnage.
- Les personnages historiques sont **nommés** dans les prompts, en plus de leur description, pour un visage plus ressemblant. Si Gemini refuse un nom, retirez-le et gardez la description.
- **Aucun symbole nazi** à l'image. Les prompts ne les nomment jamais (Gemini refuse un prompt qui contient « swastika ») : ils demandent seulement « no insignia, no political symbols ». Si Gemini dessine quand même un insigne, régénérez ou je l'efface au montage (risque de démonétisation YouTube).
- **Violence suggérée, jamais montrée** : pas de corps, pas de sang. Si Gemini refuse une scène de combat, demandez la même scène « vue de plus loin » ou « juste après ».
- Si une image est ratée, demandez une correction en une phrase (« même image, mais sans texte ») plutôt que de tout refaire.
- Nommez chaque fichier avec le code indiqué, par exemple `P1-dronne-fiche.png`.

## Répartition

| Compte | Contenu | Images |
|---|---|---|
| **Compte 1** | Personnages sur fond gris (à détourer) | P1 à P13 (13 images) |
| **Compte 2** | Fonds de carte, décors et scènes | C1 à C4 et D1 à D35 (39 images) |
| **Flow (Veo)** | Clips animés à partir d'images du compte 2 | V1 à V6 (6 clips) |

Ordre conseillé : les fiches d'abord (P1, P3, P5, P7), puis leurs expressions. Téléchargez les fiches du compte 1 pour les **joindre** aux scènes du compte 2 qui en ont besoin (D6, D14, D20, D25, D31, D32). Ensuite les décors de l'accroche (D1 à D4), qui servent aussi aux clips V1 et V2.

## Liste par partie de la vidéo

| Partie du script | Images |
|---|---|
| Accroche | D1, V1, D2, D3, V2, D4 |
| Le vrai enjeu | P9 (Roosevelt), D5, P10 (Churchill), D6, P5/P6 (de Gaulle) |
| Paris se soulève | C1 (carte France), D7, D8, D9, D10, D11, P12 (insurgés), D12, V3, D13 |
| 21 août | P7/P8 (Eisenhower), D14, P3 bis/P4 bis (Leclerc), D15 |
| 22 août | C2 (route vers Paris), D16, D17 |
| 24 août | D18, D19, D1 (rappel), D20, P1/P2 (Dronne) |
| Les hommes de la Nueve | P11 (visages), C4 (Retirada), D21, D22, D23, D24, D25, D26 |
| 21 h 20 | C3 (entrée dans Paris), D27, V4, D28, D29, V5 |
| Le lendemain | D30, V6, D31, D32, P5/P6 (de Gaulle, discours) |
| Le défilé du 29 août | D33 |
| La chute et la sortie | D34, D35, D3 (rappel), D1 (rappel) |

## Compte 1 — personnages

### P1 — Le capitaine Dronne (héros) — fiche → `P1-dronne-fiche.png`

```
Crée une image : Character model sheet of Captain Raymond Dronne, a French infantry captain of the Free French armoured division, August 1944, about thirty-six, sturdy build, a thick full dark beard (his distinctive sign), bushy eyebrows, warm but tough eyes. He wears an American-made olive drab M1 steel helmet, an olive drab field jacket with sleeves rolled up, khaki trousers, canvas gaiters, a small Cross of Lorraine patch on the shoulder. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, arms slightly away from the body.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P2 — Dronne — 4 expressions → `P2-dronne-expressions.png`

**Joindre :** P1

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Expression sheet of Captain Raymond Dronne, a French infantry captain of the Free French armoured division, August 1944, about thirty-six, sturdy build, a thick full dark beard (his distinctive sign), bushy eyebrows, warm but tough eyes. He wears an American-made olive drab M1 steel helmet, an olive drab field jacket with sleeves rolled up, khaki trousers, canvas gaiters, a small Cross of Lorraine patch on the shoulder. A 2x2 grid of 4 head-and-shoulders portraits in three-quarter view facing right, all the same size and the exact same head position: 1 calm and attentive; 2 determined, jaw set; 3 shouting an order, mouth open; 4 exhausted relief, slight smile. Keep the head angle identical in all 4 so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P3 — Le général Leclerc — fiche → `P3-leclerc-fiche.png`

```
Crée une image : Character model sheet of General Philippe Leclerc de Hauteclocque, a tall, thin French general, August 1944, about forty-two, lean face, thin moustache, piercing eyes, very upright posture. He wears a French general's kepi with gold oak-leaf embroidery, an American-made khaki field jacket, khaki trousers, leather gaiters, and always holds a simple wooden walking cane (his distinctive sign). Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, the cane in his right hand.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P3 bis — Leclerc, à bien distinguer de De Gaulle (essai) → `P3bis-leclerc-fiche.png`

Essai : sur les premières fiches, Leclerc et De Gaulle se ressemblaient trop. Ce prompt accentue ce qui les sépare : Leclerc est plus jeune, le visage anguleux et bronzé, la veste américaine vert olive. De Gaulle garde la tenue beige.

```
Crée une image : Character model sheet of General Philippe Leclerc de Hauteclocque in August 1944, at the liberation of Paris, aged forty-two, drawn as a faithful likeness: tall, wiry and athletic, sharp angular face with high cheekbones and hollow cheeks, deeply sun-tanned skin from years in the African desert, short dark hair, thin straight moustache, narrow intense eyes, a slightly ironic expression. He looks younger, leaner and more energetic than General de Gaulle. He wears a French general's kepi with three stars, an American olive-drab tanker field jacket with a zipper, olive-drab trousers, leather gaiters and brown boots, and holds a simple wooden walking cane in his right hand (his distinctive sign). Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P4 — Leclerc — 3 expressions → `P4-leclerc-expressions.png`

**Joindre :** P3

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Expression sheet of General Philippe Leclerc de Hauteclocque, a tall, thin French general, August 1944, about forty-two, lean face, thin moustache, piercing eyes, very upright posture. He wears a French general's kepi with gold oak-leaf embroidery, an American-made khaki field jacket, khaki trousers, leather gaiters, and always holds a simple wooden walking cane (his distinctive sign). Three head-and-shoulders portraits side by side in three-quarter view facing right, same size and exact same head position: 1 impatient, frowning; 2 determined, giving an order; 3 quiet pride. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P4 bis — Leclerc — 3 expressions, d'après P3 bis → `P4bis-leclerc-expressions.png`

À utiliser seulement si tu gardes la fiche P3 bis.

**Joindre :** P3 bis

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Expression sheet of General Philippe Leclerc de Hauteclocque in August 1944, aged forty-two: sharp angular face, high cheekbones, hollow cheeks, deeply sun-tanned skin, thin straight moustache, narrow intense eyes. He wears a French general's kepi with three stars and an American olive-drab tanker field jacket with a zipper. Three head-and-shoulders portraits side by side in three-quarter view facing right, same size and exact same head position: 1 impatient, frowning; 2 determined, giving an order; 3 quiet pride. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P5 — Le général de Gaulle — fiche → `P5-degaulle-fiche.png`

Si la fiche de De Gaulle de Bir Hakeim (`P3-degaulle-fiche.png`) te convient, tu peux la réutiliser et sauter P5. Joignez-la alors pour P6, à la place de P5.

```
Crée une image : Character model sheet of General Charles de Gaulle, a very tall, thin French general, 1944, about fifty-three, long face, prominent nose, small moustache, solemn gaze. He wears a French kepi with two stars, a khaki officer tunic with a belt, khaki trousers. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P5 bis — Le général de Gaulle, avec son nom (essai) → `P5bis-degaulle-fiche.png`

Essai : le prompt nomme le général pour obtenir un visage plus ressemblant. Si Gemini refuse, revenez à P5.

```
Crée une image : Character model sheet of General Charles de Gaulle in August 1944, at the liberation of Paris, aged fifty-three, drawn as a faithful likeness: very tall and thin, long face, prominent nose, small dark moustache, heavy-lidded solemn eyes, slightly receding dark hair. He wears his French brigadier general's kepi with two stars and gold oak-leaf embroidery, a khaki officer tunic with a belt and a small Cross of Lorraine, khaki trousers. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P6 — De Gaulle — 3 expressions → `P6-degaulle-expressions.png`

**Joindre :** P5

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Expression sheet of General Charles de Gaulle, a very tall, thin French general, 1944, about fifty-three, long face, prominent nose, small moustache, solemn gaze. He wears a French kepi with two stars, a khaki officer tunic with a belt, khaki trousers. Three head-and-shoulders portraits side by side in three-quarter view facing left, same size and exact same head position: 1 grave and suspicious; 2 angry, speaking firmly; 3 speaking with emotion, mouth slightly open, eyes shining. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P7 — Le général américain (Eisenhower) — fiche → `P7-eisenhower-fiche.png`

```
Crée une image : Character model sheet of General Dwight D. Eisenhower, an American four-star general, 1944, about fifty-three, balding head, broad open face, wide grin when he smiles. He wears a short olive "waist-length" field jacket with four small stars on the shoulders, an olive garrison cap, olive trousers. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P8 — Eisenhower — 2 expressions → `P8-eisenhower-expressions.png`

**Joindre :** P7

```
Crée une image : Using the attached image as the exact reference for the character (same face, same uniform, same colors, same drawing style). Expression sheet of General Dwight D. Eisenhower, an American four-star general, 1944, about fifty-three, balding head, broad open face, wide grin when he smiles. He wears a short olive "waist-length" field jacket with four small stars on the shoulders, an olive garrison cap, olive trousers. Two head-and-shoulders portraits side by side in three-quarter view facing left, same size and exact same head position: 1 firm refusal, closed face, arms crossed; 2 reluctant, sighing, giving in. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P9 — Le président américain (Roosevelt) — 2 expressions → `P9-roosevelt.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view facing right, of President Franklin D. Roosevelt in 1944, about sixty-two: broad forehead, swept-back grey hair, pince-nez glasses, a long cigarette holder tilted upward, dark grey suit and tie. 1 confident and amused; 2 suspicious, eyes narrowed. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P10 — Le Premier ministre britannique (Churchill) — 2 expressions → `P10-churchill.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view facing right, of Prime Minister Winston Churchill in 1944, about seventy: round face, bald head, heavy jowls, a cigar, a polka-dot bow tie, dark suit. 1 stubborn, scowling; 2 shouting angrily, cigar in hand. Keep the head angle identical so they can be swapped in animation.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P11 — Les hommes de la Nueve — 2 visages → `P11-nueve-visages.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view, of Spanish republican soldiers serving in the Free French armoured division, August 1944, both wearing American-made olive drab M1 steel helmets and olive field jackets with a small Cross of Lorraine patch: 1 Lieutenant Amado Granell, an officer about forty-five, Mediterranean features, neat moustache, calm authority; 2 a young soldier about twenty-five, sunburnt, dark eyes, proud and moved. Grave and dignified, realistic features, no caricature.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P12 — Les insurgés de Paris — 2 visages → `P12-insurges.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view, of Parisian insurgents in August 1944: 1 a Paris policeman, about thirty-five, dark blue uniform tunic and kepi, rifle strap on the shoulder, tricolor armband; 2 a young woman resistance fighter, about twenty, short hair, white shirt with rolled sleeves, a simple armband with the letters FFI, determined look. Grave and dignified, realistic features.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```

### P13 — Le pilote et l'observateur du petit avion — 2 visages → `P13-callet-mantoux.png`

```
Crée une image : Two head-and-shoulders portraits side by side, same size, three-quarter view facing right, of two French officers of a light observation plane, August 1944, Captain Callet (the pilot) and Lieutenant Mantoux (the observer), both wearing leather flying helmets with goggles pushed up, olive drab flight jackets, a small Cross of Lorraine patch: 1 the pilot, about forty, square jaw, focused; 2 the observer, about thirty, thin face, round glasses, tense and alert. Grave and dignified, realistic features.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Plain flat light grey background, no scenery, no text, no labels, no numbers, no watermark. 16:9.
```


> Pour P12, le brassard « FFI » contient des lettres. Si Gemini les écrit mal, demandez un brassard tricolore sans lettres.

## Compte 2 — fonds de carte

Les fonds de carte doivent rester **sans aucun texte** : j'ajoute les noms, les zones et les flèches dans Remotion. Si Gemini écrit des noms quand même, demandez « même carte, sans aucun texte ».

### C1 — La France début août 1944 → `C1-carte-france.png`

```
Crée une image : A map of France seen from above with accurate outlines: the Channel coast with Normandy and Brittany, the Atlantic coast, the Mediterranean coast, the Pyrenees, the Alps and the Rhine border, the main rivers Seine, Loire, Rhône and Garonne, a small dot for Paris. Parts of England, Belgium, Germany, Switzerland, Italy and Spain at the edges.
STYLE: an old military map drawn on aged warm parchment paper, clean thin black ink outlines for coastlines, borders and rivers, rivers in faded slate blue, land in pale sepia, sea in muted steel blue-grey, subtle relief shading for mountains, a small compass rose in a corner, faded paper edges, serious and elegant, in the spirit of a Franco-Belgian "ligne claire" comic. Large empty areas so that arrows and labels can be added later.
No text, no letters, no place names, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

### C2 — De la Normandie à Paris → `C2-carte-normandie-paris.png`

```
Crée une image : A regional map of northern France with accurate outlines, from the Normandy coast and the Cotentin peninsula on the left to Paris on the right: the Seine winding from Paris to the sea, the Loire in the south, forests drawn as small groups of trees, small dots for towns, a larger dot for Paris.
STYLE: an old military map drawn on aged warm parchment paper, clean thin black ink outlines for coastlines, borders and rivers, rivers in faded slate blue, land in pale sepia, sea in muted steel blue-grey, subtle relief shading for mountains, a small compass rose in a corner, faded paper edges, serious and elegant, in the spirit of a Franco-Belgian "ligne claire" comic. Large empty areas so that arrows and labels can be added later.
No text, no letters, no place names, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

### C3 — L'entrée dans Paris → `C3-carte-paris.png`

```
Crée une image : A city map of Paris in 1944 seen from above with accurate shapes: the winding Seine crossing the city from east to west with the Île de la Cité and the Île Saint-Louis, the ring of the old city walls and gates, the main avenues and boulevards as thin lines, blocks of buildings in pale sepia, a few parks in muted green, the southern suburbs at the bottom edge.
STYLE: an old military map drawn on aged warm parchment paper, clean thin black ink outlines for coastlines, borders and rivers, rivers in faded slate blue, land in pale sepia, sea in muted steel blue-grey, subtle relief shading for mountains, a small compass rose in a corner, faded paper edges, serious and elegant, in the spirit of a Franco-Belgian "ligne claire" comic. Large empty areas so that arrows and labels can be added later.
No text, no letters, no place names, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

### C4 — La Retirada : de la Catalogne au Roussillon → `C4-carte-retirada.png`

```
Crée une image : A regional map of the eastern Pyrenees with accurate outlines: Catalonia in the south with the coast down to Barcelona, the Pyrenees mountains drawn with relief shading across the middle, the French Roussillon plain and its Mediterranean beaches in the north, small dots for towns.
STYLE: an old military map drawn on aged warm parchment paper, clean thin black ink outlines for coastlines, borders and rivers, rivers in faded slate blue, land in pale sepia, sea in muted steel blue-grey, subtle relief shading for mountains, a small compass rose in a corner, faded paper edges, serious and elegant, in the spirit of a Franco-Belgian "ligne claire" comic. Large empty areas so that arrows and labels can be added later.
No text, no letters, no place names, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

## Compte 2 — fonds de carte, versions bis « carte d'état-major 1944 » (essai)

**Retenu (17 décembre 2026) : les versions bis pour les 4 cartes.** V2 bis, V3 bis et V4 bis remplacent aussi V2, V3 et V4 ; V4 bis est gardé entier. V6 bis est retenu pour la foule. On garde aussi V6 (environ de 4 à 8 s, après la gerbe de drapeaux) pour allonger la scène si la voix en a besoin.

Essai : le même fond de carte, mais sous l'aspect d'une vraie carte imprimée de l'époque, comme celles de l'IGN ou de l'armée britannique utilisées par les Alliés en 1944 : papier jauni, plis, quadrillage, courbes de niveau brunes, routes rouges, forêts vertes. Garde la version qui te plaît le plus, l'ancienne ou la bis. Si Gemini dessine la carte en perspective ou posée sur une table, redemande « même carte, vue parfaitement à plat, remplissant toute l'image ». S'il écrit des noms, demande « même carte, sans aucun texte ».

### C1 bis — La France début août 1944 → `C1bis-carte-france.png`

```
Crée une image : A map sheet of France and its neighbours with accurate outlines: southern England at the top left, the Channel, Brittany, the Atlantic coast, the Pyrenees and northern Spain at the bottom, the Alps and northern Italy on the right, Corsica, Belgium and western Germany at the top right; main rivers (Seine, Loire, Rhône, Rhine), main roads and railways, small circles for cities, a larger circle for Paris.
STYLE: a genuine printed military topographic map sheet from the 1940s, the kind of survey map used by the Allied armies in 1944, photographed perfectly flat from directly above and filling the whole frame: off-white printed paper slightly yellowed with age, printed in a few flat inks only (black for coastlines, borders and railways, brown contour lines and hachures for relief, blue for rivers and water with fine parallel blue lines along the coasts, green tint for forests, red and orange for main roads), a fine square grid of thin printed lines over the whole map, a thin double frame border, visible fold creases dividing the sheet into rectangles, slightly worn and rubbed folds, a few faint brown stains and light handling marks, crisp and precise cartographic linework, realistic and historical. Large calm areas so that arrows and labels can be added later. No perspective, no table, no hands, no objects on the map.
All place names, labels and map legend omitted: no text, no letters, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

### C2 bis — De la Normandie à Paris → `C2bis-carte-normandie-paris.png`

```
Crée une image : A regional map sheet of north-western France with accurate outlines, from the Normandy coast and the Cotentin peninsula on the left to Paris on the right: the Channel Islands, the Seine winding from Paris to the sea, the Loire at the bottom, forests in green tint, main roads in red, railways, small circles for towns, a larger circle for Paris.
STYLE: a genuine printed military topographic map sheet from the 1940s, the kind of survey map used by the Allied armies in 1944, photographed perfectly flat from directly above and filling the whole frame: off-white printed paper slightly yellowed with age, printed in a few flat inks only (black for coastlines, borders and railways, brown contour lines and hachures for relief, blue for rivers and water with fine parallel blue lines along the coasts, green tint for forests, red and orange for main roads), a fine square grid of thin printed lines over the whole map, a thin double frame border, visible fold creases dividing the sheet into rectangles, slightly worn and rubbed folds, a few faint brown stains and light handling marks, crisp and precise cartographic linework, realistic and historical. Large calm areas so that arrows and labels can be added later. No perspective, no table, no hands, no objects on the map.
All place names, labels and map legend omitted: no text, no letters, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

### C3 bis — L'entrée dans Paris → `C3bis-carte-paris.png`

```
Crée une image : A detailed city map sheet of Paris in 1944 with accurate shapes: the winding Seine crossing the city from south-east to west with the Île de la Cité and the Île Saint-Louis, the loop of the river around Boulogne, the ring of the old fortifications and city gates, the Bois de Boulogne on the left and the Bois de Vincennes on the right in green tint, main avenues and boulevards, railway lines and stations, blocks of buildings in pale pink-grey, the southern suburbs at the bottom edge.
STYLE: a genuine printed military topographic map sheet from the 1940s, the kind of survey map used by the Allied armies in 1944, photographed perfectly flat from directly above and filling the whole frame: off-white printed paper slightly yellowed with age, printed in a few flat inks only (black for coastlines, borders and railways, brown contour lines and hachures for relief, blue for rivers and water with fine parallel blue lines along the coasts, green tint for forests, red and orange for main roads), a fine square grid of thin printed lines over the whole map, a thin double frame border, visible fold creases dividing the sheet into rectangles, slightly worn and rubbed folds, a few faint brown stains and light handling marks, crisp and precise cartographic linework, realistic and historical. Large calm areas so that arrows and labels can be added later. No perspective, no table, no hands, no objects on the map.
All place names, labels and map legend omitted: no text, no letters, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

### C4 bis — La Retirada : de la Catalogne au Roussillon → `C4bis-carte-retirada.png`

```
Crée une image : A regional map sheet of the eastern Pyrenees with accurate outlines: Catalonia in the south with the coast down to Barcelona, the Pyrenees mountains across the middle drawn with brown contour lines and hachures, the dotted Franco-Spanish border along the ridge, the French Roussillon plain with its coastal lagoons and long Mediterranean beaches in the north, main roads in red, railways, small circles for towns.
STYLE: a genuine printed military topographic map sheet from the 1940s, the kind of survey map used by the Allied armies in 1944, photographed perfectly flat from directly above and filling the whole frame: off-white printed paper slightly yellowed with age, printed in a few flat inks only (black for coastlines, borders and railways, brown contour lines and hachures for relief, blue for rivers and water with fine parallel blue lines along the coasts, green tint for forests, red and orange for main roads), a fine square grid of thin printed lines over the whole map, a thin double frame border, visible fold creases dividing the sheet into rectangles, slightly worn and rubbed folds, a few faint brown stains and light handling marks, crisp and precise cartographic linework, realistic and historical. Large calm areas so that arrows and labels can be added later. No perspective, no table, no hands, no objects on the map.
All place names, labels and map legend omitted: no text, no letters, no numbers, no arrows, no symbols, no flags, no watermark. 16:9.
```

## Compte 2 — décors et scènes

### Accroche

### D1 — Le petit avion au-dessus des toits de Paris → `D1-piper-paris.png`

```
Crée une image : Paris, late afternoon of 24 August 1944, seen from high above: a small high-wing olive drab light observation plane (a Piper Cub type) flying low over grey zinc rooftops, the Seine and the Île de la Cité below with the two towers of Notre-Dame cathedral, thin columns of smoke rising here and there from the city. Warm late-afternoon light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D2 — L'observateur lâche le message → `D2-message-lache.png`

**Joindre :** P13

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. Close-up from inside the cockpit of a small 1940s high-wing observation plane: a French officer in a leather flying helmet and round glasses leans out of the open side window and drops a small weighted cloth bag trailing a long white streamer, Paris rooftops and the towers of Notre-Dame far below.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D3 — La cour de la préfecture : les policiers insurgés → `D3-cour-prefecture.png`

```
Crée une image : The inner courtyard of a large grey 19th-century Paris government building, August 1944: Paris policemen in dark blue uniforms and kepis, with rifles, behind sandbags and overturned cars, looking up at the sky; a small weighted bag with a long white streamer falling into the courtyard; a French tricolor flag hanging from a window. Tense hope.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D4 — Les mains qui déplient le papier → `D4-papier.png`

Le papier reste blanc : j'ajoute le message dans Remotion.

```
Crée une image : Close-up of two hands of a policeman in a dark blue uniform sleeve unfolding a small creased sheet of paper, a white cloth streamer hanging from it, sandbags and cobblestones behind. The paper is blank. Simple, strong composition.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### Le vrai enjeu

### D5 — Les billets alliés → `D5-billets.png`

```
Crée une image : Close-up on a wooden desk: a stack of crisp 1944 banknotes in pale green and blue tones, printed abroad, one note held up by a hand in an olive American uniform sleeve, an official folder and a fountain pen beside them. No readable text on the notes, only abstract ornamental patterns.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D6 — 4 juin 1944 : la dispute dans le wagon → `D6-wagon-dispute.png`

**Joindre :** P5 et P10

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. June 1944, inside an old wood-panelled railway carriage used as a headquarters near the English coast: two men facing each other across a narrow table covered with maps, General Charles de Gaulle, very tall and thin in a kepi, standing stiffly, and Winston Churchill, an elderly stout British statesman with a cigar and a bow tie, leaning forward, pointing angrily. Grey rainy light through the window. Strong tension.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### Paris se soulève

### D38 — L'occupant traque les maquis → `D38-traque-maquis.png`

Passage : « Et plus la défaite approche, plus l'occupant devient brutal. Partout, il traque les maquis, fusille les otages, vide les prisons. » (vers 1:56 à 2:03). L'image des wagons (D7) reprend ensuite sur « Les derniers convois de déportés ».

```
Crée une image : Summer 1944, in the French countryside at dawn: a German patrol in grey-green uniforms and steel helmets searches a remote farm at the edge of a dark forest, looking for the maquis; soldiers with rifles push open the barn door and look through the hay, an officer points toward the woods, a guard dog strains on its leash, a grey military truck waits on the dirt road; the farmer and his wife stand against the stone wall, hands raised, frightened; low mist, cold morning light, long shadows. Oppressive and threatening mood, no shooting, no wounded, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. Full-bleed image, no border, no frame. 16:9, wide cinematic framing.
```

Si Gemini refuse : **D38 bis** → `D38bis-traque-maquis.png`, la traque vue depuis la cachette.

```
Crée une image : Summer 1944, a dense French forest at dusk: in the foreground, three young French maquisards in civilian clothes and berets hide motionless behind rocks and ferns, holding their breath; in the background, between the trees, a line of German soldiers in grey-green uniforms and steel helmets advances slowly, sweeping the undergrowth with flashlights, a guard dog on a leash; blue evening light, beams of light through the trees. Tense, threatening mood, no shooting, no wounded, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. Full-bleed image, no border, no frame. 16:9, wide cinematic framing.
```

### D7 — La brutalité de l'occupant : les wagons de déportés → `D7-wagons.png`

```
Crée une image : A Paris railway freight yard at dawn, August 1944: a long line of closed wooden goods wagons with sliding doors shut and bolted, a few armed soldiers seen as distant dark silhouettes with no insignia, steam from a locomotive, heavy grey sky. No people visible inside, no violence shown. Oppressive silence.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D8 — La cascade du bois de Boulogne, la nuit → `D8-cascade.png`

La scène suggère le massacre sans le montrer. Si Gemini refuse, retirez les camions.

```
Crée une image : A small artificial waterfall in a dark Paris park at night, August 1944, surrounded by tall trees; two military trucks parked nearby with their headlights on, casting long beams through the mist; no people visible. Ominous, silent, grave.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from lamps, fires and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D8 bis — La cascade : les résistants à genoux, gardés par des soldats (essai) → `D8bis-cascade-prisonniers.png`

**Joindre :** D8 (pour garder le même lieu)

La scène reste suggérée : des prisonniers à genoux et des gardes armés qui attendent, sans tir, sans arme pointée sur quelqu'un, sans blessé. Si Gemini refuse, essaie D8 ter.

```
Crée une image : Using the attached image as the exact reference for the place, the lighting and the drawing style. The same small waterfall in a dark Paris park at night, August 1944, with the two military trucks and their headlights. Near the waterfall, a row of about ten young French men in civilian clothes, shirts and jackets, kneel on the grass with their hands on their heads, seen from behind and in three-quarter view, their faces in shadow. Around them, a few occupying soldiers in plain field-grey uniforms and steel helmets stand guard, rifles held at rest and pointed down at the ground. Everyone is still and silent. No shooting, no blood, no wounds, no weapon aimed at anyone. Ominous, silent, grave.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from lamps, fires and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D8 ter — Variante si D8 bis est refusée : l'arrivée à la cascade → `D8ter-cascade-arrivee.png`

**Joindre :** D8

```
Crée une image : Using the attached image as the exact reference for the place, the lighting and the drawing style. The same small waterfall in a dark Paris park at night, August 1944. In the headlights of the two military trucks, a small group of young French men in civilian clothes walk slowly toward the waterfall with their hands raised, seen from behind, escorted by a few soldiers in plain field-grey uniforms and steel helmets, rifles slung on their shoulders. Long shadows on the grass. Silent and grave, no violence.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from lamps, fires and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D9 — La grève : les cheminots quittent les locomotives → `D9-greve-cheminots.png`

```
Crée une image : A Paris railway depot, August 1944: railway workers in blue work clothes and caps walking away together from idle steam locomotives, some with arms crossed, tools left on the ground, a quiet and determined crowd. Warm morning light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D10 — 19 août : les policiers prennent la préfecture → `D10-prise-prefecture.png`

```
Crée une image : Paris, morning of 19 August 1944: a crowd of policemen in dark blue uniforms and kepis entering the great gate of a grey 19th-century government building on the Île de la Cité, the towers of Notre-Dame visible behind, one policeman hoisting a large French tricolor flag on the façade.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D11 — Les barricades → `D11-barricade.png`

```
Crée une image : A narrow Paris street in August 1944 blocked by a barricade made of pulled-up cobblestones, felled plane trees, an overturned car and furniture; Parisian men and women with armbands, a few with old rifles, crouching behind it; a French tricolor flag on top; old Haussmann buildings with balconies on both sides. Hot summer light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D12 — Les insurgés manquent d'armes face aux chars → `D12-char-barricade.png`

```
Crée une image : Low-angle view from behind a Paris barricade, August 1944: at the end of the street, a big dark grey German tank with no markings at all advances slowly through smoke; in the foreground, two insurgents with a single old rifle and a bottle look at each other. Strong contrast between weakness and power.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no markings on the tank, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D13 — L'ordre d'Hitler : le téléscripteur → `D13-telescripteur.png`

J'écris le texte de l'ordre dans Remotion, en surimpression.

```
Crée une image : Dim military office in Paris, August 1944: close-up on an old teleprinter machine printing a long strip of paper, a gloved hand of an officer tearing off the message, a desk lamp throwing a cold light. The paper strip shows only blurred grey lines, no readable text. Cold and threatening atmosphere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### 21 août : de Gaulle contre Eisenhower

### D14 — La confrontation au quartier général → `D14-qg-eisenhower.png`

**Joindre :** P5 et P7

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. A large army command tent in the Normandy countryside, August 1944: a big map of France pinned on a board, General Dwight D. Eisenhower in a short olive field jacket, standing with his arms crossed, facing General Charles de Gaulle, very tall and thin in a kepi, who points firmly at Paris on the map. Two staff officers in the background. Tense standoff.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D15 — Le détachement Guillebon fonce vers Paris → `D15-guillebon.png`

```
Crée une image : A few light armoured cars and jeeps of the Free French armoured division racing along a straight tree-lined French country road, August 1944, small Cross of Lorraine signs on the vehicles, dust behind them, wheat fields and a church steeple in the distance. Sense of urgency.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### 22 août : le fait accompli

### D16 — La 2e DB s'ébranle vers Paris → `D16-2edb-route.png`

```
Crée une image : A long column of Sherman tanks, half-tracks and trucks of the Free French armoured division moving along a French road at dawn, August 1944, crews standing in the hatches, small Cross of Lorraine signs and French tricolor pennants, villagers waving at the roadside.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D17 — La course : une division américaine sur une route parallèle → `D17-americains-route.png`

```
Crée une image : A column of American infantry trucks and jeeps with white stars on the hoods moving along a French road, August 1944, soldiers in M1 helmets sitting in the trucks, seen from a hill, a road sign pointing towards Paris left blank. Dust, determination.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters except blank road sign, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### 24 août : la course

### D18 — Bloqués à la Croix-de-Berny → `D18-croix-de-berny.png`

```
Crée une image : A wide suburban crossroads south of Paris, August 1944: two Sherman tanks of the Free French armoured division stopped behind a low wall, one of them smoking, crews taking cover, a distant enemy anti-tank gun hidden behind a hedge firing, puffs of smoke. No bodies.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D19 — Devant la prison de Fresnes → `D19-fresnes.png`

```
Crée une image : The huge grey walls and long buildings of a 19th-century prison south of Paris, August 1944, seen from a road: smoke rising from behind the walls, a burning tank in the distance, French soldiers in M1 helmets advancing in cover along a ditch. No bodies, no blood.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D20 — Le soir : Leclerc appelle Dronne → `D20-leclerc-dronne.png`

**Joindre :** P1 et P3 bis

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. Dusk on a suburban road south of Paris, 24 August 1944: General Philippe Leclerc de Hauteclocque, a tall, wiry French general, August 1944, aged forty-two, sharp angular face, hollow cheeks, deeply sun-tanned skin, thin straight moustache, narrow intense eyes. He wears a French general's kepi with three stars, an American olive-drab tanker field jacket with a zipper, olive-drab trousers, brown leather boots, and holds a simple wooden walking cane (his distinctive sign), pointing his cane toward the north where Paris is; facing him, Captain Raymond Dronne, a French infantry captain of the Free French armoured division, August 1944, about thirty-six, sturdy build, a thick full dark beard (his distinctive sign), bushy eyebrows, warm but tough eyes. He wears an American-made olive drab M1 steel helmet, an olive drab field jacket with sleeves rolled up, khaki trousers, canvas gaiters, a small Cross of Lorraine patch on the shoulder, listening and nodding; half-tracks waiting behind them, the sky turning orange.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### Les hommes de la Nueve

### D21 — 1936 : les volontaires français partent pour l'Espagne → `D21-volontaires-1936.png`

```
Crée une image : A Paris railway station in late 1936: young French men with small suitcases and berets boarding a night train to the south, saying goodbye to their families on the platform, steam and warm station lights. Hopeful and grave. No flags, no raised fists.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D22 — 1939 : la Retirada dans les Pyrénées → `D22-retirada.png`

```
Crée une image : February 1939, a snowy mountain pass in the Pyrenees: an endless line of Spanish refugees, soldiers in worn uniforms, women, children and old people, carrying bundles, walking in the snow toward France, a few mules, a grey winter sky. Sad and dignified, faces small and distant.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no flags, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D23 — Le camp sur la plage → `D23-camp-plage.png`

```
Crée une image : A bleak Mediterranean beach in winter 1939, enclosed by long rows of barbed wire: thousands of Spanish refugees huddled on the sand, some sheltering in holes dug in the sand with blankets and branches, a strong wind lifting the sand, a grey sea and sky, distant guards. No violence, dignified and sorrowful.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no flags, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D24 — Les half-tracks aux noms d'Espagne → `D24-half-track-nom.png`

Seul mot autorisé dans l'image. S'il est mal écrit, redemandez « sans texte » : j'ajouterai le nom dans Remotion.

```
Crée une image : Close-up of the side of an olive drab American M3 half-track of the Free French armoured division, August 1944, with the word GUADALAJARA painted in white capital letters on the armour, a small Cross of Lorraine sign, Spanish soldiers in M1 helmets sitting on top, smiling.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
Only the word GUADALAJARA as text, no other letters, no watermark. 16:9, wide cinematic framing.
```

### D25 — La compagnie : Dronne et ses Espagnols → `D25-compagnie.png`

**Joindre :** P1 et P11

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. A group portrait-like scene in a Normandy orchard, August 1944: Captain Raymond Dronne, a French infantry captain of the Free French armoured division, August 1944, about thirty-six, sturdy build, a thick full dark beard (his distinctive sign), bushy eyebrows, warm but tough eyes. He wears an American-made olive drab M1 steel helmet, an olive drab field jacket with sleeves rolled up, khaki trousers, canvas gaiters, a small Cross of Lorraine patch on the shoulder, standing among a dozen Spanish republican soldiers in M1 helmets and olive field jackets, an officer with a neat moustache beside him, half-tracks behind them under apple trees. Proud, brotherly atmosphere.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D26 — La jeep de Dronne → `D26-jeep.png`

J'ajoute l'inscription « Mort aux cons » dans Remotion, pour ne pas risquer un refus ou une faute.

```
Crée une image : An American jeep of the Free French armoured division parked on a French road, August 1944, seen from the front three-quarter view, a small Cross of Lorraine sign on the hood, a bearded officer sitting at the wheel, smiling. Leave the windshield frame plain.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D26 bis — La jeep avec l'inscription « Mort aux cons »

Gemini sait écrire de courts textes en lettres capitales. Pour qu'il l'écrive juste, le prompt donne l'inscription entre guillemets, en majuscules, et précise où la peindre : sur le panneau du bas du pare-brise, comme sur la vraie jeep de Dronne.

Deux façons de faire : **A** (conseillée) retouche votre D26 actuelle, donc la jeep et Dronne restent identiques ; **B** refait l'image entière.

Vérifiez l'orthographe de l'inscription avant de m'envoyer l'image : « MORT AUX CONS », avec un X et un S. S'il y a une faute, demandez : « Same image, but the painted text must read exactly MORT AUX CONS ».

#### D26 bis A — Retouche de D26 (conseillée) → `D26bis-jeep-mort-aux-cons.png`

**Joindre :** D26 (l'image actuelle de la jeep)

```
Crée une image : Using the attached image as the exact reference, keep everything identical: the same jeep, the same bearded officer at the wheel, the same road, the same framing, the same colors and drawing style. Only add one thing: on the flat olive drab panel of the windshield frame, just below the windshield glass and above the hood, the words "MORT AUX CONS" hand-painted in large white capital letters, one single line, centered, slightly irregular brush strokes, as painted by soldiers. The text must read exactly MORT AUX CONS, nothing else.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No other text, no other letters, no other symbol than the Cross of Lorraine, no watermark. Full-bleed image, no border, no frame. 16:9, wide cinematic framing.
```

#### D26 bis B — Nouvelle image → `D26bis-jeep-mort-aux-cons.png`

**Joindre :** P1 (la fiche de Dronne)

```
Crée une image : Using the attached character image as the exact reference for the face and uniform. August 1944, on a French country road lined with trees and a low stone wall: the American jeep of Captain Raymond Dronne of the Free French armoured division, seen from the front three-quarter view, filling most of the frame. Captain Raymond Dronne, about thirty-six, with a thick full dark beard and an olive drab M1 steel helmet, sits at the wheel, smiling. A small white Cross of Lorraine is painted on the hood. On the flat olive drab panel of the windshield frame, just below the windshield glass and above the hood, the words "MORT AUX CONS" are hand-painted in large white capital letters, one single line, centered, clearly readable, slightly irregular brush strokes. The text must read exactly MORT AUX CONS, nothing else.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No other text, no other letters, no other symbol than the Cross of Lorraine, no watermark. Full-bleed image, no border, no frame. 16:9, wide cinematic framing.
```

### 21 h 20 : l'Hôtel de Ville

### D27 — La colonne traverse Paris à la tombée de la nuit → `D27-colonne-paris-nuit.png`

```
Crée une image : Paris at nightfall, 24 August 1944: a small column of olive drab half-tracks and one Sherman tank driving fast along a cobbled street lined with Haussmann buildings, a few Parisians at the windows and on the pavement staring in surprise, street lamps off, last blue light in the sky.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from lamps, fires and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D28 — Arrivée sur la place de l'Hôtel de Ville → `D28-hotel-de-ville.png`

```
Crée une image : Night of 24 August 1944: half-tracks arriving on a large square in front of the grand Renaissance-style Paris City Hall with its many windows and statues, a few windows lit, insurgents with armbands running toward the vehicles, a flash of gunfire in a side street.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from lamps, fires and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### D29 — Les cloches de Notre-Dame → `D29-cloches.png`

```
Crée une image : Night, 24 August 1944: inside the wooden belfry of a great Gothic cathedral, an enormous bronze bell swinging, ropes and heavy oak beams, through the stone openings the dark rooftops of Paris and a few lights coming on.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep slate-blue and charcoal palette, warm orange accents only from lamps, fires and headlights, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### Le lendemain

### D30 — 25 août : la foule accueille la 2e DB → `D30-foule-25-aout.png`

```
Crée une image : Paris, 25 August 1944, sunny morning: Sherman tanks of the Free French armoured division covered with flowers rolling slowly through a huge cheering crowd, women climbing on the tanks, French tricolor flags everywhere, crews smiling.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D31 — La reddition à la préfecture → `D31-reddition.png`

**Joindre :** P3 bis

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. A dim office in a Paris government building, afternoon of 25 August 1944: General Dietrich von Choltitz, a stout German general in a plain grey uniform with no insignia at all, seated, signing a document at a table; standing opposite him, General Philippe Leclerc de Hauteclocque, a tall, wiry French general, August 1944, aged forty-two, sharp angular face, hollow cheeks, deeply sun-tanned skin, thin straight moustache, narrow intense eyes. He wears a French general's kepi with three stars, an American olive-drab tanker field jacket with a zipper, olive-drab trousers, brown leather boots, and holds a simple wooden walking cane (his distinctive sign); French officers watching. Cold light on the German, warm light on the French. Calm, historic moment.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia on the German uniform, no watermark. 16:9, wide cinematic framing.
```

### D32 — Le discours de l'Hôtel de Ville → `D32-discours.png`

**Joindre :** P5

Le texte du discours apparaît dans Remotion.

```
Crée une image : Using the attached character image(s) as the exact reference for the faces, uniforms and drawing style. Evening of 25 August 1944, inside the grand hall of the Paris City Hall: General Charles de Gaulle, a very tall, thin French general, 1944, about fifty-three, long face, prominent nose, small moustache, solemn gaze. He wears a French kepi with two stars, a khaki officer tunic with a belt, khaki trousers, speaking with emotion in front of an old microphone, a dense crowd of resistance fighters with armbands and officials around him, chandeliers, tricolor flags.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. 16:9, wide cinematic framing.
```

### Le défilé du 29 août

### D33 — La division américaine sous l'Arc de Triomphe → `D33-defile-americain.png`

```
Crée une image : Paris, 29 August 1944: a long column of American infantry soldiers in M1 helmets marching in rows of twenty-four down a wide avenue toward the camera, the Arc de Triomphe behind them, crowds on both sides, a US Army photographer in the foreground taking a picture with a large press camera.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no watermark. 16:9, wide cinematic framing.
```

### La chute et la sortie

### D34 — La Nueve continue la guerre → `D34-nueve-automne.png`

```
Crée une image : Autumn 1944 in eastern France: a few half-tracks with Spanish republican soldiers in M1 helmets driving on a muddy road through bare trees and rain toward the east, one soldier looking back with a melancholy face. Grey, cold light.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no other symbol than the Cross of Lorraine, no watermark. 16:9, wide cinematic framing.
```

### D35 — Paris aujourd'hui : le jardin et l'Hôtel de Ville → `D35-jardin-aujourdhui.png`

```
Crée une image : Paris today, a calm sunny morning: a small green public garden with trees and benches next to the grand Renaissance-style City Hall, a plain stone memorial plaque among flowers (no readable text), a few passers-by seen from behind. Peaceful, nostalgic.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (steel grey, sepia, warm parchment, olive drab, slate blue, brick red), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no watermark. 16:9, wide cinematic framing.
```

## Miniatures (Gemini)

Trois miniatures pour tester trois titres (YouTube « Tester et comparer »). Elles suivent les codes relevés par vidIQ : **un visage en gros plan**, un fond qui raconte l'histoire, **2 à 4 mots** de texte, des tons sépia avec le rouge comme seul accent fort, et aucun symbole nazi.

**Le texte n'est pas dans l'image** : je l'ajoute ensuite dans Remotion (titre doré et bandeau rouge, comme pour Bir Hakeim). Chaque prompt laisse donc un côté sombre et vide pour le texte. La seule inscription demandée à Gemini est le nom peint sur le half-track (miniature 2).

| Miniature | Titre testé | Texte ajouté au montage |
|---|---|---|
| 1 | Dronne : le capitaine entré le premier dans Paris | **21 H 20** / HÔTEL DE VILLE |
| 2 | Les premiers libérateurs de Paris parlaient espagnol : l'histoire de la Nueve | **LA NUEVE** / 146 ESPAGNOLS |
| 3 | (titre sur Leclerc et les Américains) | **DÉSOBÉIR** / AUX AMÉRICAINS |

### Miniature 1 — Dronne à l'Hôtel de Ville → `M1-dronne.png`

**Joindre :** P1 (fiche de Dronne)

```
Crée une image : Using the attached character image as the exact reference for the face and uniform. YouTube thumbnail, extreme close-up portrait of Captain Raymond Dronne of the Free French armoured division, the night of 24 August 1944: about thirty-six, a thick full dark beard, bushy eyebrows, an olive drab M1 steel helmet, olive drab field jacket. Head and shoulders fill the right half of the frame, three-quarter view, he looks straight at the viewer, determined and moved, his face lit from the side by warm orange light from street lamps and torches. Behind him, slightly blurred, the Hôtel de Ville of Paris at night, a half-track with its headlights on and a cheering crowd in silhouette. The left third of the image is a dark, calm night sky and shadow, empty, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, night palette: deep slate blue and charcoal with warm orange and sepia accents, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. Full-bleed image, no border, no frame. 16:9.
```

### Miniature 2 — Un soldat espagnol de la Nueve → `M2-nueve.png`

**Joindre :** P11 (visages de la Nueve) et D24 (le half-track « Guadalajara »)

```
Crée une image : Using the attached images as the exact reference for the faces, uniforms, the half-track and the drawing style. YouTube thumbnail, August 1944 in Paris: close-up of a young Spanish Republican soldier of the Free French armoured division, with a moustache and an olive drab M1 steel helmet, proud and moved, eyes shining, standing on an olive drab half-track. His head and shoulders fill the left half of the frame, three-quarter view, looking toward the viewer. On the side of the half-track, the name "GUADALAJARA" is hand-painted in large white capital letters, clearly readable, next to a small white Cross of Lorraine. A small ribbon in red, yellow and purple is pinned on his jacket. In the background, slightly blurred, Parisian buildings and a happy crowd waving French tricolour flags. The upper right part of the image is calm sky and facades, with no detail, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, light coming from the upper left, muted palette (olive drab, sepia, warm parchment, slate blue) with the red of the flags as the only bright accent, semi-realistic proportions, no gradients, no texture noise.
No other text than GUADALAJARA, no other symbol than the Cross of Lorraine, no watermark. Full-bleed image, no border, no frame. 16:9.
```

Si Gemini écrit mal le nom, demandez : « Same image, but the painted name must read exactly GUADALAJARA ».

### M2 bis — Le soldat bien installé dans le half-track → `M2bis-nueve.png`

Le premier essai donne un soldat qui « flotte » derrière la tôle. Ici, la scène est vue de plus loin et plus bas : le soldat est **debout dans la caisse ouverte** du half-track, les mains posées sur le blindage, et le véhicule est montré en entier de trois quarts avant.

**Joindre :** P11 (visages de la Nueve) et D24 (le half-track « Guadalajara »)

```
Crée une image : Using the attached images as the exact reference for the faces, uniforms, the half-track and the drawing style. YouTube thumbnail, 25 August 1944 in a Paris street: an olive drab M3 half-track of the Free French armoured division, seen from a low angle in three-quarter front view, drives slowly toward the viewer and fills the lower left two thirds of the frame. A young Spanish Republican soldier with a moustache and an olive drab M1 steel helmet stands INSIDE the open-top rear compartment of the half-track: the armoured side of the vehicle hides him from the waist down, both his hands rest on the top edge of the armour, his head and shoulders rise clearly above it, at the correct scale for the vehicle. He looks toward the viewer, proud and moved. On the side armour, the name "GUADALAJARA" is hand-painted in large white capital letters, clearly readable, next to a small white Cross of Lorraine. A small ribbon in red, yellow and purple is pinned on his jacket. Around the vehicle, a happy Parisian crowd waves French tricolour flags. The upper right part of the image is calm pale sky above the rooftops, with no detail, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, light coming from the upper left, muted palette (olive drab, sepia, warm parchment, slate blue) with the red of the flags as the only bright accent, semi-realistic proportions, no gradients, no texture noise.
No other text than GUADALAJARA, no other symbol than the Cross of Lorraine, no watermark. Full-bleed image, no border, no frame. 16:9.
```

Vous pouvez aussi joindre votre M2 actuelle et demander : « Same scene, but the soldier must stand inside the open-top rear compartment of the half-track, his hands resting on the top edge of the armour, hidden from the waist down by the armour, at the correct scale for the vehicle ».

### Miniature 3 — Leclerc face aux Américains → `M3-leclerc.png`

**Joindre :** P3bis (fiche de Leclerc) et P7 (fiche d'Eisenhower)

```
Crée une image : Using the attached character images as the exact reference for the faces and uniforms. YouTube thumbnail, August 1944, inside a headquarters tent at night lit by a lantern: extreme close-up of General Philippe Leclerc, a tall lean French general with a thin moustache and a kepi with stars, in a khaki uniform, jaw set, eyes hard, defiant, ready to disobey. His face fills the left half of the frame, three-quarter view, strongly lit by the warm lantern light. Behind him on the right, out of focus and in shadow, General Dwight D. Eisenhower, an American general in an olive drab uniform, arms crossed, disapproving, standing in front of a large map of northern France with Paris circled in red. The upper right part of the image is dark tent canvas, empty, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, palette: khaki, olive drab, sepia and warm lantern orange, with the red circle on the map as the only bright accent, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. Full-bleed image, no border, no frame. 16:9.
```

### Conseils

- Regardez chaque image **en tout petit** (comme sur un téléphone) : le visage doit rester lisible.
- Si le visage n'occupe pas assez de place, demandez : « Same image, but closer: the face must fill half of the frame ».
- Si le côté réservé au texte est trop chargé : « Same image, but the empty area must be darker and plain ».

## Flow (Veo) — 6 clips

Dans Flow, choisissez **« Frames to video »**, mettez l'image indiquée comme image de départ, puis collez le prompt.

### V1 → `V1-piper.mp4` (image de départ : D1)

```
The small plane flies slowly over the rooftops from left to right, smoke columns drift gently, the camera follows smoothly, keep the exact flat-color comic illustration style and outlines, no new text, no camera shake.
```

### V2 → `V2-message.mp4` (image de départ : D3)

```
Slow gentle push-in toward the courtyard. The small weighted bag with its white streamer falls straight down from the sky and lands softly on the cobblestones in the middle of the courtyard. The policemen stay in place behind the sandbags and only turn their heads to follow it; one of them slowly stands up. Calm, subtle, realistic movements: no running, no jumping, nobody catches the bag. Keep the exact flat-color comic illustration style, outlines, faces and colors of the image, no new characters, no text.
```

### V3 → `V3-barricade.mp4` (image de départ : D11)

```
Very slow push-in toward the barricade. The tricolor flag waves gently in the wind. The insurgents behind the barricade breathe and shift slightly, one raises his binoculars, another checks his rifle. Only a few thin wisps of grey smoke drift high in the background above the rooftops; the street and the barricade stay perfectly clear. No smoke in the foreground, no explosions. Keep the exact flat-color comic illustration style, outlines and colors of the image, no new characters, no text.
```

### V4 → `V4-colonne-nuit.mp4` (image de départ : D27)

```
The tank and the half-tracks drive slowly toward the camera along the cobbled street, Parisians lean out of the windows and wave. The headlights stay small, dim warm glows: no light beams, no fog, no glare, the night stays dark blue. Keep the exact flat-color comic illustration style and outlines of the image, no text.
```

### V5 → `V5-cloches.mp4` (image de départ : D29)

```
The huge bell swings slowly back and forth, the ropes and beams vibrate, dust falls, lights come on one by one over the dark city outside, keep the exact flat-color comic illustration style and outlines, no text.
```

### V6 → `V6-foule.mp4` (image de départ : D30)

```
The flower-covered tanks roll slowly forward through the cheering crowd, flags wave, people throw flowers, keep the exact flat-color comic illustration style and outlines, no text.
```

### V6 bis → `V6bis-foule.mp4` (image de départ : D30)

Le premier essai était trop « unanime » : toute la foule levait les bras et lançait drapeaux et fleurs au même instant. Ce prompt demande des réactions variées et décalées.

```
The flower-covered tanks roll slowly forward through the crowd. Every person reacts differently and at a different moment, never in sync: some wave small French flags from side to side, some clap, a woman hugs a soldier, a child is lifted onto a man's shoulders, an old man stands still and wipes his eyes, people at the windows wave handkerchiefs. Only a few flowers are tossed one at a time toward the tanks; the flags stay in people's hands, nothing is thrown in the air all at once. Natural, joyful, varied movements, a steady slow pace from start to end. Keep the exact flat-color comic illustration style, outlines and colors of the image, no new characters, no text.
```

## M'envoyer les fichiers

Envoie-les au fur et à mesure, par lots, sans attendre d'avoir tout. Je commence le détourage et le montage dès les premiers. Et la voix off, quand elle est enregistrée : c'est elle qui cale tout le montage.
