import React, { useState, useCallback, useRef, useEffect } from 'react';
import Shell from './ez/Shell.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ConversionZone from './components/ConversionZone.jsx';
import ConversionCards from './components/ConversionCards.jsx';
import PopularConversions from './components/PopularConversions.jsx';
import PrivacyBanner from './components/PrivacyBanner.jsx';
import Footer from './components/Footer.jsx';
import BackgroundShapes from './components/BackgroundShapes.jsx';
import LogPanel from './components/LogPanel.jsx';
import { createLogger } from './logger.js';

const COOKIE_NAME = '__ezconv_verified';

const logger = createLogger();

export default function App() {
  const [gatePassed, setGatePassed] = useState(false);

  useEffect(() => {
    if (!hasVerifiedCookie()) {
      logger.info('Bot verification required', { action: 'redirect', path: '/challenge' });
      window.location.href = '/challenge';
      return;
    }
    logger.info('Bot verification passed', { action: 'gate_passed' });
    setGatePassed(true);
  }, []);

  if (!gatePassed) {
    return null;
  }

  return (
    <Shell>
      <Navbar />
      <BackgroundShapes />
      <Hero />
      <ConversionZone />
      <ConversionCards />
      <PopularConversions />
      <PrivacyBanner />
      <LogPanel />
      <Footer />
    </Shell>
  );
}

function hasVerifiedCookie() {
  if (typeof document === 'undefined') return false;
  const cookie = document.cookie;
  if (!cookie) return false;
  return cookie.split(';').some((c) => c.trim().startsWith(`${COOKIE_NAME}=1`));
}
