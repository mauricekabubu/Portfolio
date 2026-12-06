"use client";

import { motion } from "framer-motion";

interface MKLogoProps {
  reducedMotion: boolean;
}

export default function MKLogo({ reducedMotion }: MKLogoProps) {
  const drawTransition = (delay: number, duration: number) => ({
    duration: reducedMotion ? 0 : duration,
    delay: reducedMotion ? 0 : delay,
    ease: "easeInOut" as const,
  });

  return (
    <motion.svg
      viewBox="0 0 240 140"
      width="240"
      height="140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={reducedMotion ? false : "hidden"}
      animate="visible"
      aria-label="MK monogram"
      role="img"
    >
      <defs>
        <filter id="mk-monogram-glow" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <motion.path
        d="M25 108 V32 L72 79 L119 32 V108"
        stroke="#78B8FF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#mk-monogram-glow)"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: drawTransition(0.8, 1.45),
          },
        }}
      />

      <motion.path
        d="M157 32 V108 M157 72 L205 32 M157 72 L205 108"
        stroke="#78B8FF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#mk-monogram-glow)"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: drawTransition(1.95, 1.2),
          },
        }}
      />

      <motion.circle
        cx="219"
        cy="108"
        r="4"
        fill="#78B8FF"
        initial={reducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={drawTransition(3.15, 0.22)}
      />
    </motion.svg>
  );
}
