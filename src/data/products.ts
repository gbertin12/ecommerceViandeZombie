import type { Product } from "@/types";

// TODO: Remplacer ce mock par un appel Supabase — voir lib/supabase.ts fetchProducts()

export const products: Product[] = [
  {
    id: 1,
    name: "Le Classique",
    slug: "le-classique",
    price: 12.99,
    weight: "80g",
    shortDescription:
      "Notre best-seller. Tendre, savoureux, éthiquement discutable.",
    longDescription:
      "Le Classique, c'est l'entrée en matière. La recette fondatrice. Celui qui a mis H.S. Jerky sur la carte — et les autres sous terre. Marinade sèche traditionnelle, séchage lent à basse température, sélection rigoureuse du muscle. Aucune question n'a été posée lors de la production. Certifié \"Justice Rendue\".",
    lot: "#001-A",
    nutrition: {
      calories: 325,
      proteines: 56,
      lipides: 5,
      glucides: 12,
      sel: 2.8,
    },
    tags: ["best-seller", "classique", "sans-épices"],
    badge: "⚠ BEST-SELLER",
    ingredients: [
      "Viande (origine certifiée)",
      "Sel de mer",
      "Poivre noir",
      "Sauce Worcestershire",
      "Ail en poudre",
      "Oignon en poudre",
    ],
  },
  {
    id: 2,
    name: "L'Épicé",
    slug: "l-epice",
    price: 13.99,
    weight: "80g",
    shortDescription:
      "Pour ceux qui aiment quand ça brûle. Piment & paprika fumé.",
    longDescription:
      "L'Épicé ne pardonne pas. Comme le système judiciaire dont il est issu, il frappe fort et laisse des traces. Piment de Cayenne, paprika fumé espagnol, poivre de Sichuan — une trinity infernale pour les palais sans pitié. Chaque bouchée est une sentence. Nutriscore A. Tribunal B.",
    lot: "#002-B",
    nutrition: {
      calories: 318,
      proteines: 54,
      lipides: 5.5,
      glucides: 11,
      sel: 3.1,
    },
    tags: ["épicé", "piment", "populaire"],
    badge: "🌶 CHAUD DEVANT",
    ingredients: [
      "Viande (origine certifiée)",
      "Piment de Cayenne",
      "Paprika fumé",
      "Poivre de Sichuan",
      "Sel de mer",
      "Vinaigre de cidre",
      "Ail",
    ],
  },
  {
    id: 3,
    name: "Le Fumé Miel",
    slug: "le-fume-miel",
    price: 14.99,
    weight: "80g",
    shortDescription: "Doux comme un verdict clément. Miel & fumée de hêtre.",
    longDescription:
      "Pour les âmes sensibles qui ont quand même commandé. Le Fumé Miel est notre paradoxe éthique préféré : doux en bouche, trouble sur le plan moral. Fumée froide de hêtre pendant 6 heures, enrobage miel-balsamique, finition poivre blanc. Un jerky qui fait l'unanimité — ce que ses ingrédients n'ont pas toujours réussi à faire de leur vivant.",
    lot: "#003-C",
    nutrition: {
      calories: 342,
      proteines: 52,
      lipides: 4.8,
      glucides: 18,
      sel: 2.5,
    },
    tags: ["sucré-salé", "fumé", "premium"],
    badge: "NOUVEAU",
    ingredients: [
      "Viande (origine certifiée)",
      "Miel de fleurs",
      "Vinaigre balsamique",
      "Fumée de hêtre (arôme naturel)",
      "Sel",
      "Poivre blanc",
      "Romarin",
    ],
  },
  {
    id: 4,
    name: "Teriyaki Tokyo",
    slug: "teriyaki-tokyo",
    price: 14.99,
    weight: "80g",
    shortDescription:
      "Inspiration japonaise. Soja, gingembre et zéro remords.",
    longDescription:
      "Le Teriyaki Tokyo, c'est notre collaboration internationale. Soja fermenté, gingembre frais, mirin et une pointe de sésame torréfié. Le résultat d'un échange culturel que personne n'a demandé mais que tout le monde apprécie. Umami maximal, éthique minimale. Export refusé au Japon pour des raisons diplomatiques non précisées.",
    lot: "#004-D",
    nutrition: {
      calories: 310,
      proteines: 53,
      lipides: 4.2,
      glucides: 16,
      sel: 3.4,
    },
    tags: ["asiatique", "umami", "sans-gluten"],
    badge: undefined,
    ingredients: [
      "Viande (origine certifiée)",
      "Sauce soja (sans gluten)",
      "Mirin",
      "Gingembre frais",
      "Ail",
      "Sésame torréfié",
      "Huile de sésame",
    ],
  },
  {
    id: 5,
    name: "Poivre Noir Édition",
    slug: "poivre-noir",
    price: 15.99,
    weight: "80g",
    shortDescription:
      "Édition limitée. Trois poivres, un seul verdict : coupable de goût.",
    longDescription:
      "L'Édition Limitée pour les connaisseurs. Poivre noir de Tellicherry, poivre de Madagascar et poivre long de Java — une assemblée de poivres aussi rare que les acquittements dans notre chaîne d'approvisionnement. Marinade minimaliste pour laisser parler les matières premières. 200 sachets par lot. Aucun remplaçant prévu.",
    lot: "#005-E",
    nutrition: {
      calories: 330,
      proteines: 57,
      lipides: 4.5,
      glucides: 10,
      sel: 2.9,
    },
    tags: ["édition-limitée", "gourmet", "poivre"],
    badge: "⚡ ÉDITION LIMITÉE",
    ingredients: [
      "Viande (origine certifiée)",
      "Poivre noir Tellicherry",
      "Poivre de Madagascar",
      "Poivre long de Java",
      "Sel de guérande",
      "Sauce Worcestershire",
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Récupère un produit par son slug. */
// TODO: Remplacer par fetchProductBySlug(slug) depuis Supabase — voir lib/supabase.ts
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Récupère les N meilleures ventes (produits avec tag best-seller en premier). */
// TODO: Remplacer par une requête Supabase triée par ventes réelles
export function getBestSellers(count = 3): Product[] {
  const withBadge = products.filter((p) => p.badge);
  const rest = products.filter((p) => !p.badge);
  return [...withBadge, ...rest].slice(0, count);
}
