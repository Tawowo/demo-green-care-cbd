import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, SHOP } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { CartToast } from "@/components/Shop";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article introuvable — GREEN CARE" };
  return {
    title: `${article.title} — Blog GREEN CARE`,
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }: Props) {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const others = ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        {/* Hero article */}
        <div className="relative h-[46vh] min-h-[320px] w-full overflow-hidden">
          <Image src={article.image} alt={article.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/40 to-ink/70" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-4 pb-10 md:px-6">
            <p className="text-xs font-medium tracking-wide text-gold">
              Blog CBD · {article.date} · {article.readTime} de lecture
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-cream md:text-5xl">{article.title}</h1>
          </div>
        </div>

        {/* Contenu */}
        <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
          <Link href="/#blog" className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:gap-3">
            <span aria-hidden="true">←</span> Retour au blog
          </Link>

          <div className="mt-8 space-y-8">
            {article.sections.map((s, i) => (
              <section key={i}>
                {s.heading && (
                  <h2 className="mb-3 font-display text-2xl font-semibold text-forest md:text-3xl">{s.heading}</h2>
                )}
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="mb-4 leading-relaxed text-ink/75">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Encart boutique */}
          <div className="mt-12 rounded-2xl bg-forest p-8 text-center text-cream shadow-leaf">
            <p className="font-display text-2xl font-semibold">Une question sur le CBD&nbsp;?</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-cream/80">
              Passez nous voir chez {SHOP.name}, {SHOP.address} — conseil personnalisé et produits testés en laboratoire.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-block rounded-full bg-gold px-8 py-3 text-sm font-semibold text-white transition hover:bg-gold/90"
            >
              Nous contacter
            </Link>
          </div>

          {/* Autres articles */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-semibold text-ink">À lire ensuite</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {others.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="group overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-leaf"
                >
                  <div className="relative h-36 overflow-hidden bg-mint">
                    <Image src={a.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-ink/50">{a.date}</p>
                    <p className="mt-1 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-forest">
                      {a.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <CartSidebar />
      <CartToast />
    </>
  );
}
