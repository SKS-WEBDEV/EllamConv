import React from 'react';
import OutputCard from './OutputCard.jsx';

export default function ResultsPanel({ results }) {
  if (results.length === 0) {
    return (
      <p className="text-sm text-slate-500 text-center max-w-xl mx-auto mt-8">
        No results yet.
      </p>
    );
  }

  return (
    <section className="max-w-2xl mx-auto px-6 mb-8">
      <h2 className="text-sm font-bold text-dark-navy mb-4">Results</h2>
      {results.map((result) => (
        <OutputCard key={result.jobId} result={result} />
      ))}
    </section>
  );
}
