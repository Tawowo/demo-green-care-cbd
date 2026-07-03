"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/data";

const TITLE = "GREEN CARE";

export default function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Photo plein écran */}
      <Image
        src={IMAGES.hero}
        alt="Plants de chanvre CBD premium en lumière naturelle"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Overlay vert très léger + voile bas pour lisibilité */}
      <div className="absolute inset-0 bg-forest/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest/30 via-transparent to-ink/60" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-36 text-center text-cream">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-block rounded-full border border-cream/30 bg-cream/10 px-4 py-1.5 text-xs font-medium tracking-wide backdrop-blur"
        >
          🌿 Produits naturels · La Flèche (72)
        </motion.span>

        {/* Titre lettre par lettre */}
        <h1 className="mt-6 font-display text-6xl font-semibold leading-none tracking-wide sm:text-7xl md:text-8xl" aria-label={TITLE}>
          {TITLE.split("").map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={{ opacity: 0, y: 28, rotateX: 60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.35 + i * 0.06, duration: 0.5, ease: "easeOut" }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-4 font-display text-2xl italic text-gold sm:text-3xl"
        >
          Fleurs &amp; Résines CBD — Qualité Premium
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-cream/90 sm:text-lg"
        >
          Découvrez le bien-être naturel du CBD, cultivé et sélectionné avec soin.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 1.5 } } }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          {[
            { href: "/#boutique", label: "Découvrir la boutique", primary: true },
            { href: "/#notre-cbd", label: "En savoir plus sur le CBD", primary: false },
          ].map((cta) => (
            <motion.span key={cta.href} variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
              <Link
                href={cta.href}
                className={
                  cta.primary
                    ? "inline-block rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-cream shadow-leaf transition hover:-translate-y-0.5 hover:bg-forest/90"
                    : "inline-block rounded-full border border-cream/60 px-8 py-3.5 text-sm font-semibold text-cream backdrop-blur transition hover:-translate-y-0.5 hover:bg-cream/10"
                }
              >
                {cta.label}
              </Link>
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-8 text-[11px] tracking-wide text-cream/70"
        >
          Produits à base de CBD légaux, taux THC &lt; 0.3%
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-11 w-7 items-start justify-center rounded-full border border-cream/50 p-1.5"
        >
          <div className="h-2.5 w-1 rounded-full bg-cream/80" />
        </motion.div>
      </motion.div>
    </section>
  );
}
