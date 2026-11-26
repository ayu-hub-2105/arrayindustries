import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import ProductModal from './components/ProductModal';
import SolutionsSection from './components/SolutionsSection';
import DistributorNetwork from './components/DistributorNetwork';
import AboutAndTrust from './components/AboutAndTrust';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { ProductSpec } from './data/products';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductSpec | null>(
    null
  );
  const [contactProduct, setContactProduct] = useState<string>('Lamiclean');
  const [contactContext, setContactContext] = useState<string>('');

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuoteProduct = (productName: string) => {
    setContactProduct(productName);
    setContactContext(
      `Requesting pricing, pack options, and technical details for ${productName}.`
    );
    scrollToSection('#contact');
  };

  const handlePartnershipEnquiry = (stateName: string) => {
    setContactProduct('Regional Dealership / Distribution');
    setContactContext(
      `Enquiring about regional dealership / distribution availability in ${stateName}.`
    );
    scrollToSection('#contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#17251E] text-[#F3F0E7]">
        <Navbar onNavigateContact={() => scrollToSection('#contact')} />

        <main>
          <Hero
            onSelectProduct={(p) => setSelectedProduct(p)}
            onExploreProducts={() => scrollToSection('#products')}
            onContactClick={() => scrollToSection('#contact')}
          />

          <ProductShowcase onSelectProduct={(p) => setSelectedProduct(p)} />

          <SolutionsSection
            onSelectProduct={(p) => setSelectedProduct(p)}
            onQuoteProduct={handleQuoteProduct}
          />

          <DistributorNetwork
            onOpenContactForPartnership={handlePartnershipEnquiry}
          />

          <AboutAndTrust />

          <LocationSection />

          <ContactSection
            preselectedProduct={contactProduct}
            preselectedContext={contactContext}
          />
        </main>

        <Footer />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestQuote={handleQuoteProduct}
        />
      </div>
    </MotionConfig>
  );
}
