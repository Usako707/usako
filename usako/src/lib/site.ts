import type { Metadata } from "next";

export const SITE_URL = "https://usako.fr";
export const SITE_NAME = "Usako";
export const SITE_LEGAL_NAME = "Usako Bourdon";
export const SITE_EMAIL = "contact@usako.fr";
export const SITE_LOCALITY = "Sillingy";
export const SITE_REGION = "Haute-Savoie";
export const SITE_COUNTRY = "FR";
export const SITE_SIRET = "989 210 521 00013";

export const HOME_TITLE =
  "Création de site internet Annecy & Sillingy | Usako";
export const HOME_DESCRIPTION =
  "Créatrice web + IA à Sillingy. Sites Next.js sur mesure pour les entreprises d'Annecy et de Haute-Savoie : vitrine, landing, e-commerce. Prototype en 72 h.";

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
          url: "/assets/img.png",
          width: 1200,
          height: 630,
          alt: "Usako — création de sites web sur mesure à Annecy et Sillingy",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/assets/img.png"],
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
    email: SITE_EMAIL,
    image: `${SITE_URL}/assets/img.png`,
    logo: `${SITE_URL}/assets/img.png`,
    description: HOME_DESCRIPTION,
    identifier: {
      "@type": "PropertyValue",
      name: "SIRET",
      value: SITE_SIRET.replace(/\s/g, ""),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_LOCALITY,
      addressRegion: SITE_REGION,
      addressCountry: SITE_COUNTRY,
    },
    areaServed: [
      { "@type": "City", name: "Annecy" },
      { "@type": "City", name: "Sillingy" },
      { "@type": "AdministrativeArea", name: "Haute-Savoie" },
    ],
    founder: {
      "@type": "Person",
      name: SITE_LEGAL_NAME,
    },
    availableLanguage: ["French"],
    serviceType: [
      "Création de site internet",
      "Site vitrine",
      "Landing page",
      "E-commerce",
    ],
    knowsAbout: ["Next.js", "React", "SEO", "design web"],
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_EMAIL,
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
    areaServed: { "@type": "City", name: city },
    serviceType: "Création de site internet",
  };
}
