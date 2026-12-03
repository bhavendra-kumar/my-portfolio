import React from 'react';
import PageIntro from './PageIntro';
import ScrollProgress from './ScrollProgress';
import Header from './Header';
import HeroSection from './HeroSection';
import About from './About';
import Services from './Services';
import Skills from './Skills';
import Projects from './Projects';
import Experience from './Experience';
import Education from './Education';
import Contact from './Contact';
import Footer from './Footer';

const Hero = () => {
  return (
    <div className="relative bg-[#050505] text-zinc-100 min-h-screen">
      <PageIntro />
      <ScrollProgress />
      <Header />
      <main>
        <HeroSection />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Hero;
