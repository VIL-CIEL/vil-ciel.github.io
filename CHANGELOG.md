# Changelog

Toutes les modifications notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/)
et le projet respecte le [versionnage sémantique](https://semver.org/lang/fr/) (`MAJEUR.MINEUR.CORRECTIF`).

## [2.9.6] - 2026-12-26

### Modifié
- Numéro de version seulement. La règle est un commit = une version, mais les 19 commits
  publiés sous 2.5.0 et 2.5.1 partageaient deux numéros. Comptés un par un, ils mènent à
  2.9.5 : la numérotation reprend donc à 2.9.6. Les versions 2.5.2 à 2.9.5 n'existent pas.

## [2.5.1] - 2026-12-26

### Corrigé
- CV : après une mise en ligne, un navigateur pouvait garder l'ancien aperçu. L'adresse du CV,
  de son aperçu, du style et des scripts change maintenant à chaque version.
- Aperçu du CV : image plus nette.
- Fenêtres : une fenêtre ouverte reste dans l'écran quand le navigateur change de taille.

## [2.5.0] - 2026-12-26

### Ajouté
- Images des projets : agrandies en entier au clic, et affichées à la même taille, deux par
  ligne (une sur mobile).
- Fenêtre « Projets » : une carte par projet (image, une phrase, cadre, technologies).
- Profil : emploi actuel détaillé, langues, mobilité, bénévolat et loisirs.
- Compétences dans l'accueil et le Profil, courte description sous chaque icône.

### Modifié
- Rôle de l'IA : même explication dans le Profil, la page du portfolio et le README.
- Accueil : `LISEZ-MOI.txt` devient `README.md` et présente d'abord le profil.
- Rubrique « Qui je suis » en premier (profil, parcours, CV, contact) ; encadré Profil mis
  en avant, avec contrat, école et rythme.
- Fenêtre du portfolio : architecture du code, décisions, cadrage de l'IA, problèmes
  rencontrés.
- Recherche précisée : contrat d'apprentissage de 3 ans dès septembre 2027, avec CPE Lyon
  (cycle ingénieur IRC), une semaine sur deux (Profil, frise, version texte, CV).

### Retiré
- Résumé en anglais de l'accueil et commande `en` du terminal.

### Corrigé
- Incohérences entre pages : cadre des projets, dates du projet de fin de BTS, technologies,
  sauvegarde du stage. DAP et IHM sont expliqués, « Suite possible » devient « Objectif ».
- Études à CPE Lyon : motif de la suspension et condition de la reprise indiqués.
- Serveur communautaire : identifiant neutre (`/#serveur`).
- Lieu des PyMoDAQ Days : Orsay, et non Paris.
- Projets PyMoDAQ : titres et descriptions qui distinguent les plugins Raspberry Pi (BTS) de
  l'application du banc d'essai (stage).
- Plugin Raspberry Pi : intégré au dépôt officiel de PyMoDAQ, pas encore dans la version PyPI.

## [2.4.2] - 2026-12-26

### Corrigé
- API de devis : projet réalisé de ma propre initiative après un entretien, et non à la
  demande de l'entreprise (fenêtre du projet, parcours, résumé en anglais, CV).

## [2.4.1] - 2026-12-26

### Modifié
- CV remplacé par la version 2027 (recherche d'alternance pour la rentrée 2027).
- API de devis et Profil : rôle de l'IA précisé (une base de départ, puis de l'aide en
  cas de blocage).

## [2.4.0] - 2026-12-26

### Modifié
- Fond d'écran : le bloc de logos vise 380 caractères de large même quand l'écran
  est petit (la taille des caractères s'adapte, avec un minimum de 4 pixels). Les logos,
  se lisent sur ordinateur portable comme sur grand écran.
- Bloc de logos élargi jusqu'à 96 % de l'écran.

## [2.3.0] - 2026-12-26

### Ajouté
- Version signée « Compte long · numéro » (date de mise à jour en Compte long maya),
  calculée depuis `version.json` : démarrage, menu, terminal, `neofetch`, fenêtre du
  portfolio.
- Terminal : commandes `date` et `about`.

### Corrigé
- Démarrage sur mobile : la ligne « MÉMOIRE » dépassait de l'écran.

## [2.2.0] - 2026-12-26

### Modifié
- Le système s'appelle **HEKA** : démarrage, menu, terminal (`heka-sh`), `neofetch`,
  barre des tâches (mot en violet, visible aussi sur mobile), image de partage.
- Nouveau favicon : un H violet en pixels.
- « Plan » remplace « bureau » partout (bouton des fenêtres, page 404, démarrage).

### Corrigé
- Le démarrage annonçait 8 programmes au lieu de 9 : le nombre est maintenant compté
  à partir du menu.

## [2.1.1] - 2026-12-22

### Modifié
- Profil et parcours : l'école de la rentrée 2027 est affichée « À préciser ». CPE Lyon
  devient une période passée (septembre à novembre 2026, études suspendues).

## [2.1.0] - 2026-12-18

### Ajouté
- Parcours : une période sans date de fin est affichée « en cours », son encadré
  s'estompe vers la droite. Un événement peut durer plusieurs jours (`fin`) et rester
  hors des encadrés dans la version texte (`independant`).
- Profil : école et emploi actuel.
- Fenêtre DAP : photo du lieu des PyMoDAQ Days.

### Modifié
- Parcours : deux périodes qui se relaient restent sur la ligne de vie et se recouvrent,
  au lieu de passer sur des voies séparées. Emploi actuel sans date de fin, cursus à CPE
  Lyon en pause (place conservée pour 2027), PyMoDAQ Days en point sur la ligne.
- Fond d'écran : nouvelle version de la bannière.

## [2.0.1] - 2026-11-28

### Corrigé
- Fermeture d'une fenêtre quand plusieurs sont ouvertes : l'animation de sortie se
  jouait derrière la fenêtre qui reprenait le focus, donc invisible. Elle reste
  maintenant au premier plan le temps de l'animation, sans bloquer les clics vers la
  fenêtre suivante.
- Rouvrir une fenêtre pendant son animation de fermeture la refermait aussitôt.

## [2.0.0] - 2026-11-21

### Ajouté
- Nouvelle interface en forme de **système d'exploitation** : boot de première visite
  (passable, non rejoué), bureau avec icônes de programmes dessinées en code, encadré
  Profil, fond d'écran ASCII, barre des tâches (menu,
  fenêtres ouvertes, raccourci de téléchargement du CV, statut, heure).
- Gestionnaire de fenêtres : déplacer, réduire, fermer (bouton ou Échap, en cascade),
  défilement remis en haut à chaque ouverture, une adresse par fenêtre (`/#dap`…).
- Fenêtre LISEZ-MOI ouverte à la première visite (par où commencer).
- Statut affiché lu depuis `data/profile.json`, modifiable depuis GitHub.
- Affichage mobile : écran d'accueil et fenêtres plein écran.
- Terminal : un clic dans la zone noire place le curseur dans la saisie.
- Fond d'écran généré depuis une image (bannière) convertie en ASCII par
  correspondance de forme, dessiné sur canvas.
- Scènes pixel art animées dans les fenêtres DAP (capteurs → Raspberry Pi → ZeroMQ →
  PyMoDAQ), stage (banc thermique relié par NI-DAQmx) et bénévolat (plaine, cycle
  jour/nuit), avec un moteur d'animation unique qui s'arrête hors écran.
- Parcours en frise chronologique sur une ligne de vie : périodes en encadrés
  imbriqués, projets en nœuds cliquables, suite possible en pointillés (alternance,
  école et rythme configurables), le tout piloté par `data/parcours.json`.
- Profil : méthode de travail et aparté sur l'usage de l'IA.
- CV : aperçu de la première page généré au déploiement, téléchargement direct.
- Formulaire de contact fonctionnel (Formspree) : validation, anti-robots, retour
  d'envoi dans la page.
- Nouveau projet : API REST de devis (TypeScript, Express, PostgreSQL).
- Parcours : activités en parallèle sur une voie à part (temps partiel chez PMA pendant
  CPE), éléments prévus en pointillés (CDD chez PMA). Clé `prioritaire` (1 ou 0) pour
  choisir l'activité qui reste sur la ligne de vie (CPE par défaut).
- Fenêtre du stage : plugin PyMoDAQ Cellkraft (publié sur PyPI).
- Fenêtres complètes et scènes animées pour TVA Dashboard (lien vers Mozilla), CC Radio
  System, UnderCore (Unity), TaleUnder (Pygame), la recherche textuelle et ce portfolio ;
  scène animée pour l'API de devis.
- Fenêtre DAP : liens vers le dépôt, PyPI et le wiki. Fenêtre du stage : galerie.
- Image d'aperçu pour le partage du lien et données structurées pour les moteurs de
  recherche.
- Résumé en anglais (LISEZ-MOI et commande `en`), terminal enrichi : `projets`, `cv`,
  `contact`, `neofetch`, historique avec les flèches.
- Accessibilité : focus visible partout, retour du focus à la fermeture des fenêtres,
  sortie du terminal annoncée aux lecteurs d'écran.

### Modifié
- Contenus mis à jour : BTS CIEL obtenu (2026), recherche d'alternance pour la rentrée
  2027, présentation en anglais aux PyMoDAQ Days, piste V2 du projet DAP (LECO),
  description du banc de test du stage.
- Les jeux prennent leur vrai nom : UnderCore // Unity et TaleUnder // Pygame.
- Polices hébergées sur le site (plus d'appel à Google Fonts), captures des projets en
  WebP (2,6 Mo → 0,5 Mo).
- Page 404 refaite au style de l'interface (chemins absolus).
- `sitemap.xml` réduit à la page unique.

### Supprimé
- Ancienne feuille de style `styles.css`, ancien script `main.js` et dépendance Lucide.
- Anciennes pages v1 : remplacées par des redirections vers la fenêtre correspondante,
  pour que les liens déjà partagés continuent de fonctionner.

## [1.7.0] - 2026-09-23

### Ajouté
- Nouveau projet « Plugins DAP Pymodaq » (projet d'examen E6/U62, BTS CIEL) : page de
  détail, carte dans la liste des projets, mise en avant sur l'accueil, entrée dans la
  timeline « Expérience professionnelle » de la page À propos.

### Corrigé
- Lien de téléchargement du CV cassé dans la page À propos (chemin obsolète
  `cv-fabien-villedieu.pdf`, corrigé vers `assets/pdf/CV_VILLEDIEU_FABIEN.pdf`).

## [1.0.3] - 2026-06-03

### Corrigé
- Erreurs Stylelint qui faisaient échouer le job de lint en CI (longueur des
  couleurs hexadécimales, casse des mots-clés, longhands `flex-flow`, ligne vide
  avant commentaire).

### Modifié
- Trois règles Stylelint désactivées avec justification (`property-no-vendor-prefix`
  pour `-webkit-background-clip`, `media-feature-range-notation` pour la
  compatibilité, `custom-property-empty-line-before` pour le regroupement lisible
  des variables).
- Le lint exécuté en CI (`npm run lint`) couvre ESLint + Stylelint ; la vérification
  de formatage Prettier est désormais séparée (`npm run lint:format`), car elle ne
  peut pas être satisfaite sans Node en local.

## [1.0.2] - 2026-06-03

### Corrigé
- Mise à jour du CV (`assets/cv-fabien-villedieu.pdf`).

### Modifié
- URL absolues (`canonical`, Open Graph, `sitemap.xml`, `robots.txt`) passées à la
  racine `https://vil-ciel.github.io` en vue du déploiement sur la page utilisateur.

## [1.0.1] - 2026-06-03

### Modifié
- Réorganisation de l'arborescence du site pour un déploiement plus clair :
  les pages secondaires sont regroupées dans `assets/pages/` (et les pages détail
  dans `assets/pages/projets/`). `index.html`, `404.html`, `robots.txt` et
  `sitemap.xml` restent à la racine du site (requis par GitHub Pages).
- Chemins, navigation, fils d'Ariane, `canonical`/Open Graph et `sitemap.xml`
  mis à jour en conséquence.

## [1.0.0] - 2026-06-03

Première version « production ».

### Ajouté
- **SEO** : balises Open Graph, `theme-color` et lien `canonical` sur chaque page.
- `sitemap.xml` et `robots.txt`.

### Modifié
- Documentation racine (`README.md`, `ARCHITECTURE.md`) actualisée pour l'architecture
  multi-pages et le référencement.

## [0.5.0] - 2026-06-03

### Ajouté
- **Formulaire de contact** (nom, email, sujet, message) avec validation côté client
  en temps réel et messages d'erreur accessibles (ARIA).
- **Notifications (toasts)** de succès et d'erreur après envoi (§6.3).
- Envoi par `mailto:` sans dépendance par défaut, avec branchement **Formspree**
  optionnel via l'attribut `data-formspree-id` (envoi asynchrone réel).
- Champ piège anti-spam (honeypot).
- Mise en page Contact en deux colonnes : formulaire + coordonnées (email, GitHub, LinkedIn, localisation).

### Modifié
- Page Contact restructurée autour du formulaire.

## [0.4.0] - 2026-06-03

### Ajouté
- Page **À propos** enrichie : présentation personnelle avec photo et faits rapides
  (localisation, formation, statut, langues).
- Compétences techniques avec **niveaux** (barres de progression) + panneaux outils,
  méthodes et domaines.
- Section **« Ce qui me caractérise »** (qualités) et section **centres d'intérêt**.
- Appel à l'action de bas de page (contact + téléchargement du CV).

## [0.3.1] - 2026-06-03

### Corrigé
- Le site s'affiche désormais correctement même ouvert en `file://` ou si le
  JavaScript échoue : passage des scripts ES modules à des scripts classiques
  `defer`, et le contenu n'est masqué pour l'animation que lorsque le JS est actif.
- Le contenu déjà visible à l'écran est révélé immédiatement (plus de page « vide »
  si l'IntersectionObserver ne se déclenche pas) ; révélation complète en cas de
  `prefers-reduced-motion`.

## [0.3.0] - 2026-06-03

### Ajouté
- **Pages détail des projets** : IHM Pymodaq, Jeu Unity, Jeu Pygame, Recherche textuelle.
- Gabarit commun : présentation, objectifs, fonctionnalités, difficultés, axes
  d'amélioration, et panneau méta (technologies, durée, type, code source).
- **Galerie d'images** par projet avec **lightbox** accessible (clavier : Échap,
  flèches gauche/droite ; navigation précédent/suivant).
- Fil d'Ariane sur les pages détail.
- Liens « voir le détail » depuis la page Projets et les projets phares de l'accueil.

## [0.2.0] - 2026-06-03

### Ajouté
- Architecture **multi-pages** : Accueil, Projets, À propos, Contact et page 404.
- Coquille partagée (header + navigation + footer) injectée depuis une source unique.
- Indication de la page active dans la navigation.
- Photo de profil, CV (v5) et captures d'écran des projets importés depuis le dépôt d'origine.
- URL LinkedIn réelle.

### Modifié
- Le thème clair/sombre est désormais appliqué avant le rendu (plus de clignotement)
  et persiste d'une page à l'autre.
- `main.js` restructuré pour gérer la coquille partagée et les chemins relatifs.

## [0.1.0] - 2026-06-03

### Ajouté
- Structure initiale du projet (séparation `public/` web et outillage à la racine).
- Page d'accueil statique : profil, expérience, compétences, projets, formation, langues, contact.
- Thème sombre par défaut avec bascule clair/sombre respectant la préférence système.
- Design responsive (mobile-first) et accessibilité WCAG AA (navigation clavier, ARIA, alt text, skip link).
- Icônes Lucide.
- Numéro de version affiché en footer, alimenté par `public/version.json`.
- Documentation : `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md`.
- Configuration des linters ESLint, Stylelint et Prettier.
- Workflow GitHub Actions : lint + déploiement automatique sur GitHub Pages depuis `main`.
