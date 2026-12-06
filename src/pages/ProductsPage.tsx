import { BusinessProductCard } from "../components/BusinessProductCard";
import { PageHero } from "../components/PageHero";
import type { Product } from "../i18n";
import { useLanguage } from "../i18n/LanguageContext";
import { photos, productPhoto } from "../photos";

type ProductsPageProps = {
  kind: "private" | "business";
};

export function ProductsPage({ kind }: ProductsPageProps) {
  const { t } = useLanguage();
  const data = kind === "private" ? t.private : t.business;

  return (
    <>
      <PageHero
        title={data.title}
        lead={data.lead}
        image={kind === "private" ? photos.privateHome : photos.business}
      />
      <section className="section section-after-hero">
        <div className="container biz-product-list">
          {data.products.map((product: Product, index) => (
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
