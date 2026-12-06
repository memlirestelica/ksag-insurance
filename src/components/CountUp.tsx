import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function formatLike(template: string, value: number) {
  const separator = template.match(/[^\d]/)?.[0];
  const digits = Math.max(0, Math.round(value)).toString();
  if (!separator) return digits;
  const parts: string[] = [];
  for (let index = digits.length; index > 0; index -= 3) {
    parts.unshift(digits.slice(Math.max(0, index - 3), index));
  }
  return parts.join(separator);
}

export function CountUp({ value }: { value: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const target = Number(value.replace(/\D/g, ""));
  const [display, setDisplay] = useState(() => formatLike(value, 0));

  useEffect(() => {
    if (!inView || reduced || Number.isNaN(target)) return;

    let frame = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(formatLike(value, target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, target, value]);

  return <span ref={ref}>{reduced || Number.isNaN(target) ? value : display}</span>;
}
