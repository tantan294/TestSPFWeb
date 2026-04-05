import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import NewArrivals from './components/NewArrivals';
import Marquee from './components/Marquee';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Marquee />
      <FeaturedCollections />
      <NewArrivals />
      <Footer />
    </div>
  );
}

export default App;
