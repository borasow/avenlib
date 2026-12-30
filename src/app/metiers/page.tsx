import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { METIERS } from "@/lib/metiers";

const ENCRE = "#2C2C2A";
const GRIS = "#5A5A56";

export const metadata: Metadata = {
  title: "Ton métier d'indépendant : protection, revenus, retraite | Avenlib",
  description: "Graphiste, développeur, consultant, artisan, photographe, formateur : trouve les points à surveiller pour ton métier d'indépendant.",
  alternates: { canonical: "https://avenlib.fr/metiers" },
};

export default function PageMetiers() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
          <h1 className="text-4xl sm:text-5xl leading-[1.06] mb-5 max-w-3xl" style={{ color: ENCRE }}>
            Ton métier, tes points à surveiller.
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: GRIS }}>
            Chaque métier d'indépendant a ses propres risques. Choisis le tien pour voir ce qu'il faut regarder en premier.
          </p>
        </section>
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {METIERS.map((m) => (
              <Link key={m.slug} href={`/metiers/${m.slug}`} className="group block">
                {m.photo && (
                  <Image src={m.photo.src} alt={m.photo.alt} width={1400} height={933} className="w-full h-auto rounded-xl" sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
                )}
                <p className="mt-4 text-xl font-semibold" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{m.nom}</p>
                <p className="mt-1 text-[15px] leading-relaxed" style={{ color: GRIS }}>{m.intro.split(". ")[0].replace(/\.$/, "")}.</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "#15805F" }}>
                  Voir la page <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
