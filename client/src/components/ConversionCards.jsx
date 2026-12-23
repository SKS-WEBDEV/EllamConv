import React from 'react';

const cards = [
  {
    icon: (
      <svg className="w-5 h-5 text-electric-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="18" x2="12" y2="18" />
      </svg>
    ),
    circleColor: 'bg-lavender-light',
    title: 'Documents',
    description: 'PDF, DOCX, TXT',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-mint" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    circleColor: 'bg-mint-light',
    title: 'Images',
    description: 'JPG, PNG, WEBP',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-pink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.076 13.524C10.616 14.206 11.275 14.63 12 14.63s1.384-.424 1.924-1.106C14.91 12.83 16 11.708 16 10.5c0-2.121-3.136-4-7-4s-7 1.879-7 4c0 1.208 1.09 2.33 2.924 3.024C7.066 14.63 8.31 15.552 10.076 13.524z" />
        <path d="M14.5 10.5c0 1.208-1.09 2.33-2.924 3.024-1.834-.694-2.924-1.816-2.924-3.024C8.576 8.692 7.33 8 6 8s-2.576.692-2.924 1.476C2.09 10.83 3.136 12 3.136 12s1.09 1.168 2.924 1.476C7.066 14.63 8.31 15.552 10.076 13.524C10.616 14.206 11.275 14.63 12 14.63s1.384-.424 1.924-1.106C14.91 12.83 16 11.708 16 10.5c0-.35-.043-.693-.121-1.024C15.198 10.5 14.5 10.5 14.5 10.5z" />
      </svg>
    ),
    circleColor: 'bg-pink-light',
    title: 'Audio & Video',
    description: 'MP3, MP4, WAV',
  },
];

export default function ConversionCards() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white border border-lavender-light rounded-2xl p-6 hover:border-electric-purple/50 hover:shadow-[0_10px_40px_-10px_rgba(89,56,245,0.08)] transition-all duration-200 group"
          >
            <div className={`${card.circleColor} w-10 h-10 rounded-lg flex items-center justify-center mb-4`}>
              {card.icon}
            </div>
            <h3 className="text-lg font-bold text-dark-navy mb-2">{card.title}</h3>
            <p className="text-sm text-slate-600 mb-4">{card.description}</p>
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-electric-purple">→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
