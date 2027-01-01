/** Image de couverture de chaque article (1200 x 630 pour les illustrations, photos recadrées pour les articles par métier). */
export const COVERS: Record<string, string> = {
  "retraite-freelance": "/blog/retraite.png",
  "prevoyance-independant": "/blog/prevoyance.png",
  "mutuelle-auto-entrepreneur": "/blog/mutuelle.png",
  "optimisation-fiscale-freelance": "/blog/fiscalite.png",
  "protection-sociale-independant": "/blog/protection.png",
  "acre-2026-reduction-exoneration": "/blog/acre-2026.png",
  "facture-electronique-independants-2026": "/blog/facture-electronique.png",
  "micro-entrepreneur-2026-plafonds-cotisations": "/blog/micro-2026.png",
  "arret-maladie-auto-entrepreneur-combien-toucher": "/blog/arret-maladie.png",
  "seuil-tva-micro-entrepreneur-depassement": "/blog/seuil-tva.png",
  "calculer-tjm-freelance-exemple": "/blog/tjm.png",
  "freelance-ou-cdi-combien-facturer": "/blog/freelance-cdi.png",
  "mentions-obligatoires-facture-micro-entrepreneur": "/blog/mentions-facture.png",
  "declaration-urssaf-micro-entrepreneur-mensuelle-trimestrielle": "/blog/declaration-urssaf.png",
  "cfe-micro-entrepreneur-qui-paie-quand": "/blog/cfe.png",
  "micro-entreprise-ou-regime-reel-comparaison": "/blog/micro-ou-reel.png",
  "combien-garde-micro-entrepreneur-50000-chiffre-affaires": "/blog/combien-garde.png",
  "prevoyance-madelin-independant-definition": "/blog/madelin.png",
  "epargne-de-precaution-freelance-combien-de-mois": "/blog/epargne-precaution.png",
  "graphiste-freelance-protection-revenus": "/photos/graphiste.jpg",
  "developpeur-freelance-protection-sociale": "/photos/developpeur.jpg",
  "consultant-independant-protection-sociale": "/photos/consultant.jpg",
  "artisan-independant-protection-assurance": "/photos/artisan.jpg",
  "photographe-independant-protection-revenus": "/photos/photographe.jpg",
  "formateur-independant-protection-revenus": "/photos/formateur.jpg",
};

export const COVER_PAR_DEFAUT = "/logo-avenlib.png";
export const couverture = (slug: string) => COVERS[slug] ?? COVER_PAR_DEFAUT;
