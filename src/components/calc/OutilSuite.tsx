import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articlesPourOutil, OUTILS_SEO } from "@/lib/outilsSeo";

const OMBRE = "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)";

/** Questions fréquentes (avec données structurées pour Google) et articles liés, sous un calculateur. */
export default function OutilSuite({ slug }: { slug: string }) {
  const seo = OUTILS_SEO[slug];
  if (!seo) return null;
  const articles = articlesPourOutil(slug);
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 pb-12">
        <h2 className="text-2xl mb-5" style={{ color: "#2C2C2A" }}>Questions fréquentes</h2>
        <div className="rounded-3xl bg-white p-6 md:p-8 space-y-6" style={{ boxShadow: OMBRE }}>
          {seo.faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-base font-semibold mb-1" style={{ color: "#2C2C2A" }}>{f.q}</h3>
              <p className="text-[15px] leading-relaxed" style={{ color: "#4B4B47" }}>{f.r}</p>
            </div>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: seo.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
            }),
          }}
        />
      </section>
      {articles.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-2xl mb-4" style={{ color: "#2C2C2A" }}>Pour aller plus loin</h2>
          <ul style={{ borderTop: "2px solid #2C2C2A" }}>
            {articles.map((a) => (
              <li key={a.slug} style={{ borderBottom: "1px solid #D9D6CB" }}>
                <Link href={`/blog/${a.slug}`} className="flex items-center justify-between gap-4 py-4 text-[15px] font-semibold" style={{ color: "#0E3B32" }}>
                  {a.titre}
                  <ArrowRight size={16} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
