export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const revealViewport = { once: true, margin: "0px 0px -8% 0px" } as const;

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
};

export const revealItem = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};
