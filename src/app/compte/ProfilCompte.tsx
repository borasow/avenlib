"use client";
import { Check, Target } from "lucide-react";
import type { DiagnosticAnswers } from "@/lib/scoring";

const FAITS: { key: keyof DiagnosticAnswers; label: string }[] = [
  { key: "statut", label: "Statut" },
  { key: "secteur", label: "Secteur" },
  { key: "anciennete", label: "Ancienneté" },
  { key: "revenus", label: "Revenus annuels" },
  { key: "situation_familiale", label: "Situation" },
  { key: "age", label: "Âge" },
  { key: "prevoyance_niveau", label: "Prévoyance actuelle" },
];

export default function ProfilCompte({ answers }: { answers: DiagnosticAnswers }) {
  const faits = FAITS.filter((f) => answers[f.key]);
  const enPlace = answers.existant ?? [];
  const objectifs = answers.objectifs ?? [];

  return (
    <section className="mt-10" aria-labelledby="profil-titre">
      <h2 id="profil-titre" className="font-titre text-2xl mb-4" style={{ color: "#2C2C2A" }}>Ton profil</h2>

      <dl className="border-t" style={{ borderColor: "#2C2C2A" }}>
        {faits.map(({ key, label }) => {
          const val = answers[key];
          return (
            <div key={key} className="flex items-baseline justify-between gap-6 border-b py-3" style={{ borderColor: "#D9D6CB" }}>
              <dt className="text-sm" style={{ color: "#5A5A56" }}>{label}</dt>
              <dd className="text-right font-semibold" style={{ color: "#2C2C2A" }}>{Array.isArray(val) ? val.join(", ") : val}</dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold mb-3" style={{ color: "#2C2C2A" }}>Déjà en place</h3>
          {enPlace.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {enPlace.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 rounded-full py-1.5 pl-2.5 pr-3.5 text-sm" style={{ backgroundColor: "#DDF1E8", color: "#0E3B32" }}>
                  <Check size={14} strokeWidth={3} /> {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm" style={{ color: "#5A5A56" }}>Rien de renseigné pour l&apos;instant.</p>
          )}
        </div>
        <div>
          <h3 className="font-semibold mb-3" style={{ color: "#2C2C2A" }}>Tes objectifs</h3>
          {objectifs.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {objectifs.map((obj) => (
                <li key={obj} className="inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-2.5 pr-3.5 text-sm" style={{ color: "#2C2C2A", boxShadow: "0 1px 2px rgba(31,74,63,0.1)" }}>
                  <Target size={14} style={{ color: "#15805F" }} /> {obj}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm" style={{ color: "#5A5A56" }}>Aucun objectif renseigné.</p>
          )}
        </div>
      </div>
    </section>
  );
}
