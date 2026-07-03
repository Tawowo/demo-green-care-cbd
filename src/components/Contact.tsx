"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SHOP } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

const inputCls =
  "w-full rounded-xl border border-forest/15 bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink/40 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15";

export default function Contact() {
  const { orderMessage, clearOrderMessage } = useCart();
  const [form, setForm] = useState({ firstName: "", email: "", phone: "", products: "", message: "" });
  const [sent, setSent] = useState(false);

  // Pré-remplissage depuis le panier ("Commander")
  useEffect(() => {
    if (orderMessage) {
      setForm((f) => ({ ...f, message: orderMessage }));
      setSent(false);
      clearOrderMessage();
    }
  }, [orderMessage, clearOrderMessage]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    if (!form.firstName || !form.email) return;
    setSent(true); // Démo vitrine : aucune donnée n'est envoyée
  };

  return (
    <section id="contact" className="bg-mint py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Contact & commande</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-forest md:text-5xl">Venez nous rendre visite</h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Infos boutique */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-2"
          >
            <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
              <h3 className="font-display text-2xl font-semibold text-forest">{SHOP.name}</h3>
              <ul className="mt-4 space-y-3 text-sm text-ink/75">
                <li className="flex gap-3">
                  <span aria-hidden="true">📍</span>
                  <span>{SHOP.address}</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true">📞</span>
                  <a href={`tel:+33${SHOP.phone.replace(/\s/g, "").slice(1)}`} className="transition hover:text-forest">
                    {SHOP.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true">✉️</span>
                  <a href={`mailto:${SHOP.email}`} className="break-all transition hover:text-forest">
                    {SHOP.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
              <h4 className="font-display text-xl font-semibold text-ink">Horaires d&apos;ouverture</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {SHOP.hours.map((h) => (
                  <li key={h.days} className="flex items-center justify-between border-b border-forest/5 pb-2 last:border-0">
                    <span className="text-ink/70">{h.days}</span>
                    <span className={h.hours === "Fermé" ? "text-ink/40" : "font-medium text-forest"}>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-forest p-6 text-cream shadow-leaf">
              <p className="font-display text-xl italic">Réponse sous 24h</p>
              <p className="mt-1 text-sm text-cream/80">Retrait en boutique à La Flèche.</p>
            </div>
          </motion.div>

          {/* Formulaire */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-forest/10 bg-white p-6 shadow-card md:p-8 lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-mint"
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2D5A27" strokeWidth="2.5" aria-hidden="true">
                      <motion.path
                        d="M4 12.5 10 18.5 20 6"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.span>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-forest">Demande envoyée !</h3>
                  <p className="mt-2 max-w-sm text-sm text-ink/60">
                    Merci {form.firstName} 🌿 Nous revenons vers vous sous 24h pour confirmer votre commande et le retrait en boutique.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 rounded-full border border-forest/20 px-6 py-2.5 text-sm font-medium text-forest transition hover:bg-mint"
                  >
                    Envoyer une autre demande
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="font-display text-2xl font-semibold text-ink">Formulaire de commande</h3>
                  <p className="mt-1 text-sm text-ink/55">
                    Indiquez les produits souhaités : nous préparons votre commande pour un retrait en boutique.
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm">
                      <span className="mb-1.5 block font-medium text-ink/80">Prénom *</span>
                      <input className={inputCls} value={form.firstName} onChange={set("firstName")} placeholder="Votre prénom" autoComplete="given-name" />
                    </label>
                    <label className="block text-sm">
                      <span className="mb-1.5 block font-medium text-ink/80">Email *</span>
                      <input className={inputCls} type="email" value={form.email} onChange={set("email")} placeholder="vous@exemple.fr" autoComplete="email" />
                    </label>
                    <label className="block text-sm">
                      <span className="mb-1.5 block font-medium text-ink/80">Téléphone</span>
                      <input className={inputCls} type="tel" value={form.phone} onChange={set("phone")} placeholder="06 00 00 00 00" autoComplete="tel" />
                    </label>
                    <label className="block text-sm">
                      <span className="mb-1.5 block font-medium text-ink/80">Produits souhaités</span>
                      <input className={inputCls} value={form.products} onChange={set("products")} placeholder="Ex : Amnesia 5g, Huile 10%…" />
                    </label>
                    <label className="block text-sm sm:col-span-2">
                      <span className="mb-1.5 block font-medium text-ink/80">Message</span>
                      <textarea className={`${inputCls} min-h-36 resize-y`} value={form.message} onChange={set("message")} placeholder="Une question, une précision sur votre commande…" />
                    </label>
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.firstName || !form.email}
                    className="mt-6 w-full rounded-full bg-forest py-3.5 text-sm font-semibold text-cream shadow-leaf transition enabled:hover:bg-forest/90 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:px-10"
                  >
                    Envoyer ma demande
                  </button>
                  <p className="mt-3 text-[11px] text-ink/45">
                    Réponse sous 24h — Retrait en boutique à La Flèche. * Champs requis.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
