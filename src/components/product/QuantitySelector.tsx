"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const decrement = () => {
    if (value > min) onChange(value - 1);
  };

  const increment = () => {
    if (value < max) onChange(value + 1);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (!isNaN(parsed)) {
      onChange(Math.min(max, Math.max(min, parsed)));
    }
  };

  return (
    <div
      className="inline-flex items-stretch border-4 border-[#0a0a0a] shadow-[4px_4px_0_#0a0a0a]"
      role="group"
      aria-label="Quantité"
    >
      {/* Bouton − */}
      <button
        onClick={decrement}
        disabled={value <= min}
        className="w-12 flex items-center justify-center bg-[#f2ede6] border-r-4 border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f2ede6] disabled:opacity-30 disabled:cursor-not-allowed text-[#0a0a0a]"
        aria-label="Diminuer la quantité"
      >
        <Minus size={16} strokeWidth={3} />
      </button>

      {/* Input */}
      <input
        type="number"
        value={value}
        onChange={handleInput}
        min={min}
        max={max}
        className="w-14 text-center font-mono font-bold text-[#0a0a0a] text-lg bg-[#f2ede6] outline-none border-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        aria-label="Quantité"
      />

      {/* Bouton + */}
      <button
        onClick={increment}
        disabled={value >= max}
        className="w-12 flex items-center justify-center bg-[#f2ede6] border-l-4 border-[#0a0a0a] hover:bg-[#c41818] hover:text-[#f2ede6] disabled:opacity-30 disabled:cursor-not-allowed text-[#0a0a0a]"
        aria-label="Augmenter la quantité"
      >
        <Plus size={16} strokeWidth={3} />
      </button>
    </div>
  );
}
