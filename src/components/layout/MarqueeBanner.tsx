// Animation CSS uniquement — aucun JS nécessaire
// Le keyframe `marquee` est défini dans globals.css
export default function MarqueeBanner() {
  const messages = [
    "NOUVEAU GOÛT : POLITICIEN FUMÉ",
    "✕",
    "100% MÉCHANTS, 0% INNOCENTS",
    "✕",
    "LIVRAISON GRATUITE POUR LES RÉCIDIVISTES",
    "✕",
    "CERTIFIÉ JUSTICE SOCIALE",
    "✕",
    "NUTRISCORE A — NUTRIÉTHIQUE Z",
    "✕",
    "DISPONIBLE BIENTÔT : LE LOBBYISTE SÉCHÉ",
    "✕",
  ];

  // On duplique pour un défilement sans coupure
  const track = [...messages, ...messages];

  return (
    <div
      className="w-full overflow-hidden bg-[#c41818] border-y-4 border-[#0a0a0a] py-2"
      aria-label="Bandeau promotionnel"
    >
      <div className="marquee-track flex gap-8 whitespace-nowrap w-max">
        {track.map((msg, i) => (
          <span
            key={i}
            className="font-anton text-[#f2ede6] text-sm tracking-widest uppercase"
          >
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
}
