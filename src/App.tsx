import React from 'react';
import { Navbar } from './assets/components/Navbar';
import { Hero } from './assets/components/Hero';
import { Agents } from './assets/components/Agents';
import { Ecosystem } from './assets/components/Ecosystem';
import { Process } from './assets/components/Process';
import { Features } from './assets/components/Features';
import { CTA } from './assets/components/CTA';
import { Footer } from './assets/components/Footer';

function App() {
  return (
    <div className="bg-zorux-black min-h-screen text-white font-sans selection:bg-zorux-purple/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Agents />
        <Ecosystem />
        <Process />
        <Features />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;