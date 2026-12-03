import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";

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
      <PageHero title={t.insurance.title} lead={t.insurance.lead} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container product-grid">
          {products.map((product, index) => (
            <Link
              className="product-card"
              key={product.slug}
              to={`/privatkunden/${product.slug}`}
            >
              <span>0{index + 1}</span>
              <h2>{product.title}</h2>
              <p>{product.short}</p>
              <em>{t.common.more}</em>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
