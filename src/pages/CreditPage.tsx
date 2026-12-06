import { useState, type FormEvent } from "react";
import { ContactAside } from "../components/ContactAside";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../i18n/LanguageContext";
import { photos } from "../photos";

export function CreditPage() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <PageHero
        eyebrow={t.credit.eyebrow}
        title={t.credit.heroTitle}
        lead={t.credit.lead}
        image={photos.house}
        imagePosition="center 58%"
      />
      <section className="section section-after-hero">
        <div className="container">
          <Reveal className="biz-product">
            <article className="biz-product-inner">
              <div className="biz-product-media" aria-hidden="true">
                <img src={photos.credit} alt="" />
              </div>
              <div className="biz-product-copy">
                <span className="biz-product-index">01</span>
                <h3>{t.credit.title}</h3>
                <ul className="credit-facts credit-facts-light">
                  {t.credit.facts.map((fact) => (
                    <li key={fact.label}>
                      <strong>{fact.value}</strong>
                      <span>{fact.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="note">{t.credit.rateNote}</p>
                {t.credit.body.map((paragraph) => (
                  <p className="biz-product-lead" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                <div className="biz-product-block">
                  <h4>{t.credit.requirementsTitle}</h4>
                  <ul>
                    {t.credit.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="biz-product-block">
                  <h4>{t.credit.offersTitle}</h4>
                  <ul>
                    {t.credit.offers.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
      <section className="section contact" id="kredit-anfrage">
        <div className="container contact-layout">
          <form className="contact-form" onSubmit={onSubmit}>
            <h2 className="mini-title">{t.credit.formTitle}</h2>
            <p className="note">{t.credit.formNote}</p>
            <div className="form-row">
              <div className="field">
                <label htmlFor="credit-name">{t.contact.name}</label>
                <input id="credit-name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="credit-email">{t.contact.email}</label>
                <input id="credit-email" name="email" type="email" required autoComplete="email" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="credit-phone">{t.contact.phone}</label>
              <input id="credit-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="credit-message">{t.contact.message}</label>
              <textarea id="credit-message" name="message" required />
            </div>
            {sent ? <p className="form-success">{t.common.success}</p> : null}
            <button className="btn btn-primary" type="submit">
              {t.common.send}
            </button>
          </form>
          <ContactAside />
        </div>
      </section>
    </>
  );
}
