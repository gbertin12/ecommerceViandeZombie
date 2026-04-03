"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, ArrowLeft, Package, ChefHat, Tag, Clock, Flame } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { Product } from "@/types";
import SachetVisual from "@/components/product/SachetVisual";
import NutritionTable from "@/components/product/NutritionTable";
import QuantitySelector from "@/components/product/QuantitySelector";
import BrutalistButton from "@/components/ui/BrutalistButton";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const hasImages = product.images && product.images.length > 0;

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

            {/* ── Galerie photos ou SVG sachet selon disponibilité ── */}
            {hasImages && product.images ? (
              <div className="flex flex-col gap-3">
                {/* Image principale */}
                <div className="border-4 border-[#0a0a0a] shadow-[10px_10px_0_#0a0a0a] overflow-hidden bg-[#0a0a0a] aspect-[4/3] relative">
                  <Image
                    src={product.images[activeImg]}
                    alt={`${product.name} — photo ${activeImg + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                  {/* Bandeau WARNING superposé */}
                  <div className="absolute top-0 left-0 right-0 bg-[#c41818] border-b-4 border-[#0a0a0a] py-1.5 flex items-center justify-center gap-3">
                    <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
                      ⚠ WARNING — CLASSIFIED JERKY™
                    </span>
                  </div>
                </div>

                {/* Miniatures */}
                {product.images.length > 1 && (
                  <div className="flex gap-3">
                    {product.images.map((src, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={[
                          "relative w-24 h-24 border-4 overflow-hidden shrink-0",
                          activeImg === i
                            ? "border-[#c41818] shadow-[4px_4px_0_#c41818]"
                            : "border-[#0a0a0a] shadow-[4px_4px_0_#0a0a0a] opacity-60 hover:opacity-100",
                        ].join(" ")}
                        aria-label={`Photo ${i + 1}`}
                      >
                        <Image
                          src={src}
                          alt={`${product.name} miniature ${i + 1}`}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="border-4 border-[#0a0a0a] bg-[#1a1a1a] p-6 shadow-[10px_10px_0_#0a0a0a]">
                <SachetVisual product={product} />
              </div>
            )}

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

              {/* ── Provenance — bien mis en avant ── */}
              <div className="border-4 border-[#0a0a0a] bg-[#0a0a0a] shadow-[6px_6px_0_#c41818]">
                <div className="border-b-2 border-[#1a1a1a] px-4 py-1.5 flex items-center gap-2">
                  <span className="font-mono text-[#c41818] text-[9px] tracking-widest uppercase font-bold">
                    ⚠ ORIGINE CERTIFIÉE
                  </span>
                </div>
                <div className="px-4 py-4 flex flex-col gap-3">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="font-anton text-[#f2ede6] text-3xl uppercase leading-none">
                      {product.provenance.type}
                    </span>
                    <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
                      MILLÉSIME {product.provenance.annee}
                    </span>
                  </div>
                  <p className="font-mono text-[#999999] text-xs leading-relaxed italic">
                    &ldquo;{product.provenance.detail}&rdquo;
                  </p>
                  <div className="flex items-center gap-2 border-t-2 border-[#1a1a1a] pt-3">
                    <span className="font-mono text-[#666666] text-[9px] tracking-widest uppercase">
                      Région :
                    </span>
                    <span className="font-mono text-[#c41818] text-[10px] font-bold tracking-wide">
                      {product.provenance.region}
                    </span>
                  </div>
                </div>
              </div>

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

      {/* ══════════════════════════════════════════════════════════
          ── SECTION DÉLI — pleine largeur, bien mise en avant ──
          ══════════════════════════════════════════════════════════ */}
      <div className="border-t-4 border-[#0a0a0a] bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 py-12">

          {/* Label section */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-8 bg-[#c41818]" />
            <span className="font-mono font-bold text-[#c41818] text-[10px] tracking-widest uppercase">
              DÉLI SIGNATURE
            </span>
            <div className="h-1 flex-1 bg-[#1a1a1a]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            {/* Gauche — titre + description + meta */}
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-5">
                <span
                  className="text-6xl sm:text-7xl leading-none select-none"
                  role="img"
                  aria-label={product.deli.name}
                >
                  {product.deli.emoji}
                </span>
                <div className="flex flex-col gap-2">
                  <h2 className="font-anton text-[#f2ede6] text-[clamp(1.8rem,5vw,3.5rem)] uppercase leading-none tracking-tight">
                    {product.deli.name}
                  </h2>
                  <p className="font-mono text-[#666666] text-sm leading-relaxed">
                    {product.deli.description}
                  </p>
                </div>
              </div>

              {/* Meta — temps + difficulté */}
              <div className="flex gap-4">
                <div className="flex items-center gap-2 border-4 border-[#1a1a1a] bg-[#1a1a1a] px-4 py-2">
                  <Clock size={14} className="text-[#c41818]" strokeWidth={2.5} />
                  <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
                    {product.deli.time}
                  </span>
                </div>
                <div className={[
                  "flex items-center gap-2 border-4 px-4 py-2",
                  product.deli.difficulty === "EXPERT"
                    ? "border-[#c41818] bg-[#c41818]"
                    : product.deli.difficulty === "INTERMÉDIAIRE"
                    ? "border-[#e8a012] bg-[#e8a012]"
                    : "border-[#1a1a1a] bg-[#1a1a1a]",
                ].join(" ")}>
                  <Flame size={14} className={
                    product.deli.difficulty === "EXPERT" || product.deli.difficulty === "INTERMÉDIAIRE"
                      ? "text-[#0a0a0a]"
                      : "text-[#c41818]"
                  } strokeWidth={2.5} />
                  <span className={[
                    "font-mono font-bold text-xs tracking-widest uppercase",
                    product.deli.difficulty === "EXPERT" || product.deli.difficulty === "INTERMÉDIAIRE"
                      ? "text-[#0a0a0a]"
                      : "text-[#f2ede6]",
                  ].join(" ")}>
                    {product.deli.difficulty}
                  </span>
                </div>
              </div>

              {/* Rappel produit */}
              <div className="border-4 border-[#1a1a1a] p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#c41818] border-4 border-[#c41818] flex items-center justify-center shrink-0">
                  <ChefHat size={18} className="text-[#f2ede6]" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-mono text-[#666666] text-[9px] tracking-widest uppercase">
                    Ingrédient principal
                  </p>
                  <p className="font-mono font-bold text-[#f2ede6] text-sm tracking-wide">
                    {product.name} — {product.weight}
                  </p>
                </div>
              </div>
            </div>

            {/* Droite — étapes numérotées */}
            <div className="flex flex-col gap-0 border-4 border-[#1a1a1a] overflow-hidden">
              <div className="bg-[#1a1a1a] border-b-4 border-[#c41818] px-5 py-3">
                <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
                  INSTRUCTIONS
                </span>
              </div>
              {product.deli.steps.map((step, i) => (
                <div
                  key={i}
                  className={[
                    "flex items-start gap-4 px-5 py-4 border-b-2 border-[#1a1a1a] last:border-b-0",
                    i % 2 === 0 ? "bg-[#111111]" : "bg-[#0d0d0d]",
                  ].join(" ")}
                >
                  <span className="font-anton text-[#c41818] text-2xl leading-none shrink-0 w-6 text-center">
                    {i + 1}
                  </span>
                  <p className="font-mono text-[#999999] text-xs leading-relaxed pt-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
