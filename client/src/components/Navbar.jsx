import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full border-b border-lavender-light bg-white/60 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <svg
              className="w-8 h-8 text-electric-purple"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M7 7l5 5M7 12l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
            <div className="absolute -right-1 -top-1 w-2 h-2 bg-electric-purple rounded-full border-2 border-white" />
          </div>
          <span className="text-xl font-bold text-dark-navy tracking-tight">EllamConv</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-dark-navy/70">
          <div className="relative group">
            <span className="flex items-center gap-1 cursor-pointer hover:text-electric-purple transition-colors">
              Converters
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </div>
          <a href="#" className="hover:text-electric-purple transition-colors">How it works</a>
          <a href="#" className="hover:text-electric-purple transition-colors">Privacy</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-dark-navy/70 hover:text-electric-purple transition-colors">
            About
          </a>
          <button className="p-2 rounded-lg hover:bg-lavender-light transition-colors text-dark-navy/60 hover:text-electric-purple">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
