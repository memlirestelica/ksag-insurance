/**
 * Decorative Helvetia-style security seal (coin / quality-stamp look).
 * Not the official federal coat of arms — private decorative use only.
 */

import { useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { easeOut } from "../motion";

type SealMarkProps = {
  className?: string;
  idPrefix?: string;
};

export function SwissSealMark({ className, idPrefix = "ksag-seal" }: SealMarkProps) {
  const arcId = `${idPrefix}-arc`;

  return (
    <svg className={className} viewBox="150 150 220 220" aria-hidden="true">
      <g>
        <g fill="none" stroke="currentColor" strokeWidth="1.25">
          <circle cx="260" cy="260" r="108" opacity="0.28" />
          <circle cx="260" cy="260" r="100" opacity="0.55" />
          <circle cx="260" cy="260" r="90" opacity="0.78" />
          <circle cx="260" cy="260" r="82" strokeDasharray="2 5.5" opacity="0.6" />
        </g>

        <defs>
          <path id={arcId} d="M178,260 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text
          fill="currentColor"
          fontSize="11"
          fontFamily="Georgia, 'Times New Roman', serif"
          letterSpacing="3.2"
          opacity="0.8"
        >
          <textPath xlinkHref={`#${arcId}`} href={`#${arcId}`} startOffset="8%">
            HELVETIA · SICHERHEIT · CH · HELVETIA ·
          </textPath>
        </text>

        <g className="swiss-stamp-emblem" transform="translate(260 268)">
          <path
            className="swiss-stamp-shield"
            d="M0-46 36-32v28c0 24-14.5 39.5-36 48.5C-14.5 35.5-36 20-36-4v-28L0-46Z"
            fill="#e30613"
            fillOpacity="0.32"
            stroke="none"
          />
          <g className="swiss-stamp-cross" fill="#fff" fillOpacity="0.5" stroke="none">
            <rect x="-5.5" y="-24" width="11" height="36" rx="0.8" />
            <rect x="-14.5" y="-10.5" width="29" height="11" rx="0.8" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Homepage easter egg: click the seal to stamp it again. */
export function SwissStamp({ idPrefix = "home-stamp" }: { idPrefix?: string }) {
  const reduceMotion = useReducedMotion();
  const controls = useAnimationControls();
  const [inking, setInking] = useState(false);
  const busy = useRef(false);

  const press = async () => {
    if (busy.current) return;
    busy.current = true;
    setInking(true);

    if (!reduceMotion) {
      await controls.start({
        scale: [1, 0.86, 1.08, 1],
        rotate: [-14, -20, -10, -14],
        transition: { duration: 0.58, ease: easeOut, times: [0, 0.28, 0.64, 1] },
      });
    } else {
      await new Promise((resolve) => window.setTimeout(resolve, 280));
    }

    setInking(false);
    busy.current = false;
  };

  return (
    <motion.button
      type="button"
      className={`swiss-stamp${inking ? " is-inking" : ""}`}
      aria-label="Helvetia"
      title="Helvetia"
      initial={{ rotate: -14, scale: 1 }}
      animate={controls}
      whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: -11 }}
      transition={{ duration: 0.35, ease: easeOut }}
      onClick={() => {
        void press();
      }}
    >
      <SwissSealMark className="swiss-stamp-mark" idPrefix={idPrefix} />
      <span className="swiss-stamp-ink" aria-hidden="true" />
    </motion.button>
  );
}

const patternSeal = (
  <g>
    <g fill="none" stroke="currentColor" strokeWidth="1.25">
      <circle cx="260" cy="260" r="108" opacity="0.22" />
      <circle cx="260" cy="260" r="100" opacity="0.5" />
      <circle cx="260" cy="260" r="90" opacity="0.7" />
      <circle cx="260" cy="260" r="82" strokeDasharray="2 5.5" opacity="0.55" />
    </g>

    <defs>
      <path id="ksag-seal-arc" d="M178,260 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
    </defs>
    <text
      fill="currentColor"
      fontSize="11"
      fontFamily="Georgia, 'Times New Roman', serif"
      letterSpacing="3.2"
      opacity="0.72"
    >
      <textPath xlinkHref="#ksag-seal-arc" href="#ksag-seal-arc" startOffset="8%">
        HELVETIA · SICHERHEIT · CH · HELVETIA ·
      </textPath>
    </text>

    <g transform="translate(260 268)">
      <path
        d="M0-46 36-32v28c0 24-14.5 39.5-36 48.5C-14.5 35.5-36 20-36-4v-28L0-46Z"
        fill="#e30613"
        fillOpacity="0.28"
        stroke="none"
      />
      <g fill="#fff" fillOpacity="0.4" stroke="none">
        <rect x="-5.5" y="-24" width="11" height="36" rx="0.8" />
        <rect x="-14.5" y="-10.5" width="29" height="11" rx="0.8" />
      </g>
    </g>
  </g>
);

export function Watermark() {
  return (
    <div className="watermark" aria-hidden="true">
      <svg className="watermark-field">
        <defs>
          <pattern id="ksag-seal" width="520" height="520" patternUnits="userSpaceOnUse">
            {patternSeal}
          </pattern>
          <pattern
            id="ksag-seal-shift"
            width="520"
            height="520"
            patternUnits="userSpaceOnUse"
            x="260"
            y="260"
          >
            {patternSeal}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ksag-seal)" />
        <rect width="100%" height="100%" fill="url(#ksag-seal-shift)" />
      </svg>
    </div>
  );
}
