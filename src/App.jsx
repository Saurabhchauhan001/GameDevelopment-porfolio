import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import SoundToggle from './components/SoundToggle';
import { SoundProvider } from './components/SoundProvider';
import './App.css';

function App() {
  return (
    <SoundProvider>
      <div className="app">
        <CustomCursor />
        <SoundToggle />
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </SoundProvider>
  );
}

export default App;
