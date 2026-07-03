"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";

const euro = (n: number) => `${n.toFixed(2).replace(".", ",")}\u00A0€`;

export default function CartSidebar() {
  const { items, total, isOpen, closeCart, setQty, removeItem, startOrder } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            aria-label="Fermer le panier"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-label="Panier"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
              <h2 className="font-display text-2xl font-semibold text-forest">Votre panier</h2>
              <button
                onClick={closeCart}
                aria-label="Fermer"
                className="rounded-full border border-forest/15 p-2 text-ink/60 transition hover:text-forest"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="text-4xl" aria-hidden="true">🌿</span>
                  <p className="mt-3 font-display text-xl text-ink">Votre panier est vide</p>
                  <p className="mt-1 text-sm text-ink/60">Parcourez la boutique pour ajouter des produits.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map(({ product, qty }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-3 rounded-2xl border border-forest/10 bg-white p-3 shadow-card"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-mint">
                          <Image src={product.image} alt="" fill sizes="64px" className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate text-sm font-semibold text-ink">{product.name}</p>
                            <button
                              onClick={() => removeItem(product.id)}
                              aria-label={`Retirer ${product.name}`}
                              className="text-ink/40 transition hover:text-forest"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
                                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                              </svg>
                            </button>
                          </div>
                          <p className="text-xs text-ink/50">
                            {euro(product.price)}
                            {product.unit ?? ""}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2 rounded-full border border-forest/15 px-2 py-0.5">
                              <button onClick={() => setQty(product.id, qty - 1)} aria-label="Diminuer la quantité" className="px-1 text-forest">−</button>
                              <span className="min-w-4 text-center text-sm font-medium">{qty}</span>
                              <button onClick={() => setQty(product.id, qty + 1)} aria-label="Augmenter la quantité" className="px-1 text-forest">+</button>
                            </div>
                            <p className="text-sm font-semibold text-forest">{euro(product.price * qty)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <footer className="border-t border-forest/10 bg-white px-6 py-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-ink/60">Total estimé</p>
                <p className="font-display text-2xl font-semibold text-forest">{euro(total)}</p>
              </div>
              <button
                onClick={startOrder}
                disabled={items.length === 0}
                className="mt-4 w-full rounded-full bg-forest py-3.5 text-sm font-semibold text-cream shadow-leaf transition enabled:hover:bg-forest/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Commander
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/50">
                Commande par téléphone ou email — Retrait en boutique à La Flèche.
              </p>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
