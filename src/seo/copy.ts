import type { Lang } from "../i18n/types";
import type { SeoPath } from "./config";

export type PageSeo = {
  title: string;
  description: string;
  keywords?: string[];
};

const de: Record<SeoPath, PageSeo> = {
  "/": {
    title: "Versicherungsmakler Dietlikon | KSAG Insurance",
    description:
      "Unabhängige Versicherungsberatung in Dietlikon: Krankenkasse, Privat- und Firmenversicherungen, Vorsorge, Privatkredit und Steuerberatung. Persönlich und klar.",
    keywords: [
      "Versicherungsmakler Dietlikon",
      "Krankenkasse vergleichen",
      "Versicherungsberatung Zürich",
      "KSAG Insurance",
    ],
  },
  "/uber-uns": {
    title: "Über uns | KSAG Insurance Dietlikon",
    description:
      "Lernen Sie KSAG Insurance GmbH kennen: unabhängiger Makler in Dietlikon mit Fokus auf Beratung, Transparenz und langfristige Betreuung.",
    keywords: ["KSAG Insurance", "Über uns", "Versicherungsmakler Dietlikon"],
  },
  "/krankenkassenvergleich": {
    title: "Krankenkassenvergleich Schweiz | KSAG Insurance",
    description:
      "Krankenkasse vergleichen und wechseln: unabhängige Beratung zu Grundversicherung und Zusatzversicherungen — persönlich in Dietlikon.",
    keywords: [
      "Krankenkassenvergleich",
      "Krankenkasse wechseln",
      "KVG Vergleich Schweiz",
    ],
  },
  "/privatkunden": {
    title: "Privatkunden Versicherungen | KSAG Insurance",
    description:
      "Versicherungsschutz für Privatpersonen: Krankenversicherung, Motorfahrzeug, Hausrat, Haftpflicht, Rechtsschutz, Leben, Vorsorge sowie Kredite und Hypotheken.",
    keywords: [
      "Privatversicherung Schweiz",
      "Hausratversicherung",
      "Autoversicherung Dietlikon",
    ],
  },
  "/firmenkunden": {
    title: "Firmenkunden Versicherungen | KSAG Insurance",
    description:
      "Massgeschneiderte Firmenversicherungen: Flotte, Betriebshaftpflicht, Sach und Transport, Krankentaggeld, UVG und berufliche Vorsorge BVG.",
    keywords: [
      "Firmenversicherung Schweiz",
      "Betriebshaftpflicht",
      "BVG Beratung",
    ],
  },
  "/versicherungen": {
    title: "Versicherungen im Überblick | KSAG Insurance",
    description:
      "Überblick über Versicherungsangebote von KSAG Insurance — für Privatpersonen und Unternehmen, unabhängig verglichen und klar erklärt.",
    keywords: ["Versicherungen Schweiz", "Versicherungsmakler"],
  },
  "/buchhaltung": {
    title: "Buchhaltung & Treuhand | KSAG Insurance",
    description:
      "Buchhaltung, Steuerberatung und Unternehmensberatung für Privatpersonen und KMU — praxisnah und aus einer Hand in Dietlikon.",
    keywords: ["Buchhaltung Dietlikon", "Treuhand Zürich", "Steuererklärung"],
  },
  "/privatkredit": {
    title: "Privatkredit Schweiz ab 5.9% | KSAG Insurance",
    description:
      "Unabhängige Kreditberatung: Privatkredit, Autokredit und Baukredit. Beträge von CHF 5'000 bis 250'000, Laufzeit 6–120 Monate.",
    keywords: [
      "Privatkredit Schweiz",
      "Autokredit",
      "Kreditberatung Dietlikon",
    ],
  },
  "/steuerberatung": {
    title: "Steuerberatung Dietlikon | KSAG Insurance",
    description:
      "Steuererklärung ausfüllen lassen: CHF 50 für Privatpersonen und CHF 100 für Unternehmen. Effizient, korrekt und persönlich.",
    keywords: ["Steuerberatung Dietlikon", "Steuererklärung Schweiz"],
  },
  "/empfehlen": {
    title: "Weiterempfehlen & Prämie | KSAG Insurance",
    description:
      "Empfehlen Sie KSAG Insurance weiter und profitieren Sie von unserer Empfehlungsprämie. So einfach funktioniert die Empfehlung.",
    keywords: ["Empfehlungsprämie Versicherung", "KSAG empfehlen"],
  },
  "/kontakt": {
    title: "Kontakt & Beratung | KSAG Insurance Dietlikon",
    description:
      "Kontaktieren Sie KSAG Insurance GmbH in Dietlikon: Industriestrasse 14, Beratungstermine, Telefon und E-Mail für Ihre Anfrage.",
    keywords: ["Kontakt Versicherungsmakler", "Beratung Dietlikon"],
  },
  "/sponsoring": {
    title: "Sponsoring | KSAG Insurance",
    description:
      "Sponsoring-Anfragen an KSAG Insurance GmbH. Wir prüfen Anfragen persönlich und melden uns bei Ihnen.",
  },
  "/jobs": {
    title: "Jobs & Karriere | KSAG Insurance",
    description:
      "Karriere bei KSAG Insurance in Dietlikon. Offene Stellen und Initiativbewerbungen für Beratung und Support.",
  },
  "/datenschutz": {
    title: "Datenschutz | KSAG Insurance",
    description:
      "Datenschutzerklärung der KSAG Insurance GmbH: wie wir Personendaten bearbeiten — gestützt auf das Schweizer Datenschutzgesetz.",
  },
  "/impressum": {
    title: "Impressum | KSAG Insurance GmbH",
    description:
      "Impressum der KSAG Insurance GmbH, Industriestrasse 14, 8305 Dietlikon: rechtliche Angaben und Kontakt.",
  },
};

const en: Record<SeoPath, PageSeo> = {
  "/": {
    title: "Insurance Broker Dietlikon | KSAG Insurance",
    description:
      "Independent insurance advice in Dietlikon: health insurance, private and business cover, pensions, personal loans and tax help — clear and personal.",
    keywords: [
      "insurance broker Dietlikon",
      "health insurance comparison Switzerland",
      "KSAG Insurance",
    ],
  },
  "/uber-uns": {
    title: "About us | KSAG Insurance Dietlikon",
    description:
      "Meet KSAG Insurance GmbH: an independent broker in Dietlikon focused on advice, transparency and long-term support.",
  },
  "/krankenkassenvergleich": {
    title: "Swiss health insurance comparison | KSAG Insurance",
    description:
      "Compare and switch Swiss health insurance with independent advice on basic and supplementary cover — in person in Dietlikon.",
  },
  "/privatkunden": {
    title: "Private insurance | KSAG Insurance",
    description:
      "Cover for private clients: health, motor, household, liability, legal protection, life, pensions, plus loans and mortgages.",
  },
  "/firmenkunden": {
    title: "Business insurance | KSAG Insurance",
    description:
      "Business insurance tailored to your firm: fleet, liability, property and transport, daily sickness benefits, UVG and BVG pensions.",
  },
  "/versicherungen": {
    title: "Insurance overview | KSAG Insurance",
    description:
      "An overview of KSAG Insurance offerings for individuals and companies — independently compared and clearly explained.",
  },
  "/buchhaltung": {
    title: "Accounting & fiduciary services | KSAG Insurance",
    description:
      "Accounting, tax advice and business consulting for private clients and SMEs — practical support from one partner in Dietlikon.",
  },
  "/privatkredit": {
    title: "Personal loan Switzerland from 5.9% | KSAG Insurance",
    description:
      "Independent loan advice: personal, car and building loans. Amounts from CHF 5,000 to 250,000 with terms of 6–120 months.",
  },
  "/steuerberatung": {
    title: "Tax advice Dietlikon | KSAG Insurance",
    description:
      "Have your tax return prepared: CHF 50 for individuals and CHF 100 for companies. Efficient, accurate and personal.",
  },
  "/empfehlen": {
    title: "Refer a friend | KSAG Insurance",
    description:
      "Recommend KSAG Insurance and benefit from our referral reward. See how the referral process works.",
  },
  "/kontakt": {
    title: "Contact & advice | KSAG Insurance Dietlikon",
    description:
      "Contact KSAG Insurance GmbH in Dietlikon: Industriestrasse 14, appointments, phone and email for your enquiry.",
  },
  "/sponsoring": {
    title: "Sponsoring | KSAG Insurance",
    description:
      "Sponsoring requests for KSAG Insurance GmbH. We review enquiries personally and get back to you.",
  },
  "/jobs": {
    title: "Jobs & careers | KSAG Insurance",
    description:
      "Careers at KSAG Insurance in Dietlikon. Open roles and speculative applications for advice and support.",
  },
  "/datenschutz": {
    title: "Privacy policy | KSAG Insurance",
    description:
      "Privacy policy of KSAG Insurance GmbH: how we process personal data under Swiss data protection law.",
  },
  "/impressum": {
    title: "Imprint | KSAG Insurance GmbH",
    description:
      "Legal notice for KSAG Insurance GmbH, Industriestrasse 14, 8305 Dietlikon — company details and contact.",
  },
};

const fr: Record<SeoPath, PageSeo> = {
  "/": {
    title: "Courtier d’assurances Dietlikon | KSAG Insurance",
    description:
      "Conseil indépendant à Dietlikon: caisse maladie, assurances privées et entreprises, prévoyance, crédit privé et impôts — clair et personnel.",
    keywords: [
      "courtier assurances Dietlikon",
      "comparatif caisse maladie",
      "KSAG Insurance",
    ],
  },
  "/uber-uns": {
    title: "À propos | KSAG Insurance Dietlikon",
    description:
      "Découvrez KSAG Insurance GmbH: courtier indépendant à Dietlikon, axé sur le conseil, la transparence et l’accompagnement durable.",
  },
  "/krankenkassenvergleich": {
    title: "Comparatif caisses maladie Suisse | KSAG Insurance",
    description:
      "Comparer et changer de caisse maladie avec un conseil indépendant sur l’assurance de base et les complémentaires — à Dietlikon.",
  },
  "/privatkunden": {
    title: "Assurances privées | KSAG Insurance",
    description:
      "Protection pour les particuliers: maladie, véhicule, ménage, responsabilité civile, protection juridique, vie, prévoyance, crédits et hypothèques.",
  },
  "/firmenkunden": {
    title: "Assurances entreprises | KSAG Insurance",
    description:
      "Assurances entreprises sur mesure: flotte, RC professionnelle, choses et transport, indemnités journalières, LAA et LPP.",
  },
  "/versicherungen": {
    title: "Aperçu des assurances | KSAG Insurance",
    description:
      "Vue d’ensemble des offres KSAG Insurance pour particuliers et entreprises — comparées de façon indépendante et expliquées clairement.",
  },
  "/buchhaltung": {
    title: "Comptabilité & fiduciaire | KSAG Insurance",
    description:
      "Comptabilité, conseils fiscaux et accompagnement d’entreprise pour particuliers et PME — pratique et centralisé à Dietlikon.",
  },
  "/privatkredit": {
    title: "Crédit privé Suisse dès 5.9% | KSAG Insurance",
    description:
      "Conseil crédit indépendant: crédit privé, auto et construction. Montants de CHF 5 000 à 250 000, durée 6–120 mois.",
  },
  "/steuerberatung": {
    title: "Conseil fiscal Dietlikon | KSAG Insurance",
    description:
      "Faire remplir votre déclaration: CHF 50 pour les particuliers et CHF 100 pour les entreprises. Efficace, correct et personnel.",
  },
  "/empfehlen": {
    title: "Recommander & prime | KSAG Insurance",
    description:
      "Recommandez KSAG Insurance et profitez de notre prime de recommandation. Voici comment cela fonctionne.",
  },
  "/kontakt": {
    title: "Contact & conseil | KSAG Insurance Dietlikon",
    description:
      "Contactez KSAG Insurance GmbH à Dietlikon: Industriestrasse 14, rendez-vous, téléphone et e-mail pour votre demande.",
  },
  "/sponsoring": {
    title: "Sponsoring | KSAG Insurance",
    description:
      "Demandes de sponsoring auprès de KSAG Insurance GmbH. Nous examinons les demandes personnellement.",
  },
  "/jobs": {
    title: "Emplois & carrière | KSAG Insurance",
    description:
      "Carrière chez KSAG Insurance à Dietlikon. Postes ouverts et candidatures spontanées.",
  },
  "/datenschutz": {
    title: "Protection des données | KSAG Insurance",
    description:
      "Déclaration de protection des données de KSAG Insurance GmbH selon le droit suisse.",
  },
  "/impressum": {
    title: "Mentions légales | KSAG Insurance GmbH",
    description:
      "Mentions légales de KSAG Insurance GmbH, Industriestrasse 14, 8305 Dietlikon.",
  },
};

const it: Record<SeoPath, PageSeo> = {
  "/": {
    title: "Broker assicurativo Dietlikon | KSAG Insurance",
    description:
      "Consulenza assicurativa indipendente a Dietlikon: cassa malati, privati e aziende, previdenza, credito privato e tasse — chiara e personale.",
    keywords: [
      "broker assicurativo Dietlikon",
      "confronto cassa malati",
      "KSAG Insurance",
    ],
  },
  "/uber-uns": {
    title: "Chi siamo | KSAG Insurance Dietlikon",
    description:
      "Scoprite KSAG Insurance GmbH: broker indipendente a Dietlikon, orientato a consulenza, trasparenza e accompagnamento duraturo.",
  },
  "/krankenkassenvergleich": {
    title: "Confronto casse malati Svizzera | KSAG Insurance",
    description:
      "Confrontate e cambiate cassa malati con consulenza indipendente su base e complementari — di persona a Dietlikon.",
  },
  "/privatkunden": {
    title: "Assicurazioni privati | KSAG Insurance",
    description:
      "Coperture per privati: malattia, veicolo, economia domestica, responsabilità civile, protezione giuridica, vita, previdenza, crediti e ipoteche.",
  },
  "/firmenkunden": {
    title: "Assicurazioni aziende | KSAG Insurance",
    description:
      "Assicurazioni aziendali su misura: flotta, RC professionale, cose e trasporto, indennità giornaliera, LAINF e LPP.",
  },
  "/versicherungen": {
    title: "Panoramica assicurazioni | KSAG Insurance",
    description:
      "Panoramica delle offerte KSAG Insurance per privati e aziende — confrontate in modo indipendente e spiegate con chiarezza.",
  },
  "/buchhaltung": {
    title: "Contabilità & fiduciaria | KSAG Insurance",
    description:
      "Contabilità, consulenza fiscale e supporto aziendale per privati e PMI — pratico e da un unico partner a Dietlikon.",
  },
  "/privatkredit": {
    title: "Credito privato Svizzera dal 5.9% | KSAG Insurance",
    description:
      "Consulenza credito indipendente: credito privato, auto e costruzione. Importi da CHF 5'000 a 250'000, durata 6–120 mesi.",
  },
  "/steuerberatung": {
    title: "Consulenza fiscale Dietlikon | KSAG Insurance",
    description:
      "Compilazione della dichiarazione: CHF 50 per privati e CHF 100 per aziende. Efficiente, corretta e personale.",
  },
  "/empfehlen": {
    title: "Consiglia & premio | KSAG Insurance",
    description:
      "Consigliate KSAG Insurance e beneficiate del nostro premio di raccomandazione. Ecco come funziona.",
  },
  "/kontakt": {
    title: "Contatto & consulenza | KSAG Insurance Dietlikon",
    description:
      "Contattate KSAG Insurance GmbH a Dietlikon: Industriestrasse 14, appuntamenti, telefono e e-mail.",
  },
  "/sponsoring": {
    title: "Sponsorizzazioni | KSAG Insurance",
    description:
      "Richieste di sponsorizzazione a KSAG Insurance GmbH. Esaminiamo le richieste personalmente.",
  },
  "/jobs": {
    title: "Lavoro & carriera | KSAG Insurance",
    description:
      "Carriera presso KSAG Insurance a Dietlikon. Posti aperti e candidature spontanee.",
  },
  "/datenschutz": {
    title: "Protezione dei dati | KSAG Insurance",
    description:
      "Informativa sulla protezione dei dati di KSAG Insurance GmbH secondo il diritto svizzero.",
  },
  "/impressum": {
    title: "Impressum | KSAG Insurance GmbH",
    description:
      "Impressum di KSAG Insurance GmbH, Industriestrasse 14, 8305 Dietlikon.",
  },
};

export const seoCopy: Record<Lang, Record<SeoPath, PageSeo>> = { de, en, fr, it };

export function getPageSeo(lang: Lang, path: string): PageSeo {
  const pages = seoCopy[lang];
  const normalized = path === "" ? "/" : path.replace(/\/+$/, "") || "/";
  if (normalized in pages) return pages[normalized as SeoPath];
  return pages["/"];
}
