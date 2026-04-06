"use client";

import { useState } from "react";
import type { Product } from "@/types";

interface FilterBarProps {
  products: Product[];
  onFilterChange: (filtered: Product[]) => void;
}

type SortOption = "popularity" | "price-asc" | "price-desc" | "newest";

export default function FilterBar({
  products,
  onFilterChange,
}: FilterBarProps) {
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Récupérer tous les tags uniques
  const allTags = Array.from(
    new Set(products.flatMap((p) => p.tags || []))
  );

  // Récupérer prix min/max
  const prices = products.map((p) => p.price);
  const actualMin = Math.min(...prices);
  const actualMax = Math.max(...prices);

  // Appliquer les filtres
  const applyFilters = (
    sort: SortOption,
    min: number,
    max: number,
    tag: string | null
  ) => {
    let filtered = [...products];

    // Filtrer par prix
    filtered = filtered.filter((p) => p.price >= min && p.price <= max);

    // Filtrer par tag
    if (tag) {
      filtered = filtered.filter((p) => p.tags?.includes(tag));
    }

    // Trier
    switch (sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;
      case "popularity":
      default:
        // Garder l'ordre original (best-sellers d'abord)
        break;
    }

    onFilterChange(filtered);
  };

  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
    applyFilters(newSort, minPrice, maxPrice, selectedTag);
  };

  const handleMinPriceChange = (newMin: number) => {
    setMinPrice(newMin);
    applyFilters(sortBy, newMin, maxPrice, selectedTag);
  };

  const handleMaxPriceChange = (newMax: number) => {
    setMaxPrice(newMax);
    applyFilters(sortBy, minPrice, newMax, selectedTag);
  };

  const handleTagChange = (tag: string | null) => {
    setSelectedTag(tag === selectedTag ? null : tag);
    applyFilters(sortBy, minPrice, maxPrice, tag === selectedTag ? null : tag);
  };

  return (
    <div className="border-b-4 border-[#0a0a0a] bg-[#f2ede6] px-4 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* ── Section Tri ── */}
        <div>
          <label className="font-mono text-[#0a0a0a] text-[10px] tracking-widest uppercase font-bold block mb-4">
            TRIER PAR
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { value: "popularity" as const, label: "POPULARITÉ" },
              { value: "price-asc" as const, label: "PRIX ↑" },
              { value: "price-desc" as const, label: "PRIX ↓" },
              { value: "newest" as const, label: "NOUVEAUTÉS" },
            ].map(({ value, label }) => (
              <button
                key={value}
                onClick={() => handleSortChange(value)}
                className={`font-mono text-[10px] tracking-widest uppercase px-4 py-2 border-3 transition-all font-bold ${
                  sortBy === value
                    ? "border-[#0a0a0a] bg-[#0a0a0a] text-[#f2ede6]"
                    : "border-[#0a0a0a] text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f2ede6]"
                }`}
                aria-label={`Trier par ${label}`}
                aria-pressed={sortBy === value}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Séparateur ── */}
        <div className="border-t-4 border-[#0a0a0a]" />

        {/* ── Section Filtres ── */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Filtre Prix */}
          <div>
            <div className="flex items-end justify-between mb-4">
              <label className="font-mono text-[#0a0a0a] text-[10px] tracking-widest uppercase font-bold">
                PRIX
              </label>
              <div className="border-2 border-[#c41818] bg-[#f2ede6] px-3 py-1">
                <span className="font-anton text-[#c41818] text-lg">
                  {minPrice.toFixed(0)}€
                </span>
                <span className="font-mono text-[#0a0a0a] text-xs mx-1">—</span>
                <span className="font-anton text-[#c41818] text-lg">
                  {maxPrice.toFixed(0)}€
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Min Price */}
              <div>
                <div className="flex items-center h-8 bg-[#0a0a0a] border-3 border-[#0a0a0a] relative">
                  <input
                    type="range"
                    min={actualMin}
                    max={actualMax}
                    step="0.1"
                    value={minPrice}
                    onChange={(e) => handleMinPriceChange(parseFloat(e.target.value))}
                    className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                    aria-label="Prix minimum"
                  />
                  <div
                    className="h-full bg-[#c41818] transition-all"
                    style={{
                      width: `${((minPrice - actualMin) / (actualMax - actualMin)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Max Price */}
              <div>
                <div className="flex items-center h-8 bg-[#0a0a0a] border-3 border-[#0a0a0a] relative">
                  <input
                    type="range"
                    min={actualMin}
                    max={actualMax}
                    step="0.1"
                    value={maxPrice}
                    onChange={(e) => handleMaxPriceChange(parseFloat(e.target.value))}
                    className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                    aria-label="Prix maximum"
                  />
                  <div
                    className="h-full bg-[#c41818] transition-all"
                    style={{
                      width: `${((maxPrice - actualMin) / (actualMax - actualMin)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Filtre Catégories */}
          <div>
            <label className="font-mono text-[#0a0a0a] text-[10px] tracking-widest uppercase font-bold block mb-4">
              CATÉGORIES
            </label>

            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagChange(tag)}
                  className={`font-mono text-[9px] tracking-widest uppercase px-3 py-2 border-3 transition-all font-bold ${
                    selectedTag === tag
                      ? "border-[#c41818] bg-[#c41818] text-[#f2ede6]"
                      : "border-[#0a0a0a] text-[#0a0a0a] hover:border-[#c41818] hover:bg-[#c41818] hover:text-[#f2ede6]"
                  }`}
                  aria-label={`Filtrer par ${tag}`}
                  aria-pressed={selectedTag === tag}
                >
                  {tag}
                </button>
              ))}
            </div>

            {selectedTag && (
              <button
                onClick={() => handleTagChange(null)}
                className="font-mono text-[9px] tracking-widest uppercase px-3 py-2 border-3 border-[#666666] text-[#666666] hover:border-[#c41818] hover:text-[#c41818] hover:bg-[#c41818] hover:text-[#f2ede6] transition-all font-bold mt-3"
                aria-label="Effacer les filtres"
              >
                ✕ RÉINITIALISER
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 8px;
          height: 100%;
          background: #f2ede6;
          cursor: pointer;
          border: 2px solid #c41818;
        }
        input[type="range"]::-moz-range-thumb {
          width: 8px;
          height: 100%;
          background: #f2ede6;
          cursor: pointer;
          border: 2px solid #c41818;
        }
      `}</style>
    </div>
  );
}
