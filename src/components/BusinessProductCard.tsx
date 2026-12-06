import { Link } from "react-router-dom";
import type { Product } from "../i18n";
import { Reveal } from "./Reveal";

type BusinessProductCardProps = {
  product: Product;
  image: string;
  index: number;
};

export function BusinessProductCard({ product, image, index }: BusinessProductCardProps) {
  return (
    <Reveal className="biz-product" delay={Math.min(index, 6) * 0.04} y={24}>
      <article id={product.slug} className="biz-product-inner">
        <div className="biz-product-media" aria-hidden="true">
          <img src={image} alt="" />
        </div>
        <div className="biz-product-copy">
          <span className="biz-product-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{product.title}</h3>
          <p className="biz-product-lead">{product.lead}</p>
          {product.sections.map((section) => (
            <div className="biz-product-block" key={section.title}>
              <h4>{section.title}</h4>
              {section.body ? <p>{section.body}</p> : null}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.note ? <p className="note">{section.note}</p> : null}
            </div>
          ))}
          {product.linkTo && product.linkLabel ? (
            <div className="biz-product-actions">
              <Link className="btn btn-ghost-dark" to={product.linkTo}>
                {product.linkLabel}
              </Link>
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
