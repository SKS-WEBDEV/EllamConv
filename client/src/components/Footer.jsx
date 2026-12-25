import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <svg
              className="w-6 h-6 text-cyan-600"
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
          <div>
            <div className="text-sm font-bold text-slate-900">EllamConv</div>
            <div className="text-xs text-slate-500">File Conversion, Private by Default.</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-xs text-slate-500">
          <a href="#" className="hover:text-cyan-600 transition-colors">Features</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Pricing</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-cyan-600 transition-colors">Contact</a>
          <div className="h-4 w-px bg-slate-200 mx-2" />
          <a href="#" className="flex items-center gap-1 hover:text-cyan-600 transition-colors">
            GitHub
            <svg className="w-3 h-3 text-current" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c6.675 0 12 5.386 12 12a8.66 8.66 0 01-2.5 6.698c-1.737-.47-3.604-.726-5.52-.892-2.607-1.133-3.793-1.334-4.282-1.544-.717-.308-1.485-.615-2.29-.926-.802-.312-1.36-.757-1.72-1.22-.36-.464-.576-1.01-.69-1.557-.24-1.145-.383-2.32-.436-3.458-.038-.837-.076-1.674-.114-2.511a10 10 0 00-.228-1.286c-.134-.72-.268-1.439-.402-2.158-.116-.577-.232-1.153-.348-1.73C11.268 5.628 10.776 5.45 10.285 5.27c-1.04-.394-2.12-.788-3.228-1.182-1.107-.394-2.214-.788-3.32-1.182s-2.214-.394-3.321-.394c-1.107 0-2.214.394-3.321.394c-1.107 0-2.214.394-3.321.394c-1.107 0-2.214.394-3.321.394c-1.107 0-2.214.394-3.321.394c-1.107 0-2.214.394-3.321.394c-2.6-.52-5.2-1.04-7.8-1.56l.52-1.04c.26-.52.52-1.04.78-1.56.26-.52.52-1.04.78-1.56 1.04-2.08 2.08-4.16 3.12-6.24 1.04-2.08 2.08-4.16 3.12-6.24 1.04-2.08 2.08-4.16 3.12-6.24 1.04-2.08 2.08-4.16 3.12-6.24z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
