import React, { useEffect, useRef, useState } from 'react';
import UploadArea from './UploadArea.jsx';
import { TARGETS, extensionOf, targetsFor } from '../formats.js';
import { convertFile } from '../convert.js';

const SOURCE_CHIPS = ['png', 'jpeg', 'webp', 'pdf', 'mp3', 'mp4', 'wav', 'json', 'csv', 'zip'];
const ACCEPT_ALL = Object.keys(TARGETS).map((ext) => '.' + ext).join(',');

const chipClass = (active) =>
  `px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
    active ? 'bg-cyan-600 border-cyan-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-cyan-300'
  }`;

export default function ConversionZone({ onLog = () => {} }) {
  const [sourceFormat, setSourceFormat] = useState('');
  const [targetFormat, setTargetFormat] = useState('');
  const [file, setFile] = useState(null);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const jobRef = useRef(0);

  // Free the previous download link
  useEffect(() => () => result && URL.revokeObjectURL(result.url), [result]);

  const targets = file ? targetsFor(file.name) : TARGETS[sourceFormat] || [];

  const reset = () => {
    jobRef.current += 1; // ignore results from an older job
    setResult(null);
    setError(null);
    setProgress(0);
    setIsConverting(false);
  };

  const handleFiles = (files) => {
    const next = files[0];
    if (!next) return;
    reset();
    const nextTargets = targetsFor(next.name);
    setFile(next);
    setSourceFormat(extensionOf(next.name));
    setTargetFormat(nextTargets.includes(targetFormat) ? targetFormat : nextTargets[0] || '');
    if (nextTargets.length === 0) setError(`.${extensionOf(next.name) || '?'} files are not supported`);
    onLog('info', 'File selected', { file: next.name });
  };

  const handleSourceSelect = (format) => {
    reset();
    setFile(null);
    setSourceFormat(format);
    setTargetFormat('');
  };

  const handleTargetSelect = (format) => {
    reset();
    setTargetFormat(format);
  };

  const handleConvert = async () => {
    if (!file || !targetFormat || isConverting) return;
    reset();
    const job = jobRef.current;
    setIsConverting(true);
    onLog('info', 'Conversion started', { file: file.name, action: targetFormat });
    try {
      const { blob, name } = await convertFile(file, targetFormat, (value) => {
        if (job === jobRef.current) setProgress(value);
      });
      if (job !== jobRef.current) return;
      setResult({ name, mime: blob.type, url: URL.createObjectURL(blob) });
      setProgress(100);
      onLog('info', 'Conversion finished', { file: name });
    } catch (err) {
      if (job !== jobRef.current) return;
      const message = err?.message || String(err) || 'Conversion failed';
      setError(message);
      onLog('error', 'Conversion failed', { file: file.name, error: message });
    }
    setIsConverting(false);
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
        <div className="flex-1">
          <span className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Convert from</span>
          <div className="flex flex-wrap gap-2">
            {SOURCE_CHIPS.map((t) => (
              <button key={t} type="button" onClick={() => handleSourceSelect(t)} className={chipClass(sourceFormat === t || (t === 'jpeg' && sourceFormat === 'jpg'))}>
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="text-sm font-semibold text-slate-600 px-4 py-2 bg-slate-50 rounded-lg border border-slate-200 self-center">→</div>
        <div className="flex-1">
          <span className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Convert to</span>
          <div className="flex flex-wrap gap-2">
            {targets.length === 0 && <span className="text-xs text-slate-400">Choose a file first</span>}
            {targets.map((t) => (
              <button key={t} type="button" aria-pressed={targetFormat === t} onClick={() => handleTargetSelect(t)} className={chipClass(targetFormat === t)}>
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <UploadArea onFiles={handleFiles} accept={sourceFormat && !file ? '.' + sourceFormat + (sourceFormat === 'jpeg' ? ',.jpg' : '') : ACCEPT_ALL} />

      {file && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-sm text-slate-700 truncate">{file.name}</span>
          <button
            type="button"
            onClick={handleConvert}
            disabled={!targetFormat || isConverting}
            className="px-6 py-3 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-700 disabled:opacity-50 transition-colors"
          >
            {isConverting ? 'Converting…' : 'Convert'}
          </button>
        </div>
      )}

      {isConverting && (
        <div className="mt-6" role="status">
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-cyan-600 h-2 rounded-full transition-all duration-300" style={{ width: progress + '%' }} />
          </div>
          <p className="text-sm text-slate-500 mt-2">Processing your file… {progress > 0 && progress + '%'}</p>
        </div>
      )}

      {error && (
        <div role="alert" className="mt-6 p-4 bg-rose-50 border border-rose-200 rounded-lg">
          <p className="text-sm text-rose-700">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-slate-900 mb-1 truncate">{result.name}</h3>
            <p className="text-xs text-slate-500">{result.mime}</p>
          </div>
          <a href={result.url} download={result.name} className="px-6 py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
            Download
          </a>
        </div>
      )}
    </section>
  );
}
