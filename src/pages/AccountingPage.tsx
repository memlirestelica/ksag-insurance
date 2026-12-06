import { BusinessProductCard } from "../components/BusinessProductCard";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../i18n/LanguageContext";
import { photos, productPhoto } from "../photos";

export function AccountingPage() {
  const { t } = useLanguage();
  const bySlug = new Map(t.accounting.products.map((product) => [product.slug, product]));
  let index = 0;

  return (
    <>
      <PageHero title={t.accounting.title} lead={t.accounting.lead} image={photos.desk} />
      <section className="section section-after-hero">
        <div className="container">
          {t.accounting.groups.map((group) => (
            <div className="account-group" key={group.title}>
              <Reveal>
                <h2 className="section-title">{group.title}</h2>
                <p className="section-sub">{group.lead}</p>
              </Reveal>
              <div className="biz-product-list">
                {group.slugs.map((slug) => {
                  const product = bySlug.get(slug);
                  if (!product) return null;
                  const current = index;
                  index += 1;
                  return (
                    <BusinessProductCard
                      key={`${group.title}-${slug}`}
                      product={product}
                      image={productPhoto(slug)}
                      index={current}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
