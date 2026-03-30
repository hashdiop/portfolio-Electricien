import React, { useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Services from './components/Services';
import Realisations from './components/Realisations';
import About from './components/About';
import DevisSection from './components/DevisSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function AppContent() {
  const openDevis = () => {
    document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', localStorage.getItem('theme') || 'dark');
  }, []);

  return (
    <div className="min-h-screen bg-dark-circuit text-gray-100 overflow-x-hidden">
      <div className="fixed inset-0 grid-pattern pointer-events-none z-0" />
      <Nav onDevisClick={openDevis} />
      <Hero onDevisClick={openDevis} />
      <Services />
      <Realisations />
      <About />
      <DevisSection />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
