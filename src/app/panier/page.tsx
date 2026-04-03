"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import BrutalistButton from "@/components/ui/BrutalistButton";

// ── État vide ──────────────────────────────────────────────────────────────────
function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-24 px-4">

      {/* Icône panier vide */}
      <div className="relative">
        <div className="w-28 h-28 border-4 border-[#0a0a0a] bg-[#f2ede6] shadow-[8px_8px_0_#0a0a0a] flex items-center justify-center">
          <ShoppingCart size={52} className="text-[#0a0a0a]" strokeWidth={1.5} />
        </div>
        {/* Croix rouge */}
        <div
          className="absolute -top-3 -right-3 w-8 h-8 bg-[#c41818] border-4 border-[#0a0a0a] flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="font-mono font-bold text-[#f2ede6] text-sm leading-none">✕</span>
        </div>
      </div>

      {/* Message cynique */}
      <div className="flex flex-col items-center gap-3 text-center max-w-sm">
        <h2 className="font-anton text-[#0a0a0a] text-4xl uppercase leading-tight">
          PANIER VIDE
        </h2>
        <p className="font-mono text-[#666666] text-sm leading-relaxed">
          Votre panier est vide.{" "}
          <span className="text-[#0a0a0a] font-bold">Comme votre conscience.</span>
        </p>
        <p className="font-mono text-[#666666] text-xs tracking-wide">
          Heureusement, nous avons de quoi remplir l&apos;un des deux.
        </p>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/catalogue">
          <BrutalistButton variant="primary" size="lg">
            VOIR LE CATALOGUE ✕
          </BrutalistButton>
        </Link>
        <Link href="/">
          <BrutalistButton variant="ghost" size="lg">
            ACCUEIL →
          </BrutalistButton>
        </Link>
      </div>

      {/* Lot satirique */}
      <div
        className="border-4 border-[#0a0a0a] bg-[#0a0a0a] px-4 py-2"
        style={{ transform: "rotate(-1deg)" }}
      >
        <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
          TOTAL : 0.00€ — REMORDS : INESTIMABLE
        </span>
      </div>
    </div>
  );
}

// ── Page Panier ────────────────────────────────────────────────────────────────
export default function PanierPage() {
  const items = useCartStore((s) => s.items);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f2ede6]">

      {/* ── En-tête de page ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-3">
          {/* Bandeau WARNING */}
          <div
            className="inline-flex items-center gap-3 bg-[#c41818] border-4 border-[#f2ede6] px-4 py-1 self-start"
            style={{ transform: "rotate(-1deg)" }}
          >
            <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
              ⚠ ZONE SÉCURISÉE ⚠
            </span>
          </div>

          <h1 className="font-anton text-[#f2ede6] text-[clamp(3rem,10vw,7rem)] uppercase leading-none tracking-tight">
            MON PANIER
          </h1>

          <p className="font-mono text-[#666666] text-sm tracking-wide border-l-4 border-[#c41818] pl-4">
            {totalItems > 0 ? (
              <>
                <span className="text-[#f2ede6] font-bold">{totalItems} article{totalItems > 1 ? "s" : ""}</span>
                {" "}en attente de jugement.{" "}
                <span className="text-[#c41818]">Le verdict sera rendu à la caisse.</span>
              </>
            ) : (
              <>Aucun article sélectionné. Le jury délibère.</>
            )}
          </p>
        </div>
      </div>

      {/* ── Contenu ── */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

            {/* ── Liste des articles (2/3) ── */}
            <div className="lg:col-span-2 flex flex-col gap-6">

              {/* Compteur + action vider */}
              <div className="flex items-center justify-between border-b-4 border-[#0a0a0a] pb-4">
                <span className="font-mono text-[#0a0a0a] text-xs tracking-widest uppercase font-bold">
                  {totalItems} ARTICLE{totalItems > 1 ? "S" : ""}
                </span>
                <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
                  LOT EN COURS D&apos;INSTRUCTION
                </span>
              </div>

              {/* Articles */}
              {items.map((item) => (
                <CartItem key={item.productId} item={item} />
              ))}

              {/* Lien pour continuer les achats */}
              <div className="border-t-4 border-[#0a0a0a] pt-6">
                <Link
                  href="/catalogue"
                  className="font-mono text-[#666666] text-xs tracking-widest uppercase hover:text-[#c41818] flex items-center gap-2"
                >
                  ← CONTINUER LES ACHATS
                </Link>
              </div>
            </div>

            {/* ── Récapitulatif (1/3) ── */}
            <div className="lg:col-span-1">
              <CartSummary />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
