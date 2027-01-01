"use client";
import { useState } from "react";
import { Share2 } from "lucide-react";

type Props = { score: number; urgent: number; optimiser: number; ok: number; priorite?: string };

/** Crée l'image « Mon score » (chiffres anonymes) et l'envoie via le partage du téléphone, ou la télécharge. */
export default function PartagerScore({ score, urgent, optimiser, ok, priorite }: Props) {
  const [etat, setEtat] = useState<"repos" | "chargement" | "erreur">("repos");

  async function partager() {
    setEtat("chargement");
    try {
      const qs = new URLSearchParams({ s: String(score), u: String(urgent), o: String(optimiser), k: String(ok), p: priorite ?? "" });
      const rep = await fetch(`/api/score-image?${qs}`);
      if (!rep.ok) throw new Error("image");
      const blob = await rep.blob();
      const fichier = new File([blob], "mon-score-avenlib.png", { type: "image/png" });
      const texte = `Mon score de protection d'indépendant : ${score}/100. Et toi ? Bilan gratuit sur avenlib.fr`;
      if (navigator.canShare?.({ files: [fichier] })) {
        await navigator.share({ files: [fichier], text: texte });
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "mon-score-avenlib.png";
        a.click();
        URL.revokeObjectURL(a.href);
      }
      setEtat("repos");
    } catch (e) {
      // Fermer la fenêtre de partage n'est pas une erreur
      setEtat(e instanceof DOMException && e.name === "AbortError" ? "repos" : "erreur");
    }
  }

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={partager}
        disabled={etat === "chargement"}
        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        style={{ backgroundColor: "#4CC9A0", color: "#0E3B32" }}
      >
        <Share2 size={16} />
        {etat === "chargement" ? "Création de l'image…" : "Partager mon score"}
      </button>
      {etat === "erreur" && <p className="mt-2 text-xs" style={{ color: "#F2A29F" }}>L&apos;image n&apos;a pas pu être créée. Réessaie dans un instant.</p>}
    </div>
  );
}
