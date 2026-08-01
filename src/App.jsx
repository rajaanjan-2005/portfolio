import React from 'react';
import BackgroundGlow from './components/BackgroundGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0B0F19] text-white selection:bg-[#06B6D4]/30 selection:text-[#06B6D4] font-sans antialiased overflow-x-hidden">
      {/* Background Grid & Interactive Spotlight Glow */}
      <BackgroundGlow />

      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-0">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Signature Footer */}
      <Footer />
    </div>
  );
}
