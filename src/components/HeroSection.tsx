'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Bot, Cpu, Database, Sparkles, Terminal, Code2, ShieldCheck, Layers, Workflow, Server } from 'lucide-react';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden cyber-grid-bg">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column - Headline & Summary */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Status Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-lg shadow-indigo-950/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-slate-300">
                Full-Stack & AI Systems Engineer
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-xs font-mono text-indigo-400">Episyche Tech</span>
            </motion.div>

            {/* Main Hero Title */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Engineering <br className="hidden sm:block" />
                <span className="accent-gradient-text">
                  Agentic AI Platforms
                </span>{' '}
                <br />
                & Scalable Systems.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
                Hi, I&apos;m <strong className="text-white font-semibold">Tharun Vijay L</strong>. I design and build production-grade AI chatbots, Model Context Protocol (MCP) toolchains, RAG pipelines, and high-performance SaaS backends across Meta&apos;s ecosystem and modern cloud infrastructure.
              </p>
            </motion.div>

            {/* Core Value Highlights Pills */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5 pt-1">
              {[
                { icon: Bot, label: 'Agentic AI Systems' },
                { icon: Workflow, label: 'MCP Tools & RAG' },
                { icon: Server, label: 'Django & FastAPI' },
                { icon: Code2, label: 'React / Next.js' },
                { icon: ShieldCheck, label: 'Docker & GCP Cloud' },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800/80 text-xs font-mono text-slate-300"
                  >
                    <IconComp className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* Action CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#architecture"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-600 rounded-xl shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 text-sm font-medium text-slate-200 bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 rounded-xl transition-all hover:border-indigo-500/50 hover:scale-[1.02] shadow-lg"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>

          {/* Right Column - Interactive High-Tech Feature Card */}
          <motion.div variants={itemVariants} className="lg:col-span-5 relative">
            <div className="relative glass-panel rounded-3xl p-6 border-slate-800 bg-slate-950/80 shadow-2xl shadow-indigo-950/50 overflow-hidden group">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Agentzee-AI Platform Engine</span>
                </div>
              </div>

              {/* Dynamic Architecture Display Simulation */}
              <div className="space-y-4 font-mono text-xs">
                {/* Visual Pipeline Stack */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-indigo-500/20 space-y-2">
                  <div className="flex justify-between text-slate-400">
                    <span className="text-indigo-300 font-semibold">// META BOT INTEGRATION</span>
                    <span className="text-emerald-400">STATUS: ONLINE</span>
                  </div>
                  <div className="text-slate-300 text-[11px] leading-relaxed">
                    <span className="text-cyan-400">const</span> agent = <span className="text-indigo-300">new</span> RAGAgent({'{'}
                    <br />
                    &nbsp;&nbsp;orchestrator: <span className="text-emerald-300">&quot;MCP-Toolchain&quot;</span>,
                    <br />
                    &nbsp;&nbsp;connectors: [<span className="text-amber-300">&quot;Google Search Console&quot;</span>, <span className="text-amber-300">&quot;Analytics&quot;</span>],
                    <br />
                    &nbsp;&nbsp;infra: <span className="text-indigo-300">&quot;Docker / GCP&quot;</span>
                    <br />
                    {'}'});
                  </div>
                </div>

                {/* Performance Metrics Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <div className="text-[11px] text-slate-400">Backend Core</div>
                    <div className="text-sm font-semibold text-white mt-1 flex items-center justify-between">
                      <span>Django & FastAPI</span>
                      <span className="text-[10px] text-indigo-400 bg-indigo-950/80 px-1.5 py-0.5 rounded border border-indigo-800">Python</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <div className="text-[11px] text-slate-400">Frontend UI</div>
                    <div className="text-sm font-semibold text-white mt-1 flex items-center justify-between">
                      <span>Next.js & React</span>
                      <span className="text-[10px] text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800">TS</span>
                    </div>
                  </div>
                </div>

                {/* Current Active Deployments */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-indigo-400" />
                    <div>
                      <div className="text-[11px] text-slate-300 font-medium">PostgreSQL & REST APIs</div>
                      <div className="text-[10px] text-slate-500">Containerized & Scalable SaaS Design</div>
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  Episyche Technologies
                </span>
                <span>Coimbatore, Tamil Nadu</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Executive Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 glass-panel rounded-2xl border-slate-800/80 bg-slate-950/60"
        >
          {[
            { value: '1+ Yrs', label: 'Full-Stack Engineering', sub: 'Episyche Technologies' },
            { value: 'MCP & RAG', label: 'AI Agent Architectures', sub: 'Meta Ecosystem Bots' },
            { value: 'Django + Next.js', label: 'End-to-End SaaS Stack', sub: 'Microservices & REST' },
            { value: '8.55 / 10', label: 'B.S. Computer Science', sub: 'Dr. MCET Degree' },
          ].map((stat, index) => (
            <div key={index} className="space-y-1 p-3 rounded-xl hover:bg-slate-900/40 transition-colors">
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-200">{stat.label}</div>
              <div className="text-[11px] text-slate-400 font-mono">{stat.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
