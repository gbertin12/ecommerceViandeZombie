import Link from "next/link";
import BrutalistButton from "@/components/ui/BrutalistButton";

export default function ProductNotFound() {
  return (
    <div className="min-h-[70vh] bg-[#f2ede6] flex items-center justify-center px-4">
      <div className="max-w-lg w-full flex flex-col gap-6 items-start">

        {/* Badge erreur */}
        <div
          className="bg-[#c41818] border-4 border-[#0a0a0a] px-4 py-1 shadow-[4px_4px_0_#0a0a0a]"
          style={{ transform: "rotate(-1deg)" }}
        >
          <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
            ⚠ ERREUR 404 ⚠
          </span>
        </div>

        {/* Titre */}
        <h1 className="font-anton text-[#0a0a0a] text-[clamp(4rem,15vw,8rem)] uppercase leading-none tracking-tight">
          PRODUIT
          <br />
          <span className="text-[#c41818]">INTROUVABLE</span>
        </h1>

        {/* Message cynique */}
        <div className="border-l-4 border-[#c41818] pl-4">
          <p className="font-mono text-[#666666] text-sm leading-relaxed">
            Ce produit n&apos;existe pas dans notre catalogue.<br />
            Soit il n&apos;a jamais existé. Soit il a été acquitté.<br />
            <span className="text-[#0a0a0a] font-bold">
              Dans les deux cas, la justice a mal fonctionné.
            </span>
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/catalogue">
            <BrutalistButton variant="primary" size="lg">
              RETOUR AU CATALOGUE ✕
            </BrutalistButton>
          </Link>
          <Link href="/">
            <BrutalistButton variant="ghost" size="lg">
              ACCUEIL →
            </BrutalistButton>
          </Link>
        </div>

        {/* Décoration */}
        <p className="font-mono text-[#666666] text-[10px] tracking-widest uppercase">
          LOT N°404 — RÉFÉRENCE EXPIRÉE — STOCK : 0
        </p>
      </div>
    </div>
  );
}
