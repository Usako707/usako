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
      className="rounded-full border border-[#4c2a8a]/40 px-4 py-2 text-sm font-semibold text-[#4c2a8a] transition hover:border-[#4c2a8a] hover:bg-[#faf7ff]"
    >
      Modifier mon choix sur les cookies
    </button>
  );
}
