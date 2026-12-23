import React from 'react';
import Theme from './Theme.jsx';

export default function Shell({ children }) {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-bold text-xl">EllamConv</span>
          <span className="text-xs text-gray-500 uppercase tracking-wider">
            v1.0.0
          </span>
        </div>
        <Theme />
      </header>

      <p className="text-gray-400 mb-6 max-w-xl">
        Client-side file conversion. Files are processed locally in your browser and never leave your device.
      </p>

      <main>{children}</main>

      <footer className="mt-12 pt-6 border-t border-gray-800 text-xs text-gray-500">
        Built on{' '}
        <a
          href="https://github.com/c4lyp5o/ezconv"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:underline"
        >
          ezconv
        </a>{' '}
        by c4lyp5o — MIT licensed.
      </footer>
    </div>
  );
}
