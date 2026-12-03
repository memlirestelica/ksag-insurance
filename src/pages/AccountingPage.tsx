import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";

export function AccountingPage() {
  const { t } = useLanguage();
  const bySlug = new Map(t.accounting.products.map((product) => [product.slug, product]));

  return (
    <>
      <PageHero title={t.accounting.title} lead={t.accounting.lead} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {t.accounting.groups.map((group) => (
            <div className="account-group" key={group.title}>
              <h2 className="section-title">{group.title}</h2>
              <p className="section-sub">{group.lead}</p>
              <div className="product-grid">
                {group.slugs.map((slug, index) => {
                  const product = bySlug.get(slug);
                  if (!product) return null;
                  return (
                    <Link
                      className="product-card"
                      key={`${group.title}-${slug}`}
                      to={`/buchhaltung/${slug}`}
                    >
                      <span>0{index + 1}</span>
                      <h2>{product.title}</h2>
                      <p>{product.short}</p>
                      <em>{t.common.more}</em>
                    </Link>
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
