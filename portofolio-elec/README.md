# Portfolio Électricien - ÉLECTRIQUE PRO

Documentation complète pour développeurs débutants. Ce README décrit toute l'architecture du projet React.

---

## 📋 Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Prérequis](#prérequis)
3. [Installation](#installation)
4. [Architecture du projet](#architecture-du-projet)
5. [Structure des dossiers](#structure-des-dossiers)
6. [Flux de données](#flux-de-données)
7. [Composants détaillés](#composants-détaillés)
8. [Processus de devis WhatsApp](#processus-de-devis-whatsapp)
9. [Styles et thème](#styles-et-thème)
10. [Personnalisation](#personnalisation)
11. [Commandes](#commandes)

---

## Vue d'ensemble

Ce projet est un **portfolio web** pour un électricien, construit avec **React** et **Tailwind CSS**. Il inclut :

- Une page single-page (SPA) avec plusieurs sections
- Un système de **thème clair/sombre** avec persistance
- Un **switch de langue** FR/EN
- Un **formulaire de demande de devis** en 7 étapes, dont le résultat est envoyé via WhatsApp

---

## Prérequis

Avant de commencer, assurez-vous d'avoir :

- **Node.js** (v16 ou supérieur) : [nodejs.org](https://nodejs.org)
- **npm** (inclus avec Node.js) ou **yarn**
- Un éditeur de code (VS Code recommandé)

Pour vérifier :

```bash
node -v   # Affiche la version de Node (ex: v18.0.0)
npm -v    # Affiche la version de npm
```

---

## Installation

### 1. Cloner ou ouvrir le projet

```bash
cd portofolio-elec
```

### 2. Installer les dépendances

```bash
npm install
```

Cela installe toutes les bibliothèques listées dans `package.json` :
- `react` et `react-dom` : bibliothèque React
- `react-scripts` : outil Create React App (build, dev server, etc.)
- `tailwindcss` : framework CSS utility-first
- `postcss` et `autoprefixer` : traitement CSS

### 3. Lancer le serveur de développement

```bash
npm start
```

L'application s'ouvre dans le navigateur à `http://localhost:3000`.

---

## Architecture du projet

```
portofolio-elec/
│
├── public/                 # Fichiers statiques servis tel quel
│   └── index.html         # Point d'entrée HTML
│
├── src/
│   ├── index.js           # Point d'entrée JavaScript - monte React dans le DOM
│   ├── index.css          # Styles globaux + Tailwind + classes custom
│   ├── App.js             # Composant racine - assemble toute l'application
│   ├── App.css            # Overrides pour le mode clair
│   │
│   ├── context/           # Gestion d'état global (Context API)
│   │   └── AppContext.js  # Thème + langue partagés
│   │
│   ├── components/        # Composants réutilisables de l'interface
│   │   ├── Nav.js         # Barre de navigation
│   │   ├── Hero.js        # Section hero (accueil)
│   │   ├── Services.js    # Grille des services
│   │   ├── Realisations.js # Projets réalisés
│   │   ├── About.js       # Section à propos
│   │   ├── Contact.js     # Section contact + formulaire devis
│   │   ├── DevisForm.js   # Formulaire multi-étapes devis
│   │   └── Footer.js      # Pied de page
│   │
│   ├── data/              # Données statiques et traductions
│   │   ├── translations.js      # Textes FR/EN du portfolio
│   │   └── devisTranslations.js # Textes FR/EN du formulaire devis
│   │
│   └── utils/             # Fonctions utilitaires
│       └── formatDevisWhatsApp.js  # Formatage du message WhatsApp
│
├── tailwind.config.js     # Configuration Tailwind (couleurs, fonts)
├── postcss.config.js      # Configuration PostCSS (Tailwind, Autoprefixer)
└── package.json           # Dépendances et scripts npm
```

### Schéma du flux de rendu

```
index.js
    └── App (AppProvider)
            └── AppContent
                    ├── Nav
                    ├── Hero
                    ├── Services
                    ├── Realisations
                    ├── About
                    ├── Contact
                    │       └── DevisForm (si showDevis=true)
                    └── Footer
```

---

## Structure des dossiers

### `public/`
Contient les fichiers servis sans traitement :
- `index.html` : le seul fichier HTML. Contient `<div id="root">` où React injecte l'application.

### `src/`

| Fichier | Rôle |
|---------|------|
| `index.js` | Point d'entrée. Importe React, `App`, les styles. Monte l'app dans `#root`. |
| `index.css` | Directives Tailwind + styles personnalisés (circuit-line, grid-pattern, etc.) |
| `App.js` | Composant racine. Gère l'état `showDevis`, enveloppe tout dans `AppProvider`, affiche tous les composants de page. |
| `App.css` | Règles CSS pour le mode clair (overrides selon `data-theme="light"`). |

### `src/context/`
- **AppContext.js** : fournit un "contexte" React pour partager **theme** et **lang** entre tous les composants sans passer des props à chaque niveau.

### `src/components/`
Chaque fichier exporte un composant React :

| Composant | Rôle |
|-----------|------|
| **Nav** | Navigation fixe, liens, bouton Devis, switch langue, switch thème |
| **Hero** | Section d'accueil, titre, CTA "Devis Gratuit" |
| **Services** | 6 cartes de services avec icônes |
| **Realisations** | 3 projets en grille |
| **About** | Texte + 4 statistiques |
| **Contact** | Titre + DevisForm ou bouton "Commencer devis" + coordonnées |
| **DevisForm** | Formulaire 7 étapes, envoi WhatsApp |
| **Footer** | Logo, copyright, lien mentions légales |

### `src/data/`
- **translations.js** : objet `{ fr: {...}, en: {...} }` avec tous les textes du portfolio.
- **devisTranslations.js** : mêmes clés pour le formulaire de devis.

### `src/utils/`
- **formatDevisWhatsApp.js** : fonction `formatDevisForWhatsApp(data, lang)` qui transforme l'objet `data` en texte formaté pour WhatsApp. Constante `WHATSAPP_PHONE` à configurer.

---

## Flux de données

### 1. Thème et langue (AppContext)

```
AppProvider (état: theme, lang)
    │
    ├── localStorage : sauvegarde theme et lang
    ├── document : data-theme, data-lang, lang
    │
    └── Tous les composants enfants peuvent utiliser useApp()
            → { theme, toggleTheme, lang, setLang }
```

### 2. Affichage du formulaire devis (App.js)

```
AppContent (état local: showDevis)
    │
    ├── openDevis() : setShowDevis(true) + scroll vers #contact
    ├── Nav reçoit onDevisClick={openDevis}
    ├── Hero reçoit onDevisClick={openDevis}
    │
    └── Contact reçoit :
            showDevis={showDevis}
            onShowDevis={() => setShowDevis(true)}
            onCloseDevis={() => setShowDevis(false)}
```

### 3. Formulaire devis (DevisForm.js)

```
État local : step (1-7), data (objet avec tous les champs)
    │
    ├── Étape 1-6 : bouton "Suivant" → step++
    ├── Étape 2-7 : bouton "Retour" → step--
    │
    └── Étape 7 : bouton "Envoyer via WhatsApp"
            → formatDevisForWhatsApp(data, lang)
            → window.open(wa.me/PHONE?text=...)
```

---

## Composants détaillés

### App.js

- **App** : enveloppe tout dans `AppProvider`.
- **AppContent** : contient la logique `showDevis`, le layout principal, et tous les composants de page.
- Utilise `useEffect` pour appliquer le thème stocké au chargement.

### AppContext.js

- `createContext()` : crée un contexte React.
- `AppProvider` : stocke `theme` et `lang`, les synchronise avec `localStorage` et l'attribut `data-theme` du HTML.
- `useApp()` : hook pour accéder au contexte depuis n'importe quel composant enfant.

### DevisForm.js

- **État** : `step` (1 à 7), `data` (objet regroupant tous les champs).
- **Fonction** `update(field, value)` : met à jour un champ de `data`.
- **Rendu conditionnel** : selon `step`, affiche un bloc de champs différent.
- ** handleSubmit** : à l'étape 7, formate le message, construit l'URL WhatsApp, ouvre un nouvel onglet.

### formatDevisWhatsApp.js

- Construit un message texte structuré à partir de `data`.
- Gère les libellés en français et en anglais.
- Retourne une chaîne prête à être passée dans `encodeURIComponent()` pour l’URL WhatsApp.

---

## Processus de devis WhatsApp

Le formulaire suit 7 étapes alignées sur le processus métier :

| Étape | Contenu |
|-------|---------|
| 1 | Informations générales : nom, adresse, type de bâtiment, surface, étages |
| 2 | Nature de l'intervention : complète/partielle, état actuel |
| 3 | Tableau électrique : monophasé/triphasé, emplacement |
| 4 | Points électriques : prises et points lumineux par pièce |
| 5 | Usages particuliers : climatisation, chauffe-eau, domotique, etc. |
| 6 | Contraintes : normes, finition, délais, pièces jointes |
| 7 | Récapitulatif et bouton "Envoyer via WhatsApp" |

**Envoi** : le message est formaté, encodé, et envoyé vers `https://wa.me/PHONE?text=MESSAGE`.

---

## Styles et thème

### Tailwind
- Fichiers scannés : `src/**/*.{js,jsx}`, `public/index.html`.
- Couleurs custom dans `tailwind.config.js` : `volt`, `spark`, `dark-circuit`, `wire`, `current`.
- Classe `font-display` pour Bebas Neue.

### Classes personnalisées (index.css)
- `circuit-line` : ligne dorée animée
- `grid-pattern` : grille en arrière-plan
- `electric-glow` / `electric-glow-hover` : effet lumineux doré
- `merge-card`, `perspective-3d`, `card-3d` : effets visuels

### Mode clair (App.css)
- Utilise `html[data-theme="light"]` pour surcharger couleurs et fonds.

---

## Personnalisation

### Changer le numéro WhatsApp

Dans `src/utils/formatDevisWhatsApp.js` :

```javascript
export const WHATSAPP_PHONE = '33612345678'; // Format international, sans +
```

### Modifier les textes

- **Portfolio** : `src/data/translations.js`
- **Formulaire devis** : `src/data/devisTranslations.js`

### Modifier les couleurs

Dans `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      volt: '#FFD700',      // Or principal
      spark: '#FFA500',     // Orange
      'dark-circuit': '#0a0e17',
      wire: '#1e293b',
      current: '#22d3ee',
    },
  },
},
```

---

## Commandes

| Commande | Description |
|----------|-------------|
| `npm start` | Lance le serveur de dev sur http://localhost:3000 |
| `npm run build` | Génère une version optimisée dans `build/` |
| `npm test` | Lance les tests Jest |

---

## Parcours de développement suggéré

1. **Lancer le projet** : `npm start`, naviguer sur le site.
2. **Ouvrir** `src/App.js` : comprendre la structure racine.
3. **Ouvrir** `src/context/AppContext.js` : comprendre theme/lang.
4. **Modifier** un texte dans `src/data/translations.js` : voir le résultat.
5. **Changer** une couleur dans `tailwind.config.js` : observer l’impact.
6. **Tester** le formulaire devis : remplir et envoyer sur WhatsApp.
7. **Ajouter** une nouvelle section : créer un composant et l’importer dans `App.js`.

---

## Ressources

- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Create React App](https://create-react-app.dev)
