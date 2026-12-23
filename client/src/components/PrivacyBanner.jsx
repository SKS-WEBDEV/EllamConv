import React from 'react';

export default function PrivacyBanner() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <div className="bg-mint-light border border-mint/50 rounded-2xl p-6 flex items-center gap-5">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-mint rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-mint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.126" />
              <polyline points="22 4 12 14.01 9 11.01" />
              <path d="M22 4 12 14.01l-3-3" />
            </svg>
          </div>
        </div>
        <div className="flex-grow">
          <h3 className="text-sm font-bold text-dark-navy">Privacy-first processing</h3>
          <p className="text-sm text-slate-600">
            Your files are processed securely and are not stored on our servers.
          </p>
        </div>
        <div className="w-px h-5 bg-mint mx-4" />
        <div className="text-xs font-medium text-mint uppercase tracking-wider">
          Secure &amp; local
        </div>
      </div>
    </section>
  );
}
