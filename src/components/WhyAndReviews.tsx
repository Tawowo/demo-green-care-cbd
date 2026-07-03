"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES, REVIEWS, SHOP } from "@/lib/data";
import { Stars } from "./Brand";

const REASONS = [
  {
    title: "Sélection rigoureuse",
    text: "Chaque produit est testé en laboratoire indépendant et livré avec son certificat d'analyse.",
    icon: <path d="M9 3h6v4a5 5 0 0 1-1 3l3.5 7a3 3 0 0 1-2.7 4.3H9.2A3 3 0 0 1 6.5 17L10 10a5 5 0 0 1-1-3V3Zm0 0h6M8.5 14h7" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Conseil personnalisé",
    text: "En boutique, Olivia prend le temps de comprendre vos besoins et de vous guider vers le bon produit.",
    icon: <path d="M8 10h8M8 14h5M12 3a8 8 0 0 1 8 8c0 4.4-3.6 8-8 8-1.2 0-2.3-.3-3.3-.7L4 20l1.7-4.7A8 8 0 0 1 12 3Z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: `${SHOP.reviewCount} avis clients`,
    text: `Une note de ${SHOP.rating}/5 sur Google, construite avis après avis, client après client.`,
    icon: <path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.1L12 17l-5.6 3 1.2-6.1L3 9.6l6.3-.8L12 3Z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Produits légaux certifiés",
    text: "100% de nos références respectent le seuil légal de THC < 0.3% en vigueur en France.",
    icon: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 8.5l2.2 2.2 3.8-4.2" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-cream md:py-28">
      <Image
        src={IMAGES.nature}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover opacity-15"
      />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Notre engagement</p>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Pourquoi nous choisir&nbsp;?</h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-cream/15 bg-cream/5 p-6 backdrop-blur transition hover:bg-cream/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  {r.icon}
                </svg>
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="bg-mint py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Ils nous font confiance</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-forest md:text-5xl">Avis clients</h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-ink/70 shadow-card">
            <Stars rating={SHOP.rating} /> {SHOP.rating}/5 — {SHOP.reviewCount} avis Google
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
              className="relative rounded-2xl border border-forest/10 bg-white p-6 pt-10 shadow-card"
            >
              <span aria-hidden="true" className="absolute left-5 top-2 font-display text-6xl leading-none text-gold">
                “
              </span>
              <Stars rating={5} />
              <blockquote className="mt-3 text-sm leading-relaxed text-ink/75">{r.text}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-forest">
                {r.name} <span className="font-normal text-ink/50">· {r.city}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
