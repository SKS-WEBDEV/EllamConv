import React from 'react';

export default function OutputCard({ result }) {
  return (
    <div className="p-4 bg-gray-800 border border-gray-700 rounded mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-200 truncate">{result.filename}</span>
        <span className="text-xs text-gray-500">{result.mime}</span>
      </div>
      <a
        href={result.url}
        download={result.filename}
        className="text-xs text-cyan-400 hover:underline"
      >
        Download
      </a>
    </div>
  );
}
