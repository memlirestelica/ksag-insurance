import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { easeOut } from "../motion";
import { SwissSealMark } from "./Watermark";

export function ArriveMoment() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    setVisible(true);
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1680);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="arrive-moment"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: easeOut } }}
        >
          <motion.div
            className="arrive-veil"
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{ duration: 1.55, ease: easeOut, times: [0, 0.62, 1] }}
          />
          <motion.div
            className="arrive-seal"
            initial={{ opacity: 0, scale: 1.35, rotate: -18 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [1.35, 0.92, 1.04, 1.12],
              rotate: [-18, -8, -12, -6],
            }}
            transition={{ duration: 1.45, ease: easeOut, times: [0, 0.28, 0.62, 1] }}
          >
            <SwissSealMark className="arrive-seal-mark" idPrefix="arrive-stamp" />
            <span className="arrive-ink" />
          </motion.div>
          <motion.p
            className="arrive-whisper"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -6] }}
            transition={{ duration: 1.35, ease: easeOut, times: [0, 0.3, 0.7, 1], delay: 0.12 }}
          >
            Helvetia
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
