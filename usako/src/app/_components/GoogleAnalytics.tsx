"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_KEY,
  GA_MEASUREMENT_ID,
  estPageSansMesure,
} from "@/lib/site";

// Supprime les cookies Google Analytics (_ga, _ga_XXXX) du navigateur.
function supprimerCookiesGoogle() {
  const domaine = window.location.hostname;
  const domaines = [domaine, `.${domaine}`, `.${domaine.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach((cookie) => {
    const nom = cookie.split("=")[0].trim();
    if (nom !== "_ga" && !nom.startsWith("_ga_")) return;
    domaines.forEach((d) => {
      document.cookie = `${nom}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    });
    document.cookie = `${nom}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });
}

// Google Analytics 4, charge UNIQUEMENT si le visiteur a clique sur
// "Accepter" dans le bandeau cookies. Tant que le choix n'est pas fait, ou
// s'il a refuse, aucun script Google n'est telecharge et aucun cookie n'est
// depose. L'administration et la page de paiement ne sont jamais mesurees.
export function GoogleAnalytics() {
  const [consentement, setConsentement] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function lire() {
      const accepte = localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
      setConsentement(accepte);
      if (!accepte) supprimerCookiesGoogle();
    }
    lire();
    window.addEventListener(COOKIE_CONSENT_EVENT, lire);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, lire);
  }, []);

  const exclu = estPageSansMesure(pathname);

  // Si Google Analytics a deja ete charge sur une page publique puis qu'on
  // passe a l'administration par navigation interne, le script reste en
  // memoire. Le drapeau officiel de Google l'empeche alors d'envoyer quoi que
  // ce soit, et on l'enleve en revenant sur le site public.
  useEffect(() => {
    (window as unknown as Record<string, boolean>)[
      `ga-disable-${GA_MEASUREMENT_ID}`
    ] = exclu;
  }, [exclu]);

  if (!consentement || exclu) return null;

  return (
    <>
      <Script
        id="ga-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { cookie_expires: 33696000 });`}
      </Script>
    </>
  );
}
