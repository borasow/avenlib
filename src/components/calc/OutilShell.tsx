import Link from "next/link";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MAJ_CHIFFRES, OUTILS, SOURCES } from "@/lib/outils";
import { OUTILS_SEO } from "@/lib/outilsSeo";
import OutilSuite from "@/components/calc/OutilSuite";

export function outilMetadata(slug: string) {
  const o = OUTILS.find((x) => x.slug === slug)!;
  const url = `https://avenlib.fr/outils/${slug}`;
  const seo = OUTILS_SEO[slug];
  const titre = seo?.seoTitre ?? `${o.titre} | Avenlib`;
  const description = seo?.seoDescription ?? o.meta;
  return {
    title: titre,
    description,
    alternates: { canonical: url },
    openGraph: { title: titre, description, url, images: [{ url: "https://avenlib.fr/logo-avenlib.png", alt: "Avenlib" }] },
  };
}

export default function OutilShell({ slug, children, methode }: { slug: string; children: ReactNode; methode: ReactNode }) {
  const o = OUTILS.find((x) => x.slug === slug)!;
  const autres = OUTILS.filter((x) => x.slug !== slug).slice(0, 4);
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <section className="max-w-5xl mx-auto px-6 pt-16 pb-8">
          <Link href="/outils" className="font-mono-avl mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ backgroundColor: "#FFFFFF", color: "#0E3B32", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#F2B72E" }} />
            Calculateur Avenlib <span style={{ color: "#9A9A94" }}>·</span> {o.theme}
          </Link>
          <h1 className="text-4xl sm:text-5xl leading-[1.05] mb-5" style={{ color: "#2C2C2A" }}>{o.titre}</h1>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "#6B6B67" }}>{o.accroche} Gratuit.</p>
        </section>
        <section className="max-w-5xl mx-auto px-6 pb-10">{children}</section>
        <section className="max-w-3xl mx-auto px-6 pb-12">
          <div className="rounded-3xl p-8 md:p-10 space-y-4 text-sm leading-relaxed" style={{ backgroundColor: "#FFFFFF", color: "#4B4B47", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
            <h2 className="text-2xl" style={{ color: "#2C2C2A" }}>Comment c&apos;est calculé</h2>
            {methode}
            <p style={{ color: "#6B6B67" }}>Estimation indicative, pas un conseil personnalisé. Chiffres 2026, mis à jour le {MAJ_CHIFFRES}, revérifiés chaque 1er janvier.</p>
            {(SOURCES[slug] ?? []).length > 0 && (
              <p style={{ color: "#6B6B67" }}>
                Sources :{" "}
                {(SOURCES[slug] ?? []).map((x, i) => (
                  <span key={x.u}>{i > 0 && " · "}<a href={x.u} target="_blank" rel="noopener noreferrer" className="underline">{x.l}</a></span>
                ))}
              </p>
            )}
          </div>
        </section>
        <OutilSuite slug={slug} />
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <h2 className="text-2xl mb-5" style={{ color: "#2C2C2A" }}>Les autres calculateurs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {autres.map((a) => (
              <Link key={a.slug} href={`/outils/${a.slug}`} className="rounded-3xl p-5 transition-all duration-200 hover:-translate-y-1" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>
                <p className="font-bold text-sm mb-1" style={{ color: "#2C2C2A" }}>{a.nav}</p>
                <p className="text-xs" style={{ color: "#6B6B67" }}>{a.accroche}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
