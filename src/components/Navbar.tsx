"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BilanLink from "@/components/BilanLink";
import { OUTILS } from "@/lib/outils";
import { createClient } from "@/lib/supabase/client";
import { effacerBilanLocal, restaurerBilan } from "@/lib/bilanLocal";
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Qui sommes-nous ?", href: "/qui-sommes-nous" },
  { label: "Pourquoi Avenlib ?", href: "/#pourquoi" },
  { label: "Comment ça marche ?", href: "/#comment" },
  { label: "Ton métier", href: "/metiers" },
  { label: "Blog", href: "/blog" },
];

const CALCULATEURS = OUTILS.map((o) => ({ label: o.nav, href: `/outils/${o.slug}` as string | null }));

const linkStyle = { color: "#2C2C2A", fontSize: "15px", fontWeight: 600, whiteSpace: "nowrap" as const };

export default function Navbar() {
  const [prenom, setPrenom] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();

    async function loadUser(userId: string, email?: string) {
      restaurerBilan(supabase, userId).catch(() => {});
      const { data } = await supabase
        .from("profiles")
        .select("prenom")
        .eq("user_id", userId)
        .maybeSingle();
      const raw = data?.prenom || email?.split("@")[0] || "Mon compte";
      setPrenom(raw.split(/[.\s]/)[0]);
      setReady(true);
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadUser(session.user.id, session.user.email ?? undefined);
      } else {
        setReady(true);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadUser(session.user.id, session.user.email ?? undefined);
      } else {
        setPrenom(null);
        setReady(true);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    effacerBilanLocal();
    setPrenom(null);
    setDropdownOpen(false);
    setMobileOpen(false);
    window.location.href = "/";
  }

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <nav
      className="w-full sticky top-0 z-50"
      style={{ backgroundColor: "rgba(241,239,232,0.88)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderBottom: "1px solid rgba(44,44,42,0.08)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-3.5 md:py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 mr-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-avenlib-nav.png" alt="Avenlib" style={{ height: "clamp(26px, 2.6vw, 32px)", width: "auto" }} />
        </Link>

        {/* Desktop */}
        <div className="hidden xl:flex items-center gap-4 2xl:gap-5">
          {NAV_LINKS.slice(0, 3).map((l) => (
            <Link key={l.label} href={l.href} className={`transition-opacity hover:opacity-70 ${l.href === "/qui-sommes-nous" ? "hidden" : ""}`} style={linkStyle}>
              {l.label}
            </Link>
          ))}

          <div className="relative group">
            <button type="button" className="flex items-center gap-1.5 transition-opacity hover:opacity-70" style={linkStyle} aria-haspopup="true">
              Calculateur Avenlib
              <ChevronDown size={15} />
            </button>
            <div className="absolute left-0 top-full pt-3 hidden group-hover:block group-focus-within:block">
              <div className="w-80 rounded-xl overflow-hidden" style={{ backgroundColor: "#FFFFFF", border: "0.5px solid #D3D1C7", boxShadow: "0 8px 24px rgba(0,0,0,0.10)" }}>
                {CALCULATEURS.map((c) =>
                  c.href ? (
                    <Link key={c.label} href={c.href} className="block px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors" style={{ color: "#2C2C2A" }}>
                      {c.label}
                    </Link>
                  ) : (
                    <span key={c.label} className="flex items-center justify-between px-4 py-3 text-sm font-medium cursor-default" style={{ color: "#9A9A95" }}>
                      {c.label}
                      <span className="text-xs rounded-full px-2 py-0.5" style={{ backgroundColor: "#F1EFE8", color: "#6B6B67" }}>Bientôt</span>
                    </span>
                  )
                )}
                <Link href="/outils" className="block px-4 py-3 text-sm font-bold" style={{ color: "#15805F", borderTop: "0.5px solid #D3D1C7" }}>Voir tous les calculateurs</Link>
              </div>
            </div>
          </div>

          {NAV_LINKS.slice(3).map((l) => (
            <Link key={l.label} href={l.href} className="transition-opacity hover:opacity-70" style={linkStyle}>
              {l.label}
            </Link>
          ))}

          {ready && (
            prenom ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="flex items-center gap-1.5 transition-opacity hover:opacity-70"
                  style={linkStyle}
                >
                  Bonjour {capitalize(prenom)} &nbsp;
                  <ChevronDown
                    size={15}
                    style={{ transition: "transform 0.2s", transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                  />
                </button>
                {dropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 rounded-xl overflow-hidden"
                    style={{ backgroundColor: "#FFFFFF", border: "0.5px solid #D3D1C7", boxShadow: "0 8px 24px rgba(0,0,0,0.10)" }}
                  >
                    <Link
                      href="/compte"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
                      style={{ color: "#2C2C2A" }}
                    >
                      <LayoutDashboard size={15} style={{ color: "#15805F" }} />
                      Mon espace
                    </Link>
                    <div style={{ borderTop: "0.5px solid #D3D1C7" }}>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
                        style={{ color: "#DC2626" }}
                      >
                        <LogOut size={15} style={{ color: "#DC2626" }} />
                        Se déconnecter
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/connexion" className="transition-opacity hover:opacity-70" style={linkStyle}>
                Se connecter
              </Link>
            )
          )}

          {prenom ? (
            <BilanLink className="font-semibold px-5 py-2.5 rounded-full text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#15805F", fontSize: "15px", whiteSpace: "nowrap" }} label="Faire mon bilan" />
          ) : (
            <Link href="/diagnostic" className="font-semibold px-5 py-2.5 rounded-full text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#15805F", fontSize: "15px", whiteSpace: "nowrap" }}>Faire mon bilan</Link>
          )}
        </div>

        {/* Mobile burger */}
        <button
          className="xl:hidden p-2 rounded-lg"
          style={{ color: "#2C2C2A" }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="xl:hidden px-6 pb-5 pt-4 flex flex-col gap-4 overflow-y-auto overscroll-contain"
          style={{ backgroundColor: "#F1EFE8", borderTop: "1px solid #D9D6CB", maxHeight: "calc(100dvh - 64px)" }}
        >
          {NAV_LINKS.slice(0, 3).map((l) => (
            <Link key={l.label} href={l.href} className="py-1 transition-opacity hover:opacity-70" style={linkStyle} onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}

          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between py-1" style={linkStyle}>
              Calculateur Avenlib
              <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="pl-3 flex flex-col gap-2 mt-2">
              <Link href="/outils" className="text-sm font-semibold py-1" style={{ color: "#15805F" }} onClick={() => setMobileOpen(false)}>
                Voir tous les calculateurs
              </Link>
              {CALCULATEURS.map((c) =>
                c.href ? (
                  <Link key={c.label} href={c.href} className="text-sm font-medium py-1" style={{ color: "#2C2C2A" }} onClick={() => setMobileOpen(false)}>
                    {c.label}
                  </Link>
                ) : (
                  <span key={c.label} className="text-sm font-medium py-1" style={{ color: "#9A9A95" }}>{c.label} (bientôt)</span>
                )
              )}
            </div>
          </details>

          {NAV_LINKS.slice(3).map((l) => (
            <Link key={l.label} href={l.href} className="py-1 transition-opacity hover:opacity-70" style={linkStyle} onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}

          {ready && (
            prenom ? (
              <div style={{ borderTop: "0.5px solid #D3D1C7", paddingTop: "8px" }}>
                <Link
                  href="/compte"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-1.5 text-sm font-medium"
                  style={{ color: "#2C2C2A" }}
                >
                  <LayoutDashboard size={14} style={{ color: "#15805F" }} />
                  Mon espace
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 py-1.5 text-sm font-medium mt-1"
                  style={{ color: "#DC2626" }}
                >
                  <LogOut size={14} style={{ color: "#DC2626" }} />
                  Se déconnecter
                </button>
              </div>
            ) : (
              <Link
                href="/connexion"
                className="py-1 transition-opacity hover:opacity-70"
                style={linkStyle}
                onClick={() => setMobileOpen(false)}
              >
                Se connecter
              </Link>
            )
          )}

          {prenom ? (
            <BilanLink
              label="Faire mon bilan"
              className="font-semibold px-4 py-3 rounded-full text-white text-center transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#15805F", fontSize: "17px" }}
              onClick={() => setMobileOpen(false)}
            />
          ) : (
            <Link
              href="/diagnostic"
              className="font-semibold px-4 py-3 rounded-full text-white text-center transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#15805F", fontSize: "17px" }}
              onClick={() => setMobileOpen(false)}
            >
              Faire mon bilan
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
