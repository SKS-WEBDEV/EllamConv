import React from 'react';

const LEVEL_COLORS = {
  info: 'text-cyan-600 border-cyan-200 bg-cyan-50',
  warn: 'text-amber-600 border-amber-200 bg-amber-50',
  error: 'text-rose-600 border-rose-200 bg-rose-50',
};

const LEVEL_LABELS = {
  info: 'INFO',
  warn: 'WARN',
  error: 'ERROR',
};

export default function LogPanel({ logs = [], onClear }) {
  return (
    <section className="max-w-4xl mx-auto px-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-900">Conversion Logs</h2>
        {logs.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            Clear Logs
          </button>
        )}
      </div>

      {logs.length === 0 ? (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl text-center">
          <p className="text-gray-500 text-sm">No logs yet.</p>
        </div>
      ) : (
        <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-4 py-3 text-xs font-bold text-slate-400 uppercase">Time</th>
                  <th className="px-4 py-3 text-xs font-bold text-gray-300 uppercase">Level</th>
                  <th className="px-4 py-3 text-xs font-bold text-gray-300 uppercase">Message</th>
                  <th className="px-4 py-3 text-xs font-bold text-gray-300 uppercase">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {logs.map((entry, index) => (
                  <tr key={index} className="hover:bg-slate-800/50">
                    <td className="px-4 py-3 text-xs font-mono text-slate-500">
                      {entry.timestamp}
                    </td>
                    <td className="px-4 py-3 text-xs font-bold">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${LEVEL_COLORS[entry.level]}`}
                      >
                        {LEVEL_LABELS[entry.level]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-200 truncate max-w-[200px]">
                      {entry.message}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 font-mono">
                      {entry.details.file ? `File: ${entry.details.file}` : ''}
                      {entry.details.action ? ` | Action: ${entry.details.action}` : ''}
                      {entry.details.error ? ` | Error: ${entry.details.error}` : ''}
                      {entry.details.progress !== undefined ? ` | Progress: ${entry.details.progress}%` : ''}
                      {entry.details.count ? ` | Count: ${entry.details.count}` : ''}
                      {Object.keys(entry.details).length === 0 ? '-' : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
