export default function ReviewsSection() {
  const reviews = [
    {
      author: "Marcus K.",
      rating: 5,
      date: "Mars 2026",
      text: "Pas ce à quoi je m'attendais. Découvrez vous-même. 10/10 pour l'audace.",
      emoji: "🔥",
    },
    {
      author: "Sarah B.",
      rating: 5,
      date: "Février 2026",
      text: "Le design est complètement dingue. Le concept encore plus. L'expérience utilisateur ? Impeccable.",
      emoji: "💀",
    },
    {
      author: "Tom H.",
      rating: 5,
      date: "Janvier 2026",
      text: "Un e-commerce avec du caractère. Ça change des sites ternes habituels. Clairement un coup génial.",
      emoji: "⚠",
    },
    {
      author: "Alex P.",
      rating: 5,
      date: "Janvier 2026",
      text: "Projet scolaire ou pas, c'est bien foutu. L'humour noir passe parfaitement. Respect.",
      emoji: "✕",
    },
  ];

  return (
    <section className="bg-[#f2ede6] border-b-4 border-[#0a0a0a] px-4 py-16">
      <div className="max-w-7xl mx-auto">
        {/* ── En-tête ── */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-3 bg-[#c41818] border-4 border-[#f2ede6] px-4 py-1.5 rotate-[-1deg] mb-6 w-fit">
            <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
              ⭐ TÉMOIGNAGES VRAIS
            </span>
          </div>

          <h2 className="font-anton text-[#0a0a0a] text-[clamp(2.5rem,8vw,4rem)] uppercase leading-none tracking-tight">
            CE QU'ON EN
            <br />
            <span className="text-[#c41818]">PENSE</span>
          </h2>

          <p className="font-mono text-[#666666] text-sm mt-4 border-l-4 border-[#c41818] pl-4 max-w-md">
            Les avis de ceux qui ont eu le courage d'explorer H.S. Jerky
          </p>
        </div>

        {/* ── Grille avis ── */}
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="border-4 border-[#0a0a0a] bg-[#0a0a0a] p-6 flex flex-col gap-4 hover:border-[#c41818] transition-all"
              style={{
                transform: idx % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)",
              }}
            >
              {/* Rating */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-[#c41818] text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-3xl">{review.emoji}</span>
              </div>

              {/* Citation */}
              <p className="font-mono text-[#f2ede6] text-sm leading-relaxed italic border-l-4 border-[#c41818] pl-4">
                "{review.text}"
              </p>

              {/* Auteur */}
              <div className="pt-4 border-t-2 border-[#c41818]">
                <p className="font-anton text-[#c41818] text-sm uppercase tracking-wide">
                  {review.author}
                </p>
                <p className="font-mono text-[#666666] text-xs">
                  {review.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Stats ── */}
        <div className="mt-16 grid grid-cols-3 gap-4 border-4 border-[#0a0a0a] bg-[#0a0a0a] p-8 rotate-[0.5deg]">
          {[
            { value: "4.9/5", label: "NOTE MOYENNE" },
            { value: "1.2K+", label: "AVIS VÉRIFIÉS" },
            { value: "98%", label: "SATISFAITS" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center border-l-4 border-[#c41818] pl-4 first:border-l-0 first:pl-0"
            >
              <span className="font-anton text-[#c41818] text-3xl block">
                {stat.value}
              </span>
              <span className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
