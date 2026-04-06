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
    images: [
      "/images/le-classique-1.png",
      "/images/le-classique-2.png",
    ],
    provenance: {
      type: "Braqueur de banque retraité",
      detail: "Muscle de pro. Saveur acquise en taule. Maintenant calme, mais tendre.",
      region: "8ème arrondissement, Paris",
      annee: "2024",
    },
    deli: {
      name: "Le Tartare du Condamné",
      emoji: "🥩",
      description: "Le Classique émietté à la main sur toast de seigle grillé. Simple. Direct. Sans appel.",
      steps: [
        "Griller 2 tranches de pain de seigle à la poêle sèche jusqu'à coloration brute.",
        "Émietter grossièrement Le Classique en morceaux irréguliers.",
        "Déposer quelques câpres, lamelles d'oignon rouge cru et une pointe de moutarde de Dijon.",
        "Finir d'un filet d'huile d'olive et fleur de sel. Servir immédiatement.",
      ],
      time: "5 MIN",
      difficulty: "FACILE",
    },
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
    images: [
      "/images/lepice-1.png",
      "/images/lepice-2.png",
    ],
    provenance: {
      type: "Dealer international",
      detail: "Milieu chaud, goût de brûlé. La rue, ça forge le caractère.",
      region: "Quartier Nord, Marseille",
      annee: "2025",
    },
    deli: {
      name: "Le Ramen du Châtiment",
      emoji: "🍜",
      description: "Bouillon miso fumé, œuf mollet, L'Épicé en lamelles. Une sentence en trois actes.",
      steps: [
        "Porter 400ml de bouillon de poulet à ébullition. Dissoudre 1 c.s. de miso blanc.",
        "Cuire des nouilles ramen 3 min. Faire un œuf mollet 6 min 30 en eau bouillante.",
        "Verser le bouillon sur les nouilles. Disposer L'Épicé en fines lamelles en surface.",
        "Couper l'œuf en deux, ajouter quelques gouttes d'huile de sésame et ciboulette ciselée.",
      ],
      time: "15 MIN",
      difficulty: "INTERMÉDIAIRE",
    },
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
    images: [
      "/images/miel-fume-1.png",
      "/images/miel-fume-2.png",
    ],
    provenance: {
      type: "Politicien véreux",
      detail: "Doux en surface, fumeux dans l'âme. Goût de promesse non tenue.",
      region: "Assemblée Nationale, Paris",
      annee: "2022",
    },
    deli: {
      name: "La Planche de l'Absolution",
      emoji: "🧀",
      description: "Plateau charcuterie-fromagerie pour absoudre vos convives. Le Fumé Miel en vedette.",
      steps: [
        "Disposer sur une planche en bois : brie coulant, comté 18 mois, noix de cajou grillées.",
        "Ajouter une coupelle de miel de châtaignier et quelques raisins secs à l'Armagnac.",
        "Déposer Le Fumé Miel en éventail au centre — il doit être visible en premier.",
        "Servir avec des crackers au sésame et une poire en quartiers. Aucune explication nécessaire.",
      ],
      time: "10 MIN",
      difficulty: "FACILE",
    },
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
    images: [
      "/images/teriyaki-1.png",
      "/images/teriyaki-2.png",
    ],
    provenance: {
      type: "Boss yakuza actif",
      detail: "Importé clandestinement. Zéro remords, umami maximal.",
      region: "Shinjuku, Tokyo",
      annee: "2025",
    },
    deli: {
      name: "L'Onigiri de la Honte",
      emoji: "🍙",
      description: "Triangle de riz vinaigré fourré au Teriyaki Tokyo. Emballage nori. Honte facultative.",
      steps: [
        "Cuire 200g de riz japonais. Assaisonner avec 2 c.s. de vinaigre de riz, 1 c.c. de sucre, sel.",
        "Émietter finement le Teriyaki Tokyo. Mélanger avec une pointe de mayo et sésame torréfié.",
        "Former un triangle de riz avec les mains mouillées. Creuser un puits, farcir, refermer.",
        "Envelopper d'une bande de nori croustillant. Parsemer de graines de sésame. Servir froid.",
      ],
      time: "20 MIN",
      difficulty: "INTERMÉDIAIRE",
    },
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
    images: [
      "/images/poivre-1.png",
      "/images/poivre-2.png",
    ],
    provenance: {
      type: "Meurtrier en série",
      detail: "Édition limitée pour raison évidente. Intense. Sans pitié.",
      region: "Pénitencier de Fresnes",
      annee: "2023",
    },
    deli: {
      name: "Le Carpaccio du Verdict",
      emoji: "🫒",
      description: "Fines lamelles de Poivre Noir sur lit de roquette. Trois poivres, un verdict sans appel.",
      steps: [
        "Disposer généreusement de la roquette sauvage sur une assiette plate froide.",
        "Trancher finement le Poivre Noir Édition — couteau bien aiguisé, gestes assurés.",
        "Draper les lamelles sur la roquette. Ajouter des copeaux de parmesan 24 mois.",
        "Finir d'un filet d'huile d'olive extra-vierge, zeste de citron jaune et poivre concassé au mortier.",
      ],
      time: "8 MIN",
      difficulty: "EXPERT",
    },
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
