import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen font-sans text-slate-800">
      <Hero />
      <Services />
      <Team />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
