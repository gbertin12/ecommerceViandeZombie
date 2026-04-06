"use client";

import { useState } from "react";
import type { Product } from "@/types";
import FilterBar from "./FilterBar";
import ProductGrid from "./ProductGrid";

interface CatalogueClientProps {
  products: Product[];
}

export default function CatalogueClient({ products }: CatalogueClientProps) {
  const [filteredProducts, setFilteredProducts] = useState(products);

  return (
    <>
      <FilterBar products={products} onFilterChange={setFilteredProducts} />

      {/* ── Grille produits ── */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filteredProducts.length > 0 ? (
          <>
            <div className="mb-6 font-mono text-[#666666] text-sm">
              <span className="text-[#c41818] font-bold">
                {filteredProducts.length}
              </span>{" "}
              produit(s) trouvé(s) sur {products.length}
            </div>
            <ProductGrid products={filteredProducts} />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="font-anton text-[#0a0a0a] text-2xl uppercase tracking-tight mb-2">
              AUCUN PRODUIT
            </p>
            <p className="font-mono text-[#666666] text-sm">
              Affinez vos filtres pour voir nos délices
            </p>
          </div>
        )}
      </div>
    </>
  );
}
