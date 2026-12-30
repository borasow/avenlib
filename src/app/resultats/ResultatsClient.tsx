"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import BilanLink from "@/components/BilanLink";
import TableauDeBord from "@/app/compte/TableauDeBord";
import { calculerScores, DiagnosticAnswers, fourchettePension } from "@/lib/scoring";
import { AlertTriangle, ArrowRight, ArrowUpRight, Hourglass, Smile } from "lucide-react";

const ENCRE = "#2C2C2A";
const GRIS = "#5A5A56";
const VERT = "#15805F";
const OMBRE = { boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" };

export default function ResultatsClient() {
  const [profile, setProfile] = useState<{ prenom: string; answers: DiagnosticAnswers } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("avenlib_profile");
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch {}
    }
  }, []);

  if (!profile) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center" style={{ backgroundColor: "#F1EFE8" }}>
        <h1 className="font-titre mb-4 text-3xl md:text-4xl" style={{ color: ENCRE }}>Aucun bilan trouvé</h1>
        <p className="mb-8 max-w-md text-lg" style={{ color: GRIS }}>Fais d&apos;abord ton bilan pour voir tes résultats. Ça prend 3 minutes.</p>
        <BilanLink
          className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white"
          style={{ backgroundColor: VERT, boxShadow: "0 12px 28px -12px rgba(21,128,95,0.7)" }}
          label="Faire mon bilan"
          icon={<ArrowRight size={18} />}
        />
      </div>
    );
  }

  const scores = calculerScores(profile.answers);
  const retraite = scores.retraite;
  const ressenti = profile.answers.ressenti ?? "";
  const isTresInquiet = ressenti === "Très inquiet, j'ai besoin d'aide rapidement";
  const isSerein = ressenti === "Serein, j'ai tout en place";
  const prenom = profile.prenom.trim().charAt(0).toUpperCase() + profile.prenom.trim().slice(1);

  return (
    <div style={{ backgroundColor: "#F1EFE8" }}>
      <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">

        <header className="mb-10">
          <h1 className="font-titre mb-5 text-4xl leading-[1.05] md:text-6xl" style={{ color: ENCRE }}>
            Bonjour {prenom}, voici ton bilan
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-avl rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ backgroundColor: "#FFFFFF", color: "#0E3B32", ...OMBRE }}>
              {profile.answers.statut}
            </span>
            <span className="font-mono-avl rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ backgroundColor: "#FFFFFF", color: GRIS, ...OMBRE }}>
              {profile.answers.revenus} par an
            </span>
          </div>
        </header>

        {isTresInquiet && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl p-5" style={{ backgroundColor: "#FBECEB" }}>
            <AlertTriangle size={20} className="mt-0.5 shrink-0" style={{ color: "#B3342F" }} />
            <div>
              <p className="mb-0.5 font-semibold" style={{ color: "#B3342F" }}>Tu n&apos;es pas seul(e) dans cette situation</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "#7A2622" }}>
                Beaucoup d&apos;indépendants se retrouvent dans cette position. Les recommandations ci-dessous t&apos;aident à agir étape par étape, en commençant par le plus urgent.
              </p>
            </div>
          </div>
        )}

        {isSerein && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl p-5" style={{ backgroundColor: "#E1F5EE" }}>
            <Smile size={20} className="mt-0.5 shrink-0" style={{ color: "#0F6B50" }} />
            <div>
              <p className="mb-0.5 font-semibold" style={{ color: "#0F6B50" }}>Bonne nouvelle : tu as déjà de bonnes bases</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "#0E3B32" }}>
                Ton bilan confirme que ta situation est solide. Quelques optimisations ciblées pourraient encore améliorer ta protection et réduire ta fiscalité.
              </p>
            </div>
          </div>
        )}

        <TableauDeBord scores={scores} entete={false} />

        {retraite?.pensionEstimee && (
          <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7" style={OMBRE}>
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{ backgroundColor: "#E1F5EE" }}>
                <Hourglass size={22} style={{ color: VERT }} />
              </span>
              <div>
                <p className="text-sm font-medium" style={{ color: GRIS }}>Pension de retraite estimée</p>
                <p className="leading-none">
                  <span className="font-titre text-4xl" style={{ color: ENCRE }}>{fourchettePension(retraite.pensionEstimee)}</span>
                  <span className="ml-1 text-base" style={{ color: GRIS }}>/mois</span>
                </p>
              </div>
            </div>
            <p className="max-w-xs text-xs leading-relaxed" style={{ color: GRIS }}>
              Estimation indicative. Pour un calcul précis, connecte-toi sur{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-70">
                info-retraite.fr
              </a>
              .
            </p>
          </div>
        )}

        <div className="relative overflow-hidden rounded-[32px] px-7 py-12 text-center md:py-16" style={{ backgroundColor: "#0E3B32" }}>
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-50%] h-[420px] w-[420px] -translate-x-1/2 rounded-full"
            style={{ background: "radial-gradient(closest-side, rgba(76,201,160,0.22), rgba(76,201,160,0))" }}
          />
          <h2 className="font-titre relative mx-auto mb-3 max-w-xl text-3xl text-white md:text-4xl">Besoin d&apos;être accompagné(e)&nbsp;?</h2>
          <p className="relative mx-auto mb-8 max-w-md text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
            Ouvre un domaine pour voir pourquoi il compte et avec qui avancer. Tu peux refaire ton bilan quand ta situation change.
          </p>
          <div className="relative flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/diagnostic"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: "#4CC9A0", color: "#0E3B32" }}
            >
              Mettre à jour mon bilan <ArrowRight size={17} />
            </Link>
            <Link href="/outils" className="inline-flex items-center gap-1.5 text-base font-semibold text-white">
              Affiner avec les calculateurs <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
