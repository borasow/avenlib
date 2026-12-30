import type { CSSProperties } from "react";

type Ligne = { nom: string; fait: string; etat: string; couleur: string };

const LIGNES: Ligne[] = [
  { nom: "Retraite", fait: "environ 620 € par mois", etat: "urgent", couleur: "#B23A32" },
  { nom: "Arrêt maladie", fait: "65,84 € par jour au maximum", etat: "urgent", couleur: "#B23A32" },
  { nom: "Santé", fait: "mutuelle à comparer", etat: "à optimiser", couleur: "#9A6A00" },
  { nom: "Fiscalité", fait: "régime à vérifier", etat: "à optimiser", couleur: "#9A6A00" },
  { nom: "Banque pro", fait: "compte séparé en place", etat: "en ordre", couleur: "#15805F" },
];

const FICHE: CSSProperties = {
  border: "1.5px solid #0E3B32",
  boxShadow: "7px 7px 0 #0E3B32",
};

// Aperçu illustratif d'un bilan, présenté comme une fiche papier avec des chiffres concrets.
export default function ApercuBilan() {
  return (
    <div className="rounded-[10px] bg-[#FBFAF6] p-5 sm:p-7" style={FICHE} aria-label="Exemple de bilan">
      <p className="font-mono-avl text-[11px]" style={{ color: "#5A5A56" }}>
        Exemple de bilan · micro-entrepreneuse, 34 ans
      </p>
      <p className="font-titre mt-3 text-2xl leading-[1.12] sm:text-[1.65rem]" style={{ color: "#2C2C2A" }}>
        À traiter en premier :{" "}
        <span className="surligne">ta retraite</span>
      </p>
      <p className="mt-2 text-sm leading-6" style={{ color: "#5A5A56" }}>
        Sans épargne retraite, ta pension estimée est bien en dessous de ton revenu actuel.
      </p>
      <ul className="mt-6 border-t" style={{ borderColor: "#2C2C2A" }}>
        {LIGNES.map((l, i) => (
          <li
            key={l.nom}
            className="avl-ligne flex items-baseline justify-between gap-4 border-b py-3"
            style={{ borderColor: "#D9D6CB", animationDelay: `${300 + i * 130}ms` }}
          >
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold" style={{ color: "#2C2C2A" }}>{l.nom}</span>
              <span className="block text-sm" style={{ color: "#5A5A56" }}>{l.fait}</span>
            </span>
            <span className="shrink-0 text-sm font-semibold" style={{ color: l.couleur }}>
              {l.etat}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
