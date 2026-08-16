'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, CornerDownLeft, Sparkles, Copy, Check } from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: number;
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export default function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  const [inputVal, setInputVal] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: 1,
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">Tharun Vijay L - Executive Developer Shell [v2.4]</p>
          <p className="text-xs text-slate-400">Type <span className="text-indigo-300 font-semibold">help</span> to view available commands, or <span className="text-indigo-300 font-semibold">contact</span> to reach out directly.</p>
        </div>
      ),
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1 text-xs">
            <p className="text-indigo-300 font-semibold mb-1">Available System Commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono">
              <div><span className="text-cyan-400 font-bold">bio</span> - Full background summary</div>
              <div><span className="text-cyan-400 font-bold">skills</span> - Technical competencies</div>
              <div><span className="text-cyan-400 font-bold">experience</span> - Work history</div>
              <div><span className="text-cyan-400 font-bold">projects</span> - Key architecture projects</div>
              <div><span className="text-cyan-400 font-bold">contact</span> - Email & phone details</div>
              <div><span className="text-cyan-400 font-bold">resume</span> - Download PDF resume</div>
              <div><span className="text-cyan-400 font-bold">clear</span> - Clear terminal window</div>
              <div><span className="text-cyan-400 font-bold">matrix</span> - Digital rain mode</div>
            </div>
          </div>
        );
        break;

      case 'bio':
        outputNode = (
          <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <p><strong className="text-white">Tharun Vijay L</strong> | Full-Stack Engineer based in Coimbatore, TN.</p>
            <p>Specializes in AI-driven chatbot platforms across Meta’s ecosystem, Model Context Protocol (MCP) toolchains, RAG models, and Django/FastAPI microservices. B.S. in Computer Science (GPA: 8.55/10).</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p><span className="text-indigo-400 font-mono">Back-End:</span> Python, Django, FastAPI, Node.js, RESTful APIs</p>
            <p><span className="text-cyan-400 font-mono">Front-End:</span> React.js, Next.js, Tailwind CSS, Bootstrap, Component-Driven UI</p>
            <p><span className="text-amber-300 font-mono">AI / LLM:</span> RAG Models, LLM Integration, Agentic Systems, MCP Tools, Tool Calling</p>
            <p><span className="text-emerald-400 font-mono">Cloud & Tools:</span> Docker, GCP, AWS (EC2), PostgreSQL, Cursor, Git, Postman</p>
          </div>
        );
        break;

      case 'experience':
        outputNode = (
          <div className="space-y-2 text-xs text-slate-300">
            <div>
              <p className="font-bold text-white">1. Full-Stack Engineer @ Episyche Technologies (June 2024 - Present)</p>
              <p className="text-slate-400">Owned Agentzee AI chatbot & agent features end-to-end, RAG systems, MCP tools, Django/Next.js stack, GCP Docker infra.</p>
            </div>
            <div>
              <p className="font-bold text-white">2. Full-Stack Developer Intern @ Thennai Agri Tech (Jan 2024 - May 2024)</p>
              <p className="text-slate-400">MERN stack landing page & partner organization portal development.</p>
            </div>
            <div>
              <p className="font-bold text-white">3. Project Trainee @ Forge Innovation (Oct 2022 - Feb 2023)</p>
              <p className="text-slate-400">MERN-based full-stack application development.</p>
            </div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p><span className="text-indigo-300 font-bold">1. Meta Chatbot Integration Platform</span> - MCP toolchains connecting GSC, Google Analytics, and Messenger Meta bots.</p>
            <p><span className="text-indigo-300 font-bold">2. Agentzee AI Agent Framework</span> - RAG-based multi-agent system built on Django & Next.js.</p>
            <p><span className="text-indigo-300 font-bold">3. Thennai Enterprise Portal</span> - High performance MERN stack platform.</p>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p>📧 Email: <span className="text-indigo-300">tharunvijayln.0403@gmail.com</span></p>
            <p>📞 Phone: <span className="text-cyan-300">+91 6384678905</span></p>
            <p>📍 Location: <span className="text-slate-400">Coimbatore, Tamil Nadu, India</span></p>
          </div>
        );
        break;

      case 'resume':
        outputNode = (
          <div className="text-xs text-emerald-400">
            Opening Resume PDF in a new tab...{' '}
            <a href="/Tharun_CV.pdf" target="_blank" className="underline font-bold text-white">Click here if blocked</a>
          </div>
        );
        window.open('/Tharun_CV.pdf', '_blank');
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'matrix':
        outputNode = (
          <div className="text-xs font-mono text-emerald-400 space-y-1">
            <p>Wake up, Neo...</p>
            <p className="text-slate-500">// System matrix protocol initiated.</p>
          </div>
        );
        break;

      default:
        outputNode = (
          <div className="text-xs text-rose-400 font-mono">
            Command not recognized: &quot;{cmd}&quot;. Type <span className="text-indigo-300 underline cursor-pointer" onClick={() => setInputVal('help')}>help</span> for available commands.
          </div>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now(),
        command: inputVal,
        output: outputNode,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
    setInputVal('');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('tharunvijayln.0403@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="glass-panel w-full max-w-3xl rounded-3xl border-slate-800 bg-slate-950/95 shadow-2xl overflow-hidden flex flex-col h-[520px]"
        >
          {/* Window Bar Header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-900/80">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-mono text-slate-300 flex items-center gap-2">
                <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" />
                tharun@executive-shell:~
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyEmail}
                className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
              </button>
              <button
                onClick={onClose}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Content Log */}
          <div className="flex-1 p-5 overflow-y-auto font-mono space-y-4 text-xs scrollbar-thin">
            {history.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-cyan-400 font-bold">tharun@portfolio:~$</span>
                  <span className="text-white font-semibold">{item.command}</span>
                  <span className="text-[10px] text-slate-600 ml-auto">{item.timestamp}</span>
                </div>
                <div className="pl-4 border-l-2 border-slate-800 py-1">{item.output}</div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleCommandSubmit} className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-3">
            <span className="text-cyan-400 font-mono font-bold text-xs pl-2">tharun@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type command ('help', 'bio', 'skills', 'projects', 'contact')..."
              className="flex-1 bg-transparent text-xs font-mono text-white focus:outline-none placeholder:text-slate-600"
            />
            <button
              type="submit"
              className="p-2 text-indigo-400 hover:text-white bg-slate-800 hover:bg-indigo-600 rounded-xl transition-colors"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
