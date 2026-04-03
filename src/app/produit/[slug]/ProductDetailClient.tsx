"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, ArrowLeft, Package, ChefHat, Tag } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { Product } from "@/types";
import SachetVisual from "@/components/product/SachetVisual";
import NutritionTable from "@/components/product/NutritionTable";
import QuantitySelector from "@/components/product/QuantitySelector";
import BrutalistButton from "@/components/ui/BrutalistButton";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <div className="min-h-screen bg-[#f2ede6]">

      {/* ── Fil d'Ariane ── */}
      <div className="border-b-4 border-[#0a0a0a] bg-[#f2ede6] px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2 flex-wrap">
          <Link
            href="/catalogue"
            className="flex items-center gap-1.5 font-mono text-[#666666] text-xs tracking-widest uppercase hover:text-[#c41818]"
          >
            <ArrowLeft size={14} strokeWidth={2.5} />
            CATALOGUE
          </Link>
          <span className="font-mono text-[#0a0a0a] text-xs">✕</span>
          <span className="font-mono text-[#0a0a0a] text-xs tracking-widest uppercase font-bold">
            {product.name}
          </span>

          {/* Badge de lot */}
          <div className="ml-auto flex items-center gap-2 border-4 border-[#0a0a0a] bg-[#0a0a0a] px-3 py-1">
            <span className="font-mono text-[#c41818] text-[10px] tracking-widest uppercase font-bold">
              LOT {product.lot}
            </span>
          </div>
        </div>
      </div>

      {/* ── Layout principal 2 colonnes ── */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* ═══ COLONNE GAUCHE — Sachet visuel ═══ */}
          <div className="flex flex-col gap-6">

            {/* Badge oblique */}
            {product.badge && (
              <div className="relative self-start">
                <div
                  className="bg-[#c41818] border-4 border-[#0a0a0a] px-4 py-1.5 shadow-[4px_4px_0_#0a0a0a] inline-block"
                  style={{ transform: "rotate(-2deg)" }}
                >
                  <span className="font-mono font-bold text-[#f2ede6] text-sm tracking-widest uppercase">
                    {product.badge}
                  </span>
                </div>
              </div>
            )}

            {/* SVG Sachet */}
            <div className="border-4 border-[#0a0a0a] bg-[#1a1a1a] p-6 shadow-[10px_10px_0_#0a0a0a]">
              <SachetVisual product={product} />
            </div>

            {/* Section packaging */}
            <div className="border-4 border-[#0a0a0a] bg-[#f2ede6]">
              <div className="flex items-center gap-3 border-b-4 border-[#0a0a0a] bg-[#0a0a0a] px-4 py-2">
                <Package size={14} className="text-[#c41818]" strokeWidth={2.5} />
                <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
                  PACKAGING & LIVRAISON
                </span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                {[
                  ["Format", "Sachet refermable 80g"],
                  ["Conditionnement", "Atmosphère modifiée (MAP)"],
                  ["Conservation", "12 mois à T° ambiante"],
                  ["Livraison", "48h — emballage discret"],
                  ["Certifications", "Justice Rendue™, Nutriscore A"],
                ].map(([key, val]) => (
                  <div key={key} className="flex items-start gap-3 border-b border-[#e0dbd2] pb-2 last:border-0 last:pb-0">
                    <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase w-28 shrink-0 pt-0.5">
                      {key}
                    </span>
                    <span className="font-mono text-[#0a0a0a] text-xs">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ═══ COLONNE DROITE — Infos produit ═══ */}
          <div className="flex flex-col gap-8">

            {/* En-tête produit */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[#0a0a0a] text-[9px] tracking-widest uppercase border-2 border-[#0a0a0a] px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="font-anton text-[#0a0a0a] text-[clamp(2.5rem,8vw,5rem)] uppercase leading-none tracking-tight">
                {product.name}
              </h1>

              <p className="font-mono text-[#666666] text-sm leading-relaxed border-l-4 border-[#c41818] pl-4">
                {product.longDescription}
              </p>
            </div>

            {/* Prix */}
            <div className="border-4 border-[#0a0a0a] bg-[#0a0a0a] px-5 py-4 flex items-center justify-between shadow-[6px_6px_0_#c41818]">
              <div className="flex flex-col">
                <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
                  PRIX UNITAIRE
                </span>
                <span className="font-anton text-[#c41818] text-5xl leading-none">
                  {product.price.toFixed(2)}€
                </span>
                <span className="font-mono text-[#666666] text-[10px] tracking-wide">
                  {product.weight} — lot {product.lot}
                </span>
              </div>
              <div className="text-right">
                <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase block">
                  TOTAL
                </span>
                <span className="font-anton text-[#f2ede6] text-3xl leading-none">
                  {totalPrice}€
                </span>
              </div>
            </div>

            {/* Sélecteur quantité + CTA */}
            <div className="flex flex-col gap-4 border-4 border-[#0a0a0a] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[#0a0a0a] text-xs tracking-widest uppercase font-bold">
                  QUANTITÉ
                </span>
                <QuantitySelector
                  value={quantity}
                  onChange={setQuantity}
                  min={1}
                  max={20}
                />
              </div>

              <BrutalistButton
                variant="danger"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-3"
              >
                <ShoppingCart size={18} strokeWidth={2.5} />
                AJOUTER AU PANIER ✕
              </BrutalistButton>

              <p className="font-mono text-[#666666] text-[10px] tracking-wide text-center">
                Stock limité. Approvisionnement soumis aux décisions judiciaires.
              </p>
            </div>

            {/* Ingrédients */}
            <div className="border-4 border-[#0a0a0a]">
              <div className="flex items-center gap-3 border-b-4 border-[#0a0a0a] bg-[#0a0a0a] px-4 py-2">
                <ChefHat size={14} className="text-[#c41818]" strokeWidth={2.5} />
                <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
                  INGRÉDIENTS
                </span>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="font-mono text-[#0a0a0a] text-[10px] border-2 border-[#0a0a0a] px-2 py-1"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-[#666666] text-[9px] mt-3 tracking-wide">
                  Peut contenir des traces de <span className="text-[#c41818]">remords</span>. Fabriqué dans un atelier traitant des questions éthiques non résolues.
                </p>
              </div>
            </div>

            {/* Tableau nutritionnel */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Tag size={14} className="text-[#0a0a0a]" strokeWidth={2.5} />
                <span className="font-mono font-bold text-[#0a0a0a] text-[10px] tracking-widest uppercase">
                  VALEURS NUTRITIONNELLES
                </span>
              </div>
              <NutritionTable nutrition={product.nutrition} sachetWeight={80} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
