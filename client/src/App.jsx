import React, { useState, useCallback } from 'react';
import Shell from './ez/Shell.jsx';
import InstallPrompt from './components/InstallPrompt.jsx';
import Header from './components/Header.jsx';
import Workbench from './components/Workbench.jsx';
import FormatGuide from './components/FormatGuide.jsx';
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
      <Header />
      <InstallPrompt />
      <Workbench onLog={addLog} />
      <FormatGuide />
      <LogPanel logs={logs} onClear={clearLogs} />
      <Footer />
    </Shell>
  );
}
