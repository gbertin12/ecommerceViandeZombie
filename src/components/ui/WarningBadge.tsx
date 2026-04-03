import type { ReactNode } from "react";

interface WarningBadgeProps {
  children?: ReactNode;
  /** Variante de couleur */
  variant?: "red" | "yellow" | "dark";
  className?: string;
}

const variantClasses = {
  red: "bg-[#c41818] text-[#f2ede6] border-[#c41818]",
  yellow: "bg-[#e8a012] text-[#0a0a0a] border-[#0a0a0a]",
  dark: "bg-[#0a0a0a] text-[#f2ede6] border-[#0a0a0a]",
};

export default function WarningBadge({
  children = "⚠ WARNING ⚠",
  variant = "red",
  className = "",
}: WarningBadgeProps) {
  return (
    <div
      className={[
        "inline-flex items-center gap-2",
        "font-mono font-bold tracking-widest uppercase text-xs",
        "border-4 px-3 py-1",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      role="alert"
      aria-label="Warning"
    >
      {children}
    </div>
  );
}
