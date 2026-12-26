# Libération de Paris : prompts des trois miniatures

Trois miniatures pour tester trois titres (YouTube « Tester et comparer »). Elles suivent les codes relevés par vidIQ : **un visage en gros plan**, un fond qui raconte l'histoire, **2 à 4 mots** de texte, des tons sépia avec le rouge comme seul accent fort, et aucun symbole nazi.

**Le texte n'est pas dans l'image** : je l'ajoute ensuite dans Remotion (titre doré et bandeau rouge, comme pour Bir Hakeim). Chaque prompt laisse donc un côté sombre et vide pour le texte. La seule inscription demandée à Gemini est le nom peint sur le half-track (miniature 2).

| Miniature | Titre testé | Texte ajouté au montage |
|---|---|---|
| 1 | Dronne : le capitaine entré le premier dans Paris | **21 H 20** / HÔTEL DE VILLE |
| 2 | Les premiers libérateurs de Paris parlaient espagnol : l'histoire de la Nueve | **LA NUEVE** / 146 ESPAGNOLS |
| 3 | (titre sur Leclerc et les Américains) | **DÉSOBÉIR** / AUX AMÉRICAINS |

## Miniature 1 — Dronne à l'Hôtel de Ville → `M1-dronne.png`

**Joindre :** P1 (fiche de Dronne)

```
Crée une image : Using the attached character image as the exact reference for the face and uniform. YouTube thumbnail, extreme close-up portrait of Captain Raymond Dronne of the Free French armoured division, the night of 24 August 1944: about thirty-six, a thick full dark beard, bushy eyebrows, an olive drab M1 steel helmet, olive drab field jacket. Head and shoulders fill the right half of the frame, three-quarter view, he looks straight at the viewer, determined and moved, his face lit from the side by warm orange light from street lamps and torches. Behind him, slightly blurred, the Hôtel de Ville of Paris at night, a half-track with its headlights on and a cheering crowd in silhouette. The left third of the image is a dark, calm night sky and shadow, empty, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, night palette: deep slate blue and charcoal with warm orange and sepia accents, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. Full-bleed image, no border, no frame. 16:9.
```

## Miniature 2 — Un soldat espagnol de la Nueve → `M2-nueve.png`

**Joindre :** P11 (visages de la Nueve) et D24 (le half-track « Guadalajara »)

```
Crée une image : Using the attached images as the exact reference for the faces, uniforms, the half-track and the drawing style. YouTube thumbnail, August 1944 in Paris: close-up of a young Spanish Republican soldier of the Free French armoured division, with a moustache and an olive drab M1 steel helmet, proud and moved, eyes shining, standing on an olive drab half-track. His head and shoulders fill the left half of the frame, three-quarter view, looking toward the viewer. On the side of the half-track, the name "GUADALAJARA" is hand-painted in large white capital letters, clearly readable, next to a small white Cross of Lorraine. A small ribbon in red, yellow and purple is pinned on his jacket. In the background, slightly blurred, Parisian buildings and a happy crowd waving French tricolour flags. The upper right part of the image is calm sky and facades, with no detail, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, light coming from the upper left, muted palette (olive drab, sepia, warm parchment, slate blue) with the red of the flags as the only bright accent, semi-realistic proportions, no gradients, no texture noise.
No other text than GUADALAJARA, no other symbol than the Cross of Lorraine, no watermark. Full-bleed image, no border, no frame. 16:9.
```

Si Gemini écrit mal le nom, demandez : « Same image, but the painted name must read exactly GUADALAJARA ».

## M2 bis — Le soldat bien installé dans le half-track → `M2bis-nueve.png`

Le premier essai donne un soldat qui « flotte » derrière la tôle. Ici, la scène est vue de plus loin et plus bas : le soldat est **debout dans la caisse ouverte** du half-track, les mains posées sur le blindage, et le véhicule est montré en entier de trois quarts avant.

**Joindre :** P11 (visages de la Nueve) et D24 (le half-track « Guadalajara »)

```
Crée une image : Using the attached images as the exact reference for the faces, uniforms, the half-track and the drawing style. YouTube thumbnail, 25 August 1944 in a Paris street: an olive drab M3 half-track of the Free French armoured division, seen from a low angle in three-quarter front view, drives slowly toward the viewer and fills the lower left two thirds of the frame. A young Spanish Republican soldier with a moustache and an olive drab M1 steel helmet stands INSIDE the open-top rear compartment of the half-track: the armoured side of the vehicle hides him from the waist down, both his hands rest on the top edge of the armour, his head and shoulders rise clearly above it, at the correct scale for the vehicle. He looks toward the viewer, proud and moved. On the side armour, the name "GUADALAJARA" is hand-painted in large white capital letters, clearly readable, next to a small white Cross of Lorraine. A small ribbon in red, yellow and purple is pinned on his jacket. Around the vehicle, a happy Parisian crowd waves French tricolour flags. The upper right part of the image is calm pale sky above the rooftops, with no detail, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, light coming from the upper left, muted palette (olive drab, sepia, warm parchment, slate blue) with the red of the flags as the only bright accent, semi-realistic proportions, no gradients, no texture noise.
No other text than GUADALAJARA, no other symbol than the Cross of Lorraine, no watermark. Full-bleed image, no border, no frame. 16:9.
```

Vous pouvez aussi joindre votre M2 actuelle et demander : « Same scene, but the soldier must stand inside the open-top rear compartment of the half-track, his hands resting on the top edge of the armour, hidden from the waist down by the armour, at the correct scale for the vehicle ».

## Miniature 3 — Leclerc face aux Américains → `M3-leclerc.png`

**Joindre :** P3bis (fiche de Leclerc) et P7 (fiche d'Eisenhower)

```
Crée une image : Using the attached character images as the exact reference for the faces and uniforms. YouTube thumbnail, August 1944, inside a headquarters tent at night lit by a lantern: extreme close-up of General Philippe Leclerc, a tall lean French general with a thin moustache and a kepi with stars, in a khaki uniform, jaw set, eyes hard, defiant, ready to disobey. His face fills the left half of the frame, three-quarter view, strongly lit by the warm lantern light. Behind him on the right, out of focus and in shadow, General Dwight D. Eisenhower, an American general in an olive drab uniform, arms crossed, disapproving, standing in front of a large map of northern France with Paris circled in red. The upper right part of the image is dark tent canvas, empty, to leave room for a title.
STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, strong contrast for a small screen, palette: khaki, olive drab, sepia and warm lantern orange, with the red circle on the map as the only bright accent, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.
No text, no letters, no insignia, no political symbols, no watermark. Full-bleed image, no border, no frame. 16:9.
```

## Conseils

- Regardez chaque image **en tout petit** (comme sur un téléphone) : le visage doit rester lisible.
- Si le visage n'occupe pas assez de place, demandez : « Same image, but closer: the face must fill half of the frame ».
- Si le côté réservé au texte est trop chargé : « Same image, but the empty area must be darker and plain ».
