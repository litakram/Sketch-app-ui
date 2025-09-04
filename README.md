# 🚀 Sketra - Plateforme IA de Création Artistique

## 🎨 Description du Projet

**Sketra** est une plateforme révolutionnaire qui transforme vos croquis en œuvres d'art animées grâce à l'intelligence artificielle. Conçue avec une esthétique futuriste et des couleurs orientées jeunesse, Sketra offre une expérience de création unique et immersive.

## ✨ Fonctionnalités Principales Implémentées

### 🏠 Page d'Accueil (index.html)
- ✅ **Hero Section** avec animations futuristes
- ✅ **Personnages animés** avec images IA
- ✅ **Bouton CTA** avec effets visuels
- ✅ **Section service** explicative
- ✅ **Formulaire de contact** interactif
- ✅ **Design responsive** adapté mobile/desktop
- ✅ **Animations CSS** avancées avec particules

### 🎨 Studio de Dessin (sketch.html)
- ✅ **Canvas HTML5** haute performance
- ✅ **Outils de Pinceau** (rond, carré, spray, texture)
- ✅ **Contrôle de taille** avec presets et slider
- ✅ **Épaisseur de trait** personnalisable
- ✅ **Sélecteur de couleurs** avec palette
- ✅ **Modes de fusion** avancés (12 modes disponibles)
- ✅ **Outils de remplissage** (pot de peinture, dégradé)
- ✅ **Formes géométriques** (rectangle, cercle, triangle, ligne, flèche, étoile)
- ✅ **Outil texte** avec polices personnalisables
- ✅ **Gestion d'arrière-plan** (couleur unie, dégradé, motifs)
- ✅ **Système de calques** avec contrôles de visibilité
- ✅ **Historique Undo/Redo** complet
- ✅ **Zoom et navigation** dans le canvas
- ✅ **Tailles de canvas** prédéfinies et personnalisées
- ✅ **Export PNG** des créations
- ✅ **Sauvegarde** locale des projets

### 🤖 Animation IA
- ✅ **Interface modale** pour paramètres IA
- ✅ **4 styles d'animation** (Fluide, Rebondissant, Glitch, Néon)
- ✅ **Contrôles d'intensité** et durée
- ✅ **Aperçu en temps réel** des effets
- ✅ **Application automatique** des animations

## 🎯 URLs et Navigation

### Points d'Entrée Principaux
- **/** ou **/index.html** - Page d'accueil avec hero section
- **/sketch.html** - Application de dessin complète

### Sections de Navigation
- **#accueil** - Hero section avec CTA principal
- **#service** - Description du fonctionnement
- **#contact** - Formulaire de contact et informations

## 🛠 Technologies Utilisées

### Frontend
- **HTML5 natif** avec canvas avancé
- **CSS3 natif** avec animations et dégradés
- **JavaScript natif** (ES6+) sans frameworks
- **Font Awesome** pour les icônes
- **Google Fonts** (Orbitron, Poppins)

### Fonctionnalités Techniques
- **Canvas 2D Context** pour le dessin
- **LocalStorage** pour la sauvegarde
- **Touch Events** pour les appareils tactiles
- **Responsive Design** avec media queries
- **Intersection Observer** pour animations au scroll
- **File API** pour l'export d'images

## 🎨 Palette de Couleurs (Orientée Jeunesse)

```css
--primary-neon: #00f5ff      /* Cyan électrique */
--secondary-neon: #ff0080    /* Rose électrique */
--accent-purple: #8b5cf6     /* Violet moderne */
--accent-yellow: #ffd700     /* Jaune doré */
--bg-dark: #0a0b1e          /* Bleu nuit */
--bg-darker: #050614        /* Noir spatial */
```

## 🚀 Structure des Fichiers

```
sketra/
├── index.html                 # Page d'accueil
├── sketch.html               # Application de dessin
├── css/
│   ├── style.css            # Styles page d'accueil
│   └── sketch.css           # Styles application dessin
├── js/
│   ├── main.js              # JavaScript page d'accueil
│   └── sketch.js            # JavaScript application dessin
├── images/
│   ├── hero-character-1.png # Personnage IA 1
│   ├── hero-character-2.png # Personnage IA 2
│   └── hero-character-3.png # Personnage IA 3
└── README.md                # Documentation
```

## 🎮 Utilisation de l'Application

### Démarrage Rapide
1. Ouvrir **index.html** dans un navigateur
2. Cliquer sur **"Commencer à Créer"**
3. Utiliser les outils de dessin disponibles
4. Sauvegarder ou exporter vos créations

### Outils de Dessin Disponibles

#### 🖌 Pinceaux
- **Rond** - Trait classique lisse
- **Carré** - Trait pixelisé
- **Spray** - Effet aérographe
- **Texture** - Motif répétitif

#### 🔧 Contrôles
- **Taille** : 1-100px avec presets S/M/L/XL
- **Épaisseur** : 1-20px
- **Couleurs** : Sélecteur + palette prédéfinie
- **Modes de fusion** : 12 modes disponibles

#### 📐 Formes
- Rectangle, Cercle, Triangle
- Ligne, Flèche, Étoile
- Style plein ou contour

#### 📝 Texte
- Polices : Arial, Helvetica, Times, Georgia, Verdana, Orbitron, Poppins
- Taille : 12-100px
- Style : Gras, Italique, Souligné

## 🎯 Fonctionnalités Non Implémentées

Les fonctionnalités suivantes nécessiteraient un backend serveur :

- ❌ **Génération IA réelle** des animations (simulation UI seulement)
- ❌ **Sauvegarde cloud** des projets
- ❌ **Partage social** des créations
- ❌ **Authentification utilisateur**
- ❌ **Galerie communautaire**
- ❌ **API IA** réelle pour transformation d'images

## 🔮 Prochaines Étapes Recommandées

### Phase 2 - Backend
1. **Serveur Node.js/Express** pour l'API
2. **Base de données** pour projets utilisateurs
3. **Intégration IA réelle** (OpenAI DALL-E, Stable Diffusion)
4. **Système d'authentification** complet
5. **Stockage cloud** des images

### Phase 3 - Fonctionnalités Avancées
1. **Collaboration temps réel** multi-utilisateurs
2. **Templates et presets** professionnels
3. **Export vidéo** des animations
4. **Marketplace** de pinceaux et textures
5. **Application mobile** native

## 🎨 Expérience Utilisateur

### Points Forts
- **Interface intuitive** avec tooltips
- **Animations fluides** et engageantes
- **Feedback visuel** constant
- **Design cohérent** sur tous les écrans
- **Performance optimisée** pour le web

### Optimisations Mobiles
- **Interface adaptive** pour écrans tactiles
- **Sidebar réorganisée** en mode mobile
- **Contrôles agrandis** pour les doigts
- **Particules réduites** pour les performances

## 🏆 Objectifs du Projet

Sketra vise à démocratiser la création artistique en rendant accessible à tous la transformation de simples croquis en œuvres d'art animées sophistiquées, le tout dans une interface moderne et engageante.

---

## 📋 Installation et Déploiement

### Développement Local
1. Cloner ou télécharger le projet
2. Ouvrir `index.html` dans un navigateur moderne
3. Aucune installation de dépendances requise

### Déploiement Production
Le projet est entièrement statique et peut être déployé sur :
- GitHub Pages
- Netlify
- Vercel
- Tout serveur web statique

---

**Sketra - L'avenir de la création artistique** ✨🎨🚀

*Créé avec ❤️ pour les créateurs de demain*