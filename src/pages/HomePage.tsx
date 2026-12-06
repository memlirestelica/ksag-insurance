import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { MAPS_LINK, OfficeMap } from "../components/OfficeMap";
import { PhotoCard } from "../components/PhotoCard";
import { ImageReveal, Reveal, RevealStagger } from "../components/Reveal";
import { TrustBar } from "../components/TrustBar";
import { SwissStamp } from "../components/Watermark";
import { useLanguage } from "../i18n/LanguageContext";
import { easeOut } from "../motion";
import { photos } from "../photos";

const PORTRAIT_IMG = `${import.meta.env.BASE_URL}photos/ademi.png`;

const heroItem = {
  hidden: { opacity: 0, y: "110%" },
  show: { opacity: 1, y: "0%", transition: { duration: 0.85, ease: easeOut } },
};

const heroFade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

export function HomePage() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["-6%", "12%"]);

  return (
    <>
      <section className="hero" id="top" aria-label="Hero" ref={heroRef}>
        <div className="hero-media" aria-hidden="true">
          <motion.img
            src={photos.hero}
            alt=""
            style={{ y: heroY }}
            initial={{ scale: 1.16 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 1.8, ease: easeOut }}
          />
          <div className="hero-overlay" />
        </div>
        <motion.div
          className="container hero-content"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
          }}
        >
          <div className="hero-mask">
            <motion.p className="hero-brand" variants={heroItem}>
              {t.home.heroBrand}
            </motion.p>
          </div>
          <div className="hero-mask">
            <motion.h1 className="hero-headline" variants={heroItem}>
              {t.home.heroTitle}
            </motion.h1>
          </div>
          <motion.p className="hero-sub" variants={heroFade}>
            {t.home.heroSub}
          </motion.p>
          <motion.div className="hero-actions" variants={heroFade}>
            <Link className="btn btn-primary" to="/krankenkassenvergleich">
              {t.home.heroPrimary}
            </Link>
            <Link className="btn btn-ghost" to="/privatkunden">
              {t.home.heroSecondary}
            </Link>
          </motion.div>
        </motion.div>
        <a className="hero-scroll" href="#welcome" aria-label={t.home.welcomeTitle}>
          <span className="hero-scroll-line" />
        </a>
      </section>

      <TrustBar />

      <section className="section welcome" id="welcome">
        <div className="container welcome-layout">
          <figure className="welcome-visual">
            <img src={PORTRAIT_IMG} alt={t.home.portraitAlt} />
            <figcaption className="portrait-caption">
              <strong>{t.home.portraitName}</strong>
              <span>{t.home.portraitRole}</span>
            </figcaption>
            <SwissStamp idPrefix="home-stamp" />
          </figure>
          <Reveal delay={0.08}>
            <p className="eyebrow">{t.home.welcomeEyebrow}</p>
            <h2 className="section-title">{t.home.welcomeTitle}</h2>
            {t.home.welcomeBody.map((paragraph) => (
              <p className="body-copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <Link className="btn btn-dark" to="/uber-uns">
              {t.common.more}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">{t.home.servicesTitle}</h2>
          </Reveal>
          <RevealStagger className="services-grid services-grid-3">
            <PhotoCard
              to="/privatkunden"
              image={photos.privateHome}
              index={0}
              title={t.home.privateCardTitle}
              text={t.home.privateCardBody}
              action={t.common.more}
            />
            <PhotoCard
              to="/firmenkunden"
              image={photos.business}
              index={1}
              title={t.home.businessCardTitle}
              text={t.home.businessCardBody}
              action={t.common.more}
            />
            <PhotoCard
              to="/kontakt"
              image={photos.consulting}
              index={2}
              title={t.home.contactCardTitle}
              text={t.home.contactCardBody}
              action={t.nav.contact}
            />
          </RevealStagger>
        </div>
      </section>

      <section className="section staff-band">
        <div className="container staff-layout">
          <Reveal>
            <p className="eyebrow">{t.credit.eyebrow}</p>
            <h2 className="section-title">{t.credit.heroTitle}</h2>
            <p className="section-sub">{t.credit.lead}</p>
            <ul className="credit-facts">
              {t.credit.facts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" to="/privatkredit">
              {t.nav.credit}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section why">
        <div className="container why-layout">
          <div className="why-visual-stack">
            <ImageReveal className="why-visual-main" src={photos.whyMain} alt="" />
            <ImageReveal className="why-visual-accent" src={photos.whyAccent} alt="" delay={0.12} />
          </div>
          <div>
            <Reveal>
              <h2 className="section-title">{t.home.reasonsTitle}</h2>
            </Reveal>
            <RevealStagger className="why-points">
              {t.home.reasons.map((reason, index) => (
                <motion.article className="why-point" variants={heroFade} key={reason.title}>
                  <span className="why-point-icon">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                </motion.article>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      <section className="section staff-band">
        <div className="container staff-layout">
          <Reveal x={-24} y={20}>
            <h2 className="section-title">{t.home.staffTitle}</h2>
            <p className="section-sub">{t.home.staffBody}</p>
            <ul className="staff-list">
              {t.home.staffItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="btn btn-primary" to="/firmenkunden">
              {t.common.more}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section visit-band" aria-label={t.home.visitTitle}>
        <div className="container visit-layout">
          <OfficeMap className="visit-map" />
          <Reveal className="visit-card" x={36} y={16}>
            <div>
              <p className="eyebrow">{t.home.visitEyebrow}</p>
              <h2 className="visit-title">{t.home.visitTitle}</h2>
              <p className="visit-lead">{t.home.visitLead}</p>
            </div>
            <div>
              <p className="visit-address">{t.common.address}</p>
              <p className="visit-hours">
                <strong>{t.common.hoursLabel}</strong>
                <br />
                {t.common.hours}
              </p>
            </div>
            <div className="visit-actions">
              <a className="btn btn-primary" href={MAPS_LINK} target="_blank" rel="noreferrer">
                {t.contact.mapOpen}
              </a>
              <Link className="btn btn-ghost" to="/kontakt">
                {t.nav.contact}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
