import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  /** Message affiché si la liste est vide */
  emptyMessage?: string;
}

export default function ProductGrid({
  products,
  emptyMessage = "Aucun produit disponible. La chaîne d'approvisionnement est momentanément interrompue.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border-4 border-[#0a0a0a] bg-[#f2ede6] p-12 text-center shadow-[8px_8px_0_#0a0a0a]">
        <p className="font-anton text-[#c41818] text-3xl uppercase mb-3">
          STOCK ÉPUISÉ
        </p>
        <p className="font-mono text-[#666666] text-sm tracking-wide">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
