/**
 * PawNature Home Page — Muji Breath Design
 * Assembles all sections: Navbar, Hero, About, Products, Philosophy, Contact, Footer
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import PhilosophySection from "@/components/PhilosophySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#F7F5F0" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <PhilosophySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
