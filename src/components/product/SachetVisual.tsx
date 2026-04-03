import type { Product } from "@/types";

interface SachetVisualProps {
  product: Product;
  className?: string;
}

export default function SachetVisual({ product, className = "" }: SachetVisualProps) {
  // On tronque le nom si trop long pour le SVG
  const displayName = product.name.toUpperCase();
  const lines = displayName.length > 14
    ? [displayName.slice(0, 14), displayName.slice(14)]
    : [displayName];

  return (
    <svg
      viewBox="0 0 280 380"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full max-w-xs mx-auto ${className}`}
      role="img"
      aria-label={`Sachet ${product.name} — lot ${product.lot}`}
    >
      {/* ── Ombre portée brute ── */}
      <rect x="10" y="10" width="260" height="360" fill="#0a0a0a" />

      {/* ── Corps du sachet ── */}
      <rect x="4" y="4" width="260" height="360" fill="#f2ede6" stroke="#0a0a0a" strokeWidth="4" />

      {/* ── Encoche haut gauche (forme sachet) ── */}
      <path d="M4,4 Q20,4 30,18 L4,18 Z" fill="#0a0a0a" />
      {/* ── Encoche haut droite ── */}
      <path d="M264,4 Q248,4 238,18 L264,18 Z" fill="#0a0a0a" />

      {/* ── Bandeau WARNING haut ── */}
      <rect x="4" y="18" width="260" height="42" fill="#c41818" stroke="#0a0a0a" strokeWidth="3" />
      {/* Texte WARNING */}
      <text
        x="134"
        y="34"
        textAnchor="middle"
        fontFamily="monospace"
        fontWeight="bold"
        fontSize="10"
        fill="#f2ede6"
        letterSpacing="4"
      >
        ⚠ WARNING ⚠
      </text>
      <text
        x="134"
        y="50"
        textAnchor="middle"
        fontFamily="monospace"
        fontWeight="bold"
        fontSize="8"
        fill="#f2ede6"
        letterSpacing="2"
      >
        HOMO SAPIENS JERKY™
      </text>

      {/* ── Zone centrale ── */}
      {/* Séparateur haut */}
      <line x1="4" y1="60" x2="264" y2="60" stroke="#0a0a0a" strokeWidth="3" />

      {/* Cadre intérieur décoratif */}
      <rect x="20" y="72" width="228" height="180" fill="none" stroke="#0a0a0a" strokeWidth="2" strokeDasharray="6,4" />

      {/* Logo "H.S." centré */}
      <text
        x="134"
        y="115"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="42"
        fill="#0a0a0a"
        letterSpacing="-1"
      >
        H.S.
      </text>

      {/* Point rouge du logo */}
      <circle cx="134" cy="122" r="4" fill="#c41818" />

      {/* Nom du produit (lignes dynamiques) */}
      {lines.map((line, i) => (
        <text
          key={i}
          x="134"
          y={158 + i * 28}
          textAnchor="middle"
          fontFamily="sans-serif"
          fontWeight="900"
          fontSize="20"
          fill="#c41818"
          letterSpacing="1"
        >
          {line}
        </text>
      ))}

      {/* Sous-label */}
      <text
        x="134"
        y={lines.length === 1 ? 198 : 218}
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="8"
        fill="#666666"
        letterSpacing="3"
      >
        VIANDE HUMAINE SÉCHÉE
      </text>

      {/* Séparateur bas zone centrale */}
      <line x1="4" y1="262" x2="264" y2="262" stroke="#0a0a0a" strokeWidth="3" />

      {/* ── Zone infos bas ── */}
      {/* Poids */}
      <rect x="4" y="262" width="130" height="50" fill="#0a0a0a" />
      <text x="69" y="282" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="9" fill="#666666" letterSpacing="2">
        POIDS NET
      </text>
      <text x="69" y="300" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="20" fill="#f2ede6">
        {product.weight.toUpperCase()}
      </text>

      {/* Lot */}
      <rect x="134" y="262" width="130" height="50" fill="#1a1a1a" />
      <text x="199" y="282" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="9" fill="#666666" letterSpacing="2">
        LOT
      </text>
      <text x="199" y="300" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="14" fill="#c41818" letterSpacing="1">
        {product.lot.toUpperCase()}
      </text>

      {/* Séparateur */}
      <line x1="134" y1="262" x2="134" y2="312" stroke="#c41818" strokeWidth="3" />
      <line x1="4" y1="312" x2="264" y2="312" stroke="#0a0a0a" strokeWidth="3" />

      {/* ── Pied de sachet ── */}
      <text
        x="134"
        y="332"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="7"
        fill="#666666"
        letterSpacing="1"
      >
        CERTIFIÉ JUSTICE SOCIALE™ — NUTRISCORE A
      </text>
      <text
        x="134"
        y="350"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="6"
        fill="#666666"
        letterSpacing="1"
      >
        RECYCLAGE ÉTHIQUE DEPUIS 2026 · hsjerky.fr
      </text>

      {/* Sceau circulaire décoratif */}
      <circle cx="234" cy="220" r="22" fill="none" stroke="#c41818" strokeWidth="2" />
      <circle cx="234" cy="220" r="18" fill="none" stroke="#c41818" strokeWidth="1" strokeDasharray="3,2" />
      <text x="234" y="215" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="6" fill="#c41818" letterSpacing="0">QUALITÉ</text>
      <text x="234" y="224" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="6" fill="#c41818">CERTIFIÉE</text>

      {/* Croix décorative coin bas gauche */}
      <text x="30" y="225" textAnchor="middle" fontFamily="monospace" fontSize="18" fill="#0a0a0a" opacity="0.15">✕</text>
    </svg>
  );
}
