import React from 'react';

const conversions = ['PDF → DOCX', 'PNG → WEBP', 'MP4 → MP3', 'DOCX → PDF'];

export default function PopularConversions() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 text-center">
      <div className="flex items-center justify-center gap-4 mb-10">
        <div className="flex-1 border-b border-lavender-light" />
        <h2 className="text-lg font-bold text-dark-navy px-4">Popular conversions</h2>
        <div className="flex-1 border-b border-lavender-light" />
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {conversions.map((conversion, index) => {
          const [from, to] = conversion.split(' → ');
          return (
            <div key={index} className="group relative inline-flex items-center gap-1 px-5 py-2.5 rounded-full bg-lavender-light border border-lavender text-dark-navy text-sm font-medium transition-all hover:bg-lavender hover:border-electric-purple/50">
              <span className="font-semibold">{from}</span>
              <span className="text-electric-purple/60">→</span>
              <span className="font-semibold">{to}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
