import { type Variants } from "motion/react";
export const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

export const item: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const iconWrap: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  show: {
    opacity: [0, 1, 1],
    scale: [0.7, 1.18, 0.96, 1],
    rotate: [0, -10, 6, -3, 0],
    y: [8, -6, 3, -1, 0],
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.05,
    },
  },
};

export const ringPulse: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: [0, 0.6, 0],
    scale: [0.9, 1.35, 1.55],
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.35,
    },
  },
};
