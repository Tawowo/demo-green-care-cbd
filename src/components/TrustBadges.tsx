"use client";

import { motion } from "framer-motion";
import { SHOP } from "@/lib/data";

const BADGES = [
  { icon: "🌿", title: "100% naturel", sub: "Sans additifs" },
  { icon: "✅", title: "CBD légal", sub: "THC < 0.3%" },
  { icon: "⭐", title: `${SHOP.rating}/5`, sub: `${SHOP.reviewCount} avis clients` },
];

export default function TrustBadges() {
  return (
    <section className="border-b border-forest/5 bg-cream">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-4 py-12 sm:grid-cols-3 md:px-6">
        {BADGES.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-center gap-4 rounded-2xl border border-forest/10 bg-white px-6 py-5 shadow-card"
          >
            <span className="text-3xl" aria-hidden="true">{b.icon}</span>
            <div>
              <p className="font-display text-xl font-semibold text-forest">{b.title}</p>
              <p className="text-sm text-ink/60">{b.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
