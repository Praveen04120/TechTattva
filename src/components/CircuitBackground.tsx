import React from 'react';

export const CircuitBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft gradient blur lights */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-cyan-400/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-10 left-1/4 w-[28rem] h-[28rem] bg-purple-400/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '4s' }} />

      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-60" />

      {/* Circuit lines SVG */}
      <svg
        className="absolute w-full h-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <pattern id="circuit-pattern" width="200" height="200" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 20 40 L 60 40 L 60 80 L 120 80" fill="none" stroke="#2563EB" strokeWidth="1.5" />
          <path d="M 120 80 L 160 80 L 160 140 L 200 140" fill="none" stroke="#22D3EE" strokeWidth="1.5" />
          <path d="M 0 160 L 80 160 L 80 200" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
          <circle cx="60" cy="40" r="3" fill="#2563EB" />
          <circle cx="160" cy="80" r="3" fill="#22D3EE" />
          <circle cx="80" cy="160" r="3" fill="#7C3AED" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      </svg>
    </div>
  );
};
