import React from 'react';

export default function ConvertButton({ onConvert, isConverting }) {
  return (
    <button
      type="button"
      onClick={onConvert}
      disabled={isConverting}
      className="mt-4 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 text-gray-900 font-medium rounded"
    >
      {isConverting ? 'Converting…' : 'Convert All'}
    </button>
  );
}
