import type { Metadata } from "next";
import Link from "next/link";
import BrutalistButton from "@/components/ui/BrutalistButton";

export const metadata: Metadata = {
  title: "HIRING — H.S. Jerky",
  description: "Rejoignez l'équipe H.S. Jerky. Postes disponibles. Discrétion garantie.",
};

export default function HiringPage() {
  const jobs = [
    {
      title: "Responsable de la Traçabilité des Cadavres",
      level: "SENIOR",
      salary: "€€€ + bonus détention",
      location: "Amsterdam (souterrain)",
      description:
        "Gérer la chaîne d'approvisionnement. Documenter les origines. Couvrir les traces. Familiarité avec Interpol et le Dark Web requise. Expérience en destruction de preuves un plus.",
      requirements: [
        "Min 5 ans en logistique clandestine",
        "Connaissance des juridictions sans extradition",
        "Capable de mentir sous serment avec aplomb",
        "Cryptographie avancée (PGP minimum)",
      ],
    },
    {
      title: "Avocat Spécialisé dans les Crimes Contre l'Humanité",
      level: "EXPERT",
      salary: "€€€€ + frais judiciaires illimités",
      location: "Genève ou Caïmans",
      description:
        "Gérer les poursuites judiciaires. Négocier les immunités diplomatiques. Conseiller sur les statuts de prescription. Préférence pour les avocats ayant des expériences avec la CPI.",
      requirements: [
        "Diplôme en droit international",
        "Contacts solides auprès des magistrats véreux",
        "Capable de déclassifier des documents top secret",
        "Accent suisse ou aux Îles Caïmans apprécié",
      ],
    },
    {
      title: "Conducteur de Fourgon Réfrigéré",
      level: "CONFIRMÉ",
      salary: "€€ + prime kilométrique",
      location: "Routes d'Europe de l'Est",
      description:
        "Transport de matière première sensible à travers 47 pays. Respecter la chaîne du froid. Éviter les contrôles. Capable de dormir au volant pendant 72h sans interruption.",
      requirements: [
        "Permis poids lourd international",
        "Connaissance des routes sans caméra de surveillance",
        "Capable de corrompre les douaniers",
        "Psychopathe recommandé (mais pas obligatoire)",
      ],
    },
    {
      title: "Responsable des Ressources Humaines (Recrutement des Fournisseurs)",
      level: "CONFIRMÉ",
      salary: "€€€ + commissions sur volontaires",
      location: "Balkans",
      description:
        "Recruter la matière première. Négocier les prix. Gérer les contrats d'approvisionnement long terme. Expérience en enlèvement et trafic humain requise. Discrétion absolue.",
      requirements: [
        "Parlant slave (russe, serbe, bulgare)",
        "Connaissance des mafias locales",
        "Capable de négocier avec les réseaux de traite",
        "Insensibilité émotionnelle certifiée",
      ],
    },
    {
      title: "Responsable Marketing & Relations Publiques",
      level: "SENIOR",
      salary: "€€€ + stock-options non déclarées",
      location: "Berlin ou Copenhague",
      description:
        "Gérer l'image de marque provocatrice. Construire la communauté de maniacs. Faire du PR auprès des journalistes. L'ironie est notre arme : plus c'est gros, plus c'est cru, moins on y croit.",
      requirements: [
        "Master en communication ou psychologie inversée",
        "Viral marketing & humour noir extrême",
        "Capable de faire passer un crime pour une blague",
        "Pas de conscience morale (sérieux)",
      ],
    },
    {
      title: "Data Analyst - Optimisation de la Chaîne du Froid",
      level: "TECH",
      salary: "€€€ + crypto-monnaie non traçable",
      location: "100% remote (Tor obligatoire)",
      description:
        "Analyser les données de température. Optimiser les routes d'acheminement. Machine learning pour prédire les enquêtes. Expertise en exfiltration de données requise.",
      requirements: [
        "Maîtrise Python, SQL, TensorFlow",
        "Capable de hacker les caméras de surveillance",
        "Pas de trace numérique personnelle",
        "VPN militaire + anonymat absolu",
      ],
    },
    {
      title: "Chef de Projet - Expansion Asiatique",
      level: "DIRECTOR",
      salary: "€€€€€ + nouvelle identité",
      location: "Tokyo / Séoul / Bangkok",
      description:
        "Ouvrir des filiales en Asie du Sud-Est. Partenariats avec les yakuzas et triades. Adapter le concept local. Relativement moins de risque légal dans ces juridictions.",
      requirements: [
        "Japonais, coréen ou thaï couramment",
        "Expérience en partenariats criminels transnationaux",
        "Capable de vivre en clandestinité",
        "Aimer les sushis et la prison asiatique",
      ],
    },
    {
      title: "Community Manager TikTok",
      level: "JUNIOR",
      salary: "€ + exposition maximum",
      location: "Anywhere (les vrais génies du chaos)",
      description:
        "Créer du contenu absurde pour TikTok. Viral videos sur les ventes. Les memes, c'est notre clientèle. Plus c'est dark, mieux c'est. 18-25 ans seulement (absence de responsabilité légale).",
      requirements: [
        "Aucun sens des valeurs morales",
        "Expertise TikTok / Instagram Reels",
        "Capable de faire 3 mèmes/jour minimum",
        "Parents ayant de bonnes assurances",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2ede6]">
      {/* ── En-tête ── */}
      <div className="bg-[#0a0a0a] border-b-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="inline-flex items-center gap-3 bg-[#c41818] border-4 border-[#f2ede6] px-4 py-1.5 self-start rotate-[-1deg] w-fit">
            <span className="font-mono font-bold text-[#f2ede6] text-xs tracking-widest uppercase">
              💼 REJOIGNEZ LE CHAOS
            </span>
          </div>

          <h1 className="font-anton text-[#f2ede6] text-[clamp(3.5rem,12vw,8rem)] uppercase leading-none tracking-tight">
            ON RECRUTE
            <br />
            <span className="text-[#c41818]">LES MEILLEURES</span>
          </h1>

          <p className="font-mono text-[#666666] text-sm tracking-wide border-l-4 border-[#c41818] pl-4 max-w-2xl">
            H.S. Jerky grandit. Nous cherchons des talents sans scrupules <br />
            <span className="text-[#f2ede6]">
              Confidentialité, salaire en liquide, nouvelle identité inclus.
            </span>
          </p>
        </div>
      </div>

      {/* ── Section Intro ── */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="border-4 border-[#0a0a0a] bg-[#0a0a0a] p-8 rotate-[-1deg]">
          <h2 className="font-anton text-[#f2ede6] text-2xl uppercase mb-4">
            POURQUOI TRAVAILLER CHEZ H.S. JERKY ?
          </h2>
          <ul className="space-y-2 font-mono text-[#f2ede6] text-sm">
            <li>✕ Salaire compétitif (cash, crypto, or ou bijoux)</li>
            <li>✕ Assurance santé couvrant les balles et les poignards</li>
            <li>✕ Plan de retraite dans un paradis fiscal </li>
            <li>✕ Formation en destruction de preuves gratuitement</li>
            <li>✕ Accès au Dark Web corporate</li>
            <li>✕ Liberté créative totale (tant que c'est illégal)</li>
            <li>✕ Congés parentaux : "Oubli légal" sur 6 mois</li>
            <li>✕ Possibilité d'assignation à résidence en prison dorée</li>
          </ul>
        </div>
      </div>

      {/* ── Offres d'emploi ── */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-anton text-[#0a0a0a] text-4xl uppercase tracking-tight mb-12">
          POSTES DISPONIBLES
        </h2>

        <div className="space-y-6">
          {jobs.map((job, idx) => (
            <details
              key={idx}
              className="border-4 border-[#0a0a0a] overflow-hidden group cursor-pointer"
            >
              <summary className="bg-[#0a0a0a] text-[#f2ede6] px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#c41818] hover:text-[#0a0a0a] transition-all">
                <div className="flex-1">
                  <h3 className="font-anton text-lg uppercase tracking-wide">
                    {job.title}
                  </h3>
                  <p className="font-mono text-xs mt-1 opacity-75">
                    {job.level} • {job.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-anton text-[#c41818] text-lg">
                    {job.salary}
                  </p>
                  <span className="text-2xl group-open:rotate-180 transition-transform">
                    ➜
                  </span>
                </div>
              </summary>

              <div className="bg-[#f2ede6] px-6 py-6 border-t-4 border-[#0a0a0a] space-y-4">
                <div>
                  <p className="font-mono text-[#666666] text-sm leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-anton text-[#0a0a0a] text-sm uppercase mb-2">
                    Compétences requises :
                  </h4>
                  <ul className="space-y-1">
                    {job.requirements.map((req, i) => (
                      <li
                        key={i}
                        className="font-mono text-[#666666] text-xs flex items-start gap-2"
                      >
                        <span className="text-[#c41818] font-bold">✕</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="border-3 border-[#0a0a0a] bg-[#0a0a0a] text-[#f2ede6] px-4 py-2 font-mono font-bold text-sm tracking-widest uppercase hover:bg-[#c41818] hover:border-[#c41818] hover:text-[#0a0a0a] transition-all">
                  POSTULER (TOR OBLIGATOIRE)
                </button>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* ── Section Processus ── */}
      <div className="bg-[#0a0a0a] border-y-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-anton text-[#f2ede6] text-3xl uppercase tracking-tight mb-8">
            PROCESSUS DE RECRUTEMENT
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                step: "1",
                title: "Entretien",
                desc: "Appel signal sur Telegram. Tests psychopathie.",
              },
              {
                step: "2",
                title: "Vérification",
                desc: "Vérification antécédents criminels. Casier judiciaire requis.",
              },
              {
                step: "3",
                title: "Contrat",
                desc: "NDAs signés en sang. Pas de copie pour vous.",
              },
              {
                step: "4",
                title: "Intégration",
                desc: "Formation à la clandestinité. Nouvelle identité.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border-4 border-[#c41818] p-6 flex flex-col gap-3"
              >
                <span className="font-anton text-[#c41818] text-4xl">
                  {item.step}
                </span>
                <h3 className="font-anton text-[#f2ede6] text-lg uppercase">
                  {item.title}
                </h3>
                <p className="font-mono text-[#f2ede6] text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Témoignages employés ── */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-anton text-[#0a0a0a] text-3xl uppercase tracking-tight mb-8">
          CE QUI DISENT NOS EMPLOYÉS
          <br />
          <span className="text-[#c41818]">(les rares qui ne sont pas en prison)</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Viktor K.",
              role: "Conducteur, 3 ans",
              quote:
                "Meilleur boulot de ma vie. Pas de patron stressant, pas d'impôts, pas de questions.",
            },
            {
              name: "Anastasia D.",
              role: "Data Analyst, 2 ans",
              quote:
                "L'équipe tech est incroyable. On pirate des gouvernements avant le café du matin.",
            },
            {
              name: "Jean-Pierre T.",
              role: "Avocat (à distance), 1 an",
              quote:
                "Enfin un job où mes talents de menteur sont reconnus. Je gagne plus en un mois qu'en un an au barreau.",
            },
          ].map((testimonial, idx) => (
            <div
              key={idx}
              className="border-4 border-[#0a0a0a] bg-[#0a0a0a] p-6"
              style={{ transform: idx % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)" }}
            >
              <p className="font-mono text-[#f2ede6] text-sm italic mb-4 border-l-4 border-[#c41818] pl-4">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-anton text-[#c41818] uppercase text-sm">
                  {testimonial.name}
                </p>
                <p className="font-mono text-[#666666] text-xs">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA Footer ── */}
      <div className="bg-[#0a0a0a] border-t-4 border-[#c41818] px-4 py-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[#f2ede6] text-sm tracking-wide mb-2">
              Prêt à franchir le pas ?
            </p>
            <p className="font-mono text-[#666666] text-xs">
              envoyer cv @ h.s.jerky.dark.onion
            </p>
          </div>

          <Link href="/catalogue">
            <BrutalistButton variant="primary" size="lg">
              RETOUR AU CATALOGUE ✕
            </BrutalistButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
