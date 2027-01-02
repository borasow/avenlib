import { getArticle, type Article } from "@/lib/blog";

export interface OutilSeo {
  /** Titre de la page dans Google (≈ 60 caractères) */
  seoTitre: string;
  /** Description affichée sous le titre dans Google (≈ 155 caractères) */
  seoDescription: string;
  faq: { q: string; r: string }[];
  /** Articles du blog à proposer sous l'outil (ignorés s'ils n'existent pas encore) */
  articles: string[];
}

const IJ = "66,99 € brut par jour en 2027, après 3 jours de carence";

export const OUTILS_SEO: Record<string, OutilSeo> = {
  "calcul-indemnites-arret-maladie": {
    seoTitre: "Arrêt maladie indépendant : calcul des indemnités 2026",
    seoDescription: "Combien touche un indépendant en arrêt maladie ? Calcule tes indemnités journalières 2027 (jusqu'à 66,99 € par jour, 3 jours de carence) et ton manque à gagner.",
    faq: [
      { q: "Combien touche un indépendant en arrêt maladie ?", r: `L'indemnité journalière d'un indépendant affilié à la Sécurité sociale des indépendants est plafonnée à ${IJ}. Le montant exact dépend de tes revenus passés.` },
      { q: "Les 3 jours de carence sont-ils indemnisés ?", r: "Non. Les indemnités ne démarrent qu'après ces 3 jours, tu les supportes donc sur tes revenus ou ton épargne." },
      { q: "Comment compenser l'écart avec mon revenu habituel ?", r: "Une prévoyance (souvent un contrat Madelin) verse une indemnité complémentaire. L'outil prévoyance calcule le montant à garantir pour couvrir tes charges." },
    ],
    articles: ["arret-maladie-auto-entrepreneur-combien-toucher", "prevoyance-independant", "protection-sociale-independant", "artisan-independant-protection-assurance"],
  },
  "prevoyance-independant": {
    seoTitre: "Prévoyance indépendant : quel montant garantir ? Simulateur",
    seoDescription: "Calcule le montant mensuel à assurer en prévoyance pour combler l'écart entre tes indemnités d'arrêt maladie et tes charges. Gratuit, sans inscription.",
    faq: [
      { q: "Quel niveau d'indemnisation choisir en prévoyance ?", r: "Vise un montant qui te permet de tenir tes charges fixes une fois les indemnités de la Sécurité sociale déduites. C'est le calcul que fait l'outil." },
      { q: "C'est quoi la franchise d'une prévoyance ?", r: "C'est le nombre de jours d'arrêt avant que le contrat commence à verser. Plus elle est longue, moins la cotisation est élevée." },
      { q: "La prévoyance est-elle déductible ?", r: "Les contrats Madelin, réservés aux travailleurs non salariés, peuvent être déductibles du revenu imposable dans certaines limites. Fais confirmer le plafond par ton comptable." },
    ],
    articles: ["prevoyance-madelin-independant-definition", "prevoyance-independant", "protection-sociale-independant", "consultant-independant-protection-sociale"],
  },
  "matelas-securite": {
    seoTitre: "Épargne de précaution indépendant : combien de mois ?",
    seoDescription: "Combien de mois peux-tu tenir sans revenu ? Calcule ton matelas de sécurité d'indépendant et le temps nécessaire pour l'atteindre. Gratuit.",
    faq: [
      { q: "Combien de mois d'épargne de précaution pour un indépendant ?", r: "Il n'y a pas de règle officielle. Comme les revenus sont irréguliers, beaucoup visent plus de mois de charges qu'un salarié. L'outil te montre où tu en es." },
      { q: "Quelles charges compter ?", r: "Tes dépenses personnelles fixes (logement, alimentation, assurances) et tes charges professionnelles incompressibles, y compris les cotisations à payer." },
      { q: "Où placer cette épargne ?", r: "Sur un support disponible à tout moment, comme un livret. Un conseiller peut t'aider à choisir selon ta situation." },
    ],
    articles: ["epargne-de-precaution-freelance-combien-de-mois", "graphiste-freelance-protection-revenus", "photographe-independant-protection-revenus", "consultant-independant-protection-sociale"],
  },
  "revenu-net-independant": {
    seoTitre: "Revenu net micro-entrepreneur : combien je garde ? Calcul",
    seoDescription: "Calcule ce que tu gardes sur ton chiffre d'affaires après cotisations, charges et impôt, en micro-entreprise ou au réel. Gratuit, chiffres 2026.",
    faq: [
      { q: "Quel est le taux de cotisation d'un micro-entrepreneur ?", r: "Il dépend de l'activité. Pour les prestations de services relevant des BNC, il est de 25,6 % du chiffre d'affaires en 2026." },
      { q: "Les cotisations se calculent-elles sur le bénéfice ?", r: "En micro-entreprise, elles se calculent sur le chiffre d'affaires encaissé, sans déduire tes charges réelles." },
      { q: "Et l'impôt sur le revenu ?", r: "Il s'ajoute aux cotisations. En régime micro, il est calculé après un abattement forfaitaire sur ton chiffre d'affaires. L'outil l'intègre dans le net final." },
    ],
    articles: ["combien-garde-micro-entrepreneur-50000-chiffre-affaires", "micro-entrepreneur-2026-plafonds-cotisations", "developpeur-freelance-protection-sociale"],
  },
  "micro-ou-reel": {
    seoTitre: "Micro-entreprise ou régime réel : comparer son net",
    seoDescription: "Compare ton revenu net en micro-entreprise et au régime réel selon ton chiffre d'affaires et tes charges. Simulateur gratuit, chiffres 2026.",
    faq: [
      { q: "Quand le régime réel est-il plus avantageux ?", r: "Quand tes charges réelles dépassent l'abattement forfaitaire du régime micro (34 % en BNC). Plus tes frais sont élevés, plus le réel devient intéressant." },
      { q: "Peut-on changer de régime ?", r: "Oui, sous conditions et dans des délais précis. Fais valider ton choix par un expert-comptable avant de te lancer." },
      { q: "Le micro est-il toujours plus simple ?", r: "Oui côté comptabilité, mais il n'est pas toujours le plus économique. L'outil compare les deux sur tes chiffres." },
    ],
    articles: ["micro-entreprise-ou-regime-reel-comparaison", "micro-entrepreneur-2026-plafonds-cotisations", "optimisation-fiscale-freelance", "developpeur-freelance-protection-sociale"],
  },
  "tjm-freelance": {
    seoTitre: "Calcul du TJM freelance : combien facturer par jour ?",
    seoDescription: "Calcule le taux journalier minimum d'un freelance selon ton revenu voulu, tes charges, tes congés et ton temps non facturé. Gratuit, sans inscription.",
    faq: [
      { q: "Comment calculer son TJM de freelance ?", r: "On part des jours ouvrés de l'année, on retire congés, arrêts et temps non facturé, puis on divise le chiffre d'affaires nécessaire par les jours réellement facturés." },
      { q: "Pourquoi mon TJM n'est-il pas mon salaire divisé par 20 ?", r: "Parce qu'en freelance, congés, maladie, prospection et administratif ne sont pas payés. Le TJM doit les couvrir, en plus des cotisations et des charges." },
      { q: "Combien de jours facturables par an ?", r: "L'outil part de 253 jours ouvrés, puis retire tes congés, ton arrêt maladie prévu et ta part de temps non facturé." },
    ],
    articles: ["calculer-tjm-freelance-exemple", "developpeur-freelance-protection-sociale", "consultant-independant-protection-sociale", "graphiste-freelance-protection-revenus"],
  },
  "calcul-impot-revenu": {
    seoTitre: "Calcul de l'impôt sur le revenu 2027 : barème et parts",
    seoDescription: "Estime ton impôt sur le revenu avec le barème 2027 (revenus 2026), le nombre de parts et le quotient familial. Simulateur gratuit.",
    faq: [
      { q: "Comment est calculé l'impôt sur le revenu ?", r: "Le revenu imposable est divisé par le nombre de parts, le barème progressif par tranches s'applique à chaque part, puis le résultat est multiplié par le nombre de parts." },
      { q: "Le quotient familial est-il limité ?", r: "Oui, l'avantage procuré par les demi-parts supplémentaires est plafonné. L'outil applique ce plafonnement." },
      { q: "Sur quoi un micro-entrepreneur est-il imposé ?", r: "Sur son chiffre d'affaires après abattement forfaitaire, sauf s'il a opté pour le versement libératoire." },
    ],
    articles: ["versement-liberatoire-micro-entrepreneur-conditions-taux", "per-independant-deduction-plafond-micro-entrepreneur", "optimisation-fiscale-freelance", "micro-entrepreneur-2026-plafonds-cotisations"],
  },
  "retraite-independant": {
    seoTitre: "Retraite indépendant : estimer sa future pension (SSI)",
    seoDescription: "Estime ta pension de retraite d'indépendant : retraite de base, complémentaire et taux de remplacement. Simulateur gratuit, sans inscription.",
    faq: [
      { q: "Combien touche un indépendant à la retraite ?", r: "Cela dépend de ses revenus et de sa carrière. La pension est souvent nettement inférieure au revenu d'activité. L'outil en donne une estimation indicative." },
      { q: "Où voir mes droits réels ?", r: "Ton relevé de carrière est gratuit sur info-retraite.fr. C'est la référence pour un calcul précis." },
      { q: "Comment compléter sa retraite ?", r: "Avec un PER ou une assurance-vie, plus tôt c'est plus léger. Compare les frais et les supports avant de choisir." },
    ],
    articles: ["retraite-micro-entrepreneur-trimestres-chiffre-affaires", "retraite-freelance", "per-independant-deduction-plafond-micro-entrepreneur", "artisan-independant-protection-assurance"],
  },
  "capacite-emprunt-independant": {
    seoTitre: "Capacité d'emprunt indépendant : simulateur immobilier",
    seoDescription: "Calcule ta capacité d'emprunt d'indépendant : mensualité maximale, capital empruntable et budget avec apport. Gratuit, sans inscription.",
    faq: [
      { q: "Comment calcule-t-on la capacité d'emprunt ?", r: "On applique un taux d'endettement maximum de 35 % à ton revenu mensuel moyen, assurance comprise. De là se déduit le capital empruntable selon la durée et le taux." },
      { q: "Les banques prêtent-elles aux indépendants ?", r: "Oui, mais elles regardent la régularité de tes revenus sur plusieurs années. Préparer ses derniers bilans ou avis d'imposition aide beaucoup." },
      { q: "Un apport change-t-il le résultat ?", r: "Oui. L'outil ajoute ton apport au capital empruntable pour donner ton budget total." },
    ],
    articles: ["protection-sociale-independant"],
  },
  "seuil-tva-independant": {
    seoTitre: "Seuil de TVA micro-entrepreneur 2026 : simulateur",
    seoDescription: "Dois-tu facturer la TVA ? Vérifie la franchise de TVA 2026 : 37 500 € en services, 85 000 € en vente, seuils majorés et date d'application.",
    faq: [
      { q: "Quel est le seuil de TVA en prestation de services ?", r: "La franchise en base de TVA s'applique jusqu'à 37 500 € de chiffre d'affaires. Le seuil majoré est de 41 250 €." },
      { q: "Et pour la vente de marchandises ?", r: "Le seuil est de 85 000 € et le seuil majoré de 93 500 €." },
      { q: "Que se passe-t-il si je dépasse le seuil ?", r: "Entre le seuil de base et le seuil majoré, tu restes sans TVA jusqu'au 31 décembre et tu la factures dès le 1er janvier. Au-delà du seuil majoré, la TVA s'applique dès le jour du dépassement." },
    ],
    articles: ["seuil-tva-micro-entrepreneur-depassement", "formateur-independant-protection-revenus", "micro-entrepreneur-2026-plafonds-cotisations"],
  },
  "freelance-vs-salarie": {
    seoTitre: "Freelance ou salarié : quel TJM pour égaler ton CDI ?",
    seoDescription: "Convertis ton salaire brut de CDI en TJM de freelance pour gagner le même net, avec les cotisations du micro-entrepreneur. Calcul gratuit.",
    faq: [
      { q: "Combien facturer pour égaler un CDI à 45 000 € brut ?", r: "Dans l'exemple de l'outil (micro-entrepreneur BNC, 200 € de charges mensuelles, 25 jours de congés), il faut facturer environ 283 € par jour. Tes chiffres peuvent changer le résultat." },
      { q: "Pourquoi le TJM doit-il être bien plus élevé que le salaire journalier ?", r: "Parce que congés, arrêts maladie et jours sans mission ne sont plus payés, et que tu paies seul tes cotisations et ta protection." },
      { q: "Qu'est-ce qu'un freelance perd en quittant le salariat ?", r: "Une mutuelle et une prévoyance financées par l'employeur, et une retraite complémentaire automatique. Le bilan Avenlib montre ce qu'il faut remplacer." },
    ],
    articles: ["freelance-ou-cdi-combien-facturer", "developpeur-freelance-protection-sociale", "consultant-independant-protection-sociale", "protection-sociale-independant"],
  },
  "echeances-independant": {
    seoTitre: "Échéances micro-entrepreneur : Urssaf, impôts, CFE",
    seoDescription: "Les dates à ne pas rater pour un micro-entrepreneur : déclaration Urssaf, impôt sur le revenu, CFE. Reçois un rappel par email 5 jours avant.",
    faq: [
      { q: "Quelles sont les échéances d'un micro-entrepreneur ?", r: "La déclaration de chiffre d'affaires à l'Urssaf (mensuelle ou trimestrielle), la déclaration de revenus au printemps, et la CFE avant le 15 décembre." },
      { q: "À quelle date est la déclaration de revenus ?", r: "Elle a lieu au printemps et la date varie selon le département. Le calendrier de l'outil est indicatif : vérifie la date officielle sur impots.gouv.fr." },
      { q: "Comment être prévenu ?", r: "Laisse ton email dans l'outil : tu reçois un rappel 5 jours avant chaque échéance. Tu peux te désinscrire à tout moment." },
    ],
    articles: ["declaration-urssaf-micro-entrepreneur-mensuelle-trimestrielle", "cfe-micro-entrepreneur-qui-paie-quand", "micro-entrepreneur-2026-plafonds-cotisations", "facture-electronique-independants-2026", "artisan-independant-protection-assurance"],
  },
  "devis-facture-gratuit": {
    seoTitre: "Générateur de devis et facture gratuit (PDF, micro)",
    seoDescription: "Crée un devis ou une facture de micro-entrepreneur avec les mentions obligatoires, puis enregistre-le en PDF. Gratuit, sans compte.",
    faq: [
      { q: "Quelles mentions sont obligatoires sur une facture ?", r: "Ton identité et ton SIRET, le numéro et la date de la facture, le détail des prestations, le total, la mention de franchise de TVA si elle s'applique, les pénalités de retard et l'indemnité forfaitaire de 40 € pour frais de recouvrement." },
      { q: "Quelle mention mettre si je ne facture pas la TVA ?", r: "« TVA non applicable, article 293 B du CGI ». Cette référence légale évolue avec le passage au code des impositions sur les biens et services : l'ancienne mention reste admise pour l'instant." },
      { q: "La facture électronique change-t-elle quelque chose ?", r: "L'émission de factures électroniques devient obligatoire pour les petites entreprises à partir de septembre 2027. Ce générateur convient jusque-là pour tes devis et factures en PDF." },
    ],
    articles: ["mentions-obligatoires-facture-micro-entrepreneur", "facture-electronique-micro-entrepreneur-septembre-2027", "facture-electronique-independants-2026", "photographe-independant-protection-revenus", "graphiste-freelance-protection-revenus"],
  },
};

export function articlesPourOutil(slug: string): Article[] {
  return (OUTILS_SEO[slug]?.articles ?? []).slice(0, 4).map((s) => getArticle(s)).filter((a): a is Article => Boolean(a));
}

/** Calculateurs à proposer sous un article (déduits de la liste ci-dessus). */
export function outilsPourArticle(articleSlug: string): string[] {
  return Object.entries(OUTILS_SEO)
    .filter(([, v]) => v.articles.includes(articleSlug))
    .map(([slug]) => slug);
}
