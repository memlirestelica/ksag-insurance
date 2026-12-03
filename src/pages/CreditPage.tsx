import { useState, type FormEvent } from "react";
import { ContactAside } from "../components/ContactAside";
import { PageHero } from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";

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
      <PageHero title={t.credit.title} lead={t.credit.lead} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container prose">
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
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>{t.credit.requirementsTitle}</h2>
          <ul>
            {t.credit.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>{t.credit.offersTitle}</h2>
          <ul>
            {t.credit.offers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section contact" style={{ paddingTop: 0 }}>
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
