// ─── Nutrition ────────────────────────────────────────────────────────────────

export interface NutritionInfo {
  /** kcal pour 100g */
  calories: number;
  /** grammes pour 100g */
  proteines: number;
  /** grammes pour 100g */
  lipides: number;
  /** grammes pour 100g */
  glucides: number;
  /** grammes pour 100g */
  sel: number;
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  slug: string;
  /** Prix en euros (ex: 12.99) */
  price: number;
  /** Poids du sachet (ex: "80g") */
  weight: string;
  /** Description courte (1-2 phrases, ton humoristique) */
  shortDescription: string;
  /** Description longue pour la fiche produit */
  longDescription: string;
  /** Numéro de lot (ex: "#001-A") */
  lot: string;
  /** Tableau nutritionnel pour 100g */
  nutrition: NutritionInfo;
  /** Tags pour le filtrage / affichage */
  tags: string[];
  /** Badge optionnel affiché sur la carte (ex: "⚠ BEST-SELLER") */
  badge?: string;
  /** Ingrédients listés */
  ingredients: string[];
  /** Photos produit (optionnel — chemin dans /public/images/) */
  images?: string[];
  /** Provenance fictive — profil humoristique de la "source" */
  provenance: {
    type: string;       // ex: "Escort de luxe"
    detail: string;     // phrase courte cynique
    region: string;     // origine géographique fictive
    annee: string;      // "millésime"
  };
  /** Déli signature — recette mise en avant sur la fiche produit */
  deli: {
    name: string;
    emoji: string;
    description: string;
    steps: string[];
    time: string;
    difficulty: "FACILE" | "INTERMÉDIAIRE" | "EXPERT";
  };
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  weight: string;
  images?: string[];
}

export interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export type AuthMode = "login" | "signup";

export interface AuthFormData {
  email: string;
  password: string;
}

// ─── Satisfaction ─────────────────────────────────────────────────────────────

export interface SatisfactionFeedback {
  orderId?: string;
  rating: number; // 1-5
  comment?: string;
}

// ─── Order ────────────────────────────────────────────────────────────────────

export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  totalPrice: number;
  createdAt: string;
  status: "pending" | "confirmed" | "shipped" | "delivered";
}
