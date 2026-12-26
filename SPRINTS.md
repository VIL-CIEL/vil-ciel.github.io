# Sprints — Portfolio Fabien Villedieu

Chaque sprint livre **une fonctionnalité** complète et vérifiée. Une fonctionnalité
n'est « terminée » qu'après vérification (navigateur interne, puis test dans Firefox)
et mise à jour du `CHANGELOG.md`.

Légende : ✅ terminé · 🚧 en cours · ⬜ à faire

---

## État actuel

- Version en ligne : **v2.9.6** (`main`, `public/version.json`), publiée le
  2026-12-26. Un commit = une version précise, taguée
  `vMAJEUR.MINEUR.CORRECTIF`. Le travail reprend directement sur `main`.
- ✅ **Refonte v2 « OS personnel »** terminée et fusionnée : le portfolio est un système
  d'exploitation fictif, chaque projet est un programme avec une animation pixel art
  dessinée en code. Style rétro / terminal, base sombre, violet en minorité, glitch
  ponctuel. Maquette de référence hors dépôt : `Portofolio_Project/maquette-os.html`.
- Fond d'écran : la bannière source (`assets/img/fond-banniere.webp`, 3168×792)
  convertie en ASCII.
- Le statut affiché vient de `public/data/profile.json`.
- ✅ **Nom du système : HEKA** (le nom du portfolio, pas un nom public), bloc « HEKA »
  plus bas.

## Prochaines étapes

- [ ] Photo de groupe des PyMoDAQ Days, quand elle sera mise en ligne.
- [ ] Plus tard : renommage du compte GitHub `VIL-CIEL` (nom à trouver), avec une
      organisation à l'ancien nom qui redirige vers la nouvelle adresse. Le site reste sur
      GitHub Pages.

## Journal

- 2026-12-26 : v2.9.6, numérotation remise en ordre. Les 19 commits publiés sous les numéros
  2.5.0 et 2.5.1 auraient dû avoir chacun le leur, ce qui menait à 2.9.5.
- 2026-12-26 : v2.5.1, l'aperçu du CV restait sur l'ancienne version dans le navigateur après
  la mise en ligne. Adresses versionnées au déploiement. Les fenêtres
  ouvertes suivent la taille du navigateur. Lignes d'écran gardées sur le CV (essai sans).
- 2026-12-26 : v2.5.0, école choisie pour 2027 : CPE Lyon (IRC), 3 ans, une semaine sur
  deux. « À préciser » disparaît partout. Retour d'un premier visiteur : la présentation
  était cachée sous « Système » et les projets ne se comprenaient pas d'un coup d'œil. D'où
  la rubrique « Qui je suis », l'accueil `README.md`, la vue d'ensemble des projets et la
  page du portfolio enrichie.
  Audit du site comme un recruteur : contradictions entre pages et avec le CV corrigées,
  sigles expliqués, emploi actuel détaillé.
- 2026-12-26 : v2.4.2, origine de l'API de devis corrigée : initiative personnelle après un
  entretien d'alternance, pas un livrable demandé.
- 2026-12-26 : v2.4.1, CV 2027 en ligne à la place de la version 2026, sans numéro de
  téléphone, même nom de fichier. Texte sur l'IA de l'API de devis aligné avec le CV.
- 2026-12-26 : v2.4.0, fond d'écran plus fin. La police fixe de 8 px ne laissait que
  210 colonnes environ au bloc de logos sur un écran de 1280 px, d'où des logos illisibles.
  La police est maintenant calculée pour viser 380 colonnes, entre 4 px réels et 8 px.
  Renforcement du contraste retiré : il amincissait les traits. Essai à
  500 colonnes écarté par choix : trop fin, l'ASCII ne se voyait plus. Vérifié dans
  Chrome de 1024 à 2560 px et en taille mobile, lint propre.
- 2026-12-26 : v2.3.0, sprint H-2. Signature « Compte long · version » lue dans
  `version.json`, donc plus aucun numéro de version écrit à la main dans la page. Calcul
  contrôlé sur des dates connues. Commandes `date` et `about`. Vérifié dans Chrome, sur
  ordinateur et en taille mobile, lint propre.
- 2026-12-26 : v2.2.0, sprint H-1. Le système s'appelle HEKA dans toute l'interface, « plan »
  remplace « bureau », favicon en H, image de partage reprise. Les rubriques du menu sont
  sorties de `buildStart` pour que le démarrage compte lui-même ses programmes. Vérifié dans
  Chrome, sur ordinateur et en taille mobile, lint propre.
- 2026-12-22 : v2.1.1, école de la rentrée 2027 affichée « À préciser » (frise, version
  texte, Profil). CPE Lyon devient une période passée, études suspendues. Vérifié dans
  Chrome, sur ordinateur et en taille mobile (aucun chevauchement de textes, console vide).
- 2026-12-18 : v2.1.0, situation à jour. Frise : emploi actuel sans date de fin (encadré qui
  s'estompe), CPE en pause avec place conservée pour 2027. Une première version mettait CPE
  sur une voie parallèle : peu lisible pour un mois de chevauchement, remplacée par deux
  encadrés qui se recouvrent sur la même ligne. PyMoDAQ Days en point indépendant. Photo du
  lieu dans la fenêtre DAP, nouvelle bannière en fond d'écran. Vérifié dans le navigateur
  interne (aucun chevauchement de textes, console vide), lint propre.
- 2026-12-18 : plan HEKA revu. Le démarrage à sept coordonnées est abandonné (trop loin de
  l'informatique) : l'actuel est conservé, au nom de HEKA. Pas de logo dessiné : le mot HEKA
  en violet, dans la police du système. La version en Compte long maya est gardée.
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
  PostgreSQL), initiative personnelle après un entretien d'alternance, réalisée en 4-5 jours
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

## ✅ HEKA : nom du système (v2.2.0 et v2.3.0)

HEKA : dieu égyptien de la magie, la force par laquelle les paroles du créateur
devenaient réelles, autrement dit ce que fait le code.

### ✅ Sprint H-1 : le système s'appelle HEKA (v2.2.0)
- [x] Textes du système : démarrage actuel au nom de HEKA (« HEKA-BIOS »), « heka-sh » pour
      le terminal, menu ◆ et `neofetch`.
- [x] Mot HEKA en violet (VT323) à la place de « FV » dans la barre des tâches ; favicon
      réduit à un H ; image de partage régénérée.
- [x] « Plan » remplace « bureau » partout où c'est visible (bouton des fenêtres, page 404,
      fenêtre du portfolio, démarrage), puis dans les commentaires et la documentation.
- [x] Nombre de programmes du démarrage calculé à partir du menu (8 affichés, 9 réels).

### ✅ Sprint H-2 : version en Compte long maya (v2.3.0)
- [x] `FV.longCount(date)` dans `core.js` : jour julien − 584 283 (corrélation GMT),
      contrôlé sur des dates connues (21/12/2012 = 13.0.0.0.0).
- [x] Signature « Compte long · version » calculée depuis `version.json`, affichée au
      démarrage, dans le menu, l'accueil du terminal et `neofetch`.
- [x] Terminal : commande `date`, et `about` pour une courte explication du nom et de la
      version.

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
