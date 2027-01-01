import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

/** Bilan du mois écoulé : inscrits, bilans, contacts, clics et demandes partenaires. Envoyé le 1er de chaque mois. */
export async function envoyerSuiviMensuel(maintenant = new Date()) {
  const debut = new Date(Date.UTC(maintenant.getUTCFullYear(), maintenant.getUTCMonth() - 1, 1));
  const fin = new Date(Date.UTC(maintenant.getUTCFullYear(), maintenant.getUTCMonth(), 1));
  const d = debut.toISOString();
  const f = fin.toISOString();
  const mois = debut.toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const compte = async (table: string, filtre?: { colonne: string; valeur: boolean | null; non?: boolean }) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true }).gte("created_at", d).lt("created_at", f);
    if (filtre) q = filtre.non ? q.not(filtre.colonne, "is", filtre.valeur) : q.eq(filtre.colonne, filtre.valeur as boolean);
    const { count } = await q;
    return count ?? 0;
  };
  const total = async (table: string) => {
    const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
    return count ?? 0;
  };

  const [comptes, bilans, consentements, calculs, echeances, messages, clics, demandes] = await Promise.all([
    compte("profiles"),
    compte("profiles", { colonne: "statut", valeur: null, non: true }),
    compte("profiles", { colonne: "newsletter_consent", valeur: true }),
    compte("outil_contacts"),
    compte("echeance_abonnes"),
    compte("contact_messages"),
    compte("clicks"),
    compte("leads"),
  ]);
  const [totalComptes, totalDemandes] = await Promise.all([total("profiles"), total("leads")]);

  const { data: parPartenaire } = await supabase.from("leads").select("partenaire_nom").gte("created_at", d).lt("created_at", f);
  const repartition = new Map<string, number>();
  for (const l of parPartenaire ?? []) repartition.set(l.partenaire_nom, (repartition.get(l.partenaire_nom) ?? 0) + 1);

  const ligne = (l: string, v: number | string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#5A5A56">${l}</td><td style="padding:6px 0;font-weight:bold;text-align:right">${v}</td></tr>`;
  const detail = Array.from(repartition).map(([n, v]) => ligne(`&nbsp;&nbsp;dont ${n}`, v)).join("");

  const html = `<div style="font-family:Arial,sans-serif;color:#2C2C2A;max-width:560px;margin:0 auto;padding:24px;background:#F1EFE8">
<p style="font-size:18px;font-weight:bold;color:#1F4A3F">Avenlib · Suivi de ${mois}</p>
<table style="border-collapse:collapse;width:100%;font-size:15px">
${ligne("Nouveaux comptes", comptes)}
${ligne("Bilans terminés", bilans)}
${ligne("Acceptent les emails", consentements)}
${ligne("Emails laissés via un calculateur", calculs)}
${ligne("Rappels d'échéances activés", echeances)}
${ligne("Messages via le formulaire de contact", messages)}
${ligne("Clics vers un partenaire", clics)}
${ligne("Demandes à être recontacté", demandes)}${detail}
</table>
<p style="margin-top:18px;color:#5A5A56;font-size:14px">Depuis le début : ${totalComptes} comptes, ${totalDemandes} demandes partenaires.</p>
<p style="color:#5A5A56;font-size:13px">Les visites et les sources de trafic sont dans Plausible. Les pages qui apparaissent sur Google sont dans la Search Console.</p>
</div>`;

  if (!process.env.RESEND_API_KEY) return { ok: false, raison: "RESEND_API_KEY manquante" };
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = `Avenlib <${process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev"}>`;
  const { error } = await resend.emails.send({
    from,
    to: process.env.SUIVI_EMAIL ?? "contact@avenlib.fr",
    subject: `Avenlib : suivi de ${mois}`,
    html,
  });
  return { ok: !error, mois };
}
