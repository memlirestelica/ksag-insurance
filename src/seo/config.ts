import type { Lang } from "../i18n/types";

export const SITE = {
  name: "KSAG Insurance",
  legalName: "KSAG Insurance GmbH",
  tagline: {
    de: "Unabhängiger Schweizer Versicherungsmakler in Dietlikon",
    en: "Independent Swiss insurance broker in Dietlikon",
    fr: "Courtier d’assurances suisse indépendant à Dietlikon",
    it: "Broker assicurativo svizzero indipendente a Dietlikon",
  } satisfies Record<Lang, string>,
  email: "info@ksaggmbh.ch",
  phone: "+41-79-138-53-36",
  phones: ["+41-79-138-53-36", "+41-43-819-19-91", "+41-79-759-73-14"],
  street: "Industriestrasse 14",
  postalCode: "8305",
  locality: "Dietlikon",
  region: "ZH",
  country: "CH",
  geo: { lat: 47.4207, lng: 8.6194 },
  openingHours: ["Mo-Fr 08:00-18:00", "Sa 10:00-14:00"],
  sameAs: [] as string[],
  languages: ["de", "fr", "it", "en"] as const satisfies readonly Lang[],
  defaultLang: "de" as const satisfies Lang,
  ogImagePath: "photos/hero-zurich.jpg",
};

/** Absolute site origin without trailing slash (no path base). */
export function getSiteOrigin(): string {
  const configured = import.meta.env.VITE_SITE_URL as string | undefined;
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      return configured.replace(/\/$/, "");
    }
  }
  if (typeof window !== "undefined") return window.location.origin;
  return "https://memlirestelica.github.io";
}

/** Public site root including Vite base path, no trailing slash. */
export function getSiteRoot(): string {
  const configured = import.meta.env.VITE_SITE_URL as string | undefined;
  if (configured) return configured.replace(/\/$/, "");
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${getSiteOrigin()}${base}`;
}

export function absoluteUrl(path = "/"): string {
  const root = getSiteRoot();
  if (!path || path === "/") return root;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${root}${clean}`;
}

export function absoluteAsset(path: string): string {
  const clean = path.replace(/^\//, "");
  return `${getSiteRoot()}/${clean}`;
}

export const INDEXABLE_PATHS = [
  "/",
  "/uber-uns",
  "/krankenkassenvergleich",
  "/privatkunden",
  "/firmenkunden",
  "/versicherungen",
  "/buchhaltung",
  "/privatkredit",
  "/steuerberatung",
  "/empfehlen",
  "/kontakt",
  "/sponsoring",
  "/jobs",
  "/datenschutz",
  "/impressum",
] as const;

export type SeoPath = (typeof INDEXABLE_PATHS)[number];

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function isSeoPath(pathname: string): pathname is SeoPath {
  return (INDEXABLE_PATHS as readonly string[]).includes(normalizePath(pathname));
}
