import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { easeOut } from "../motion";

const MAKER = {
  name: "Memli Restelica",
  email: "restelicamemli@gmail.com",
  github: "https://github.com/memlirestelica",
  linkedin: "https://www.linkedin.com/in/memli-restelica-556075159",
  note: "Built with care in Zürich.",
};

export function Footer() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      setFlipped(false);
      return;
    }

    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">KSAG Insurance</div>
            <p className="footer-tagline">{t.footer.tagline}</p>
            <p className="footer-contact">
              {t.common.address}
              {"\n"}
              {t.common.phones.map((item) => (
                <span key={item.number}>
                  {"\n"}
                  <a href={`tel:${item.number.replace(/\s/g, "")}`}>
                    {item.label} {item.number}
                  </a>
                </span>
              ))}
              {"\n"}
              <a href={`mailto:${t.common.email}`}>{t.common.email}</a>
            </p>
          </div>
          <div className="footer-col">
            <h4>{t.footer.privateTitle}</h4>
            {t.private.products.map((product) => (
              <Link key={product.slug} to={`/privatkunden#${product.slug}`}>
                {product.title}
              </Link>
            ))}
          </div>
          <div className="footer-col">
            <h4>{t.footer.legal}</h4>
            <Link to="/versicherungen">{t.insurance.title}</Link>
            <Link to="/buchhaltung">{t.nav.accounting}</Link>
            <Link to="/privatkredit">{t.nav.credit}</Link>
            <Link to="/datenschutz">{t.footer.privacy}</Link>
            <Link to="/impressum">{t.footer.imprint}</Link>
            <Link to="/kontakt">{t.nav.contact}</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <div className="footer-credit-wrap" ref={wrapRef}>
            <button
              type="button"
              className="footer-credit"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
            >
              {t.footer.madeBy}
            </button>
            <AnimatePresence>
              {open ? (
                <motion.div
                  className="footer-maker-card"
                  id={panelId}
                  role="dialog"
                  aria-label={MAKER.name}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14, scale: 0.94 }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10, scale: 0.96 }
                  }
                  transition={{ duration: 0.28, ease: easeOut }}
                >
                  <div className={`footer-maker-flip${flipped ? " is-flipped" : ""}`}>
                    <div className="footer-maker-face footer-maker-face-front">
                      <div className="footer-maker-head">
                        <button
                          type="button"
                          className="footer-maker-avatar"
                          aria-label="Flip card"
                          onClick={() => setFlipped(true)}
                        >
                          MR
                        </button>
                        <div>
                          <strong>{MAKER.name}</strong>
                          <p>Web & product</p>
                        </div>
                      </div>
                      <a className="footer-maker-email" href={`mailto:${MAKER.email}`}>
                        <span>Email</span>
                        {MAKER.email}
                      </a>
                      <div className="footer-maker-links">
                        <a href={MAKER.github} target="_blank" rel="noreferrer">
                          GitHub
                        </a>
                        <a href={MAKER.linkedin} target="_blank" rel="noreferrer">
                          LinkedIn
                        </a>
                      </div>
                    </div>
                    <div className="footer-maker-face footer-maker-face-back">
                      <p className="footer-maker-note">{MAKER.note}</p>
                      <button
                        type="button"
                        className="footer-maker-back"
                        onClick={() => setFlipped(false)}
                      >
                        Back
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </footer>
  );
}
