import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Connexion / Inscription — H.S. Jerky",
  description: "Accédez à votre espace client H.S. Jerky. Sans casier judiciaire requis.",
};

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-[#f2ede6] flex flex-col">

      {/* ── En-tête ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-10">
        <div className="max-w-lg mx-auto flex flex-col gap-3">
          <div
            className="inline-flex items-center gap-3 bg-[#c41818] border-4 border-[#f2ede6] px-4 py-1 self-start"
            style={{ transform: "rotate(-1deg)" }}
          >
            <span className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
              ⚠ ACCÈS RESTREINT ⚠
            </span>
          </div>

          <h1 className="font-anton text-[#f2ede6] text-[clamp(2.5rem,9vw,5.5rem)] uppercase leading-none tracking-tight">
            MON COMPTE
          </h1>

          <p className="font-mono text-[#666666] text-sm tracking-wide border-l-4 border-[#c41818] pl-4">
            Zone sécurisée. Casier judiciaire non requis.{" "}
            <span className="text-[#f2ede6]">Mais surveillé.</span>
          </p>
        </div>
      </div>

      {/* ── Formulaire centré ── */}
      <div className="flex-1 flex items-start justify-center px-4 py-12">
        <div className="w-full max-w-lg flex flex-col gap-6">

          {/* Carte formulaire */}
          <div className="border-4 border-[#0a0a0a] bg-[#f2ede6] shadow-[10px_10px_0_#0a0a0a]">
            {/* Header carte */}
            <div className="border-b-4 border-[#0a0a0a] bg-[#1a1a1a] px-6 py-4">
              <p className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
                IDENTIFICATION REQUISE
              </p>
              <p className="font-mono text-[#666666] text-[10px] mt-1 tracking-wide">
                Vos données sont traitées avec le même soin que nos produits.
              </p>
            </div>
            {/* Corps formulaire */}
            <div className="p-6">
              <AuthForm />
            </div>
          </div>

          {/* Bloc info Supabase (dev uniquement) */}
          <div className="border-4 border-[#e8a012] bg-[#f2ede6] p-4 rotate-[-0.5deg]">
            <p className="font-mono font-bold text-[#e8a012] text-[10px] tracking-widest uppercase mb-1">
              ⚠ MODE DÉVELOPPEMENT
            </p>
            <p className="font-mono text-[#666666] text-[9px] leading-relaxed">
              L&apos;authentification Supabase est simulée visuellement. Pour activer les vrais appels,
              configurer <span className="text-[#0a0a0a] font-bold">.env.local</span> avec les clés
              Supabase et décommenter les appels dans{" "}
              <span className="text-[#0a0a0a] font-bold">AuthForm.tsx</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
