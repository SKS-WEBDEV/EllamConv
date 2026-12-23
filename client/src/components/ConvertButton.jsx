import React from 'react';

export default function ConvertButton({ onConvert, isConverting }) {
  return (
    <button
      type="button"
      onClick={onConvert}
      disabled={isConverting}
      className="px-6 py-3 bg-electric-purple text-white rounded-xl font-medium text-sm hover:bg-electric-purple/90 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-electric-purple focus:ring-offset-2 focus:ring-offset-white"
    >
      {isConverting ? 'Converting…' : 'Convert All'}
    </button>
  );
}
