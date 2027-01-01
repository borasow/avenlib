"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { BILAN_EVENT, bilanPresent } from "@/lib/bilanLocal";
import { createClient } from "@/lib/supabase/client";

// Vrai si la personne est connectée ET a un bilan sur cet appareil.
// Sans compte, on propose toujours "Faire mon bilan".
export function useBilanFait() {
  const [local, setLocal] = useState(false);
  const [connecte, setConnecte] = useState(false);
  useEffect(() => {
    const maj = () => setLocal(bilanPresent());
    maj();
    window.addEventListener(BILAN_EVENT, maj);
    window.addEventListener("storage", maj);
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => setConnecte(!!session?.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => setConnecte(!!session?.user));
    return () => {
      window.removeEventListener(BILAN_EVENT, maj);
      window.removeEventListener("storage", maj);
      subscription.unsubscribe();
    };
  }, []);
  return local && connecte;
}

// Lien vers le bilan : "Faire mon bilan" -> /diagnostic, ou "Voir mon bilan" -> /resultats si déjà fait.
export default function BilanLink({
  label,
  icon,
  className,
  style,
  onClick,
}: {
  label: string;
  icon?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}) {
  const fait = useBilanFait();
  return (
    <Link href={fait ? "/resultats" : "/diagnostic"} className={className} style={style} onClick={onClick}>
      {fait ? "Voir mon bilan" : label}
      {icon}
    </Link>
  );
}
