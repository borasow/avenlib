export interface Metier {
  slug: string;
  photo?: { src: string; alt: string };
  nom: string;
  titre: string;
  meta: string;
  intro: string;
  statut: string;
  points: { t: string; d: string }[];
  assurance: string;
  outils: string[];
  domaines: { href: string; label: string }[];
  faq: { q: string; r: string }[];
}

const COMMUN_IJ =
  "En arrêt maladie, un indépendant affilié à la Sécurité sociale des indépendants touche une indemnité plafonnée à 65,84 € brut par jour en 2026, après 3 jours de carence.";

export const METIERS: Metier[] = [
  {
    slug: "graphiste-freelance",
    photo: { src: "/photos/graphiste.jpg", alt: "Un graphiste dessine sur une tablette dans son atelier" },
    nom: "Graphiste freelance",
    titre: "Graphiste freelance : ta protection sociale et tes revenus, sans jargon",
    meta: "Graphiste ou designer indépendant : retraite, arrêt maladie, mutuelle, assurance pro, TJM. Fais ton bilan gratuit en 3 minutes.",
    intro:
      "Quand tu es graphiste indépendant, personne ne te prévient de ce qui manque : pas d'employeur pour la mutuelle, la prévoyance ou la retraite complémentaire. Voici les points à regarder en premier.",
    statut:
      "La plupart des graphistes freelances exercent en micro-entreprise (activité libérale non réglementée, bénéfices non commerciaux) ou en société unipersonnelle. Tes cotisations sociales dépendent de ce choix, et ta couverture aussi.",
    points: [
      { t: "Des revenus qui varient d'un mois à l'autre", d: "Un mois chargé, puis un creux : sans épargne de précaution, un retard de paiement suffit à te mettre en difficulté. Le matelas de sécurité se calcule en mois de charges." },
      { t: "Un arrêt maladie qui coûte cher", d: COMMUN_IJ + " Si tu es blessé à la main, tu ne peux plus produire, et ton revenu s'arrête presque entièrement." },
      { t: "Un TJM trop bas", d: "Beaucoup de créatifs fixent leur tarif au feeling. Ton TJM doit couvrir cotisations, charges, congés et jours non facturés, sinon tu travailles à perte sans le voir." },
      { t: "Une retraite souvent sous-estimée", d: "La pension d'un indépendant est calculée sur ses revenus déclarés. Avec une activité en micro, elle est généralement bien plus basse que le dernier revenu." },
    ],
    assurance:
      "Une responsabilité civile professionnelle couvre les dommages causés à un client (erreur, retard, atteinte aux droits d'un tiers). Elle n'est pas obligatoire pour tous les graphistes, mais beaucoup de clients la demandent.",
    outils: ["tjm-freelance", "revenu-net-independant", "calcul-indemnites-arret-maladie", "devis-facture-gratuit"],
    domaines: [{ href: "/prevoyance", label: "Prévoyance" }, { href: "/retraite", label: "Retraite" }, { href: "/assurance-pro", label: "Assurance pro" }],
    faq: [
      { q: "Un graphiste freelance doit-il avoir une assurance professionnelle ?", r: "Ce n'est pas une obligation légale pour tous, mais c'est vivement conseillé et souvent exigé par les agences et les grands comptes. Compare les garanties avant de signer." },
      { q: "Micro-entreprise ou société pour un graphiste ?", r: "Cela dépend de ton chiffre d'affaires et de tes charges. Le comparateur micro ou réel d'Avenlib estime ton net dans chaque cas." },
    ],
  },
  {
    slug: "developpeur-freelance",
    photo: { src: "/photos/developpeur.jpg", alt: "Une développeuse travaille sur son ordinateur dans un espace de coworking" },
    nom: "Développeur freelance",
    titre: "Développeur freelance : TJM, protection sociale et retraite",
    meta: "Développeur indépendant : combien facturer, quelle protection en cas d'arrêt, quelle retraite. Bilan gratuit en 3 minutes.",
    intro:
      "Le freelancing en développement paie souvent mieux qu'un poste salarié, mais tu perds tout ce que l'employeur couvrait en silence. Le bilan montre ce qui te manque.",
    statut:
      "Les développeurs freelances sont généralement en micro-entreprise, en société (SASU, EURL) ou en portage salarial. Chaque statut change ta protection : le portage te garde un statut de salarié, la micro non.",
    points: [
      { t: "Combien facturer pour égaler un CDI", d: "Un salaire brut de CDI ne se convertit pas directement en TJM : il faut ajouter cotisations, congés non payés et jours sans mission. Le comparateur freelance ou salarié fait ce calcul." },
      { t: "Pas de chômage classique", d: "En fin de mission, un indépendant n'a pas droit au chômage comme un salarié. Un matelas de sécurité en mois de charges est ta vraie protection." },
      { t: "Arrêt maladie", d: COMMUN_IJ + " Le maintien de ton niveau de vie passe par une prévoyance privée." },
      { t: "Emprunter", d: "Les banques demandent généralement plusieurs années de revenus pour un indépendant. Prépare tes bilans avant un projet immobilier." },
    ],
    assurance:
      "Une responsabilité civile professionnelle couvre les dommages causés à un client, par exemple une panne ou une perte de données liée à ton code. Beaucoup de contrats-cadres l'exigent.",
    outils: ["freelance-vs-salarie", "tjm-freelance", "matelas-securite", "capacite-emprunt-independant"],
    domaines: [{ href: "/portage", label: "Portage salarial" }, { href: "/prevoyance", label: "Prévoyance" }, { href: "/credit", label: "Crédit" }],
    faq: [
      { q: "Quel TJM minimum pour un développeur freelance ?", r: "Il n'existe pas de chiffre unique : il dépend du revenu voulu, de tes charges et de tes jours non facturés. Utilise le calculateur de TJM." },
      { q: "Portage salarial ou micro-entreprise ?", r: "Le portage te donne un statut de salarié avec ses protections, contre des frais de gestion. La micro est plus légère mais protège moins." },
    ],
  },
  {
    slug: "consultant-independant",
    photo: { src: "/photos/consultant.jpg", alt: "Un consultant indépendant travaille sur son ordinateur dans un café" },
    nom: "Consultant indépendant",
    titre: "Consultant indépendant : revenu net, protection et retraite",
    meta: "Consultant indépendant : calcule ton revenu net, ta couverture en cas d'arrêt et ta retraite. Bilan gratuit.",
    intro:
      "Un consultant facture cher, mais ce qu'il garde dépend de son statut, de ses cotisations et de ce qu'il met de côté. Le bilan met ces points à plat.",
    statut:
      "Les consultants sont en micro-entreprise, en EURL ou en SASU. Le choix influence tes cotisations, ton impôt et ta protection sociale, et vaut un vrai calcul plutôt qu'une règle générale.",
    points: [
      { t: "Ton revenu net réel", d: "Du chiffre d'affaires au net disponible, il y a cotisations, charges et impôt. Calcule ce qu'il te reste avant de fixer ton tarif." },
      { t: "Dépendance à un client", d: "Un client qui représente la majorité de ton chiffre d'affaires est un risque. Un matelas de sécurité réduit l'effet d'une mission perdue." },
      { t: "Prévoyance", d: COMMUN_IJ + " Vérifie ce qu'une prévoyance privée ajouterait réellement à ta couverture." },
      { t: "Retraite et épargne", d: "Un indépendant doit construire lui-même sa retraite complémentaire. Plus tu commences tôt, moins l'effort mensuel est lourd." },
    ],
    assurance:
      "La responsabilité civile professionnelle protège contre une erreur de conseil qui cause un préjudice financier à ton client. Selon la mission, elle peut être exigée par contrat.",
    outils: ["revenu-net-independant", "micro-ou-reel", "retraite-independant", "prevoyance-independant"],
    domaines: [{ href: "/retraite", label: "Retraite" }, { href: "/epargne", label: "Épargne" }, { href: "/fiscalite", label: "Fiscalité" }],
    faq: [
      { q: "Micro, EURL ou SASU pour un consultant ?", r: "Il n'y a pas de bonne réponse universelle : cela dépend de ton chiffre d'affaires et de tes charges. Compare ton net dans chaque cas, puis valide avec un expert-comptable." },
      { q: "Quand dois-je facturer la TVA ?", r: "Au-delà des seuils de franchise en base. Le calculateur de seuil de TVA t'indique si tu es concerné et à partir de quand." },
    ],
  },
  {
    slug: "artisan-independant",
    photo: { src: "/photos/artisan.jpg", alt: "Un artisan menuisier consulte une tablette dans son atelier" },
    nom: "Artisan indépendant",
    titre: "Artisan indépendant : arrêt maladie, retraite et assurances",
    meta: "Artisan indépendant : indemnités en cas d'arrêt, retraite, assurance professionnelle. Fais ton bilan gratuit en 3 minutes.",
    intro:
      "Quand ton outil de travail, c'est ton corps, un arrêt maladie arrête aussi ton chiffre d'affaires. L'artisan est l'un des indépendants les plus exposés.",
    statut:
      "Les artisans sont affiliés à la Sécurité sociale des indépendants. Leur régime de retraite et leurs indemnités diffèrent de ceux d'un salarié, et la couverture complémentaire est à leur charge.",
    points: [
      { t: "Un arrêt coupe le revenu", d: COMMUN_IJ + " Les charges, elles, continuent : loyer d'atelier, véhicule, crédits." },
      { t: "Une activité physique", d: "Les risques de blessure ou d'usure sont réels. Une prévoyance adaptée prend le relais des indemnités de base, avec parfois des garanties spécifiques." },
      { t: "Une retraite à anticiper", d: "La pension de base et la complémentaire d'un artisan ne remplacent qu'une partie du revenu. Prévoir une épargne retraite aide à compenser l'écart." },
      { t: "Matériel et responsabilité", d: "Outils, stock, véhicule : une assurance multirisque professionnelle et une responsabilité civile couvrent les dommages matériels et ceux causés à des tiers." },
    ],
    assurance:
      "Dans le bâtiment, la garantie décennale est obligatoire pour les travaux concernés. Elle s'ajoute à la responsabilité civile professionnelle. Vérifie auprès d'un assureur ce qui s'applique à ton métier exact.",
    outils: ["calcul-indemnites-arret-maladie", "prevoyance-independant", "retraite-independant", "matelas-securite"],
    domaines: [{ href: "/prevoyance", label: "Prévoyance" }, { href: "/assurance-pro", label: "Assurance pro" }, { href: "/retraite", label: "Retraite" }],
    faq: [
      { q: "Combien touche un artisan en arrêt maladie ?", r: COMMUN_IJ + " Le calculateur estime l'écart avec tes charges." },
      { q: "La garantie décennale est-elle obligatoire ?", r: "Pour les professionnels du bâtiment qui réalisent des travaux concernés, oui. Pour les autres métiers de l'artisanat, elle ne s'applique pas, mais d'autres assurances sont recommandées." },
    ],
  },
  {
    slug: "photographe-independant",
    photo: { src: "/photos/photographe.jpg", alt: "Une photographe vérifie son appareil entourée de tirages" },
    nom: "Photographe indépendant",
    titre: "Photographe indépendant : matériel, revenus irréguliers et protection",
    meta: "Photographe indépendant : assurer son matériel, gérer des revenus irréguliers, se protéger en cas d'arrêt. Bilan gratuit.",
    intro:
      "Un photographe cumule trois fragilités : un matériel coûteux, des revenus irréguliers et un corps qui travaille. Voici comment regarder ta protection.",
    statut:
      "Beaucoup de photographes exercent en micro-entreprise, avec un chiffre d'affaires saisonnier. D'autres choisissent la société pour déduire leurs frais de matériel.",
    points: [
      { t: "Un matériel à protéger", d: "Boîtiers, objectifs, éclairage : le vol ou la casse peut mettre ton activité à l'arrêt. Une assurance du matériel professionnel se compare au prix du remplacement." },
      { t: "Des revenus saisonniers", d: "Mariages en été, creux en hiver : le TJM et le matelas de sécurité doivent tenir compte des mois faibles." },
      { t: "Arrêt maladie", d: COMMUN_IJ + " Sans prestation, pas de revenu, sauf si tu as une prévoyance." },
      { t: "Droits d'auteur et contrats", d: "Tes photos sont protégées, mais le contrat avec le client doit préciser l'usage autorisé. Une responsabilité civile couvre aussi un litige lié à une prestation." },
    ],
    assurance:
      "Responsabilité civile professionnelle et assurance du matériel sont les deux contrats de base. Pour une prestation d'événement, certains clients ou lieux demandent une attestation.",
    outils: ["tjm-freelance", "matelas-securite", "revenu-net-independant", "devis-facture-gratuit"],
    domaines: [{ href: "/assurance-pro", label: "Assurance pro" }, { href: "/prevoyance", label: "Prévoyance" }, { href: "/banque", label: "Banque pro" }],
    faq: [
      { q: "Faut-il assurer son matériel de photographe ?", r: "Ce n'est pas obligatoire, mais le coût d'un remplacement complet dépasse souvent plusieurs mois de revenus. Compare les garanties vol, casse et dommages." },
      { q: "Quel régime pour un photographe indépendant ?", r: "La micro est simple, mais le réel permet de déduire les frais de matériel. Le comparateur estime ton net dans chaque cas." },
    ],
  },
  {
    slug: "formateur-independant",
    photo: { src: "/photos/formateur.jpg", alt: "Une formatrice anime une session devant un petit groupe" },
    nom: "Formateur indépendant",
    titre: "Formateur indépendant : revenus, TVA et protection sociale",
    meta: "Formateur ou coach indépendant : revenu net, TVA, arrêt maladie, retraite. Bilan gratuit en 3 minutes.",
    intro:
      "Formateur ou coach, tu vends ton temps et ta voix. Si tu t'arrêtes, rien ne rentre. Voici ce qu'il faut examiner pour tenir dans la durée.",
    statut:
      "Les formateurs sont souvent en micro-entreprise ou en société. Certaines formations ouvrent des règles particulières de TVA, à vérifier selon ton organisme et tes clients.",
    points: [
      { t: "Facturer à la journée", d: "Ton TJM doit couvrir préparation, déplacements et temps non facturé, pas seulement les jours devant le groupe." },
      { t: "Arrêt maladie", d: COMMUN_IJ + " Une session annulée n'est pas payée, et les charges continuent." },
      { t: "TVA", d: "Les seuils de franchise en base s'appliquent à ton chiffre d'affaires. Selon la nature de tes formations, des règles spécifiques peuvent jouer : vérifie ton cas." },
      { t: "Retraite", d: "Comme tout indépendant, ta pension dépendra de revenus déclarés qui varient. Un point régulier sur ton estimation évite les mauvaises surprises." },
    ],
    assurance:
      "La responsabilité civile professionnelle couvre un dommage causé à un participant ou à ton client dans le cadre d'une prestation. Les grands donneurs d'ordre en demandent souvent l'attestation.",
    outils: ["tjm-freelance", "seuil-tva-independant", "echeances-independant", "retraite-independant"],
    domaines: [{ href: "/retraite", label: "Retraite" }, { href: "/fiscalite", label: "Fiscalité" }, { href: "/prevoyance", label: "Prévoyance" }],
    faq: [
      { q: "Un formateur indépendant est-il soumis à la TVA ?", r: "Cela dépend de ton chiffre d'affaires et de la nature de ton activité. Le calculateur de seuil de TVA indique la situation générale ; confirme avec un expert-comptable pour les règles propres aux formations." },
      { q: "Comment suivre mes échéances ?", r: "Avenlib propose un calendrier des échéances avec rappel par email : déclaration Urssaf, impôt, CFE." },
    ],
  },
];

export const metierParSlug = (slug: string) => METIERS.find((m) => m.slug === slug);
