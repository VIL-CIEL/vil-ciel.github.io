# Portfolio — Fabien Villedieu

Portfolio web personnel de Fabien Villedieu (développeur logiciel, BTS CIEL).
Site **statique** déployé via **GitHub Pages**.

> Version en ligne : **v2.9.6**, l'interface « OS personnel », nommée HEKA. Avancement dans
> [SPRINTS.md](SPRINTS.md).

## Aperçu

Le portfolio v2 prend la forme d'un **système d'exploitation fictif** : un court
démarrage, puis un plan où **chaque projet est un programme**. Ouvrir un programme
affiche une fenêtre qui présente le projet, avec une animation en pixel art dessinée en
code. Style rétro / terminal, base sombre et accent violet.

Programmes :

- **Qui je suis** : Profil, Parcours, CV, Contact.
- **Projets** : vue d'ensemble en cartes, puis plugins Raspberry Pi pour PyMoDAQ (DAP), application du banc d'essai (stage), TVA Dashboard, CC Radio System,
  jeu UnderCore (Unity), jeu TaleUnder (Pygame), recherche textuelle, API REST de devis,
  ce portfolio.
- **Bénévolat** : serveur Minecraft communautaire.
- **Système** : README.md (accueil : présentation et compétences), Terminal.

Chaque fenêtre a sa propre adresse (`/#dap`, `/#ihm`…) pour partager un projet
directement. Sur mobile, le plan devient un écran d'accueil et les fenêtres
s'ouvrent en plein écran.

Le statut affiché (recherche d'alternance, date de début, école, rythme, zone…) est
lu depuis [`public/data/profile.json`](public/data/profile.json), et la frise du
parcours depuis [`public/data/parcours.json`](public/data/parcours.json) : il suffit
de modifier ces fichiers sur GitHub pour mettre le site à jour.

## Stack technique

- **HTML5** sémantique : tout le contenu des fenêtres est présent dans la page
- **CSS vanilla** (variables CSS, Grid, Flexbox, `clip-path`)
- **JavaScript vanilla** (ES6+, scripts classiques `defer`, canvas pour le pixel art)
- **Polices** : IBM Plex Mono et VT323, hébergées sur le site (licence SIL OFL)
- **Hébergement** : GitHub Pages
- **CI/CD** : GitHub Actions (lint + déploiement)

Aucune dépendance d'exécution, aucun backend, aucune étape de build.

## Mention IA

Le code de ce portfolio a été écrit avec l'IA, et c'est un choix assumé. J'ai fixé les
règles, choisi l'organisation, tranché les décisions de conception et validé chaque
version. Je vérifie l'organisation du projet et le résultat, plutôt que chaque ligne.

Les règles et les décisions sont écrites dans [ARCHITECTURE.md](ARCHITECTURE.md) et
[SPRINTS.md](SPRINTS.md), et les changements dans [CHANGELOG.md](CHANGELOG.md).

## Structure du projet

```
portfolio/
├── public/                      # Tout ce qui est servi sur le web (racine du site)
│   ├── index.html               # Le plan : boot, icônes, fenêtres, barre des tâches
│   ├── 404.html                 # Page d'erreur (racine requise par GitHub Pages)
│   ├── robots.txt / sitemap.xml # Référencement
│   ├── version.json             # Version publiée
│   ├── .nojekyll                # Désactive le traitement Jekyll de GitHub Pages
│   ├── data/profile.json        # Statut affiché (modifiable depuis GitHub)
│   └── assets/
│       ├── css/os.css           # Styles de l'interface
│       ├── js/                  # core, icons, wallpaper, windows, scenes, parcours, contact, boot
│       ├── pdf/CV_VILLEDIEU_FABIEN.pdf
│       ├── img/                 # Photo, favicon, captures (projects/)
│       └── pages/               # Anciennes adresses v1 → redirections vers /#fenêtre
├── .github/workflows/           # CI/CD GitHub Actions
├── package.json                 # Outillage de lint/format (dev uniquement)
├── ARCHITECTURE.md              # Choix techniques et organisation
├── CHANGELOG.md                 # Historique des versions
├── SPRINTS.md                   # Backlog et avancement par sprint
└── README.md
```

Voir [ARCHITECTURE.md](ARCHITECTURE.md) pour le détail des choix techniques.

## Déploiement

Le déploiement est **automatique** : tout push sur `main` déclenche le workflow
GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)) qui
lint le code puis publie `public/` sur GitHub Pages (Source : « GitHub Actions »).

## Méthode de travail et versionnage

- Le projet avance par **sprints** (1 sprint = 1 fonctionnalité), suivis dans
  [SPRINTS.md](SPRINTS.md).
- On **commite directement sur `main`**. Seule une refonte complète passe par une
  branche à part (la v2 a été construite sur `refonte-v2`, fusionnée à sa sortie).
- Versionnage sémantique `MAJEUR.MINEUR.CORRECTIF`, **tag Git** `vX.Y.Z` à chaque
  version publiée, historisée dans [CHANGELOG.md](CHANGELOG.md).
- Les fichiers de documentation racine sont mis à jour **à chaque sprint**.
