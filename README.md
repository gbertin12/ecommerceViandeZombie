# H.S. Jerky — E-commerce Viande Séchée

> **⚠ WARNING ⚠** — Projet scolaire fictif. Contenu provocateur et humoristique noir. Pour adultes avertis uniquement.

Un site e-commerce MVP pour une marque fictive de viande humaine séchée appelée **"H.S. Jerky"** (Homo Sapiens Jerky). Design brutalist/punk avec humour noir assumé.

## 🚀 Technologies utilisées

- **Framework** : Next.js 14 (App Router)
- **Langage** : TypeScript
- **Styling** : Tailwind CSS
- **Base de données** : Supabase
- **State Management** : Zustand
- **Icônes** : Lucide React
- **Notifications** : Sonner

## 📋 Prérequis

- **Node.js** : Version 18+ (recommandé 20+)
- **npm** ou **yarn** ou **pnpm**
- **Git**
- **Supabase** : Compte gratuit pour la base de données

## 🛠️ Installation et configuration

### 1. Cloner le repository

```bash
git clone https://github.com/gbertin12/ecommerceViandeZombie.git
cd ecommerceViandeZombie
```

### 2. Installer les dépendances

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

### 3. Configuration des variables d'environnement

1. Copier le fichier d'exemple :
```bash
cp .env.local.example .env.local
```

2. Créer un projet Supabase :
   - Aller sur [supabase.com](https://supabase.com)
   - Créer un nouveau projet
   - Attendre que le projet soit prêt

3. Récupérer les clés dans Supabase :
   - Aller dans **Settings > API**
   - Copier l'**URL du projet** et la **clé anon public**

4. Modifier `.env.local` :
```env
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase_ici
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_ici
```

### 4. Configuration de la base de données (optionnel)

Le projet fonctionne actuellement avec des données mockées dans `src/data/products.ts`. Pour utiliser Supabase :

1. Créer les tables nécessaires dans Supabase
2. Modifier `src/lib/supabase.ts` pour les appels réels
3. Remplacer les imports mockés par les vraies fonctions

## 🚀 Lancement du projet

### Mode développement

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

Le serveur démarre sur [http://localhost:3000](http://localhost:3000)

### Build de production

```bash
npm run build
npm run start
# ou
yarn build && yarn start
# ou
pnpm build && pnpm start
```

## 📁 Structure du projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── catalogue/         # Page catalogue
│   ├── produit/[slug]/    # Pages produits individuelles
│   ├── panier/            # Page panier
│   └── confirmation/      # Page confirmation commande
├── components/            # Composants réutilisables
│   ├── ui/               # Composants UI de base
│   ├── product/          # Composants liés aux produits
│   ├── cart/             # Composants du panier
│   ├── layout/           # Layout (Navbar, Footer)
│   └── sections/         # Sections de page
├── data/                 # Données mockées
│   └── products.ts       # Catalogue de produits
├── lib/                  # Utilitaires et configurations
│   └── supabase.ts       # Configuration Supabase
├── stores/               # State management (Zustand)
│   └── cartStore.ts      # Store du panier
└── types/                # Types TypeScript
    └── index.ts          # Définitions de types
```

## 🎨 Direction artistique

### Palette de couleurs
- **Background** : `#f2ede6` (blanc cassé)
- **Accent primaire** : `#c41818` (rouge sang)
- **Texte principal** : `#0a0a0a` (noir brut)
- **Texte secondaire** : `#666666` (gris)
- **Accent sombre** : `#1a1a1a` (noir profond)

### Typographie
- **Titres** : Anton (Google Fonts) - ultra bold, condensée
- **Corps** : Space Mono (Google Fonts) - monospace industrielle

### Style
- **Brutalist/Punk** : éléments asymétriques, bordures épaisses, rotations légères
- **Humour noir** : contenu provocateur, warnings ironiques
- **UX fonctionnelle** : malgré le design trash, l'expérience utilisateur reste claire

## 📦 Scripts disponibles

```bash
npm run dev      # Démarre le serveur de développement
npm run build    # Build de production
npm run start    # Démarre le serveur de production
npm run lint     # Vérification du code avec ESLint
```

## 🔧 Développement

### Ajouter un nouveau produit

1. Ajouter les images dans `public/images/`
2. Modifier `src/data/products.ts` pour ajouter le produit
3. Les images s'afficheront automatiquement sur le catalogue et la page produit

### Personnalisation du style

- Modifier `tailwind.config.ts` pour les couleurs/thèmes
- Les composants utilisent des classes Tailwind pour le styling
- Le design suit une approche "mobile-first"

## 🚨 Warnings et considérations

- **Contenu sensible** : Ce projet contient du contenu humoristique noir et provocateur
- **Usage éducatif** : Projet scolaire fictif uniquement
- **Pas de production** : Ne pas utiliser en production réelle

## 📝 Licence

Projet éducatif - Tous droits réservés.

---

**"100% méchants, 0% innocents"** — H.S. Jerky</content>
<parameter name="filePath">c:\Users\desja\Desktop\ecommerceViandeZombie\README.md