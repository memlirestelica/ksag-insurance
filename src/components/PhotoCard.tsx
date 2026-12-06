import { Link } from "react-router-dom";
import { RevealItem } from "./Reveal";

type PhotoCardProps = {
  to: string;
  image: string;
  title: string;
  text: string;
  index?: number;
  action?: string;
};

export function PhotoCard({ to, image, title, text, index, action }: PhotoCardProps) {
  return (
    <RevealItem className="photo-card-wrap">
      <Link className="service-item" to={to}>
        <div className="service-visual" aria-hidden="true">
          <img src={image} alt="" />
        </div>
        <div className="service-copy">
          {index !== undefined ? (
            <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
          ) : null}
          <h3>{title}</h3>
          <p>{text}</p>
          {action ? <span className="service-more">{action}</span> : null}
        </div>
      </Link>
    </RevealItem>
  );
}
