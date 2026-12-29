import React from 'react';

export default function Header() {
  return (
    <header className="wrap flex items-center justify-between py-5">
      <a href="/">
        <svg className="logo h-10 w-auto" viewBox="0 0 420 120" role="img" aria-label="EllamConv">
        <rect width="120" height="120" rx="28" fill="#4F46E5"/>
        <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
          <path d="M28 52A34 34 0 0 1 88 40"/>
          <path d="M92 68A34 34 0 0 1 32 80"/>
        </g>
        <path d="M94 48L95 35L81 45ZM26 72L25 85L39 75Z" fill="#fff"/>
        <path d="M47 40H65L75 50V80H47Z" fill="#fff"/>
        <path d="M65 40V50H75Z" fill="#A5B4FC"/>
          <text x="140" y="74" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontSize="40" fontWeight="700" fill="currentColor">
            Ellam<tspan fill="#6366F1">Conv</tspan>
          </text>
        </svg>
      </a>
      <p className="flex items-center gap-2 text-sm text-mist">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-kind-image" />
        Files stay on this device
      </p>
    </header>
  );
}
