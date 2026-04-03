"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle, Package, Clock, MapPin } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import SatisfactionForm from "@/components/ui/SatisfactionForm";
import BrutalistButton from "@/components/ui/BrutalistButton";

// Numéro de commande fictif
function generateOrderId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

// TODO: Envoyer un email de confirmation post-achat
// Prévoir un appel à une Edge Function Supabase ou Resend :
// await supabase.functions.invoke("send-order-email", { body: { orderId, email } });

export default function ConfirmationPage() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  // Snapshot des articles capturé avant vidage — useRef ne se réinitialise pas au re-render
  const itemsSnapshot = useRef(items);

  // Généré côté client uniquement pour éviter le hydration mismatch (valeur aléatoire)
  const [orderId, setOrderId] = useState<string>("—");
  useEffect(() => {
    setOrderId(generateOrderId());
  }, []);

  // Vider le panier au chargement de la page de confirmation
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const subtotal = itemsSnapshot.current.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  const hasItems = itemsSnapshot.current.length > 0;

  return (
    <div className="min-h-screen bg-[#f2ede6]">

      {/* ── En-tête de confirmation ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-12">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">

          {/* Icône check + badge */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 border-4 border-[#c41818] bg-[#c41818] flex items-center justify-center shadow-[6px_6px_0_#f2ede6]">
              <CheckCircle size={32} className="text-[#f2ede6]" strokeWidth={2.5} />
            </div>
            <div
              className="bg-[#e8a012] border-4 border-[#f2ede6] px-4 py-1"
              style={{ transform: "rotate(-2deg)" }}
            >
              <span className="font-mono font-bold text-[#0a0a0a] text-xs tracking-widest uppercase">
                VERDICT RENDU
              </span>
            </div>
          </div>

          <h1 className="font-anton text-[#f2ede6] text-[clamp(2.5rem,9vw,5rem)] uppercase leading-none tracking-tight">
            COMMANDE
            <br />
            <span className="text-[#c41818]">CONFIRMÉE</span>
          </h1>

          <p className="font-mono text-[#666666] text-sm leading-relaxed border-l-4 border-[#c41818] pl-4">
            Merci pour votre contribution à la justice.{" "}
            <span className="text-[#f2ede6] font-bold">
              Votre colis sera expédié sous 48h.
            </span>
            <br />
            En emballage discret. Sans explication à vos voisins.
          </p>

          {/* Numéro de commande */}
          <div className="flex items-center gap-3 border-4 border-[#c41818] px-4 py-3 bg-[#1a1a1a] self-start">
            <span className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
              N° DE DOSSIER
            </span>
            <span className="font-mono font-bold text-[#c41818] text-lg tracking-widest">
              #{orderId}
            </span>
          </div>
        </div>
      </div>

      {/* ── Contenu principal ── */}
      <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col gap-10">

        {/* ── Étapes de livraison ── */}
        <div className="border-4 border-[#0a0a0a] shadow-[8px_8px_0_#0a0a0a]">
          <div className="border-b-4 border-[#0a0a0a] bg-[#0a0a0a] px-5 py-3">
            <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
              SUIVI DE DOSSIER
            </span>
          </div>
          <div className="divide-y-4 divide-[#0a0a0a] bg-[#f2ede6]">
            {[
              {
                icon: <CheckCircle size={18} strokeWidth={2.5} className="text-[#0a0a0a]" />,
                step: "Commande reçue",
                detail: "Le jury a statué. Dossier ouvert.",
                done: true,
              },
              {
                icon: <Package size={18} strokeWidth={2.5} className="text-[#c41818]" />,
                step: "Préparation en cours",
                detail: "Votre lot est en cours de conditionnement.",
                done: false,
              },
              {
                icon: <Clock size={18} strokeWidth={2.5} className="text-[#666666]" />,
                step: "Expédition sous 48h",
                detail: "Emballage discret. Aucune question posée.",
                done: false,
              },
              {
                icon: <MapPin size={18} strokeWidth={2.5} className="text-[#666666]" />,
                step: "Livraison à votre domicile",
                detail: "Le livreur ignore le contenu. Vous aussi, officiellement.",
                done: false,
              },
            ].map(({ icon, step, detail, done }) => (
              <div
                key={step}
                className={[
                  "flex items-start gap-4 px-5 py-4",
                  done ? "bg-[#ede8e0]" : "",
                ].join(" ")}
              >
                <div className={[
                  "w-8 h-8 border-4 border-[#0a0a0a] flex items-center justify-center shrink-0",
                  done ? "bg-[#0a0a0a]" : "bg-[#f2ede6]",
                ].join(" ")}>
                  {done
                    ? <CheckCircle size={16} strokeWidth={2.5} className="text-[#f2ede6]" />
                    : icon}
                </div>
                <div>
                  <p className={[
                    "font-mono font-bold text-xs tracking-widest uppercase",
                    done ? "text-[#0a0a0a]" : "text-[#666666]",
                  ].join(" ")}>
                    {step}
                  </p>
                  <p className="font-mono text-[#666666] text-[10px] mt-0.5 leading-relaxed">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Récap commande (si items capturés) ── */}
        {hasItems && (
          <div className="border-4 border-[#0a0a0a] shadow-[6px_6px_0_#0a0a0a]">
            <div className="border-b-4 border-[#0a0a0a] bg-[#0a0a0a] px-5 py-3">
              <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
                RÉCAPITULATIF — DOSSIER #{orderId}
              </span>
            </div>
            <div className="bg-[#f2ede6]">
              {itemsSnapshot.current.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between px-5 py-3 border-b-2 border-[#e0dbd2] last:border-b-0"
                >
                  <div className="flex flex-col">
                    <span className="font-mono font-bold text-[#0a0a0a] text-xs uppercase tracking-wide">
                      {item.name}
                    </span>
                    <span className="font-mono text-[#666666] text-[10px]">
                      {item.weight} × {item.quantity}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-[#c41818] text-sm tabular-nums">
                    {(item.price * item.quantity).toFixed(2)}€
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between px-5 py-4 border-t-4 border-[#0a0a0a] bg-[#0a0a0a]">
                <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
                  TOTAL RÉGLÉ
                </span>
                <span className="font-anton text-[#c41818] text-3xl leading-none tabular-nums">
                  {subtotal.toFixed(2)}€
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── Formulaire de satisfaction ── */}
        <div className="border-4 border-[#0a0a0a] shadow-[8px_8px_0_#0a0a0a]">
          <div className="border-b-4 border-[#0a0a0a] bg-[#c41818] px-5 py-3">
            <p className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
              ⚠ ENQUÊTE DE SATISFACTION ⚠
            </p>
            <p className="font-mono text-[#f2ede6] text-[9px] mt-0.5 opacity-80">
              Votre avis compte. Presque autant que vos empreintes digitales.
            </p>
          </div>
          <div className="bg-[#f2ede6] p-6">
            <SatisfactionForm orderId={orderId} />
          </div>
        </div>

        {/* ── CTA finaux ── */}
        <div className="flex flex-col sm:flex-row gap-4 border-t-4 border-[#0a0a0a] pt-8">
          <Link href="/catalogue" className="flex-1">
            <BrutalistButton variant="primary" size="lg" fullWidth>
              RECOMMANDER ✕
            </BrutalistButton>
          </Link>
          <Link href="/" className="flex-1">
            <BrutalistButton variant="ghost" size="lg" fullWidth>
              ACCUEIL →
            </BrutalistButton>
          </Link>
        </div>

        <p className="font-mono text-[#666666] text-[10px] tracking-widest uppercase text-center">
          Un email de confirmation sera envoyé à votre adresse.{" "}
          <span className="text-[#c41818]">
            {/* TODO: sendOrderConfirmationEmail(orderId, email) — voir lib/supabase.ts */}
            (Fonctionnalité email à venir — TODO Supabase)
          </span>
        </p>
      </div>
    </div>
  );
}
