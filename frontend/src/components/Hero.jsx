import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import About from './About';
import Services from './Services';
import Skills from './Skills';
import Projects from './Projects';
import Journey from './Journey';
import Contact from './Contact';
import Footer from './Footer';

const Hero = () => {
  return (
    <div className="bg-[#050505] text-zinc-100 min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Hero;
