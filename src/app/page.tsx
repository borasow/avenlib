import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import BilanLink from "@/components/BilanLink";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import { OUTILS } from "@/lib/outils";
import { METIERS } from "@/lib/metiers";
import ApercuBilan from "@/components/ApercuBilan";
import { ICONES } from "@/components/domaineUi";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, Gift, MessageCircle, Users, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Avenlib | Le bilan protection gratuit pour freelances et indépendants",
  description: "Retraite, prévoyance, mutuelle, fiscalité : faites votre bilan en 3 minutes. Gratuit et sans engagement.",
  openGraph: {
    title: "Avenlib | Le bilan protection gratuit pour freelances et indépendants",
    description: "Retraite, prévoyance, mutuelle, fiscalité : faites votre bilan en 3 minutes. Gratuit et sans engagement.",
    url: "https://avenlib.fr",
    images: [{ url: "https://avenlib.fr/logo-avenlib.png", alt: "Avenlib" }],
  },
};

/* ─────────────── Données ─────────────── */

const piliers = [
  { cle: "retraite", titre: "Retraite", description: "En tant qu'indépendant, tu cotises peu. Prépare-toi avant qu'il soit trop tard.", href: "/retraite" },
  { cle: "prevoyance", titre: "Prévoyance", description: "Une indemnité d'arrêt maladie souvent bien inférieure à ton revenu. Découvre comment te protéger.", href: "/prevoyance" },
  { cle: "fiscalite", titre: "Fiscalité", description: "Des leviers existent pour réduire tes impôts légalement selon ton statut.", href: "/fiscalite" },
  { cle: "sante", titre: "Santé", description: "La Sécu couvre peu. Une bonne mutuelle fait toute la différence.", href: "/sante" },
  { cle: "credit", titre: "Crédit et financement", description: "Freelance\u00a0? Les banques compliquent ton dossier. On t'oriente vers celles qui comprennent ton statut.", href: "/credit" },
  { cle: "banque_pro", titre: "Banque pro", description: "Une bonne banque pro, c'est la base. Comptes, virements, facturation, tout en un.", href: "/banque" },
  { cle: "assurance_pro", titre: "Assurance pro", description: "RC Pro, décennale, protection juridique : indispensable selon ton activité.", href: "/assurance-pro" },
  { cle: "epargne", titre: "Épargne et investissement", description: "Fais fructifier ton épargne intelligemment selon ton profil de risque.", href: "/epargne" },
  { cle: "portage_salarial", titre: "Portage salarial", description: "Liberté du freelance et protections du salarié. Une alternative souvent méconnue.", href: "/portage" },
];

const etapes = [
  { titre: "Tu réponds à 13 questions", description: "Statut, revenus, famille, ce qui est déjà en place. 3 minutes chrono." },
  { titre: "On analyse ta situation", description: "Notre algorithme identifie tes lacunes et évalue tes risques sur 9 domaines." },
  { titre: "On te montre quoi faire et avec qui", description: "Des recommandations concrètes avec les bons partenaires, selon ta situation." },
];

const arguments_ = [
  { icon: Gift, titre: "Gratuit et sans engagement", description: "Le bilan ne coûte rien. Aucune carte bancaire, aucun abonnement. Tu explores, tu décides." },
  { icon: ClipboardList, titre: "Un bilan personnalisé", description: "On analyse ta situation réelle (statut, revenus, âge, famille) pour des recommandations qui te correspondent vraiment." },
  { icon: Users, titre: "Des partenaires sélectionnés", description: "On ne vend rien. On t'oriente vers des experts choisis pour leur sérieux et leur spécialisation indépendants." },
];

const faq = [
  {
    question: "C'est vraiment gratuit\u00a0?",
    reponse: "Oui, à 100%. Le bilan, les recommandations et l'accès à ta page de résultats sont totalement gratuits. Avenlib est rémunéré par les partenaires si tu souscris via notre plateforme, ce qui ne modifie jamais le prix que tu paies.",
  },
  {
    question: "Mes données sont-elles sécurisées\u00a0?",
    reponse: "Tes données sont chiffrées et stockées sur des serveurs européens (Supabase). Elles ne sont jamais revendues à des tiers. Tu peux demander leur suppression à tout moment à contact@avenlib.fr.",
  },
  {
    question: "Combien de temps prend le bilan\u00a0?",
    reponse: "Environ 3 minutes. 13 questions simples sur ta situation personnelle et professionnelle. Pas de calcul complexe, pas de document à préparer.",
  },
  {
    question: "Êtes-vous un assureur\u00a0?",
    reponse: "Non. Avenlib n'est pas un assureur, ni un conseiller financier réglementé. Nous sommes un service d'orientation : on analyse ta situation et on t'envoie vers les bons experts. Les décisions et souscriptions se font directement avec eux.",
  },
];

// Cas concrets tirés des calculateurs (chiffres 2026 vérifiés, exemples libellés comme tels)
const CAS = [
  { slug: "freelance-vs-salarie", tag: "freelance ou cdi", chiffre: "283 €", unite: "par jour", texte: "À facturer pour égaler 45 000 € brut en CDI (exemple, micro-entrepreneur BNC).", cta: "Calculer mon TJM" },
  { slug: "calcul-indemnites-arret-maladie", tag: "arrêt maladie", chiffre: "65,84 €", unite: "par jour, au maximum", texte: "Indemnité journalière d'un indépendant en 2026, après 3 jours de carence.", cta: "Estimer mes indemnités" },
  { slug: "seuil-tva-independant", tag: "tva", chiffre: "37 500 €", unite: "de chiffre d'affaires", texte: "Seuil de la franchise de TVA en prestation de services. Au-delà, tu factures la TVA.", cta: "Vérifier mon seuil" },
  { slug: "echeances-independant", tag: "échéances", chiffre: "5 jours", unite: "avant chaque date", texte: "On t'envoie un rappel par email pour l'Urssaf, les impôts et la CFE.", cta: "Recevoir mes rappels" },
];

/* ─────────────── Style commun ─────────────── */

const VERT = "#15805F";
const VERT_FONCE = "#0E3B32";
const ENCRE = "#2C2C2A";
const GRIS = "#5A5A56";

const OMBRE: CSSProperties = {
  boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)",
};

const TITRE: CSSProperties = { color: ENCRE };

/* ─────────────── Page ─────────────── */

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#F1EFE8" }}>

        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full"
            style={{ background: "radial-gradient(closest-side, rgba(21,128,95,0.16), rgba(21,128,95,0))" }}
          />
          <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-[1.12fr_0.88fr] gap-14 items-center">
            <div>
              <p
                className="font-mono-avl inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold mb-7"
                style={{ backgroundColor: "#FFFFFF", color: VERT_FONCE, ...OMBRE }}
              >
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: "#F2B72E" }} />
                <span>Bilan 100&nbsp;% gratuit · 13 questions · 3&nbsp;min</span>
              </p>
              <h1
                className="font-titre leading-[1.02] text-[2.75rem] sm:text-6xl lg:text-[3.9rem] mb-6"
                style={TITRE}
              >
                L&apos;indépendance
                <br />
                <span className="surligne" style={{ color: VERT }}>sans l&apos;inquiétude.</span>
              </h1>
              <p className="text-lg md:text-xl leading-relaxed max-w-xl mb-9" style={{ color: GRIS }}>
                Retraite, arrêt maladie, mutuelle, impôts : en 3 minutes, tu vois où tu es exposé et par quoi commencer.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <BilanLink
                  className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: VERT, boxShadow: "0 12px 28px -12px rgba(21,128,95,0.7)" }}
                  label="Faire mon bilan gratuit"
                  icon={<ArrowRight size={18} />}
                />
                <Link href="/outils" className="inline-flex items-center gap-1.5 text-base font-semibold" style={{ color: VERT_FONCE }}>
                  Voir les {OUTILS.length} calculateurs <ArrowUpRight size={16} />
                </Link>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: GRIS }}>
                {["Gratuit", "Sans engagement", "Résultats immédiats"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <Check size={15} style={{ color: VERT }} /> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative pb-10 lg:pb-0">
              <Image
                src="/photos/hero.jpg"
                alt="Une indépendante sourit devant son ordinateur dans son bureau"
                width={1100}
                height={1375}
                priority
                className="ml-auto w-full max-w-md lg:max-w-none lg:w-full aspect-[4/5] rounded-2xl object-cover"
                sizes="(min-width: 1024px) 460px, 90vw"
              />
              <div className="relative -mt-24 mr-auto w-[92%] max-w-sm sm:-mt-28 lg:absolute lg:-left-10 lg:-bottom-8 lg:mt-0 lg:w-[320px]">
                <ApercuBilan compact />
              </div>
            </div>
          </div>
        </section>

        {/* ── Chiffres du bilan ── */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { n: "13", l: "questions simples" },
              { n: "9", l: "domaines analysés" },
              { n: "3 min", l: "pour tout savoir" },
              { n: "0 €", l: "gratuit, sans carte" },
            ].map((x) => (
              <div key={x.l} className="rounded-3xl bg-white p-6" style={OMBRE}>
                <p className="font-titre text-4xl md:text-5xl" style={{ color: VERT }}>{x.n}</p>
                <p className="font-mono-avl mt-2 text-xs" style={{ color: GRIS }}>{x.l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Neuf domaines ── */}
        {/* Pour qui */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] mb-12 max-w-3xl" style={TITRE}>
            Pour tous ceux qui travaillent à leur compte.
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {[
              { src: "/photos/independante.jpg", alt: "Une indépendante travaille sur son ordinateur dans son bureau", titre: "Freelances, consultants, créatifs", texte: "Micro-entrepreneurs, sociétés unipersonnelles, portage : le bilan s'adapte à ton statut." },
              { src: "/photos/artisan.jpg", alt: "Un artisan menuisier consulte une tablette dans son atelier", titre: "Artisans, commerçants, professions libérales", texte: "Pas de patron ni de RH pour t'expliquer ta retraite ou ta prévoyance. Avenlib le fait." },
            ].map((c) => (
              <figure key={c.titre}>
                <Image src={c.src} alt={c.alt} width={1400} height={933} className="w-full h-auto rounded-xl" sizes="(min-width: 768px) 560px, 100vw" />
                <figcaption className="mt-5">
                  <p className="text-xl font-semibold" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{c.titre}</p>
                  <p className="mt-1 text-[15px] leading-relaxed" style={{ color: GRIS }}>{c.texte}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-[15px] font-semibold" style={{ color: ENCRE }}>Trouve ton métier</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {METIERS.map((m) => (
              <Link key={m.slug} href={`/metiers/${m.slug}`} className="rounded-full bg-white px-4 py-2 text-[15px] font-medium transition-colors hover:bg-[#DDF1E8]" style={{ color: ENCRE, boxShadow: "0 1px 2px rgba(31,74,63,0.08)" }}>
                {m.nom}
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white py-24 mb-24">
          <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] mb-4" style={TITRE}>
              Tout ce qui protège ton activité, au même endroit.
            </h2>
            <p className="text-lg" style={{ color: GRIS }}>
              Ton bilan passe en revue neuf domaines. Clique sur l&apos;un d&apos;eux pour comprendre les enjeux.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {piliers.map((p) => {
              const Icone = ICONES[p.cle];
              return (
                <Link
                  key={p.cle}
                  href={p.href}
                  className="group relative flex flex-col rounded-3xl p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  style={{ backgroundColor: "#F1EFE8" }}
                >
                  <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-white">
                    <Icone size={22} style={{ color: VERT }} />
                  </span>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{p.titre}</h3>
                  <p className="text-[15px] leading-relaxed flex-1" style={{ color: GRIS }}>{p.description}</p>
                  <span
                    className="absolute right-6 top-6 grid h-9 w-9 place-items-center rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ backgroundColor: VERT, color: "#FFFFFF" }}
                    aria-hidden
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
          </div>
        </section>

        {/* ── Calculateurs ── */}
        <section className="mb-24 py-20" style={{ backgroundColor: "#DDF1E8" }}>
          <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] mb-3" style={TITRE}>
                Des calculateurs gratuits
              </h2>
              <p className="text-lg" style={{ color: GRIS }}>
                Réponse en 30 secondes, sans créer de compte.
              </p>
            </div>
            <Link href="/outils" className="inline-flex items-center gap-1.5 text-base font-semibold" style={{ color: VERT_FONCE }}>
              Voir les {OUTILS.length} calculateurs <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAS.map((c) => (
              <Link
                key={c.slug}
                href={`/outils/${c.slug}`}
                className="group flex min-h-[260px] flex-col rounded-3xl bg-white p-6 transition-all duration-200 hover:-translate-y-1"
                style={OMBRE}
              >
                <span className="font-mono-avl mb-5 w-fit rounded-full px-3 py-1 text-[11px] font-semibold" style={{ backgroundColor: "#F6D66B", color: "#4A3A00" }}>
                  {c.tag}
                </span>
                <p className="font-titre text-3xl leading-none md:text-4xl" style={{ color: VERT }}>{c.chiffre}</p>
                <p className="mt-1 text-sm font-semibold" style={{ color: VERT_FONCE }}>{c.unite}</p>
                <p className="mt-4 text-[15px] leading-relaxed" style={{ color: GRIS }}>{c.texte}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold" style={{ color: VERT_FONCE }}>
                  {c.cta} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          </div>
        </section>

        {/* ── Le problème ── */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="overflow-hidden rounded-[32px]" style={{ backgroundColor: VERT_FONCE }}>
            <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-10 px-7 pt-12 pb-12 md:px-14 md:pt-16">
              <div>
                <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] text-white mb-5">
                  Indépendant, tu es responsable de ta propre protection.
                </h2>
                <p className="text-lg leading-relaxed max-w-lg" style={{ color: "rgba(255,255,255,0.72)" }}>
                  Retraite, arrêt maladie, mutuelle, fiscalité : sais-tu où tu en es vraiment&nbsp;?
                </p>
              </div>
              <ul className="space-y-3 self-end">
                {[
                  "Pas de mutuelle d'entreprise automatique.",
                  "Pas de retraite garantie.",
                  "Pas de protection en cas d'arrêt maladie.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl px-4 py-3.5 text-[15px]" style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.88)" }}>
                    <X size={18} className="mt-0.5 shrink-0" style={{ color: "#F2A29F" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
              {[
                { chiffre: "13,5 %", label: "des personnes en emploi en France sont indépendantes (Insee, 2025)" },
                { chiffre: "3 jours", label: "de carence avant toute indemnité en arrêt maladie" },
                { chiffre: "65,84 €", label: "indemnité journalière maximale par jour en 2026 (SSI)" },
                { chiffre: "9", label: "domaines analysés par ton bilan, en 3 minutes" },
              ].map((s, i) => (
                <div
                  key={s.chiffre}
                  className="px-6 py-8 md:px-9"
                  style={{ borderLeft: i % 2 === 1 ? "1px solid rgba(255,255,255,0.12)" : undefined, borderTop: i > 1 ? "1px solid rgba(255,255,255,0.12)" : undefined }}
                >
                  <p className="font-titre mb-2 text-white" style={{ fontSize: "clamp(32px, 4.8vw, 52px)", lineHeight: 1 }}>{s.chiffre}</p>
                  <p className="text-[13px] leading-snug" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Comment ça marche ── */}
        <section className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-24" id="comment">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] mb-4" style={TITRE}>
              Comment ça marche
            </h2>
            <p className="text-lg" style={{ color: GRIS }}>Trois étapes, trois minutes.</p>
          </div>
          <ol className="grid gap-10 md:grid-cols-3">
            {etapes.map((e, i) => (
              <li key={e.titre} className="pt-6" style={{ borderTop: `2px solid ${ENCRE}` }}>
                <span className="font-titre mb-4 block text-7xl leading-none" style={{ color: VERT }}>
                  {i + 1}
                </span>
                <h3 className="text-xl font-semibold mb-2" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{e.titre}</h3>
                <p className="text-[15px] leading-relaxed" style={{ color: GRIS }}>{e.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <BilanLink
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: VERT, boxShadow: "0 12px 28px -12px rgba(21,128,95,0.7)" }}
              label="Commencer mon bilan"
              icon={<ArrowRight size={18} />}
            />
          </div>
        </section>

        {/* ── Pourquoi Avenlib ── */}
        <section className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-24" id="pourquoi">
          <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] mb-12 max-w-2xl" style={TITRE}>
            Pourquoi Avenlib
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {arguments_.map((a) => {
              const Icone = a.icon;
              return (
                <div key={a.titre} className="pt-7" style={{ borderTop: `2px solid ${ENCRE}` }}>
                  <Icone size={26} style={{ color: VERT }} className="mb-5" />
                  <h3 className="text-xl font-semibold mb-2" style={{ color: ENCRE, letterSpacing: "-0.01em" }}>{a.titre}</h3>
                  <p className="text-[15px] leading-relaxed" style={{ color: GRIS }}>{a.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="bg-white py-24 mb-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-3xl md:text-5xl font-titre leading-[1.08] mb-4" style={TITRE}>
                Questions fréquentes
              </h2>
              <p className="text-lg mb-6" style={{ color: GRIS }}>
                Une autre question&nbsp;? Écris-nous, on répond sous 24h.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-1.5 text-base font-semibold" style={{ color: VERT_FONCE }}>
                Nous contacter <ArrowRight size={16} />
              </Link>
            </div>
            <div>
              {faq.map((f) => (
                <FaqItem key={f.question} question={f.question} reponse={f.reponse} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Qui sommes-nous ── */}
        <section className="max-w-6xl mx-auto px-6 pb-24" id="qui-sommes-nous">
          <div className="rounded-[32px] bg-white px-7 py-12 md:px-14 md:py-16" style={OMBRE}>
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h2 className="text-3xl md:text-4xl font-titre leading-[1.12] mb-6" style={TITRE}>
                  Parce qu&apos;un indépendant bien protégé est un indépendant vraiment libre.
                </h2>
                <Link href="/qui-sommes-nous" className="inline-flex items-center gap-1.5 text-base font-semibold" style={{ color: VERT_FONCE }}>
                  Qui sommes-nous <ArrowRight size={16} />
                </Link>
              </div>
              <div className="space-y-5 text-base leading-relaxed" style={{ color: GRIS }}>
                <p>
                  Avenlib est né d&apos;un constat simple : en France, <strong style={{ color: ENCRE }}>plus d&apos;une personne en emploi sur dix</strong> travaille à son compte sans filet de sécurité. Pas de mutuelle d&apos;entreprise, pas de conseiller RH, pas de bulletin de salaire qui gère tout automatiquement.
                </p>
                <p>
                  Résultat : la plupart ne savent pas combien ils toucheront à la retraite, ne sont pas couverts en cas d&apos;arrêt maladie, et paient trop d&apos;impôts faute d&apos;optimisation.
                </p>
                <p>
                  Notre mission : poser les bonnes questions, analyser ta situation, et t&apos;orienter vers les meilleurs experts, <strong style={{ color: ENCRE }}>gratuitement, sans pression commerciale.</strong> Avenlib ne vend rien.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Appel final ── */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="relative overflow-hidden rounded-[32px] px-7 py-16 text-center md:py-24" style={{ backgroundColor: VERT_FONCE }}>
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[-40%] h-[520px] w-[520px] -translate-x-1/2 rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(76,201,160,0.22), rgba(76,201,160,0))" }}
            />
            <h2 className="relative mx-auto mb-4 max-w-2xl text-3xl font-titre leading-[1.08] text-white md:text-5xl">
              Prêt à connaître ta situation réelle&nbsp;?
            </h2>
            <p className="relative mx-auto mb-9 max-w-md text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              Le bilan est gratuit, tes données restent confidentielles et les résultats sont immédiats.
            </p>
            <BilanLink
              className="relative inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: "#4CC9A0", color: VERT_FONCE }}
              label="Faire mon bilan gratuit"
              icon={<ArrowRight size={18} />}
            />
          </div>
        </section>

      </main>
      <Link
        href="/contact"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full py-2.5 pl-3 pr-5 text-white shadow-xl transition-transform hover:-translate-y-0.5"
        style={{ backgroundColor: "#0B1F1A", border: "2px solid #F2B72E" }}
      >
        <span className="grid h-10 w-10 place-items-center rounded-full" style={{ backgroundColor: "#15805F" }}>
          <MessageCircle size={20} />
        </span>
        <span className="hidden leading-tight sm:block">
          <span className="block text-sm font-bold">Une question&nbsp;? Écris-nous</span>
          <span className="block text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>Réponse sous 24h</span>
        </span>
      </Link>
      <Footer />
      <CookieBanner />
    </>
  );
}

/* ─────────────── FAQ (sans JavaScript) ─────────────── */

function FaqItem({ question, reponse }: { question: string; reponse: string }) {
  return (
    <details className="group" style={{ borderBottom: "1px solid #D3D1C7" }}>
      <summary
        className="flex cursor-pointer list-none select-none items-center justify-between gap-4 py-5 text-lg font-semibold"
        style={{ color: ENCRE, letterSpacing: "-0.01em" }}
      >
        {question}
        <ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" style={{ color: GRIS }} />
      </summary>
      <p className="pb-6 pr-8 text-base leading-relaxed" style={{ color: GRIS }}>{reponse}</p>
    </details>
  );
}
