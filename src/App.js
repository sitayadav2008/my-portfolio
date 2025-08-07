// src/App.js
import React from 'react';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Skills from './components/Skills';
import Achievements from './components/Achievements';

function App() {
  return (
    <div>
      <Navbar />
      <About />
      <Projects />
      <Skills/>
      <Achievements/>
      <Contact />
    </div>
  );
}

export default App;
