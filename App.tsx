
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import ProductInfo from './components/ProductInfo';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<'home' | 'product' | 'gallery' | 'faq' | 'contact'>('home');

  // Smooth scroll to sections if on home page
  const scrollToContact = () => {
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero onCtaClick={scrollToContact} />
            <ProblemSection />
            <SolutionSection />
            <Features />
            <Testimonials />
            <div className="bg-primary py-12 text-center text-white">
              <h2 className="text-3xl font-bold mb-6">지금 바로 난방비를 아끼세요</h2>
              <button 
                onClick={scrollToContact}
                className="bg-secondary hover:bg-orange-600 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105"
              >
                무료 견적 상담 신청하기
              </button>
            </div>
          </>
        );
      case 'product':
        return <ProductInfo />;
      case 'gallery':
        return <Gallery />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <ContactForm />;
      default:
        return <Hero onCtaClick={scrollToContact} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-grow pt-20">
        {renderContent()}
      </main>
      <Footer onNavigate={setActivePage} />
    </div>
  );
};

export default App;
