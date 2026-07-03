"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, PRODUCTS, Category, Product } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { Stars } from "./Brand";

const euro = (n: number) => `${n.toFixed(n % 1 ? 2 : 0).replace(".", ",")}\u00A0€`;

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 34, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: "easeOut" }}
      style={{ transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-leaf"
    >
      <div className="relative h-52 overflow-hidden bg-mint">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold text-white ${
              product.badge === "Populaire" ? "bg-gold" : "bg-sage"
            }`}
          >
            {product.badge}
          </span>
        )}
        {product.cbd && (
          <span className="absolute bottom-3 left-3 rounded-full bg-forest/90 px-3 py-1 text-[11px] font-semibold text-cream backdrop-blur">
            {product.cbd}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-ink">{product.name}</h3>
          <p className="whitespace-nowrap font-semibold text-forest">
            {euro(product.price)}
            {product.unit && <span className="text-xs font-normal text-ink/50">{product.unit}</span>}
          </p>
        </div>
        <p className="mt-1 text-sm text-ink/60">{product.desc}</p>
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-xs text-ink/50">{product.rating.toFixed(1)}</span>
        </div>

        <button
          onClick={handleAdd}
          className={`relative mt-4 overflow-hidden rounded-full py-2.5 text-sm font-semibold transition-colors ${
            added ? "bg-sage text-white" : "bg-forest text-cream hover:bg-forest/90"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span
                key="ok"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 24 }}
                className="flex items-center justify-center gap-1.5"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <motion.path
                    d="M4 12.5 10 18.5 20 6"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35 }}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Ajouté
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Ajouter au panier
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.article>
  );
}

/** Toast élégant avec barre de vie, en bas de l'écran. */
export function CartToast() {
  const { toast, clearToast, openCart } = useCart();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-leaf"
          >
            <div className="flex items-center gap-3 p-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                <Image src={toast.image} alt="" fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{toast.name}</p>
                <p className="text-xs text-sage">✓ Ajouté au panier</p>
              </div>
              <button
                onClick={() => {
                  clearToast();
                  openCart();
                }}
                className="rounded-full bg-mint px-3 py-1.5 text-xs font-semibold text-forest transition hover:bg-forest hover:text-cream"
              >
                Voir
              </button>
            </div>
            {/* barre de vie */}
            <motion.div
              className="h-1 bg-gold"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 3, ease: "linear" }}
              onAnimationComplete={clearToast}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Shop() {
  const [filter, setFilter] = useState<Category | "tous">("tous");
  const visible = PRODUCTS.filter((p) => filter === "tous" || p.category === filter);

  return (
    <section id="boutique" className="bg-mint py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Notre sélection</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-forest md:text-5xl">La Boutique</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/60">
            Fleurs, résines, huiles et accessoires — chaque produit est testé en laboratoire et accompagné de son certificat d&apos;analyse.
          </p>
        </motion.div>

        {/* Filtres */}
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrer les produits">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`relative rounded-full px-5 py-2 text-sm font-medium transition ${
                filter === c.id ? "text-cream" : "bg-white text-ink/70 hover:text-forest"
              }`}
            >
              {filter === c.id && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-forest shadow-leaf"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{c.label}</span>
            </button>
          ))}
        </div>

        {/* Grille produits */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 text-center text-xs text-ink/50">
          Commande finalisée par téléphone ou email — retrait en boutique à La Flèche.
        </p>
      </div>
    </section>
  );
}
