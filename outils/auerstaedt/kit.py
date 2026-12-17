import sys
OUT = sys.argv[1]

STYLE_JOUR = ('STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, light coming from the upper left, muted and slightly desaturated palette (night blue, off-white, dark madder red, autumn ochre, misty grey-green, warm parchment, touches of old gold), serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.')
STYLE_NUIT = ('STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, night scene: deep night-blue and charcoal palette, warm orange accents only from campfires, lanterns and fire, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.')
STYLE_BRUME = ('STYLE: Franco-Belgian "ligne claire" comic illustration, clean uniform black ink outlines, flat colors, one single hard-edged cel-shadow tone per color, dawn fog scene: pale grey-green, off-white and muted blue palette, distant shapes fading into flat layers of mist, serious and dignified mood, semi-realistic proportions, no gradients, no texture noise.')
FIN_PERSO = 'Plain flat light grey background, no scenery, no text, no labels, no numbers, no eagle, no watermark. 16:9.'
FIN_DECOR = 'No text, no letters, no eagles anywhere, flags plain without any emblem, no watermark. 16:9, wide cinematic framing.'

# Descriptions repeated word for word, so the faces stay the same without attachments.
DAVOUT = ("a French marshal of 1806, about thirty-six years old: almost completely bald head with a thin fringe of short dark hair at the sides, round firm face, clean-shaven, thin tight lips, small round steel-rimmed spectacles, cold and severe gaze. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery on the collar, cuffs and front, a white sash at the waist, white breeches, tall black riding boots, and a black bicorne hat worn sideways with a white feather trim")
NAPOLEON = ("a French emperor of 1806, about thirty-seven: short and stocky, clean-shaven, short dark brown hair combed forward, pale face, intense grey eyes. He wears a plain grey greatcoat open over a green colonel's uniform with a red collar, white breeches, black boots, and a small plain black bicorne hat worn sideways")
BERNADOTTE = ("a French marshal of 1806, about forty-three: tall and slim, thick curly black hair, long sideburns, very prominent hooked nose, dark proud eyes, olive complexion. He wears a dark night-blue marshal's coat with heavy gold oak-leaf embroidery, a white sash, white breeches, tall black boots, and a black bicorne with a white feather trim")
BLUCHER = ("a Prussian cavalry general of 1806, about sixty-four: weathered tanned face, big bushy white moustache, short white hair, fierce bright eyes. He wears a dark blue Prussian general's coat with a red collar and silver embroidery, white breeches, tall black boots, a black bicorne with a white plume, and a curved cavalry sabre at his side")
INF_FR = ("French line infantry of 1806: dark blue coatee with broad white lapels, red collar and cuffs, white waistcoat and breeches, tall black gaiters, black bicorne hat worn sideways with a red-white-blue cockade, white crossbelts, musket with bayonet, grey greatcoat rolled on top of the backpack")
INF_PR = ("Prussian line infantry of 1806: dark Prussian-blue coat in the older 18th-century cut with long tails and orange-red lapels, white breeches, black gaiters, small black bicorne, white crossbelts, powdered hair tied in a short pigtail")
CAV_PR = ("Prussian cavalry of 1806: cuirassiers in off-white coats with steel breastplates and large black bicornes, and dragoons in pale blue coats")

def bloc(code, titre, fichier, prompt, style, fin, note=None):
    s = f"### {code} — {titre} → `{fichier}`\n\n"
    if note:
        s += f"**{note}**\n\n"
    s += "```\nCrée une image : " + prompt + "\n" + style + "\n" + fin + "\n```\n\n"
    return s

P = []
P.append(bloc("P1", "Davout — fiche personnage", "P1-davout-fiche.png",
  f"Character model sheet of {DAVOUT}. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, arms slightly away from the body.",
  STYLE_JOUR, FIN_PERSO))
P.append(bloc("P2", "Davout — 4 expressions", "P2-davout-expressions.png",
  f"Same character as in the previous image: {DAVOUT}. Keep exactly the same face, spectacles, uniform, colors and drawing style. Create an expression sheet: a 2x2 grid of 4 head-and-shoulders portraits in three-quarter view facing right, all the same size and the exact same head position: 1 cold and focused, eyes narrowed behind the spectacles; 2 shouting an order to his men, mouth open, fierce; 3 bareheaded, hat lost, a few strands of hair out of place, jaw set, determined; 4 grave, quietly satisfied, the hint of a smile. Keep the head angle identical in all 4 so they can be swapped in animation.",
  STYLE_JOUR, FIN_PERSO, "Dans la même conversation que P1, juste après."))
P.append(bloc("P3", "Napoléon — fiche personnage", "P3-napoleon-fiche.png",
  f"Character model sheet of {NAPOLEON}. Show the SAME character three times side by side: front view, three-quarter view, side profile, full body, neutral standing pose, hands clasped behind the back in the side view.",
  STYLE_JOUR, FIN_PERSO))
P.append(bloc("P4", "Napoléon — 2 expressions", "P4-napoleon-expressions.png",
  f"Same character as in the previous image: {NAPOLEON}. Keep exactly the same face, uniform, colors and drawing style. Create an expression sheet: 2 head-and-shoulders portraits side by side in three-quarter view facing left, same size and exact same head position: 1 confident and pleased, slight smile; 2 incredulous and dismissive, one eyebrow raised, mouth slightly open as if saying a curt remark. Keep the head angle identical so they can be swapped in animation.",
  STYLE_JOUR, FIN_PERSO, "Dans la même conversation que P3, juste après."))
P.append(bloc("P5", "Bernadotte — fiche et 2 expressions", "P5-bernadotte.png",
  f"Character sheet of {BERNADOTTE}. On the left, the character full body in three-quarter view, standing proudly. On the right, 2 head-and-shoulders portraits of the same man in three-quarter view facing right, same size and exact same head position: 1 haughty, chin raised, refusing; 2 calculating, sidelong glance.",
  STYLE_JOUR, FIN_PERSO))
P.append(bloc("P6", "Blücher — fiche et 2 expressions", "P6-blucher.png",
  f"Character sheet of {BLUCHER}. On the left, the character full body in three-quarter view, sabre drawn and raised. On the right, 2 head-and-shoulders portraits of the same man in three-quarter view facing left, same size and exact same head position: 1 shouting a charge, mouth wide open; 2 furious and humiliated, hat gone, white hair dishevelled. No eagle on the uniform.",
  STYLE_JOUR, FIN_PERSO))
P.append(bloc("P7", "Le duc de Brunswick et le roi de Prusse", "P7-brunswick-roi.png",
  "Two head-and-shoulders portraits side by side, same size, three-quarter view facing left, of Prussian commanders in 1806: 1 an old field marshal about seventy, white powdered hair tied in a short queue, thin aristocratic wrinkled face, proud and tired, dark blue Prussian general's coat with red facings and a plain silver star-shaped decoration with no emblem inside; 2 a young king about thirty-six, tall and thin, light blond hair, long pale face, short side whiskers, hesitant and worried expression, dark blue Prussian uniform with red collar, plain silver decoration with no emblem. No eagle anywhere.",
  STYLE_JOUR, FIN_PERSO))
P.append(bloc("P8", "Les trois généraux de Davout : Gudin, Friant, Morand", "P8-generaux.png",
  "Three head-and-shoulders portraits side by side, same size, three-quarter view, of French division generals in 1806, all in dark night-blue general's coats with gold oak-leaf embroidery on the collar and black bicornes worn sideways: 1 a man about thirty-eight, dark wavy hair, long sideburns, energetic and resolute; 2 a man about forty-eight, short grey hair, square stern face, veteran's calm; 3 a man about thirty-five, dark hair, long face, thick side whiskers, sharp determined eyes. Each one clearly different from the others.",
  STYLE_JOUR, FIN_PERSO))
P.append(bloc("P9", "Les soldats des deux camps", "P9-soldats.png",
  f"Two soldiers standing side by side, full body, three-quarter view, neutral pose, musket held upright: on the left a soldier of the {INF_FR}; on the right a soldier of the {INF_PR}. Both grave and dignified, clearly different uniforms. No eagle, no emblem.",
  STYLE_JOUR, FIN_PERSO))

D = []
def d(code, titre, fichier, prompt, style=STYLE_JOUR, note=None):
    D.append(bloc(code, titre, fichier, prompt, style, FIN_DECOR, note))

d("D1", "Le soir d'Iéna : l'officier apporte le message (accroche)", "D1-message-nuit.png",
  f"Night after a battle, October 1806, outside the emperor's tent lit by lanterns and a campfire: a young French officer splattered with mud, exhausted, holds out a folded dispatch. In the foreground, seen from behind and in silhouette, {NAPOLEON}, half-turned, not taking the paper. Guards and horses in the background.", STYLE_NUIT)
d("D2", "Davout inspecte ses troupes", "D2-inspection.png",
  f"A parade ground in 1805: perfectly straight ranks of {INF_FR}, every man identical and motionless. In the foreground, {DAVOUT}, inspecting a soldier's musket very closely through his spectacles, severe. Soldiers stare straight ahead, tense.",
  note="Dans la même conversation que P1 et P2, pour garder le même visage.")
d("D3", "Le bâton de maréchal (1804)", "D3-baton-marechal.png",
  "Close-up still life: a French marshal's baton lying on a dark red velvet cushion, a short cylinder of dark blue velvet covered with small embroidered golden bees and stars, with gilded end caps. Soft light from the upper left, dark background. No eagle.")
d("D4", "L'armée de Frédéric le Grand à la parade", "D4-parade-prusse.png",
  f"Berlin, 1806: long perfectly aligned ranks of {INF_PR} on parade in front of a grand baroque palace, officers on horseback, drummers, an atmosphere of pride and old glory. Flags plain dark blue and white with no emblem.")
d("D5", "La Grande Armée fonce vers le nord", "D5-marche-foret.png",
  f"Autumn 1806: a long column of {INF_FR} marching fast on a road through a dense hilly forest of red and golden trees, cannons pulled by horses, dust and fallen leaves, the column disappearing over the hill.")
d("D6", "Les hauteurs d'Iéna : les feux de camp à perte de vue", "D6-feux-de-camp.png",
  f"Night, 13 October 1806: on top of a rocky height, seen from behind in silhouette, {NAPOLEON}, with two officers, looking down into a vast valley filled with thousands of tiny campfires stretching to the horizon. Cold starry sky.", STYLE_NUIT)
d("D7", "La colonne de Davout part pour le grand détour", "D7-colonne-nuit.png",
  f"Night march, 1806: a long column of {INF_FR} on a country road, seen from a low angle, men walking in silence, a few lanterns, mounted officers at the head, the road curving away into dark hills.", STYLE_NUIT)
d("D8", "Le gros de l'armée prussienne en marche vers le nord", "D8-colonne-prussienne.png",
  f"Morning, October 1806: an enormous column of {INF_PR} with cannons, supply wagons and elegant carriages, winding along a valley road to the horizon, mounted officers escorting a group of high-ranking riders in the middle. Plain flags with no emblem.")
d("D9", "Le pont de Kösen dans le brouillard", "D9-pont-kosen.png",
  f"Dawn, 14 October 1806: a narrow old stone bridge over a river at the bottom of a deep wooded valley with steep sides, thick fog everywhere, {INF_FR} crossing the bridge in a column, their shapes fading into the mist, a steep path climbing out of the valley.", STYLE_BRUME)
d("D10", "Des cavaliers surgissent du brouillard", "D10-cavaliers-brume.png",
  f"Thick dawn fog on an open plateau: dark silhouettes of many horsemen appear out of the mist, riding at a trot toward the viewer, only the first riders clearly visible, {CAV_PR}, sabres raised. Mysterious and threatening.", STYLE_BRUME)
d("D11", "Le carré : le mur de baïonnettes", "D11-carre-baionnettes.png",
  f"Close view from inside the corner of an infantry square, 1806: {INF_FR}, the first rank kneeling with bayonets pointed outward and upward, the second and third ranks standing behind with muskets aimed, faces tense and focused, fog and smoke beyond the wall of bayonets.", STYLE_BRUME)
d("D12", "La charge se brise sur les carrés", "D12-charge-carres.png",
  f"Wide high-angle view of a misty plateau, 1806: two compact squares of French infantry bristling with bayonets, white musket smoke along their sides, a small cannon firing from a corner, and waves of {CAV_PR} swerving around the squares on both sides without breaking in, some horses rearing. Dynamic but not gory, no blood, no wounded shown.", STYLE_BRUME)
d("D13", "Le brouillard se lève : l'armée prussienne", "D13-brouillard-leve.png",
  f"The fog lifts over a gently rising open plateau: in the foreground, seen from behind, a thin line of {INF_FR}; facing them, as far as the eye can see, huge columns and lines of {INF_PR} with cannons, stretching across the whole horizon toward distant hills. Last strips of mist in the hollows.", STYLE_BRUME)
d("D14", "Bernadotte s'éloigne", "D14-bernadotte-part.png",
  f"Late morning, October 1806: a long French army column marching away from the viewer on a sunny country road, unhurried, toward green hills. Far behind them on the horizon, columns of grey battle smoke rise into the sky. At the roadside, on horseback, {BERNADOTTE}, glancing back at the smoke, then turning away.")
d("D15", "Hassenhausen en flammes", "D15-village-flammes.png",
  f"A small German farming village on a plateau, 1806, burning: thatched roofs on fire, thick smoke, {INF_FR} defending from behind garden walls and hedges, muskets firing, white powder smoke. Seen from a distance, no blood.")
d("D16", "Davout parcourt la ligne, son chapeau emporté", "D16-davout-chapeau.png",
  f"In the smoke of battle, 1806: {DAVOUT}, walking along the line of his soldiers, his bicorne hat flying off his head, knocked away by a shot, while he keeps walking without looking back, one arm pointing forward. Soldiers turn to look at him. Powder smoke, no blood.", note="Dans la même conversation que P1 et P2, pour garder le même visage.")
d("D17", "Le bicorne troué au sol", "D17-bicorne.png",
  "Close-up: a black marshal's bicorne hat with a white feather trim lying on trampled autumn grass, a small hole pierced through it, powder smoke drifting above. Simple, strong composition.")
d("D18", "L'infanterie prussienne avance comme à la parade", "D18-lignes-prussiennes.png",
  f"Open plateau, 1806: long perfectly straight lines of {INF_PR} advancing in step to the sound of drums, officers in front with swords, then halting in the open and firing a volley, a long wall of white smoke. Plain flags with no emblem. Seen from the side, low angle.")
d("D19", "La division Friant traverse le bois", "D19-friant-bois.png",
  f"A wood on a hillside, autumn 1806: {INF_FR} running uphill between the trees, out of breath, bayonets fixed, an officer on foot waving them forward with his sword, a village with a church tower visible through the trees ahead.")
d("D20", "Le duc de Brunswick est frappé", "D20-brunswick.png",
  "1806, in the smoke near a village: an old Prussian field marshal with white powdered hair falls back from his horse into the arms of two of his officers, one hand covering his eyes, his hat falling. Grenadiers around him turn in shock. Dark blue Prussian coats with red facings. No blood, no visible wound, no eagle.")
d("D21", "Les canons de Morand sur le Sonnenberg", "D21-batterie.png",
  "A French artillery battery of 1806 on top of a small grassy hill: six bronze cannons in a row firing in sequence, gunners in dark blue ramming and loading, white smoke rolling down the slope, the battlefield spread out below with lines of enemy troops in the plain.")
d("D22", "Toute la ligne attaque", "D22-assaut.png",
  f"1806: a long line of {INF_FR} charging forward at the run with bayonets lowered, drummers beating, officers raising their hats on the tips of their swords, plain red-white-blue flags with no emblem and no eagle on the poles. Powder smoke, autumn plateau. Seen from a low angle, heroic.")
d("D23", "La déroute vers Weimar", "D23-deroute.png",
  f"Late afternoon, 1806: a road packed with fleeing {INF_PR} running away in disorder, abandoned cannons and overturned wagons on the roadside, discarded hats and muskets, cavalrymen pushing through the crowd, golden low light and dust. No bodies, no blood.")
d("D24", "Le soir sur les hauteurs d'Eckartsberga", "D24-soir-hauteurs.png",
  f"Evening after the battle, 1806: on a height crowned by an old ruined castle tower, exhausted {INF_FR} sit and lie in the grass, some sharing bread, muskets stacked, a sunset over the plateau with thin columns of smoke in the distance. Quiet, grave relief.")
d("D25", "Le bulletin lu devant les troupes", "D25-bulletin.png",
  f"Morning, 1806: an officer standing on a cart reads aloud from a printed sheet to a large crowd of {INF_FR} gathered in a field, soldiers listening intently, some with bandaged heads. Grey autumn light.")
d("D26", "Le corps de Davout entre le premier dans Berlin", "D26-berlin.png",
  f"25 October 1806: {INF_FR} marching in perfect order through a monumental neoclassical city gate with twelve Doric columns, topped by a bronze statue of a goddess on a four-horse chariot holding a staff topped with a laurel wreath (no eagle, no cross). Townspeople watching from the sidewalks, autumn light.")
d("D27", "Juin 1815 : Davout ministre, seul à Paris", "D27-davout-1815.png",
  f"Paris, June 1815: inside a large ministry office with tall windows, {DAVOUT}, now older, about forty-five, a little heavier, standing alone at a desk covered with maps and letters, looking out of the window toward the north, grave. Late afternoon light. No eagle anywhere.",
  note="Dans la même conversation que P1 et P2, pour garder le même visage.")

V = [
 ("V1", "V1-feux-de-camp.mp4", "D6", "The thousands of campfires in the valley flicker gently, a light wind moves the figures' coats, very slow push-in toward the valley, keep the exact flat-color comic illustration style and outlines, no new text, no camera shake."),
 ("V2", "V2-pont-brouillard.mp4", "D9", "The fog drifts slowly through the valley, the column of soldiers keeps crossing the bridge and climbing the path, very slow lateral camera movement, keep the exact flat-color comic illustration style and outlines, no text."),
 ("V3", "V3-cavaliers-brume.mp4", "D10", "The horsemen emerge from the fog and ride slowly toward the camera, more silhouettes appearing behind them, mist swirling around the horses' legs, keep the exact flat-color comic illustration style and outlines, no camera shake, no text."),
 ("V4", "V4-brouillard-leve.mp4", "D13", "The fog slowly lifts and drifts away, gradually revealing the enemy columns across the whole horizon, the French soldiers in the foreground stay still, very slow push-in, keep the exact flat-color comic illustration style and outlines, no text."),
 ("V5", "V5-batterie.mp4", "D21", "The cannons fire one after another with flashes and recoil, white smoke rolls down the hill, gunners reload, keep the exact flat-color comic illustration style and outlines, no camera shake, no text."),
 ("V6", "V6-assaut.mp4", "D22", "The line of soldiers charges forward toward the camera, drummers beating, flags waving, powder smoke drifting, slow tracking backward, keep the exact flat-color comic illustration style and outlines, no text."),
]

s = """# Auerstaedt — images et clips à générer

**Total : 36 images Gemini + 6 clips Veo.** D'après le script v3 (environ 10 min).

**Je fabrique moi-même dans Remotion** (rien à générer) : toutes les cartes sur parchemin (l'Europe en 1806, la marche vers le nord, le piège d'Iéna et d'Auerstaedt côte à côte, le plateau avec Kösen, Hassenhausen, le Spielberg, Poppel, le Sonnenberg et Eckartsberga, l'arrivée des trois divisions, l'attaque générale, la fuite vers Weimar), le **schéma animé du carré** (vu de dessus, la charge qui se brise en deux), les compteurs (26 000 contre 60 000, « 1 contre 2 », 10 000, 3 000, plus de 100 canons, « 1 sur 4 »), le texte du bulletin sur parchemin, la phrase en or, les cartouches de noms et les dates.

## Règles communes

- Dans Gemini, collez chaque prompt **tel quel** (il commence déjà par « Crée une image : »). Téléchargez en taille originale.
- **Pas de pièce jointe** : Gemini les refuse. Pour garder le même visage, chaque personnage est décrit avec exactement les mêmes mots dans tous les prompts. Les images marquées « Dans la même conversation que P1 » sont à demander **à la suite de P1, sans ouvrir de nouvelle conversation** : Gemini garde ainsi le visage en mémoire.
- Les personnages réels sont décrits sans leur nom : Gemini refuse parfois les noms de personnes réelles.
- **Aucun aigle** : ni l'aigle impérial français (sur les hampes des drapeaux), ni l'aigle noir prussien. C'est demandé dans chaque prompt. Si Gemini en dessine quand même, régénérez ou demandez « même image, sans aucun aigle ».
- **Si Gemini refuse une scène de combat** (D11, D12, D20, D22) : relancez en retirant les mots « charging », « firing » ou « falls », ou scindez en deux plans (les cavaliers seuls, puis le carré seul). Je ferai le lien au montage.
- Si une image est ratée, demandez une correction en une phrase (« même image, mais sans texte ») plutôt que de tout refaire.
- Nommez chaque fichier avec le code indiqué, par exemple `P1-davout-fiche.png`.

## Répartition

| Compte | Contenu | Images |
|---|---|---|
| **Compte 1** | Personnages sur fond gris (à détourer), puis les 3 scènes avec le visage de Davout | P1 à P9, puis D2, D16, D27 dans la conversation de P1 (12 images) |
| **Compte 2** | Décors et scènes | les autres D (24 images) |
| **Flow (Veo)** | Clips animés à partir d'images du compte 2 | V1 à V6 (6 clips) |

Ordre conseillé : P1 puis P2, D2, D16 et D27 dans la même conversation. Ensuite P3 puis P4 dans une autre conversation. Le reste dans l'ordre que vous voulez.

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

"""
s += "\n## Compte 1 — personnages\n\n" + "".join(P)
s += "\n## Compte 1 et 2 — décors et scènes\n\n" + "".join(D)
s += "\n## Flow (Veo) — 6 clips\n\nDans Flow, choisissez **« Frames to video »**, mettez l'image indiquée comme image de départ, puis collez le prompt.\n\n"
for code, f, src, p in V:
    s += f"### {code} → `{f}` (image de départ : {src})\n\n```\n{p}\n```\n\n"
s += """
## M'envoyer les fichiers

Envoyez-les au fur et à mesure, par lots, sans attendre d'avoir tout. Je commence le détourage et les cartes dès les premiers. Et la voix off enregistrée, quand elle est prête : c'est elle qui cale tout le montage.
"""
open(OUT, "w").write(s)
