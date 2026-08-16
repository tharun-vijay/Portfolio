'use client';

import { useState, useEffect } from 'react';
import { ArrowUp, Cpu, Globe, Heart } from 'lucide-react';

export default function Footer() {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(new Date().toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-obsidian border-t border-slate-800/80 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Rights */}
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-white font-bold">
            <span className="font-mono text-indigo-400">&lt;TV /&gt;</span>
            <span>Tharun Vijay L</span>
          </div>
          <p className="text-slate-500">
            © {new Date().getFullYear()} Tharun Vijay L. Full-Stack & AI Systems Engineer. All rights reserved.
          </p>
        </div>

        {/* Live IST Time */}
        <div className="flex items-center gap-3 bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-800 font-mono text-[11px]">
          <Globe className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
          <span>Coimbatore, India (IST):</span>
          <span className="text-white font-semibold">{istTime || '19:56:54 PM'}</span>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-indigo-500/40 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 text-indigo-400" />
        </button>
      </div>
    </footer>
  );
}
