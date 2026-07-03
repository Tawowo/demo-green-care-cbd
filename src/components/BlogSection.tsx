"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ARTICLES } from "@/lib/data";

export default function BlogSection() {
  return (
    <section id="blog" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Le journal</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-forest md:text-5xl">Blog CBD</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/60">
            Conseils, pédagogie et actualités du CBD — rédigés avec le même soin que notre sélection.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ARTICLES.map((a, i) => (
            <motion.article
              key={a.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-leaf"
            >
              <Link href={`/blog/${a.slug}`} className="relative block h-48 overflow-hidden bg-mint">
                <Image
                  src={a.image}
                  alt={a.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-ink/50">
                  {a.date} · {a.readTime} de lecture
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
                  <Link href={`/blog/${a.slug}`} className="transition-colors hover:text-forest">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{a.excerpt}</p>
                <Link
                  href={`/blog/${a.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest transition group-hover:gap-3"
                >
                  Lire l&apos;article
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
