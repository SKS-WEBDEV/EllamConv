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
import LogPanel from './components/LogPanel.jsx';
import FormatSelector from './components/FormatSelector.jsx';
import { createLogger } from './logger.js';

const COOKIE_NAME = '__ezconv_verified';

const logger = createLogger();

function hasVerifiedCookie() {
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
  const [targetFormat, setTargetFormat] = useState('');
  const workerRef = useRef(null);
  const resultUrlsRef = useRef(new Set());

  useEffect(() => {
    if (!hasVerifiedCookie()) {
      logger.info('Bot verification required', { action: 'redirect', path: '/challenge' });
      window.location.href = '/challenge';
      return;
    }
    logger.info('Bot verification passed', { action: 'gate_passed' });
    setGatePassed(true);
  }, []);

  const addFiles = useCallback(async (files) => {
    const newItems = await Promise.all(Array.from(files).map(async (file) => {
      const arrayBuffer = await file.arrayBuffer();
      return {
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        arrayBuffer,
        status: 'queued',
        progress: 0,
      };
    }));
    setQueue((q) => [...q, ...newItems]);
    setTargetFormat('');
    logger.info('Files added to queue', {
      count: newItems.length,
      files: newItems.map((i) => i.file.name),
      action: 'add_files',
    });
  }, []);

  const removeFile = useCallback((id) => {
    const removed = queue.find((item) => item.id === id);
    setQueue((q) => q.filter((item) => item.id !== id));
    logger.info('File removed from queue', {
      id,
      filename: removed?.file.name,
      action: 'remove_file',
    });
  }, [queue]);

  const onFormatSelect = useCallback((format) => {
    setTargetFormat(format);
    logger.info('Conversion target selected', {
      target: format,
      action: 'select_format',
    });
  }, []);

  const convertAll = useCallback(() => {
    if (isConverting || queue.length === 0 || !workerRef.current) return;
    if (!targetFormat) {
      logger.error('No target format selected', {
        action: 'convert_error',
      });
      return;
    }
    const worker = workerRef.current;
    setIsConverting(true);
    const jobId = `job-${Date.now()}`;
    const first = queue[0];
    logger.info('Conversion started', {
      jobId,
      filename: first.file.name,
      target: targetFormat,
      action: 'convert_start',
    });
    worker.postMessage({
      action: 'convert',
      jobId,
      filename: first.file.name,
      target: targetFormat,
      ext: first.file.name.split('.').pop(),
      arrayBuffer: first.arrayBuffer,
      quality: 0.85,
      imageOptions: {},
      mediaOptions: {},
      compressionOptions: {},
    });
    setQueue((q) =>
      q.map((item) => ({ ...item, status: 'converting', jobId }))
    );
  }, [queue, isConverting, targetFormat]);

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
            logger.info('Conversion completed', {
              jobId,
              filename: event.data.filename,
              mime,
              action: 'convert_done',
            });
          } else if (status === 'error') {
            setQueue((q) =>
              q.map((item) =>
                item.jobId === jobId
                  ? { ...item, status: 'error', error: message }
                  : item
              )
            );
            logger.error('Conversion failed', {
              jobId,
              error: message,
              action: 'convert_error',
            });
          } else if (status === 'ffmpeg-progress') {
            setQueue((q) =>
              q.map((item) =>
                item.jobId === jobId ? { ...item, progress: ratio } : item
              )
            );
            logger.info('Conversion progress', {
              jobId,
              progress: Math.round((ratio || 0) * 100),
              action: 'convert_progress',
            });
          }
        };
      } catch (err) {
        logger.error('Worker unavailable', {
          error: err.message,
          action: 'worker_error',
        });
      }
    }
    workerRef.current = worker;
    return () => {
      if (worker) worker.terminate();
      resultUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  if (!gatePassed) {
    return null;
  }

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
          <FormatSelector
            file={queue[0].file}
            onFormatSelect={onFormatSelect}
          />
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
      <LogPanel />
      <Footer />
    </Shell>
  );
}
