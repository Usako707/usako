"use client";

import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from "@/lib/site";

// Permet de revenir sur son choix : on efface la decision et on recharge la
// page, ce qui supprime Google Analytics de la page et reaffiche le bandeau.
export function CookieSettingsButton() {
  function reinitialiser() {
    localStorage.removeItem(COOKIE_CONSENT_KEY);
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={reinitialiser}
      className="rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:border-white/40 hover:text-white"
    >
      Modifier mon choix sur les cookies
    </button>
  );
}
