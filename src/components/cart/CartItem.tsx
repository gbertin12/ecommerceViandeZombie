"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import QuantitySelector from "@/components/product/QuantitySelector";
import { getProductBySlug } from "@/data/products";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

function ProductMiniImage({ item }: { item: CartItemType }) {
  const fallbackProduct = getProductBySlug(item.slug);
  const images = item.images && item.images.length > 0 ? item.images : fallbackProduct?.images;
  const hasImage = images && images.length > 0;

  if (!hasImage) {
    const initials = item.name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    return (
      <div className="relative w-20 h-20 shrink-0 bg-[#1a1a1a] border-4 border-[#0a0a0a] flex items-center justify-center overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="#c41818" strokeWidth="1" opacity="0.4" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="#c41818" strokeWidth="1" opacity="0.4" />
        </svg>
        <span className="relative font-anton text-[#f2ede6] text-xl opacity-40 select-none">
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-20 h-20 shrink-0 border-4 border-[#0a0a0a] overflow-hidden bg-[#1a1a1a]">
      <Image
        src={images![0]}
        alt={`${item.name} — miniature`}
        fill
        className="object-cover"
        sizes="80px"
      />
    </div>
  );
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore((s) => ({
    updateQuantity: s.updateQuantity,
    removeItem: s.removeItem,
  }));

  const subtotal = (item.price * item.quantity).toFixed(2);

  return (
    <article className="flex items-start gap-4 border-4 border-[#0a0a0a] bg-[#f2ede6] p-4 shadow-[6px_6px_0_#0a0a0a] relative">

      {/* Bouton supprimer — coin supérieur droit */}
      <button
        onClick={() => removeItem(item.productId)}
        className="absolute top-0 right-0 w-9 h-9 flex items-center justify-center bg-[#c41818] border-l-4 border-b-4 border-[#0a0a0a] hover:bg-[#0a0a0a] text-[#f2ede6]"
        aria-label={`Supprimer ${item.name} du panier`}
      >
        <X size={16} strokeWidth={3} />
      </button>

      {/* Mini visuel produit */}
      <Link href={`/produit/${item.slug}`} aria-label={`Voir la fiche de ${item.name}`}>
        <ProductMiniImage item={item} />
      </Link>

      {/* Infos produit */}
      <div className="flex-1 flex flex-col gap-2 min-w-0 pr-8">
        {/* Nom */}
        <Link href={`/produit/${item.slug}`}>
          <h3 className="font-anton text-[#0a0a0a] text-xl uppercase leading-tight hover:text-[#c41818] truncate">
            {item.name}
          </h3>
        </Link>

        {/* Prix unitaire + poids */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[#c41818] text-sm font-bold">
            {item.price.toFixed(2)}€
          </span>
          <span className="font-mono text-[#666666] text-xs tracking-wide">
            / {item.weight}
          </span>
        </div>

        {/* Ligne inférieure : quantité + sous-total */}
        <div className="flex items-center justify-between gap-4 flex-wrap border-t-2 border-[#0a0a0a] pt-2 mt-1">
          <QuantitySelector
            value={item.quantity}
            onChange={(qty) => updateQuantity(item.productId, qty)}
            min={1}
            max={20}
          />
          <div className="flex flex-col items-end">
            <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
              SOUS-TOTAL
            </span>
            <span className="font-anton text-[#0a0a0a] text-2xl leading-none">
              {subtotal}€
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
