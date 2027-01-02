import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Calculateur from "./Calculateur";
import { MAJ_CHIFFRES } from "@/lib/outils";
import { OUTILS_SEO } from "@/lib/outilsSeo";
import OutilSuite from "@/components/calc/OutilSuite";

const TITLE = OUTILS_SEO["calcul-indemnites-arret-maladie"].seoTitre;
const DESC = OUTILS_SEO["calcul-indemnites-arret-maladie"].seoDescription;

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://avenlib.fr/outils/calcul-indemnites-arret-maladie" },
  openGraph: { title: TITLE, description: DESC, url: "https://avenlib.fr/outils/calcul-indemnites-arret-maladie", images: [{ url: "https://avenlib.fr/logo-avenlib.png", alt: "Avenlib" }] },
};

export default function PageCalculateur() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <section className="max-w-5xl mx-auto px-6 pt-16 pb-8">
          <p className="font-mono-avl mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold" style={{ color: "#0E3B32", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#F2B72E" }} />Outil gratuit</p>
          <h1 className="text-4xl sm:text-5xl leading-[1.06] mb-5" style={{ color: "#2C2C2A" }}>
            Si tu tombes malade, tu touches combien ?
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "#6B6B67" }}>
            Indique ton statut et ton revenu moyen : on estime tes indemnités journalières et on les compare à tes charges.
          </p>
        </section>
        <section className="max-w-5xl mx-auto px-6 pb-10">
          <Calculateur />
        </section>
        <section className="max-w-3xl mx-auto px-6 pb-12">
          <div className="rounded-3xl p-8 space-y-4 text-sm leading-relaxed" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)", color: "#4B4B47" }}>
            <h2 className="text-xl font-bold" style={{ color: "#2C2C2A" }}>Comment c&apos;est calculé</h2>
            <p>L&apos;indemnité journalière correspond à 1/730 de ton revenu annuel moyen des 3 dernières années, dans la limite du plafond annuel de la Sécurité sociale (48 900 €), soit 66,99 € brut par jour au maximum. Elle démarre après 3 jours de carence.</p>
            <p>Pour un micro-entrepreneur, le revenu retenu est le chiffre d&apos;affaires moins l&apos;abattement forfaitaire (71 % vente, 50 % services, 34 % libéral BNC).</p>
            <h2 className="text-xl font-bold pt-2" style={{ color: "#2C2C2A" }}>Ce que cet outil ne couvre pas</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Il s&apos;agit d&apos;une estimation, pas d&apos;un calcul officiel de ta caisse.</li>
              <li>Il faut au moins 12 mois d&apos;affiliation et un revenu au-dessus du seuil d&apos;ouverture des droits (4 582 € en 2026, soit 10 % de la moyenne des plafonds de la Sécurité sociale des trois dernières années).</li>
              <li>Montants bruts, avant prélèvements sociaux.</li>
              <li>Les professions libérales réglementées (médecins, avocats, architectes...) relèvent d&apos;une caisse propre, aux règles différentes.</li>
            </ul>
            <p style={{ color: "#6B6B67" }}>Information générale, pas un conseil personnalisé. Chiffres 2027, mis à jour le {MAJ_CHIFFRES}, revérifiés chaque 1er janvier. Sources : <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F36708" target="_blank" rel="noopener noreferrer" className="underline">service-public.gouv.fr</a>, ameli.fr.</p>
          </div>
        </section>
        <OutilSuite slug="calcul-indemnites-arret-maladie" />
        <div className="pb-8" />
      </main>
      <Footer />
    </>
  );
}
