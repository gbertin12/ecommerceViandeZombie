"use client";

import { useRouter } from "next/navigation";
import { ShoppingCart, Trash2, ArrowRight, AlertTriangle } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import BrutalistButton from "@/components/ui/BrutalistButton";

// Frais de port fictifs (gratuit au-delà de 50€)
const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 4.99;

export default function CartSummary() {
  const router = useRouter();
  const { items, clearCart } = useCartStore((s) => ({
    items: s.items,
    clearCart: s.clearCart,
  }));

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const missingForFreeShipping = SHIPPING_THRESHOLD - subtotal;

  const handleCheckout = () => {
    // TODO: Vérifier la session Supabase ici — rediriger vers /auth si non connecté
    // const session = await getSession();
    // if (!session) { router.push("/auth"); return; }
    // Pour l'instant, toujours vers /auth
    router.push("/auth");
  };

  return (
    <aside className="flex flex-col gap-0 border-4 border-[#0a0a0a] shadow-[8px_8px_0_#0a0a0a] sticky top-24">

      {/* ── En-tête ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-5 py-3 flex items-center gap-3">
        <ShoppingCart size={16} className="text-[#c41818]" strokeWidth={2.5} />
        <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
          RÉCAPITULATIF
        </span>
      </div>

      <div className="bg-[#f2ede6] flex flex-col">

        {/* ── Lignes de calcul ── */}
        <div className="flex flex-col border-b-4 border-[#0a0a0a]">
          {/* Sous-total */}
          <div className="flex items-center justify-between px-5 py-3 border-b-2 border-[#e0dbd2]">
            <span className="font-mono text-[#666666] text-xs tracking-widest uppercase">
              SOUS-TOTAL ({totalItems} article{totalItems > 1 ? "s" : ""})
            </span>
            <span className="font-mono font-bold text-[#0a0a0a] text-sm tabular-nums">
              {subtotal.toFixed(2)}€
            </span>
          </div>

          {/* Livraison */}
          <div className="flex items-center justify-between px-5 py-3">
            <span className="font-mono text-[#666666] text-xs tracking-widest uppercase">
              LIVRAISON
            </span>
            {shipping === 0 ? (
              <span className="font-mono font-bold text-[#0a0a0a] text-xs tracking-widest uppercase border-2 border-[#0a0a0a] bg-[#0a0a0a] text-[#f2ede6] px-2 py-0.5">
                OFFERTE ✓
              </span>
            ) : (
              <span className="font-mono font-bold text-[#0a0a0a] text-sm tabular-nums">
                {SHIPPING_COST.toFixed(2)}€
              </span>
            )}
          </div>
        </div>

        {/* ── Barre de progression livraison gratuite ── */}
        {shipping > 0 && (
          <div className="px-5 py-3 bg-[#1a1a1a] border-b-4 border-[#0a0a0a]">
            <div className="flex items-start gap-2 mb-2">
              <AlertTriangle size={12} className="text-[#e8a012] shrink-0 mt-0.5" strokeWidth={2.5} />
              <p className="font-mono text-[#e8a012] text-[10px] tracking-wide leading-relaxed">
                Encore{" "}
                <span className="font-bold">{missingForFreeShipping.toFixed(2)}€</span>{" "}
                pour la livraison gratuite.
                <span className="text-[#666666]"> (Pour les récidivistes, c&apos;est déjà offert.)</span>
              </p>
            </div>
            {/* Barre de progression */}
            <div className="h-2 bg-[#333333] border-2 border-[#666666] overflow-hidden">
              <div
                className="h-full bg-[#c41818]"
                style={{ width: `${Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100)}%` }}
                aria-hidden="true"
              />
            </div>
          </div>
        )}

        {/* ── Total ── */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#0a0a0a] border-b-4 border-[#c41818]">
          <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
            TOTAL TTC
          </span>
          <span className="font-anton text-[#c41818] text-4xl leading-none tabular-nums">
            {total.toFixed(2)}€
          </span>
        </div>

        {/* ── Actions ── */}
        <div className="flex flex-col gap-3 p-5">
          {/* Bouton caisse */}
          <BrutalistButton
            variant="danger"
            size="lg"
            fullWidth
            onClick={handleCheckout}
            className="flex items-center justify-center gap-3"
          >
            PASSER À LA CAISSE ✕
            <ArrowRight size={16} strokeWidth={2.5} />
          </BrutalistButton>

          {/* Vider le panier */}
          <button
            onClick={clearCart}
            className="flex items-center justify-center gap-2 font-mono text-[#666666] text-[10px] tracking-widest uppercase hover:text-[#c41818] py-1"
            aria-label="Vider le panier"
          >
            <Trash2 size={12} strokeWidth={2} />
            VIDER LE PANIER
          </button>
        </div>

        {/* ── Mentions ── */}
        <div className="px-5 pb-4 flex flex-col gap-1">
          <p className="font-mono text-[#666666] text-[9px] tracking-wide leading-relaxed">
            ✓ Paiement sécurisé (à venir)<br />
            ✓ Livraison sous 48h en emballage discret<br />
            ✓ Satisfait ou... on garde quand même votre argent.
          </p>
        </div>
      </div>
    </aside>
  );
}
