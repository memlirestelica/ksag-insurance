import { motion } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { easeOut } from "../motion";
import { LanguageSwitch } from "./LanguageSwitch";

const primaryLinks = [
  { to: "/privatkunden", key: "private" as const },
  { to: "/firmenkunden", key: "business" as const },
  { to: "/buchhaltung", key: "accounting" as const },
  { to: "/privatkredit", key: "credit" as const },
];

const moreLinks = [
  { to: "/uber-uns", key: "about" as const },
  { to: "/krankenkassenvergleich", key: "healthCompare" as const },
  { to: "/steuerberatung", key: "tax" as const },
  { to: "/empfehlen", key: "recommend" as const },
  { to: "/sponsoring", key: "sponsoring" as const },
  { to: "/jobs", key: "jobs" as const },
];

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const moreActive = moreLinks.some((link) => location.pathname.startsWith(link.to));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [moreOpen]);

  const solid = scrolled || !isHome;
  const logoHits = useRef(0);
  const logoTimer = useRef<number>(0);
  const sunsetTimer = useRef<number>(0);

  const onLogoMarkClick = (event: ReactMouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    logoHits.current += 1;
    window.clearTimeout(logoTimer.current);

    if (logoHits.current >= 3) {
      logoHits.current = 0;
      document.documentElement.classList.add("theme-sunset");
      window.clearTimeout(sunsetTimer.current);
      sunsetTimer.current = window.setTimeout(() => {
        document.documentElement.classList.remove("theme-sunset");
      }, 3200);
      return;
    }

    logoTimer.current = window.setTimeout(() => {
      logoHits.current = 0;
    }, 560);
  };

  useEffect(
    () => () => {
      window.clearTimeout(logoTimer.current);
      window.clearTimeout(sunsetTimer.current);
      document.documentElement.classList.remove("theme-sunset");
    },
    [],
  );

  return (
    <header className={`site-header${solid ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link className="logo" to="/">
          <span
            className="logo-mark"
            onClick={onLogoMarkClick}
            title="KS"
            role="presentation"
          >
            <span className="logo-text-ks">KS</span>
            <span />
          </span>
          KSAG
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {primaryLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {t.nav[link.key]}
            </NavLink>
          ))}

          <div className={`nav-more${moreOpen ? " open" : ""}`} ref={moreRef}>
            <button
              type="button"
              className={`nav-more-btn${moreActive ? " active" : ""}`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((value) => !value)}
            >
              {t.nav.more}
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {moreOpen ? (
              <div className="nav-dropdown" role="menu">
                {moreLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} role="menuitem">
                    {t.nav[link.key]}
                  </NavLink>
                ))}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="header-actions">
          <LanguageSwitch />
          <Link className="btn btn-dark" to="/kontakt">
            {t.nav.cta}
          </Link>
          <button
            className={`menu-toggle${open ? " open" : ""}`}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <motion.div
        className={`mobile-nav${open ? " open" : ""}`}
        initial={false}
        animate={open ? "open" : "closed"}
        inert={!open}
        aria-hidden={!open}
        variants={{
          open: {
            height: "auto",
            opacity: 1,
            transition: { duration: 0.48, ease: easeOut, staggerChildren: 0.045, delayChildren: 0.06 },
          },
          closed: {
            height: 0,
            opacity: 0,
            transition: { duration: 0.32, ease: easeOut },
          },
        }}
      >
        <div className="container">
          <motion.div variants={{ closed: { opacity: 0, x: -18 }, open: { opacity: 1, x: 0 } }}>
            <Link className="btn btn-primary mobile-nav-cta" to="/kontakt">
              {t.nav.cta}
            </Link>
          </motion.div>
          {primaryLinks.map((link) => (
            <motion.div
              key={link.to}
              variants={{ closed: { opacity: 0, x: -18 }, open: { opacity: 1, x: 0 } }}
            >
              <NavLink to={link.to}>{t.nav[link.key]}</NavLink>
            </motion.div>
          ))}
          {moreLinks.map((link) => (
            <motion.div
              key={link.to}
              variants={{ closed: { opacity: 0, x: -18 }, open: { opacity: 1, x: 0 } }}
            >
              <NavLink to={link.to}>{t.nav[link.key]}</NavLink>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
