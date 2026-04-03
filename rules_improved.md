# PROMPT — Projet E-commerce "H.S. Jerky" (Viande Humaine Séchée)

> Script à fournir à l'outil de génération. Projet scolaire fictif.

---

## 1. Rôle et Objectif

Tu es un développeur Full-Stack expert en React et Next.js. Ton objectif est de créer une application e-commerce MVP pour une marque fictive de viande humaine séchée appelée **"H.S. Jerky"** (Homo Sapiens Jerky).

Le design suit une **direction artistique Brutalist / Punk** : provocant, trash-chic, humour noir assumé. Le site doit choquer visuellement tout en restant fonctionnel et professionnel dans son UX.

---

## 2. Direction Artistique — Brutalist & Punk

### Palette de couleurs

| Rôle            | Couleur       | Usage                                      |
|-----------------|---------------|---------------------------------------------|
| Background      | `#f2ede6`     | Fond principal — blanc cassé / papier cru   |
| Accent primaire | `#c41818`     | Rouge sang — CTA, warnings, prix           |
| Texte principal | `#0a0a0a`     | Noir brut pour le texte                     |
| Texte secondaire| `#666666`     | Gris — sous-titres, descriptions            |
| Accent sombre   | `#1a1a1a`     | Noir profond — footer, navbar, cartes       |
| Alert / Warning | `#e8a012`     | Jaune warning — badges, notifications       |

### Typographie

- **Titres / Display** : `Anton` (Google Fonts) — ultra bold, condensée, majuscules. Effet brut et direct.
- **Corps de texte / UI** : `Space Mono` (Google Fonts) — monospace, donne un côté terminal / industriel.
- **Accents / Labels** : Tout en MAJUSCULES, letter-spacing large (`tracking-widest` en Tailwind).

### Principes de design

- **Mise en page cassée** : éléments légèrement en rotation (`rotate-[-1deg]`, `rotate-[2deg]`), asymétrie volontaire, chevauchements.
- **Bordures épaisses** : `border-4 border-black` partout, pas de border-radius (ou très peu). Angles durs.
- **Warnings ironiques** : bandeaux `⚠ WARNING ⚠` en rouge et blanc en haut des sections ou des cartes produit. Texte sarcastique.
- **Stickers / Badges** : éléments visuels façon tampons obliques ("INTERDIT", "LOT N°666", "100% ÉTHIQUE* *LOL") avec `transform: rotate(12deg)`.
- **Hover agressifs** : au survol, les éléments bougent, changent de couleur brutalement (pas de transitions douces), effet de "glitch" ou de décalage.
- **Fond texturé** : léger grain / bruit de fond sur le background pour un effet papier / zine imprimé.
- **Aucune image stock** : utiliser des placeholders stylisés en SVG inline (silhouettes, icônes brutes, formes géométriques) plutôt que des photos.

### Ton éditorial / Copywriting

Le ton est **humour noir, second degré, provocateur** :
- Slogan principal : **"100% méchants, 0% innocents"**
- Communication basée sur le "recyclage des criminels" et l'argument "écologique" (anti-gaspillage humain)
- Labels satiriques sur les produits : "Certifié justice sociale", "Nutriscore A (riche en protéines)"
- Descriptions produit décalées mais avec un vrai tableau nutritionnel sérieux
- Messages d'erreur et micro-copy en mode cynique ("Votre panier est vide. Comme votre conscience.")

---

## 3. Stack Technique

| Couche           | Technologie                                  |
|------------------|----------------------------------------------|
| Framework        | **Next.js 14+** (App Router)                 |
| Style            | **Tailwind CSS**                             |
| Backend / BDD    | **Supabase** (PostgreSQL + Supabase Auth)    |
| État (panier)    | **Zustand** (store persisté en localStorage) |
| Fonts            | Google Fonts (Anton + Space Mono)            |
| Icônes           | Lucide React                                 |
| Notifications    | Sonner (toast)                               |

---

## 4. Périmètre MVP (basé sur le Story Mapping)

Le MVP couvre 5 axes fonctionnels. Voici les features à implémenter pour chaque axe :

### 4.1 PROMOTION — Image de marque & communication

- **Hero header percutant** sur la Landing Page avec le slogan "100% méchants, 0% innocents" et un CTA vers le catalogue.
- **Section "Nos valeurs"** (3 blocs) avec les arguments de com' ironiques :
  - "Recyclage éthique" (icône recycle)
  - "Anti-gaspillage" (icône feuille)
  - "Protéines premium" (icône muscle/flamme)
- **Section "Meilleures ventes"** : 3 produits mis en avant avec leur mini-carte.
- **Bannière promotionnelle** : bande défilante ou bandeau fixe avec un message buzz/choc (ex: "NOUVEAU GOÛT : POLITICIEN FUMÉ — DISPONIBLE BIENTÔT").
- Le design de ces sections doit incarner la communication buzz/choc du projet.

### 4.2 DISCOVERY — Catalogue & fiches produit

- **Page Catalogue (`/catalogue`)** : grille affichant les **5 produits** avec photo (placeholder SVG), nom, prix, poids, et bouton "Ajouter au panier".
- **Mini Fiche Produit** : au clic sur un produit, page détaillée (`/produit/[id]`) avec :
  - Grande image placeholder (SVG stylisé brutaliste)
  - Nom, description (ton humoristique)
  - **Tableau des valeurs nutritionnelles** (calories, protéines, lipides, glucides, sel — valeurs réalistes pour du jerky)
  - Prix + sélecteur de quantité
  - Bouton "Ajouter au panier"
  - Badge de lot / versioning (ex: "Lot #042 — Batch 2026")
- **Versioning produit** : chaque produit affiche un numéro de lot/batch visible sur la fiche.

### 4.3 ACHAT — Panier, compte client & packaging

- **Page Panier (`/panier`)** :
  - Liste des articles avec image, nom, prix unitaire, quantité modifiable, sous-total par ligne
  - Calcul automatique du total
  - Bouton "Passer à la caisse" (redirige vers auth si non connecté)
  - Message cynique si panier vide
- **Compte Client — Authentification (`/auth`)** :
  - Page de connexion / inscription via Supabase Auth (email + mot de passe)
  - Design brutaliste pour le formulaire (bordures épaisses, labels en monospace)
  - Redirection post-login vers le panier ou la page précédente
- **Packaging** : sur la fiche produit, afficher une section "Packaging" décrivant visuellement le sachet (transportable, design brut, warning label).
- **SAV** : intégrer un lien / section "Contact SAV" dans le footer avec un formulaire minimal (nom, email, message) — peut être une simple modale.

### 4.4 CONSOMMATION — Infos nutritionnelles & présentation sachet

- **Informations nutritionnelles aux normes** : chaque fiche produit affiche un tableau nutritionnel complet et structuré (pour 100g et par sachet). Format standard européen.
- **Visuel sachet transportable** : sur la fiche produit, un composant SVG représentant le sachet avec le branding brutaliste (warning, nom du produit, poids, lot).

### 4.5 SUIVI — Satisfaction post-achat

- **Confirmation de commande** : page ou modale de confirmation après "achat" avec un message satirique ("Merci pour votre contribution à la justice. Votre colis sera expédié sous 48h.").
- **Formulaire de satisfaction** : un simple composant (étoiles ou emojis) demandant un retour après l'achat. Peut être affiché sur la page de confirmation.
- Prévoir un emplacement commenté dans le code pour un futur envoi d'email automatique post-achat (hors scope MVP, juste un `// TODO`).

---

## 5. Les 5 Produits (données mockées)

Créer un fichier `data/products.ts` avec ces 5 produits :

| ID  | Nom                       | Slug              | Prix   | Poids | Description courte                                                  | Lot      |
|-----|---------------------------|--------------------|--------|-------|----------------------------------------------------------------------|----------|
| 1   | Le Classique              | le-classique       | 12,99€ | 80g   | Notre best-seller. Tendre, savoureux, éthiquement discutable.        | #001-A   |
| 2   | L'Épicé                   | l-epice            | 13,99€ | 80g   | Pour ceux qui aiment quand ça brûle. Piment & paprika fumé.         | #002-B   |
| 3   | Le Fumé Miel              | le-fume-miel       | 14,99€ | 80g   | Doux comme un verdict clément. Miel & fumée de hêtre.               | #003-C   |
| 4   | Teriyaki Tokyo            | teriyaki-tokyo     | 14,99€ | 80g   | Inspiration japonaise. Soja, gingembre et zéro remords.              | #004-D   |
| 5   | Poivre Noir Édition       | poivre-noir        | 15,99€ | 80g   | Édition limitée. Trois poivres, un seul verdict : coupable de goût. | #005-E   |

Chaque produit doit aussi contenir :
- Un tableau nutritionnel réaliste (object `nutrition: { calories, proteines, lipides, glucides, sel }` — valeurs pour 100g)
- Un tableau `tags: string[]` (ex: `["best-seller", "épicé", "nouveau"]`)
- Un champ `badge: string` optionnel (ex: `"⚠ BEST-SELLER"`, `"NOUVEAU"`, `"ÉDITION LIMITÉE"`)

---

## 6. Architecture des fichiers

```
src/
├── app/
│   ├── layout.tsx              # Layout global (Navbar + Footer + font imports)
│   ├── page.tsx                # Landing Page
│   ├── catalogue/
│   │   └── page.tsx            # Page Catalogue
│   ├── produit/
│   │   └── [slug]/
│   │       └── page.tsx        # Fiche Produit dynamique
│   ├── panier/
│   │   └── page.tsx            # Page Panier
│   ├── auth/
│   │   └── page.tsx            # Connexion / Inscription
│   └── confirmation/
│       └── page.tsx            # Page de confirmation post-achat
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Barre de navigation (logo, liens, icône panier avec compteur)
│   │   ├── Footer.tsx          # Footer (liens, SAV, mentions satiriques)
│   │   └── MarqueeBanner.tsx   # Bandeau défilant promotionnel
│   ├── product/
│   │   ├── ProductCard.tsx     # Carte produit (catalogue)
│   │   ├── ProductGrid.tsx     # Grille de produits
│   │   ├── NutritionTable.tsx  # Tableau nutritionnel
│   │   ├── SachetVisual.tsx    # SVG du sachet / packaging
│   │   └── QuantitySelector.tsx# Sélecteur +/- quantité
│   ├── cart/
│   │   ├── CartItem.tsx        # Ligne d'article dans le panier
│   │   └── CartSummary.tsx     # Résumé total du panier
│   ├── auth/
│   │   └── AuthForm.tsx        # Formulaire login/signup
│   ├── ui/
│   │   ├── WarningBadge.tsx    # Badge ⚠ réutilisable
│   │   ├── StickerBadge.tsx    # Sticker oblique ("INTERDIT", "LOL", etc.)
│   │   ├── BrutalistButton.tsx # Bouton stylé brutaliste
│   │   └── SatisfactionForm.tsx# Mini formulaire de satisfaction post-achat
│   └── sections/
│       ├── HeroSection.tsx     # Hero de la landing page
│       ├── ValuesSection.tsx   # Section "Nos valeurs"
│       └── BestSellers.tsx     # Section meilleures ventes
├── data/
│   └── products.ts             # Données mockées des 5 produits
├── stores/
│   └── cartStore.ts            # Zustand store pour le panier
├── lib/
│   └── supabase.ts             # Client Supabase (config + helpers commentés)
└── types/
    └── index.ts                # Types TypeScript (Product, CartItem, etc.)
```

---

## 7. Composants clés — Spécifications détaillées

### Navbar (`Navbar.tsx`)
- **Logo** : texte "H.S." en Anton, avec un point rouge sang entre les lettres. Lien vers `/`.
- **Liens** : "CATALOGUE" et "À PROPOS" en Space Mono, uppercase, tracking-wide.
- **Icône panier** : icône Lucide `ShoppingCart` avec un badge compteur rouge si articles > 0. Le badge pulse à l'ajout d'un article.
- **Style** : fond `#1a1a1a`, texte `#f2ede6`, border-bottom épaisse en rouge.
- **Mobile** : menu hamburger brutaliste (trois barres épaisses).

### Bandeau défilant (`MarqueeBanner.tsx`)
- Bande horizontale qui défile en boucle, fond rouge `#c41818`, texte blanc en Anton.
- Messages : "NOUVEAU GOÛT : POLITICIEN FUMÉ ✕ 100% MÉCHANTS, 0% INNOCENTS ✕ LIVRAISON GRATUITE POUR LES RÉCIDIVISTES ✕"
- Vitesse d'animation CSS (pas de JS) avec `@keyframes marquee`.

### Hero Section (`HeroSection.tsx`)
- Titre massif en Anton : "VIANDE. HUMAINE. SÉCHÉE." empilé sur 3 lignes, légère rotation.
- Sous-titre en Space Mono : "Le snack qui a du mordant — depuis 2026"
- CTA : bouton brutaliste "VOIR LE CATALOGUE ✕" fond noir, texte blanc, hover en rouge.
- Éléments décoratifs : stickers SVG disposés autour ("⚠", "INTERDIT -18", "LOT N°666").
- Pas d'image : uniquement de la typo brute et des formes géométriques.

### Carte Produit (`ProductCard.tsx`)
- Fond `#f2ede6`, bordure noire épaisse.
- Zone image : placeholder SVG (fond gris avec silhouette abstraite + bandeau "⚠ WARNING ⚠" en haut).
- Nom du produit en Anton, prix en rouge sang.
- Petit badge oblique si applicable (ex: "BEST-SELLER" en rotation `12deg`).
- Bouton "AJOUTER ✕" — style brutaliste, bordure noire, hover inverse (fond noir, texte blanc).
- Au hover sur la carte : léger décalage de position (`translate`) + ombre portée brute (`shadow-[8px_8px_0_#0a0a0a]`).

### Tableau Nutritionnel (`NutritionTable.tsx`)
- Composant structuré affichant les valeurs pour 100g ET par sachet (80g).
- Design brutaliste : bordures épaisses, fond alternant lignes blanches et `#f2ede6`, typo Space Mono.
- En-tête avec bandeau "INFORMATIONS NUTRITIONNELLES" en style warning.
- Données réalistes de jerky (exemple pour 100g) :
  - Énergie : ~330 kcal
  - Protéines : ~55g
  - Lipides : ~5g
  - Glucides : ~15g
  - Sel : ~3g

### Visuel Sachet (`SachetVisual.tsx`)
- Composant SVG inline représentant un sachet de jerky vu de face.
- Le sachet reprend les codes brutalistes : bordures noires épaisses, bandeau "⚠ WARNING ⚠" en haut, nom du produit en Anton au centre, numéro de lot en bas.
- Taille responsive, affiché sur la fiche produit à côté ou au-dessus des infos.

---

## 8. Store Panier (`cartStore.ts` — Zustand)

```typescript
interface CartItem {
  productId: number;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  weight: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}
```

- Persisté en `localStorage` via le middleware Zustand `persist`.
- Toast notification (Sonner) à chaque ajout ("✕ [Nom du produit] ajouté au panier").

---

## 9. Supabase — Préparation

Pour le MVP, les produits sont en données mockées. Mais le code doit être prêt pour Supabase :

### `lib/supabase.ts`
- Initialiser le client Supabase avec les variables d'environnement `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Commenter les fonctions prévues :
  - `// TODO: fetchProducts() — remplacer le mock par un SELECT sur la table products`
  - `// TODO: fetchProductBySlug(slug) — pour la fiche produit`
  - `// TODO: createOrder(cart, userId) — insérer une commande`
  - `// TODO: sendSatisfactionFeedback(orderId, rating, comment)`

### Auth (`AuthForm.tsx`)
- Formulaire avec deux modes : "Connexion" et "Inscription" (toggle).
- Champs : email + mot de passe.
- Appels Supabase Auth : `supabase.auth.signInWithPassword()` et `supabase.auth.signUp()`.
- Messages d'erreur stylisés en mode brutaliste (bandeau rouge, typo mono).
- Après login réussi, redirection vers `/panier` ou page précédente.

---

## 10. Responsive & Accessibilité

- **Mobile-first** : le site doit être parfaitement utilisable sur mobile.
- **Breakpoints Tailwind** : `sm` (640px), `md` (768px), `lg` (1024px).
- La navbar passe en menu hamburger sous `md`.
- La grille catalogue passe de 3 colonnes (desktop) à 1 colonne (mobile).
- Les textes Anton massifs réduisent de taille sur mobile.
- Malgré le style brut, maintenir un contraste suffisant (WCAG AA) et des zones de clic larges (44px min).

---

## 11. Instructions pour la première itération

En résumé, pour cette première itération, génère :

1. **L'architecture complète** du projet Next.js avec la structure de fichiers décrite.
2. **Le fichier de données mockées** (`data/products.ts`) avec les 5 produits complets (descriptions, nutrition, tags, badges, lots).
3. **Les types TypeScript** (`types/index.ts`).
4. **Le layout global** (`layout.tsx`) avec Navbar, Footer, MarqueeBanner et les imports Google Fonts.
5. **La Landing Page** (`page.tsx`) avec HeroSection, ValuesSection, BestSellers.
6. **La Page Catalogue** (`catalogue/page.tsx`) avec la grille de ProductCards.
7. **La Fiche Produit** (`produit/[slug]/page.tsx`) avec NutritionTable, SachetVisual, QuantitySelector.
8. **La Page Panier** (`panier/page.tsx`) avec CartItem, CartSummary.
9. **Le store Zustand** (`stores/cartStore.ts`).
10. **La Page Auth** (`auth/page.tsx`) avec le formulaire — les appels Supabase peuvent être commentés/mockés.
11. **La Page Confirmation** (`confirmation/page.tsx`) avec message satirique et SatisfactionForm.
12. **Le client Supabase** (`lib/supabase.ts`) avec les TODO commentés.

Commente clairement dans le code les endroits où les appels Supabase remplaceront les données mockées. Assure-toi que **chaque composant** reflète la direction artistique Brutalist & Punk décrite ci-dessus. Le code doit être modulaire, typé, et prêt pour la production.