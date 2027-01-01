import Link from "next/link";
import Image from "next/image";
import { couverture } from "@/lib/blogCovers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { ARTICLES, formatDate } from "@/lib/blog";


const title = "Blog Avenlib : protection financière des freelances et indépendants";
const description =
  "Guides pratiques sur la retraite, la prévoyance, la mutuelle et la fiscalité pour les freelances, auto-entrepreneurs et indépendants.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "https://avenlib.fr/blog" },
  openGraph: {
    title,
    description,
    url: "https://avenlib.fr/blog",
    images: [{ url: "https://avenlib.fr/logo-avenlib.png", alt: "Avenlib" }],
  },
};

const OMBRE = { boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" };

export default function BlogPage() {
  // Guides généraux d'abord (du plus récent au plus ancien), articles par métier ensuite.
  const parMetier = (slug: string) => (couverture(slug).startsWith("/photos/") ? 1 : 0);
  const articles = [...ARTICLES].sort(
    (x, y) => parMetier(x.slug) - parMetier(y.slug) || (x.date < y.date ? 1 : x.date > y.date ? -1 : 0),
  );
  const [une, ...autres] = articles;
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
          <p className="font-mono-avl mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold" style={{ color: "#0E3B32", ...OMBRE }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#F2B72E" }} />
            Le blog Avenlib
          </p>
          <h1 className="mb-4 max-w-3xl text-4xl leading-[1.05] sm:text-6xl" style={{ color: "#2C2C2A" }}>
            Comprendre ta protection, sans jargon.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed" style={{ color: "#5A5A56" }}>
            Des guides clairs sur la retraite, la prévoyance, la mutuelle, la fiscalité et les règles qui changent pour les indépendants.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-24">
          {/* À la une */}
          <Link
            href={`/blog/${une.slug}`}
            className="group mb-6 grid items-center overflow-hidden rounded-[32px] bg-white transition-transform duration-200 hover:-translate-y-1 md:grid-cols-2"
            style={OMBRE}
          >
            <Image src={couverture(une.slug)} alt={une.titre} width={1200} height={630} priority className="aspect-[1200/630] h-auto w-full object-cover" />
            <div className="flex flex-col justify-center p-7 md:p-12">
              <p className="font-mono-avl mb-4 w-fit rounded-full px-3 py-1 text-[11px] font-semibold" style={{ backgroundColor: "#F6D66B", color: "#4A3A00" }}>
                {une.categorie}
              </p>
              <h2 className="mb-3 text-2xl leading-tight md:text-4xl" style={{ color: "#2C2C2A" }}>{une.titre}</h2>
              <p className="mb-5 text-base leading-relaxed" style={{ color: "#5A5A56" }}>{une.description}</p>
              <p className="font-mono-avl mb-6 text-xs" style={{ color: "#7A7A75" }}>{formatDate(une.date)} · {une.lecture} de lecture</p>
              <span className="inline-flex items-center gap-1.5 text-base font-semibold" style={{ color: "#15805F" }}>
                Lire l&apos;article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {autres.map((a) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white transition-transform duration-200 hover:-translate-y-1"
                style={OMBRE}
              >
                <Image src={couverture(a.slug)} alt={a.titre} width={1200} height={630} className="aspect-[1200/630] h-auto w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono-avl mb-3 w-fit rounded-full px-3 py-1 text-[11px] font-semibold" style={{ backgroundColor: "#E1F5EE", color: "#0E3B32" }}>
                    {a.categorie}
                  </p>
                  <h2 className="mb-2 text-xl leading-snug" style={{ color: "#2C2C2A" }}>{a.titre}</h2>
                  <p className="mb-5 flex-1 text-[15px] leading-relaxed" style={{ color: "#5A5A56" }}>{a.description}</p>
                  <p className="font-mono-avl text-xs" style={{ color: "#7A7A75" }}>{formatDate(a.date)} · {a.lecture} de lecture</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
