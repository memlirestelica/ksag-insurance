import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut, revealItem, revealViewport, stagger } from "../motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
};

export function Reveal({ children, className, delay = 0, y = 32, x = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={revealViewport}
      transition={{ duration: 0.75, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export function RevealStagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      variants={stagger}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={revealItem}>
      {children}
    </motion.div>
  );
}

type ImageRevealProps = {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
};

export function ImageReveal({ src, alt, className, delay = 0 }: ImageRevealProps) {
  const reduced = useReducedMotion();
  const classes = className ? `image-reveal ${className}` : "image-reveal";

  if (reduced) {
    return (
      <div className={classes}>
        <img src={src} alt={alt} />
      </div>
    );
  }

  return (
    <motion.div
      className={classes}
      initial={{ clipPath: "inset(16% 12% 16% 12% round 1.4rem)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.4rem)" }}
      viewport={revealViewport}
      transition={{ duration: 1.05, delay, ease: [0.77, 0, 0.175, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={revealViewport}
        transition={{ duration: 1.25, delay, ease: easeOut }}
      />
    </motion.div>
  );
}
