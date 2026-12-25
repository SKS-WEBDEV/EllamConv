import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg
              className="w-6 h-6 text-primary"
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
          <div>
            <div className="text-sm font-bold text-foreground">EllamConv</div>
            <div className="text-xs text-muted-foreground">File Conversion, Private by Default.</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-xs text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Features</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Pricing</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Privacy</a>
          <div className="h-4 w-px bg-border mx-2" />
          <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors">
            GitHub
            <svg className="w-3 h-3 text-current" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-1.332-2.25-1.53.18-1.494.18-1.494 1.195.19 1.997 1.33 1.997 1.33 1.58 1.992 3.177 1.406 3.998.784.877-1.253 1.544-1.809 1.997-2.245-5.366-.66-10.833-1.332-10.988-1.332-5.366-1.332-10.988-1.332-5.366-1.332-5.366-1.332-5.366-1.332-5.366-1.332-5.366-1.332-5.366-1.332-5.366-1.332z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
