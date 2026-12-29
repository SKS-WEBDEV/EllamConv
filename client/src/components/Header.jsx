import React from 'react';

export default function Header() {
  return (
    <header className="wrap flex items-center justify-between py-5">
      <a href="/" className="flex items-center gap-2.5 font-display text-xl font-bold">
        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-marigold text-ink">⇄</span>
        EllamConv
      </a>
      <p className="flex items-center gap-2 text-sm text-mist">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-kind-image" />
        Files stay on this device
      </p>
    </header>
  );
}
