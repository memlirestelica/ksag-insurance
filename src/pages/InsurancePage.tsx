import { BusinessProductCard } from "../components/BusinessProductCard";
import { PageHero } from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";
import { photos, productPhoto } from "../photos";

const slugs = [
  "krankenversicherung",
  "lebensversicherung",
  "vorsorge",
  "fahrzeugversicherung",
  "hausratversicherung",
  "privathaftpflichtversicherung",
];

export function InsurancePage() {
  const { t } = useLanguage();
  const products = slugs
    .map((slug) => t.private.products.find((product) => product.slug === slug))
    .filter((product) => product !== undefined);

  return (
    <>
      <PageHero title={t.insurance.title} lead={t.insurance.lead} image={photos.health} />
      <section className="section section-after-hero">
        <div className="container biz-product-list">
          {products.map((product, index) => (
            <BusinessProductCard
              key={product.slug}
              product={product}
              image={productPhoto(product.slug)}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
}
