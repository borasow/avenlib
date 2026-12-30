"use client";
import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, CheckSquare, Eye, EyeOff, Check } from "lucide-react";
import type { User } from "@supabase/supabase-js";

const QUESTIONS = [
  {
    id: "statut",
    titre: "Quel est ton statut juridique ?",
    type: "single",
    options: [
      "Micro-entrepreneur / Auto-entrepreneur",
      "EURL / EI au réel",
      "SASU / SAS",
      "SARL / EURL (gérant majoritaire)",
      "Salarié porté (portage salarial)",
      "Je ne sais pas encore",
    ],
  },
  {
    id: "secteur",
    titre: "Dans quel secteur exerces-tu ?",
    type: "single",
    options: [
      "Tech / Numérique",
      "Conseil / Management",
      "Santé / Paramédical",
      "BTP / Artisanat",
      "Commerce / Vente",
      "Créatif / Communication",
      "Juridique / Finance",
      "Autre",
    ],
  },
  {
    id: "anciennete",
    titre: "Depuis combien de temps es-tu indépendant(e) ?",
    type: "single",
    options: [
      "Moins d'1 an",
      "1 à 3 ans",
      "3 à 7 ans",
      "Plus de 7 ans",
    ],
  },
  {
    id: "revenus",
    titre: "Quels sont tes revenus annuels nets ?",
    type: "single",
    options: [
      "Moins de 25 000 €",
      "25 000 – 45 000 €",
      "45 000 – 75 000 €",
      "75 000 – 120 000 €",
      "Plus de 120 000 €",
    ],
  },
  {
    id: "regime_fiscal",
    titre: "Quel est ton régime fiscal ?",
    type: "single",
    options: [
      "Micro-BIC (vente de marchandises)",
      "Micro-BNC (prestations de services)",
      "Régime réel simplifié",
      "Régime réel normal",
      "Je ne sais pas",
    ],
  },
  {
    id: "situation_familiale",
    titre: "Quelle est ta situation familiale ?",
    type: "single",
    options: [
      "Célibataire, sans enfant",
      "Célibataire, avec enfant(s)",
      "Marié(e) / Pacsé(e), sans enfant",
      "Marié(e) / Pacsé(e), avec enfant(s)",
      "Famille monoparentale",
      "En concubinage, sans enfant",
      "En concubinage, avec enfant(s)",
    ],
  },
  {
    id: "age",
    titre: "Quel est ton âge ?",
    type: "single",
    options: [
      "Moins de 30 ans",
      "30 – 40 ans",
      "40 – 50 ans",
      "Plus de 50 ans",
    ],
  },
  {
    id: "existant",
    titre: "Qu'as-tu déjà mis en place ?",
    sousTitre: "Plusieurs réponses possibles",
    type: "multi",
    options: [
      "PER / épargne retraite",
      "Mutuelle santé",
      "Prévoyance arrêt maladie",
      "Assurance vie",
      "Épargne investissement (hors PER)",
      "Compte bancaire pro dédié",
      "RC Pro / Assurance professionnelle",
      "Épargne bancaire",
      "Immobilier locatif",
      "Rien pour l'instant",
    ],
  },
  {
    id: "prevoyance_niveau",
    titre: "Quel est ton niveau de couverture en cas d'arrêt maladie ?",
    type: "single",
    options: [
      "Je suis bien couvert",
      "Je touche la sécu seulement",
      "Je ne touche rien",
      "Je ne sais pas",
    ],
  },
  {
    id: "objectifs",
    titre: "Mes objectifs",
    sousTitre: "Plusieurs réponses possibles",
    type: "multi",
    options: [
      "Préparer ma retraite",
      "Sécuriser mes revenus",
      "Réduire mes impôts",
      "Acheter ma résidence principale",
      "Obtenir un crédit immobilier",
      "Ouvrir un compte pro adapté",
      "Souscrire une assurance pro",
      "Faire fructifier mon épargne",
      "Protéger ma famille",
    ],
  },
  {
    id: "logement",
    titre: "Quelle est ta situation par rapport au logement ?",
    type: "single",
    options: [
      "Locataire",
      "Propriétaire sans emprunt",
      "Propriétaire avec emprunt en cours",
      "Hébergé gratuitement",
    ],
  },
  {
    id: "banque_pro",
    titre: "As-tu un compte bancaire professionnel dédié ?",
    type: "single",
    options: [
      "Oui, compte pro dédié",
      "Non, j'utilise mon compte personnel",
      "Je suis en train d'en chercher un",
    ],
  },
  {
    id: "rc_pro",
    titre: "As-tu une assurance RC Pro ?",
    type: "single",
    options: [
      "Oui, je suis couvert",
      "Non, je n'en ai pas",
      "Je ne sais pas si j'en ai besoin",
    ],
  },
];

const RESSENTI_Q = {
  id: "ressenti",
  titre: "Comment tu te sens par rapport à ta situation financière ?",
  type: "single",
  options: [
    "Serein, j'ai tout en place",
    "Quelques lacunes mais pas urgent",
    "Inquiet, je ne sais pas par où commencer",
    "Très inquiet, j'ai besoin d'aide rapidement",
  ],
};

const PORTAGE_Q = {
  id: "portage_salarial",
  titre: "As-tu envisagé le portage salarial ?",
  type: "single",
  options: [
    "Oui, je connais et ça m'intéresse",
    "J'en ai entendu parler mais je ne sais pas si c'est pour moi",
    "Non, je ne connais pas",
    "Non, je préfère rester indépendant",
  ],
};

function needsLogement(objectifs: string[]): boolean {
  return objectifs.some(
    (o) => o === "Acheter ma résidence principale" || o === "Obtenir un crédit immobilier"
  );
}

function needsPortage(answers: Answers): boolean {
  const statut = answers.statut as string;
  const anciennete = answers.anciennete as string;
  if (statut === "Salarié porté (portage salarial)") return false;
  return statut === "Micro-entrepreneur / Auto-entrepreneur" || anciennete === "Moins d'1 an";
}

type Answers = Record<string, string | string[]>;

export default function DiagnosticClient() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0–12 questions, 13 = signup
  const [answers, setAnswers] = useState<Answers>({});
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [cguAccepted, setCguAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);

  useEffect(() => {
    import("@/lib/supabase/client").then(({ createClient }) => {
      createClient().auth.getSession().then(({ data: { session } }) => {
        if (session?.user) setLoggedInUser(session.user);
      });
    });
  }, []);
  const [error, setError] = useState("");

  const pwRules = {
    length:  password.length >= 8,
    upper:   /[A-Z]/.test(password),
    digit:   /[0-9]/.test(password),
    special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(password),
  };
  const pwValid = Object.values(pwRules).every(Boolean);

  const currentQ = step < 13 ? QUESTIONS[step] : step === 13 ? RESSENTI_Q : PORTAGE_Q;
  const progress = step < 13 ? Math.round((step / 13) * 100) : step < 15 ? 99 : 100;

  function selectSingle(value: string) {
    const nextAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(nextAnswers);
    setTimeout(() => {
      if (step === 14) {
        setStep(15);
      } else if (step === 13) {
        setStep(needsPortage(nextAnswers) ? 14 : 15);
      } else if (step === 12) {
        setStep(13);
      } else if (step < 12) {
        setStep((s) => s + 1);
      }
    }, 200);
  }

  function toggleMulti(value: string) {
    const cur = (answers[currentQ.id] as string[]) || [];
    if (value === "Rien pour l'instant") {
      setAnswers((prev) => ({ ...prev, [currentQ.id]: ["Rien pour l'instant"] }));
      return;
    }
    const without = cur.filter((v) => v !== "Rien pour l'instant");
    if (without.includes(value)) {
      setAnswers((prev) => ({ ...prev, [currentQ.id]: without.filter((v) => v !== value) }));
    } else {
      setAnswers((prev) => ({ ...prev, [currentQ.id]: [...without, value] }));
    }
  }

  function goBack() {
    if (step === 15) setStep(needsPortage(answers) ? 14 : 13);
    else if (step === 14) setStep(13);
    else if (step === 13) setStep(12);
    else if (step === 11) {
      const obj = (answers.objectifs as string[]) || [];
      setStep(needsLogement(obj) ? 10 : 9);
    } else if (step > 0) {
      setStep((s) => s - 1);
    }
  }

  // Soumission pour un utilisateur DÉJÀ connecté (mise à jour du diagnostic)
  async function handleUpdate() {
    if (!loggedInUser) return;
    setLoading(true);
    setError("");
    try {
      const prenomUser =
        loggedInUser.user_metadata?.prenom ||
        loggedInUser.user_metadata?.full_name?.split(" ")[0] ||
        loggedInUser.email?.split("@")[0] ||
        "";
      await fetch("/api/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: loggedInUser.id,
          prenom: prenomUser,
          email: loggedInUser.email,
          newsletter: false,
          answers,
        }),
      });
      localStorage.setItem("avenlib_profile", JSON.stringify({ prenom: prenomUser, answers }));
      router.push("/compte");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Réessaie.");
    } finally {
      setLoading(false);
    }
  }

  // Soumission pour un NOUVEL utilisateur (création de compte)
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!prenom.trim() || !email.trim() || !password.trim()) {
      setError("Merci de renseigner tous les champs obligatoires.");
      return;
    }
    if (!cguAccepted) {
      setError("Merci d'accepter les CGU pour créer ton compte.");
      return;
    }
    if (!pwValid) {
      setError("Le mot de passe ne respecte pas les critères de sécurité.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { prenom: prenom.trim(), nom: nom.trim() } },
      });

      // Email déjà utilisé — Supabase renvoie soit une erreur, soit un user sans identités
      const alreadyRegistered =
        authError?.message === "User already registered" ||
        (authData?.user && (authData.user.identities?.length ?? 0) === 0);

      if (alreadyRegistered) {
        setError("ALREADY_EXISTS");
        return;
      }
      if (authError) throw new Error(authError.message);

      await fetch("/api/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: authData?.user?.id ?? null,
          prenom: prenom.trim(),
          nom: nom.trim(),
          email: email.trim(),
          newsletter,
          answers,
        }),
      });
      localStorage.setItem("avenlib_profile", JSON.stringify({ prenom: prenom.trim(), answers }));
      router.push("/resultats");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Réessaie.");
    } finally {
      setLoading(false);
    }
  }

  if (step === 15) {
    // Vue pour utilisateur DÉJÀ CONNECTÉ
    if (loggedInUser) {
      const prenomUser =
        loggedInUser.user_metadata?.prenom ||
        loggedInUser.user_metadata?.full_name?.split(" ")[0] ||
        loggedInUser.email?.split("@")[0] ||
        "";
      return (
        <div className="min-h-screen" style={{ backgroundColor: "#F1EFE8" }}>
          <ProgressBar progress={100} />
          <div className="max-w-lg mx-auto px-6 py-16">
            <button onClick={goBack} className="flex items-center gap-2 text-sm text-secondary mb-8 transition-colors">
              <ArrowLeft size={16} /> Retour
            </button>
            <div className="bg-white rounded-3xl p-8 md:p-10"
            style={{ boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 16px 40px -20px rgba(31,74,63,0.22)" }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: "#EFF9F5" }}>
                <CheckSquare size={24} style={{ color: "#15805F" }} />
              </div>
              <h2 className="font-titre text-3xl mb-3" style={{ color: "#2C2C2A" }}>
                Bilan mis à jour, {prenomUser} !
              </h2>
              <p className="mb-8" style={{ color: "#6B6B67" }}>
                Tes nouvelles réponses vont remplacer ton bilan précédent dans ton espace personnel.
              </p>
              {error && <p className="text-sm mb-4" style={{ color: "#DC2626" }}>{error}</p>}
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-full text-white font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: "#15805F", boxShadow: "0 12px 28px -12px rgba(21,128,95,0.7)" }}
              >
                {loading ? "Sauvegarde..." : <>Voir mes nouveaux résultats <ArrowRight size={18} /></>}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Vue pour NOUVEL utilisateur (création de compte)
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#F1EFE8" }}>
        <ProgressBar progress={100} />
        <div className="max-w-lg mx-auto px-6 py-16">
          <button onClick={goBack} className="flex items-center gap-2 text-sm text-secondary hover:text-secondary mb-8 transition-colors">
            <ArrowLeft size={16} /> Retour
          </button>
          <div className="bg-white rounded-3xl p-8 md:p-10"
            style={{ boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 16px 40px -20px rgba(31,74,63,0.22)" }}>
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: "#EFF9F5" }}
            >
              <CheckSquare size={24} style={{ color: "#15805F" }} />
            </div>
            <h2 className="font-titre text-3xl mb-3" style={{ color: "#2C2C2A" }}>
              Parfait, tu y es presque !
            </h2>
            <p className="text-secondary mb-8">
              Crée ton compte pour voir ton bilan personnalisé.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C2C2A" }}>
                  Prénom
                </label>
                <input
                  type="text"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  placeholder="Marie"
                  className="w-full border border-[#D3D1C7] rounded-xl bg-white px-4 py-3.5 text-sm focus:outline-none focus:border-[#15805F] focus:ring-2 focus:ring-[#15805F]/20 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium mb-1.5">
                  <span style={{ color: "#2C2C2A" }}>Nom de famille</span>
                  <span style={{ color: "#9B9B97", fontWeight: 400 }}>(facultatif)</span>
                </label>
                <input
                  type="text"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Dupont"
                  className="w-full border border-[#D3D1C7] rounded-xl bg-white px-4 py-3.5 text-sm focus:outline-none focus:border-[#15805F] focus:ring-2 focus:ring-[#15805F]/20 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C2C2A" }}>
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (error === "ALREADY_EXISTS") setError(""); }}
                  placeholder="marie@exemple.fr"
                  className="w-full border border-[#D3D1C7] rounded-xl bg-white px-4 py-3.5 text-sm focus:outline-none focus:border-[#15805F] focus:ring-2 focus:ring-[#15805F]/20 transition-colors"
                  required
                />
              </div>
              <div className="flex flex-col gap-4">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={cguAccepted}
                    onChange={(e) => setCguAccepted(e.target.checked)}
                    className="mt-0.5 shrink-0 accent-[#1D9E75]"
                    required
                  />
                  <span style={{ fontSize: "13px", color: "#6B6B67", lineHeight: "1.5" }}>
                    J&apos;accepte les{" "}
                    <a href="/cgu" target="_blank" rel="noopener noreferrer" style={{ color: "#15805F", textDecoration: "underline" }}>
                      CGU
                    </a>{" "}
                    et la politique de confidentialité d&apos;Avenlib.{" "}
                    <span style={{ color: "#DC2626", fontWeight: 600 }}>*</span>
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={newsletter}
                    onChange={(e) => setNewsletter(e.target.checked)}
                    className="mt-0.5 shrink-0 accent-[#1D9E75]"
                  />
                  <span style={{ fontSize: "13px", color: "#6B6B67", lineHeight: "1.5" }}>
                    J&apos;accepte de recevoir la newsletter Avenlib (conseils financiers, actualités pour indépendants) et les offres de nos partenaires sélectionnés (retraite, prévoyance, mutuelle, banque pro). Désinscription possible à tout moment.
                  </span>
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C2C2A" }}>
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="8 caractères minimum"
                    className="w-full border border-[#D3D1C7] rounded-xl bg-white px-4 py-3.5 pr-11 text-sm focus:outline-none focus:border-[#15805F] focus:ring-2 focus:ring-[#15805F]/20 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-60"
                    style={{ color: "#9B9B97" }}
                    tabIndex={-1}
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {password.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {[
                      { ok: pwRules.length,  label: "8 caractères minimum" },
                      { ok: pwRules.upper,   label: "1 majuscule" },
                      { ok: pwRules.digit,   label: "1 chiffre" },
                      { ok: pwRules.special, label: "1 caractère spécial (!@#$%…)" },
                    ].map(({ ok, label }) => (
                      <li key={label} className="flex items-center gap-2" style={{ fontSize: "12px", color: ok ? "#1D9E75" : "#9B9B97" }}>
                        <Check size={13} style={{ color: ok ? "#1D9E75" : "#D3D1C7", flexShrink: 0 }} />
                        {label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Message d'erreur email existant */}
              {error === "ALREADY_EXISTS" ? (
                <div className="rounded-lg px-4 py-3 text-sm" style={{ backgroundColor: "#FFF1F1", border: "1px solid #FECACA" }}>
                  <p style={{ color: "#DC2626", fontWeight: 600, marginBottom: "4px" }}>
                    Un compte existe déjà avec cet email.
                  </p>
                  <a href="/connexion" className="font-medium underline" style={{ color: "#991B1B" }}>
                    Se connecter →
                  </a>
                </div>
              ) : error ? (
                <p className="text-sm" style={{ color: "#DC2626" }}>{error}</p>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-full text-white font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: "#15805F", boxShadow: "0 12px 28px -12px rgba(21,128,95,0.7)" }}
              >
                {loading ? "Chargement..." : <>Voir mes résultats <ArrowRight size={18} /></>}
              </button>
            </form>
            <p className="text-sm text-center mt-4" style={{ color: "#6B6B67" }}>
              Déjà un compte ?{" "}
              <a href="/connexion" className="font-medium underline hover:opacity-70 transition-opacity" style={{ color: "#2C2C2A" }}>
                Se connecter
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const q = currentQ;
  const currentAnswer = answers[q.id];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F1EFE8" }}>
      <ProgressBar progress={progress} />
      <div className="max-w-xl mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          {step > 0 ? (
            <button
              onClick={goBack}
              className="flex items-center gap-2 text-sm text-secondary hover:text-secondary transition-colors"
            >
              <ArrowLeft size={16} /> Retour
            </button>
          ) : (
            <div />
          )}
          <span className="font-mono-avl rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold" style={{ color: "#5A5A56" }}>
            {step < 13 ? `Question ${step + 1} / 13` : "Question bonus"}
          </span>

        </div>

        <h2 className="font-titre text-3xl md:text-4xl leading-[1.1] mb-2" style={{ color: "#2C2C2A" }}>
          {q.titre}
        </h2>
        {"sousTitre" in q && (q as { sousTitre?: string }).sousTitre ? (
          <p className="text-sm text-secondary mb-6">{(q as { sousTitre: string }).sousTitre}</p>
        ) : (
          <div className="mb-6" />
        )}

        {step === 0 && (
          <p
            className="text-center mb-6"
            style={{ fontSize: "13px", color: "#6B6B67", fontStyle: "italic" }}
          >
            Tes résultats personnalisés seront sauvegardés dans ton espace gratuit. Une création de compte rapide sera demandée à la fin.
          </p>
        )}

        <div className="space-y-3">
          {q.options.map((option) => {
            const isSelected =
              q.type === "single"
                ? currentAnswer === option
                : (currentAnswer as string[] || []).includes(option);

            return (
              <button
                key={option}
                onClick={() =>
                  q.type === "single" ? selectSingle(option) : toggleMulti(option)
                }
                className="group flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-[15px] font-medium transition-all duration-150 hover:-translate-y-0.5"
                style={
                  isSelected
                    ? {
                        backgroundColor: "#E1F5EE",
                        color: "#0E3B32",
                        boxShadow: "inset 0 0 0 2px #15805F",
                      }
                    : {
                        backgroundColor: "#FFFFFF",
                        color: "#2C2C2A",
                        boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 8px 20px -14px rgba(31,74,63,0.25)",
                      }
                }
              >
                <span>{option}</span>
                <span
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
                  style={isSelected ? { backgroundColor: "#15805F", color: "#FFFFFF" } : { boxShadow: "inset 0 0 0 2px #D3D1C7" }}
                  aria-hidden
                >
                  {isSelected && <Check size={14} strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>

        {q.type === "multi" && (
          <button
            onClick={() => {
              if (step === 9) {
                const obj = (currentAnswer as string[]) || [];
                setStep(needsLogement(obj) ? 10 : 11);
              } else if (step < 12) {
                setStep((s) => s + 1);
              } else {
                setStep(13);
              }
            }}
            disabled={!currentAnswer || (currentAnswer as string[]).length === 0}
            className="mt-8 w-full flex items-center justify-center gap-2 py-4 rounded-full text-white font-semibold transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ backgroundColor: "#15805F" }}
          >
            Continuer <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="h-1.5 w-full" style={{ backgroundColor: "#E4E2D9" }}>
      <div
        className="h-1.5 rounded-r-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%`, backgroundColor: "#15805F" }}
      />
    </div>
  );
}
