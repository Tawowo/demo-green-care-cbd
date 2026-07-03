"use client";

import Link from "next/link";
import { LeafLogo } from "./Brand";
import { SHOP } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <LeafLogo size={26} />
            <span className="font-display text-2xl font-semibold text-cream">GREEN CARE</span>
          </div>
          <p className="mt-2 font-display text-lg italic text-gold">{SHOP.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-cream/60">
            {SHOP.address}
            <br />
            {SHOP.phone}
          </p>
        </div>

        <nav aria-label="Navigation pied de page">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cream">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { href: "/#accueil", label: "Accueil" },
              { href: "/#boutique", label: "Boutique" },
              { href: "/#notre-cbd", label: "Notre CBD" },
              { href: "/#blog", label: "Blog" },
              { href: "/#contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cream">Suivez-nous</h3>
          <div className="mt-4 flex gap-3">
            <a
              href="#"
              aria-label="Instagram (démo)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition hover:border-gold hover:text-gold"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook (démo)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition hover:border-gold hover:text-gold"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.5v7h3Z" />
              </svg>
            </a>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-cream/50">
            Ouvert du mardi au samedi 10h–19h, dimanche 10h–13h.
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
          <p className="text-center text-[11px] leading-relaxed text-cream/45">
            Produits à base de CBD légaux conformément à la réglementation française. Taux de THC inférieur à 0.3%. Ces produits ne
            sont pas des médicaments. Déconseillé aux femmes enceintes et allaitantes. Vente interdite aux mineurs.
          </p>
          <p className="mt-3 text-center text-[11px] text-cream/40">
            © 2026 {SHOP.name} — {SHOP.owner}. Tous droits réservés. · Site vitrine de démonstration.
          </p>
        </div>
      </div>
    </footer>
  );
}
