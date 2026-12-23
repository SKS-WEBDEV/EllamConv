import React from 'react';

export default function OutputCard({ result }) {
  return (
    <div className="bg-white border border-lavender-light rounded-2xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <span className="text-sm text-dark-navy truncate max-w-[200px]">{result.filename}</span>
        <span className="text-xs font-medium text-mint">Done</span>
      </div>
      <a
        href={result.url}
        download={result.filename}
        className="px-4 py-2 bg-electric-purple text-white rounded-lg font-medium text-sm hover:bg-electric-purple/90 transition-colors"
      >
        Download
      </a>
    </div>
  );
}
