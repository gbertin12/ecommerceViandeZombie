"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, AlertTriangle, LogIn, UserPlus } from "lucide-react";
import type { AuthMode } from "@/types";
import BrutalistButton from "@/components/ui/BrutalistButton";

// TODO: importer et utiliser signIn / signUp depuis @/lib/supabase
// import { signIn, signUp } from "@/lib/supabase";

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const isLogin = mode === "login";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        // TODO: remplacer par → await signIn(email, password);
        // const { session } = await signIn(email, password);
        // router.push("/panier");

        // Simulation visuelle — succès immédiat
        await simulateDelay(800);
        setSuccess(true);
        setTimeout(() => router.push("/panier"), 1200);
      } else {
        // TODO: remplacer par → await signUp(email, password);
        // const { user } = await signUp(email, password);
        // if (user) setSuccess(true);

        // Simulation visuelle — confirmation inscription
        await simulateDelay(800);
        setSuccess(true);
        setTimeout(() => router.push("/panier"), 1200);
      }
    } catch (err: unknown) {
      // TODO: affiner les messages d'erreur Supabase (email déjà utilisé, mot de passe trop court…)
      const msg = err instanceof Error ? err.message : "Une erreur est survenue. La justice est aveugle.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#f2ede6] text-[#0a0a0a] font-mono text-sm tracking-wide border-4 border-[#0a0a0a] focus:border-[#c41818] outline-none px-4 py-3 placeholder:text-[#999999] shadow-[4px_4px_0_#0a0a0a] focus:shadow-[4px_4px_0_#c41818]";

  if (success) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <div className="w-20 h-20 border-4 border-[#0a0a0a] bg-[#0a0a0a] flex items-center justify-center shadow-[6px_6px_0_#c41818]">
          <span className="text-4xl">✓</span>
        </div>
        <div className="text-center flex flex-col gap-2">
          <p className="font-anton text-[#0a0a0a] text-2xl uppercase">
            {isLogin ? "ACCÈS ACCORDÉ" : "COMPTE CRÉÉ"}
          </p>
          <p className="font-mono text-[#666666] text-sm">
            {isLogin
              ? "Bienvenue. Le jury vous attendait."
              : "Votre dossier a été enregistré. Sans casier (pour l'instant)."}
          </p>
          <p className="font-mono text-[#c41818] text-xs tracking-widest uppercase animate-pulse">
            Redirection en cours...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">

      {/* ── Toggle Connexion / Inscription ── */}
      <div className="flex border-4 border-[#0a0a0a]">
        <button
          type="button"
          onClick={() => { setMode("login"); setError(null); }}
          className={[
            "flex-1 flex items-center justify-center gap-2 py-3 font-mono font-bold text-xs tracking-widest uppercase border-r-2 border-[#0a0a0a]",
            isLogin
              ? "bg-[#0a0a0a] text-[#f2ede6]"
              : "bg-[#f2ede6] text-[#666666] hover:text-[#0a0a0a]",
          ].join(" ")}
        >
          <LogIn size={14} strokeWidth={2.5} />
          CONNEXION
        </button>
        <button
          type="button"
          onClick={() => { setMode("signup"); setError(null); }}
          className={[
            "flex-1 flex items-center justify-center gap-2 py-3 font-mono font-bold text-xs tracking-widest uppercase border-l-2 border-[#0a0a0a]",
            !isLogin
              ? "bg-[#0a0a0a] text-[#f2ede6]"
              : "bg-[#f2ede6] text-[#666666] hover:text-[#0a0a0a]",
          ].join(" ")}
        >
          <UserPlus size={14} strokeWidth={2.5} />
          INSCRIPTION
        </button>
      </div>

      {/* ── Message d'erreur ── */}
      {error && (
        <div className="flex items-start gap-3 bg-[#c41818] border-4 border-[#0a0a0a] px-4 py-3 shadow-[4px_4px_0_#0a0a0a]" role="alert">
          <AlertTriangle size={16} className="text-[#f2ede6] shrink-0 mt-0.5" strokeWidth={2.5} />
          <div>
            <p className="font-mono font-bold text-[#f2ede6] text-[10px] tracking-widest uppercase">
              ⚠ ACCÈS REFUSÉ
            </p>
            <p className="font-mono text-[#f2ede6] text-xs mt-0.5 leading-relaxed">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* ── Formulaire ── */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono font-bold text-[#0a0a0a] text-[10px] tracking-widest uppercase">
            ADRESSE EMAIL *
          </label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            className={inputClass}
            disabled={loading}
          />
        </div>

        {/* Mot de passe */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono font-bold text-[#0a0a0a] text-[10px] tracking-widest uppercase">
            MOT DE PASSE *{" "}
            {!isLogin && (
              <span className="text-[#666666] font-normal normal-case tracking-normal">
                (8 caractères minimum)
              </span>
            )}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
              minLength={isLogin ? undefined : 8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isLogin ? "••••••••" : "Minimum 8 caractères"}
              className={`${inputClass} pr-14`}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-0 bottom-0 w-12 border-l-4 border-[#0a0a0a] flex items-center justify-center text-[#666666] hover:text-[#0a0a0a] hover:bg-[#e0dbd2]"
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {showPassword
                ? <EyeOff size={16} strokeWidth={2} />
                : <Eye size={16} strokeWidth={2} />}
            </button>
          </div>
        </div>

        {/* Mot de passe oublié (mode login uniquement) */}
        {isLogin && (
          <button
            type="button"
            className="font-mono text-[#666666] text-[10px] tracking-widest uppercase text-left hover:text-[#c41818]"
            onClick={() => setError("Réinitialisation par email — fonctionnalité à venir (TODO Supabase).")}
          >
            MOT DE PASSE OUBLIÉ ?
          </button>
        )}

        {/* Submit */}
        <BrutalistButton
          type="submit"
          variant="danger"
          size="lg"
          fullWidth
          disabled={loading}
          className="flex items-center justify-center gap-3 mt-2"
        >
          {loading ? (
            <span className="animate-pulse tracking-widest">VÉRIFICATION EN COURS...</span>
          ) : isLogin ? (
            <><LogIn size={16} strokeWidth={2.5} /> SE CONNECTER ✕</>
          ) : (
            <><UserPlus size={16} strokeWidth={2.5} /> CRÉER MON COMPTE ✕</>
          )}
        </BrutalistButton>
      </form>

      {/* ── Mention légale satirique ── */}
      <p className="font-mono text-[#666666] text-[9px] tracking-wide leading-relaxed text-center border-t-2 border-[#e0dbd2] pt-4">
        En vous connectant, vous acceptez nos CGV (non disponibles), notre politique de
        confidentialité (inexistante) et le fait que vos données seront traitées avec autant
        de soin que nos ingrédients principaux.{" "}
        <span className="text-[#c41818]">*LOL</span>
      </p>
    </div>
  );
}

// Utilitaire de délai pour la simulation
function simulateDelay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
