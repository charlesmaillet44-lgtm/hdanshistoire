---
name: viral-youtube-thumbnails
description: Make viral, clickable YouTube thumbnails with AI image models: turn a video title into hook concepts, 6-variant concept sheets, final 16:9 frames of YOU (from a selfie), and title text that pops.
---

# Viral YouTube Thumbnails with AI

A complete workflow for creator thumbnails that get clicked: real-looking photos of the creator (built from their own selfie), one big idea per frame, a camera angle that hooks, and 2–4 words of text added at the end.

Works with any image model that takes reference images. Tested on Seedream 5.5 in Higgsfield (2K, reference images = character sheet + selfie). If an image-generation tool is connected, run the generations; if not, hand the user the finished prompts to paste.

---

## 0. What to ask the user first (one message, then start)

1. The video title (or what the video is about).
2. A clear selfie (face straight on, good daylight) — and, if they have one, a character sheet (front portrait + full body + side profile on white).
3. Optional: 1–3 of their best-performing thumbnails and any reference thumbnails they like.
4. Optional: background preference (default: light and fresh — white, sky blue, pastel; avoid dark and muddy).

If they have no character sheet, build prompts from the selfie alone; for best consistency suggest making one first (front portrait, full body, side profile on plain white).

---

## 1. The rules that make a thumbnail work

1. **One idea, one trick.** Turn the title into ONE physical, visual trick: a giant object, an impossible scale, something flying at the lens, stepping out of a screen. If you need a sentence to explain it, it's too complex.
2. **The creator is in the frame, real and recognisable.** Fully illustrated thumbnails without the creator underperform. Face large, sharp, eyes into the lens.
3. **Calm, confident expression.** Lips closed, soft knowing half-smile, relaxed brows, smooth forehead. Big emotions (screaming, shock, open mouth) break the face likeness and look like AI slop. Give loud emotions to the props, crowd or companion instead.
4. **The camera is inside the scene.** Very low (worm's-eye), straight down (top-down), or an object right at the lens. Avoid the flat, eye-level, far-away shot — that's what models default to when you don't specify.
5. **Leave clean space for the title** — about 35–45% of the frame, plain background only. Text is added later in Figma/Canva, never generated.
6. **Light, fresh, high-contrast colour.** One or two accent colours on a clean background. Saturated single-colour backdrops (deep red, cobalt) work for poster-style frames.
7. **Reads at phone size.** Shrink it to a 160px-wide preview: the idea, the face and the big number/object must still read.

---

## 2. Hook archetypes (the idea library)

Pick 10 different ones for the first round. Each becomes one concept sheet.

| # | Archetype | What it looks like | Best for |
|---|---|---|---|
| 1 | **Exit from the interface** | Creator climbs out of a giant video player / app window / phone screen, sneaker toward the lens | Tools, software, social media |
| 2 | **Hand / object to lens** | Phone, award, coin, button pushed right at the camera, huge and slightly soft; face sharp behind | Any — adds energy |
| 3 | **Social proof number** | A big number on a physical object: split-flap counter, phone screen, foil balloons, billboard | Growth, results, "how I got X" |
| 4 | **Scale play** | Giant creator over a tiny world, or tiny creator beside a giant object | "I built…", growth, big achievements |
| 5 | **The award** | Holding / hugging / leaning on a giant silver or gold creator award | Milestones |
| 6 | **Giant button / logo** | Sitting on, leaning on, pressing a giant glossy platform button | Platform-specific videos |
| 7 | **Growth arrow / graph** | Riding, climbing, sitting on a giant glossy arrow; a rising graph on a monitor | Growth, money, stats |
| 8 | **Money / reward rain** | Banknotes, confetti, notification bubbles raining around a calm creator | Income, success, results |
| 9 | **Real-world fame** | Their face on a city billboard, red carpet flashes, a stage with a crowd | Big milestones, "what changed" |
| 10 | **Behind the scenes** | Camera on a tripod in the foreground, flip screen shows the creator, real creator soft behind | Process, filmmaking, "how I make" |
| 11 | **Eyes over the frame** | Only eyes and glasses peeking over an object at the bottom edge | Intrigue, minimal |
| 12 | **Mixed media** | Real creator + a hand-drawn / cartoon character in the same frame | Animation, AI art |
| 13 | **Time pressure** | Calendar pages flying at the lens, a stopwatch, "3 months" made physical | "In X days" videos |
| 14 | **Summit / finish line** | Planting a flag with the platform symbol on a mountain peak | Achievement, journey |

Also vary the **outfit per concept** — a sharp suit, a preppy sweater-and-tie, a bold-colour power suit, a trench coat, a tuxedo. A distinctive outfit makes the concept more clickable and more memorable. Mid-tone, elegant outfits (dove grey, cream, camel, powder blue, navy preppy) usually beat both dull dark and neon-loud ones.

---

## 3. The workflow

### Step 1 — Concept sheets: 10 ideas × 6 variations
One generation = one 21:9 contact sheet of SIX thumbnails in a 3×2 grid (each panel a full 16:9 thumbnail). Settings: 21:9, 2K, 1 image per generation. Run all 10 at once.

Within a sheet, vary the six panels by camera angle (low / top-down / object-at-lens / close portrait / wide), pose and background colour — same idea, same outfit.

After generating, label the panels `sheet.panel` (1–3 top row, 4–6 bottom row, left to right — e.g. 103.4) so the user can pick by number.

### Step 2 — Finals: the picked panels as full 16:9 frames
For each picked panel, write a NEW full prompt (16:9, 2K) and generate 2 versions. **Do not feed the sheet panel back as a reference** — it drags the old angle and flaws with it. Only the face references go in.

Apply the user's notes inside the new prompt ("closer", "more perspective", "less empty", "brighter outfit", "add the logo").

### Step 3 — Iterate the winners: 4 variations each
For each approved frame, 4 new variations changing one axis at a time: perspective (hand-to-lens / high / low / diagonal), outfit, pose, or where the brand element sits.

### Step 4 — Text overlay (see section 6)

### Step 5 — Test
Upload 2–3 versions to YouTube's Test & Compare. Make them differ on ONE axis (close-up vs wide concept, white vs coloured background, or different text).

---

## 4. Prompt templates

Replace everything in [brackets]. `<<<image_1>>>` = character sheet, `<<<image_2>>>` = selfie (use your tool's reference syntax).

### 4.1 The identity block (paste into every prompt)

Describe the creator's real features precisely — this is what keeps the face from drifting into a generic model face. Fill it in from the selfie:

```
[NAME] — HER/HIS FACE ONLY FROM THE REFERENCES: exactly the real person in <<<image_2>>> (the selfie) and the close-up of <<<image_1>>>: [face shape, e.g. a soft, slightly wide short oval face with full cheeks, a soft rounded jaw with no V-line and a short rounded chin], [brows], [eye shape, colour, spacing, eyelid crease], [nose bridge and tip], [lips], [freckles, moles, marks and where they are]; [hair: length, colour, texture, bangs]; [glasses if any]; a [age]-year-old [ethnicity] [woman/man], [height], [build], real adult proportions — never westernized, slimmed or beautified. From <<<image_1>>> take ONLY the face, hair and glasses — not its outfit: the outfit is described below. From <<<image_2>>> take only the face.
EXPRESSION: calm and confident — lips closed, a soft knowing half-smile, relaxed brows, smooth forehead, eyes into the lens; never shocked, never laughing, no open mouth.
```

### 4.2 Concept sheet (21:9, 3×2)

```
A 21:9 contact sheet of SIX separate photographs in a 3×2 grid with thin white gutters — the panels fill the sheet edge to edge, each a complete 16:9 thumbnail photo for a video about [TOPIC IN PLAIN WORDS]. No heading, title or caption on the sheet.

THE IDEA: [CONCEPT NAME] — [one sentence: the physical trick and the hero object, with material, colour and scale].
OUTFIT IN THIS SHEET: [specific outfit, colours, fabrics, shoes]; [glasses].

PANEL 1 (top left): [background]: [camera angle], [pose/action], [where the object is], [where she looks].
PANEL 2 (top centre): ...
PANEL 3 (top right): ...
PANEL 4 (bottom left): ...
PANEL 5 (bottom centre): ...
PANEL 6 (bottom right): ...

[IDENTITY BLOCK]
NO AI SLOP: one [name] per panel, never duplicated; the face large and clear; simple scenes, one idea per panel; natural hands with exactly five fingers; real physics and contact shadows.
TEXT: no lettering anywhere [or: the only lettering allowed is "100K" on the screen, crisp and correctly spelled]; no other words, no logos, no watermarks.
SPACE: each panel keeps a calm empty area of plain background for a title added later.
REALISM: real, unretouched photographs — skin pores, freckles, natural asymmetry, real reflections in the glasses, real fabric texture; bright soft studio light, crisp glints; Kodak Portra colour, fine grain. Not CGI, not HDR.
```

### 4.3 Final frame (16:9)

```
ONE single 16:9 YouTube thumbnail photograph for a video about [TOPIC].

THE SHOT — [ANGLE NAME]: [background]. [Camera: height, lens 20–35mm, angle, what is right at the lens]. [Where the creator is: left/right third, framing (chest-up / knees-up / shins-up)], [pose and action], [gaze]. [The hero object: what, material, colour, size, angle toward camera].
OUTFIT: [specific]; [glasses].
COMPOSITION: the [left/right 40% / upper left] is EMPTY plain [colour] background — absolutely nothing there: no title, no letters, no numbers, no boxes.

[IDENTITY BLOCK]
HANDS: natural hands with exactly five fingers each, fingers close together, real knuckles and nails, realistic size.
NO TEXT ANYWHERE: no letters, words, numbers, logos or watermarks [except: …].
REALISM: one real, unretouched photograph — skin pores, freckles, natural asymmetry, real reflections in the glasses, real fabric, real materials with highlights; soft studio key light, real contact shadows; Kodak Portra colour, very fine grain; the face sharp and clear, never stretched. Not CGI, not HDR. No duplicated person, no extra fingers.
```

---

## 5. Camera & perspective recipes (copy these phrases)

- **Hand to lens:** "wide 24mm lens close to her; she pushes the [object] forward with both hands toward the camera, so it is huge in the lower foreground, slightly soft at its nearest edge, tilted toward the lens; her face sharp just behind it; forearms foreshortened naturally."
- **High angle:** "the camera above her looking down at a steep angle (24–28mm); she looks up into the lens, chin raised; her body recedes below in perspective."
- **Low / worm's-eye:** "the camera low near the floor looking up (20–24mm), heroic perspective; she looks down into the lens; the object towers / looms in the foreground."
- **Receding object:** "the camera at table height near the left end of the [counter]; it recedes diagonally in strong perspective — the first character huge and close, the last smaller toward her."
- **Diagonal:** "slightly tilted Dutch angle, 28mm close; the object big in the lower-left corner, her face beside and behind it."
- **Things flying at the lens:** "[confetti / banknotes / pages / bubbles] fly through the air toward the lens, a few big soft pieces in the foreground."

Always keep the face 0.6–1.5 m from a wide lens and add "face natural, not distorted" — wide lenses close to the face stretch it.

---

## 6. Title text

**Rules**
- 2–4 words, huge. The thumbnail text does NOT repeat the video title — it adds to it.
- If the image already shows the number ("100K" on a counter), the text adds the *how fast* or *how*: "IN 90 DAYS", "HOW I GOT", "0 →".
- Never cover the face or the hero object; put text in the empty zone you planned.

**Formulas that hook**
- Before → after: **0 → 100K**
- Speed: **100K IN 90 DAYS** ("90 days" hits harder than "3 months")
- Statement: **IT WASN'T LUCK**
- Half-sentence that completes with the image: **HOW I GOT** + [▶ 100K on the counter]
- Punchy split: **3 MONTHS. 100K.**

**Matching video titles** (pair them; don't duplicate the thumbnail text): "How I Got 100K Subscribers in 3 Months", "0 to 100K Subscribers in 90 Days: Exactly What I Did", "What Nobody Tells You About Getting 100K Subscribers".

**Fonts**
- Tall condensed impact: Anton, Bebas Neue.
- Clean bold grotesk (matches split-flap / signage numbers): Helvetica Neue Bold, Inter Bold/ExtraBold, Roboto Bold.
- Match the text font to the type already in the image (e.g. the counter digits) so the frame feels like one design.

**3D text in Figma**
1. Select text → Effects → add 6–8 Drop shadows, Blur 0, Spread 0, offsets X/Y = 1,1 / 2,2 / 3,3 … 8,8, all one colour (brand red #FF0000 or dark #2B2B2B).
2. Add one final soft shadow: X 10, Y 14, Blur 20, black 25%.
3. Variants: black face + red depth (sign look); white face + black stroke 4–6px + black depth.

**Perspective text** (to sit along an object that recedes)
- No plugin: split into words and scale them down left→right (100% / 94% / 88%), align on a line parallel to the object, rotate −1…−4°.
- Precise: flatten (Cmd+E), use a perspective/skew plugin, or export PNG → Photopea/Photoshop → Cmd+T → Perspective/Distort → back into Figma. Add the 3D shadows AFTER the perspective.

**Neon button/text effect in Figma:** solid fill + Inner shadow (white, low opacity) + 2–3 Drop shadows in the same hue with growing blur (8 / 24 / 60) and 0 offset (layer blur on a duplicate behind for extra glow).

---

## 7. Known model gotchas (and the fix)

| Problem | Fix |
|---|---|
| Model writes its own title / garbage text into the empty area | Describe the space as "EMPTY plain backdrop — absolutely nothing there: no title, no letters, no numbers"; add "NO TEXT ANYWHERE IN THE IMAGE". If it still happens, drop the words "YouTube thumbnail" and "subscribers" from the first line and regenerate. |
| The words "TITLE SPACE" turn into blank white boxes | Never write "title space"; write "clean empty sky / plain background area". |
| "Rejected due to copyright" | Remove brand/character names, real-device look-alikes, famous-character descriptions. Say "a plain black unbranded smartphone", "a generic video player window, no logo". Retry with generic wording. |
| The face drifts / looks westernized or doll-like | Use the detailed identity block; add "never westernized, slimmed or beautified"; keep the face large and away from the wide-lens edge. |
| Open mouth / forehead wrinkles | "lips closed, relaxed brows, smooth forehead"; never ask for raised eyebrows. |
| Broken / extra fingers | HANDS block: "exactly five fingers, fingers close together, real knuckles and nails", simple relaxed poses. Prefer crossed arms, hands in pockets, both hands on an object. |
| Two copies of the person | "one [name] per panel, never duplicated"; images on screens/billboards count as photos of her, say so. |
| Flat, boring frontal shot | Name a concrete camera position and an object at the lens (section 5). |
| Reused old frame keeps the old angle | Regenerate from scratch with only the face references. |
| Prop too small / too dull | Give a size against her body ("as tall as her chest", "fills the right half of the frame") and a material ("glossy lacquer", "polished silver"). |
| Brand logos on outfit (from a style reference) | Describe the outfit in words and add "no logos on any clothing". |

---

## 8. Final checklist

- [ ] One idea, readable in one second at phone size.
- [ ] Creator recognisable: face matches the selfie, marks/moles where they belong, eyes into the lens, calm expression.
- [ ] Hands: two hands, five fingers each.
- [ ] Strong camera angle with depth: something near the lens, the creator in the middle, the background behind.
- [ ] Empty zone for the text is genuinely empty (no hair, props, shadows, random letters).
- [ ] Light, clean background with 1–2 accent colours; outfit distinct but not fighting the hero object.
- [ ] Text: 2–4 words, adds to the title, doesn't cover the face.
- [ ] 2–3 versions that differ on one axis, ready for Test & Compare.

## 9. Don'ts

- No celebrities, franchise characters or copies of other creators' faces — invent your own props and companions.
- No fully illustrated thumbnail without the creator.
- No generated title text — add it in the editor.
- No dark, muddy backgrounds without a reason.
- No more than 2–3 meaningful objects in one frame.

---

## 10. Adaptation Hdanshistoire (à appliquer en priorité sur ce qui précède)

La chaîne n'est pas incarnée et son style est la BD « ligne claire », pas la photo. Pour cette chaîne :

- **Le héros de la vidéo remplace le créateur** : grand, net, expression calme et déterminée. Pas de selfie, pas de photoréalisme.
- **Prompts Gemini** : commencer par « Crée une image : », en anglais, **sans pièce jointe** (Gemini les refuse), personnages réels décrits sans leur nom, bloc de style commun de `bir-hakeim/KIT-images.md` + une ligne « THUMBNAIL READABILITY » (formes simples, traits épais, fort contraste) + « NO TEXT ANYWHERE IN THE IMAGE ».
- **Ni violence ni symbole nazi** à l'image. Préférer la tension (encerclement, regard, poussière à l'horizon) à l'action.
- **Texte posé dans Remotion**, jamais généré : composant `MiniatureTexte` dans `src/bir-hakeim/MiniaturesTest.tsx` (Cinzel noir ou or, mot clé en blanc sur bandeau `rougeFrance`). Ne pas répéter les mots du titre.
- **Livrer les prompts en .docx et .pdf** (l'utilisateur n'ouvre pas les .md).
- **Contrôle** : planche des variantes + aperçu à 168 px de large ; export JPEG 1280×720.
- Exemple complet : `bir-hakeim/miniatures-prompts.md` (5 concepts) et `rendus/miniatures/` (M1 à M5).
