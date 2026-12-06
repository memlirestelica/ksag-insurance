import { motion } from "framer-motion";
import { CountUp } from "./CountUp";
import { useLanguage } from "../i18n/LanguageContext";
import { revealItem, revealViewport, stagger } from "../motion";

export function TrustBar() {
  const { t } = useLanguage();

  return (
    <section className="trust-bar" aria-label={t.trust.label}>
      <div className="container">
        <div className="trust-inner">
          <p className="trust-label">{t.trust.label}</p>
          <motion.ul
            className="trust-stats"
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            variants={stagger}
          >
            {t.trust.stats.map((stat) => (
              <motion.li key={stat.label} variants={revealItem}>
                <strong>
                  <CountUp value={stat.value} />
                </strong>
                <span>{stat.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <ul className="trust-list">
          {t.trust.items.map((item, index) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
