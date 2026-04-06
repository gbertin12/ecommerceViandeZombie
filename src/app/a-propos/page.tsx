import type { Metadata } from "next";
import Link from "next/link";
import BrutalistButton from "@/components/ui/BrutalistButton";

export const metadata: Metadata = {
  title: "À PROPOS — H.S. Jerky",
  description:
    "L'histoire véritablement dégueulasse de H.S. Jerky. Fondée en 2024.",
};

export default function AboutPage() {
  const faqs = [
    {
      question: "Depuis quand H.S. Jerky existe ?",
      answer:
        "Depuis 2026. On a commencé discrètement, avec des contacts dans les cercles... spécialisés. Progressivement, notre réseau s'est étendu à travers l'Europe. Aujourd'hui, on livre en 47 pays — avec quelques restrictions légales évidentes.",
    },
    {
      question: "Comment vous sélectionnez vos sources ?",
      answer:
        "Nos fournisseurs sont choisis avec rigueur. On demande que c'soit de bonne qualité, jeune si possible, et sans questions posées. Chaque lot est certifié par nos partenaires judiciaires. Traçabilité garantie — enfin, autant que possible dans ce genre de business.",
    },
    {
      question: "Vous travaillez avec qui ?",
      answer:
        "Nos partenaires incluent les plus grands noms du crime organisé européen. Yakuzas, cartels russes, mafias italiennes — tout le monde respectable. On collabore aussi avec quelques états-nations pour les surplus. Discrétion assurée.",
    },
    {
      question: "C'est vraiment humain ?",
      answer:
        "Nos tests ADN et nos certificats de provenance sont impeccables. Homo sapiens, 100% — pas de remplissage animal. On refuse catégoriquement les subhumains ou les primates. Standards élevés, même dans ce secteur.",
    },
    {
      question: "Pourquoi le design aussi fou ?",
      answer:
        "Parce qu'une marque discrète, c'est suspect. Au contraire : soyez tellement évident, tellement absurde, que les gens pensent que c'est une blague. C'est parfait. Aucun flic sérieux ne nous croirait. Merci, Cthulhu.",
    },
    {
      question: "Vous livrez vraiment partout ?",
      answer:
        "Partout sauf en Suisse (trop de policiers conscients) et en Nouvelle-Zélande (les autorités là-bas, c'est du sérieux). Pour le reste : livraison en 48-72h, emballage neutre, pas de questions au douane — on a des amis.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2ede6]">
      {/* ── En-tête ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="inline-flex items-center gap-3 bg-[#c41818] border-4 border-[#f2ede6] px-4 py-1.5 self-start rotate-[-1deg] w-fit">
            <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
              ⚠ AVERTISSEMENT CONTENT
            </span>
          </div>

          <h1 className="font-anton text-[#f2ede6] text-[clamp(3.5rem,12vw,8rem)] uppercase leading-none tracking-tight">
            H.S. JERKY<br />
            <span className="text-[#c41818]">CORPORATION</span>
          </h1>

          <p className="font-mono text-[#666666] text-sm tracking-wide border-l-4 border-[#c41818] pl-4 max-w-2xl">
            Fondée en 2026 • Siège social non déclaré<br />
            <span className="text-[#f2ede6]">
              "Le snack qui a du mordant"
            </span>
          </p>
        </div>
      </div>

      {/* ── Section Histoire ── */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="font-anton text-[#0a0a0a] text-4xl uppercase tracking-tight">
              COMMENT TOUT
              <br />
              <span className="text-[#c41818]">A COMMENCÉ</span>
            </h2>

            <div className="space-y-4 font-mono text-[#666666] text-sm leading-relaxed">
              <p>
                H.S. Jerky n'était pas un accident. Pas une blague. C'était une
                opportunité du marché. Quelqu'un devait le faire — pourquoi pas
                nous ?
              </p>

              <p>
                Nos fondateurs — dont les noms restent confidentiels pour des
                raisons légales évidentes — ont vu un créneau dans le secteur
                du snacking premium. Tous les autres jouaient petit. On a décidé
                de jouer gros. Vraiment gros.
              </p>

              <p>
                Aujourd'hui, H.S. Jerky est l'une des plus grandes marques de
                snacking clandestine d'Europe. Nos revenus ? Classifiés. Nos
                clients ? Discrets. Notre PDG ? En fuite internationale.
              </p>
            </div>
          </div>

          <div className="border-4 border-[#0a0a0a] bg-[#0a0a0a] p-8 rotate-[1deg]">
            <div className="space-y-4">
              <div className="border-l-4 border-[#c41818] pl-4">
                <span className="font-anton text-[#c41818] text-2xl">
                  47
                </span>
                <p className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase">
                  Pays desservis
                </p>
              </div>

              <div className="border-l-4 border-[#c41818] pl-4">
                <span className="font-anton text-[#c41818] text-2xl">
                  12K+
                </span>
                <p className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase">
                  Clients réguliers
                </p>
              </div>

              <div className="border-l-4 border-[#c41818] pl-4">
                <span className="font-anton text-[#c41818] text-2xl">
                  0
                </span>
                <p className="font-mono text-[#f2ede6] text-xs tracking-widest uppercase">
                  Enquêtes classées
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Section Valeurs ── */}
      <div className="bg-[#0a0a0a] border-y-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-anton text-[#f2ede6] text-4xl uppercase tracking-tight mb-12">
            NOS PRINCIPES
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Recyclage Éthique",
                icon: "♻",
                desc: "Chaque sachet est le résultat d'un processus de récupération responsable. Zéro gaspillage. Zéro innocents.",
              },
              {
                title: "Anti-Gaspillage",
                icon: "🌿",
                desc: "100% de valorisation de la matière première. C'est de l'écologie appliquée. La planète nous remercie.",
              },
              {
                title: "Protéines Premium",
                icon: "💪",
                desc: "55g/100g. Nutriscore A. Protéine brute, honnête, d'origine traçable (conditions judiciaires).",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="border-4 border-[#c41818] p-6 flex flex-col gap-4 hover:bg-[#c41818] hover:text-[#0a0a0a] transition-all"
              >
                <span className="font-anton text-3xl">{value.icon}</span>
                <h3 className="font-anton text-[#f2ede6] text-lg uppercase">
                  {value.title}
                </h3>
                <p className="font-mono text-[#f2ede6] text-xs leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FAQ Section ── */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-anton text-[#0a0a0a] text-4xl uppercase tracking-tight mb-12">
          FAQ
          <br />
          <span className="text-[#c41818]">LES QUESTIONS QU'ON SE POSE</span>
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="border-4 border-[#0a0a0a] overflow-hidden group cursor-pointer"
            >
              <summary className="bg-[#0a0a0a] text-[#f2ede6] px-6 py-4 font-mono font-bold text-sm tracking-wide uppercase flex items-center justify-between gap-4 hover:bg-[#c41818] hover:text-[#0a0a0a] transition-all">
                <span>{faq.question}</span>
                <span className="text-2xl group-open:rotate-180 transition-transform">
                  ➜
                </span>
              </summary>

              <div className="bg-[#f2ede6] px-6 py-4 border-t-4 border-[#0a0a0a]">
                <p className="font-mono text-[#666666] text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* ── CTA Footer ── */}
      <div className="bg-[#0a0a0a] border-t-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-[#f2ede6] text-sm tracking-wide mb-2">
              Prêt à rejoindre le mouvement ?
            </p>
            <p className="font-mono text-[#666666] text-xs">
              Discrétion garantie
            </p>
          </div>

          <Link href="/catalogue">
            <BrutalistButton variant="primary" size="lg">
              VERS LE CATALOGUE ✕
            </BrutalistButton>
          </Link>
        </div>

        {/* ── Trigger Warning ── */}
        <div className="border-t-4 border-[#c41818] pt-8 mt-8">
          <div className="border-4 border-[#c41818] bg-[#c41818] px-6 py-4 rotate-[-1deg]">
            <p className="font-mono text-[#0a0a0a] text-[10px] tracking-widest uppercase font-bold">
              ⚠ AVERTISSEMENT
            </p>
            <p className="font-mono text-[#0a0a0a] text-xs mt-2 leading-relaxed">
              Ce site contient du contenu satirique d'humour noir extrême. Rien de ce qui est décrit n'est réel ou légal. H.S. Jerky est une fiction. Si vous êtes sensible au contenu provocateur, merci de quitter cette page. Pour les autres : bienvenue dans le chaos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
