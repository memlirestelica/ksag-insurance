import type { Lang } from "../i18n/types";
import { SITE, absoluteAsset, absoluteUrl, type SeoPath } from "./config";
import { getPageSeo } from "./copy";

const localeMap: Record<Lang, string> = {
  de: "de-CH",
  fr: "fr-CH",
  it: "it-CH",
  en: "en-CH",
};

export function buildOrganizationJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": ["InsuranceAgency", "FinancialService", "LocalBusiness"],
    "@id": `${absoluteUrl("/")}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: absoluteUrl("/"),
    description: SITE.tagline[lang],
    email: SITE.email,
    telephone: SITE.phone,
    image: absoluteAsset(SITE.ogImagePath),
    logo: absoluteUrl("/favicon.svg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      postalCode: SITE.postalCode,
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "14:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Switzerland",
    },
    priceRange: "$$",
    currenciesAccepted: "CHF",
    paymentAccepted: "Cash, Invoice, Bank Transfer",
    knowsLanguage: SITE.languages.map((code) => localeMap[code]),
    contactPoint: SITE.phones.map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
      contactType: "customer service",
      areaServed: "CH",
      availableLanguage: SITE.languages,
    })),
    sameAs: SITE.sameAs,
  };
}

export function buildWebSiteJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}/#website`,
    url: absoluteUrl("/"),
    name: SITE.name,
    description: SITE.tagline[lang],
    publisher: { "@id": `${absoluteUrl("/")}/#organization` },
    inLanguage: SITE.languages.map((code) => localeMap[code]),
  };
}

export function buildWebPageJsonLd(lang: Lang, path: string) {
  const seo = getPageSeo(lang, path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: seo.title,
    description: seo.description,
    isPartOf: { "@id": `${absoluteUrl("/")}/#website` },
    about: { "@id": `${absoluteUrl("/")}/#organization` },
    inLanguage: localeMap[lang],
  };
}

const crumbLabels: Record<Lang, Record<SeoPath, string>> = {
  de: {
    "/": "Home",
    "/uber-uns": "Über uns",
    "/krankenkassenvergleich": "Krankenkassenvergleich",
    "/privatkunden": "Privatkunden",
    "/firmenkunden": "Firmenkunden",
    "/versicherungen": "Versicherungen",
    "/buchhaltung": "Buchhaltung",
    "/privatkredit": "Privatkredit",
    "/steuerberatung": "Steuerberatung",
    "/empfehlen": "Empfehlen",
    "/kontakt": "Kontakt",
    "/sponsoring": "Sponsoring",
    "/jobs": "Jobs",
    "/datenschutz": "Datenschutz",
    "/impressum": "Impressum",
  },
  en: {
    "/": "Home",
    "/uber-uns": "About us",
    "/krankenkassenvergleich": "Health comparison",
    "/privatkunden": "Private clients",
    "/firmenkunden": "Business clients",
    "/versicherungen": "Insurance",
    "/buchhaltung": "Accounting",
    "/privatkredit": "Personal loan",
    "/steuerberatung": "Tax advice",
    "/empfehlen": "Refer",
    "/kontakt": "Contact",
    "/sponsoring": "Sponsoring",
    "/jobs": "Jobs",
    "/datenschutz": "Privacy",
    "/impressum": "Imprint",
  },
  fr: {
    "/": "Accueil",
    "/uber-uns": "À propos",
    "/krankenkassenvergleich": "Comparatif caisse maladie",
    "/privatkunden": "Clients privés",
    "/firmenkunden": "Entreprises",
    "/versicherungen": "Assurances",
    "/buchhaltung": "Comptabilité",
    "/privatkredit": "Crédit privé",
    "/steuerberatung": "Conseil fiscal",
    "/empfehlen": "Recommander",
    "/kontakt": "Contact",
    "/sponsoring": "Sponsoring",
    "/jobs": "Emplois",
    "/datenschutz": "Données",
    "/impressum": "Mentions légales",
  },
  it: {
    "/": "Home",
    "/uber-uns": "Chi siamo",
    "/krankenkassenvergleich": "Confronto cassa malati",
    "/privatkunden": "Clienti privati",
    "/firmenkunden": "Aziende",
    "/versicherungen": "Assicurazioni",
    "/buchhaltung": "Contabilità",
    "/privatkredit": "Credito privato",
    "/steuerberatung": "Consulenza fiscale",
    "/empfehlen": "Consiglia",
    "/kontakt": "Contatto",
    "/sponsoring": "Sponsorizzazioni",
    "/jobs": "Lavoro",
    "/datenschutz": "Privacy",
    "/impressum": "Impressum",
  },
};

export function buildBreadcrumbJsonLd(lang: Lang, path: string) {
  const normalized = (path.replace(/\/+$/, "") || "/") as SeoPath;
  if (normalized === "/") return null;

  const labels = crumbLabels[lang];
  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: labels["/"],
      item: absoluteUrl("/"),
    },
    {
      "@type": "ListItem",
      position: 2,
      name: labels[normalized] ?? getPageSeo(lang, normalized).title,
      item: absoluteUrl(normalized),
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

export function buildPageGraph(lang: Lang, path: string) {
  const graph: Record<string, unknown>[] = [
    buildOrganizationJsonLd(lang),
    buildWebSiteJsonLd(lang),
    buildWebPageJsonLd(lang, path),
  ];
  const crumbs = buildBreadcrumbJsonLd(lang, path);
  if (crumbs) graph.push(crumbs);

  return {
    "@context": "https://schema.org",
    "@graph": graph.map((entry) => {
      const { ["@context"]: _context, ...rest } = entry;
      return rest;
    }),
  };
}
