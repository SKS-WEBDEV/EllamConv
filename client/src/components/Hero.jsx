import React from 'react';

export default function Hero() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mint-light border border-mint text-mint text-xs font-medium mb-8">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.126" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <span>PRIVATE BY DEFAULT</span>
      </div>

      <div className="mb-6">
        <h1 className="text-5xl md:text-7xl font-bold text-dark-navy leading-tight">
          Your files. Your device.
        </h1>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-electric-purple leading-tight">
          Your control.
        </h2>
      </div>

      <p className="text-lg text-slate-600 max-w-xl mx-auto mb-10">
        Convert files quickly without compromising your privacy.
      </p>
    </section>
  );
}
