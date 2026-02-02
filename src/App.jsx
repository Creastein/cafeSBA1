import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Menu from './components/Menu'; // [NEW]
import OrderFlow from './components/OrderFlow';
import VisitUs from './components/VisitUs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Menu /> {/* [NEW] Placed between Hero and Gallery as per logical flow */}
      <Gallery />
      <OrderFlow />
      <VisitUs />
      <Footer />
    </div>
  );
}

export default App;
