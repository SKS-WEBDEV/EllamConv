import React, { useState, useCallback } from 'react';
import Shell from './ez/Shell.jsx';
import InstallPrompt from './components/InstallPrompt.jsx';
import Header from './components/Header.jsx';
import Workbench from './components/Workbench.jsx';
import FormatGuide from './components/FormatGuide.jsx';
import PdfTools from './components/PdfTools.jsx';
import OfflineCard from './components/OfflineCard.jsx';
import Footer from './components/Footer.jsx';
import LogPanel from './components/LogPanel.jsx';
import { createLogger } from './logger.js';

const logger = createLogger();

// Access is enforced on the server (see /middleware.js), so there is no client-side gate.
export default function App() {
  const [logs, setLogs] = useState([]);
  const [view, setView] = useState('convert');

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
      <nav aria-label="Tools" className="wrap flex gap-6 border-b border-line">
        {[['convert', 'Convert'], ['pdf', 'PDF tools']].map(([id, label]) => (
          <button key={id} type="button" aria-current={view === id ? 'page' : undefined} onClick={() => setView(id)} className="tab">
            {label}
          </button>
        ))}
      </nav>
      {/* Both stay mounted so switching tabs never loses files */}
      <div hidden={view !== 'convert'}>
        <Workbench onLog={addLog} />
        <FormatGuide />
      </div>
      <main hidden={view !== 'pdf'} className="wrap min-h-[60vh] pb-10">
        <PdfTools onLog={addLog} />
      </main>
      <OfflineCard />
      <LogPanel logs={logs} onClear={clearLogs} />
      <Footer />
    </Shell>
  );
}
