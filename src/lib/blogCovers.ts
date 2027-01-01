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
  "graphiste-freelance-protection-revenus": "/photos/graphiste.jpg",
  "developpeur-freelance-protection-sociale": "/photos/developpeur.jpg",
  "consultant-independant-protection-sociale": "/photos/consultant.jpg",
  "artisan-independant-protection-assurance": "/photos/artisan.jpg",
  "photographe-independant-protection-revenus": "/photos/photographe.jpg",
  "formateur-independant-protection-revenus": "/photos/formateur.jpg",
};

export const COVER_PAR_DEFAUT = "/logo-avenlib.png";
export const couverture = (slug: string) => COVERS[slug] ?? COVER_PAR_DEFAUT;
