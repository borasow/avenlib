import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BilanLink from "@/components/BilanLink";
import { METIERS, metierParSlug } from "@/lib/metiers";
import { OUTILS } from "@/lib/outils";

const ENCRE = "#2C2C2A";
const GRIS = "#5A5A56";
const CARTE = { boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" };

export function generateStaticParams() {
  return METIERS.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const m = metierParSlug(params.slug);
  if (!m) return {};
  return {
    title: `${m.titre} | Avenlib`,
    description: m.meta,
    alternates: { canonical: `https://avenlib.fr/metiers/${m.slug}` },
    openGraph: { title: m.titre, description: m.meta, url: `https://avenlib.fr/metiers/${m.slug}` },
  };
}

export default function PageMetier({ params }: { params: { slug: string } }) {
  const m = metierParSlug(params.slug);
  if (!m) notFound();
  const outils = m.outils.map((s) => OUTILS.find((o) => o.slug === s)).filter(Boolean) as typeof OUTILS;
  const autres = METIERS.filter((x) => x.slug !== m.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: m.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
  };

  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section className="max-w-3xl mx-auto px-6 pt-16 pb-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold" style={{ color: "#0E3B32", ...CARTE }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#F2B72E" }} />
            {m.nom}
          </p>
          <h1 className="text-4xl sm:text-5xl leading-[1.06] mb-6" style={{ color: ENCRE }}>{m.titre}</h1>
          <p className="text-lg leading-relaxed" style={{ color: GRIS }}>{m.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BilanLink
              label="Faire mon bilan gratuit"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold text-white"
              style={{ backgroundColor: "#15805F" }}
            />
            <span className="text-sm" style={{ color: GRIS }}>13 questions, 3 minutes, sans engagement</span>
          </div>
        </section>

        {m.photo && (
          <div className="max-w-5xl mx-auto px-6 pb-12">
            <Image src={m.photo.src} alt={m.photo.alt} width={1400} height={933} priority className="w-full h-auto rounded-xl" sizes="(min-width: 1024px) 960px, 100vw" />
          </div>
        )}

        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-2xl sm:text-3xl mb-4" style={{ color: ENCRE }}>Ton statut et ce qu'il change</h2>
          <p className="text-[17px] leading-8" style={{ color: GRIS }}>{m.statut}</p>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-2xl sm:text-3xl mb-8" style={{ color: ENCRE }}>Les points à regarder en premier</h2>
          <div className="space-y-8">
            {m.points.map((p) => (
              <div key={p.t} className="pt-6" style={{ borderTop: `2px solid ${ENCRE}` }}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{p.t}</h3>
                <p className="text-[16px] leading-7" style={{ color: GRIS }}>{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-12">
          <div className="rounded-3xl bg-white p-8" style={CARTE}>
            <h2 className="text-2xl mb-3" style={{ color: ENCRE }}>Assurance professionnelle</h2>
            <p className="text-[16px] leading-7" style={{ color: GRIS }}>{m.assurance}</p>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-2xl sm:text-3xl mb-6" style={{ color: ENCRE }}>Les calculateurs utiles pour ton métier</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {outils.map((o) => (
              <Link key={o.slug} href={`/outils/${o.slug}`} className="group rounded-3xl bg-white p-6 transition-transform hover:-translate-y-0.5" style={CARTE}>
                <p className="text-lg font-semibold" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{o.titre}</p>
                <p className="mt-1 text-sm leading-6" style={{ color: GRIS }}>{o.accroche}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "#15805F" }}>
                  Calculer <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {m.domaines.map((d) => (
              <Link key={d.href} href={d.href} className="font-semibold underline underline-offset-4" style={{ color: "#15805F" }}>{d.label}</Link>
            ))}
          </p>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-2xl sm:text-3xl mb-6" style={{ color: ENCRE }}>Questions fréquentes</h2>
          <div className="space-y-6">
            {m.faq.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold mb-1" style={{ color: ENCRE }}>{f.q}</h3>
                <p className="text-[16px] leading-7" style={{ color: GRIS }}>{f.r}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-6" style={{ color: GRIS }}>
            Informations générales mises à jour en {new Date().getFullYear()}, qui ne remplacent pas l'avis d'un professionnel. Les montants de référence viennent des barèmes 2026.
          </p>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-20">
          <div className="rounded-3xl p-8 sm:p-10" style={{ backgroundColor: "#0E3B32" }}>
            <h2 className="text-2xl sm:text-3xl text-white mb-3">Vois où tu es exposé en 3 minutes</h2>
            <p className="mb-6 text-[16px] leading-7" style={{ color: "#B9D4CB" }}>Un bilan gratuit, 13 questions, et un plan par priorité.</p>
            <BilanLink
              label="Faire mon bilan"
              className="inline-flex rounded-full px-6 py-3 text-[15px] font-semibold text-[#0E3B32]"
              style={{ backgroundColor: "#4CC9A0" }}
            />
          </div>
          <p className="mt-8 text-sm" style={{ color: GRIS }}>
            Autres métiers :{" "}
            {autres.map((x, i) => (
              <span key={x.slug}>
                {i > 0 && " · "}
                <Link href={`/metiers/${x.slug}`} className="underline underline-offset-4">{x.nom}</Link>
              </span>
            ))}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
