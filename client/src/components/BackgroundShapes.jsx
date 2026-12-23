import React from 'react';

export default function BackgroundShapes() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Top-left organic shape */}
      <div
        className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-lavender/10 rounded-full blur-3xl"
        style={{ filter: 'blur(80px)', opacity: 0.4 }}
      />
      {/* Bottom-right organic shape */}
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[80px] h-[80px] bg-pink/10 rounded-full blur-3xl"
        style={{ filter: 'blur(60px)', opacity: 0.3 }}
      />
      {/* Bottom-left subtle mint shape */}
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[60px] h-[60px] bg-mint/10 rounded-full blur-2xl"
        style={{ filter: 'blur(50px)', opacity: 0.3 }}
      />
    </div>
  );
}
