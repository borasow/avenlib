import type { CSSProperties } from "react";

type Ligne = { nom: string; fait: string; etat: string; couleur: string };

const LIGNES: Ligne[] = [
  { nom: "Retraite", fait: "environ 620 € par mois", etat: "urgent", couleur: "#D2554B" },
  { nom: "Arrêt maladie", fait: "66,99 € par jour au maximum", etat: "urgent", couleur: "#D2554B" },
  { nom: "Santé", fait: "mutuelle à comparer", etat: "à optimiser", couleur: "#E0A526" },
  { nom: "Fiscalité", fait: "régime à vérifier", etat: "à optimiser", couleur: "#E0A526" },
  { nom: "Banque pro", fait: "compte séparé en place", etat: "en ordre", couleur: "#2E9E78" },
];

const FICHE: CSSProperties = {
  border: "1px solid #E1DED3",
  boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 24px 48px -24px rgba(31,74,63,0.25)",
};

// Aperçu illustratif d'un bilan, présenté comme une fiche papier avec des chiffres concrets.
export default function ApercuBilan({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rounded-[10px] bg-[#FBFAF6] ${compact ? "p-5" : "p-5 sm:p-7"}`} style={FICHE} aria-label="Exemple de bilan">
      <p className="font-mono-avl text-[11px]" style={{ color: "#5A5A56" }}>
        Exemple de bilan · micro-entrepreneuse, 34 ans
      </p>
      <p className={`font-titre mt-3 leading-[1.12] ${compact ? "text-lg" : "text-2xl sm:text-[1.65rem]"}`} style={{ color: "#2C2C2A" }}>
        À traiter en premier :{" "}
        <span className="surligne">ta retraite</span>
      </p>
      {!compact && (
        <p className="mt-2 text-sm leading-6" style={{ color: "#5A5A56" }}>
          Sans épargne retraite, ta pension estimée est bien en dessous de ton revenu actuel.
        </p>
      )}
      <ul className="mt-6 border-t" style={{ borderColor: "#2C2C2A" }}>
        {(compact ? LIGNES.slice(0, 3) : LIGNES).map((l, i) => (
          <li
            key={l.nom}
            className="avl-ligne flex items-baseline justify-between gap-4 border-b py-3"
            style={{ borderColor: "#D9D6CB", animationDelay: `${300 + i * 130}ms` }}
          >
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold" style={{ color: "#2C2C2A" }}>{l.nom}</span>
              <span className="block text-sm" style={{ color: "#5A5A56" }}>{l.fait}</span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-[13px]" style={{ color: "#5A5A56" }}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.couleur }} aria-hidden />
              {l.etat}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
