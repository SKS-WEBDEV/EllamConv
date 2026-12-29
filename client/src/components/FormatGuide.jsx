import React from 'react';
import { KINDS } from '../kinds.js';

export default function FormatGuide() {
  return (
    <section className="wrap py-14" aria-labelledby="formats-title">
      <h2 id="formats-title" className="mb-5 font-display text-2xl font-bold">What you can convert</h2>
      <dl className="border-t border-line">
        {KINDS.map((kind) => (
          <div key={kind.id} className={`kind-${kind.id} grid gap-2 border-b border-line py-4 md:grid-cols-[12rem_1fr_1fr] md:items-center`}>
            <dt className="flex items-center gap-2.5 font-semibold">
              <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-[rgb(var(--kind))]" />
              {kind.name}
            </dt>
            <dd className="text-sm text-mist">From {kind.inputs.join(', ').toUpperCase()}</dd>
            <dd className="text-sm">To {kind.outputs}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
