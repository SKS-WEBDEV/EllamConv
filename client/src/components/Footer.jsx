import React from 'react';

export default function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between gap-3 border-t border-line py-6 text-sm text-mist">
      <p>EllamConv converts files in your browser. They are never uploaded.</p>
      <p>
        Built on <a className="underline" href="https://github.com/c4lyp5o/ezconv" target="_blank" rel="noopener">ezconv</a> by c4lyp5o
      </p>
    </footer>
  );
}
