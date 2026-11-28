# Sprints — Portfolio Fabien Villedieu

Chaque sprint livre **une fonctionnalité** complète et vérifiée. Une fonctionnalité
n'est « terminée » qu'après vérification (navigateur interne, puis test dans Firefox)
et mise à jour du `CHANGELOG.md`.

Légende : ✅ terminé · 🚧 en cours · ⬜ à faire

---

## État actuel

- Version en ligne : **v2.0.1** (`main`, `public/version.json`), publiée le
  2026-11-28. Un commit publié sur `main` = une version taguée
  `vMAJEUR.MINEUR.CORRECTIF`. Le travail reprend directement sur `main`.
- ✅ **Refonte v2 « OS personnel »** terminée et fusionnée : le portfolio est un système
  d'exploitation fictif, chaque projet est un programme avec une animation pixel art
  dessinée en code. Style rétro / terminal, base sombre, violet en minorité, glitch
  ponctuel. Maquette de référence hors dépôt : `Portofolio_Project/maquette-os.html`.
- Fond d'écran : la bannière source (`assets/img/fond-banniere.webp`, 3168×792)
  convertie en ASCII.
- Le statut affiché vient de `public/data/profile.json`.
- ⬜ **Identité du système : HEKA** (décidée le 2026-11-28). Le système prend le nom de
  HEKA, avec une version en Compte long maya et un démarrage par triangulation en sept
  coordonnées. Plan en cinq sprints, bloc « HEKA » plus bas.

## Prochaines étapes

- [ ] **Sprint H-1 : le système s'appelle HEKA** (premier sprint du bloc HEKA).
- [ ] Suite de la frise selon les événements : une piste d'alternance dès 2026 reste
      possible. Selon l'issue, PMA ou CPE deviendra la voie principale (l'autre passant
      en parallèle) : clé `prioritaire` à basculer dans `public/data/parcours.json`
      (CPE = 1 aujourd'hui), dates et descriptions à ajuster, et `profile.json`.
- [ ] Photos des PyMoDAQ Days à intégrer dans la fenêtre DAP.
- [ ] À décider : nom de domaine personnel branché sur GitHub Pages, et renommage du
      compte GitHub `VIL-CIEL` (adresses absolues, JSON-LD et liens à reprendre).

## Journal

- 2026-11-28 : nom du système choisi, **HEKA** : dieu égyptien de la magie, la force
  par laquelle les paroles du créateur devenaient réelles, autrement dit ce que fait le
  code. Choix fait après plusieurs pistes tirées des mythologies et de la
  science-fiction (liste conservée hors dépôt). Décisions associées : version du
  système affichée en Compte long maya (date de mise à jour + version) ; démarrage par
  triangulation, validé sur maquette : sept cases qui défilent puis se verrouillent
  (six constellations, puis le point d'entrée du visiteur), cible « plan projectoriel
  type F.V. » ; « plan » remplace « bureau » dans tout le site ; fenêtre « À propos de
  HEKA » pour expliquer le nom ; logo dessiné par moi-même, intégré en dernier. Plan en
  cinq sprints (H-1 à H-5).
- 2026-11-28 : v2.0.1, correctif de la fermeture des fenêtres. Avec plusieurs fenêtres
  ouvertes, la suivante reprenait le focus (donc le premier plan) avant l'animation de
  sortie, qui se jouait dessous et ne se voyait pas. La fenêtre qui se ferme repasse au
  premier plan pendant ses 230 ms d'animation, sans capter les clics
  (`pointer-events: none`), et ne compte plus parmi les fenêtres visibles (Échap en
  rafale vise bien la suivante). Rouvrir une fenêtre pendant sa fermeture la refermait
  aussitôt : la fermeture en cours est maintenant terminée avant la réouverture.
  Vérifié dans le navigateur interne (ordre d'empilement, focus, Échap, réouverture,
  animation figée à mi-parcours), lint propre.

- 2026-11-21 : sortie de la **v2.0.0**. Fond d'écran recalculé depuis la bannière
  source en pleine résolution (PNG 3168×792 converti en WebP qualité 90 : 1 Mo →
  64 Ko, écart mesuré sur la carte d'encre des logos négligeable ; le PNG brut reste
  hors dépôt). Lint de la CI passé en local avant la fusion : guillemets autour de
  « VT323 », sélecteur `.timeline` dupliqué fusionné, variable inutilisée retirée
  (aucun effet visuel, vérifié). `version.json` 2.0.0, changelog daté, `lastmod` du
  sitemap, fusion de `refonte-v2` dans `main`, tag `v2.0.0`. Limite connue : ouvert
  directement depuis le disque (`file://`), le fond d'écran ne s'affiche pas, le
  navigateur interdisant de lire les pixels d'une image locale ; tester via le
  serveur local. Déploiement vérifié en ligne : lint et déploiement au vert, aperçu du
  CV bien généré par GitHub Actions et affiché dans la fenêtre CV, fond d'écran
  dessiné, aucune erreur en console.
- 2026-11-21 : fond d'écran définitif. Il n'existe pas de version HD de la bannière :
  l'image d'origine (2000×500, avant publication sur LinkedIn) est la source et devient
  `assets/img/fond-banniere.webp`, versionnée. Variantes de test 1 à 3 (nébuleuse,
  circuit, signal) et sélecteur du menu retirés. Corrigé au passage : si le canvas
  n'avait pas encore de taille au premier dessin (bureau masqué), le fond restait vide
  (l'ancien repli sur la variante 1 masquait le problème). Le fond est maintenant
  redessiné dès que le canvas change de taille (`ResizeObserver`), et une taille
  changée pendant un dessin est rejouée ensuite. Vérifié dans le navigateur interne :
  bureau 1024×722 et mobile 375×812, aucun message en console.

- 2026-11-20 : sprint v2-5 (finitions). Polices hébergées sur le site (WOFF2 par plage
  de caractères, préchargées, licences OFL jointes) : plus aucune requête externe.
  Captures des projets en WebP (2,6 Mo → 0,5 Mo), galerie ajoutée à la fenêtre du
  stage, liens dépôt / PyPI / wiki dans la fenêtre DAP. Image de partage 1200×630
  (nom, statut, deux scènes du site), carte Twitter et données structurées `Person`.
  Accessibilité : contour de focus par défaut, retour du focus à l'élément d'origine à
  la fermeture, focus sur la tâche quand on réduit, terminal en `aria-live`, contrastes
  vérifiés (≥ 4,5:1). Résumé en anglais dans LISEZ-MOI et commande `en` ; terminal :
  `projets`, `cv`, `contact`, `neofetch`, `sudo`, `exit`, noms des jeux acceptés par
  `open`, historique avec les flèches. Mesuré : HTML + CSS + JS ≈ 64 Ko compressés,
  chargement local < 0,1 s. Formulaire de contact et animations validés par un test
  réel.
- 2026-11-19 : sprint v2-4 (autres projets). Fenêtres complètes (contexte, ce que fait
  le projet, choix ou difficultés, ce que j'en retiens, stack, lien) pour TVA Dashboard
  (lien vers la page Mozilla), CC Radio System (projet rapide pour une construction du
  serveur communautaire, à refaire pour être viable), UnderCore // Unity, TaleUnder //
  Pygame, recherche textuelle (terminale) et ce portfolio, avec les captures de la v1.
  Les jeux prennent leur vrai nom (icônes, frise, liste texte), la techno après « // ».
  Sept nouvelles scènes : ligne de commande qui crée une branche sur la timeline (TVA),
  ondes rednet vers des clients qui jouent la musique (CC Radio), zone → porte → combat
  au tour par tour (UnderCore), exploration avec la chaîne contrôleur → modèle → vue
  (TaleUnder), course naïf contre Boyer-Moore-Horspool (48 comparaisons contre 14),
  requêtes vers Express et PostgreSQL avec le cycle de vie du devis et un refus 409
  (devis-api), bureau en miniature dans sa propre fenêtre (portfolio). Sprites originaux.
  Police 3×5 complétée (B, F, G, J, K, V, W et quelques signes). Mesuré dans le
  navigateur interne : ≈13,5 ms de JS par seconde avec les dix scènes ouvertes en même
  temps, arrêt complet quand tout est fermé ; frise sans chevauchement avec les nouveaux
  noms ; affichage mobile vérifié.
- 2026-11-19 : frise du parcours, clé `prioritaire` (1 = oui, 0 = non) sur les grands
  encadrés : l'encadré prioritaire reste sur la ligne de vie, l'autre passe sur la voie
  parallèle. CPE est prioritaire par défaut. Vérifié dans les deux sens (CPE prolongé
  et non prioritaire → passe en parallèle, PMA sur la ligne de vie), sans chevauchement.
- 2026-11-19 : frise du parcours. Règle unique de placement des titres et descriptions
  (une ligne dedans → description sous le titre dedans → dehors aligné à gauche → dehors
  centré → retours à la ligne), dedans en haut / dehors au-dessus pour les grands
  encadrés, dedans en bas / dehors juste dessous pour les encadrés imbriqués. Frise qui
  commence en décembre 2022 (`debut_affichage`), encadrés antérieurs ouverts à gauche ;
  lycée terminé avec la terminale. Activités en parallèle : deux grands encadrés qui se
  chevauchent passent sur une voie à part, reliée à la ligne de vie par une piste.
  Ajout de PMA : temps partiel en novembre 2026 (en parallèle de CPE) et CDD de
  décembre 2026 à juillet 2027 ; ce qui est à venir est en pointillés, et la branche
  « Alternance » part de la fin du CDD. Contrôle automatique : aucun chevauchement,
  aucune étiquette sur le bord d'un encadré.
- 2026-11-19 : frise du parcours à échelle de temps constante (42 px par mois) : les
  durées redeviennent comparables (les deux années de BTS ont la même largeur). La
  frise, plus longue que la fenêtre, défile horizontalement, s'ouvre centrée sur
  aujourd'hui et se déplace aussi en glissant à la souris ; tous les mois sont repérés.
  Étiquettes des encadrés imbriqués trop étroits alignées sur le bord gauche de leur
  encadré, débordant vers la droite si besoin mais toujours dans le grand encadré et
  sans passer sur un autre encadré. Contrôle automatique : aucun chevauchement, aucune
  étiquette hors de son grand encadré.
- 2026-11-19 : frise du parcours, mise en page reprise. Ligne de vie et encadré du
  lycée prolongés hors champ à gauche (`debut_affichage`, la seconde n'est pas
  présentée). Grands encadrés titrés en haut, encadrés imbriqués titrés en bas, ou
  juste dessous s'ils sont trop étroits, toujours dans leur parent ; les encadrés
  grandissent selon le texte (description sur la même ligne, puis sous le titre,
  puis retours à la ligne). Textes mesurés avec la vraie police. Nœuds légendés en
  haut puis en bas quand le haut est plein. BTS découpé en 1re / 2e année (cassure de
  l'été 2025), projet DAP en encadré dans la 2e année (février → juin 2026). CPE :
  stagiaire de la formation professionnelle, pas d'alternance trouvée pour continuer
  mais cours suivis. Liens croisés frise ↔ version texte pour les éléments sans
  programme (clic = défilement + surbrillance). « Sacred timeline » → « Timeline ».
  Contrôle automatique : aucun chevauchement de textes.
- 2026-11-19 : Parcours refait en frise chronologique sur une seule ligne de vie (les
  branches donnaient l'idée de timelines parallèles). Périodes en encadrés imbriqués
  (lycée ⊃ première / terminale, BTS ⊃ stage, CPE ⊃ PyMoDAQ Days relié au projet DAP),
  projets et diplômes en nœuds légendés sur la ligne, branche « Alternance · sept.
  2027 » en pointillés qui s'estompent, avec école et rythme lus depuis
  `profile.json` (nouveau champ `ecole`). Tout le contenu vient de
  `public/data/parcours.json` (périodes, événements, futur) : graphique et version
  texte (encadrés imbriqués, du plus récent au plus ancien) se reconstruisent à partir
  de ce fichier. Échelle automatique qui élargit les mois chargés ; étiquettes placées
  par étages sans chevauchement (contrôle automatique : aucun chevauchement).
- 2026-11-19 : ajout du projet `devis-api` (API REST de devis en TypeScript, Express 5,
  PostgreSQL), livrable technique d'une candidature d'alternance réalisé en 4-5 jours
  sur une stack nouvelle. Décisions : l'entreprise n'est pas nommée ; une section
  « Apprendre vite » explique l'usage de l'IA comme professeur, dans l'esprit d'un TP
  (troisième exception validée à la règle des mentions IA). Fenêtre complète (contexte,
  routes, règles métier, choix techniques, limites assumées), icône, entrée dans le
  menu, le terminal, la timeline et le journal. Timeline : étiquettes de la branche
  CPE déplacées sous la trace (la croix les recouvrait), « MAINTENANT » sous la ligne
  rouge ; contrôle automatique des chevauchements d'étiquettes : aucun.
- 2026-11-19 : Recherche textuelle replacée en terminale (2023-2024), comme l'indique
  la description du dépôt GitHub. Fenêtre du stage : ajout du plugin
  `pymodaq_plugins_cellkraft` (pilotage du générateur de vapeur Cellkraft E1500 en
  Modbus TCP, lecture de pression), co-écrit avec deux chercheurs et publié sur PyPI
  dans l'organisation PyMoDAQ. `pymodaq_plugins_teaching` (fork de test au début du
  stage) n'est pas présenté.
- 2026-11-19 : sprint v2-3 (programmes système). Profil : « Méthode de travail »
  (5 étapes) et aparté « Comment j'utilise l'IA » repris de la section du README.
  Parcours : timeline façon *Loki* en SVG (`parcours.js`) — ligne principale de la
  première au BTS obtenu, projets en branches cliquables, branche élaguée pour CPE
  Lyon, ligne arrêtée à aujourd'hui avec un curseur « ALTERNANCE 2027 — à écrire » ;
  journal texte conservé dessous. Dates des projets d'école : Recherche textuelle en
  première (2022-2023), Pygame en terminale (2023-2024), Unity en BTS 1 (2024-2025) —
  les dates de commit GitHub ne servent pas (dépôts recréés le 2026-01-08). CV : aperçu
  de la première page généré par GitHub Actions au déploiement (`pdftoppm`, étape non
  bloquante), repli affiché sinon. Contact : formulaire relié à Formspree en
  JavaScript simple (`contact.js`, sans bibliothèque externe), validation en français,
  champ piège anti-robots, objet du mail préfixé « Portfolio — », envoi classique sans
  JavaScript ; testé avec un envoi simulé uniquement.
- 2026-11-18 : sprint v2-2 (pixel art). Moteur `scenes.js` : une seule boucle
  d'animation, qui ne dessine que les scènes visibles (fenêtre ouverte, non réduite, à
  l'écran, onglet actif) et dort entre deux images (≈15 réveils/s avec trois scènes,
  0 quand rien n'est visible) ; décors fixes pré-rendus ; image fixe si les animations
  sont réduites ; images/s affichées dans la barre d'état de la fenêtre. Scènes :
  DAP (trois capteurs → Raspberry Pi → un seul lien ZMQ → PyMoDAQ, chaque trame met à
  jour les trois voies), stage (PC d'acquisition, NI-DAQmx, bain thermostaté avec
  afficheur, veine d'essai, vapeur, ventilateur), plaine (cycle jour/nuit). Mesure dans
  le navigateur interne : ≈12 ms de JS par seconde avec les trois scènes ouvertes.
- 2026-11-18 : fond d'écran bannière illisible en première version (un caractère traité
  comme un pixel, résolution trop faible). Réécriture : choix du caractère par
  correspondance de forme (6 zones circulaires par caractère, comparées aux 95
  caractères ASCII dessinés dans la police du site, méthode d'Alex Harri « ASCII
  characters are not pixels ») + renforcement du contraste, police de 8 px (≈300
  colonnes sur un écran 1440 px), bloc de logos agrandi, dessin sur un canvas au lieu
  de milliers d'éléments texte. Calcul unique ≈250 ms dans le navigateur interne. Les
  textes minuscules des logos restent illisibles (taille inférieure à une case).
- 2026-11-18 : correction du bouton de fermeture des fenêtres (une variable locale
  masquait la fonction de fermeture ; Échap fonctionnait). Fond d'écran : ajout d'un
  convertisseur image → ASCII dans le navigateur (variante 4) — détection automatique
  de la zone des logos, bloc ancré en bas à droite, caractère choisi selon la forme du
  trait (`|` `-` `/` `\` `#`), dégradé prolongé sur tout l'écran. Calcul unique au
  chargement et au redimensionnement.
- 2026-11-18 : sprint v2-1 (fondations) sur la branche `refonte-v2`. Nouvelle page
  unique en forme de bureau : boot de première visite (passable, non rejoué), encadré
  Profil, icônes dessinées en code, fond d'écran ASCII (3 variantes en test), barre des
  tâches avec raccourci CV et statut, gestionnaire de fenêtres (déplacer, réduire,
  fermer, Échap en cascade, défilement remis en haut à chaque ouverture, une adresse
  par fenêtre), affichage mobile en écran d'accueil, statut lu depuis
  `data/profile.json`. Contenus des fenêtres DAP, stage et bénévolat repris de la
  maquette (scènes au sprint 2). Anciennes pages v1 remplacées par des redirections
  vers les fenêtres correspondantes ; 404 refaite ; `styles.css` et `main.js` retirés.
- 2026-11-18 : retours sur la maquette OS et validation du plan v2 (5 sprints, branche
  dédiée pour ne pas exposer un site à moitié fait pendant la recherche d'alternance).
- 2026-11-17 : reprise du chantier DA. Analyse du portfolio v1 et du TVA Dashboard ;
  maquette « dashboard » écartée (trop proche du TVA), maquette « OS » retenue.
- 2026-09-23 : ajout du projet « Plugins DAP Pymodaq » au portfolio (projet
  d'examen E6/U62, invitation aux PyMoDAQ Days 2026), correction du lien CV cassé
  dans `a-propos.html`. Publication en v1.7.0, premier commit sous la nouvelle
  convention de versionnage par commit.
- 2026-09-23 : nettoyage de l'historique Git (suppression des lignes d'attribution
  automatique dans les messages de commit existants), conformément à la règle
  « Mention IA » du `README.md`.
- 2026-09-23 : mise en pause du chantier DA (pistes Cynosure / GIMMI) pendant la
  recherche d'alternance, pour construire l'identité visuelle sans urgence.
- 2026-09-10 : reprise du projet. `git pull` (branche locale réalignée sur `origin/main`,
  jusqu'à `05793d7`). Documentation racine réalignée sur le nouveau chemin du CV
  (`assets/pdf/`). Lien CV cassé repéré dans `a-propos.html`.
- 2026-09-10 : première piste de refonte, DA « Cynosure » (inspiration Cyberpunk 2077),
  maquette statique produite hors dépôt.

---

## ⬜ HEKA : identité du système (v2.1.0 à v2.5.0)

Un sprint = une fonctionnalité vérifiée (navigateur interne, test Firefox, lint) et
publiée en version taguée. Maquettes de référence hors dépôt :
`Portofolio_Project/boot-heka-maquette.html` (démarrage) et
`Portofolio_Project/logo-pistes.html` (logo).

### ⬜ Sprint H-1 : le système s'appelle HEKA (v2.1.0)
- [ ] Textes du système : « FV-BIOS » → « HEKA-BIOS », « FV-SHELL » → « heka-sh »,
      « SYSTÈME PERSONNEL // v2.0 » → HEKA (menu ◆ et encadré Profil), `neofetch`
      (`fabien@heka`, « OS : HEKA »). Le bouton « FV » du menu reste jusqu'au logo (H-5).
- [ ] « Plan » remplace « bureau » partout où c'est visible : bouton « ← Plan » des
      fenêtres, page 404 (« Retour au plan »), fenêtre du portfolio (texte et étiquette
      de scène « SIM // CE BUREAU, DANS CE BUREAU » à reformuler), ligne de chargement.
      Commentaires du code alignés.
- [ ] Nombre de programmes du démarrage calculé à partir du menu : il affiche encore
      « 8 programmes » alors qu'il y en a 9 depuis l'API de devis.
- [ ] README et ARCHITECTURE à jour.

### ⬜ Sprint H-2 : version en Compte long (v2.2.0)
- [ ] `FV.longCount(date)` dans `core.js` : jour julien − 584 283 (corrélation GMT),
      contrôlé sur des dates connues (21/12/2012 = 13.0.0.0.0).
- [ ] Signature « 13.0.14.x.x · v2.x.x » calculée depuis `version.json` (date de mise à
      jour et version) : jamais saisie à la main.
- [ ] Affichée dans le menu ◆, l'encadré Profil, l'accueil du terminal et `neofetch`.
- [ ] Terminal : commande `date` qui donne le jour en Compte long, avec une ligne
      d'explication.

### ⬜ Sprint H-3 : démarrage par triangulation (v2.3.0)
Version validée le 2026-11-28 (« fusion » de la maquette).
- [ ] Lignes du BIOS, puis « TRIANGULATION · cible : plan projectoriel type F.V. ».
- [ ] Sept cases qui défilent puis se verrouillent une à une : six constellations
      (numéro, nom, ascension droite, déclinaison) marquées « VERROUILLÉE », puis la
      septième, le point d'entrée « ORIGINE · TERRE · <fuseau horaire du visiteur> »,
      lu par le navigateur, sans géolocalisation ni envoi.
- [ ] Ligne d'état en code sous les cases, qui reprend chaque verrouillage et finit sur
      « PASSAGE STABLE · Chargement du plan [OUVERT] ».
- [ ] Sous le nom HEKA : la signature du sprint H-2.
- [ ] Mobile : sept cases trop étroites à 375 px. Disposition à proposer en maquette
      avant le code (deux rangées ou cases réduites).
- [ ] Accessibilité : le défilement aléatoire n'est pas lu par les lecteurs d'écran
      (cases masquées, seule la ligne d'état est annoncée) ; « Passer » et Échap
      conservés ; animations réduites = démarrage sauté ; première visite seulement.
- [ ] Durée (≈ 5 s sur la maquette) à juger en conditions réelles.

### ⬜ Sprint H-4 : fenêtre « À propos de HEKA » (v2.4.0)
- [ ] Nouveau programme système : le nom et sa prononciation, son sens (Heka, la force
      qui rend les paroles réelles : le code), pourquoi ce nom, l'explication du
      démarrage (sept coordonnées, point d'entrée) et du Compte long, les sources.
- [ ] Accès : menu ◆, commande `about` du terminal (signalée par `neofetch`), une ligne
      dans LISEZ-MOI.
- [ ] Icône 16×16 dessinée en code ; animation pixel art à décider (le mot qui devient
      un bloc, ou les sept coordonnées qui se verrouillent).
- [ ] Emplacement réservé au logo.
- [ ] À trancher pendant le sprint : citer ou non les inspirations par leur nom.

### ⬜ Sprint H-5 : logo HEKA (v2.5.0) · en attente du logo
Le logo est dessiné par moi-même ; pistes et banc d'essai dans `logo-pistes.html`.
- [ ] Favicon (SVG + PNG 16 et 32 px), bouton du menu à la place de « FV », écran de
      démarrage, fenêtre « À propos ».
- [ ] Image de partage `og-image.png` régénérée : elle affiche encore « ◆ FV » et
      « PORTFOLIO v2.0 ».
- [ ] Hors dépôt, à suivre : bannière LinkedIn, CV, cartes de visite.

---

## ✅ Refonte v2 : « OS personnel » (v2.0.0)

### ✅ Sprint v2-1 : Fondations
Boot, bureau, fond d'écran ASCII, barre des tâches (raccourci CV, statut), gestionnaire
de fenêtres (Échap, défilement réinitialisé, adresses directes), mobile, `profile.json`,
LISEZ-MOI, redirections des anciennes adresses, 404.

### ✅ Sprint v2-2 : Pixel art
Moteur d'animation (une boucle, arrêt hors écran), scènes DAP, stage et plaine.

### ✅ Sprint v2-3 : Programmes système
Profil, Parcours en frise chronologique, CV avec aperçu, contact Formspree, terminal.

### ✅ Sprint v2-4 : Autres projets
Fenêtres complètes et scènes de TVA Dashboard, CC Radio System, UnderCore (Unity),
TaleUnder (Pygame), recherche textuelle, ce portfolio, et scène de devis-api.

### ✅ Sprint v2-5 : Finitions et sortie
Accessibilité, performance, polices locales, SEO, documentation, fond d'écran
définitif. Publiée en v2.0.0 le 2026-11-21.

---

## v1 — site multi-pages (archivé)

## ✅ Sprint 0 — Fondations (v0.1.0)
Scaffold du projet : structure `public/`, thème clair/sombre, icônes Lucide,
responsive WCAG AA, linters (ESLint/Stylelint/Prettier), CI/CD GitHub Actions,
documentation (README, ARCHITECTURE, CHANGELOG).

## ✅ Sprint 1 — Architecture multi-pages & assets (v0.2.0)
Passage d'une page unique à un site **multi-pages**, comme le portfolio d'origine.
Coquille partagée, thème persistant sans clignotement, assets importés depuis GitHub,
pages Accueil / Projets / À propos / Contact / 404, navigation avec page active.

## ✅ Sprint 2 — Pages détail des projets (v0.3.0)
Une page détail par projet, fidèle à l'original (présentation, objectifs,
fonctionnalités, difficultés, axes d'amélioration, technologies, durée, type,
code source), avec galerie d'images et agrandissement (lightbox).

## ✅ Sprint 3 — Page À propos détaillée (v0.4.0)
Bio + photo et faits rapides, compétences avec niveaux, qualités, centres d'intérêt,
expérience (CETHIL), formation, langues, et téléchargement du CV mis en avant.

## ✅ Sprint 4 — Page Contact (v0.5.0)
Formulaire de contact (validation temps réel, toasts de feedback, envoi mailto
sans dépendance + Formspree optionnel, honeypot anti-spam), coordonnées (email,
GitHub, LinkedIn, localisation).

## ✅ Sprint 5 — SEO, performance & accessibilité (v1.0.0)
Métadonnées + Open Graph + `canonical` + `theme-color` par page, `sitemap.xml`,
`robots.txt`, lazy-loading des images, navigation clavier et contrastes vérifiés,
documentation racine actualisée. Première version « production », tag Git `v1.0.0`.
