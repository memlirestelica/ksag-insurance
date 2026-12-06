export type Lang = "de" | "fr" | "it" | "en";

export type NavKey =
  | "home"
  | "about"
  | "healthCompare"
  | "private"
  | "business"
  | "accounting"
  | "credit"
  | "tax"
  | "recommend"
  | "sponsoring"
  | "jobs"
  | "contact";

export type ProductSection = {
  title: string;
  body?: string;
  bullets?: string[];
  note?: string;
};

export type Product = {
  slug: string;
  title: string;
  short: string;
  lead: string;
  sections: ProductSection[];
  linkTo?: string;
  linkLabel?: string;
};

export type ProductGroup = {
  title: string;
  lead: string;
  slugs: string[];
};

export type Dictionary = {
  brand: string;
  nav: Record<NavKey, string> & { cta: string; more: string };
  common: {
    more: string;
    contactUs: string;
    hoursLabel: string;
    hours: string;
    address: string;
    phone: string;
    phones: { label: string; number: string }[];
    email: string;
    send: string;
    success: string;
    required: string;
    back: string;
    mockNote: string;
  };
  home: {
    heroBrand: string;
    heroTitle: string;
    heroSub: string;
    heroPrimary: string;
    heroSecondary: string;
    welcomeEyebrow: string;
    welcomeTitle: string;
    welcomeBody: string[];
    portraitName: string;
    portraitRole: string;
    portraitAlt: string;
    servicesTitle: string;
    privateCardTitle: string;
    privateCardBody: string;
    businessCardTitle: string;
    businessCardBody: string;
    contactCardTitle: string;
    contactCardBody: string;
    staffTitle: string;
    staffBody: string;
    staffItems: string[];
    visitEyebrow: string;
    visitTitle: string;
    visitLead: string;
    reasonsTitle: string;
    reasons: { title: string; text: string }[];
  };
  about: {
    title: string;
    lead: string;
    body: string[];
    valuesTitle: string;
    values: { title: string; text: string }[];
    topicsTitle: string;
    topicsLead: string;
    topics: { label: string; to: string }[];
    partnersTitle: string;
    quotes: { quote: string; name: string; role: string }[];
  };
  healthCompare: {
    title: string;
    lead: string;
    stepsTitle: string;
    steps: string[];
    formTitle: string;
    zip: string;
    year: string;
    franchise: string;
    accident: string;
    accidentYes: string;
    accidentNo: string;
    currentInsurer: string;
    model: string;
    models: string[];
    submit: string;
    resultTitle: string;
    resultBody: string;
  };
  private: {
    title: string;
    lead: string;
    products: Product[];
  };
  business: {
    title: string;
    lead: string;
    products: Product[];
  };
  accounting: {
    title: string;
    lead: string;
    products: Product[];
    groups: ProductGroup[];
  };
  insurance: {
    title: string;
    lead: string;
  };
  credit: {
    eyebrow: string;
    heroTitle: string;
    title: string;
    lead: string;
    facts: { label: string; value: string }[];
    rateNote: string;
    body: string[];
    requirementsTitle: string;
    requirements: string[];
    offersTitle: string;
    offers: string[];
    formTitle: string;
    formNote: string;
  };
  sponsoring: {
    title: string;
    lead: string;
    body: string;
  };
  jobs: {
    title: string;
    lead: string;
    body: string;
  };
  tax: {
    title: string;
    lead: string;
    body: string[];
    pricingTitle: string;
    pricing: { label: string; price: string }[];
    pricingNote: string;
    exclusion: string;
    stepsTitle: string;
    steps: string[];
  };
  recommend: {
    title: string;
    lead: string;
    reward: string;
    stepsTitle: string;
    steps: string[];
    important: string;
    formTitle: string;
    yourName: string;
    yourEmail: string;
    yourPhone: string;
    friendName: string;
    friendPhone: string;
    friendEmail: string;
    submit: string;
  };
  contact: {
    title: string;
    lead: string;
    formTitle: string;
    name: string;
    email: string;
    phone: string;
    topic: string;
    topics: string[];
    message: string;
    infoTitle: string;
    mapTitle: string;
    mapOpen: string;
    mapNote: string;
  };
  footer: {
    tagline: string;
    privateTitle: string;
    legal: string;
    privacy: string;
    terms: string;
    imprint: string;
    rights: string;
    madeBy: string;
  };
  privacy: {
    title: string;
    lead: string;
    updated: string;
    disclaimer: string;
    sections: { title: string; body?: string; bullets?: string[] }[];
  };
  imprint: {
    title: string;
    lead: string;
    sections: { title: string; body?: string; bullets?: string[] }[];
  };
  cookies: {
    title: string;
    body: string;
    accept: string;
    essential: string;
    link: string;
  };
  whatsappLabel: string;
  trust: {
    label: string;
    stats: { value: string; label: string }[];
    items: string[];
  };
};
