import type { ReactNode } from "react";

interface StickerBadgeProps {
  children: ReactNode;
  /** Rotation en degrés (positif ou négatif) */
  rotate?: number;
  /** Variante de couleur */
  variant?: "red" | "yellow" | "dark" | "white";
  className?: string;
}

const variantClasses = {
  red: "bg-[#c41818] text-[#f2ede6] border-[#0a0a0a]",
  yellow: "bg-[#e8a012] text-[#0a0a0a] border-[#0a0a0a]",
  dark: "bg-[#0a0a0a] text-[#f2ede6] border-[#f2ede6]",
  white: "bg-[#f2ede6] text-[#0a0a0a] border-[#0a0a0a]",
};

export default function StickerBadge({
  children,
  rotate = 12,
  variant = "red",
  className = "",
}: StickerBadgeProps) {
  return (
    <span
      className={[
        "inline-block",
        "font-mono font-bold tracking-widest uppercase text-xs",
        "border-4 px-3 py-1",
        "shadow-[3px_3px_0_#0a0a0a]",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
