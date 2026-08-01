import React, { useEffect, useState } from 'react';

export default function BackgroundGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-background opacity-40" />

      {/* Radial top-center gradient */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#3B82F6]/15 via-[#06B6D4]/10 to-transparent blur-[120px] rounded-full" />

      {/* Floating glowing blur blob 1 */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#06B6D4]/10 rounded-full blur-[140px] animate-pulse-slow" />

      {/* Floating glowing blur blob 2 */}
      <div className="absolute bottom-1/3 -right-32 w-[30rem] h-[30rem] bg-[#3B82F6]/10 rounded-full blur-[160px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Mouse spotlight effect */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[100px] opacity-25 transition-opacity duration-500 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.18) 0%, rgba(59,130,246,0.08) 50%, transparent 80%)',
          transform: `translate(${mousePosition.x - 300}px, ${mousePosition.y - 300}px)`,
        }}
      />
    </div>
  );
}
