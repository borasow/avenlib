import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { OUTILS } from "@/lib/outils";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Calculateurs gratuits pour indépendants | Avenlib",
  description: "Arrêt maladie, retraite, impôt, TJM, prêt, prévoyance : les calculateurs gratuits Avenlib pour les freelances et indépendants.",
  alternates: { canonical: "https://avenlib.fr/outils" },
};

export default function PageOutils() {
  const themes = ["Protection", "Revenus", "Retraite", "Projets"] as const;
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <section className="max-w-5xl mx-auto px-6 pt-16 pb-8">
          <p className="font-mono-avl mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold" style={{ color: "#0E3B32", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#F2B72E" }} />
            Calculateur Avenlib
          </p>
          <h1 className="text-4xl sm:text-6xl leading-[1.05] mb-5" style={{ color: "#2C2C2A" }}>Tous tes chiffres d&apos;indépendant, au même endroit</h1>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "#6B6B67" }}>Des calculateurs gratuits, basés sur les règles 2027.</p>
        </section>
        <section className="max-w-5xl mx-auto px-6 pb-20 space-y-12">
          {themes.map((t) => (
            <div key={t}>
              <h2 className="font-mono-avl mb-5 w-fit rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ backgroundColor: "#F6D66B", color: "#4A3A00", letterSpacing: "0", wordSpacing: "0" }}>{t}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {OUTILS.filter((o) => o.theme === t).map((o) => (
                  <Link key={o.slug} href={`/outils/${o.slug}`} className="group flex flex-col rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
                    <p className="font-titre text-xl mb-2 leading-snug" style={{ color: "#2C2C2A" }}>{o.nav}</p>
                    <p className="text-sm leading-relaxed flex-1" style={{ color: "#5A5A56" }}>{o.accroche}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "#15805F" }}>Calculer <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
