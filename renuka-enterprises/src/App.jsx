import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProductGridSection from './components/ProductGridSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialSection from './components/TestimonialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Synchronize theme with html and body roots
  useEffect(() => {
    const themeClass = isDarkMode ? 'theme-dark' : 'theme-light';
    document.documentElement.className = themeClass;
    document.body.className = themeClass;
  }, [isDarkMode]);

  // Toggle Theme between Dark and Light
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  // Handle Enquire Click from Product Card
  const handleEnquireProduct = (product) => {
    setSelectedProduct(product);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearSelectedProduct = () => {
    setSelectedProduct(null);
  };

  return (
    <div className={`site-wrap ${isDarkMode ? 'theme-dark' : 'theme-light'}`}>
      {/* 1. Header Section with Premium Theme Toggle & Contact Action */}
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4. Product Grid Section with Direct "Enquire" Actions */}
        <ProductGridSection
          onEnquireProduct={handleEnquireProduct}
        />

        {/* 5. Why Choose Us Section */}
        <WhyChooseUsSection />

        {/* 6. Testimonial Section */}
        <TestimonialSection />

        {/* 7. Contact Section (Strictly Without Form - Direct Executive Contacts & WhatsApp) */}
        <ContactSection
          selectedProduct={selectedProduct}
          onClearSelectedProduct={handleClearSelectedProduct}
        />
      </main>

      {/* 8. Footer Section */}
      <Footer />
    </div>
  );
}
