import Link from "next/link";
import BilanLink from "@/components/BilanLink";
import { METIERS } from "@/lib/metiers";

const lien = "text-[15px] transition-colors hover:text-white";
const titre = "text-sm font-semibold text-white mb-4";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0E3B32", color: "#B9D4CB" }}>
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-titre text-3xl text-white">Avenlib</p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
              Le bilan gratuit qui montre aux indépendants où ils sont exposés, et par quoi commencer.
            </p>
            <BilanLink
              label="Faire mon bilan"
              className="mt-6 inline-flex rounded-full px-5 py-2.5 text-[15px] font-semibold text-[#0E3B32] transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#4CC9A0" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            <div className="flex flex-col gap-3">
              <p className={titre}>Domaines</p>
              <Link href="/retraite" className={lien}>Retraite</Link>
              <Link href="/prevoyance" className={lien}>Prévoyance</Link>
              <Link href="/sante" className={lien}>Santé</Link>
              <Link href="/fiscalite" className={lien}>Fiscalité</Link>
              <Link href="/assurance-pro" className={lien}>Assurance pro</Link>
            </div>
            <div className="flex flex-col gap-3">
              <p className={titre}>Ton métier</p>
              {METIERS.map((m) => (
                <Link key={m.slug} href={`/metiers/${m.slug}`} className={lien}>{m.nom}</Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <p className={titre}>Avenlib</p>
              <Link href="/#pourquoi" className={lien}>Pourquoi Avenlib</Link>
              <Link href="/#comment" className={lien}>Comment ça marche</Link>
              <Link href="/outils" className={lien}>Calculateurs</Link>
              <Link href="/blog" className={lien}>Blog</Link>
              <Link href="/qui-sommes-nous" className={lien}>Qui sommes-nous</Link>
              <Link href="/contact" className={lien}>Contact</Link>
            </div>
            <div className="flex flex-col gap-3">
              <p className={titre}>Suivre</p>
              <a href="https://www.linkedin.com/company/avenlib/" target="_blank" rel="noopener noreferrer" className={lien}>LinkedIn</a>
              <a href="https://www.instagram.com/avenlib.fr/" target="_blank" rel="noopener noreferrer" className={lien}>Instagram</a>
              <a href="https://www.tiktok.com/@avenlib" target="_blank" rel="noopener noreferrer" className={lien}>TikTok</a>
            </div>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-start justify-between gap-3 pt-6 text-sm sm:flex-row sm:items-center"
          style={{ borderTop: "1px solid rgba(255,255,255,0.14)" }}
        >
          <span>© {new Date().getFullYear()} Avenlib. Tous droits réservés.</span>
          <span className="flex gap-6">
            <Link href="/mentions-legales" className="transition-colors hover:text-white">Mentions légales</Link>
            <Link href="/cgu" className="transition-colors hover:text-white">CGU</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
