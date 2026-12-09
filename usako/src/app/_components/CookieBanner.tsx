"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
  estPageAdmin,
} from "@/lib/site";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage n'existe pas cote serveur : on lit le choix apres l'hydratation
    setVisible(!localStorage.getItem(COOKIE_CONSENT_KEY));
  }, []);

  function handleConsent(accepted: boolean) {
    localStorage.setItem(COOKIE_CONSENT_KEY, accepted ? "accepted" : "refused");
    setVisible(false);
    // Previent Google Analytics, qui ne se charge qu'apres un "Accepter".
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  }

  // Jamais de bandeau dans l'administration : elle ne charge pas Google
  // Analytics, il n'y a donc rien a accepter ou refuser.
  if (!visible || estPageAdmin(pathname)) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#1d0f40]/95 px-4 py-4 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-300/85">
          Ce site peut utiliser Google Analytics, avec votre accord, pour mesurer sa fréquentation.{" "}
          <Link
            href="/confidentialite"
            className="text-[#c4b5fd] underline underline-offset-2 transition hover:text-[#ddd6fe]"
          >
            En savoir plus
          </Link>
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleConsent(false)}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => handleConsent(true)}
            className="rounded-full bg-[#c4b5fd] px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-[#c4b5fd40] transition hover:bg-[#ddd6fe]"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
