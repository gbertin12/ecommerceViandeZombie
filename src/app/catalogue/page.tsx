import type { Metadata } from "next";
import { products } from "@/data/products";
import ProductGrid from "@/components/product/ProductGrid";

// TODO: Remplacer par fetchProducts() depuis Supabase — voir lib/supabase.ts

export const metadata: Metadata = {
  title: "CATALOGUE — H.S. Jerky",
  description:
    "Parcourez nos 5 saveurs de viande humaine séchée. Certifiées, numérotées, éthiquement douteuses.",
};

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-[#f2ede6]">

      {/* ── En-tête de page ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">

          {/* Bandeau WARNING */}
          <div className="inline-flex items-center gap-3 bg-[#c41818] border-4 border-[#f2ede6] px-4 py-1.5 self-start rotate-[-1deg]">
            <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
              ⚠ WARNING ⚠
            </span>
            <span className="font-mono text-[#f2ede6] text-xs tracking-wide uppercase">
              Contenu perturbant. Pour adultes avertis uniquement.
            </span>
          </div>

          {/* Titre */}
          <h1 className="font-anton text-[#f2ede6] text-[clamp(3.5rem,12vw,8rem)] uppercase leading-none tracking-tight">
            CATALOGUE
          </h1>

          {/* Sous-titre + compteur */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <p className="font-mono text-[#666666] text-sm tracking-wide border-l-4 border-[#c41818] pl-4">
              Sélection rigoureuse. Processus de fabrication certifié.<br />
              <span className="text-[#f2ede6]">
                Aucune question ne sera posée lors du passage en caisse.
              </span>
            </p>
            <div className="sm:ml-auto flex items-center gap-2 border-4 border-[#c41818] px-4 py-2">
              <span className="font-anton text-[#c41818] text-3xl leading-none">
                {products.length}
              </span>
              <span className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase leading-tight">
                PRODUITS<br />DISPONIBLES
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Barre de filtre fictive (UX décorative) ── */}
      <div className="border-b-4 border-[#0a0a0a] bg-[#f2ede6] px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
          <span className="font-mono text-[#0a0a0a] text-[10px] tracking-widest uppercase font-bold">
            TRIER PAR :
          </span>
          {["POPULARITÉ", "PRIX ↑", "PRIX ↓", "NOUVEAUTÉS"].map((label) => (
            <button
              key={label}
              className="font-mono text-[#666666] text-[10px] tracking-widest uppercase border-2 border-[#666666] px-3 py-1 hover:border-[#c41818] hover:text-[#c41818] first-of-type:border-[#0a0a0a] first-of-type:text-[#0a0a0a] first-of-type:bg-[#0a0a0a] first-of-type:text-[#f2ede6]"
              aria-label={`Trier par ${label}`}
            >
              {label}
            </button>
          ))}
          <span className="font-mono text-[#c41818] text-[10px] tracking-widest uppercase ml-auto hidden sm:inline">
            {products.length} RÉSULTATS
          </span>
        </div>
      </div>

      {/* ── Grille produits ── */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ProductGrid products={products} />
      </div>

      {/* ── Pied de catalogue ── */}
      <div className="border-t-4 border-[#0a0a0a] bg-[#0a0a0a] px-4 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[#666666] text-xs tracking-wide text-center sm:text-left">
            Tous nos produits sont livrés sous 48h dans un emballage discret.<br />
            <span className="text-[#c41818]">* "Discret" est relatif à votre définition du crime.</span>
          </p>
          <div className="border-4 border-[#c41818] px-4 py-2 rotate-[1deg]">
            <span className="font-mono text-[#f2ede6] text-[10px] tracking-widest uppercase">
              LOT N°666 — SÉRIE LIMITÉE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
