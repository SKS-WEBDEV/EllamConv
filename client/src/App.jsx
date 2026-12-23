import React, { useState, useCallback, useRef, useEffect } from 'react';
import Shell from './ez/Shell.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import UploadArea from './components/UploadArea.jsx';
import ConversionCards from './components/ConversionCards.jsx';
import PopularConversions from './components/PopularConversions.jsx';
import PrivacyBanner from './components/PrivacyBanner.jsx';
import Footer from './components/Footer.jsx';
import BackgroundShapes from './components/BackgroundShapes.jsx';
import QueueList from './components/QueueList.jsx';
import ConvertButton from './components/ConvertButton.jsx';
import ResultsPanel from './components/ResultsPanel.jsx';

const COOKIE_NAME = '__ezconv_verified';

function hasVerifiedCookie(): boolean {
  if (typeof document === 'undefined') return false;
  const cookie = document.cookie;
  if (!cookie) return false;
  return cookie.split(';').some((c) => c.trim().startsWith(`${COOKIE_NAME}=1`));
}

export default function App() {
  const [queue, setQueue] = useState([]);
  const [results, setResults] = useState([]);
  const [isConverting, setIsConverting] = useState(false);
  const [gatePassed, setGatePassed] = useState(false);
  const workerRef = useRef(null);
  const resultUrlsRef = useRef(new Set());

  useEffect(() => {
    if (!hasVerifiedCookie()) {
      window.location.href = '/challenge';
      return;
    }
    setGatePassed(true);
  }, []);

  if (!gatePassed) {
    return null;
  }

  const addFiles = useCallback((files) => {
    const newItems = Array.from(files).map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      file,
      status: 'queued',
      progress: 0,
    }));
    setQueue((q) => [...q, ...newItems]);
  }, []);

  const removeFile = useCallback((id) => {
    setQueue((q) => q.filter((item) => item.id !== id));
  }, []);

  const convertAll = useCallback(() => {
    if (isConverting || queue.length === 0 || !workerRef.current) return;
    const worker = workerRef.current;
    setIsConverting(true);
    const jobId = `job-${Date.now()}`;
    const first = queue[0];
    const ext = first.file.name.split('.').pop();
    worker.postMessage({
      action: 'convert',
      jobId,
      filename: first.file.name,
      target: ext === 'txt' ? 'csv' : 'png',
      ext,
      arrayBuffer: null,
      quality: 0.85,
      imageOptions: {},
      mediaOptions: {},
      compressionOptions: {},
    });
    setQueue((q) =>
      q.map((item) => ({ ...item, status: 'converting', jobId }))
    );
  }, [queue, isConverting]);

  useEffect(() => {
    let worker = null;
    if (typeof Worker !== 'undefined') {
      try {
        worker = new Worker(new URL('./worker.js', import.meta.url));
        worker.onmessage = (event) => {
          const { status, jobId, buffer, mime, message, ratio } = event.data || {};
          if (status === 'done' && buffer) {
            const blob = new Blob([buffer], { type: mime });
            const url = URL.createObjectURL(blob);
            resultUrlsRef.current.add(url);
            setResults((prev) => [
              ...prev,
              { jobId, filename: event.data.filename, url, mime },
            ]);
            setQueue((q) =>
              q.map((item) =>
                item.jobId === jobId
                  ? { ...item, status: 'done', resultUrl: url }
                  : item
              )
            );
          } else if (status === 'error') {
            setQueue((q) =>
              q.map((item) =>
                item.jobId === jobId
                  ? { ...item, status: 'error', error: message }
                  : item
              )
            );
          } else if (status === 'ffmpeg-progress') {
            setQueue((q) =>
              q.map((item) =>
                item.jobId === jobId ? { ...item, progress: ratio } : item
              )
            );
          }
        };
      } catch (err) {
        console.warn('Worker unavailable:', err.message);
      }
    }
    workerRef.current = worker;
    return () => {
      if (worker) worker.terminate();
      resultUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const queueIsEmpty = queue.length === 0;

  return (
    <Shell>
      <Navbar />
      <BackgroundShapes />
      <Hero />
      <UploadArea onFiles={addFiles} />
      {!queueIsEmpty && (
        <section className="max-w-2xl mx-auto px-6 mb-8">
          <h2 className="text-sm font-bold text-dark-navy mb-4">Queue</h2>
          <QueueList items={queue} onRemove={removeFile} />
          <div className="flex justify-end mt-4">
            <ConvertButton onConvert={convertAll} isConverting={isConverting} />
          </div>
        </section>
      )}
      <ResultsPanel results={results} />
      <ConversionCards />
      <PopularConversions />
      <PrivacyBanner />
      <Footer />
    </Shell>
  );
}
