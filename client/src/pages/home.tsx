import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ProductsSection } from "@/components/products-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Header />
      <HeroSection />
      <ProductsSection />
      <Footer />
    </div>
  );
}
