"use client";

import { motion } from "framer-motion";

/** Feuille de chanvre stylisée, dessinée puis balancée doucement. */
export function LeafLogo({ size = 30 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      initial={{ rotate: -8 }}
      animate={{ rotate: [-4, 4, -4] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="origin-bottom"
    >
      {/* tige */}
      <motion.path
        d="M16 30 V14"
        stroke="#2D5A27"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      {/* folioles */}
      {[
        "M16 16 C10 15 5 11 4 5 C10 6 15 10 16 16 Z",
        "M16 16 C22 15 27 11 28 5 C22 6 17 10 16 16 Z",
        "M16 12 C12 10 10 6 10 2 C14 4 16 7 16 12 Z",
        "M16 12 C20 10 22 6 22 2 C18 4 16 7 16 12 Z",
        "M16 20 C12 20 8 18 6 14 C11 14 15 16 16 20 Z",
        "M16 20 C20 20 24 18 26 14 C21 14 17 16 16 20 Z",
      ].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill={i % 2 ? "#7A9E7E" : "#2D5A27"}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease: "backOut" }}
          style={{ transformOrigin: "16px 16px" }}
        />
      ))}
    </motion.svg>
  );
}

/** Étoiles de notation (vertes, demi-étoile gérée). */
export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.min(Math.max(rating - n + 1, 0), 1); // 0..1
        return (
          <svg key={n} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id={`star-${rating}-${n}`}>
                <stop offset={`${fill * 100}%`} stopColor="#2D5A27" />
                <stop offset={`${fill * 100}%`} stopColor="#D8E2D5" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#star-${rating}-${n})`}
              d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"
            />
          </svg>
        );
      })}
    </span>
  );
}
