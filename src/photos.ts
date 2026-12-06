const file = (name: string) => `${import.meta.env.BASE_URL}photos/${name}`;

export const photos = {
  hero: file("hero-zurich.jpg"),
  about: file("about-zurich.jpg"),
  privateHome: file("home-private.jpg"),
  business: file("home-business.jpg"),
  health: file("health.jpg"),
  motor: file("motor.jpg"),
  household: file("household.jpg"),
  liability: file("liability.jpg"),
  legal: file("legal.jpg"),
  life: file("life.jpg"),
  pension: file("swiss.jpg"),
  house: file("house.jpg"),
  credit: file("credit-home.jpg"),
  fleet: file("fleet.jpg"),
  transport: file("transport.jpg"),
  workplace: file("workplace.jpg"),
  activity: file("activity.jpg"),
  consulting: file("consulting.jpg"),
  desk: file("desk.jpg"),
  tax: file("tax.jpg"),
  property: file("property.jpg"),
  whyMain: file("swiss.jpg"),
  whyAccent: file("zurich-pin.jpg"),
};

const productPhotos: Record<string, string> = {
  krankenversicherung: photos.health,
  fahrzeugversicherung: photos.motor,
  hausratversicherung: photos.household,
  privathaftpflichtversicherung: photos.liability,
  rechtsschutzversicherung: photos.legal,
  lebensversicherung: photos.life,
  vorsorge: photos.pension,
  "kredite-und-hypotheken": photos.house,
  motorfahrzeugflotte: photos.fleet,
  "betriebshaftpflicht-berufshaftpflicht": photos.business,
  "sach-transportversicherung": photos.transport,
  "kollektive-krankentaggeldversicherung": photos.workplace,
  unfallversicherung: photos.activity,
  "berufliche-vorsorge-bvg": photos.consulting,
  "finanzierungen-kredite": photos.credit,
  allgemein: photos.consulting,
  buchhaltung: photos.desk,
  steuerberatung: photos.tax,
  rechtsberatung: photos.legal,
  unternehmensberatung: photos.business,
  liegenschaften: photos.property,
};

export function productPhoto(slug: string | undefined) {
  if (!slug) return photos.hero;
  return productPhotos[slug] ?? photos.hero;
}
