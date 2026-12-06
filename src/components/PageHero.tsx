import { motion } from "framer-motion";
import { easeOut } from "../motion";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  image?: string;
  imagePosition?: string;
};

const line = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

export function PageHero({ eyebrow, title, lead, image, imagePosition }: PageHeroProps) {
  return (
    <section className={`page-hero${image ? " page-hero-photo" : ""}`}>
      {image ? (
        <div className="page-hero-media" aria-hidden="true">
          <motion.img
            src={image}
            alt=""
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
            initial={{ scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.35, ease: easeOut }}
          />
          <div className="page-hero-overlay" />
        </div>
      ) : null}
      <motion.div
        className="container"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.18 } },
        }}
      >
        {eyebrow ? (
          <motion.p className="eyebrow" variants={line}>
            {eyebrow}
          </motion.p>
        ) : null}
        <motion.h1 className="section-title" variants={line}>
          {title}
        </motion.h1>
        {lead ? (
          <motion.p className="section-sub" variants={line}>
            {lead}
          </motion.p>
        ) : null}
      </motion.div>
    </section>
  );
}
