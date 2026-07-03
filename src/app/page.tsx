import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import Shop, { CartToast } from "@/components/Shop";
import CartSidebar from "@/components/CartSidebar";
import AboutCBD from "@/components/AboutCBD";
import { WhyUs, Reviews } from "@/components/WhyAndReviews";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <Shop />
        <AboutCBD />
        <WhyUs />
        <Reviews />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
      <CartSidebar />
      <CartToast />
    </>
  );
}
