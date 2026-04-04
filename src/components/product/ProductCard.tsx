"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import type { Product } from "@/types";

// Composant image — affiche l'image réelle ou placeholder SVG
function ProductImage({ product }: { product: Product }) {
  const hasImages = product.images && product.images.length > 0;

  if (hasImages) {
    // Afficher la première image du produit
    return (
      <div className="relative w-full aspect-square bg-[#1a1a1a] border-b-4 border-[#0a0a0a] overflow-hidden">
        <Image
          src={product.images![0]}
          alt={`${product.name} — photo produit`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Bandeau WARNING superposé */}
        <div className="absolute top-0 left-0 right-0 bg-[#c41818] border-b-4 border-[#0a0a0a] py-1 flex items-center justify-center gap-3">
          <span className="font-mono font-bold text-[#f2ede6] text-[9px] tracking-widest uppercase">
            ⚠ WARNING ⚠
          </span>
        </div>
        {/* Poids en bas à droite */}
        <div className="absolute bottom-2 right-2 bg-[#0a0a0a] border-2 border-[#666666] px-2 py-0.5">
          <span className="font-mono text-[#f2ede6] text-[9px] tracking-widest">
            {product.weight.toUpperCase()}
          </span>
        </div>
      </div>
    );
  }

  // Placeholder SVG brutaliste — aucune image externe
  const initials = product.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="relative w-full aspect-square bg-[#1a1a1a] border-b-4 border-[#0a0a0a] flex items-center justify-center overflow-hidden">
      {/* Fond avec pattern diagonal */}
      <svg
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${initials}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#333"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${initials})`} />
        {/* Croix centrale */}
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#c41818" strokeWidth="1" opacity="0.3" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="#c41818" strokeWidth="1" opacity="0.3" />
      </svg>

      {/* Initiales du produit */}
      <span className="relative font-anton text-[#f2ede6] text-6xl opacity-30 select-none">
        {initials}
      </span>

      {/* Bandeau WARNING en haut */}
      <div className="absolute top-0 left-0 right-0 bg-[#c41818] border-b-4 border-[#0a0a0a] py-1 flex items-center justify-center gap-3">
        <span className="font-mono font-bold text-[#f2ede6] text-[9px] tracking-widest uppercase">
          ⚠ WARNING ⚠
        </span>
      </div>

      {/* Poids en bas à droite */}
      <div className="absolute bottom-2 right-2 bg-[#0a0a0a] border-2 border-[#666666] px-2 py-0.5">
        <span className="font-mono text-[#f2ede6] text-[9px] tracking-widest">
          {product.weight.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="group relative bg-[#f2ede6] border-4 border-[#0a0a0a] flex flex-col shadow-[8px_8px_0_#0a0a0a] hover:shadow-none hover:translate-x-[8px] hover:translate-y-[8px]">

      {/* Badge oblique (si applicable) */}
      {product.badge && (
        <div
          className="absolute -top-3 -right-3 z-20 bg-[#c41818] border-4 border-[#0a0a0a] px-2 py-0.5 shadow-[3px_3px_0_#0a0a0a]"
          style={{ transform: "rotate(6deg)" }}
          aria-label={product.badge}
        >
          <span className="font-mono font-bold text-[#f2ede6] text-[9px] tracking-widest uppercase whitespace-nowrap">
            {product.badge}
          </span>
        </div>
      )}

      {/* Image — cliquable vers la fiche produit */}
      <Link href={`/produit/${product.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} />
      </Link>

      {/* Infos produit */}
      <div className="flex flex-col gap-3 p-4 flex-1">
        {/* Provenance — mis en avant */}
        <div className="flex items-center gap-2 bg-[#0a0a0a] border-2 border-[#0a0a0a] px-2 py-1 -mx-1">
          <span className="text-[#c41818] font-mono font-bold text-[9px] tracking-widest uppercase shrink-0">
            ORIGINE :
          </span>
          <span className="font-mono font-bold text-[#f2ede6] text-[9px] tracking-widest uppercase truncate">
            {product.provenance.type}
          </span>
        </div>

        {/* Nom */}
        <Link href={`/produit/${product.slug}`}>
          <h3 className="font-anton text-[#0a0a0a] text-xl uppercase leading-tight hover:text-[#c41818]">
            {product.name}
          </h3>
        </Link>

        {/* Description courte */}
        <p className="font-mono text-[#666666] text-xs leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        {/* Lot + Tags */}
        <div className="flex flex-wrap gap-1">
          <span className="font-mono text-[#666666] text-[9px] tracking-widest uppercase border-2 border-[#666666] px-1.5 py-0.5">
            LOT {product.lot}
          </span>
          {product.tags.slice(0, 1).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[#0a0a0a] text-[9px] tracking-widest uppercase border-2 border-[#0a0a0a] px-1.5 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Prix + CTA */}
        <div className="flex items-center justify-between gap-2 border-t-4 border-[#0a0a0a] pt-3 mt-auto">
          <div className="flex flex-col">
            <span className="font-anton text-[#c41818] text-2xl leading-none">
              {product.price.toFixed(2)}€
            </span>
            <span className="font-mono text-[#666666] text-[10px] tracking-wide">
              {product.weight}
            </span>
          </div>

          <button
            onClick={() => addItem(product)}
            className="flex items-center gap-1.5 bg-[#0a0a0a] text-[#f2ede6] font-mono font-bold text-xs tracking-widest uppercase border-4 border-[#0a0a0a] px-3 py-2 shadow-[3px_3px_0_#c41818] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-[#c41818] hover:border-[#c41818]"
            aria-label={`Ajouter ${product.name} au panier`}
          >
            <ShoppingCart size={14} strokeWidth={2.5} />
            AJOUTER ✕
          </button>
        </div>
      </div>
    </article>
  );
}
