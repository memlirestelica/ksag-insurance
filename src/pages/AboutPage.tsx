import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { ImageReveal, Reveal, RevealStagger } from "../components/Reveal";
import { useLanguage } from "../i18n/LanguageContext";
import { revealItem } from "../motion";
import { photos } from "../photos";

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero title={t.about.title} lead={t.about.lead} image={photos.about} />
      <section className="section about-section">
        <div className="container about-intro">
          <figure className="about-portrait">
            <img src={`${import.meta.env.BASE_URL}photos/ademi.png`} alt={t.home.portraitAlt} />
            <figcaption>
              <strong>{t.home.portraitName}</strong>
              <span>{t.home.portraitRole}</span>
            </figcaption>
          </figure>
          <Reveal className="prose" delay={0.08}>
            {t.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section about-values">
        <div className="container about-values-layout">
          <ImageReveal className="about-values-visual" src={photos.whyAccent} alt="" />
          <div>
            <Reveal>
              <h2 className="section-title">{t.about.valuesTitle}</h2>
            </Reveal>
            <RevealStagger className="about-values-list">
              {t.about.values.map((item, index) => (
                <motion.article className="about-value" variants={revealItem} key={item.title}>
                  <span className="about-value-index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </motion.article>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container prose about-rest">
          <h2>{t.about.topicsTitle}</h2>
          <p>{t.about.topicsLead}</p>
          <ul className="topic-list">
            {t.about.topics.map((topic) => (
              <li key={topic.to}>
                <Link to={topic.to}>{topic.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section testimonials" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">{t.about.partnersTitle}</h2>
          <RevealStagger className="quotes">
            {t.about.quotes.map((item, index) => (
              <motion.blockquote
                className={`quote${index === 0 ? " featured" : ""}`}
                key={item.quote}
                variants={revealItem}
              >
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.name}</strong> · {item.role}
                </footer>
              </motion.blockquote>
            ))}
          </RevealStagger>
        </div>
      </section>
    </>
  );
}
