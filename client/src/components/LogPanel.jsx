import React from 'react';

const LEVEL_COLORS = { info: 'text-kind-document', warn: 'text-marigold', error: 'text-danger' };

export default function LogPanel({ logs = [], onClear }) {
  return (
    <section className="wrap pb-10">
      <details className="rounded-xl border border-line bg-panel">
        <summary className="cursor-pointer px-4 py-3 font-semibold">Activity log ({logs.length})</summary>
        <div className="border-t border-line p-4 text-sm">
          {logs.length === 0 ? (
            <p className="text-mist">No logs yet.</p>
          ) : (
            <>
              <ul className="max-h-64 space-y-1.5 overflow-y-auto">
                {logs.map((entry, index) => (
                  <li key={index} className="flex flex-wrap gap-x-3">
                    <time className="text-mist">{new Date(entry.timestamp).toLocaleTimeString()}</time>
                    <span className={`font-bold ${LEVEL_COLORS[entry.level]}`}>{entry.level.toUpperCase()}</span>
                    <span>{entry.message}</span>
                    <span className="break-all text-mist">
                      {[entry.details.file, entry.details.error, entry.details.count && `${entry.details.count} files`].filter(Boolean).join(', ')}
                    </span>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={onClear} className="btn-ghost mt-3">Clear Logs</button>
            </>
          )}
        </div>
      </details>
    </section>
  );
}
