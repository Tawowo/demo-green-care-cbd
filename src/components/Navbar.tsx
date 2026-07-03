"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { LeafLogo } from "./Brand";
import { useCart } from "@/lib/cart-context";

const LINKS = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#boutique", label: "Boutique" },
  { href: "/#notre-cbd", label: "Notre CBD" },
  { href: "/#blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/95 shadow-card backdrop-blur" : "bg-transparent"
      }`}
    >
      {/* Bandeau légal */}
      <div className="hidden border-b border-forest/10 bg-forest text-cream md:block">
        <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-[11px] tracking-wide">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-sage" />
          ✓ CBD légal en France &nbsp;·&nbsp; ✓ Taux THC &lt; 0.3%
        </p>
      </div>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/#accueil" className="flex items-center gap-2" aria-label="Green Care — accueil">
          <LeafLogo />
          <span
            className={`font-display text-2xl font-semibold tracking-wide transition-colors ${
              scrolled ? "text-forest" : "text-cream md:text-forest"
            }`}
          >
            GREEN&nbsp;CARE
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-forest"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            aria-label={`Ouvrir le panier (${count} article${count > 1 ? "s" : ""})`}
            className="relative rounded-full border border-forest/20 bg-cream p-2.5 text-forest shadow-sm transition hover:border-forest/40 hover:shadow-leaf"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 7h12l-1.2 11a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" strokeLinejoin="round" />
              <path d="M9 7a3 3 0 0 1 6 0" strokeLinecap="round" />
            </svg>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-semibold text-white"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Hamburger mobile */}
          <button
            className="flex flex-col gap-[5px] rounded-full border border-forest/20 bg-cream p-3 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="block h-[2px] w-5 bg-forest" />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block h-[2px] w-5 bg-forest" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="block h-[2px] w-5 bg-forest" />
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-forest/10 bg-cream md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-forest/5 py-3 font-display text-xl text-ink transition-colors hover:text-forest"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <li className="pt-3 text-center text-[11px] text-ink/60">
                ✓ CBD légal en France · ✓ Taux THC &lt; 0.3%
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
