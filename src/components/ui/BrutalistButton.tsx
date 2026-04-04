"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "danger" | "ghost" | "warning";
type Size = "sm" | "md" | "lg";

interface BrutalistButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#0a0a0a] text-[#f2ede6] border-[#0a0a0a] hover:bg-[#c41818] hover:border-[#c41818]",
  danger:
    "bg-[#c41818] text-[#f2ede6] border-[#c41818] hover:bg-[#0a0a0a] hover:border-[#0a0a0a]",
  ghost:
    "bg-transparent text-[#0a0a0a] border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f2ede6]",
  warning:
    "bg-[#e8a012] text-[#0a0a0a] border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#e8a012]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function BrutalistButton({
  variant = "primary",
  size = "md",
  children,
  fullWidth = false,
  className = "",
  ...props
}: BrutalistButtonProps) {
  return (
    <button
      className={[
        "font-mono font-bold tracking-widest uppercase",
        "border-4",
        "shadow-[4px_4px_0_#0a0a0a]",
        // Hover : décalage brutal (pas de transition)
        "hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]",
        "active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
        "cursor-pointer",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
