"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ICONES, NIVEAU } from "@/components/domaineUi";

type Ligne = { cle: string; nom: string; niveau: keyof typeof NIVEAU; score: number };

const LIGNES: Ligne[] = [
  { cle: "retraite", nom: "Retraite", niveau: "urgent", score: 22 },
  { cle: "prevoyance", nom: "Arrêt maladie", niveau: "urgent", score: 30 },
  { cle: "sante", nom: "Santé", niveau: "optimiser", score: 55 },
  { cle: "fiscalite", nom: "Fiscalité", niveau: "optimiser", score: 60 },
  { cle: "banque_pro", nom: "Banque pro", niveau: "ok", score: 90 },
];

const SCORE = Math.round(LIGNES.reduce((t, l) => t + l.score, 0) / LIGNES.length);

const OMBRE: CSSProperties = {
  boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 24px 48px -20px rgba(31,74,63,0.28)",
};

// Aperçu illustratif d'un résultat de bilan : la note monte et les barres se remplissent une seule fois.
export default function ApercuBilan() {
  const [note, setNote] = useState(SCORE);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setNote(0);
    const debut = performance.now() + 350;
    const duree = 1100;
    let raf = 0;
    const pas = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - debut) / duree));
      setNote(Math.round(SCORE * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(pas);
    };
    raf = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="rounded-[28px] bg-white p-5 sm:p-7" style={OMBRE} aria-label="Exemple de résultat de bilan">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium" style={{ color: "#5A5A56" }}>Exemple de résultat</p>
          <p className="font-titre text-xl leading-tight sm:text-2xl" style={{ color: "#2C2C2A" }}>Ta protection en un coup d&apos;œil</p>
        </div>
        <p className="shrink-0 text-right leading-none" aria-label={`${SCORE} sur 100`}>
          <span className="font-titre text-5xl tabular-nums" style={{ color: "#2C2C2A" }}>{note}</span>
          <span className="text-base font-medium" style={{ color: "#5A5A56" }}>/100</span>
        </p>
      </div>
      <div className="mb-6 flex gap-1" aria-hidden>
        {LIGNES.map((l, i) => (
          <span
            key={l.cle}
            className="avl-barre h-2 flex-1 rounded-full"
            style={{ backgroundColor: NIVEAU[l.niveau].bar, animationDelay: `${300 + i * 120}ms` }}
          />
        ))}
      </div>
      <ul className="space-y-2.5">
        {LIGNES.map((l, i) => {
          const n = NIVEAU[l.niveau];
          const Icone = ICONES[l.cle];
          return (
            <li
              key={l.cle}
              className="avl-ligne flex items-center gap-3 rounded-2xl px-3.5 py-3"
              style={{ backgroundColor: "#F7F6F1", animationDelay: `${450 + i * 140}ms` }}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl" style={{ backgroundColor: n.bg }}>
                <Icone size={18} style={{ color: n.fg }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold" style={{ color: "#2C2C2A" }}>{l.nom}</span>
                <span className="mt-1.5 block h-1.5 w-full rounded-full" style={{ backgroundColor: "#E4E2D9" }}>
                  <span
                    className="avl-barre block h-1.5 rounded-full"
                    style={{ width: `${l.score}%`, backgroundColor: n.bar, animationDelay: `${650 + i * 140}ms` }}
                  />
                </span>
              </span>
              <span className="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ backgroundColor: n.bg, color: n.fg }}>
                {n.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
