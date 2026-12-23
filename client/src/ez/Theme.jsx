import React, { useState, useEffect } from 'react';

export default function Theme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('ellamconv-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('ellamconv-theme', dark ? 'dark' : 'light');
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      aria-label="Toggle theme"
      className="text-xs text-gray-400 hover:text-gray-200"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  );
}
