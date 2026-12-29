import React, { useEffect, useState } from 'react';

const PAIRS = [
  ['PNG', 'WEBP', 'image'],
  ['MP4', 'MP3', 'media'],
  ['JSON', 'CSV', 'data'],
  ['TXT', 'PDF', 'document'],
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % PAIRS.length), 2600);
    return () => clearInterval(timer);
  }, []);

  const [from, to, kind] = PAIRS[index];

  return (
    <div>
      <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
        Convert a whole batch, right here.
      </h1>
      <p className="mt-5 max-w-md text-lg text-mist">
        Images, audio, video, data and documents. Set the options per file, and nothing is uploaded.
      </p>
      <p aria-hidden="true" key={index} className={`flip kind-${kind} mt-8 flex items-center gap-3 font-display text-2xl font-bold`}>
        <span className="tile">{from}</span>
        <span className="text-mist">to</span>
        <span className="tile tile-solid">{to}</span>
      </p>
    </div>
  );
}
