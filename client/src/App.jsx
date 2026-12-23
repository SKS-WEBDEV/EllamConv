import React, { useState, useCallback, useRef, useEffect } from 'react';
import Shell from './ez/Shell.jsx';
import FileInput from './FileInput.jsx';
import QueueList from './QueueList.jsx';
import ConvertButton from './ConvertButton.jsx';
import ResultsPanel from './ResultsPanel.jsx';

export default function App() {
  const [queue, setQueue] = useState([]);
  const [results, setResults] = useState([]);
  const [isConverting, setIsConverting] = useState(false);
  const workerRef = useRef(null);
  const resultUrlsRef = useRef(new Set());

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
    return () => {
      if (worker) worker.terminate();
      resultUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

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

  const queueIsEmpty = queue.length === 0;

  return (
    <Shell>
      <FileInput onFiles={addFiles} />
      {queueIsEmpty ? (
        <p className="text-gray-500 text-sm max-w-xl">No files in queue.</p>
      ) : (
        <section className="max-w-xl mb-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">
            Queue ({queue.length})
          </h2>
          <QueueList items={queue} onRemove={removeFile} />
          <ConvertButton onConvert={convertAll} isConverting={isConverting} />
        </section>
      )}
      <ResultsPanel results={results} />
    </Shell>
  );
}
