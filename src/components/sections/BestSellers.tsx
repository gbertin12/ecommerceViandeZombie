import Link from "next/link";
import { getBestSellers } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import BrutalistButton from "@/components/ui/BrutalistButton";

// TODO: Remplacer getBestSellers() par fetchProducts() depuis Supabase
// triés par ventes réelles — voir lib/supabase.ts

export default function BestSellers() {
  const bestSellers = getBestSellers(3);

  return (
    <section className="bg-[#f2ede6] border-b-4 border-[#0a0a0a] py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* En-tête de section */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-6 mb-14">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[#c41818] text-xs tracking-widest uppercase font-bold">
              ✕ SÉLECTION DU BOURREAU ✕
            </span>
            <h2 className="font-anton text-[#0a0a0a] text-[clamp(2.5rem,7vw,5rem)] uppercase leading-none tracking-tight">
              MEILLEURES
              <br />
              <span className="text-[#c41818]">VENTES</span>
            </h2>
          </div>

          {/* Bloc stats ironique */}
          <div className="sm:ml-auto flex flex-col gap-1 border-4 border-[#0a0a0a] bg-[#0a0a0a] p-4 rotate-[1deg]">
            <span className="font-mono text-[#c41818] text-[10px] tracking-widest uppercase">
              ⚠ TAUX DE SATISFACTION
            </span>
            <span className="font-anton text-[#f2ede6] text-4xl leading-none">
              98%
            </span>
            <span className="font-mono text-[#666666] text-[9px] tracking-wide">
              *Les 2% restants ne peuvent plus répondre.
            </span>
          </div>
        </div>

        {/* Grille produits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA vers catalogue */}
        <div className="flex flex-col items-center gap-4 mt-14 border-t-4 border-[#0a0a0a] pt-10">
          <p className="font-mono text-[#666666] text-sm tracking-wide text-center">
            Ce n&apos;est qu&apos;un aperçu. Le reste est encore pire.
          </p>
          <Link href="/catalogue">
            <BrutalistButton variant="primary" size="lg">
              VOIR TOUT LE CATALOGUE ✕
            </BrutalistButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
