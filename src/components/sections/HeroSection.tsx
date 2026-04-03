import Link from "next/link";
import BrutalistButton from "@/components/ui/BrutalistButton";

// Sticker SVG décoratif inline — aucune image externe
function Sticker({
  text,
  rotate,
  top,
  left,
  right,
  bottom,
  variant = "red",
}: {
  text: string;
  rotate: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  variant?: "red" | "yellow" | "dark";
}) {
  const bg = { red: "#c41818", yellow: "#e8a012", dark: "#0a0a0a" }[variant];
  const color = variant === "yellow" ? "#0a0a0a" : "#f2ede6";

  return (
    <div
      className="absolute hidden lg:flex items-center justify-center px-3 py-1.5 border-4 border-[#0a0a0a] shadow-[4px_4px_0_#0a0a0a] z-10 pointer-events-none select-none"
      style={{
        transform: `rotate(${rotate}deg)`,
        top,
        left,
        right,
        bottom,
        background: bg,
      }}
      aria-hidden="true"
    >
      <span
        className="font-mono font-bold text-xs tracking-widest uppercase whitespace-nowrap"
        style={{ color }}
      >
        {text}
      </span>
    </div>
  );
}

// Forme géométrique décorative SVG
function GeomShape({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`absolute hidden lg:block pointer-events-none select-none opacity-20 ${className}`}
      style={style}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="72" height="72" fill="none" stroke="#0a0a0a" strokeWidth="4" />
      <line x1="4" y1="4" x2="76" y2="76" stroke="#c41818" strokeWidth="3" />
      <line x1="76" y1="4" x2="4" y2="76" stroke="#c41818" strokeWidth="3" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative bg-[#f2ede6] border-b-4 border-[#0a0a0a] overflow-hidden min-h-[85vh] flex items-center">

      {/* ── Stickers décoratifs (desktop uniquement) ── */}
      <Sticker text="⚠ DANGER" rotate={-8} top="12%" left="3%" variant="red" />
      <Sticker text="INTERDIT -18" rotate={14} top="18%" right="4%" variant="dark" />
      <Sticker text="LOT N°666" rotate={-5} bottom="20%" left="5%" variant="yellow" />
      <Sticker text="100% ÉTHIQUE* *LOL" rotate={10} bottom="25%" right="3%" variant="red" />
      <Sticker text="NUTRISCORE A" rotate={-12} top="55%" right="6%" variant="yellow" />

      {/* Formes géométriques décoratives */}
      <GeomShape className="w-24 h-24" style={{ top: "8%", right: "14%" }} />
      <GeomShape className="w-16 h-16" style={{ bottom: "12%", left: "12%" }} />

      {/* Ligne diagonale de fond */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(196,24,24,0.04) 40px, rgba(196,24,24,0.04) 41px)",
        }}
      />

      {/* ── Contenu principal ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 flex flex-col items-start gap-8 w-full">

        {/* Pré-titre */}
        <div className="border-4 border-[#c41818] bg-[#c41818] px-4 py-1 rotate-[-1deg]">
          <span className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase font-bold">
            ⚠ NOUVEAU — ÉDITION 2026
          </span>
        </div>

        {/* Titre massif */}
        <h1 className="flex flex-col gap-0 leading-none">
          <span
            className="font-anton text-[#0a0a0a] text-[clamp(4rem,15vw,9rem)] uppercase leading-none tracking-tight rotate-[-1deg] inline-block"
          >
            VIANDE.
          </span>
          <span
            className="font-anton text-[#c41818] text-[clamp(4rem,15vw,9rem)] uppercase leading-none tracking-tight rotate-[0.5deg] inline-block ml-4 sm:ml-12"
          >
            HUMAINE.
          </span>
          <span
            className="font-anton text-[#0a0a0a] text-[clamp(4rem,15vw,9rem)] uppercase leading-none tracking-tight rotate-[-0.5deg] inline-block"
          >
            SÉCHÉE.
          </span>
        </h1>

        {/* Sous-titre */}
        <p className="font-mono text-[#666666] text-sm sm:text-base tracking-wide max-w-md border-l-4 border-[#c41818] pl-4">
          Le snack qui a du mordant — depuis 2026<br />
          <span className="text-[#0a0a0a] font-bold">
            100% méchants, 0% innocents.
          </span>
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <Link href="/catalogue">
            <BrutalistButton variant="primary" size="lg">
              VOIR LE CATALOGUE ✕
            </BrutalistButton>
          </Link>
          <Link href="/#valeurs">
            <BrutalistButton variant="ghost" size="lg">
              NOS VALEURS →
            </BrutalistButton>
          </Link>
        </div>

        {/* Stats satiriques */}
        <div className="flex flex-wrap gap-6 mt-4 border-t-4 border-[#0a0a0a] pt-6 w-full max-w-xl">
          {[
            { value: "5", label: "SAVEURS DISPONIBLES" },
            { value: "55G", label: "PROTÉINES / 100G" },
            { value: "0", label: "REMORDS INCLUS" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-anton text-[#c41818] text-4xl leading-none">
                {stat.value}
              </span>
              <span className="font-mono text-[#0a0a0a] text-[10px] tracking-widest uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bordure décorative droite (desktop) ── */}
      <div
        className="hidden lg:block absolute right-0 top-0 h-full w-1.5 bg-[#c41818]"
        aria-hidden="true"
      />
    </section>
  );
}
