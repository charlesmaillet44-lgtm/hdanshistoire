# Charte de Hdanshistoire : règles communes à toutes les vidéos

*Version 0.2, proposition à valider. Les points marqués ❓ attendent votre décision.*

**Décisions déjà prises :**
- **Nom de la chaîne :** Hdanshistoire. Pas encore de logo.
- **Voix off :** votre voix sur ElevenLabs.
- **Rythme :** 2 vidéos par semaine. Il faut donc une production en série : une bibliothèque de décors, de cartes et d'éléments réutilisés d'une vidéo à l'autre.
- **Palette et polices :** à décider après le premier test.
- **Test Bir Hakeim validé (4 déc. 2026) :** style « BD ligne claire sérieuse », rythme et palette approuvés.
- **Règle des visages :** un changement d'expression se fait toujours en fondu (environ 0,35 s), jamais en coupe sèche. Les yeux fermés et les clignements se font avec un calque de paupières posé sur l'expression en cours (`outils/paupieres.py`), pour que le visage ne change pas.
- **Planches d'expressions :** 2 à 4 expressions par image (et non 8), pour qu'elles restent nettes une fois agrandies à l'écran.

**Idée directrice : « un tableau d'histoire qui prend vie ».** Chaque plan doit pouvoir être mis en pause et ressembler à une peinture d'histoire. On garde le côté pictural de vos références, mais avec une identité à nous : une palette resserrée « cendre et braise », une lumière de théâtre et une couleur d'or réservée au moment de « la phrase ».

---

## 1. Format

| Règle | Valeur |
|---|---|
| Image | 16:9, 1920×1080 |
| Cadence | 24 images/s (rendu « cinéma », moins d'images à animer qu'en 30) |
| Durée | 11 à 13 min |
| Zone de sécurité | Rien d'important dans les 10 % du bas (barre de lecture YouTube) ni dans les 5 % des bords |
| Écran de fin | Les 20 dernières secondes restent calmes et laissent libre la moitié droite pour les cartes YouTube |

**Structure fixe de chaque épisode :**

| Bloc | Durée | Contenu |
|---|---|---|
| 1. L'accroche | 0:00 à 0:30 | On montre le héros au pire moment et on annonce la phrase sans la dire en entier |
| 2. Le générique | 3 à 5 s | Toujours le même jingle visuel, jamais plus de 5 s |
| 3. Qui était-il ? | jusqu'à ~2:30 | Origines et caractère, ce qui le rend unique |
| 4. La situation désespérée | jusqu'à ~6:00 | Carte, rapport de forces, l'ennemi |
| 5. Le tournant | jusqu'à ~9:00 | L'action, puis **la phrase** en plein écran |
| 6. Les conséquences | jusqu'à ~11:00 | Ce qui a changé et pourquoi on l'a oublié |
| 7. La sortie | dernières 30 s | Une ouverture vers le prochain héros, puis l'écran de fin |

Chaque bloc commence par un **carton de chapitre** : 2 secondes, numéro en chiffres romains et titre court.

---

## 2. Univers visuel

**Style :** peinture numérique semi-réaliste, avec une touche visible (on doit sentir le pinceau, pas la photo). Pas de photoréalisme : ça vieillit mal et les visages tombent dans le malaise.

**Palette de la chaîne,** commune à toutes les vidéos :

| Rôle | Couleur | Code |
|---|---|---|
| Fond, ombres | Charbon de cendre | `#1C1A17` |
| Papier, cartes, textes clairs | Parchemin | `#E8DCC0` |
| Feu, action, danger | Braise | `#C4622D` |
| France (bleu) | Bleu de Prusse désaturé | `#2E4A6B` |
| France (rouge) | Rouge garance sombre | `#8E2A23` |
| **La phrase uniquement** | Or ancien | `#D4A84B` |

**Couleur d'époque :** chaque époque a une dominante de couleur, posée par-dessus toute l'image :

| Époque | Dominante |
|---|---|
| Moyen Âge | Ocre et vert mousse |
| Ancien Régime et Napoléon | Bleu nuit et or |
| 1914-1918 | Boue, gris-vert |
| 1939-1945 | Gris acier et sépia |

**Toujours présents sur toute la vidéo :**
- **Grain** léger.
- **Vignettage** : les coins assombris d'environ 25 %.
- **Particules d'ambiance** : poussière, cendres, neige ou fumée.

C'est la « signature » visuelle de la chaîne.

**Interdit :** couleurs saturées type dessin animé pour enfants, néons, ciel bleu pur, blanc pur `#FFFFFF`, noir pur `#000000`.

---

## 3. Personnages

**Proportions :** réalistes, environ 7 à 7,5 têtes de haut. Les traits sont légèrement accentués : mâchoire, regard, cicatrices.

**Règle de la silhouette :** chaque héros doit être reconnaissable en ombre chinoise, grâce à un **signe distinctif** qu'il garde dans toute la vidéo, par exemple le colback de Lasalle, le képi de Koenig ou la pipe de Jean Bart.

**Hiérarchie des personnages :**

| Type | Traitement |
|---|---|
| **Le héros** | Visage détaillé et éclairé. C'est le seul personnage avec un éclairage de contour doré. |
| Personnages secondaires (alliés, chefs) | Détaillés, mais moins contrastés que le héros |
| Soldats anonymes, foules | Visages dans l'ombre ou de dos, silhouettes simplifiées. Ça coûte moins cher à produire et ça garde l'attention sur le héros. |
| L'ennemi | Jamais caricaturé, jamais ridicule. Il est redoutable : sans lui, la victoire ne vaut rien. Il est éclairé par une lumière froide. |

**Fiche personnage obligatoire pour chaque héros,** créée avant toute animation, pour garantir que son visage reste le même d'une scène à l'autre :
- le visage de face, de 3/4 et de profil ;
- 4 expressions : calme, détermination, colère ou cri, épuisement ;
- son uniforme ou costume exact, vérifié historiquement ;
- son signe distinctif.

**Cadrage :** le visage est de 3/4 de préférence, avec le regard tourné vers l'intérieur de l'image. Le héros regarde vers la droite quand il avance ou attaque, vers la gauche quand il recule ou doute.

**Bouches :** pas de synchronisation labiale. La voix off est un narrateur et les personnages ne « parlent » pas, sauf au moment de la phrase, où on montre un gros plan sur le visage avec la bouche partiellement cachée (ombre, fumée, angle).

**Violence :** suggérée, jamais montrée. Pas de sang visible, pas de blessures détaillées, pour rester monétisable. On montre la fumée, les impacts, les visages, les conséquences.

---

## 4. Lumière et ombres

1. **Une seule source de lumière principale par scène.** Par défaut, elle vient du **haut à gauche**, à environ 45°, et elle reste cohérente pendant toute la scène.
2. **Lumière chaude, ombres froides.** Les ombres ne sont jamais noires ni grises neutres : elles tirent vers le bleu-charbon (`#1C1A17` teinté bleu), avec une opacité de 35 à 55 %.
3. **Éclairage de contour** : un liseré lumineux sur le bord du héros, côté opposé à la lumière, pour le détacher du fond. Il est doré pour le héros et froid pour l'ennemi.
4. **Ombres au sol** : une ombre portée douce et une tache sombre sous les pieds pour que les personnages « tiennent » au sol et ne flottent pas.
5. **Lumière selon l'émotion :**
   - Espoir et victoire : lumière dorée rasante (aube ou crépuscule).
   - Danger et désespoir : lumière froide et basse, beaucoup d'ombre.
   - **Moment de la phrase** : le fond s'assombrit d'environ 60 % et seul le héros reste éclairé, comme sous un projecteur de théâtre.

---

## 5. Textes à l'écran

**Polices** (gratuites, disponibles dans Remotion) :

| Usage | Police |
|---|---|
| Titres, cartons, noms | **Cinzel** (majuscules gravées, style monument) |
| Citations, **la phrase** | **EB Garamond Italique** |
| Dates, chiffres, étiquettes de carte | **Source Sans 3** Semi-gras |

**Règles :**
- **6 mots maximum** à l'écran en même temps, sauf pour la phrase.
- **Cartouche de lieu et date**, toujours en bas à gauche, toujours au même format : `BIR HAKEIM — 11 JUIN 1942`. Il apparaît à chaque changement de lieu ou d'époque et reste 3 secondes.
- **Nom d'un personnage** à sa première apparition : son nom en Cinzel, son rôle en dessous en petit (« Général de brigade »).
- **Chiffres clés** (effectifs, pertes) : le nombre défile en compteur, et les rapports de forces sont toujours montrés côte à côte (`3 700` contre `37 000`).
- **La phrase** : plein écran, en or `#D4A84B` sur fond assombri. Elle apparaît **mot par mot, synchronisée sur la voix** grâce aux timings de whisperX, puis reste 2 secondes après le dernier mot. C'est le seul texte doré de toute la vidéo.
- **Lisibilité** : le texte est toujours posé sur une zone sombre ou une ombre portée douce, jamais directement sur un fond chargé.
- **Pas de sous-titres permanents incrustés** : on laisse YouTube gérer les sous-titres, et je peux générer le fichier `.srt` à partir de whisperX.

---

## 6. Animation

On utilise la **technique des « papiers découpés » en 2,5D.** Chaque illustration est découpée en calques (fond, plan moyen, personnages, premier plan, particules), et la caméra se déplace entre ces calques. C'est le meilleur rapport entre qualité et temps de production, et c'est très bien adapté à Remotion.

**Règles de mouvement :**
1. **Aucune image figée plus de 3 secondes.** Il y a toujours au moins un mouvement lent de caméra, des particules et la respiration des personnages.
2. **Durée d'un plan :** 4 à 8 secondes. On coupe sur les temps forts de la voix (fins de phrase, mots importants), en s'aidant des timings whisperX.
3. **Caméra :** des mouvements lents et doux, jamais de mouvement à vitesse constante.
   - Au repos : un travelling ou un zoom de 3 à 8 % par plan.
   - Pour la tension : un zoom lent vers le visage du héros.
   - Pour les révélations : un recul qui dévoile l'ampleur de la scène.
4. **Personnages vivants mais sobres :**
   - Respiration : l'échelle varie de 1 à 1,5 % sur un cycle de 3 à 4 secondes.
   - Clignements des yeux toutes les 3 à 6 secondes, à intervalle irrégulier.
   - Légers mouvements de tête.
   - Drapeaux, capes et fumée flottent en continu.
5. **Transitions :**
   - Par défaut, une **coupe franche**.
   - **Une seule transition signature** : la **brûlure de papier**, l'image qui se consume en cendres. Elle sert uniquement entre les chapitres.
   - Pas d'autres effets de transition (glissement, rotation, etc.).
6. **Cartes de bataille :** le fond est un parchemin, et les mouvements de troupes sont des flèches qui se dessinent progressivement. Les Français sont en bleu `#2E4A6B`, l'ennemi en rouge garance ou en gris, avec l'échelle et la boussole dans un coin. Les cartes reviennent dans chaque épisode, au bloc 4.
7. **Effets d'impact** (tir, explosion, cri) : un léger tremblement de caméra de moins de 0,3 s, un flash chaud, puis une projection de particules. À utiliser avec parcimonie, 5 à 10 fois par vidéo au maximum.

---

## 7. Ce qui me manque pour un rendu cohérent

| # | Question | Pourquoi c'est important |
|---|---|---|
| ❓ 1 | **Qui fabrique les illustrations ?** Un générateur d'images IA (lequel ? Midjourney, vidIQ, autre), vous-même, un illustrateur ? Ou bien un style vectoriel plus simple que je dessine directement en code dans Remotion ? | **C'est la décision principale.** Remotion anime très bien les images, mais ne peint pas des personnages façon tableau. Tout le reste de la charte en dépend. |
| ❓ 2 | **Le nom de la chaîne,** et un logo s'il existe déjà | Pour le générique, les cartons et le filigrane |
| ❓ 3 | **La voix off :** votre voix, une voix de synthèse ? Narrateur seulement, ou un narrateur visible à l'écran ? | Ça change le rythme et le cadrage |
| ❓ 4 | **Votre rythme de publication** (1 vidéo par semaine, toutes les 2 semaines…) | Pour fixer le niveau d'animation réaliste par vidéo |
| ❓ 5 | **Musique et bruitages :** une bibliothèque libre de droits (YouTube Audio Library, Epidemic Sound…) ? | L'ambiance sonore fait la moitié du rendu « épique » |
| ❓ 6 | **Validation de la palette et des polices** | Les codes couleur et les polices ci-dessus sont une proposition |
| ❓ 7 | **Un premier héros pour un test de style** (je propose Bir Hakeim, l'idée n°1) | Je monterai une scène test de 20 à 30 secondes pour valider la charte en vrai avant la première vidéo |

**Prochaine étape proposée :** dès que le point 1 est réglé, je crée dans Remotion les composants réutilisables de la charte : cartouche lieu et date, carton de chapitre, la phrase en or synchronisée sur la voix, carte de bataille, transition brûlure, grain et particules. Ensuite, je monte une scène test avec une illustration et un extrait de voix off.
