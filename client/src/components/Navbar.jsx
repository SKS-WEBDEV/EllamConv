import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <svg
              className="w-8 h-8 text-cyan-600"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M7 7l5 5M7 12l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
            <div className="absolute -right-1 -top-1 w-2 h-2 bg-cyan-600 rounded-full border-2 border-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">EllamConv</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-cyan-600 transition-colors">Convert</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Features</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Pricing</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Privacy</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-700 transition-colors">
            Sign in
          </a>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Get started
          </button>
        </div>
      </div>
    </nav>
  );
}
