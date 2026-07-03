import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "GREEN CARE — Fleurs & Résines CBD Premium à La Flèche (72)",
  description:
    "Boutique CBD à La Flèche : fleurs, résines, huiles et extraits CBD premium, 100% légaux (THC < 0.3%). Conseil personnalisé, 45 avis clients 4.6/5. Retrait en boutique.",
  keywords: [
    "CBD La Flèche",
    "boutique CBD 72",
    "fleurs CBD",
    "résine CBD",
    "huile CBD",
    "Green Care",
  ],
  openGraph: {
    title: "GREEN CARE — Le bien-être naturel du CBD",
    description:
      "Fleurs & Résines CBD — Qualité Premium. Boutique à La Flèche (72). Produits légaux, THC < 0.3%.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
