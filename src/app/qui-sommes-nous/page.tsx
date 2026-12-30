import Link from "next/link";
import Image from "next/image";
import BilanLink from "@/components/BilanLink";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TITLE = "Qui sommes-nous ? Avenlib, le bilan gratuit des indépendants";
const DESC = "Ce qu'est Avenlib, comment le service est financé, d'où viennent nos chiffres et ce que nous ne faisons pas.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://avenlib.fr/qui-sommes-nous" },
  openGraph: { title: TITLE, description: DESC, url: "https://avenlib.fr/qui-sommes-nous", images: [{ url: "https://avenlib.fr/logo-avenlib.png", alt: "Avenlib" }] },
};

const BLOCS = [
  { t: "Ce qu'est Avenlib", p: "Avenlib est une plateforme gratuite qui fait le bilan de la protection des indépendants : arrêt maladie, retraite, prévoyance, assurance professionnelle. Tu réponds à quelques questions, on analyse ta situation et on t'oriente vers les solutions du marché qui te correspondent." },
  { t: "Comment Avenlib est financé", p: "Le bilan est gratuit pour toi. Si tu décides de donner suite avec l'un de nos partenaires, celui-ci peut rémunérer Avenlib. Cela ne change ni ton prix, ni notre analyse : nous ne vendons aucun produit et la rémunération n'influence pas ce que nous te montrons. Nous t'indiquons clairement quand un lien est partenaire." },
  { t: "D'où viennent nos chiffres", p: "Plafonds, indemnités, taux et délais viennent de sources publiques : ameli.fr, service-public.fr, les caisses de retraite et les textes officiels. Nous les mettons à jour chaque année. Chaque outil précise ses sources et ses limites." },
  { t: "Ce que nous ne faisons pas", p: "Avenlib fournit de l'information générale, pas un conseil personnalisé. Nous ne gérons pas tes contrats, ne touchons pas à ton argent et ne te mettons pas la pression. Avant toute souscription, vérifie les conditions auprès de l'organisme concerné." },
  { t: "Tes données", p: "Tes réponses servent uniquement à construire ton bilan. Nous ne les revendons pas. Le détail figure dans la politique de confidentialité et les mentions légales." },
];

export default function PageQuiSommesNous() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <section className="max-w-3xl mx-auto px-6 pt-16 pb-8">
          <p className="font-mono-avl mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold" style={{ color: "#0E3B32", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#F2B72E" }} />Qui sommes-nous</p>
          <h1 className="text-4xl sm:text-5xl leading-[1.06] mb-5" style={{ color: "#2C2C2A" }}>
            Un indépendant bien protégé est un indépendant vraiment libre.
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "#6B6B67" }}>
            En France, plus d&apos;une personne en emploi sur dix travaille à son compte, souvent sans filet. Avenlib existe pour que chacun sache où il en est, gratuitement.
          </p>
        </section>
        <div className="max-w-5xl mx-auto px-6 pb-12">
          <Image src="/photos/qui-sommes-nous.jpg" alt="Une indépendante réfléchit à son bureau, près d'une fenêtre" width={1400} height={933} className="w-full h-auto rounded-xl" sizes="(min-width: 1024px) 960px, 100vw" />
        </div>
        <section className="max-w-3xl mx-auto px-6 pb-16 space-y-4">
          {BLOCS.map((b) => (
            <div key={b.t} className="rounded-3xl p-7" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
              <h2 className="text-xl font-bold mb-2" style={{ color: "#2C2C2A" }}>{b.t}</h2>
              <p className="text-base leading-relaxed" style={{ color: "#4B4B47" }}>{b.p}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 pt-4">
            <BilanLink className="rounded-full px-6 py-3.5 text-sm font-bold" style={{ backgroundColor: "#15805F", color: "#FFFFFF" }} label="Faire mon bilan gratuit" />
            <Link href="/outils/calcul-indemnites-arret-maladie" className="rounded-full px-6 py-3.5 text-sm font-bold" style={{ boxShadow: "inset 0 0 0 2px #15805F", color: "#15805F" }}>Calculer mes indemnités</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
