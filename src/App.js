// src/App.js
import React from 'react';
import './index.css';
import Header from './components/Header'; 
import Hero from './components/Hero'; 
import About from './components/About';    
import Agenda from './components/Agenda';
import Partners from './components/Partners';
import SponsorshipPackage from './components/SponsorshipPackage'; 
import ContactUs from './components/ContactUs'; 
import Footer from './components/Footer';


function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Agenda />
      <Partners />
      <SponsorshipPackage />
      <ContactUs />
      <Footer />
     
    </div>
  );
}

export default App;