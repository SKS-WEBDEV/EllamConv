import React, { useState } from 'react';

const EXTENSION_CATEGORIES = {
  image: ['png', 'jpeg', 'jpg', 'webp', 'svg', 'gif', 'bmp'],
  media: ['mp3', 'mp4', 'wav', 'aac', 'flac', 'ogg', 'm4a', 'webm'],
  data: ['json', 'jsonl', 'yaml', 'yml', 'csv', 'tsv', 'xlsx', 'xls'],
  document: ['pdf', 'html', 'txt', 'docx', 'doc'],
  archive: ['zip'],
};

const CATEGORY_TARGETS = {
  image: ['png', 'jpeg', 'webp', 'pdf'],
  media: ['mp3', 'mp4', 'gif', 'wav', 'aac', 'flac', 'ogg', 'm4a'],
  data: ['json', 'jsonl', 'yaml', 'csv', 'tsv', 'xlsx'],
  document: ['html', 'pdf'],
  archive: ['zip'],
};

function getCategory(ext) {
  for (const [category, extensions] of Object.entries(EXTENSION_CATEGORIES)) {
    if (extensions.includes(ext.toLowerCase())) {
      return category;
    }
  }
  return null;
}

function getTargets(category) {
  return CATEGORY_TARGETS[category] || [];
}

export default function ConversionZone() {
  const [sourceFormat, setSourceFormat] = useState('');
  const [targetFormat, setTargetFormat] = useState('');
  const [file, setFile] = useState(null);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [targets, setTargets] = useState([]);

  const handleFileSelect = (files) => {
    if (files.length === 0) return;
    const f = files[0];
    const ext = f.name.split('.').pop();
    const category = getCategory(ext);
    const targets = category ? CATEGORY_TARGETS[category] : [];
    setFile(f);
    setTargets(targets);
    setTargetFormat(targets[0] || '');
    setResult(null);
    setError(null);
    setProgress(0);
    setIsConverting(false);
  };

  const handleTargetSelect = (format) => {
    setTargetFormat(format);
  };

  const handleConvert = () => {
    if (!file || !targetFormat || isConverting) return;
    setIsConverting(true);
    setProgress(0);
    setError(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const arrayBuffer = e.target.result;
      const targetExt = targetFormat;
      const mime = file.type || 'application/octet-stream';

      const worker = new Worker(new URL('../worker.js', import.meta.url));
      worker.onmessage = (event) => {
        const { status, jobId, buffer, mime: resultMime, message, ratio } = event.data || {};
        if (status === 'done' && buffer) {
          const blob = new Blob([buffer], { type: resultMime });
          const url = URL.createObjectURL(blob);
          const baseName = firstFileNameWithoutExt(file.name);
          setResult({ name: baseName + '.' + targetExt, url, mime: resultMime });
          setIsConverting(false);
          setProgress(100);
          worker.terminate();
        } else if (status === 'error') {
          setError(message || 'Conversion failed');
          setIsConverting(false);
          worker.terminate();
        } else if (status === 'ffmpeg-progress') {
          setProgress(Math.round((ratio || 0) * 100));
        }
      };
      worker.onerror = () => {
        setError('Worker failed');
        setIsConverting(false);
        worker.terminate();
      };

      worker.postMessage({
        action: 'convert',
        jobId: 'job-' + Date.now(),
        filename: file.name,
        target: targetFormat,
        ext: ext,
        arrayBuffer: arrayBuffer,
        quality: 0.85,
        imageOptions: {},
        mediaOptions: {},
        compressionOptions: {},
      });
    };
    reader.readAsArrayBuffer(file);
  };

  const firstFileNameWithoutExt = (name) => name.split('.').slice(0, -1).join('.');

  const hasFile = !!file;
  const hasTarget = !!targetFormat;
  const canConvert = hasFile && hasTarget && !isConverting;

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Convert from</label>
          <div className="flex flex-wrap gap-2">
            {['png', 'jpeg', 'webp', 'pdf', 'mp3', 'mp4', 'wav', 'json', 'csv', 'zip'].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setSourceFormat(t);
                  setTargetFormat('');
                }}
                className={`px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
                  sourceFormat === t
                    ? 'bg-cyan-600 border-cyan-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-cyan-300'
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="text-sm font-semibold text-slate-600 px-4 py-2 bg-slate-50 rounded-lg border border-slate-200">
          →
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Convert to</label>
          <div className="flex flex-wrap gap-2">
            {targets.map((t) => (
              <button
                key={t}
                onClick={() => setTargetFormat(t)}
                className={`px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
                  targetFormat === t
                    ? 'bg-cyan-600 border-cyan-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-cyan-300'
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-2 border-dashed rounded-2xl p-8 text-center transition-all ${isConverting ? 'bg-cyan-50 border-cyan-200' : 'bg-white border-slate-200 hover:border-cyan-300 hover:bg-slate-50'}">
        <input
          id="file-input"
          type="file"
          multiple={false}
          style={{ display: 'none' }}
          onChange={(e) => handleFileSelect(e.target.files)}
        />
        <div className="space-y-3">
          <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" strokeWidth="2" />
              <polyline points="17 8 12 3 7 8" strokeWidth="2" />
              <line x1="12" y1="3" x2="12" y2="15" strokeWidth="2" />
            </svg>
          </div>
          <p className="text-lg font-medium text-slate-900">Drop your file here</p>
          <p className="text-sm text-slate-500">or click to browse</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              document.getElementById('file-input')?.click();
            }}
            className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-700 transition-colors"
          >
            Choose files
          </button>
        </div>
      </div>

      {isConverting && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Converting</span>
            <span className="text-sm font-medium text-cyan-600">{progress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-cyan-600 h-2 rounded-full transition-all duration-300" style={{ width: progress + '%' }} />
          </div>
          <p className="text-sm text-slate-500 mt-2">Processing your file...</p>
        </div>
      )}

      {error && (
        <div className="mt-8 p-4 bg-rose-50 border border-rose-200 rounded-lg">
          <p className="text-sm text-rose-700">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-bold text-slate-900 mb-1">{result.name}</h3>
            <p className="text-xs text-slate-500">{result.mime}</p>
          </div>
          <a
            href={result.url}
            download={result.name}
            className="px-6 py-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            Download
          </a>
        </div>
      )}
    </section>
  );
}
