"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, AlertTriangle } from "lucide-react";
import BrutalistButton from "@/components/ui/BrutalistButton";

export default function Footer() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Envoyer le message via Supabase ou un service email (Resend, etc.)
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  const footerLinks = [
    { href: "/catalogue", label: "CATALOGUE" },
    { href: "/#valeurs", label: "NOS VALEURS" },
    { href: "/panier", label: "PANIER" },
    { href: "/auth", label: "MON COMPTE" },
  ];

  const inputClasses =
    "w-full bg-[#0a0a0a] text-[#f2ede6] font-mono text-sm tracking-wide border-4 border-[#666666] focus:border-[#c41818] outline-none px-3 py-2 placeholder:text-[#444444]";

  return (
    <footer className="bg-[#1a1a1a] border-t-4 border-[#c41818]">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ── Colonne 1 : Brand ── */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="group inline-block">
            <span className="font-anton text-[#f2ede6] text-4xl tracking-tight">
              H<span className="text-[#c41818]">.</span>S<span className="text-[#c41818]">.</span>
            </span>
            <span className="block font-mono text-[#666666] text-xs tracking-widest uppercase mt-1">
              HOMO SAPIENS JERKY™
            </span>
          </Link>

          <p className="font-mono text-[#666666] text-xs leading-relaxed">
            Le snack qui a du mordant.<br />
            Recyclage éthique depuis 2026.<br />
            <span className="text-[#c41818]">*Éthique sous conditions.</span>
          </p>

          {/* Mention satirique */}
          <div className="border-4 border-[#c41818] p-3 rotate-[-1deg]">
            <p className="font-mono text-[#e8a012] text-[10px] tracking-widest uppercase leading-relaxed">
              ⚠ AVERTISSEMENT LÉGAL ⚠<br />
              <span className="text-[#666666]">
                H.S. Jerky est un projet fictif à vocation humoristique.
                Toute ressemblance avec un vrai producteur de jerky humain
                serait franchement inquiétante.
              </span>
            </p>
          </div>
        </div>

        {/* ── Colonne 2 : Navigation ── */}
        <div className="flex flex-col gap-4">
          <h3 className="font-anton text-[#f2ede6] text-xl tracking-widest uppercase border-b-4 border-[#c41818] pb-2">
            NAVIGATION
          </h3>
          <ul className="flex flex-col gap-2" role="list">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-mono text-[#666666] text-xs tracking-widest uppercase hover:text-[#c41818] flex items-center gap-2"
                >
                  <span className="text-[#c41818]">✕</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <h3 className="font-anton text-[#f2ede6] text-xl tracking-widest uppercase border-b-4 border-[#c41818] pb-2 mb-3">
              LÉGAL
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              {["MENTIONS LÉGALES", "CGV", "POLITIQUE DE CONFIDENTIALITÉ"].map(
                (label) => (
                  <li key={label}>
                    <span className="font-mono text-[#444444] text-xs tracking-widest uppercase flex items-center gap-2 cursor-not-allowed">
                      <span className="text-[#444444]">✕</span>
                      {label}
                      <span className="text-[#c41818] text-[9px]">(BIENTÔT)</span>
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* ── Colonne 3 : SAV / Contact ── */}
        <div className="flex flex-col gap-4">
          <h3 className="font-anton text-[#f2ede6] text-xl tracking-widest uppercase border-b-4 border-[#c41818] pb-2">
            SAV & CONTACT
          </h3>

          {submitted ? (
            <div className="border-4 border-[#e8a012] bg-[#0a0a0a] p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle size={16} className="text-[#e8a012] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono font-bold text-[#e8a012] text-xs tracking-widest uppercase">
                    MESSAGE REÇU
                  </p>
                  <p className="font-mono text-[#666666] text-xs mt-1 leading-relaxed">
                    Votre réclamation a été transmise à notre département
                    éthique. Réponse sous 3 à 5 jours ouvrés (ou jamais).
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="font-mono text-[#666666] text-[10px] tracking-widest uppercase block mb-1">
                  NOM / PSEUDONYME *
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  placeholder="Jean-Michel Récidiviste"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="font-mono text-[#666666] text-[10px] tracking-widest uppercase block mb-1">
                  EMAIL *
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, email: e.target.value }))
                  }
                  placeholder="votre@email.com"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="font-mono text-[#666666] text-[10px] tracking-widest uppercase block mb-1">
                  RÉCLAMATION / MESSAGE *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Décrivez votre problème (ou votre chef d'accusation préféré)..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <BrutalistButton
                type="submit"
                variant="danger"
                size="sm"
                className="flex items-center justify-center gap-2"
              >
                <Send size={14} />
                ENVOYER LA PLAINTE
              </BrutalistButton>
            </form>
          )}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t-4 border-[#0a0a0a] bg-[#0a0a0a] px-4 py-3">
        <p className="font-mono text-[#444444] text-[10px] tracking-widest uppercase text-center">
          © 2026 H.S. JERKY™ — TOUS DROITS RÉSERVÉS À CEUX QUI EN ONT ENCORE.
          PROJET SCOLAIRE FICTIF.
        </p>
      </div>
    </footer>
  );
}
