import { Recycle, Leaf, Zap } from "lucide-react";
import type { ReactNode } from "react";

interface ValueCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  tag: string;
  rotate: number;
  accentColor?: string;
}

function ValueCard({
  icon,
  title,
  description,
  tag,
  rotate,
  accentColor = "#c41818",
}: ValueCardProps) {
  return (
    <div
      className="group relative bg-[#f2ede6] border-4 border-[#0a0a0a] p-6 flex flex-col gap-4 shadow-[8px_8px_0_#0a0a0a] hover:shadow-none hover:translate-x-[8px] hover:translate-y-[8px] cursor-default"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Tag oblique */}
      <span
        className="absolute -top-3 -right-3 font-mono font-bold text-[9px] tracking-widest uppercase px-2 py-0.5 border-2 border-[#0a0a0a] z-10"
        style={{
          background: accentColor,
          color: accentColor === "#e8a012" ? "#0a0a0a" : "#f2ede6",
          transform: "rotate(6deg)",
        }}
        aria-hidden="true"
      >
        {tag}
      </span>

      {/* Icône */}
      <div
        className="w-14 h-14 border-4 border-[#0a0a0a] flex items-center justify-center shrink-0"
        style={{ background: accentColor }}
      >
        <span style={{ color: accentColor === "#e8a012" ? "#0a0a0a" : "#f2ede6" }}>
          {icon}
        </span>
      </div>

      {/* Texte */}
      <div className="flex flex-col gap-2">
        <h3 className="font-anton text-[#0a0a0a] text-2xl uppercase tracking-wide leading-tight">
          {title}
        </h3>
        <p className="font-mono text-[#666666] text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* Ligne décorative bas */}
      <div
        className="h-1 w-full mt-auto"
        style={{ background: accentColor }}
        aria-hidden="true"
      />
    </div>
  );
}

const values = [
  {
    icon: <Recycle size={28} strokeWidth={2.5} />,
    title: "Recyclage Éthique",
    description:
      "Chez H.S. Jerky, chaque sachet est le résultat d'un processus de récupération responsable. Zéro gaspillage. Zéro innocents. Le circuit court poussé à son extrémité logique.",
    tag: "CERTIFIÉ",
    rotate: -1,
    accentColor: "#c41818",
  },
  {
    icon: <Leaf size={28} strokeWidth={2.5} />,
    title: "Anti-Gaspillage",
    description:
      "Pourquoi laisser des ressources inexploitées quand la planète souffre ? Notre chaîne de production valorise 100% de la matière première. C'est de l'écologie appliquée.",
    tag: "ECO-FRIENDLY*",
    rotate: 1,
    accentColor: "#e8a012",
  },
  {
    icon: <Zap size={28} strokeWidth={2.5} />,
    title: "Protéines Premium",
    description:
      "55g de protéines pour 100g. Nutriscore A. Aucun édulcorant. Aucun additif suspect — juste de la protéine brute, honnête, d'origine traçable (sous conditions judiciaires).",
    tag: "NUTRISCORE A",
    rotate: -0.5,
    accentColor: "#0a0a0a",
  },
];

export default function ValuesSection() {
  return (
    <section
      id="valeurs"
      className="bg-[#f2ede6] border-b-4 border-[#0a0a0a] py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">

        {/* En-tête de section */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-16">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[#c41818] text-xs tracking-widest uppercase font-bold">
              ✕ POURQUOI NOUS CHOISIR ✕
            </span>
            <h2 className="font-anton text-[#0a0a0a] text-[clamp(2.5rem,7vw,5rem)] uppercase leading-none tracking-tight">
              NOS VALEURS
            </h2>
          </div>
          <div className="sm:ml-auto border-4 border-[#0a0a0a] bg-[#0a0a0a] px-4 py-2 rotate-[1deg]">
            <span className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase">
              *Valeurs approximatives
            </span>
          </div>
        </div>

        {/* Grille des 3 cartes — padding pour compenser les rotations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 px-2 py-4">
          {values.map((value) => (
            <ValueCard key={value.title} {...value} />
          ))}
        </div>

        {/* Disclaimer ironique */}
        <p className="font-mono text-[#666666] text-[10px] tracking-wide uppercase text-center mt-12">
          * "Éthique" est un terme relatif. H.S. Jerky décline toute responsabilité
          sur l'interprétation philosophique de ses engagements.
        </p>
      </div>
    </section>
  );
}
