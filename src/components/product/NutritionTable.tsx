import type { NutritionInfo } from "@/types";

interface NutritionTableProps {
  nutrition: NutritionInfo;
  /** Poids du sachet en grammes (ex: 80) */
  sachetWeight?: number;
}

interface NutritionRow {
  label: string;
  unit: string;
  per100g: number;
  /** Valeur arrondie à 1 décimale */
  format?: (v: number) => string;
}

export default function NutritionTable({
  nutrition,
  sachetWeight = 80,
}: NutritionTableProps) {
  const ratio = sachetWeight / 100;

  const rows: NutritionRow[] = [
    { label: "Valeur énergétique", unit: "kcal", per100g: nutrition.calories },
    { label: "Protéines", unit: "g", per100g: nutrition.proteines },
    {
      label: "Matières grasses",
      unit: "g",
      per100g: nutrition.lipides,
      format: (v) => v.toFixed(1),
    },
    {
      label: "dont acides gras saturés",
      unit: "g",
      per100g: +(nutrition.lipides * 0.3).toFixed(1),
      format: (v) => v.toFixed(1),
    },
    {
      label: "Glucides",
      unit: "g",
      per100g: nutrition.glucides,
      format: (v) => v.toFixed(1),
    },
    {
      label: "dont sucres",
      unit: "g",
      per100g: +(nutrition.glucides * 0.4).toFixed(1),
      format: (v) => v.toFixed(1),
    },
    {
      label: "Sel",
      unit: "g",
      per100g: nutrition.sel,
      format: (v) => v.toFixed(2),
    },
  ];

  const fmt = (row: NutritionRow, value: number) =>
    row.format ? row.format(value) : String(Math.round(value));

  const isSubRow = (label: string) => label.startsWith("dont");

  return (
    <div className="border-4 border-[#0a0a0a] overflow-hidden">
      {/* ── En-tête WARNING ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-3">
        <p className="font-mono font-bold text-[#c41818] text-[10px] tracking-widest uppercase">
          ⚠ INFORMATIONS NUTRITIONNELLES ⚠
        </p>
        <p className="font-mono text-[#666666] text-[9px] tracking-wide mt-0.5">
          Valeurs moyennes pour 100g et par sachet ({sachetWeight}g)
        </p>
      </div>

      {/* ── En-tête de colonnes ── */}
      <div className="grid grid-cols-3 border-b-4 border-[#0a0a0a] bg-[#1a1a1a]">
        <div className="col-span-1 px-3 py-2 border-r-4 border-[#0a0a0a]">
          <span className="font-mono font-bold text-[#f2ede6] text-[9px] tracking-widest uppercase">
            NUTRIMENT
          </span>
        </div>
        <div className="px-3 py-2 border-r-2 border-[#333333] text-center">
          <span className="font-mono font-bold text-[#f2ede6] text-[9px] tracking-widest uppercase">
            100G
          </span>
        </div>
        <div className="px-3 py-2 text-center">
          <span className="font-mono font-bold text-[#c41818] text-[9px] tracking-widest uppercase">
            {sachetWeight}G
          </span>
        </div>
      </div>

      {/* ── Lignes ── */}
      {rows.map((row, i) => {
        const perSachet = row.per100g * ratio;
        const isSub = isSubRow(row.label);
        const isEven = i % 2 === 0;

        return (
          <div
            key={row.label}
            className={[
              "grid grid-cols-3 border-b-2",
              i === rows.length - 1 ? "border-b-0" : "border-[#0a0a0a]",
              isEven ? "bg-[#f2ede6]" : "bg-[#ede8e0]",
            ].join(" ")}
          >
            {/* Nom du nutriment */}
            <div
              className={[
                "col-span-1 px-3 py-2.5 border-r-4 border-[#0a0a0a] flex items-center",
                isSub ? "pl-6" : "",
              ].join(" ")}
            >
              <span
                className={[
                  "font-mono text-[10px] leading-tight",
                  isSub ? "text-[#666666] italic" : "font-bold text-[#0a0a0a]",
                ].join(" ")}
              >
                {isSub ? row.label.replace("dont ", "↳ ") : row.label}
              </span>
            </div>

            {/* Valeur pour 100g */}
            <div className="px-3 py-2.5 border-r-2 border-[#cccccc] flex items-center justify-end">
              <span className="font-mono text-[#0a0a0a] text-xs font-bold tabular-nums">
                {fmt(row, row.per100g)}
                <span className="text-[#666666] font-normal text-[10px] ml-0.5">
                  {row.unit}
                </span>
              </span>
            </div>

            {/* Valeur par sachet */}
            <div className="px-3 py-2.5 flex items-center justify-end">
              <span className="font-mono text-[#c41818] text-xs font-bold tabular-nums">
                {fmt(row, perSachet)}
                <span className="text-[#666666] font-normal text-[10px] ml-0.5">
                  {row.unit}
                </span>
              </span>
            </div>
          </div>
        );
      })}

      {/* ── Pied de tableau ── */}
      <div className="border-t-4 border-[#0a0a0a] bg-[#f2ede6] px-4 py-2">
        <p className="font-mono text-[#666666] text-[9px] leading-relaxed">
          * Les valeurs nutritionnelles sont calculées sur la base d&apos;une
          alimentation de référence de 2000 kcal/jour.{" "}
          <span className="text-[#c41818]">
            H.S. Jerky décline toute responsabilité sur votre régime alimentaire.
          </span>
        </p>
      </div>
    </div>
  );
}
