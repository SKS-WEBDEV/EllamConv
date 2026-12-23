import React from 'react';
import OutputCard from './OutputCard.jsx';

export default function ResultsPanel({ results }) {
  if (results.length === 0) {
    return <p className="text-gray-500 text-sm max-w-xl">No results yet.</p>;
  }

  return (
    <section className="max-w-xl">
      <h2 className="text-sm font-semibold text-gray-300 mb-3">Results</h2>
      {results.map((result) => (
        <OutputCard key={result.jobId} result={result} />
      ))}
    </section>
  );
}
