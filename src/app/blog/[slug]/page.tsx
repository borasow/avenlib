import Link from "next/link";
import BilanLink from "@/components/BilanLink";
import Image from "next/image";
import { couverture } from "@/lib/blogCovers";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ARTICLES, getArticle, formatDate } from "@/lib/blog";
import { OUTILS } from "@/lib/outils";
import { outilsPourArticle } from "@/lib/outilsSeo";

const DARK = "#1F4A3F";


function anchor(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) return {};
  const url = `https://avenlib.fr/blog/${a.slug}`;
  const cover = `https://avenlib.fr${couverture(a.slug)}`;
  return {
    title: a.titre,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: a.titre,
      description: a.description,
      url,
      type: "article",
      images: [{ url: cover, alt: a.titre }],
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titre,
    description: a.description,
    datePublished: a.date,
    author: { "@type": "Organization", name: "Avenlib" },
    publisher: { "@type": "Organization", name: "Avenlib" },
    mainEntityOfPage: `https://avenlib.fr/blog/${a.slug}`,
  };

  return (
    <>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* En-tête */}
        <section style={{ backgroundColor: "#F1EFE8" }}>
          <div className="max-w-3xl mx-auto px-6 pt-14 pb-10">
            <Link href="/blog" className="text-sm font-semibold" style={{ color: "#15805F" }}>← Tous les articles</Link>
            <div className="mt-6 mb-4 flex flex-wrap items-center gap-3">
              <span className="font-mono-avl rounded-full px-3 py-1 text-[11px] font-semibold" style={{ backgroundColor: "#F6D66B", color: "#4A3A00" }}>{a.categorie}</span>
              <span className="font-mono-avl text-xs" style={{ color: "#7A7A75" }}>{formatDate(a.date)} · {a.lecture} de lecture</span>
            </div>
            <h1 className="text-4xl sm:text-5xl leading-[1.06] mb-6" style={{ color: "#2C2C2A" }}>{a.titre}</h1>
            <p className="text-lg sm:text-xl leading-relaxed mb-10" style={{ color: "#4A4A47" }}>{a.intro}</p>
            <Image
              src={couverture(a.slug)}
              alt={a.titre}
              width={1200}
              height={630}
              priority
              className="aspect-[1200/630] w-full h-auto rounded-3xl object-cover"
            />
          </div>
        </section>

        {/* Corps */}
        <section style={{ backgroundColor: "#FFFFFF" }}>
          <div className="max-w-3xl mx-auto px-6 py-12">
            <div className="rounded-3xl p-6 md:p-8 mb-10" style={{ backgroundColor: "#E1F5EE" }}>
              <p className="font-titre text-xl mb-4" style={{ color: DARK }}>À retenir</p>
              <ul className="space-y-2">
                {a.aretenir.map((x) => (
                  <li key={x} className="flex gap-2 text-sm leading-relaxed" style={{ color: DARK }}>
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: "#4CC9A0" }} />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            {a.sections.length > 2 && (
              <nav className="mb-10 text-sm" aria-label="Sommaire">
                <p className="font-titre text-xl mb-3" style={{ color: "#2C2C2A" }}>Sommaire</p>
                <ol className="list-decimal pl-5 space-y-1" style={{ color: "#15805F" }}>
                  {a.sections.map((s) => (
                    <li key={s.titre}><a href={`#${anchor(s.titre)}`} className="underline">{s.titre}</a></li>
                  ))}
                </ol>
              </nav>
            )}

            <article className="space-y-10">
              {a.sections.map((s) => (
                <div key={s.titre} id={anchor(s.titre)} className="scroll-mt-24">
                  <h2 className="text-2xl sm:text-3xl mb-4" style={{ color: "#2C2C2A" }}>{s.titre}</h2>
                  {s.paragraphes.map((p, i) => (
                    <p key={i} className="text-[17px] leading-8 mb-4" style={{ color: "#3F3F3C" }}>{p}</p>
                  ))}
                  {s.liste && (
                    <ul className="list-disc pl-5 space-y-2 text-[17px] leading-8 marker:text-[#15805F]" style={{ color: "#3F3F3C" }}>
                      {s.liste.map((l) => <li key={l}>{l}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </article>

            {outilsPourArticle(a.slug).length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl mb-4" style={{ color: "#2C2C2A" }}>Calculez avec vos propres chiffres</h2>
                <ul style={{ borderTop: "2px solid #2C2C2A" }}>
                  {outilsPourArticle(a.slug).map((slug) => {
                    const o = OUTILS.find((x) => x.slug === slug);
                    if (!o) return null;
                    return (
                      <li key={slug} style={{ borderBottom: "1px solid #D9D6CB" }}>
                        <Link href={`/outils/${slug}`} className="flex items-center justify-between gap-4 py-4" style={{ color: "#0E3B32" }}>
                          <span>
                            <span className="block text-[15px] font-semibold">{o.nav}</span>
                            <span className="block text-sm" style={{ color: "#5A5A56" }}>{o.accroche}</span>
                          </span>
                          <ArrowRight size={16} className="shrink-0" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <p className="text-xs mt-10" style={{ color: "#6B6B67" }}>
              Cet article est une information générale et ne constitue pas un conseil personnalisé. Les règles et plafonds évoluent : vérifiez-les auprès des sources officielles ou d&apos;un professionnel.
            </p>
          </div>
        </section>

        {/* Appel à l'action */}
        <section style={{ backgroundColor: DARK }}>
          <div className="max-w-3xl mx-auto px-6 py-14 text-center">
            <h2 className="text-3xl sm:text-4xl mb-4 text-white">{a.ctaTitre}</h2>
            <p className="text-base mb-7" style={{ color: "#D5EDE4" }}>{a.ctaTexte}</p>
            <BilanLink className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: "#4CC9A0", color: DARK }} label="Faire mon bilan gratuit" icon={<ArrowRight size={16} />} />
          </div>
        </section>

        {/* Sources */}
        <section style={{ backgroundColor: "#F1EFE8" }}>
          <div className="max-w-3xl mx-auto px-6 py-10">
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#2C2C2A" }}>Sources</p>
            <ul className="text-xs space-y-1" style={{ color: "#6B6B67" }}>
              {a.sources.map((s) => (
                <li key={s.url + s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
