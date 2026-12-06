import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";

type StatusPageProps = {
  page: "sponsoring" | "jobs";
};

export function StatusPage({ page }: StatusPageProps) {
  const { t } = useLanguage();
  const data = t[page];

  return (
    <>
      <PageHero title={data.title} lead={data.lead} />
      <section className="section section-after-hero">
        <div className="container prose">
          <p>{data.body}</p>
          <Link className="btn btn-primary" to="/kontakt">
            {t.common.contactUs}
          </Link>
        </div>
      </section>
    </>
  );
}
