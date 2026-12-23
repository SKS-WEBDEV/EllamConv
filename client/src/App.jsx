import React from 'react';
import Shell from './ez/Shell.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import UploadArea from './components/UploadArea.jsx';
import ConversionCards from './components/ConversionCards.jsx';
import PopularConversions from './components/PopularConversions.jsx';
import PrivacyBanner from './components/PrivacyBanner.jsx';
import Footer from './components/Footer.jsx';
import BackgroundShapes from './components/BackgroundShapes.jsx';

export default function App() {
  return (
    <Shell>
      <Navbar />
      <BackgroundShapes />
      <Hero />
      <UploadArea />
      <ConversionCards />
      <PopularConversions />
      <PrivacyBanner />
      <Footer />
    </Shell>
  );
}
