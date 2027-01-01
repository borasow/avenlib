"use client";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { NIVEAU } from "@/components/domaineUi";
import type { ScoreDomaine } from "@/lib/scoring";
import PartagerScore from "@/components/PartagerScore";

export default function TableauDeBord({ scores, entete = true }: { scores: Record<string, ScoreDomaine>; entete?: boolean }) {
  const lignes = Object.entries(scores)
    .map(([key, s]) => ({ key, ...s }))
    .sort((a, b) => NIVEAU[a.niveau].ordre - NIVEAU[b.niveau].ordre || a.score - b.score);

  const total = lignes.length || 1;
  const global = Math.round(lignes.reduce((t, l) => t + l.score, 0) / total);
  const compte = (n: keyof typeof NIVEAU) => lignes.filter((l) => l.niveau === n).length;
  const priorite = lignes[0];
  const prioriteUrgente = priorite && priorite.niveau !== "ok";

  return (
    <section className="mb-8" aria-label="Ta protection en un coup d'œil">
      {entete && (
        <div className="flex items-baseline justify-between mb-3 px-1">
          <h2 id="tdb-titre" className="font-titre text-xl sm:text-2xl" style={{ color: "#2C2C2A" }}>Ta protection en un coup d&apos;œil</h2>
          <Link href="/resultats" className="text-sm font-semibold hover:underline whitespace-nowrap ml-3" style={{ color: "#15805F" }}>Bilan complet</Link>
        </div>
      )}

      {/* Synthèse */}
      <div className="rounded-3xl p-6 sm:p-7 text-white" style={{ backgroundColor: "#0E3B32" }}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-sm" style={{ color: "#9FE1CB" }}>Protection globale</p>
            <p className="leading-none mt-1">
              <span className="font-titre text-7xl">{global}</span>
              <span className="text-xl ml-1" style={{ color: "#9FE1CB" }}>/100</span>
            </p>
          </div>
          <div className="flex gap-6 sm:gap-8">
            {(["urgent", "optimiser", "ok"] as const).map((n) => (
              <div key={n}>
                <p className="text-3xl font-bold leading-none">{compte(n)}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs" style={{ color: "#CFEFE3" }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: NIVEAU[n].bar }} />
                  {NIVEAU[n].label}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Bande : un segment par domaine, classé du plus urgent au plus solide */}
        <div className="mt-6 flex gap-1.5" role="img" aria-label={`${compte("urgent")} domaines urgents, ${compte("optimiser")} à optimiser, ${compte("ok")} en ordre`}>
          {lignes.map((l) => (
            <span key={l.key} title={`${l.titre} : ${NIVEAU[l.niveau].label}`} className="h-2.5 flex-1 rounded-full" style={{ backgroundColor: NIVEAU[l.niveau].bar }} />
          ))}
        </div>
        <PartagerScore score={global} urgent={compte("urgent")} optimiser={compte("optimiser")} ok={compte("ok")} priorite={prioriteUrgente ? priorite.titre : undefined} />
      </div>

      {/* Priorité */}
      {prioriteUrgente && (
        <Link
          href={`/resultats/${priorite.key}`}
          className="group mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 transition-transform hover:-translate-y-0.5"
          style={{ boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold" style={{ color: "#5A5A56" }}>À traiter en premier</p>
            <p className="font-titre text-2xl mt-1"><span className="surligne">{priorite.titre}</span></p>
            <p className="text-sm mt-2 line-clamp-2" style={{ color: "#5A5A56" }}>{priorite.message}</p>
          </div>
          <span className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-white" style={{ backgroundColor: "#15805F" }}>
            Voir le plan <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      )}

      {/* Domaines */}
      <ul className="mt-6 border-t" style={{ borderColor: "#2C2C2A" }}>
        {lignes.map((l) => {
          const N = NIVEAU[l.niveau];
          return (
            <li key={l.key} className="border-b" style={{ borderColor: "#D9D6CB" }}>
              <Link href={`/resultats/${l.key}`} className="group flex items-center gap-4 py-4 transition-colors hover:bg-[#E9E6DC]/60 -mx-3 px-3 rounded-lg">
                <span className="min-w-0 flex-1 text-[17px] font-semibold" style={{ color: "#2C2C2A", letterSpacing: "-0.01em" }}>{l.titre}</span>
                <span className="flex shrink-0 items-center gap-2 text-sm" style={{ color: "#5A5A56" }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: N.bar }} aria-hidden />
                  {N.label}
                </span>
                <ChevronRight size={18} className="shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: "#A8A6A0" }} />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
