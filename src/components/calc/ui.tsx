"use client";

import Link from "next/link";
import { useBilanFait } from "@/components/BilanLink";
import { ReactNode, useState } from "react";

export const eur = (n: number, d = 0) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }) + " €";

const fieldStyle = { border: "1.5px solid #D3D1C7", backgroundColor: "#FFFFFF", color: "#2C2C2A" };
const FOCUS = " focus:outline-none focus:border-[#15805F] focus:ring-2 focus:ring-[#15805F]/20 transition-colors";

export function useNum(initial: number) {
  const [v, setV] = useState(String(initial));
  return [v, setV, Number(v.replace(",", ".")) || 0] as const;
}

export function Num({ label, hint, value, onChange, suffix }: { label: string; hint?: string; value: string; onChange: (v: string) => void; suffix?: string }) {
  return (
    <label className="block text-sm font-semibold" style={{ color: "#2C2C2A" }}>
      {label}
      <div className="relative mt-2">
        <input inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value.replace(/[^0-9.,]/g, ""))} className={"w-full rounded-xl px-4 py-3.5 text-base pr-12" + FOCUS} style={fieldStyle} />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: "#6B6B67" }}>{suffix}</span>}
      </div>
      {hint && <span className="block mt-1 text-xs font-normal" style={{ color: "#6B6B67" }}>{hint}</span>}
    </label>
  );
}

export function Sel<T extends string>({ label, value, onChange, options, hint }: { label: string; value: T; onChange: (v: T) => void; options: { v: T; l: string }[]; hint?: string }) {
  return (
    <label className="block text-sm font-semibold" style={{ color: "#2C2C2A" }}>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as T)} className={"mt-2 w-full rounded-xl px-4 py-3.5 text-base" + FOCUS} style={fieldStyle}>
        {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
      {hint && <span className="block mt-1 text-xs font-normal" style={{ color: "#6B6B67" }}>{hint}</span>}
    </label>
  );
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 text-sm font-semibold cursor-pointer" style={{ color: "#2C2C2A" }}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-[#1D9E75]" />
      {label}
    </label>
  );
}

export function Layout({ form, result, slug, resume }: { form: ReactNode; result: ReactNode; slug?: string; resume?: string[] }) {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="rounded-3xl p-6 md:p-8 space-y-5" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 2px rgba(31,74,63,0.06), 0 12px 32px -16px rgba(31,74,63,0.18)" }}>{form}</div>
        <div className="rounded-3xl p-6 md:p-8 md:sticky md:top-28" style={{ backgroundColor: "#0E3B32", color: "#FFFFFF" }} aria-live="polite">{result}</div>
      </div>
      {slug && resume && <EmailCapture slug={slug} resume={resume} />}
    </div>
  );
}

export function EmailCapture({ slug, resume }: { slug: string; resume: string[] }) {
  const [email, setEmail] = useState("");
  const [news, setNews] = useState(false);
  const [site, setSite] = useState("");
  const [etat, setEtat] = useState<"idle" | "envoi" | "ok" | "erreur">("idle");
  const [msg, setMsg] = useState("");

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    setEtat("envoi");
    try {
      const r = await fetch("/api/outils/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slug, resume, newsletter: news, website: site }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setMsg(d.error ?? "Une erreur est survenue."); setEtat("erreur"); return; }
      setEtat("ok");
    } catch {
      setMsg("Connexion impossible, réessaie."); setEtat("erreur");
    }
  }

  return (
    <div className="mt-6 rounded-3xl p-6 md:p-8" style={{ backgroundColor: "#DDF1E8" }}>
      {etat === "ok" ? (
        <p className="text-sm font-semibold" style={{ color: "#085041" }}>C&apos;est envoyé. Regarde ta boîte mail (et les courriers indésirables si tu ne vois rien).</p>
      ) : (
        <form onSubmit={envoyer} className="space-y-3">
          <p className="font-titre text-xl" style={{ color: "#0E3B32" }}>Recevoir ce résultat par email</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input type="email" required placeholder="ton@email.fr" value={email} onChange={(e) => setEmail(e.target.value)} className={"flex-1 rounded-xl px-4 py-3.5 text-base" + FOCUS} style={fieldStyle} aria-label="Ton email" />
            <input type="text" tabIndex={-1} autoComplete="off" value={site} onChange={(e) => setSite(e.target.value)} className="hidden" aria-hidden="true" name="website" />
            <button type="submit" disabled={etat === "envoi"} className="rounded-full px-7 py-3.5 text-sm font-bold disabled:opacity-60" style={{ backgroundColor: "#15805F", color: "#FFFFFF" }}>
              {etat === "envoi" ? "Envoi..." : "Envoyer"}
            </button>
          </div>
          <label className="flex items-start gap-3 text-sm cursor-pointer" style={{ color: "#085041" }}>
            <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} className="h-5 w-5 mt-0.5 accent-[#1D9E75]" />
            <span>Je veux aussi recevoir la newsletter Avenlib, une fois par mois (désabonnement en un clic).</span>
          </label>
          <p className="text-xs" style={{ color: "#4B4B47" }}>Ton email sert à t&apos;envoyer ce résultat. Il n&apos;est utilisé pour rien d&apos;autre sans ton accord. <Link href="/mentions-legales" className="underline">En savoir plus</Link></p>
          {etat === "erreur" && <p className="text-sm font-semibold" style={{ color: "#B3261E" }}>{msg}</p>}
        </form>
      )}
    </div>
  );
}

export function Big({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="mb-5">
      <p className="font-mono-avl text-xs font-semibold mb-3" style={{ color: "#9FE1CB" }}>{label}</p>
      <p className="font-titre text-6xl leading-none">{value}</p>
      {sub && <p className="text-sm mt-1" style={{ color: "#E1F5EE" }}>{sub}</p>}
    </div>
  );
}

export function Rows({ rows }: { rows: { l: string; v: string; strong?: boolean; tone?: "good" | "bad" }[] }) {
  return (
    <dl className="space-y-3 text-sm">
      {rows.map((r, i) => (
        <div key={i} className="flex justify-between gap-4" style={r.strong ? { borderTop: "1px solid #3C6A5D", paddingTop: 12 } : undefined}>
          <dt>{r.l}</dt>
          <dd className={r.strong ? "font-titre text-xl" : "font-semibold"} style={{ color: r.tone === "good" ? "#9FE1CB" : r.tone === "bad" ? "#F7A5A4" : undefined }}>{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed mt-4" style={{ color: "#E1F5EE" }}>{children}</p>;
}

export function Cta({ text = "Faire mon bilan complet gratuit", href = "/diagnostic", pitch }: { text?: string; href?: string; pitch?: string }) {
  const fait = useBilanFait();
  const voir = fait && href === "/diagnostic";
  return (
    <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.18)" }}>
      {!voir && (
        <p className="text-sm leading-relaxed mb-3" style={{ color: "#E1F5EE" }}>
          {pitch ?? "Ce résultat n'est qu'une pièce du puzzle."} Le bilan Avenlib passe en revue retraite, prévoyance, impôts et épargne en 3 minutes, gratuit.
        </p>
      )}
      <Link href={voir ? "/resultats" : href} className="block text-center rounded-full px-5 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5" style={{ backgroundColor: "#4CC9A0", color: "#0E3B32" }}>
        {voir ? "Voir mon bilan" : text}
      </Link>
    </div>
  );
}
