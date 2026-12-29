import React, { useState, useCallback } from 'react';
import Shell from './ez/Shell.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ConversionZone from './components/ConversionZone.jsx';
import ConversionCards from './components/ConversionCards.jsx';
import PopularConversions from './components/PopularConversions.jsx';
import PrivacyBanner from './components/PrivacyBanner.jsx';
import Footer from './components/Footer.jsx';
import LogPanel from './components/LogPanel.jsx';
import { createLogger } from './logger.js';

const logger = createLogger();

// Access is enforced on the server (see /middleware.js), so there is no client-side gate.
export default function App() {
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((level, message, details) => {
    logger[level](message, details);
    setLogs(logger.getLogs());
  }, []);

  const clearLogs = () => {
    logger.clear();
    setLogs([]);
  };

  return (
    <Shell>
      <Navbar />
      <Hero />
      <ConversionZone onLog={addLog} />
      <ConversionCards />
      <PopularConversions />
      <PrivacyBanner />
      <LogPanel logs={logs} onClear={clearLogs} />
      <Footer />
    </Shell>
  );
}
