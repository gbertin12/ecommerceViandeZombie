"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

export default function HiringPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Vérifier si le popup a déjà été vu dans cette session
    const hasSeenPopup = sessionStorage.getItem("hiringPopupSeen");

    if (!hasSeenPopup) {
      // Attendre 2 secondes avant d'afficher
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("hiringPopupSeen", "true");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4">
        <div
          className="bg-[#f2ede6] border-4 border-[#0a0a0a] shadow-[12px_12px_0_#0a0a0a]"
          style={{ transform: "rotate(-1deg)" }}
        >
          {/* Header */}
          <div className="bg-[#0a0a0a] border-b-4 border-[#0a0a0a] px-6 py-4 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 bg-[#c41818] px-3 py-1">
              <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
                💼 ON RECRUTE
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#f2ede6] hover:text-[#c41818] transition-colors"
              aria-label="Fermer"
            >
              <X size={24} strokeWidth={3} />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-8 space-y-4">
            <div>
              <h2 className="font-anton text-[#0a0a0a] text-2xl uppercase tracking-tight mb-2">
                H.S. JERKY
                <br />
                <span className="text-[#c41818]">EST EN EXPANSION</span>
              </h2>
            </div>

            <p className="font-mono text-[#666666] text-sm leading-relaxed border-l-4 border-[#c41818] pl-4">
              Nous cherchons des talents sans scrupules pour rejoindre notre équipe internationale. Salaires compétitifs, confidentialité garantie, nouvelle identité comprise.
            </p>

            <div className="bg-[#0a0a0a] border-3 border-[#0a0a0a] p-4">
              <p className="font-anton text-[#c41818] text-lg mb-2">POSTES DISPONIBLES :</p>
              <ul className="font-mono text-[#f2ede6] text-xs space-y-1">
                <li>✕ Responsable Traçabilité Cadavres</li>
                <li>✕ Avocat Crimes Contre l'Humanité</li>
                <li>✕ Conducteur Fourgon Réfrigéré</li>
                <li>✕ + 5 autres postes...</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Link
                href="/hiring"
                onClick={() => setIsOpen(false)}
                className="flex-1 bg-[#0a0a0a] border-3 border-[#0a0a0a] text-[#f2ede6] px-4 py-3 font-mono font-bold text-sm tracking-widest uppercase hover:bg-[#c41818] hover:border-[#c41818] hover:text-[#0a0a0a] transition-all text-center"
              >
                CONSULTER LES OFFRES
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="border-3 border-[#0a0a0a] text-[#0a0a0a] px-4 py-3 font-mono font-bold text-sm tracking-widest uppercase hover:bg-[#0a0a0a] hover:text-[#f2ede6] transition-all"
              >
                FERMER
              </button>
            </div>
          </div>

          {/* Footer message */}
          <div className="bg-[#c41818] border-t-4 border-[#0a0a0a] px-6 py-3 text-center">
            <p className="font-mono text-[#0a0a0a] text-xs tracking-widest uppercase font-bold">
              discrétion • qualité • chaos
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
