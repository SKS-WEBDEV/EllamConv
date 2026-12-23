import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-lavender-light bg-white/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg
              className="w-6 h-6 text-electric-purple"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M7 7l5 5M7 12l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
            <div className="absolute -right-1 -top-1 w-1.5 h-1.5 bg-electric-purple rounded-full border border-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-dark-navy">EllamConv</div>
            <div className="text-xs text-slate-500">File Conversion, Private by Default.</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-xs text-slate-500">
          <a href="#" className="hover:text-electric-purple transition-colors">About</a>
          <div className="w-px h-4 bg-lavender-light mx-2" />
          <a href="#" className="hover:text-electric-purple transition-colors">Privacy</a>
          <div className="w-px h-4 bg-lavender-light mx-2" />
          <a href="#" className="hover:text-electric-purple transition-colors">Contact</a>
          <div className="w-px h-4 bg-lavender-light mx-2" />
          <a href="#" className="flex items-center gap-1 hover:text-electric-purple transition-colors">
            GitHub
            <svg className="w-3 h-3 text-current" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c6.675 0 12 5.386 12 12a8.66 8.66 0 01-2.5 6.698c-1.737-.47-3.604-.726-5.52-.892-2.607-1.133-3.793-1.334-4.282-1.544-.717-.308-1.485-.615-2.29-.926-.802-.312-1.36-.757-1.72-1.22-.36-.464-.576-1.01-.69-1.557-.24-1.145-.383-2.32-.436-3.458-.038-.837-.076-1.674-.114-2.511a10 10 0 00-.228-1.286c-.134-.72-.268-1.439-.402-2.158-.116-.577-.232-1.153-.348-1.73C11.268 5.628 10.776 5.45 10.285 5.27c-1.04-.394-2.12-.788-3.228-1.182-1.107-.394-2.214-.788-3.32-1.182s-2.214-.394-3.321-.394c-1.107 0-2.214.394-3.321.394-1.108.394-2.188.788-3.228 1.182-.496.194-.992.388-1.488.582-1.107.434-2.214.867-3.321 1.301-.886.346-1.773.692-2.66 1.039-.886.346-1.773.692-2.66 1.039-1.328.52-2.656 1.04-3.984 1.56-.656.258-1.312.516-1.968.774a9.6 9.6 0 00-1.428 1.56c-.394.87-.788 1.74-1.182 2.61-.394.87-.788 1.74-1.182 2.61a10 10 0 00-.456 2.286c-.038.837-.076 1.674-.114 2.511-.054 1.138-.196 2.313-.436 3.458-.114.547-.33 1.093-.69 1.557-.36.464-.918.908-1.72 1.22-.805.312-1.573.618-2.29.926-.488.208-.976.416-1.464.624-.988.42-1.675.84-2.282 1.26-.967.67-1.934 1.339-2.899 2.008-.967.67-1.934 1.339-2.899 2.008-.886.623-1.773 1.245-2.66 1.868a8.66 8.66 0 01-2.5-6.698C0 7.386 5.325 2 12 2c1.107 0 2.214.394 3.321.394s2.214-.394 3.321-.394c1.107 0 2.214.394 3.321.394s2.214-.394 3.321-.394c6.675 0 12 5.386 12 12" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
