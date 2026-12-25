import React from 'react';

export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-medium mb-8">
        <span className="w-2 h-2 rounded-full bg-cyan-600"></span>
        <span>Private by default</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
        Your files.<br />
        <span className="text-cyan-600">Your device.</span>
      </h1>

      <p className="text-lg text-slate-600 max-w-xl mx-auto mb-10">
        Convert files quickly without compromising your privacy. Everything runs locally in your browser.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="flex-1 px-6 py-3 bg-cyan-600 text-white rounded-lg text-lg font-medium hover:bg-cyan-700 disabled:bg-cyan-300 disabled:cursor-not-allowed transition-colors" disabled>
          Choose files
        </button>
        <button className="px-4 py-3 bg-white border border-slate-200 text-slate-700 rounded-lg text-lg font-medium hover:bg-slate-50 transition-colors" disabled>
          Drop files here
        </button>
      </div>
    </section>
  );
}
