import type { Metadata } from "next";

export const SITE_URL = "https://usako.fr";
export const SITE_NAME = "Usako";
export const SITE_LEGAL_NAME = "Usako Bourdon";
export const SITE_EMAIL = "contact@usako.fr";
export const SITE_LOCALITY = "Sillingy";
export const SITE_POSTAL_CODE = "74330";
export const SITE_REGION = "Haute-Savoie";
export const SITE_COUNTRY = "FR";
// Image de partage (Open Graph, X, JSON-LD) : 1200x630, environ 55 Ko.
export const OG_IMAGE = "/assets/og-usako.jpg";
// Mesure d'audience Google Analytics 4 (propriete "usako.fr", flux web https://usako.fr).
// Chargee uniquement apres consentement : voir GoogleAnalytics.tsx.
export const GA_MEASUREMENT_ID = "G-XTT29C25KT";
export const COOKIE_CONSENT_KEY = "cookies-consent";
export const COOKIE_CONSENT_EVENT = "cookies-consent-change";

// Vrai pour un prefixe et ses sous-pages, sans confondre avec une autre page
// qui commencerait pareil ("/administratif" n'est pas "/admin").
function sousChemin(pathname: string, prefixe: string): boolean {
  return pathname === prefixe || pathname.startsWith(`${prefixe}/`);
}

// Administration, page de connexion comprise : outil interne, jamais de
// bandeau cookies ni de Google Analytics.
export function estPageAdmin(pathname: string): boolean {
  return sousChemin(pathname, "/admin");
}

// Pages internes (administration et paiement) : jamais mesurees par Google
// Analytics.
export function estPageSansMesure(pathname: string): boolean {
  return estPageAdmin(pathname) || sousChemin(pathname, "/paiement");
}
export const SITE_SIRET = "989 210 521 00013";

export const HOME_TITLE =
  "Création de sites web à Annecy et en Haute-Savoie | Usako";
export const HOME_DESCRIPTION =
  "Sites web sur mesure pour artisans et petites entreprises d'Annecy et de Haute-Savoie : un site à votre nom, une fiche Google soignée, de la visibilité locale.";

// Lien vers les avis Google de la fiche Usako.
// Lien public de la fiche Google Business (bouton "Partager").
export const GOOGLE_REVIEWS_URL =
  "https://share.google/hfqqASgO6BDvLCNAa";

export const SERVICE_AREA_VISIBLE =
  "Sillingy, Annecy et alentours (Haute-Savoie), aussi à distance";

function areaServedList() {
  return [
    { "@type": "City", name: "Sillingy" },
    { "@type": "City", name: "Annecy" },
    { "@type": "AdministrativeArea", name: "Haute-Savoie" },
    { "@type": "Country", name: "France" },
  ];
}

function remoteServiceChannel() {
  return {
    "@type": "ServiceChannel",
    name: "Accompagnement à distance",
    serviceUrl: `${SITE_URL}/contact`,
    availableLanguage: ["French"],
  };
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({
  title,
  description,
  path,
}: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  const usesTemplate = !title.includes(SITE_NAME);

  return {
    title: usesTemplate ? title : { absolute: title },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "fr_FR",
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Usako, développement web sur mesure à Annecy et Sillingy",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE}`,
    logo: `${SITE_URL}${OG_IMAGE}`,
    description: HOME_DESCRIPTION,
    identifier: {
      "@type": "PropertyValue",
      name: "SIRET",
      value: SITE_SIRET.replace(/\s/g, ""),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_LOCALITY,
      postalCode: SITE_POSTAL_CODE,
      addressRegion: SITE_REGION,
      addressCountry: SITE_COUNTRY,
    },
    areaServed: areaServedList(),
    availableChannel: remoteServiceChannel(),
    founder: {
      "@type": "Person",
      name: SITE_LEGAL_NAME,
    },
    availableLanguage: ["French"],
    serviceType: [
      "Développement web sur mesure",
      "Application métier",
      "Back-office et espace client",
      "Création de site internet",
    ],
    knowsAbout: [
      "Symfony",
      "PHP",
      "Next.js",
      "React",
      "TypeScript",
      "SEO technique",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "French",
      url: `${SITE_URL}/contact`,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "fr-FR",
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  city,
}: {
  name: string;
  description: string;
  path: string;
  city: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: [
      { "@type": "City", name: city },
      ...areaServedList().filter(
        (place) => place["@type"] !== "City" || place.name !== city,
      ),
    ],
    availableChannel: remoteServiceChannel(),
    serviceType: "Création de site internet",
  };
}
