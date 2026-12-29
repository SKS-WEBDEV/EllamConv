import React, { useEffect, useState } from 'react';
import UploadArea from './UploadArea.jsx';
import { formatSize } from './Queue.jsx';
import { isPageRange } from '../page-range.js';
import { extensionOf, outputName } from '../formats.js';

let nextId = 0;

async function pageCount(file) {
  const { PDFDocument } = await import('pdf-lib');
  return (await PDFDocument.load(await file.arrayBuffer())).getPageCount();
}

const explain = (err) =>
  /encrypted/i.test(err.message) ? 'This PDF is password protected. Remove the password first.' : err.message;

export default function PdfTools({ onLog = () => {} }) {
  const [mode, setMode] = useState('merge');
  const [files, setFiles] = useState([]); // { id, file, pages }
  const [range, setRange] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  // Free the previous download link
  useEffect(() => () => result && URL.revokeObjectURL(result.url), [result]);

  const changed = () => {
    setResult(null);
    setError('');
  };

  const switchMode = (next) => {
    changed();
    setMode(next);
    if (next === 'extract') setFiles((list) => list.slice(0, 1));
  };

  const add = async (list) => {
    // Copy first: the input empties its live FileList as soon as this handler yields
    const picked = Array.from(list);
    changed();
    setBusy(true);
    const added = [];
    for (const file of picked) {
      try {
        if (extensionOf(file.name) !== 'pdf') throw new Error('not a PDF file');
        added.push({ id: ++nextId, file, pages: await pageCount(file) });
      } catch (err) {
        setError(`${file.name}: ${explain(err)}`);
      }
    }
    setFiles((current) => (mode === 'extract' ? (added.length ? added.slice(0, 1) : current) : [...current, ...added]));
    setBusy(false);
  };

  const move = (index, step) => {
    changed();
    setFiles((list) => {
      const next = [...list];
      [next[index], next[index + step]] = [next[index + step], next[index]];
      return next;
    });
  };

  const remove = (id) => {
    changed();
    setFiles((list) => list.filter((f) => f.id !== id));
  };

  const run = async () => {
    changed();
    setBusy(true);
    try {
      const { mergePdfs, extractPages } = await import('../pdf-tools.js');
      let buffer;
      let name;
      if (mode === 'merge') {
        ({ buffer } = await mergePdfs(await Promise.all(files.map((f) => f.file.arrayBuffer()))));
        name = 'merged.pdf';
      } else {
        if (!isPageRange(range)) throw new Error('Enter pages like 1-3, 5');
        ({ buffer } = await extractPages(await files[0].file.arrayBuffer(), range));
        name = outputName(files[0].file.name, 'pdf').replace(/\.pdf$/, '-pages.pdf');
      }
      const blob = new Blob([buffer], { type: 'application/pdf' });
      setResult({ name, size: blob.size, url: URL.createObjectURL(blob) });
      onLog('info', 'PDF created', { file: name });
    } catch (err) {
      setError(explain(err));
      onLog('error', 'PDF tool failed', { error: err.message });
    }
    setBusy(false);
  };

  const ready = mode === 'merge' ? files.length > 1 : files.length === 1 && range.trim() !== '';

  return (
    <section className="py-6">
      <h1 className="mb-4 font-display text-3xl font-extrabold">PDF tools</h1>
      <div className="mb-5 flex gap-2">
        {[['merge', 'Merge PDFs'], ['extract', 'Extract pages']].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} disabled={busy} onClick={() => switchMode(id)} className={mode === id ? 'btn-primary' : 'btn-ghost'}>
            {label}
          </button>
        ))}
      </div>

      <ul className="mb-3 space-y-2.5">
        {files.map(({ id, file, pages }, index) => (
          <li key={id} className="kind-document flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-panel p-3">
            <span aria-hidden="true" className="tile text-xs font-bold">PDF</span>
            <div className="min-w-[8rem] flex-1">
              <p className="truncate font-semibold" title={file.name}>{file.name}</p>
              <p className="text-sm text-mist">{pages} {pages === 1 ? 'page' : 'pages'}, {formatSize(file.size)}</p>
            </div>
            {mode === 'merge' && (
              <>
                <button type="button" className="btn-ghost" disabled={busy || index === 0} onClick={() => move(index, -1)} aria-label={`Move ${file.name} up`}>↑</button>
                <button type="button" className="btn-ghost" disabled={busy || index === files.length - 1} onClick={() => move(index, 1)} aria-label={`Move ${file.name} down`}>↓</button>
              </>
            )}
            <button type="button" className="btn-ghost" disabled={busy} onClick={() => remove(id)} aria-label={`Remove ${file.name}`}>✕</button>
          </li>
        ))}
      </ul>

      <UploadArea
        key={mode}
        title={mode === 'merge' ? 'Drop PDFs here' : 'Drop a PDF here'}
        id="pdf-input"
        accept=".pdf"
        multiple={mode === 'merge'}
        compact={files.length > 0}
        onFiles={add}
      />

      {mode === 'extract' && files.length === 1 && (
        <div className="mt-4">
          <label htmlFor="page-range" className="mb-1.5 block text-sm font-semibold">Pages to keep</label>
          <input id="page-range" value={range} onChange={(e) => { changed(); setRange(e.target.value); }} placeholder="1-3, 5" className="control max-w-xs" />
          <p className="mt-1 text-sm text-mist">Pages stay in their original order.</p>
        </div>
      )}

      {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}

      <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
        {result && (
          <>
            <span className="mr-auto text-sm text-mist" role="status">{result.name}, {formatSize(result.size)}</span>
            <a href={result.url} download={result.name} className="btn-primary">Download</a>
          </>
        )}
        <button type="button" onClick={run} disabled={!ready || busy} className={result ? 'btn-ghost' : 'btn-primary'}>
          {busy ? 'Working…' : mode === 'merge' ? 'Merge' : 'Extract'}
        </button>
      </div>
      {mode === 'merge' && files.length === 1 && <p className="mt-2 text-right text-sm text-mist">Add at least one more PDF.</p>}
    </section>
  );
}
