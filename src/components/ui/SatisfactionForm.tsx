"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import BrutalistButton from "@/components/ui/BrutalistButton";
import type { SatisfactionFeedback } from "@/types";

const EMOJIS: { value: number; emoji: string; label: string; caption: string }[] = [
  { value: 1, emoji: "🤢", label: "Très insatisfait", caption: "HONTEUX" },
  { value: 2, emoji: "😐", label: "Insatisfait", caption: "MOYEN" },
  { value: 3, emoji: "🫤", label: "Neutre", caption: "PASSABLE" },
  { value: 4, emoji: "😈", label: "Satisfait", caption: "COUPABLE" },
  { value: 5, emoji: "🔪", label: "Très satisfait", caption: "RÉCIDIVISTE" },
];

interface SatisfactionFormProps {
  orderId?: string;
}

export default function SatisfactionForm({ orderId }: SatisfactionFormProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return;

    setLoading(true);

    const feedback: SatisfactionFeedback = {
      orderId,
      rating,
      comment: comment.trim() || undefined,
    };

    // TODO: sendSatisfactionFeedback(orderId, rating, comment) — voir lib/supabase.ts
    // await sendSatisfactionFeedback(feedback.orderId ?? "", feedback.rating, feedback.comment);
    console.log("[SatisfactionForm] Feedback à envoyer :", feedback);

    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <span className="text-5xl" role="img" aria-label="Merci">🔪</span>
        <div>
          <p className="font-anton text-[#0a0a0a] text-2xl uppercase">
            AVIS ENREGISTRÉ
          </p>
          <p className="font-mono text-[#666666] text-sm mt-1 leading-relaxed">
            Merci pour votre retour. Il sera traité avec le même soin que nos autres dossiers.
            <br />
            <span className="text-[#c41818] font-bold">Récidive recommandée.</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

      {/* ── Sélection emoji ── */}
      <div className="flex flex-col gap-3">
        <p className="font-mono font-bold text-[#0a0a0a] text-[10px] tracking-widest uppercase">
          VOTRE VERDICT *
        </p>
        <div className="flex gap-2 sm:gap-3 justify-between">
          {EMOJIS.map(({ value, emoji, label, caption }) => {
            const isSelected = rating === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-label={label}
                aria-pressed={isSelected}
                className={[
                  "flex-1 flex flex-col items-center gap-1 py-3 border-4 shadow-[4px_4px_0_#0a0a0a]",
                  "hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]",
                  isSelected
                    ? "border-[#c41818] bg-[#c41818] shadow-none translate-x-[4px] translate-y-[4px]"
                    : "border-[#0a0a0a] bg-[#f2ede6]",
                ].join(" ")}
              >
                <span className="text-2xl sm:text-3xl" role="img" aria-hidden="true">
                  {emoji}
                </span>
                <span
                  className={[
                    "font-mono font-bold text-[8px] tracking-widest uppercase leading-none",
                    isSelected ? "text-[#f2ede6]" : "text-[#666666]",
                  ].join(" ")}
                >
                  {caption}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Commentaire optionnel ── */}
      <div className="flex flex-col gap-1.5">
        <label className="font-mono font-bold text-[#0a0a0a] text-[10px] tracking-widest uppercase">
          COMMENTAIRE{" "}
          <span className="text-[#666666] font-normal normal-case tracking-normal text-[9px]">
            (optionnel)
          </span>
        </label>
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Décrivez votre expérience. Le jury prend note."
          className="w-full bg-[#f2ede6] text-[#0a0a0a] font-mono text-sm border-4 border-[#0a0a0a] focus:border-[#c41818] outline-none px-4 py-3 resize-none placeholder:text-[#999999] shadow-[4px_4px_0_#0a0a0a] focus:shadow-[4px_4px_0_#c41818] tracking-wide"
          maxLength={300}
        />
        <p className="font-mono text-[#999999] text-[9px] text-right">
          {comment.length}/300
        </p>
      </div>

      {/* ── Submit ── */}
      <BrutalistButton
        type="submit"
        variant={rating ? "danger" : "ghost"}
        size="md"
        fullWidth
        disabled={!rating || loading}
        className="flex items-center justify-center gap-2"
      >
        {loading ? (
          <span className="animate-pulse">TRANSMISSION EN COURS...</span>
        ) : (
          <>
            <Send size={14} strokeWidth={2.5} />
            SOUMETTRE MON VERDICT ✕
          </>
        )}
      </BrutalistButton>
    </form>
  );
}
