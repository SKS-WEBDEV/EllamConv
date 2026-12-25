import React from 'react';

export default function Navbar() {
  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <svg
              className="w-8 h-8 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M7 7l5 5M7 12l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
            <div className="absolute -right-1 -top-1 w-2 h-2 bg-primary rounded-full border-2 border-background" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">EllamConv</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/60">
          <a href="#" className="hover:text-primary transition-colors">Convert</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Features</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Pricing</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Privacy</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            Sign in
          </a>
          <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary-accent transition-colors">
            Get started
          </button>
        </div>
      </div>
    </nav>
  );
}
