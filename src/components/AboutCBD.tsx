"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/data";

const BLOCKS = [
  {
    q: "Qu'est-ce que le CBD ?",
    a: "Le CBD (cannabidiol) est un composé naturel extrait du chanvre. Contrairement au THC, il n'a aucun effet psychotrope : il accompagne la détente sans altérer l'esprit.",
    icon: (
      <path d="M12 3c2 3 2 6 0 9-2-3-2-6 0-9Zm0 9c3-2 6-2 9 0-3 2-6 2-9 0Zm0 0c-3-2-6-2-9 0 3 2 6 2 9 0Zm0 0v9" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    q: "Est-ce légal en France ?",
    a: "Oui. La vente et la consommation de CBD sont légales dès lors que le taux de THC est inférieur à 0.3%. Tous nos produits respectent strictement ce cadre.",
    icon: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 9l2.2 2.2L15.5 10" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    q: "Quels effets ?",
    a: "Relaxation, apaisement, sensation de bien-être : le CBD est apprécié en fin de journée ou dans les périodes de tension — sans effet psychotrope ni accoutumance.",
    icon: <path d="M4 15c3-6 13-6 16 0M8 15a4 4 0 0 0 8 0M12 4v3M6 6l1.8 1.8M18 6l-1.8 1.8" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    q: "Comment choisir ?",
    a: "Chaque besoin a sa réponse : infusions et huiles douces pour le stress, variétés relaxantes pour le sommeil, concentrations plus fortes pour les tensions. En boutique, nous vous guidons pas à pas.",
    icon: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.8.6 1.5 1.8 1.5 2.6h4c0-.8.7-2 1.5-2.6A6 6 0 0 0 12 3Z" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

export default function AboutCBD() {
  return (
    <section id="notre-cbd" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Photos botaniques */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative mx-auto h-[420px] w-full max-w-md lg:h-[520px]"
          >
            <div className="absolute left-0 top-0 h-3/4 w-3/4 overflow-hidden rounded-3xl shadow-leaf">
              <Image src={IMAGES.botanique} alt="Plantes de chanvre en lumière naturelle" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 h-1/2 w-2/3 overflow-hidden rounded-3xl border-8 border-cream shadow-card">
              <Image src={IMAGES.fleursSechees} alt="Fleurs séchées, ambiance apothicaire" fill sizes="(max-width: 1024px) 60vw, 28vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-4 left-6 rounded-2xl bg-forest px-5 py-3 text-cream shadow-leaf">
              <p className="font-display text-lg italic">« La nature fait bien les choses. »</p>
            </div>
          </motion.div>

          {/* Blocs éducatifs */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Comprendre</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-forest md:text-5xl">Le CBD, c&apos;est quoi&nbsp;?</h2>
            </motion.div>

            <div className="mt-8 space-y-5">
              {BLOCKS.map((b, i) => (
                <motion.div
                  key={b.q}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-4 rounded-2xl border border-forest/10 bg-white p-5 shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-forest">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      {b.icon}
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">{b.q}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/65">{b.a}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
