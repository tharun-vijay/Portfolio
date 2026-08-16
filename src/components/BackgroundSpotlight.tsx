'use client';

import { useEffect, useState } from 'react';

export default function BackgroundSpotlight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-500">
      <div
        className="pointer-events-none absolute -inset-px transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(650px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.07), rgba(6, 182, 212, 0.03) 40%, transparent 80%)`,
        }}
      />
    </div>
  );
}
