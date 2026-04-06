"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Sélecteur direct sur items → Zustand détecte le changement et re-render en temps réel
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const navLinks = [
    { href: "/catalogue", label: "CATALOGUE" },
    { href: "/a-propos", label: "À PROPOS" },
  ];

  return (
    <header className="w-full bg-[#1a1a1a] border-b-4 border-[#c41818] sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-center gap-0 group"
          aria-label="H.S. Jerky — Accueil"
        >
          <span className="font-anton text-[#f2ede6] text-3xl tracking-tight leading-none group-hover:text-[#c41818]">
            H
          </span>
          <span
            className="font-anton text-[#c41818] text-3xl leading-none mx-0.5 group-hover:scale-125 inline-block"
            aria-hidden="true"
          >
            .
          </span>
          <span className="font-anton text-[#f2ede6] text-3xl tracking-tight leading-none group-hover:text-[#c41818]">
            S
          </span>
          <span
            className="font-anton text-[#c41818] text-3xl leading-none group-hover:scale-125 inline-block"
            aria-hidden="true"
          >
            .
          </span>
          <span className="font-mono text-[#666666] text-xs ml-2 tracking-widest uppercase hidden sm:inline">
            JERKY
          </span>
        </Link>

        {/* ── Liens desktop ── */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-mono text-[#f2ede6] text-sm tracking-widest uppercase hover:text-[#c41818] border-b-2 border-transparent hover:border-[#c41818] pb-0.5"
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* ── Hiring Link (Attractif) ── */}
          <li>
            <Link
              href="/hiring"
              className="relative font-mono font-bold text-[10px] tracking-widest uppercase text-[#f2ede6] bg-[#c41818] border-3 border-[#c41818] px-4 py-2 hover:bg-[#f2ede6] hover:text-[#c41818] hover:shadow-lg transition-all animate-pulse"
            >
              💼 ON RECRUTE
            </Link>
          </li>
        </ul>

        {/* ── Panier + hamburger ── */}
        <div className="flex items-center gap-4">
          {/* Icône panier */}
          <Link
            href="/panier"
            className="relative group"
            aria-label={`Panier — ${totalItems} article${totalItems !== 1 ? "s" : ""}`}
          >
            <ShoppingCart
              size={26}
              className="text-[#f2ede6] group-hover:text-[#c41818]"
              strokeWidth={2.5}
            />
            {/* Badge compteur */}
            {totalItems > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-[#c41818] text-[#f2ede6] font-mono font-bold text-[10px] min-w-[18px] h-[18px] flex items-center justify-center border-2 border-[#f2ede6] animate-pulse"
                aria-hidden="true"
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          {/* Hamburger mobile */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-1 group"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={28} className="text-[#f2ede6]" strokeWidth={3} />
            ) : (
              <>
                <span className="block w-7 h-[3px] bg-[#f2ede6] group-hover:bg-[#c41818]" />
                <span className="block w-7 h-[3px] bg-[#f2ede6] group-hover:bg-[#c41818]" />
                <span className="block w-7 h-[3px] bg-[#f2ede6] group-hover:bg-[#c41818]" />
              </>
            )}
          </button>
        </div>
      </nav>

      {/* ── Menu mobile ── */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t-4 border-[#c41818]">
          <ul className="flex flex-col" role="list">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b-2 border-[#1a1a1a]">
                <Link
                  href={link.href}
                  className="block font-mono text-[#f2ede6] text-sm tracking-widest uppercase px-4 py-4 hover:bg-[#c41818] hover:text-[#f2ede6]"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {/* ── Hiring Link Mobile ── */}
            <li className="border-b-2 border-[#1a1a1a] bg-[#c41818]">
              <Link
                href="/hiring"
                className="block font-mono font-bold text-[#0a0a0a] text-sm tracking-widest uppercase px-4 py-4 hover:bg-[#f2ede6]"
                onClick={() => setMenuOpen(false)}
              >
                💼 ON RECRUTE
              </Link>
            </li>
            <li className="border-b-2 border-[#1a1a1a]">
              <Link
                href="/panier"
                className="flex items-center gap-2 font-mono text-[#f2ede6] text-sm tracking-widest uppercase px-4 py-4 hover:bg-[#c41818]"
                onClick={() => setMenuOpen(false)}
              >
                <ShoppingCart size={16} strokeWidth={2.5} />
                PANIER
                {totalItems > 0 && (
                  <span className="bg-[#c41818] text-[#f2ede6] font-bold text-[10px] px-1.5 py-0.5 border border-[#f2ede6]">
                    {totalItems}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
